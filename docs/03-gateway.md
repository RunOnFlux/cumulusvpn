# 03 — Gateway design (the core engineering)

The gateway is one Go binary. Go is the only sane choice here: `wireguard-go` and gVisor's
`netstack` are Go-native, this is exactly Tailscale's production stack, and we get a static
~15 MB container image.

## Why userspace, restated precisely

FluxOS containers have **no** NET_ADMIN, no /dev/net/tun, no sysctls, no privileged mode
(unconditionally — even enterprise apps). So we cannot create a TUN device or touch kernel
routing/NAT. Only userspace data planes work — **proven in production**: the `openvpn` app on
Flux (spec v7, `siomiz/softethervpn`) runs SoftEther with SecureNAT, its userspace virtual
NAT/TCP-IP stack, serving OpenVPN/L2TP/SSTP clients with no privileges. That app is our
existence proof for UDP+TCP ingress and userspace egress at scale on Flux.

We build the same shape with modern parts:

```
UDP 51820 (host-mapped by Flux, TCP+UDP)
        │
        ▼
┌────────────────────────────────────────────────────────┐
│ gateway (single Go process, unprivileged)              │
│                                                        │
│  wireguard-go device (conn.Bind on ordinary UDP sock)  │
│        │  decrypted IP packets                         │
│        ▼                                               │
│  gvisor netstack (golang.zx2c4.com/wireguard/tun/      │
│                   netstack) — userspace TCP/IP stack   │
│        │  terminated flows                             │
│        ▼                                               │
│  forwarder: for each netstack flow, net.Dial() an      │
│  ordinary host socket outward (TCP splice / UDP relay) │
│  == userspace NAT. DNS to known resolvers: answered   │
│  in-process, sent on as DoH (internal/dnsproxy)        │
└────────────────────────────────────────────────────────┘
```

This is the documented `wireguard/tun/netstack` package + a TCP/UDP forwarder (the tun2socks /
Tailscale-tsnet pattern). No kernel anything. Outbound connections originate from the container's
network namespace and exit with the node's public IP — which is exactly what a VPN exit needs.

**Performance envelope — the node uplink is the bottleneck, not netstack.** A Flux node's uplink
caps at ~100 Mbit/s (and is shared with other apps on the node). netstack userspace WireGuard does
several hundred Mb/s per core — comfortably more than the link — so CPU throughput is *not* the
limiter here and the original "≥150 Mb/s/core" worry is moot. The gateway just needs to saturate
~100 Mbit/s, which is easy. The M0 check shrinks from a make-or-break benchmark to a quick sanity
test (confirm netstack ≥ ~100 Mbit/s and CPU headroom for crypto). Capacity per gateway is therefore
**bandwidth-bound**: scale horizontally with instances, and enforce a per-peer cap (below) so the
shared link degrades gracefully rather than being monopolized.

## Why WireGuard over SoftEther/OpenVPN for the target gateway

SoftEther-on-Flux works today and is the zero-server-dev **v0 option** (see below). We still build
the WireGuard gateway as the product core:

| | WireGuard (wireguard-go + netstack) | SoftEther SecureNAT (OpenVPN et al.) |
|---|---|---|
| Identity | **Public key = account** — plugs directly into chain entitlements, no credentials to distribute or leak | User/password (or certs); needs user provisioning via `vpncmd` automation; shared creds are copyable |
| Free/paid enforcement | Native: our process owns every packet → per-key token buckets, instant tier flip on payment | Possible via per-user policies (MaxUpload/MaxDownload bps) set through `vpncmd` — workable but bolted on |
| Performance | netstack: hundreds of Mb/s per core, modern crypto (ChaCha20-Poly1305), 1-RTT handshake | SecureNAT is the known bottleneck (~100–300 Mb/s, higher CPU per Mb/s); OpenVPN protocol adds per-packet overhead |
| Mobile/battery/roaming | Excellent — silent protocol, survives IP changes (great on mobile), tiny state | Heavier keepalives, TCP modes suffer TCP-over-TCP |
| Clients | Official WG apps everywhere + QR/.conf onboarding; kernel-fast on user devices | OpenVPN clients everywhere too, config files clunkier |
| Censorship resistance | UDP-only → blockable (fallback: wstunnel later) | **Better**: TCP 443/SSTP modes look like TLS |
| Auditability | ~4k LOC protocol, our gateway is small readable Go | Large C++ codebase, config surface huge |
| Industry direction | Mullvad, NordLynx, Tailscale, Cloudflare WARP — all WG | Legacy/compat |

Verdict: **WireGuard is better for this product** — primarily because the key-based identity is
what makes the accountless, on-chain payment model clean, and because we need in-process per-peer
rate limiting for the free tier. SoftEther's wins (TCP-443 fallback, protocol breadth) are
fallback features, not core.

### Optional v0: SoftEther-based launch (fast-to-market path)

Since SoftEther already runs on Flux: a v0 could ship in ~2–3 weeks as `siomiz/softethervpn` + a
sidecar container (same app spec, component 2) that (a) scans the chain for `CVPN1:` payments,
(b) drives `vpncmd` to create per-payment users with premium policy, and (c) maintains a shared
throttled `free` user. Tradeoffs: credential distribution instead of keys, SecureNAT throughput
ceiling, weaker no-logs story (SoftEther logs need disabling/verifying). Decide at M0: if the
netstack PoC hits its gate, skip v0; if it slips, v0 buys time in market.

## Subsystem details

### Peer management
- Peers live in memory and are persisted to `/data/peers.cache` (`CVPN_PEER_CACHE_FILE`) as
  pubkey → assigned 10.x address, restored into every transport device before the API serves.
  Tier is *not* cached — entitlement is re-derived from chain, which backfills from block 0 at
  boot, so a cached tier could only ever be a stale copy of the truth.
- Losing the cache is survivable but not free. The apps re-enroll on connect, so they only pay a
  round trip; a **web-issued `.conf` cannot re-enroll at all** — it is consumed by the stock
  WireGuard client, which has no control-plane. Before persistence, every container restart
  silently killed every issued `.conf`, and WireGuard's failure mode hides it: the tunnel reads
  connected, the handshake never completes, and with `AllowedIPs = 0.0.0.0/0` the user loses all
  traffic until they notice. Restarts are routine — a Flux app update redeploys every container.
- A migration to a different Flux node is still fatal to an issued `.conf`, and unavoidably so:
  the new node has its own `/data`, hence its own server key, its own IP, and no peer table. The
  web UI says this and offers a one-click reissue on the same keypair.
- Address plan: `10.8.0.0/16` per gateway (no cross-gateway coordination needed — tunnels are
  point-to-point per gateway). IPv6 ULA later.
- Idle eviction: free peers are evicted after `CVPN_FREE_IDLE_HOURS` (default **48 hours**) without
  a handshake, premium never while paid and not until paid_until + 35 days after. Idleness is measured
  by **last handshake**, never by last enrollment — a web-issued `.conf` enrolls exactly once and then
  handshakes for as long as it is used, so an enroll-driven clock would reap precisely the users
  persistence exists to protect. Every config sets `PersistentKeepalive = 25`, so a tunnel that is up
  handshakes about every 2 minutes and never ages out; only switched-off tunnels and keys that never
  connected do. The apps re-enroll on every connect, so for them eviction is invisible. A free web
  `.conf` left unused for 2 days stops working and has to be regenerated (same keypair, one click;
  `/v1/status.enrolled` lets the page detect it). Until 0.4.6 the window was 30 days, which let idle
  and scripted keys hold a node's free slots for a month — in December 2026 the fleet showed ~180
  keys on every instance in every country, new instances filling within days, against almost no DNS
  traffic, and RU's only instance was full.
- The 15-minute sweep refreshes stamps from **every** transport device (vanilla, AmneziaWG, premium
  wg-tls) before deciding — a Stealth-only client handshakes only on the obfuscated device, and before
  0.4.6 such a user aged out on the idle clock however much they used it. Eviction is not optional
  once the table persists: a restart used to be an accidental garbage collector, so without it
  `MAX_PEERS_FREE` would become a *lifetime* cap.
- Whether a key has ever connected is persisted with the peer cache (a fourth column on the same v2
  format, so a rollback still reads it) and published, with recent activity, as counts in
  `/v1/info.peers` — a large `never_connected` share is the signature of scripted enrollment. A row
  from before the flag existed counts as connected.
- Health is observable: `/v1/info.peers_persisted` reports whether this node is actually
  persisting. It is `false` both when a write failed and when persistence was never enabled, since
  from a client's point of view those are the same condition — enrollments will not survive.
- A load that cannot be fully read — unreadable file, an unrecognised format version, more records
  than `MAX_PEERS_TOTAL` — leaves the file untouched and runs that boot **without** persistence,
  rather than replacing a file it could not read with one derived from what little it recovered.
- Capacity guards: `MAX_PEERS_FREE`, `MAX_PEERS_TOTAL`, aggregate free-tier bandwidth ceiling
  (e.g. free pool ≤ 30% of instance throughput) so freeloaders can't starve subscribers.
- Flow caps: at most 1024 concurrent forwarded flows per protocol per gateway (a memory bound),
  and `CVPN_MAX_PEER_FLOWS` (default 256) per peer within that, counted across transports. A
  torrent client's hundreds of peers can't take the slots everyone else needs, and torrenting
  through us gets slow; browsing, streaming, games and calls use tens of flows.

### Rate limiting (the free/paid mechanism)
- Token bucket per peer applied on both directions at the netstack boundary:
  - **free = 100 KB/s** (`CVPN_FREE_RATE_KBPS`, burst ~1 MB so pages still feel snappy).
  - **premium = 50 Mbit/s sustained per peer, bursting to 200 Mbit/s for about a minute.**
    Two buckets in series: a sustained one (`CVPN_PREMIUM_RATE_MBPS`, default 50) holding a
    burst allowance (`CVPN_PREMIUM_BURST_MB`, default 1125 MB), and a peak one
    (`CVPN_PREMIUM_PEAK_MBPS`, default 200, burst ~4 MB) capping how fast that allowance drains.
    Running at 200 drains the allowance at 150 Mbit/s net, so a rested peer gets ~60 s at full
    peak, then settles at 50; the allowance refills only while the peer stays under 50 (fully
    after ~3 min quiet). Speed tests, downloads and page loads feel fast; round-the-clock bulk
    traffic (torrent seeding) gets 50 and no more, so one peer can't hog a node's shared link.
    50 Mbit/s is plenty for 4K streaming (~25 Mbit/s) and everything lighter. Peak <= sustained
    turns bursting off (a flat ceiling).
- Tier lookup is just `entitlements[pubkey].paid_until > now` — flips instantly when the chain
  scanner sees a payment, no reconnect needed.
- Both limits are config-driven (app-spec env), so we can raise the premium cap later if nodes with
  faster uplinks become the norm, without a code change.

### Entitlement engine (chain scanner)
See `04-payments.md` for the protocol. Implementation notes:
- On boot: page through payment-address history (host node insight mirror at `:16127/explorer`,
  public explorer as fallback), filter txs with valid `CVPN1:` OP_RETURN memos and amount ≥ one
  day's worth of the price in force at each tx's height (`CVPN_PRICE_SCHEDULE`, docs/04), build
  `keyhash → paid_until` map (payments stack pro-rata by the day, capped at +24 months prepaid).
  The block height is read BEFORE the history and txs above it are left for the next poll.
  Unconfirmed (mempool, `blockheight -1`) items are skipped, never treated as crossing the
  cursor. Every scan re-reads 40 blocks below the cursor — the height comes from the host
  daemon but history usually from the explorer, which can lag it — and a persisted set of
  already-folded txids makes that re-read idempotent (also absorbing shallow reorgs and page
  shifts). A grant is never applied twice.
  - The address-history source is probed once per process and remembered — a node lacking the
    route would otherwise cost a failed request on every page of every poll — and a node that
    starts failing drops back to the explorer and gets re-probed. A page that decodes but reports
    nothing is treated as "route absent" rather than "no payments": guessing wrong there would
    silently grant nobody premium.
- **Snapshot** (`/data/entitle.state`, `CVPN_ENTITLE_STATE_FILE`): the map and its block cursor
  are checkpointed — immediately when a grant lands, otherwise at most once a minute, and on
  shutdown. A restart resumes from the cursor instead of replaying the whole address (thousands
  of sequential pages on a busy address, serving free-only throughout), which matters because a
  Flux app update redeploys every container.
  - Unlike the peer cache this is **purely a cache**: every value is recomputable from chain, so
    a missing, corrupt, or mismatched file just means a full rescan and is never fatal. The file
    records the payment address and price it was derived under and is discarded if either
    changed — repricing or repointing the fleet changes what every historical tx granted.
  - Expired codes are pruned on write: `stack()` treats a past `paid_until` exactly like an
    absent entry, so retaining them would only grow the file for the life of the deployment.
- Then poll `getblockcount` every 15 s; on new block, scan its txs for the payment address.
  Optional 0-conf fast path via `getsingleaddressmempool` marks "pending" and unlocks premium
  optimistically ≤ 2 min, confirmed at 1 conf (30 s blocks make this nearly instant anyway).
- Entirely deterministic from chain state → all gateways agree without talking to each other.

### Control API (HTTPS :51821)
- Endpoints: `POST /v1/enroll`, `GET /v1/status/{pubkey}`, `GET /v1/info` (see 01).
- TLS: self-signed cert, pinned by SPKI hash published in `/v1/info` of every other gateway and in
  signed directory — v1 pragmatic option: serve over plain HTTP but sign response bodies with the
  gateway's WireGuard private key (clients already learn the WG pubkey via discovery; signature
  proves you're talking to the real gateway; enrollment request contains only a public key, nothing
  secret). Decide in 08-open-questions.
- Anti-abuse on enroll: per-IP rate limit + small PoW (hashcash-style, ~1 s of client work) —
  prevents peer-table exhaustion.
  - The rate limit is a **token bucket** (burst 8, then one per 2 s), not a fixed window,
    because many legitimate users share one address: a mobile carrier's CGNAT fronts thousands
    of subscribers, and a hard one-per-2s rejected the second of them to open the app. The
    sustained rate is unchanged, so an abuser gains only the bounded burst — each attempt still
    costs a fresh PoW, and the peer-table ceiling is enforced separately.

### Abuse controls (see 06 for policy)
- Outbound port policy: block 25/465/587 (SMTP) always; v1 launches with a conservative exit
  allowlist (~80/443/8080/DNS/QUIC/common app ports, expand over time — the Tor playbook).
- Per-peer connection-rate ceilings (SYN/s, new-flows/s) to blunt scanners and DDoS-via-us.
- No traffic logging. Volume counters per peer in memory only (for rate limiting and `/v1/status`).

### DNS (gateway 0.4.2+)
Clients are told to use `1.1.1.1` (enroll `dns`), so their lookups travel inside the tunnel and
never touch their own network's resolver. Relayed as-is, though, they would leave the gateway as
plain DNS — readable by the Flux node's operator and network, and rewritable by networks in the
gateway's own country that intercept port 53. So the forwarder doesn't relay port-53 flows to
a known public resolver: `internal/dnsproxy` answers them in-process and sends each lookup on as
**DNS over HTTPS** (RFC 8484, HTTP/2) to the **same provider the client addressed**:

| Client sends to | Answered over DoH by |
|---|---|
| `1.1.1.1`, `1.0.0.1` (the default) | Cloudflare `cloudflare-dns.com` |
| `1.1.1.2`, `1.0.0.2` / `1.1.1.3`, `1.0.0.3` | Cloudflare for Families: malware / malware + adult |
| `9.9.9.9`, `149.112.112.112` | Quad9 `dns.quad9.net` |
| `194.242.2.2` (0.4.4+) | Quad9, standing in for Mullvad's DNS (retired 2 Nov 2026, see below) |
| `94.140.14.14`, `94.140.15.15` | AdGuard DNS `dns.adguard-dns.com` (ads + trackers) |
| `8.8.8.8`, `8.8.4.4` | Google `dns.google` |
| `86.54.11.1`, `86.54.11.201` (0.4.3+) | DNS4EU Protective `protective.joindns4.eu` (malware + phishing) |

- **Choice by address.** Because the provider follows the destination, a client picks its
  resolver just by its `DNS =` address — the basis for the apps' DNS choice — and apps that
  hard-code a resolver keep getting that resolver. Any other destination isn't intercepted.
- **No bootstrap.** DoH dials the provider's own addresses (TLS verified against its hostname),
  so the node's resolver is never consulted.
- **Fallback.** If DoH to a provider fails, the lookup goes out as ordinary DNS to the same
  address (availability over strictness); three failures in a row skip DoH for a minute so a
  network that blocks DoH costs one slow lookup per minute, not every lookup.
  `/v1/info` `dns` counts `encrypted` vs `fallbacks`, so a node stuck in fallback is visible.
- **Retired resolvers** (`Provider.Retired`). Mullvad shuts its public DNS down by
  2 November 2026 and points users to Quad9. Mobile 1.3.1 and web configs made on 2026-10-16
  offered it (`194.242.2.2`, DoH only — it never answered port 53), so from 0.4.4 Quad9 answers
  that address, fallback included (plain DNS goes to `9.9.9.9`), and those configs keep working.
  The web app dropped Mullvad at once and moves a saved Mullvad choice to Quad9; mobile and
  desktop do the same from their next release after 1.3.1 / 1.4.1.
- **UDP sizing.** DoH answers can exceed what the client accepts over UDP; they are fitted to the
  client's EDNS size (512 without EDNS, at most 1232) or truncated (TC), and the client's TCP
  retry is answered the same way.
- **Not DNS on port 53** (another protocol tunnelled over it): detected on a flow's first message,
  which is then relayed unchanged.
- **No logs.** Lookups live in memory for their round trip; only lifetime counters exist.
- `CVPN_DNS_DOH=false` turns it off (plain relay, `dns.mode: "plain"`) — an operational escape hatch.

### Self-description
- On boot, read `http://fluxnode.service:16101/hostinfo` → node public IP, geo
  (continent/country/region), benchmark scores → served at `/v1/info` and used to pick the
  advertised WG endpoint.
- Watch own app spec (`/apps/appspecifications/$FLUX_APP_NAME` on the host node, every 5 min)
  for price changes and hot-apply appended entries (`watchPriceSpec`, docs/04) — a Flux
  redeploy can take hours per node; this takes minutes. History edits and all other env changes
  wait for the redeploy. At boot the engine starts from the on-chain spec's schedule when it
  differs from the (frozen) container env.

## Container image
- `FROM scratch` (or alpine for debuggability) + static Go binary. ~15–20 MB.
- Public repo `runonflux/cumulusvpn-gateway` (or final brand org), tag + digest pinned in app spec,
  reproducible build via CI (`SOURCE_DATE_EPOCH`, `-trimpath`) so anyone can verify digest ↔ source.

## Testing strategy
- Unit: memo parsing, entitlement math, rate limiter.
- Integration: docker-compose sim — gateway + `fluxd`-mock (canned insight responses) + WG client
  container; assert throttle at 100 KB/s, payment → unthrottled within one poll cycle.
- Load: iperf3 through the tunnel; soak with 500 simulated peers.
- On-network: deploy 3-instance test spec on Flux testnet/mainnet with tiny expire; validate
  UDP reachability across Cumulus/Nimbus/Stratus and UPnP-NAT'd nodes (some consumer-hosted nodes
  may have broken UPnP UDP — measure the real success rate; this informs whether we filter for
  datacenter/static-ip nodes only).

## Risks & mitigations
| Risk | Mitigation |
|---|---|
| Netstack throughput below expectation | Benchmark at M1; size instances/counts accordingly; wireguard-go batching + gVisor tuning; worst case raise per-instance CPU. |
| UDP blocked on some client networks | Phase-2: wstunnel-style WebSocket transport option on 51821 (userspace-safe). Never udp2raw (needs raw sockets). |
| Node operator observes traffic | Documented threat model; E2E TLS is the norm; roadmap: two-hop mode (entry gateway → exit gateway) reusing the same infrastructure. |
| Instance migration breaks sessions | staticip flag + client auto-failover via discovery refresh (05). |

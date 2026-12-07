# 10 — API contract (byte-level source of truth)

Every component — gateway (Go), `core-ts`, web, desktop, mobile — MUST implement exactly this.
When in doubt, this doc wins. Cross-checked against the gateway source in `gateway/`.

## Ports (fixed by the Flux app spec, host-mapped 1:1)

| Port | Proto | Purpose |
|---|---|---|
| 51820 | UDP (+TCP auto) | WireGuard |
| 51821 | TCP | Control API (HTTP, signed bodies) |

## Keys

- **WireGuard keypair**: Curve25519 / X25519. 32-byte private (clamped scalar) and public.
  Encoded as **standard base64** (`base64.StdEncoding`, with `=` padding) everywhere on the wire.
  JS: `@noble/curves/ed25519`→`x25519`; Swift: Curve25519 (CryptoKit) or WireGuardKit; Kotlin:
  the wireguard-android `KeyPair`.
- **Directory / gateway signing key**: Ed25519, 32-byte public, base64.

## Payment code & memo

```
rawPub   = base64Decode(publicKeyB64)          // 32 bytes
code     = base58btc( sha256(rawPub)[0:20] )   // Bitcoin alphabet, ~27 chars
memo     = "CVPN1:" + code
```
- base58 alphabet: `123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz`.
- `sha256` is over the **raw 32 pubkey bytes**, not the base64 string. Take the **first 20 bytes**.
- Reference impl: `gateway/internal/entitle/entitle.go` `PaymentCode()` + `base58Encode()`.

## Proof-of-work (enroll anti-flood)

- Difficulty: **20 leading zero bits** of `sha256(utf8(publicKeyB64) || utf8(nonce))`.
- **`nonce` is the DECIMAL STRING of a counter** (`"0"`, `"1"`, …) so it round-trips through JSON
  and every language hashes identical bytes. Client increments from 0 until the hash qualifies.
- Leading-zero-bits check: `full = bits/8` bytes must be `0x00`; if `rem = bits%8` then the next
  byte AND `(0xff << (8-rem))` must be `0`.
- Reference: `gateway/internal/api/pow.go` (`solvePoW`, `hasLeadingZeroBits`).

## Signed responses

Every 2xx control-API body is:
```json
{ "status": "success", "data": <object> }
```
plus headers:
- `X-CVPN-Signature`: base64( Ed25519_sign(gatewaySignKey, exactResponseBodyBytes) )
- `X-CVPN-Sign-PubKey`: base64(gateway Ed25519 public key)

Clients **verify** the signature over the exact received bytes using the `sign_pubkey` learned from
`/v1/info` (ideally pinned via the signed directory). Errors are:
```json
{ "status": "error", "data": { "code": "<http>", "name": "<slug>", "message": "<human>" } }
```

## Endpoints (base `http://<gatewayIP>:51821`)

### POST /v1/enroll
Request:
```json
{ "pubkey": "<wg pub base64, 32 bytes>", "pow_nonce": "<decimal string>" }
```
Response `data`:
```json
{
  "server_pubkey":   "<wg pub base64>",
  "endpoint":        "<nodeIP>:51820",
  "assigned_ip":     "10.8.x.y",
  "dns":             "1.1.1.1",
  "payment_address": "t1...",
  "payment_memo":    "CVPN1:<code>",
  "price_flux":      20
}
```
`price_flux` is the price quoted for the next block (the schedule entry in force there — see
the entitlement rule below). `/v1/info` carries the same `price_flux` plus the full
`price_schedule` string, so the fleet's price can be audited from outside.
Errors: `bad_pubkey`, `bad_pow`, `rate_limited` (429, 1 enroll/IP/2s), `at_capacity`,
`free_full`. Re-enrolling the same pubkey is idempotent (returns the existing assigned IP).

### GET /v1/status/{pubkey}
`pubkey` is the base64 WG pubkey, URL-path-escaped. Response `data`:
```json
{ "tier": "free" | "premium", "paid_until": "<RFC3339>", "bytes_used": 0, "enrolled": true }
```
`enrolled` (gateway 0.4.6+) — whether this key currently holds a slot on this gateway. Absent on
older gateways: read missing as *unknown*. A web-issued `.conf` cannot re-enroll, so this is how a
page tells an evicted key (a free tunnel left off longer than `CVPN_FREE_IDLE_HOURS`, default 48)
from a healthy one.

### GET /v1/info
Response `data`:
```json
{
  "country": "DE", "region": "HE", "city": "Frankfurt",
  "load": 0.12, "capacity": 1988,
  "version": "0.2.0", "min_client_version": "0.1.0",
  "build_commit": "<full git sha, optional>",
  "peers_persisted": true,
  "server_pubkey": "<wg pub base64>", "sign_pubkey": "<ed25519 pub base64>",
  "transports": [{ "type": "wg", "port": 51820 }],
  "dns": { "mode": "doh", "encrypted": 1042, "fallbacks": 0, "failed": 0 },
  "peers": { "enrolled": 182, "never_connected": 3, "active_24h": 41, "active_7d": 97 }
}
```

**`transports`** — the DPI-resistance negotiation array (docs/15-transports.md): the
transports this gateway can serve, each `{ "type", "port", "params"? }`. `type` is a
stable slug (`"wg"` = vanilla WireGuard; later `"awg"` = AmneziaWG, `"wg-tls"` =
WireGuard-over-TLS); `port` is where that transport listens; optional `params`
carries transport-specific knobs (e.g. AmneziaWG obfuscation values), absent for
`wg`. A client dials the best transport it *implements* that the gateway advertises,
and ignores types it doesn't. Backward compatibility: a **pre-negotiation (0.1.0)
gateway omits the field entirely** — clients then assume vanilla WireGuard on `51820`,
so old gateways and old apps keep interoperating with no flag-day. The array rides the
signed body, so it is covered by the `X-CVPN-Signature` with no separate signing.

**`peers_persisted`** — whether enrollments on this gateway survive a restart. `false`
means the node reverted to holding the peer table only in memory (an unwritable `/data`,
or a peer cache it could not read and so declined to overwrite), so every peer it
registers is lost at the next restart. Nothing else distinguishes such a node from
outside: it keeps enrolling clients and advertising capacity. It matters most for a
statically-issued `.conf`, which cannot re-enroll. **Absent** on gateways older than the
persistence release — treat missing as *unknown*, never as `false`.

**`peers`** (gateway 0.4.6+) — how the peer table is used, as counts only (no keys).
`enrolled` is every key holding a slot; `never_connected` is keys that enrolled and have not
completed a single handshake on any transport; `active_24h` / `active_7d` are keys whose last
handshake falls in that window. Capacity alone cannot tell a node full of people from one full
of keys that enrolled and never connected — a large `never_connected` share is the signature of
scripted enrollment. Refreshed by the eviction sweep, so up to 15 minutes stale, and a key
carried over from a pre-0.4.6 cache counts as connected (nothing recorded whether it was).
Absent on older gateways.

**`dns`** (gateway 0.4.2+) — how this gateway handles its peers' DNS (docs/03-gateway.md "DNS").
`mode: "doh"`: lookups to known public resolvers are answered by the gateway and sent on as DNS
over HTTPS; `encrypted` / `fallbacks` / `failed` are lifetime lookup counts (no content is kept),
and `fallbacks` climbing against `encrypted` means DoH is failing from this node and lookups are
going out as plain DNS. `mode: "plain"`: relayed as ordinary DNS (`CVPN_DNS_DOH=false`), no
counters. **Absent** on older gateways, which relay DNS in plain text.

**Reserved param — `params.tier`.** `"premium"` marks a transport as entitled-users-only
(the scarce 443 stealth tier). `/v1/info` is unauthenticated, so the gateway advertises
it to everyone and *enforces* separately: that listener fronts a WireGuard device whose
peer set holds only paid keys, so a free client can reach it but never completes the
inner handshake. Clients must therefore **skip** a `tier: "premium"` transport unless
`/v1/status` reports `premium`, falling back to the next-best transport (e.g. `awg`)
rather than dialling one they can't finish. Any other value — or an absent `params.tier` —
is ungated; unknown values fail **open**, so an old client still works against a gateway
that later introduces further tiers.

## Discovery (no server of ours)

1. For each spec name (`cumulusvpnde`, `cumulusvpnus`, … from the signed directory): `GET
   https://api.runonflux.io/apps/location/<spec>` → `{status, data: [{ip, ...}]}`. For redundancy
   also query 2–3 random Flux nodes directly at `http://<nodeIP>:16127/apps/location/<spec>`.
2. The `ip` field may be `"1.2.3.4"` or `"1.2.3.4:16127"` — strip any port.
3. Probe each candidate `http://<ip>:51821/v1/info`; keep reachable ones. Group by `country`,
   sort by `load` then latency. Cache to disk with a TTL.
4. Cold-start / all-unreachable fallback: the bundled **signed `directory.json`** (last-known
   endpoints). Order: disk cache → live discovery → bundled snapshot. All signature-checked.

## WireGuard client config (what clients produce)

```ini
[Interface]
PrivateKey = <client wg priv base64>
Address = <assigned_ip>/32
DNS = <dns>

[Peer]
PublicKey = <server_pubkey>
Endpoint = <endpoint>
AllowedIPs = 0.0.0.0/0, ::/0
PersistentKeepalive = 25
```
Wallet deep link for payment — the memo MUST be percent-encoded (wallets split the
raw URI on `:`, so an unencoded `CVPN1:<code>` colon misparses the address). Two forms
(see `@cumulusvpn/core` `walletDeepLink`): tap/deep-link uses Zelcore's protocol
`zel:?action=pay&coin=flux&address=<payment_address>&amount=<price_flux>&message=CVPN1%3A<code>`;
the scannable QR uses BIP21 `flux:<payment_address>?amount=<price_flux>&message=CVPN1%3A<code>`.
The wallet `decodeURIComponent`s the memo before signing, so the on-chain OP_RETURN is
exactly `CVPN1:<code>`.

## directory.json (served from cumulusvpn.com, bundled in clients)

```json
{
  "version": 1,
  "updated": "<RFC3339>",
  "payment_address": "t1...",
  "price_flux": 20,
  "specs": ["cumulusvpnde", "cumulusvpnus", "cumulusvpnnl", "..."],
  "seed_gateways": [ { "ip": "1.2.3.4", "country": "DE", "sign_pubkey": "..." } ],
  "sig": "<base64 ed25519 over the canonical JSON of everything above minus `sig`>"
}
```
Signed by the directory key (`CVPN_DIRECTORY_PUBKEY`); clients ship the pubkey and verify.

## Entitlement rule (server-side, deterministic from chain)

A FLUX tx grants premium iff it pays `≥ price/30` (one day's worth) to `payment_address`
**and** carries exactly one valid `CVPN1:<code>` OP_RETURN memo **and** has ≥1 confirmation.
Effect: `paid_until[code] = max(now, paid_until[code]) + days`, where
`days = floor(30 × amount / price)`, stacking, capped at now + 720 days (24 months).
`price` is the effective price of the `CVPN_PRICE_SCHEDULE` at the tx's own block height —
the lowest price in force during the preceding 8,640 blocks (72 h) — so repricing never
re-judges a mined tx (docs/04 "Price in FLUX vs $0.99"; `gateway/internal/price`, with
cross-language vectors in `gateway/internal/price/testdata/vectors.json`).
Whole multiples of `price_flux` grant whole 30-day months exactly as before (pay 3× → 90 days);
fractional amounts grant pro-rata days — the bridge's voucher settlements (docs/18) size their
payout as `ceil(price_zats × days / 30)` zats so this floor never truncates a funded grant.
Reference: `gateway/internal/entitle/entitle.go`.

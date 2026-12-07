// Package api serves the control API on :51821 (docs/03-gateway.md "Control
// API"). It is deliberately tiny: enroll a peer, report a peer's tier, and
// self-describe. Response bodies are signed with a key derived from the
// server's WireGuard key so clients that learned the WG pubkey via discovery
// can verify they are talking to the real gateway (v1 pragmatic option: plain
// HTTP + signed bodies instead of TLS).
package api

import (
	"context"
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"net/netip"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/runonflux/cumulusvpn-gateway/internal/config"
	"github.com/runonflux/cumulusvpn-gateway/internal/dnsproxy"
	"github.com/runonflux/cumulusvpn-gateway/internal/entitle"
	"github.com/runonflux/cumulusvpn-gateway/internal/limiter"
	"github.com/runonflux/cumulusvpn-gateway/internal/wg"
)

// Version is the gateway build version, surfaced in /v1/info. Keep it in step
// with the released image tag by hand: it is a CONST, so the Dockerfile's
// -ldflags -X cannot stamp it (the Go linker only patches string *variables*).
const Version = "0.4.6"

// MinClientVersion is the oldest client the gateway will happily serve.
//
// RESERVED, NOT ENFORCED: no handler consults it and no client version ever
// reaches the server (enroll carries only a pubkey + PoW nonce), so bumping it
// would be a silent no-op that misleads the next reader. Leave it at the
// original floor until a real gate exists (docs/05-clients.md).
const MinClientVersion = "0.1.0"

// BuildCommit is the full git SHA of this build, injected at compile time via
//
//	-ldflags "-X github.com/runonflux/cumulusvpn-gateway/internal/api.BuildCommit=<sha>"
//
// It defaults to "dev" for local builds. Surfaced in /v1/info so the fleet
// dashboard can flag instances running an out-of-date image (the semver Version
// string alone can't — it doesn't change between rebuilds of the same tag).
var BuildCommit = "dev"

// dnsServer is advertised to clients. Lookups to it travel inside the tunnel
// (never via the node's resolver), and the gateway answers them in-process
// and sends them on to Cloudflare as DNS over HTTPS (internal/dnsproxy).
const dnsServer = "1.1.1.1"

// Transport is one dialable way into this gateway, advertised so clients can
// negotiate a DPI-resistant path and fall back. `type` is a stable slug
// ("wg" = vanilla WireGuard); `port` is the port that transport listens on
// (transports may share a port number across TCP/UDP); `params` carries any
// transport-specific knobs (e.g. AmneziaWG obfuscation values), empty for wg.
// A 0.1.0 gateway omits the array entirely — clients treat that as vanilla-only.
type Transport struct {
	Type   string            `json:"type"`
	Port   int               `json:"port"`
	Params map[string]string `json:"params,omitempty"`
}

// Info self-description served at /v1/info.
type Info struct {
	Country          string      `json:"country"`
	Region           string      `json:"region"`
	City             string      `json:"city"`
	Load             float64     `json:"load"`     // 0..1 utilisation estimate
	Capacity         int         `json:"capacity"` // remaining peer slots
	Version          string      `json:"version"`
	ServerPubKey     string      `json:"server_pubkey"` // WG pubkey (base64)
	SignPubKey       string      `json:"sign_pubkey"`   // ed25519 verify key (base64)
	MinClientVersion string      `json:"min_client_version"`
	BuildCommit      string      `json:"build_commit"` // full git SHA of the image build
	Transports       []Transport `json:"transports"`   // dialable transports (negotiation)
	// PeersPersisted reports whether enrollments on this node survive a restart.
	// False means the node reverted to throwing the peer table away — an
	// unwritable /data, or a cache it could not read and so declined to write.
	// Nothing else distinguishes such a node from outside: it keeps enrolling
	// peers and advertising capacity, and only loses them at the next restart.
	// Additive and optional, so a 0.1.0 client that never reads it is unaffected.
	PeersPersisted bool `json:"peers_persisted"`
	// PriceFlux is what this gateway quotes for a 30-day month right now, and
	// PriceSchedule the full schedule it judges payments by (internal/price).
	// Public knowledge (both are on-chain in the app spec); served so the
	// fleet's price can be audited from outside — a reprice has converged
	// when every instance reports the same schedule. Additive, like
	// PeersPersisted.
	PriceFlux     float64 `json:"price_flux,omitempty"`
	PriceSchedule string  `json:"price_schedule,omitempty"`
	// DNS reports how this gateway handles its peers' DNS (docs/03-gateway.md
	// "DNS"). Additive: a pre-0.4.2 gateway omits it and relays DNS in plain
	// text.
	DNS *DNSInfo `json:"dns,omitempty"`
	// Peers is how the peer table is being used — counts only, never keys
	// (docs/03-gateway.md "Peer management"). Capacity alone cannot tell a node
	// full of people from one full of keys that enrolled and never connected.
	// Refreshed by the eviction sweep, so up to one sweep stale. Additive: a
	// pre-0.4.6 gateway omits it.
	Peers *wg.PeerStats `json:"peers,omitempty"`
}

// DNSInfo is /v1/info's view of the DNS proxy.
type DNSInfo struct {
	// Mode is "doh" when lookups to known resolvers are answered here and sent
	// on as DNS over HTTPS, "plain" when relayed as ordinary DNS
	// (CVPN_DNS_DOH=false).
	Mode string `json:"mode"`
	// Lifetime lookup counters (doh mode only). Fallbacks climbing against
	// Encrypted means DoH is failing from this node (blocked or unreachable)
	// and lookups are going out as plain DNS.
	*dnsproxy.Stats
}

// ExtraTransport pairs an additional listener's device with the transport entry
// advertised for it in /v1/info. Enrolled peers are mirrored onto Device (same
// assigned IP) so a single enrollment works over any transport; s.dev remains
// the address-allocation authority.
type ExtraTransport struct {
	Device    *wg.Device
	Advertise Transport
	// PremiumOnly restricts Device's peer set to entitled (premium) keys — the
	// enforcement behind a premium-gated transport (docs/15-transports.md). A
	// free key is simply never mirrored here, so it can reach the listener but
	// never completes the inner WireGuard handshake. Membership is reconciled as
	// entitlement changes (a peer that pays after enrolling is added, an expired
	// one removed) by the gateway's syncTiers loop via SyncPremiumPeers.
	PremiumOnly bool
}

// Server is the control API.
type Server struct {
	cfg          *config.Config
	dev          *wg.Device
	extra        []ExtraTransport
	ent          *entitle.Engine
	lim          *limiter.Manager
	info         Info
	signKey      ed25519.PrivateKey
	nodePublicIP string // fallback endpoint IP from fluxnode hostinfo
	dns          *dnsproxy.Proxy

	mu       sync.Mutex
	nextHost uint32                   // rolling host part for 10.8.x.y assignment
	enrollIP map[string]*enrollBucket // per-IP enroll token bucket (rate limit)
	powSeen  map[string]struct{}      // spent PoW nonces, current generation
	// powSeenPrev is the previous nonce generation, kept readable so a nonce
	// stays rejected across a rotation (see GC). Rotation is what bounds the
	// replay guard's memory without timestamping every entry.
	powSeenPrev  map[string]struct{}
	powRotatedAt time.Time

	// enrollMu serializes the capacity-check → assign → AddPeer(+mirror) section
	// of handleEnroll so two concurrent enrolls for the SAME pubkey (client
	// roaming, IPv4/IPv6 racing, a NAT pool — allowEnroll is keyed per source IP,
	// not per pubkey) can't both miss the PeerAddr check and allocate two IPs
	// (leaking one from the pool + accumulating two allowed_ips on the peer).
	enrollMu sync.Mutex

	// throughputBps is the current aggregate forwarding rate in bytes/s, updated
	// by SampleLoad; feeds the real (bandwidth) component of /v1/info load.
	throughputBps atomic.Uint64
}

// New builds the control API server. info fields (geo) come from fluxnode;
// nodePublicIP is the hostinfo public IP used as the endpoint fallback when
// FLUX_NODE_HOST_IP is unset (local dev).
func New(cfg *config.Config, dev *wg.Device, ent *entitle.Engine, lim *limiter.Manager, info Info, nodePublicIP string, extra ...ExtraTransport) *Server {
	s := &Server{
		cfg:          cfg,
		dev:          dev,
		extra:        extra,
		ent:          ent,
		lim:          lim,
		info:         info,
		nodePublicIP: nodePublicIP,
		nextHost:     2, // .0.1 is the gateway, start clients at .0.2
		enrollIP:     make(map[string]*enrollBucket),
		powSeen:      make(map[string]struct{}),
		powSeenPrev:  make(map[string]struct{}),
		powRotatedAt: time.Now(),
	}
	s.signKey = deriveSignKey(dev.PrivateKey())
	s.info.ServerPubKey = dev.PublicKey()
	s.info.SignPubKey = base64.StdEncoding.EncodeToString(s.signKey.Public().(ed25519.PublicKey))
	s.info.Version = Version
	s.info.MinClientVersion = MinClientVersion
	s.info.BuildCommit = BuildCommit
	// Advertise the transports this gateway can serve: always vanilla, plus any
	// additional (obfuscated/TLS) listeners. The array rides the signed /v1/info
	// body, so it needs no separate signing.
	s.info.Transports = []Transport{{Type: "wg", Port: config.WGListenPort}}
	for _, e := range extra {
		s.info.Transports = append(s.info.Transports, e.Advertise)
	}
	return s
}

// SetDNS reports p's mode and counters in /v1/info (nil = plain DNS).
func (s *Server) SetDNS(p *dnsproxy.Proxy) { s.dns = p }

// Handler builds the HTTP routes.
func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/v1/enroll", s.handleEnroll)
	mux.HandleFunc("/v1/status/", s.handleStatus)
	mux.HandleFunc("/v1/info", s.handleInfo)
	return mux
}

// --- enroll ---

type enrollRequest struct {
	PubKey   string `json:"pubkey"`
	PoWNonce string `json:"pow_nonce"` // hashcash-style solution over pubkey
}

type enrollResponse struct {
	ServerPubKey   string  `json:"server_pubkey"`
	Endpoint       string  `json:"endpoint"`
	AssignedIP     string  `json:"assigned_ip"`
	DNS            string  `json:"dns"`
	PaymentAddress string  `json:"payment_address"`
	PaymentMemo    string  `json:"payment_memo"`
	PriceFlux      float64 `json:"price_flux"`
}

func (s *Server) handleEnroll(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeErr(w, http.StatusMethodNotAllowed, "method_not_allowed", "POST only")
		return
	}
	if !s.allowEnroll(clientIP(r)) {
		writeErr(w, http.StatusTooManyRequests, "rate_limited", "enroll rate limit")
		return
	}

	var req enrollRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096)).Decode(&req); err != nil {
		writeErr(w, http.StatusBadRequest, "bad_request", "invalid JSON")
		return
	}

	// Validate pubkey: base64 of exactly 32 bytes.
	raw, err := base64.StdEncoding.DecodeString(req.PubKey)
	if err != nil || len(raw) != 32 {
		writeErr(w, http.StatusBadRequest, "bad_pubkey", "pubkey must be base64 of 32 bytes")
		return
	}

	// Light hashcash PoW: require leading-zero-bits over sha256(pubkey||nonce).
	if !s.checkPoW(req.PubKey, req.PoWNonce) {
		writeErr(w, http.StatusForbidden, "bad_pow", "invalid or missing proof-of-work")
		return
	}

	// Serialize check → assign → register so a concurrent same-pubkey enroll
	// can't slip between the PeerAddr check and AddPeer and double-allocate (see
	// enrollMu). assign() takes s.mu internally; enrollMu is a distinct lock, so
	// no deadlock. Scope: released right after registration (below), BEFORE the
	// network I/O of writeSigned, so enrolls don't serialize on response writes.
	// The defer is a safety net for the early error returns.
	s.enrollMu.Lock()
	enrollUnlocked := false
	unlockEnroll := func() {
		if !enrollUnlocked {
			enrollUnlocked = true
			s.enrollMu.Unlock()
		}
	}
	defer unlockEnroll()

	// Capacity guards (docs/03-gateway.md "Capacity guards").
	premium, _ := s.ent.Tier(req.PubKey)
	free, total := s.lim.Counts()
	_, existed := s.dev.PeerAddr(req.PubKey)
	if !existed {
		if total >= s.cfg.MaxPeersTotal {
			writeErr(w, http.StatusServiceUnavailable, "at_capacity", "gateway full")
			return
		}
		if !premium && free >= s.cfg.MaxPeersFree {
			writeErr(w, http.StatusServiceUnavailable, "free_full", "free tier full")
			return
		}
	}

	// Assign (or reuse) a tunnel address and register the peer.
	assigned, err := s.assign(req.PubKey)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "assign_failed", err.Error())
		return
	}
	if err := s.dev.AddPeer(req.PubKey, assigned); err != nil {
		writeErr(w, http.StatusInternalServerError, "add_peer_failed", err.Error())
		return
	}
	// Mirror the peer onto every additional transport that has its OWN device
	// (e.g. the obfuscated listener) with the SAME assigned IP, so one enrollment
	// works whichever transport the client dials. Transports with a nil Device
	// (e.g. wg-tls, which relays into the vanilla device) need no mirroring.
	// s.dev stays the allocation authority. If a mirror fails on a NEW enrollment,
	// roll back the peers we added this call so the client isn't left
	// half-provisioned (vanilla works, obfs doesn't) — a clean error it can retry.
	// For a REUSED enrollment we don't roll back: the peer was already working on
	// every device before this call, and a transient mirror failure shouldn't
	// deregister it — a retry re-syncs.
	// A PremiumOnly transport takes only entitled keys — `premium` was already
	// resolved above for the capacity guard, so no extra entitlement lookup. A
	// free key is skipped (not an error): it can reach the listener but can't
	// complete the inner WG handshake. syncTiers adds it later if they pay.
	for i, e := range s.extra {
		if e.Device == nil || (e.PremiumOnly && !premium) {
			continue
		}
		if err := e.Device.AddPeer(req.PubKey, assigned); err != nil {
			if !existed {
				_ = s.dev.RemovePeer(req.PubKey)
				// Roll back only devices we actually added to (same predicate).
				for _, prior := range s.extra[:i] {
					if prior.Device == nil || (prior.PremiumOnly && !premium) {
						continue
					}
					_ = prior.Device.RemovePeer(req.PubKey)
				}
			}
			writeErr(w, http.StatusInternalServerError, "add_peer_failed", err.Error())
			return
		}
	}
	// Ensure the limiter reflects the current tier immediately.
	s.lim.SetTier(req.PubKey, premium)
	// Registration is done — release the enroll lock before the response I/O.
	unlockEnroll()

	resp := enrollResponse{
		ServerPubKey:   s.dev.PublicKey(),
		Endpoint:       fmt.Sprintf("%s:%d", s.publicIP(), config.WGListenPort),
		AssignedIP:     assigned.String(),
		DNS:            dnsServer,
		PaymentAddress: s.cfg.PaymentAddress,
		PaymentMemo:    "CVPN1:" + entitle.PaymentCode(req.PubKey),
		PriceFlux:      s.ent.Quote(),
	}
	s.writeSigned(w, resp)
}

// assign returns the peer's existing address or the next free 10.8.x.y.
func (s *Server) assign(pubkey string) (netip.Addr, error) {
	if addr, ok := s.dev.PeerAddr(pubkey); ok {
		return addr, nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	// 10.8.0.0/16 minus .0.0 (network) and .0.1 (gateway). Walk host part.
	// The assignment itself IS persisted (peercache.go) and restored into the
	// device before the API serves, so a restart hands a returning peer the same
	// address — which matters because the web client's issued .conf pins it.
	// nextHost deliberately isn't persisted: the loop below skips addresses the
	// restored table already holds, so restarting the scan at the bottom of the
	// range is correct, just marginally slower.
	// POC: still a monotonic allocator — it does not recycle freed addresses
	// until it wraps.
	for i := 0; i < 65534; i++ {
		host := s.nextHost
		s.nextHost++
		if s.nextHost >= 1<<16 {
			s.nextHost = 2
		}
		b2 := byte(host >> 8)
		b3 := byte(host & 0xff)
		if b3 == 0 || b3 == 255 { // skip network/broadcast-ish hosts
			continue
		}
		addr := netip.AddrFrom4([4]byte{10, 8, b2, b3})
		if _, taken := s.dev.PeerByAddr(addr); !taken {
			return addr, nil
		}
	}
	return netip.Addr{}, fmt.Errorf("address pool exhausted")
}

// --- status ---

type statusResponse struct {
	Tier      string    `json:"tier"` // "free" | "premium"
	PaidUntil time.Time `json:"paid_until"`
	BytesUsed uint64    `json:"bytes_used"`
	// Enrolled reports whether this key currently holds a slot on this
	// gateway (0.4.6+; absent before, which a client must read as unknown).
	// A web-issued .conf cannot re-enroll, so this is how the web page tells
	// a config whose key was evicted — a free tunnel left off longer than
	// CVPN_FREE_IDLE_HOURS — from one that is fine.
	Enrolled bool `json:"enrolled"`
}

func (s *Server) handleStatus(w http.ResponseWriter, r *http.Request) {
	pubkey := strings.TrimPrefix(r.URL.Path, "/v1/status/")
	// Validate the pubkey shape (base64 of 32 bytes) before any lookup. This
	// endpoint is unauthenticated (no PoW, no rate limit), so reject garbage keys
	// up front — and read the byte counter with the NON-creating BytesOf, never
	// Get, so a flood of /v1/status queries can't manufacture phantom limiter
	// peers and starve the enroll capacity guard.
	if raw, err := base64.StdEncoding.DecodeString(pubkey); err != nil || len(raw) != 32 {
		writeErr(w, http.StatusBadRequest, "bad_pubkey", "pubkey must be base64 of 32 bytes")
		return
	}
	premium, paidUntil := s.ent.Tier(pubkey)
	tier := "free"
	if premium {
		tier = "premium"
	}
	resp := statusResponse{
		Tier:      tier,
		PaidUntil: paidUntil,
		BytesUsed: s.lim.BytesOf(pubkey),
	}
	_, resp.Enrolled = s.dev.PeerAddr(pubkey)
	s.writeSigned(w, resp)
}

// --- info ---

func (s *Server) handleInfo(w http.ResponseWriter, _ *http.Request) {
	info := s.info
	free, total := s.lim.Counts()
	remaining := s.cfg.MaxPeersTotal - total
	if remaining < 0 {
		remaining = 0
	}
	// The free ceiling binds first and independently: a node at MaxPeersFree
	// rejects every new free enrollment while total headroom may still look
	// ample. Reporting only the total made such a node advertise capacity it
	// could not honour, so the directory kept steering free users at a gateway
	// that would 503 them. Advertise whichever headroom actually binds.
	if freeRemaining := s.cfg.MaxPeersFree - free; freeRemaining < remaining {
		if freeRemaining < 0 {
			freeRemaining = 0
		}
		remaining = freeRemaining
	}
	info.Capacity = remaining
	// Read live rather than from the cached struct: persistence health flips at
	// runtime the moment /data stops accepting writes.
	info.PeersPersisted = s.dev.PersistHealthy()
	st := s.dev.Stats(time.Now())
	info.Peers = &st
	if s.dns != nil {
		st := s.dns.Stats()
		info.DNS = &DNSInfo{Mode: "doh", Stats: &st}
	} else {
		info.DNS = &DNSInfo{Mode: "plain"}
	}
	// Load is the BINDING constraint — whichever of peer-occupancy or real
	// bandwidth is more saturated — so clients load-balance on what actually
	// limits a node. Peer ratio catches "full of idle peers"; throughput ratio
	// (live sampler ÷ configured capacity) catches "few heavy peers".
	var load float64
	if s.cfg.MaxPeersTotal > 0 {
		load = float64(total) / float64(s.cfg.MaxPeersTotal)
	}
	// bytesPerMbit: 1 Mbit/s = 125_000 bytes/s (base-10 networking units).
	if capBps := float64(s.cfg.CapacityMbps) * 125_000; capBps > 0 {
		if bw := float64(s.throughputBps.Load()) / capBps; bw > load {
			load = bw
		}
	}
	if load > 1 {
		load = 1
	}
	info.Load = load
	if s.ent != nil {
		info.PriceFlux = s.ent.Quote()
		info.PriceSchedule = s.ent.Schedule().String()
	}
	s.writeSigned(w, info)
}

// SampleLoad periodically samples aggregate throughput so /v1/info reports a
// real bandwidth-utilisation figure, not just a peer-count ratio. It runs until
// ctx is cancelled; start it once from main (`go srv.SampleLoad(ctx)`).
func (s *Server) SampleLoad(ctx context.Context) {
	const interval = 5 * time.Second
	t := time.NewTicker(interval)
	defer t.Stop()
	last := s.lim.TotalBytes()
	lastAt := time.Now()
	for {
		select {
		case <-ctx.Done():
			return
		case now := <-t.C:
			total := s.lim.TotalBytes()
			// Counters are monotonic (bytes since boot); a peer removal can only
			// lower the sum, so guard against a negative delta.
			if dt := now.Sub(lastAt).Seconds(); dt > 0 && total >= last {
				s.throughputBps.Store(uint64(float64(total-last) / dt))
			}
			last, lastAt = total, now
		}
	}
}

// SyncPremiumPeers reconciles one peer's membership of every PremiumOnly
// transport device with its current entitlement — the other half of the gate.
//
// Enrollment only mirrors a key onto a premium device if it was already paid up
// (handleEnroll), but entitlement moves after that: a payment confirms minutes
// later, and a subscription expires on its own. Without this reconcile a user
// who pays after enrolling would be stuck failing the inner handshake until they
// re-enrolled, and an expired one would keep premium access forever. The gateway
// calls this from its syncTiers loop for every enrolled peer.
//
// Cheap and idempotent: it only touches a device when membership actually has to
// change, so the common (steady-state) case issues no UAPI writes at all.
func (s *Server) SyncPremiumPeers(pubkey string, premium bool) {
	for _, e := range s.extra {
		if e.Device == nil || !e.PremiumOnly {
			continue
		}
		_, onDevice := e.Device.PeerAddr(pubkey)
		switch {
		case premium && !onDevice:
			// s.dev is the address authority; skip if it isn't enrolled there.
			if addr, ok := s.dev.PeerAddr(pubkey); ok {
				_ = e.Device.AddPeer(pubkey, addr)
			}
		case !premium && onDevice:
			_ = e.Device.RemovePeer(pubkey)
		}
	}
}

// Bounds for the GC of the control API's two unbounded maps. powGeneration is
// the rotation period, so a spent PoW nonce stays rejected for between one and
// two periods (see GC).
const (
	// enrollWindow is the sustained per-source-IP enroll rate (see allowEnroll):
	// one token per window. The GC's sweep threshold is derived from it and
	// enrollBurst so the three can't drift apart.
	enrollWindow = 2 * time.Second
	// enrollBurst is how many enrolls one IP may spend at once — the headroom
	// that keeps a CGNAT address shared by thousands of mobile subscribers from
	// rejecting everyone but the first to connect.
	enrollBurst   = 8
	gcInterval    = 30 * time.Second
	powGeneration = 5 * time.Minute
	// maxPowSeen caps live nonces so an enroll flood degrades into a SHORTER
	// replay window rather than an OOM kill. An entry is the map key
	// `pubkey|nonce`, bounded to 44+1+maxNonceLen ≈ 109 B by the pubkey and
	// nonce validation in handleEnroll/checkPoW (without that bound the entry
	// size would be attacker-controlled and this count-based cap would be
	// meaningless). Two live generations → ~250 MB worst case on a 1 GB node.
	maxPowSeen = 1 << 20
)

// GC bounds the two maps that would otherwise grow for the process lifetime:
// the per-IP enroll rate limiter and the spent-PoW-nonce replay guard. It runs
// until ctx is cancelled; start it once from main (`go srv.GC(ctx)`).
//
// enrollIP: a bucket that has refilled to full is indistinguishable from an
// absent one — allowEnroll starts an unseen IP at full — so sweeping exactly
// at full is provably behaviour-neutral. That takes enrollBurst × enrollWindow
// of idle time, which is why the threshold is derived rather than a constant.
//
// powSeen: rotated in generations instead of timestamped per entry — an O(1)
// swap that keeps the previous generation readable, so a nonce stays rejected
// for powGeneration..2×powGeneration and the whole old generation is freed at
// once. The window is finite rather than forever, which is sound because a nonce
// is bound to its pubkey (it is hashed in AND part of the map key), re-enrolling
// an existing pubkey is idempotent (same address, no new peer/limiter slot), and
// allowEnroll rate-limits per source IP anyway — so the replay an expiry permits
// buys an attacker strictly less than solving a fresh nonce, which they can
// already afford at that rate.
//
// Takes only s.mu and calls nothing while holding it, so it cannot participate
// in a lock cycle with the enrollMu → mu → device-lock chain.
func (s *Server) GC(ctx context.Context) {
	t := time.NewTicker(gcInterval)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case now := <-t.C:
			s.gcOnce(now)
		}
	}
}

// gcOnce is one GC pass, split out so tests can drive it deterministically.
func (s *Server) gcOnce(now time.Time) {
	s.mu.Lock()
	defer s.mu.Unlock()
	// Deleting during range is defined behaviour in Go.
	for ip, b := range s.enrollIP {
		if b.tokensAt(now) >= enrollBurst {
			delete(s.enrollIP, ip)
		}
	}
	if now.Sub(s.powRotatedAt) >= powGeneration || len(s.powSeen) > maxPowSeen {
		s.powSeenPrev = s.powSeen
		s.powSeen = make(map[string]struct{}, len(s.powSeen))
		s.powRotatedAt = now
	}
}

// --- signing + helpers ---

// deriveSignKey turns the 32-byte WG private key into a stable ed25519 key by
// using sha256(wgPriv) as the ed25519 seed. POC: the design doc allows "the
// WG key or ed25519"; deriving a dedicated ed25519 key keeps signing off the
// curve25519 key and lets clients verify with sign_pubkey from /v1/info.
func deriveSignKey(wgPriv [32]byte) ed25519.PrivateKey {
	seed := sha256.Sum256(wgPriv[:])
	return ed25519.NewKeyFromSeed(seed[:])
}

// writeSigned marshals v, signs the JSON body, and returns it with an
// X-CVPN-Signature header (base64 ed25519 over the exact bytes).
func (s *Server) writeSigned(w http.ResponseWriter, v any) {
	body, err := json.Marshal(map[string]any{"status": "success", "data": v})
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "encode_failed", err.Error())
		return
	}
	sig := ed25519.Sign(s.signKey, body)
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("X-CVPN-Signature", base64.StdEncoding.EncodeToString(sig))
	w.Header().Set("X-CVPN-Sign-PubKey", s.info.SignPubKey)
	_, _ = w.Write(body)
}

func writeErr(w http.ResponseWriter, code int, name, msg string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(map[string]any{
		"status": "error",
		"data":   map[string]string{"code": fmt.Sprint(code), "name": name, "message": msg},
	})
}

// enrollBucket is one source IP's token bucket: `enrollBurst` tokens, one
// refilled per `enrollWindow`.
type enrollBucket struct {
	tokens float64
	last   time.Time
}

// tokensAt reports the balance at `now` without mutating, capped at the burst.
func (b *enrollBucket) tokensAt(now time.Time) float64 {
	if !now.After(b.last) {
		return b.tokens
	}
	t := b.tokens + now.Sub(b.last).Seconds()/enrollWindow.Seconds()
	if t > enrollBurst {
		return enrollBurst
	}
	return t
}

// allowEnroll rate-limits enrollment per source IP: a burst of `enrollBurst`,
// then a sustained one per `enrollWindow`.
//
// A bucket rather than a fixed window because **many legitimate users share an
// IP**. Mobile carriers put thousands of subscribers behind one CGNAT address,
// and a hard "one enroll per 2s per IP" rejected the second of them to open the
// app — on the platform most of our users are on. The sustained rate is
// unchanged, so an abuser gains only the burst, which is bounded, costs a fresh
// PoW per attempt, and cannot exceed the separate peer-table ceiling.
//
// A rejected call is free: tokens accrue continuously, so being turned away
// never pushes back the moment the next enroll succeeds.
func (s *Server) allowEnroll(ip string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := time.Now()
	b, ok := s.enrollIP[ip]
	if !ok {
		// An unseen IP is indistinguishable from a swept (full) one.
		s.enrollIP[ip] = &enrollBucket{tokens: enrollBurst - 1, last: now}
		return true
	}
	b.tokens, b.last = b.tokensAt(now), now
	if b.tokens < 1 {
		return false
	}
	b.tokens--
	return true
}

// publicIP is the node's public IP used to build the advertised WG endpoint.
// FLUX_NODE_HOST_IP is injected by FluxOS; the fluxnode hostinfo public IP is
// the fallback (stored on the Server at construction).
func (s *Server) publicIP() string {
	if s.cfg.NodeHostIP != "" {
		return s.cfg.NodeHostIP
	}
	return s.nodePublicIP
}

func clientIP(r *http.Request) string {
	if host, _, err := net.SplitHostPort(r.RemoteAddr); err == nil {
		return host
	}
	return r.RemoteAddr
}

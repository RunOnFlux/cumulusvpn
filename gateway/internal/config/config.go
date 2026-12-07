// Package config loads gateway configuration from environment variables.
//
// All CumulusVPN-specific variables are prefixed CVPN_ and are set in the Flux
// app spec (the single source of truth shared by every gateway instance — see
// docs/04-payments.md "Price in FLUX vs $0.99"). FLUX_NODE_HOST_IP and
// FLUX_APP_NAME are injected into every container by FluxOS itself.
package config

import (
	"fmt"
	"os"
	"strconv"
	"strings"

	"github.com/runonflux/cumulusvpn-gateway/internal/price"
)

// Fixed ports. These are host-mapped 1:1 by the Flux app spec, so they are
// constants of the protocol rather than tunables.
const (
	// WGListenPort is the vanilla WireGuard UDP listen port.
	WGListenPort = 51820
	// APIPort is the control API (enroll/status/info) TCP port.
	APIPort = 51821
	// WGObfsPort is the obfuscated (AmneziaWG) WireGuard UDP listen port. It
	// rides the UDP side of the already-listed API port (51821 is TCP for the
	// API, UDP for obfs), so the DPI-resistant transport costs no extra Flux
	// port (docs/15-transports.md). Enabled by CVPN_OBFS_ENABLE.
	WGObfsPort = APIPort
	// WGTLSPremiumPort is the WireGuard UDP port of the PREMIUM-ONLY device that
	// the TLS relay fronts when CVPN_TLS_PREMIUM is set (docs/15-transports.md).
	//
	// It is deliberately NOT listed in any Flux app spec `ports[]`, so FluxOS
	// never publishes it and it is unreachable from the internet — the only way
	// in is through the TLS relay, which is exactly what makes the gate
	// enforceable. (wireguard-go binds 0.0.0.0 inside the container's netns; that
	// is fine, since WireGuard still authenticates by key. NEVER add 51822 to a
	// spec's ports[] — that would publish it and bypass the relay entirely.)
	WGTLSPremiumPort = 51822
)

// Config is the fully resolved gateway configuration.
type Config struct {
	// PriceSchedule is the monthly price in FLUX by block height (e.g. flat
	// 20, or 20 until a height and 12 after). Canonical value lives in the app
	// spec env so all gateways agree without an oracle; see ResolvePrice.
	PriceSchedule price.Schedule
	// PriceWarning is set when the legacy CVPN_PRICE_FLUX disagrees with the
	// schedule's latest price — harmless to this build, but an older image on
	// the same spec would charge that other price. Logged at startup.
	PriceWarning string
	// PaymentAddress is the transparent FLUX address payments are sent to.
	PaymentAddress string
	// DirectoryPubKey is the ed25519 public key (base64) that signs
	// directory.json; clients verify it, the gateway just republishes it.
	DirectoryPubKey string
	// FreeRateKBps is the free-tier rate limit in kilobytes per second.
	FreeRateKBps int
	// PremiumRateMbps is the premium per-peer sustained rate in megabits per
	// second — what a peer gets under continuous load, so one peer can't hog
	// the node's link (default 50 Mbit/s).
	PremiumRateMbps int
	// PremiumPeakMbps is how fast a premium peer may burst above
	// PremiumRateMbps while its burst allowance lasts (default 200 Mbit/s).
	// At or below PremiumRateMbps, bursting is off (a flat ceiling).
	PremiumPeakMbps int
	// PremiumBurstMB is the burst allowance in megabytes, refilled at
	// PremiumRateMbps minus the peer's use. Running at PremiumPeakMbps drains
	// it at (peak - rate), so the default 1125 MB is ~60 s at 200 Mbit/s
	// before the peer settles at 50 Mbit/s; fully refilled after ~3 min idle.
	PremiumBurstMB int
	// MaxPeerFlows caps one peer's concurrent forwarded flows, per protocol
	// (default wg.DefaultMaxPeerFlows; <= 0 leaves only the gateway-wide cap).
	MaxPeerFlows int
	// MaxPeersFree caps the number of enrolled free-tier peers.
	MaxPeersFree int
	// MaxPeersTotal caps total enrolled peers (free + premium).
	MaxPeersTotal int
	// FreeIdleHours is how long a free key keeps its slot without a handshake
	// (default 48). A connected tunnel handshakes every ~2 minutes (every config
	// sets PersistentKeepalive 25), so only switched-off tunnels and keys that
	// never connected age out. The apps re-enroll on every connect, so for them
	// eviction is invisible; a web-issued .conf left unused this long has to be
	// regenerated. It used to be 30 days, which let idle and scripted keys hold
	// a node's free slots for a month. <= 0 falls back to 48.
	FreeIdleHours int
	// CapacityMbps is the node's aggregate egress capacity in megabits/s — the
	// denominator for the throughput component of the /v1/info load figure.
	// Datacenter default 1000 (1 Gbit/s uplink).
	CapacityMbps int
	// EgressAllowPorts, when non-empty, is a destination-port allowlist for
	// forwarded traffic. Empty means "allow everything except the hard SMTP
	// blocklist". docs/06-legal-abuse.md says v1 launches with a
	// conservative allowlist (80/443/8080/DNS/QUIC/...).
	//
	// MULTI-HOP CAVEAT (docs/11-multihop.md): opt-in multi-hop makes the ENTRY
	// gateway forward a premium peer's traffic to another gateway's :51820/udp
	// (the EXIT). With an empty allowlist (allow-all-minus-SMTP) this already
	// works. But if a RESTRICTIVE CVPN_EGRESS_ALLOW_PORTS is configured and it
	// omits 51820, gateway-to-gateway forwarding is blocked and multi-hop
	// breaks. GatewayFleetAllow (below) keeps 51820/udp implicitly reachable.
	EgressAllowPorts []uint16

	// GatewayFleetAllow, when true (default), implicitly permits UDP 51820
	// (the WireGuard fleet port) as an egress destination even under a
	// restrictive EgressAllowPorts, so multi-hop ENTRY->EXIT forwarding keeps
	// working without having to remember to add 51820 to the allowlist. Set
	// CVPN_GATEWAY_FLEET_ALLOW=false to disable (also disables multi-hop entry).
	GatewayFleetAllow bool

	// AllowPrivateEgress, when true, lets the forwarder reach private/loopback/
	// link-local destinations. Default FALSE — the SSRF guard, so an enrolled
	// client can't pivot through the exit into the node's own network or cloud
	// metadata. Set CVPN_ALLOW_PRIVATE_EGRESS=true only for a deliberately
	// private-network deployment.
	AllowPrivateEgress bool

	// DNSDoH, when true (default), answers peers' port-53 lookups to known
	// public resolvers (1.1.1.1, 9.9.9.9, ...) in the gateway and sends them on
	// as DNS over HTTPS, so they never leave the node in plain text
	// (internal/dnsproxy, docs/03-gateway.md "DNS"). CVPN_DNS_DOH=false relays
	// them as ordinary DNS again — an operational escape hatch, not a mode.
	DNSDoH bool

	// NodeHostIP is the public IP of the Flux node hosting this container
	// (FLUX_NODE_HOST_IP, injected by FluxOS). Used for daemon API calls.
	NodeHostIP string
	// AppName is the Flux app name (FLUX_APP_NAME, injected by FluxOS).
	AppName string

	// KeyFile is where the server WireGuard private key is persisted so
	// restarts keep the same identity. Loss is survivable (clients
	// re-enroll via discovery) but churny.
	KeyFile string

	// PeerCacheFile is where the peer table (pubkey -> assigned tunnel IP) is
	// persisted so enrollments survive a restart. Without it a restart silently
	// de-registers every client: the apps recover by re-enrolling on connect,
	// but a static WireGuard .conf issued by the web client cannot, so its user
	// is left with a tunnel that reports connected and never handshakes. Loss is
	// survivable in the same way KeyFile loss is.
	PeerCacheFile string

	// EntitleStateFile is where the chain-derived entitlement map and its
	// block cursor are checkpointed, so a restart resumes scanning instead of
	// replaying the whole payment history (minutes of free-only service on a
	// busy address). Purely a cache: deleting it costs startup time, never
	// entitlement, since every value is recomputable from the chain.
	EntitleStateFile string

	// ObfsEnable turns on the DPI-resistant AmneziaWG listener on WGObfsPort
	// (docs/15-transports.md). Off by default; when off the gateway serves only
	// vanilla WireGuard and does not advertise the obfuscated transport, so a
	// 0.2.0 image with obfs disabled behaves exactly like 0.1.0. Set via
	// CVPN_OBFS_ENABLE.
	ObfsEnable bool

	// TLSEnable turns on the WG-over-TLS "stealth" listener (transport wg-tls,
	// docs/15-transports.md): WireGuard tunnelled inside an ordinary-looking TLS
	// session so it survives both the WG fingerprint and UDP/port blocking. Off
	// by default. Set via CVPN_TLS_ENABLE.
	TLSEnable bool
	// TLSPort is the TCP port the TLS relay listens on. Default WGListenPort
	// (the free TCP side of the WG UDP port → no extra Flux port); set to 443 on
	// a stealth-subset node for HTTPS camouflage. Set via CVPN_TLS_PORT.
	TLSPort int
	// TLSSNI is the server name the client presents / the self-signed cert CN.
	// Cosmetic (the cert is camouflage only), but a plausible value blends in.
	// Set via CVPN_TLS_SNI.
	TLSSNI string
	// TLSPremium reserves the wg-tls transport for PAYING users — intended for
	// the scarce/expensive 443 stealth spec group (docs/15-transports.md M4).
	//
	// When true the relay fronts a dedicated WireGuard device on
	// WGTLSPremiumPort whose peer set contains only premium keys, so a free user
	// can complete TLS but never the inner WireGuard handshake. The transport is
	// still advertised to everyone (/v1/info is unauthenticated) but tagged
	// `params.tier=premium` so clients skip it rather than fail. Default FALSE:
	// the standard group's wg-tls rides the free TCP side of 51820 and stays open
	// to everyone, so turning this on fleet-wide would take stealth away from
	// free users. Set via CVPN_TLS_PREMIUM.
	TLSPremium bool
}

// Load reads configuration from the environment, applying documented defaults
// and validating required values.
func Load() (*Config, error) {
	cfg := &Config{
		PaymentAddress:     os.Getenv("CVPN_PAYMENT_ADDRESS"),
		DirectoryPubKey:    os.Getenv("CVPN_DIRECTORY_PUBKEY"),
		FreeRateKBps:       envInt("CVPN_FREE_RATE_KBPS", 100),
		PremiumRateMbps:    envInt("CVPN_PREMIUM_RATE_MBPS", 50),
		PremiumPeakMbps:    envInt("CVPN_PREMIUM_PEAK_MBPS", 200),
		PremiumBurstMB:     envInt("CVPN_PREMIUM_BURST_MB", 1125),
		MaxPeerFlows:       envInt("CVPN_MAX_PEER_FLOWS", 256),
		MaxPeersFree:       envInt("CVPN_MAX_PEERS_FREE", 500),
		MaxPeersTotal:      envInt("CVPN_MAX_PEERS_TOTAL", 2000),
		FreeIdleHours:      envInt("CVPN_FREE_IDLE_HOURS", 48),
		CapacityMbps:       envInt("CVPN_CAPACITY_MBPS", 1000),
		NodeHostIP:         os.Getenv("FLUX_NODE_HOST_IP"),
		AppName:            os.Getenv("FLUX_APP_NAME"),
		KeyFile:            envStr("CVPN_KEY_FILE", "/data/server.key"),
		PeerCacheFile:      envStr("CVPN_PEER_CACHE_FILE", "/data/peers.cache"),
		EntitleStateFile:   envStr("CVPN_ENTITLE_STATE_FILE", "/data/entitle.state"),
		GatewayFleetAllow:  envBool("CVPN_GATEWAY_FLEET_ALLOW", true),
		AllowPrivateEgress: envBool("CVPN_ALLOW_PRIVATE_EGRESS", false),
		DNSDoH:             envBool("CVPN_DNS_DOH", true),
		ObfsEnable:         envBool("CVPN_OBFS_ENABLE", false),
		TLSEnable:          envBool("CVPN_TLS_ENABLE", false),
		TLSPort:            envInt("CVPN_TLS_PORT", WGListenPort),
		TLSSNI:             os.Getenv("CVPN_TLS_SNI"),
		TLSPremium:         envBool("CVPN_TLS_PREMIUM", false),
	}

	if v := os.Getenv("CVPN_EGRESS_ALLOW_PORTS"); v != "" {
		for _, part := range strings.Split(v, ",") {
			part = strings.TrimSpace(part)
			if part == "" {
				continue
			}
			p, err := strconv.ParseUint(part, 10, 16)
			if err != nil {
				return nil, fmt.Errorf("config: bad port %q in CVPN_EGRESS_ALLOW_PORTS: %w", part, err)
			}
			cfg.EgressAllowPorts = append(cfg.EgressAllowPorts, uint16(p))
		}
	}

	sched, warn, err := ResolvePrice(os.Getenv)
	if err != nil {
		return nil, err
	}
	cfg.PriceSchedule, cfg.PriceWarning = sched, warn
	if cfg.PaymentAddress == "" {
		return nil, fmt.Errorf("config: CVPN_PAYMENT_ADDRESS is required")
	}
	// POC: validate PaymentAddress is a well-formed transparent FLUX address
	// (base58check, t1/t3 prefix) so a typo in the app spec fails loudly.

	if cfg.FreeIdleHours <= 0 {
		cfg.FreeIdleHours = 48
	}

	if cfg.MaxPeersFree > cfg.MaxPeersTotal {
		return nil, fmt.Errorf("config: CVPN_MAX_PEERS_FREE (%d) > CVPN_MAX_PEERS_TOTAL (%d)", cfg.MaxPeersFree, cfg.MaxPeersTotal)
	}

	return cfg, nil
}

func envStr(key, def string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return def
}

func envInt(key string, def int) int {
	v := os.Getenv(key)
	if v == "" {
		return def
	}
	n, err := strconv.Atoi(v)
	if err != nil {
		return def // POC: log a warning instead of silently defaulting.
	}
	return n
}

func envBool(key string, def bool) bool {
	v := os.Getenv(key)
	if v == "" {
		return def
	}
	b, err := strconv.ParseBool(v)
	if err != nil {
		return def // POC: log a warning instead of silently defaulting.
	}
	return b
}

// ResolvePrice derives the price schedule from env, read through get so the
// same rule applies to the container env at boot and to the app spec the
// gateway re-reads at runtime (cmd/gateway watchPriceSpec).
//
//   - CVPN_PRICE_SCHEDULE, when set, is canonical ("20@0,12@2215000").
//   - Otherwise CVPN_PRICE_FLUX is a flat price for all of history — the
//     legacy rule, and what every pre-schedule image still reads. A reprice
//     therefore sets BOTH: the schedule for this build, and CVPN_PRICE_FLUX =
//     its latest price so an older image on the same spec charges the same.
func ResolvePrice(get func(string) string) (price.Schedule, string, error) {
	legacy := strings.TrimSpace(get("CVPN_PRICE_FLUX"))
	if raw := strings.TrimSpace(get("CVPN_PRICE_SCHEDULE")); raw != "" {
		sched, err := price.Parse(raw)
		if err != nil {
			return price.Schedule{}, "", fmt.Errorf("config: CVPN_PRICE_SCHEDULE: %w", err)
		}
		var warn string
		if legacy != "" {
			if f, err := strconv.ParseFloat(legacy, 64); err != nil || f != sched.Latest() {
				warn = fmt.Sprintf("CVPN_PRICE_FLUX=%s disagrees with CVPN_PRICE_SCHEDULE latest price %g; "+
					"pre-schedule images on this spec charge the former", legacy, sched.Latest())
			}
		}
		return sched, warn, nil
	}
	// Through the schedule parser so both paths accept the same numbers (no
	// "Inf" or "1e3"); a bare price is a one-entry schedule.
	sched, err := price.Parse(legacy)
	if err != nil || sched.Len() != 1 {
		return price.Schedule{}, "", fmt.Errorf("config: CVPN_PRICE_FLUX is required and must be a positive number")
	}
	return sched, "", nil
}

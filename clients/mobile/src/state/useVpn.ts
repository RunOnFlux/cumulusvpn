/**
 * `useVpn` — the whole app's brain in one hook.
 *
 * Ties the shared `@cumulusvpn/core` logic (keygen, discovery, enroll, status,
 * wg-config) to the native tunnel bridge and exposes the small surface the
 * three screens need: connection state, selected country, tier, and the
 * payment identity for the manage-on-web upgrade screen.
 *
 * First-launch flow (docs/05 "connected in < 5 seconds"):
 *   generate/restore key → discover fleet → pick nearest → enroll → build
 *   config → hand to native tunnel → poll status for tier.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import {
  applyTransportToEndpoint,
  buildMultihopConfig,
  buildWgConfig,
  compileSplitPolicy,
  decodeRecoveryKey,
  dnsServersFor,
  enroll,
  hasPremiumTransport,
  obfsForTransport,
  paymentCode,
  paymentMemo,
  requireTransport,
  selectHops,
  transportFallbackChain,
  status as fetchStatus,
} from '@cumulusvpn/core';
import type {
  CompiledSplit,
  DnsChoice,
  EnrollResponse,
  FetchImpl,
  GatewayInfo,
  Keypair,
  Locale,
  MultihopConfig,
  RouteStyle,
  Tier,
  Transport,
  TransportMode,
} from '@cumulusvpn/core';
import {
  CumulusTunnel,
  onTunnelStatus,
  type TunnelState,
  type TunnelStatus,
} from '../native/CumulusTunnel';
import { IDENTITY_BACKUPS } from '../native/CumulusIdentity';
import { relayFetch } from '../lib/gatewayFetch';
import {
  BACKUP_OFF,
  readBackedUp,
  removeBackup,
  replaceBackup,
  resolveIdentity,
  syncBackup,
  type BackupStatus,
} from './identity';
import {
  bestOf,
  discoverFleet,
  fleetPriceFlux,
  groupByCountry,
  groupByLocation,
  localityOf,
  measureEach,
  measureLatency,
  routeEndpoint,
  type Country,
  type RouteEndpoint,
} from '../lib/gateways';
import { PATH_CHECK_TICKS, judgePath } from '../lib/pathHealth';
import { solvePowFast } from '../lib/pow';
import { countryName } from '../i18n/countries';
import { UserFacingError, toUiError } from '../i18n/errors';
import type { UiError } from '../i18n/errors';
import { bundledDirectory } from '../lib/directory';
import { SCREENSHOT_MODE, demoSession } from '../lib/screenshot';
import {
  loadActiveRoute,
  loadAutoConnect,
  loadDnsChoice,
  loadEntryCountry,
  loadExitCountry,
  loadFavorites,
  loadFleet,
  loadIdentityBackup,
  loadKeypair,
  loadKillSwitch,
  loadNodeDiversity,
  loadNotifDetails,
  loadRouteStyle,
  loadSplitPolicy,
  loadTransportMode,
  loadSelectedCountry,
  saveActiveRoute,
  saveAutoConnect,
  saveEntryCountry,
  saveExitCountry,
  saveFavorites,
  saveFleet,
  saveIdentityBackup,
  saveKeypair,
  saveKillSwitch,
  saveNodeDiversity,
  saveNotifDetails,
  saveRouteStyle,
  saveTransportMode,
  saveSelectedCountry,
} from './storage';

/**
 * Compile the stored split-tunneling policy for THIS session
 * (docs/17-split-tunneling.md), or undefined for the byte-identical full
 * tunnel. Recompiled per (re)connect against the fresh endpoint IPs — the
 * compiled output is session state, never cached across reconnects (§7.4).
 *
 * Compiled with `supportsExcludeRoute: false` on both mobile platforms so the
 * whole policy rides the config's `AllowedIPs` (the pre-computed complement) —
 * one uniform mechanism for GoBackend, wgnest and the iOS provider.
 *
 * Gates, both failing toward MORE protection:
 * - Premium-only (§7.6): non-premium → full tunnel; policy stays stored.
 * - iOS kill switch (`includeAllNetworks`) disregards route exclusions
 *   (§4.5), so with it on the split is dropped rather than half-applied.
 */
async function splitForSession(
  tier: Tier,
  killSwitch: boolean,
  endpointIps: readonly string[],
): Promise<CompiledSplit | undefined> {
  if (tier !== 'premium' || (killSwitch && Platform.OS === 'ios')) {
    return undefined;
  }
  const compiled = compileSplitPolicy(await loadSplitPolicy(), {
    platform: Platform.OS === 'ios' ? 'ios' : 'android',
    supportsExcludeRoute: false,
    endpointIps,
  });
  return compiled.isNoop ? undefined : compiled;
}

/** What a held session tells the user (see `blocked`). */
const BLOCKED_ERROR: UiError = { key: 'error_killswitch_blocked' };

/** True for any route style that stacks two hops (multi-hop is off by default). */
export function isMultihop(style: RouteStyle): boolean {
  return style !== 'single';
}

/**
 * The single-hop `.conf` for one transport attempt: the enrolled session on the
 * transport's port, the user's resolver (Settings → DNS; the default keeps the
 * gateway's own `dns` byte-for-byte), the session's split routes, and — for
 * wg-tls — the SNI sentinel the native extensions read.
 */
export function singleHopConfig(args: {
  readonly privateKey: string;
  readonly enrollment: EnrollResponse;
  readonly transport: Transport;
  readonly dnsChoice: DnsChoice;
  readonly split?: CompiledSplit | undefined;
  /** The dialled gateway's IP — the SNI when a wg-tls transport names none. */
  readonly gatewayIp: string;
}): string {
  const { privateKey, enrollment, transport, dnsChoice, split, gatewayIp } = args;
  const obfs = obfsForTransport(transport);
  let wgConfig = buildWgConfig({
    privateKey,
    assignedIp: enrollment.assigned_ip,
    dns: dnsServersFor(dnsChoice, enrollment.dns),
    serverPubKey: enrollment.server_pubkey,
    endpoint: applyTransportToEndpoint(enrollment.endpoint, transport),
    ...(obfs ? { obfs } : {}),
    ...(split ? { split } : {}),
  });
  // wg-tls: the native extension bridges the WG device over TLS to the
  // gateway relay (the config Endpoint, now gateway:tlsPort). We can't pass
  // separate fields through the fixed startTunnel(config,name,killSwitch)
  // bridge, so carry the SNI as a namespaced sentinel line the extension's
  // WgQuick parser reads (it never reaches wgnest — the UAPI is built from
  // the parsed fields). obfs stays absent (the TLS wrapper is the obfuscation).
  if (transport.type === 'wg-tls') {
    const sni = transport.params?.sni || gatewayIp;
    wgConfig += `\nCVPN_TLS_SNI = ${sni}\n`;
  }
  return wgConfig;
}

/**
 * The nested pair for a multi-hop route. The resolver sits on the INNER (exit)
 * hop — lookups leave the route from the exit — so the default is the exit's
 * advertised `dns`, and any other choice replaces it there.
 */
export function multihopConfigs(args: {
  readonly privateKey: string;
  readonly entry: EnrollResponse;
  readonly exit: EnrollResponse;
  readonly dnsChoice: DnsChoice;
  readonly entryTransport?: Transport | undefined;
  readonly split?: CompiledSplit | undefined;
}): MultihopConfig {
  const { privateKey, entry, exit, dnsChoice, entryTransport, split } = args;
  return buildMultihopConfig({
    privateKey,
    entry,
    exit,
    dns: dnsServersFor(dnsChoice, exit.dns),
    ...(entryTransport ? { entryTransport } : {}),
    ...(split ? { split } : {}),
  });
}

/**
 * Transport slugs THIS platform's native tunnel can actually dial. Both iOS and
 * Android run the amneziawg-go engine via wgnest for obfuscated single-hop
 * (iOS: the packet-tunnel extension; Android: CumulusObfsVpnService, while
 * vanilla single-hop stays on the stock GoBackend), so both can do `awg`.
 * `wg-tls` rides a native UDP<->TLS bridge (iOS: WgTlsBridge in the packet-tunnel
 * extension; Android: WgTlsBridge in CumulusObfsVpnService), so both can do it
 * too. Passed to core `requireTransport` so a mode only picks a transport this
 * build can bring up.
 */
const IMPLEMENTED_TRANSPORTS: ReadonlySet<string> =
  Platform.OS === 'ios' || Platform.OS === 'android'
    ? new Set(['wg', 'awg', 'wg-tls'])
    : new Set(['wg']);

/** Everything the UI renders from. */
export interface VpnModel {
  readonly keypair: Keypair | null;
  readonly countries: readonly Country[];
  /** Per-city rows for the single-hop picker (see `groupByLocation`). */
  readonly locations: readonly Country[];
  readonly selected: Country | null;
  readonly state: TunnelState;
  readonly status: TunnelStatus | null;
  readonly tier: Tier;
  /** RFC3339 timestamp premium is paid through, or null when free/unknown. */
  readonly paidUntil: string | null;
  /** True while the initial discovery/enroll bootstrap is running. */
  readonly booting: boolean;
  /** True while a fleet discovery is in flight (initial or pull-to-refresh). */
  readonly discovering: boolean;
  readonly error: UiError | null;
  /** Payment identity for the (web) upgrade screen. */
  readonly payment: PaymentIdentity | null;
  /**
   * Route style. `'single'` is the default (multi-hop OFF); the two `multihop-*`
   * styles opt into the nested-onion path from `docs/11-multihop.md`.
   */
  readonly routeStyle: RouteStyle;
  /**
   * Transport mode (DPI resistance). `'auto'` (default) prefers the fastest that
   * connects; `'stealth'` picks an obfuscated transport (AmneziaWG / WG-over-TLS)
   * where the gateway advertises one and this build implements it. Persisted.
   */
  readonly transportMode: TransportMode;
  /** Convenience flag: true for any `multihop-*` style. */
  readonly multihop: boolean;
  /** Chosen multi-hop entry country, or null to auto-pick the nearest healthy. */
  readonly entry: Country | null;
  /** Chosen multi-hop exit country, or null to auto-pick a well-connected exit. */
  readonly exit: Country | null;
  /** Kill switch: block all non-tunnel traffic while connected (persisted). */
  readonly killSwitch: boolean;
  /**
   * The kill switch is HOLDING the VPN: the route failed or dropped, so every
   * packet is being blocked while the app retries. Only Disconnect (which turns
   * the VPN off) lifts it.
   */
  readonly blocked: boolean;
  /**
   * Multi-hop node diversity: require the entry and exit gateways to sit on
   * different subnets, so a route can't be built from two co-located nodes.
   * Off by default; a small fleet may make a diverse route impossible, in which
   * case a multi-hop connect fails with a clear message (persisted).
   */
  readonly nodeDiversity: boolean;
  /**
   * Android only: show the connected route in the ongoing VPN notification.
   * The notification itself always exists (a foreground service must post
   * one) — off keeps it to a generic "tunnel active" line (persisted).
   */
  readonly notifDetails: boolean;
  /** Auto-connect on app launch once discovery completes (persisted). */
  readonly autoConnect: boolean;
  /** Unix-ms when the active session connected, or null when not connected. */
  readonly connectedSince: number | null;
  /** True when the live session has split-tunneling rules applied (docs/17). */
  readonly splitActive: boolean;
  /**
   * The actual entry hop of the live route (country + gateway IP). Reflects what
   * `selectHops` really chose — NOT the picker selection — so the connected
   * screen can't disagree with reality. Null when not connected.
   */
  readonly activeEntry: RouteEndpoint | null;
  /**
   * The actual exit hop for a multi-hop route (the egress the world sees). Null
   * for single-hop (entry === exit) and when not connected.
   */
  readonly activeExit: RouteEndpoint | null;
  /** Live throughput in bytes/sec (down = rx rate, up = tx rate). */
  readonly speed: { readonly down: number; readonly up: number };
  /** Live round-trip to the connected exit gateway in ms, or null. */
  readonly pingMs: number | null;
  /** Favorited (pinned) country codes, surfaced first in the picker. */
  readonly favorites: readonly string[];
  /** Identity backup (state/identity.ts): on/off, where the copy lives, a different backed-up identity. */
  readonly identityBackup: IdentityBackupModel;
  /** True when this launch brought the identity back from the backup (after a reinstall). */
  readonly identityRestored: boolean;
}

/** Settings' view of the identity backup. */
export interface IdentityBackupModel extends BackupStatus {
  /** The user's switch; ON unless they turned it off. */
  readonly enabled: boolean;
}

/** Chain-payment identity derived from the device key + last enrollment. */
export interface PaymentIdentity {
  /** `base58btc(sha256(pubkey)[0:20])`. */
  readonly code: string;
  /** `CVPN1:<code>` OP_RETURN memo. */
  readonly memo: string;
  /** FLUX address to pay (from the gateway enroll response). */
  readonly address: string;
  /** Price per 30 days, in FLUX. */
  readonly priceFlux: number;
}

/** Actions the screens invoke. */
export interface VpnActions {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  /**
   * Rebuild a live (or connecting) tunnel so changed settings take effect now,
   * e.g. a new DNS choice. No-op while disconnected.
   */
  reconnect(): Promise<void>;
  /** Pick the single-hop country (`null` = Automatic / nearest); persisted. */
  selectCountry(code: string | null): Promise<void>;
  refresh(): Promise<void>;
  /** Switch route style (Fast vs the two multi-hop styles); persisted. */
  setRouteStyle(style: RouteStyle): Promise<void>;
  /** Switch transport mode (Auto vs Stealth); persisted. Applies on next connect. */
  setTransportMode(mode: TransportMode): Promise<void>;
  /** Pick the multi-hop entry country (`null` = auto-pick nearest); persisted. */
  /** Pick the multi-hop ENTRY: a location id (`DE` or `DE:Frankfurt`), null = auto. */
  selectEntryCountry(id: string | null): Promise<void>;
  /** Pick the multi-hop exit country (`null` = auto-pick); persisted. */
  /** Pick the multi-hop EXIT: a location id (`DE` or `DE:Frankfurt`), null = auto. */
  selectExitCountry(id: string | null): Promise<void>;
  /** Toggle the kill switch (persisted). Applies on the next connect. */
  setKillSwitch(enabled: boolean): Promise<void>;
  /** Toggle multi-hop node diversity (persisted). Applies on the next connect. */
  setNodeDiversity(enabled: boolean): Promise<void>;
  /** Toggle route details in the Android ongoing notification (persisted). */
  setNotifDetails(enabled: boolean): Promise<void>;
  /** Toggle auto-connect on launch (persisted). */
  setAutoConnect(enabled: boolean): Promise<void>;
  /** Pin/unpin a country as a favorite (persisted). */
  toggleFavorite(code: string): Promise<void>;
  /** Open the OS VPN settings (Android lockdown hand-off; no-op on iOS). */
  openVpnSettings(): Promise<void>;
  /** Turn the identity backup on (sync now) or off (delete the backup). Persisted. */
  setIdentityBackup(enabled: boolean): Promise<void>;
  /**
   * Replace this device's identity with the one in a recovery key. Disconnects
   * first; premium follows the new key. Throws `InvalidRecoveryKeyError`.
   */
  restoreIdentity(recoveryKey: string): Promise<void>;
  /** Switch to the different identity found in the backup (`identityBackup.other`). */
  switchToBackedUpIdentity(): Promise<void>;
  /** Keep the current identity and make it the backup, replacing the other one. */
  replaceBackupWithCurrent(): Promise<void>;
}

const STATUS_POLL_MS = 30_000;

/** Country code of a hop pick (`DE` or `DE:Frankfurt` → `DE`; null stays null). */
function hopCc(id: string | null): string | null {
  return id ? (id.split(':')[0] ?? null) : null;
}

/**
 * True when two PICKED hop countries can never satisfy the style's jurisdiction
 * rule (same-country needs one country; cross-jurisdiction needs two). An unset
 * end (null = Auto) never conflicts — connect resolves it around the other pick.
 */
function hopsConflict(style: RouteStyle, a: string | null, b: string | null): boolean {
  if (!a || !b) {
    return false;
  }
  if (style === 'multihop-same-country') {
    return a !== b;
  }
  if (style === 'multihop-cross-jurisdiction') {
    return a === b;
  }
  return false;
}

/**
 * WireGuard's own REJECT_AFTER_TIME: once a session has gone this long without
 * a handshake its keys are dead and no traffic can pass, whatever the OS says
 * about the tunnel.
 *
 * The threshold cannot be tightened much. A healthy tunnel's handshake age
 * sawtooths between 0 and ~120s (REKEY_AFTER_TIME) — keepalives count as sends,
 * so a rekey is attempted about every two minutes. Anything below that would
 * tear down working tunnels on the ordinary rekey sawtooth. 180s is the first
 * value that is unambiguously dead rather than merely idle, and the margin on
 * top absorbs clock skew between the device and the counter.
 */
const HANDSHAKE_DEAD_SEC = 200;

/**
 * True when a tunnel the OS still calls "connected" has actually stopped
 * working. Requires a handshake to have happened at least once: a fresh tunnel
 * legitimately reports 0 until the first one lands, and the connect watchdog —
 * not this — owns that window.
 */
export function isTunnelDead(s: { state: string; lastHandshake: number }): boolean {
  if (s.state !== 'connected' || s.lastHandshake <= 0) {
    return false;
  }
  return Math.floor(Date.now() / 1000) - s.lastHandshake > HANDSHAKE_DEAD_SEC;
}

/**
 * How long a tunnel must keep reading dead, across ticks the device was awake
 * for, before the backstop tears it down.
 *
 * Why a confirmation window at all: `lastHandshake` is WALL-clock, but
 * WireGuard's timers (keepalive, rekey, "no reply → re-handshake") run on the
 * monotonic clock, which stops while the phone sleeps. Wake a phone after five
 * idle minutes and the first poll sees a handshake five minutes old on a tunnel
 * that is fine: WireGuard has not had a chance to notice the sleep and
 * re-handshake yet (its next keepalive is ≤15s away, and an unanswered send
 * re-handshakes within REKEY_TIMEOUT+KEEPALIVE_TIMEOUT = 15s). Without this
 * window, every screen-off longer than ~3 minutes ended in the backstop killing
 * a healthy tunnel and the auto-reconnect blacklisting a healthy node. 30s
 * covers WireGuard's 15s recovery twice over; a genuinely dead tunnel costs
 * 30s more to detect, which the native roam rebind makes the rare case.
 *
 * Mutable only so hook-level tests can shorten it; the app never changes it.
 */
/**
 * Connect watchdog budget. `null` = derived from the transport chain (see the
 * watchdog effect); tests set a small number instead of waiting 40+ s.
 */
export const CONNECT_TIMING: { budgetMs: number | null } = { budgetMs: null };

export const DEAD_TIMING = {
  confirmMs: 30_000,
  /**
   * A gap between two polls longer than this means the device (or the JS
   * thread) was asleep in between. The poll runs every 1.5s, so this is far
   * outside ordinary jitter. A gap restarts the confirmation window.
   */
  sleepGapMs: 10_000,
};

/** State carried between polls by {@link confirmDead}. */
export interface DeadWatch {
  /** Wall time the current unbroken run of "dead" polls began; null = alive. */
  readonly since: number | null;
  /** Wall time of the previous poll; null before the first. */
  readonly lastPoll: number | null;
}

export const DEAD_WATCH_IDLE: DeadWatch = { since: null, lastPoll: null };

/**
 * Feed one poll's {@link isTunnelDead} verdict; returns the next watch state
 * and whether the tunnel is now confirmed dead. "Confirmed" needs the tunnel to
 * read dead on every poll for `DEAD_TIMING.confirmMs` with no sleep gap in
 * between — so a wake from sleep, which always reads dead at first, gets the
 * full window for WireGuard to re-handshake.
 */
export function confirmDead(
  watch: DeadWatch,
  dead: boolean,
  now: number,
): { watch: DeadWatch; confirmed: boolean } {
  if (!dead) {
    return { watch: { since: null, lastPoll: now }, confirmed: false };
  }
  const slept = watch.lastPoll !== null && now - watch.lastPoll > DEAD_TIMING.sleepGapMs;
  if (watch.since === null || slept) {
    return { watch: { since: now, lastPoll: now }, confirmed: false };
  }
  return {
    watch: { since: watch.since, lastPoll: now },
    confirmed: now - watch.since >= DEAD_TIMING.confirmMs,
  };
}

export function useVpn(locale: Locale = 'en'): VpnModel & VpnActions {
  // Read by the connect paths for localized VPN labels; a ref so a language
  // change does not rebuild `connect`.
  const localeRef = useRef(locale);
  localeRef.current = locale;
  const [keypair, setKeypair] = useState<Keypair | null>(null);
  const [identityBackup, setIdentityBackupModel] = useState<IdentityBackupModel>({
    enabled: true,
    ...BACKUP_OFF,
  });
  const [identityRestored, setIdentityRestored] = useState(false);
  const [countries, setCountries] = useState<readonly Country[]>([]);
  // Per-CITY rows for the single-hop picker (a country can appear as several
  // cities, e.g. US New York / California). Country-level `countries` still
  // drives multi-hop entry/exit (jurisdiction is a country, not a city).
  const [locations, setLocations] = useState<readonly Country[]>([]);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [state, setState] = useState<TunnelState>('disconnected');
  const [status, setStatus] = useState<TunnelStatus | null>(null);
  const [tier, setTier] = useState<Tier>('free');
  // RFC3339 timestamp premium is paid through (null when free / unknown).
  const [paidUntil, setPaidUntil] = useState<string | null>(null);
  const [booting, setBooting] = useState(true);
  // True while a fleet discovery is in flight (initial + pull-to-refresh). Lets
  // the UI show a lightweight "finding servers" hint instead of pinning the
  // full-screen boot splash for the whole discovery + latency pass.
  const [discovering, setDiscovering] = useState(true);
  const [error, setError] = useState<UiError | null>(null);
  const [enrollment, setEnrollment] = useState<EnrollResponse | null>(null);
  // Live price from the last discovery's signed /v1/info (fleetPriceFlux) —
  // state, not the gatewaysRef, so Upgrade re-renders when it arrives.
  const [fleetPrice, setFleetPrice] = useState<number | undefined>(undefined);
  const [routeStyle, setRouteStyleState] = useState<RouteStyle>('single');
  const [transportMode, setTransportModeState] = useState<TransportMode>('auto');
  const [entryCode, setEntryCode] = useState<string | null>(null);
  const [exitCode, setExitCode] = useState<string | null>(null);
  const [killSwitch, setKillSwitchState] = useState(false);
  const [nodeDiversity, setNodeDiversityState] = useState(false);
  const [notifDetails, setNotifDetailsState] = useState(true);
  const [autoConnect, setAutoConnectState] = useState(false);
  const [favorites, setFavorites] = useState<readonly string[]>([]);
  // Mirror of `favorites` for toggleFavorite to read the current value without a
  // stale closure or a side-effecting setState updater (which could persist a
  // stale array on rapid taps).
  const favoritesRef = useRef<readonly string[]>([]);
  const autoConnectedRef = useRef(false);
  // Unix-ms when the current session connected, for the session timer.
  const [connectedSince, setConnectedSince] = useState<number | null>(null);
  // True when the LIVE session was built with split-tunneling rules applied —
  // drives the persistent connect-screen indicator (docs/17 §8: a user must
  // never be unsure whether they are fully protected). Session truth, not the
  // stored policy: a tier lapse or kill-switch conflict makes them differ.
  const [splitActive, setSplitActive] = useState(false);
  // The route actually established (from selectHops), for an honest connected
  // display. activeExit is null for single-hop.
  const [activeEntry, setActiveEntry] = useState<RouteEndpoint | null>(null);
  const [activeExit, setActiveExit] = useState<RouteEndpoint | null>(null);
  // Live metrics while connected: down/up bytes/sec (from counter deltas) and a
  // round-trip ping to the exit. Derived by the polling effects below.
  const [speed, setSpeed] = useState<{ down: number; up: number }>({ down: 0, up: 0 });
  const [pingMs, setPingMs] = useState<number | null>(null);
  const lastSampleRef = useRef<{ rx: number; tx: number; t: number } | null>(null);
  // Whether the user currently wants a tunnel (true after connect, false after
  // an explicit disconnect) + whether we reached 'connected' — together these
  // distinguish an unexpected drop from a user disconnect, for auto-reconnect.
  const wantConnectedRef = useRef(false);
  const wasConnectedRef = useRef(false);
  // Kill switch (docs/05). Only the user's Disconnect may lower it, so while a
  // native session is up every automatic stop HOLDS instead (the VPN stays up
  // and blocks everything) and every route change is swapped in place.
  // sessionUpRef: a native session exists (connected or held).
  // heldRef: it is currently held — no engine, everything blocked.
  const sessionUpRef = useRef(false);
  const heldRef = useRef(false);
  const killSwitchRef = useRef(false);
  const [blocked, setBlocked] = useState(false);
  const blockedRetriesRef = useRef(0);
  // Bumped after a route setting has fully changed (see `routeChanged`); the
  // switch effect applies it to a live session.
  const [switchTick, setSwitchTick] = useState(0);
  const handledTickRef = useRef(0);
  // The latest connect, for effects that must not depend on its identity.
  const connectRef = useRef<() => Promise<void>>(async () => undefined);
  // Guards the staleness backstop: one stop per connected session, never a loop.
  const staleRef = useRef(false);
  // Confirmation window for that backstop (see confirmDead).
  const deadWatchRef = useRef<DeadWatch>(DEAD_WATCH_IDLE);
  /** POST_NOTIFICATIONS asked this session (Android 13+); never re-prompt. */
  const notifPermAskedRef = useRef(false);
  /**
   * True while an OS permission dialog (VPN consent, notifications) is up.
   * The connect watchdog waits for it: time a user spends reading a system
   * dialog is not a slow connect (#222).
   */
  const [permissionPending, setPermissionPending] = useState(false);

  // Latest enrolled gateway IP, kept in a ref for the status poller.
  const gatewayIpRef = useRef<string | null>(null);
  // Flat, verified fleet from the last discovery — core `selectHops` needs the
  // whole list (not just the per-country `best`) to find a distinct exit.
  const gatewaysRef = useRef<readonly GatewayInfo[]>([]);
  // Failover: gateway IP → unix-ms until which it's avoided (a node that just
  // dropped/failed us). Lets a reconnect hop to the next-best node instead of
  // re-dialling the dead one. Entries expire; a manual disconnect clears them.
  const avoidRef = useRef<Map<string, number>>(new Map());
  const AVOID_MS = 90_000;
  // A node whose tunnel path failed the early check (lib/pathHealth) stays
  // avoided much longer than a plain drop: its control API still answers, so a
  // short avoid would just send the next connect straight back to it.
  const AVOID_POOR_PATH_MS = 30 * 60_000;
  // At most one automatic poor-path move per this window, so a bad local
  // network (which makes every node look poor) can't bounce between nodes.
  const POOR_PATH_SWAP_GAP_MS = 10 * 60_000;
  const poorPathSwapAtRef = useRef(0);
  // Pre-connect RTT per gateway IP, from the background latency passes. Read by
  // pickGateway (dial the best-measured node) and the early path check.
  const latencyRef = useRef<Readonly<Record<string, number>>>({});
  // Entitlement tier for TRANSPORT SELECTION (premium-gated transports). Held in
  // a ref, not read from the `tier` state: putting tier in connect's dep array
  // would give `connect` a new identity on every 30s poll, and the
  // auto-reconnect effect depends on `connect` — its cleanup would clear the
  // pending retry timer, silently starving a drop of its reconnect.
  const tierRef = useRef<Tier>('free');
  // True while connect() is walking the transport chain. Suppresses native status
  // events for attempts we are ourselves tearing down (see the status effect).
  const connectingRef = useRef(false);
  // Monotonic connect generation. A sweep captures this on entry and re-checks it
  // before every attempt; disconnect() (and any newer connect) bumps it, which
  // CANCELS the in-flight sweep. Without this, a user tapping Disconnect mid-sweep
  // looks identical to "this transport failed" — the loop would tear their
  // teardown down and bring the tunnel straight back up.
  const connectGenRef = useRef(0);

  /** Mark a gateway IP as recently-failed so failover skips it for a while. */
  const avoidGateway = useCallback((ip: string | null, forMs: number = AVOID_MS): void => {
    if (ip) {
      avoidRef.current.set(ip, Date.now() + forMs);
    }
  }, []);

  /**
   * Pick the gateway to dial for a single-hop location, preferring the best-
   * scoring node (measured latency and load, see `bestOf`) that isn't currently
   * avoided: same city first, then anywhere in the country, then the
   * location's default as a last resort.
   */
  const pickGateway = useCallback((location: Country): GatewayInfo => {
    const now = Date.now();
    const all = gatewaysRef.current;
    const free = (gs: readonly GatewayInfo[]): GatewayInfo[] =>
      gs.filter((g) => (avoidRef.current.get(g.ip) ?? 0) <= now);
    // A whole-country pick (bare-code id — the "Any city" row) must not bias
    // toward the row's representative city: its `city` is just the best node's
    // locality, not a user choice, so only the country pool applies.
    const cityPinned = location.id.includes(':');
    const inCity = !cityPinned
      ? []
      : all.filter(
          (g) => g.country === location.code && localityOf(g.city, g.country) === location.city,
        );
    const inCountry = all.filter((g) => g.country === location.code);
    for (const pool of [free(inCity), free(inCountry)]) {
      const best = bestOf(
        [...pool].sort((a, b) => a.load - b.load),
        latencyRef.current,
      );
      if (best) {
        return best;
      }
    }
    return location.best;
  }, []);

  /** The fleet minus currently-avoided nodes (fallback: everything). */
  const availableGateways = useCallback((): readonly GatewayInfo[] => {
    const now = Date.now();
    const free = gatewaysRef.current.filter((g) => (avoidRef.current.get(g.ip) ?? 0) <= now);
    return free.length > 0 ? free : gatewaysRef.current;
  }, []);

  // Single-hop selection is a LOCATION id (`DE:Frankfurt`) or a bare country
  // code (`DE` — the picker's "Any city" row, whole-country selection). City
  // ids resolve in `locations`; bare codes fall back to the country row (which
  // also keeps old persisted country codes working).
  const selected = useMemo<Country | null>(
    () =>
      locations.find((l) => l.id === selectedCode) ??
      countries.find((c) => c.code === selectedCode) ??
      null,
    [countries, locations, selectedCode],
  );

  // A hop pick is a LOCATION id: `DE` (whole country) or `DE:Frankfurt` (one
  // city). Look in the city rows first, then fall back to the country row —
  // which is also what makes previously-stored bare country codes keep working.
  const entry = useMemo<Country | null>(
    () =>
      locations.find((l) => l.id === entryCode) ??
      countries.find((c) => c.code === entryCode) ??
      null,
    [countries, locations, entryCode],
  );
  const exit = useMemo<Country | null>(
    () =>
      locations.find((l) => l.id === exitCode) ??
      countries.find((c) => c.code === exitCode) ??
      null,
    [countries, locations, exitCode],
  );
  const multihop = isMultihop(routeStyle);

  const payment = useMemo<PaymentIdentity | null>(() => {
    if (!keypair) {
      return null;
    }
    // Pay-to address comes from the SIGNED DIRECTORY (bundled, always
    // available) so Upgrade works before the user has ever connected; a live
    // enrollment overrides it. The PRICE prefers what the fleet quotes live
    // (discovery runs at launch, before any connect), then the enrolled
    // gateway's quote, and only then the bundled directory — which is frozen
    // at build time and went stale the moment FLUX was repriced (docs/04).
    return {
      code: paymentCode(keypair.publicKey),
      memo: paymentMemo(keypair.publicKey),
      address: enrollment?.payment_address ?? bundledDirectory.payment_address,
      priceFlux: fleetPrice ?? enrollment?.price_flux ?? bundledDirectory.price_flux,
    };
  }, [keypair, enrollment, fleetPrice]);

  // ---- bootstrap: key + discovery ----------------------------------------
  // Latency pass, run AFTER first paint. Measuring each country's best gateway
  // is N network round-trips; doing it before showing the list is what kept the
  // boot splash up "for quite some time". So the list paints from discovery
  // alone and the latency dots fill in here, asynchronously.
  const measureLatencies = useCallback(
    async (
      gateways: readonly GatewayInfo[],
      countryRows: readonly Country[],
      locationRows: readonly Country[],
    ): Promise<void> => {
      // Ping every distinct "best" across both groupings (deduped by IP).
      const bests = new Map<string, GatewayInfo>();
      for (const c of countryRows) {
        bests.set(c.best.ip, c.best);
      }
      for (const l of locationRows) {
        bests.set(l.best.ip, l.best);
      }
      const measured = await Promise.all(
        [...bests.values()].map(async (gw) => [gw.ip, await measureLatency(gw)] as const),
      );
      const latencyByIp: Record<string, number> = {};
      for (const [ip, ms] of measured) {
        if (ms !== null) {
          latencyByIp[ip] = ms;
        }
      }
      // Merged, not replaced: a pass run while connected loses most readings
      // (control-API pings hairpin in the tunnel), and the dial ranking should
      // keep the last good ones.
      latencyRef.current = { ...latencyRef.current, ...latencyByIp };
      setCountries(groupByCountry(gateways, latencyByIp));
      setLocations(groupByLocation(gateways, latencyByIp));
      // Second pass: every other instance, a few at a time. Loads all read ~2%,
      // so without a reading for each sibling the node we dial in a country was
      // close to random (2026-12-21: one of four Singapore nodes was broken).
      const rest = gateways.filter((gw) => !bests.has(gw.ip));
      const restMs = await measureEach(rest, measureLatency);
      const all = { ...latencyByIp, ...restMs };
      latencyRef.current = { ...latencyRef.current, ...all };
      setCountries(groupByCountry(gateways, all));
      setLocations(groupByLocation(gateways, all));
      // Persist this good snapshot as the launch cache (best-effort).
      void saveFleet(gateways, all, Date.now()).catch(() => undefined);
    },
    [],
  );

  const refresh = useCallback(async (): Promise<void> => {
    setError(null);
    setDiscovering(true);
    try {
      const gateways = await discoverFleet();
      gatewaysRef.current = gateways;
      setFleetPrice(fleetPriceFlux(gateways));
      // Paint the server list immediately (this dismisses the boot splash);
      // latency dots stream in from the background pass so first paint isn't
      // blocked on the ping round-trips.
      const countryRows = groupByCountry(gateways);
      const locationRows = groupByLocation(gateways);
      setCountries(countryRows);
      setLocations(locationRows);
      void measureLatencies(gateways, countryRows, locationRows);
    } finally {
      setDiscovering(false);
    }
  }, [measureLatencies]);

  useEffect(() => {
    let alive = true;
    // Hard cap: never hold the boot splash longer than this. If discovery is
    // slow (an unreachable gateway can stall up to the fetch timeout), reveal
    // the app anyway — discovery keeps running in the background and the list
    // populates when it resolves. (The splash also clears the moment countries
    // paint, via the `booting && countries.length === 0` gate in App.tsx.)
    const bootCap = setTimeout(() => {
      if (alive) {
        setBooting(false);
      }
    }, 2500);
    (async () => {
      try {
        // The identity: the stored key, else the backup's (a reinstall), else a
        // new one (state/identity.ts). An existing key never waits on the
        // backup — syncing it runs behind the boot, so a slow Block Store or
        // Keychain can't hold the splash.
        const backupEnabled = await loadIdentityBackup();
        const local = await loadKeypair();
        const identity = local
          ? null
          : await resolveIdentity(
              { load: loadKeypair, save: saveKeypair },
              IDENTITY_BACKUPS,
              backupEnabled,
            );
        if (!alive) {
          return;
        }
        if (local) {
          setKeypair(local);
          setIdentityBackupModel({ enabled: backupEnabled, ...BACKUP_OFF });
          if (backupEnabled) {
            void syncBackup(local, IDENTITY_BACKUPS).then((status) => {
              if (alive) {
                setIdentityBackupModel({ enabled: true, ...status });
              }
            });
          }
        } else if (identity) {
          setKeypair(identity.keypair);
          setIdentityRestored(identity.restored);
          setIdentityBackupModel({ enabled: backupEnabled, ...identity.backup });
        }
        setSelectedCode(await loadSelectedCountry());
        setRouteStyleState(await loadRouteStyle());
        setTransportModeState(await loadTransportMode());
        setEntryCode(await loadEntryCountry());
        setExitCode(await loadExitCountry());
        setKillSwitchState(await loadKillSwitch());
        setNodeDiversityState(await loadNodeDiversity());
        setNotifDetailsState(await loadNotifDetails());
        setAutoConnectState(await loadAutoConnect());
        favoritesRef.current = await loadFavorites();
        setFavorites(favoritesRef.current);
        // Paint the cached fleet first (instant, dismisses the splash), then
        // refresh live in the background. On a cold first launch there's no
        // cache, so this is a no-op and the splash waits for live discovery.
        const cached = await loadFleet();
        if (alive && cached) {
          gatewaysRef.current = cached.gateways;
          latencyRef.current = cached.latencyByIp;
          setFleetPrice(fleetPriceFlux(cached.gateways));
          setCountries(groupByCountry(cached.gateways, cached.latencyByIp));
          setLocations(groupByLocation(cached.gateways, cached.latencyByIp));
        }
        await refresh();
      } catch (e) {
        if (alive) {
          setError(toUiError(e, 'error_boot_failed'));
        }
      } finally {
        if (alive) {
          setBooting(false);
        }
      }
    })();
    return () => {
      alive = false;
      clearTimeout(bootCap);
    };
  }, [refresh]);

  // ---- native tunnel status stream ---------------------------------------
  useEffect(() => {
    // A screenshot build never starts a real tunnel, so the only events it can
    // receive are the extension's own 'disconnected' — which would knock the
    // demo session straight back out of 'connected'. Compiled out normally.
    if (SCREENSHOT_MODE) {
      return undefined;
    }
    const sub = onTunnelStatus((s) => {
      setStatus(s);
      // While a connect is sweeping the transport chain, each failed attempt is
      // torn down — which emits 'disconnected'/'error' events for a tunnel we are
      // deliberately replacing. Honouring them would flash the UI to
      // disconnected mid-sweep and let the auto-reconnect effect fire on top of
      // an in-flight connect. Keep showing 'connecting' until the sweep decides.
      if (connectingRef.current) {
        return;
      }
      setState(s.state);
      if (s.held) {
        // The native side held on its own (a replacement or a roam rebuild
        // failed): the VPN is up and blocking — say so, and retry.
        sessionUpRef.current = true;
        heldRef.current = true;
        setBlocked(true);
      } else if (s.state === 'disconnected') {
        sessionUpRef.current = false;
        heldRef.current = false;
        setBlocked(false);
      }
      if (s.state === 'connected') {
        setConnectedSince((prev) => prev ?? Date.now());
      } else if (s.state === 'disconnected' || s.state === 'error') {
        setConnectedSince(null);
        setSplitActive(false);
      }
    });
    return () => sub.remove();
  }, []);

  // ---- adopt a tunnel that outlived a previous app session ----------------
  // After a force-quit while connected, the NE extension keeps running but the
  // JS state machine boots at 'disconnected' and NO status event fires (nothing
  // changed). Ask the native side once on launch; if a tunnel is already up,
  // adopt 'connected' so the UI is honest and Disconnect works — otherwise the
  // app looks idle over a live tunnel and connecting "on top" gets into a bad
  // state. Only ever promotes idle→connected; never fights the connect flow.
  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        const s = await CumulusTunnel.getStatus();
        if (alive && s.held) {
          // A held session outlived the app: everything is blocked. Say so;
          // the blocked-retry effect below brings a route back.
          sessionUpRef.current = true;
          heldRef.current = true;
          wantConnectedRef.current = true;
          setBlocked(true);
          setState((prev) => (prev === 'disconnected' ? 'error' : prev));
          setError(BLOCKED_ERROR);
          return;
        }
        if (alive && s.state === 'connected') {
          sessionUpRef.current = true;
          setStatus(s);
          setState((prev) => (prev === 'disconnected' ? 'connected' : prev));
          setConnectedSince((prev) => prev ?? Date.now());
          // Restore which gateway(s) the live tunnel runs through so the
          // connected screen shows the route/city/IP, not a blank card.
          const route = await loadActiveRoute();
          if (alive && route) {
            setActiveEntry((prev) => prev ?? route.entry);
            setActiveExit((prev) => prev ?? route.exit);
          }
        }
      } catch {
        // No tunnel / not reachable — stay disconnected.
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // ---- live counters + speed: poll while connected -----------------------
  // The event stream only fires on state changes, so the byte/handshake
  // counters never move without an explicit poll. Sample every 1.5s and derive
  // down/up throughput from the deltas.
  useEffect(() => {
    // Screenshot builds hold a fixed throughput; polling the (absent) native
    // module would immediately zero it. Compiled out of normal builds.
    if (SCREENSHOT_MODE) {
      return undefined;
    }
    if (state !== 'connected') {
      lastSampleRef.current = null;
      staleRef.current = false;
      deadWatchRef.current = DEAD_WATCH_IDLE;
      setSpeed({ down: 0, up: 0 });
      return undefined;
    }
    let alive = true;
    const tick = async (): Promise<void> => {
      try {
        const s = await CumulusTunnel.getStatus();
        if (!alive) {
          return;
        }
        setStatus(s);
        const verdict = confirmDead(deadWatchRef.current, isTunnelDead(s), Date.now());
        deadWatchRef.current = verdict.watch;
        if (!staleRef.current && verdict.confirmed) {
          // Backstop for a roam the native layer could not repair. The tunnel
          // services rebind their socket on a network change, which fixes the
          // common case in under a second — but a rebind can fail (the new
          // interface not up yet), and some breakages raise no callback at all:
          // a DHCP renewal on the SAME interface, a NAT rebind, or the gateway
          // simply dying. In every one of those the OS still reports the VPN as
          // connected, so nothing else here would ever notice.
          //
          // Stop the tunnel WITHOUT touching wantConnected/wasConnected, so the
          // native state event lands as an ordinary unexpected drop and the
          // auto-reconnect effect below picks it up — including its
          // avoidGateway() call, which is what moves us off a dead node.
          staleRef.current = true;
          if (killSwitchRef.current) {
            // Kill switch: never drop the VPN to recover. Hold it (block
            // everything) and fail over to another node in place.
            avoidGateway(gatewayIpRef.current);
            void CumulusTunnel.holdTunnel()
              .catch(() => undefined)
              .then(() => {
                heldRef.current = true;
                return connectRef.current();
              });
            return;
          }
          void CumulusTunnel.stopTunnel().catch(() => undefined);
          return;
        }
        const t = Date.now();
        const prev = lastSampleRef.current;
        if (prev) {
          const dt = (t - prev.t) / 1000;
          if (dt > 0) {
            setSpeed({
              down: Math.max(0, (s.rxBytes - prev.rx) / dt),
              up: Math.max(0, (s.txBytes - prev.tx) / dt),
            });
          }
        }
        lastSampleRef.current = { rx: s.rxBytes, tx: s.txBytes, t };
      } catch {
        // Ignore a transient poll failure; keep the last sample.
      }
    };
    const id = setInterval(() => void tick(), 1500);
    void tick();
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [state]);

  // ---- live ping while connected -----------------------------------------
  // Measure round-trip THROUGH the tunnel to a tiny, ubiquitous connectivity
  // endpoint (Google's generate_204 → an empty 204). We can't ping the gateway's
  // own control API once connected: that request hairpins at the gateway and
  // times out, so the Ping stat always read "—". This is the user's effective
  // latency via the VPN, which is the more useful number anyway.
  useEffect(() => {
    // As above: the demo session's ping is fixed, and there is no tunnel to
    // measure through. Compiled out of normal builds.
    if (SCREENSHOT_MODE) {
      return undefined;
    }
    if (state !== 'connected') {
      setPingMs(null);
      return undefined;
    }
    let alive = true;
    const PING_URL = 'https://www.gstatic.com/generate_204';
    // Early path check (lib/pathHealth): the first few ticks on a node decide
    // whether its tunnel path works. Restarted when the node changes under a
    // live session (an in-place swap keeps state 'connected').
    let checkIp = gatewayIpRef.current;
    let ticks: (number | null)[] = [];
    const checkPath = (best: number | null): void => {
      // Single-hop Premium only. Multi-hop has two nodes to blame, and a free
      // peer's shared 100 KB/s bucket queues a new request behind any download,
      // which would read as a broken path.
      if (multihop || tierRef.current !== 'premium') {
        return;
      }
      const ip = gatewayIpRef.current;
      if (ip !== checkIp) {
        checkIp = ip;
        ticks = [];
      }
      if (!ip || ticks.length >= PATH_CHECK_TICKS) {
        return;
      }
      ticks.push(best);
      if (judgePath(ticks, latencyRef.current[ip] ?? null) !== 'poor') {
        return;
      }
      const now = Date.now();
      if (now - poorPathSwapAtRef.current < POOR_PATH_SWAP_GAP_MS) {
        return;
      }
      const here = gatewaysRef.current.find((g) => g.ip === ip);
      const hasSibling =
        here !== undefined &&
        gatewaysRef.current.some(
          (g) =>
            g.country === here.country && g.ip !== ip && (avoidRef.current.get(g.ip) ?? 0) <= now,
        );
      if (!hasSibling) {
        return;
      }
      // Move in place: connect over a live session replaces the route without
      // taking the VPN (or the kill switch) down, and pickGateway now skips ip.
      poorPathSwapAtRef.current = now;
      avoidGateway(ip, AVOID_POOR_PATH_MS);
      void connectRef.current();
    };
    const sample = async (): Promise<number | null> => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      const started = Date.now();
      try {
        await fetch(PING_URL, { method: 'GET', signal: controller.signal });
        return Date.now() - started;
      } catch {
        return null;
      } finally {
        clearTimeout(timer);
      }
    };
    const tick = async (): Promise<void> => {
      // Two samples, keep the lower — the second reuses the warm connection, so
      // it excludes most of the TCP/TLS setup and reads closer to true latency.
      const a = await sample();
      const b = await sample();
      const best = [a, b].filter((x): x is number => x !== null).sort((x, y) => x - y)[0] ?? null;
      if (alive) {
        setPingMs(best);
        checkPath(best);
      }
    };
    void tick();
    const id = setInterval(() => void tick(), 5000);
    return () => {
      alive = false;
      clearInterval(id);
    };
    // The refs and constants it reads are stable; multihop restarts the check.
  }, [state, multihop]);

  // ---- connect watchdog: never hang on "connecting" forever --------------
  // The enroll network step is bounded by core's fetch timeout, and each
  // transport attempt is bounded by its own handshake probe — but a native call
  // that never returns at all (e.g. an iOS TLS connection stuck in .waiting)
  // would still leave the UI stuck. This is the outer backstop.
  //
  // The budget must exceed the worst-case sweep, or it would kill a connect that
  // was still legitimately working through the chain: a 3-transport chain costs
  // 3 probes plus 2 teardowns, on top of enrollment.
  useEffect(() => {
    if (state !== 'connecting' || permissionPending) {
      return;
    }
    // Must strictly EXCEED the worst-case sweep, or the backstop would tear down
    // a connect that is still legitimately working through the chain. Per
    // attempt: the probe budget, its settle grace, and a teardown wait; plus
    // enrollment (PoW + two round trips) up front, doubled for multi-hop.
    const maxChain = IMPLEMENTED_TRANSPORTS.size;
    const perAttempt = PROBE_MS + PROBE_SETTLE_MS + TEARDOWN_MS;
    const budget = CONNECT_TIMING.budgetMs ?? Math.max(40_000, 15_000 + maxChain * perAttempt);
    const id = setTimeout(() => {
      // Cancel the sweep before tearing anything down. Otherwise stopTunnel()
      // below makes the in-flight probe report a dead tunnel, the loop reads that
      // as "this transport failed", walks the rest of the chain against a tunnel
      // the watchdog already killed, and finally blacklists a healthy gateway.
      connectGenRef.current += 1;
      connectingRef.current = false;
      setState('error');
      if (killSwitchRef.current && sessionUpRef.current) {
        heldRef.current = true;
        setBlocked(true);
        setError(BLOCKED_ERROR);
        void CumulusTunnel.holdTunnel().catch(() => undefined);
        return;
      }
      setError({ key: 'error_connect_timeout' });
      void CumulusTunnel.stopTunnel().catch(() => undefined);
    }, budget);
    return () => clearTimeout(id);
  }, [state, permissionPending]);

  // ---- disconnect watchdog: never hang on "disconnecting" forever ---------
  // stopTunnel() can resolve without a following native status event (e.g. iOS
  // after an app relaunch, when no NEVPNStatus observer is attached). Without
  // this, `state` sticks on 'disconnecting' → the orb and button stay disabled.
  useEffect(() => {
    if (state !== 'disconnecting') {
      return;
    }
    const id = setTimeout(() => setState('disconnected'), 8_000);
    return () => clearTimeout(id);
  }, [state]);

  // ---- entitlement polling (tier unlocks ~1 min after on-chain payment) ---
  // Entitlement is chain-derived and GLOBAL: every gateway reports the same tier
  // for a key, independent of where (or whether) it enrolled. We sample a few
  // DISCOVERED gateways — never the one we're tunnelled through, since a request
  // to it hairpins and times out (same reason the live-ping targets gstatic, not
  // the gateway). This works connected (routed through the tunnel to another
  // node) and disconnected (direct), so "pay, then reopen the app" reflects
  // before any connect, and a mid-session expiry/upgrade is still picked up.
  // Premium from ANY node is the truth (one node lagging the chain can't hide
  // it); fall back to Free only when reachable nodes agree. `countries` is in the
  // deps so the first poll fires as soon as the fleet is discovered.
  useEffect(() => {
    if (!keypair) {
      return;
    }
    let alive = true;
    const poll = async () => {
      const pubkey = keypair.publicKey;
      const activeIp = gatewayIpRef.current;
      const sample = gatewaysRef.current.filter((g) => g.ip !== activeIp).slice(0, 3);
      if (sample.length === 0) {
        return;
      }
      const results = await Promise.all(
        // Pin each gateway's signing key, as enroll does — this binds /v1/status
        // to the key learned at discovery (defeating a later key swap). It is
        // NOT a defence against a node lying about its own tier: that key comes
        // from the node's own /v1/info, so it signs its own answer. This polled
        // tier is for display only; a gated transport is decided against the
        // gateway being dialled (see resolveGatewayTier).
        sample.map((g) =>
          fetchStatus(g.ip, pubkey, g.sign_pubkey ? { signPubKey: g.sign_pubkey } : {}).catch(
            () => null,
          ),
        ),
      );
      if (!alive) {
        return;
      }
      const premiumResult = results.find((r) => r?.tier === 'premium');
      if (premiumResult) {
        setTier('premium');
        tierRef.current = 'premium';
        setPaidUntil(premiumResult.paid_until);
      } else if (results.some((r) => r)) {
        setTier('free');
        tierRef.current = 'free';
        setPaidUntil(null);
      }
    };
    const id = setInterval(poll, STATUS_POLL_MS);
    void poll();
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [keypair, enrollment, countries]);

  // ---- actions ------------------------------------------------------------
  const connect = useCallback(async (): Promise<void> => {
    if (!keypair) {
      return;
    }
    // Store-capture builds only (CVPN_SCREENSHOT=1). Enter the connected state
    // without touching the native module: iOS packet-tunnel extensions do not
    // run on the Simulator, so the real path can never succeed there and the
    // connected hero frame would be uncapturable without a physical device.
    // Compiled out of every normal build — see src/lib/screenshot.ts.
    if (SCREENSHOT_MODE) {
      // Match what the picker row promises. On Automatic it reads
      // "Nearest: <locations[0]>", so connecting the demo session to anything
      // else would make the finished frame look like a bug.
      const demoHop = selected ?? locations[0] ?? null;
      const demo = demoSession(demoHop ? routeEndpoint(demoHop.best) : null);
      setActiveEntry(demo.entry);
      setActiveExit(null);
      setConnectedSince(demo.connectedSince);
      setSpeed({ ...demo.speed });
      setPingMs(demo.pingMs);
      setError(null);
      setState('connected');
      return;
    }
    // Re-entrancy + cancellation: bumping the generation cancels any sweep still
    // in flight (a double-tap, or a reconnect racing a manual connect), so two
    // sweeps can never interleave start/teardown against the same tunnel.
    connectGenRef.current += 1;
    const myGen = connectGenRef.current;
    const cancelled = () => connectGenRef.current !== myGen;

    wantConnectedRef.current = true;
    setError(null);
    setState('connecting');
    // Kill switch: once a session is up, nothing here may take it down — a
    // failed attempt HOLDS it (blocking) and the next attempt swaps in place.
    const holding = (): boolean => killSwitch && sessionUpRef.current;
    const releaseAttempt = async (): Promise<void> => {
      if (holding()) {
        heldRef.current = true;
        await CumulusTunnel.holdTunnel().catch(() => undefined);
      } else {
        await teardownAttempt();
        sessionUpRef.current = false;
      }
    };
    const failHeld = (): void => {
      connectingRef.current = false;
      setState('error');
      setBlocked(true);
      setError(BLOCKED_ERROR);
    };
    // Held on iOS: the app's own requests are blocked with everything else, so
    // gateway control calls go through the tunnel extension (lib/gatewayFetch).
    const fetchImpl =
      heldRef.current && CumulusTunnel.gatewayFetch
        ? relayFetch(CumulusTunnel.gatewayFetch.bind(CumulusTunnel))
        : undefined;
    // Suppress native status events for attempts this sweep tears down itself,
    // and make sure a prior session can't trigger auto-reconnect mid-connect.
    connectingRef.current = true;
    wasConnectedRef.current = false;
    try {
      // Android/iOS require explicit VPN consent before a tunnel can be created;
      // without it the native backend throws (Android: GoBackend BackendException).
      // Ask once — no-op if already granted (VpnService.prepare()==null).
      if (!(await CumulusTunnel.isPrepared())) {
        setPermissionPending(true);
        // requestPermission REJECTS with a specific reason on platforms that
        // can never grant it (the iOS Simulator has no VPN subsystem, so no
        // consent dialog can appear); surface that instead of the generic line,
        // which otherwise sends a tester looking for a prompt that will never
        // come.
        let granted = false;
        try {
          granted = await CumulusTunnel.requestPermission();
        } catch (e) {
          setPermissionPending(false);
          setState('error');
          setError(toUiError(e, 'error_vpn_permission'));
          return;
        }
        if (!granted) {
          setPermissionPending(false);
          setState('error');
          setError({ key: 'error_vpn_permission' });
          return;
        }
      }

      // Android 13+ gates even a foreground service's notification behind the
      // runtime POST_NOTIFICATIONS permission — without it the ongoing status
      // notification silently never appears. Ask once; a denial is fine (the
      // tunnel works regardless), so the answer is not checked.
      if (Platform.OS === 'android' && !notifPermAskedRef.current) {
        notifPermAskedRef.current = true;
        setPermissionPending(true);
        try {
          await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
        } catch {
          // Pre-13 Android has no such permission — nothing to ask.
        }
      }
      // Dialogs answered: the watchdog's budget starts now, not at the tap.
      setPermissionPending(false);

      if (isMultihop(routeStyle)) {
        // Picks are reconciled at selection time, but a pair persisted under an
        // older build can still violate the style's rule — fail with the rule,
        // not a confusing "no route" from selectHops.
        if (entry && exit && hopsConflict(routeStyle, entry.code, exit.code)) {
          throw new UserFacingError(
            routeStyle === 'multihop-same-country'
              ? 'error_route_balanced_mismatch'
              : 'error_route_cross_same',
          );
        }
        // Auto entry: prefer the NEAREST measured country (countries are
        // latency-sorted) that can satisfy the route, instead of letting
        // selectHops fall back to the globally least-loaded gateway — which can
        // be on another continent (the "I picked auto and got Canada" surprise).
        // A picked exit constrains it: same-country must enter in the exit's
        // country; cross-jurisdiction must enter anywhere else.
        const exitCc = exit?.code ?? null;
        const autoEntry =
          routeStyle === 'multihop-same-country'
            ? (exitCc ?? countries.find((c) => c.nodeCount >= 2)?.code)
            : countries.find((c) => c.code !== exitCc)?.code;
        const hops = await connectMultihop({
          keypair,
          routeStyle,
          transportMode,
          tier: tierRef.current,
          gateways: availableGateways(),
          entryCountry: entry?.code ?? autoEntry ?? null,
          exitCountry: exit?.code ?? null,
          // City-level pins: only when the user picked a specific city row.
          entryIps: entry && entry.id.includes(':') ? entry.ips : null,
          exitIps: exit && exit.id.includes(':') ? exit.ips : null,
          gatewayIpRef,
          setEnrollment,
          killSwitch,
          requireDistinctSubnet: nodeDiversity,
          notifDetails,
          fetchImpl,
        });
        sessionUpRef.current = true;
        heldRef.current = false;
        setBlocked(false);
        blockedRetriesRef.current = 0;
        // Multi-hop has a single entry transport, so there is no chain to walk —
        // it still reaches 'connected' via native status events, which means the
        // suppression gate must come off BEFORE those events arrive.
        connectingRef.current = false;
        // A swap over a live session may have reported 'connected' while the
        // gate was still on, and no further event follows — read it instead.
        void CumulusTunnel.getStatus()
          .then((now) => {
            if (!cancelled() && now.state === 'connected' && !now.held) {
              setState('connected');
              setConnectedSince((prev) => prev ?? Date.now());
            }
          })
          .catch(() => undefined);
        setSplitActive(hops.splitApplied);
        const entryEp = routeEndpoint(hops.entry);
        const exitEp = routeEndpoint(hops.exit);
        setActiveEntry(entryEp);
        setActiveExit(exitEp);
        // Persist the live route so a force-quit + relaunch can restore where
        // we're connected (see the launch-reconciliation effect).
        void saveActiveRoute({ entry: entryEp, exit: exitEp });
        return;
      }

      // ---- single-hop (Fast, default) ----
      // `selectedCode` is a LOCATION id or a bare country code (whole-country
      // "Any city" pick); auto (null) → nearest location.
      const target =
        locations.find((l) => l.id === selectedCode) ??
        countries.find((c) => c.code === selectedCode) ??
        locations[0] ??
        null;
      if (!target) {
        setState('error');
        setError({ key: 'error_no_gateways' });
        return;
      }
      // Failover-aware: skip any node that just dropped/failed us.
      const gw = pickGateway(target);
      gatewayIpRef.current = gw.ip;

      // Transport negotiation (docs/15-transports.md): pick the transport this
      // gateway advertises for the current mode BEFORE enrolling. `requireTransport`
      // THROWS rather than falling back to vanilla, so Stealth never silently
      // downgrades to fingerprintable plain WireGuard — Auto still resolves to
      // :51820 (vanilla is its floor). Doing it before enroll means a
      // Stealth-on-vanilla request fails fast without spending a PoW/enrollment
      // or marking the gateway bad (it's not a node failure). `obfs` is set only
      // for `awg`.
      // Entitlement is chain-derived and each gateway evaluates it on its own
      // schedule, so the fleet-wide polled tier can disagree with the node that
      // actually enforces the gate — and guessing wrong doesn't error, it hangs
      // (TLS connects, the inner handshake never does). When THIS gateway gates
      // a transport, ask THIS gateway. One request, only on the gated path;
      // failure leaves the conservative cached value.
      const gwTier = await resolveGatewayTier(gw, keypair.publicKey, tierRef.current, fetchImpl);
      // Take the WHOLE ordered chain, not just the best entry: a tunnel coming up
      // is not the same as it working, so we may need the next one. The chain is
      // already filtered by mode, this build's capabilities and entitlement —
      // which is what makes fallback safe, since it can only walk within the
      // mode's own preference list (Stealth can never fall back to plain WG).
      const chain = transportFallbackChain(
        gw.transports,
        transportMode,
        IMPLEMENTED_TRANSPORTS,
        gwTier,
      );
      if (chain.length === 0) {
        // Throws the precise mode/tier-aware message (Premium-only vs no
        // DPI-resistant transport) — one source of truth for that copy.
        requireTransport(gw.transports, transportMode, IMPLEMENTED_TRANSPORTS, gwTier);
      }

      // ONE enrollment for the whole chain: it's transport-agnostic, and the
      // gateway rate-limits enroll to one per source IP per 2s, so re-enrolling
      // per attempt would trip that limit mid-fallback. A failure here IS a node
      // failure, so it's the only part that marks the gateway bad.
      let resp;
      try {
        resp = await enroll(gw.ip, keypair.publicKey, {
          signPubKey: gw.sign_pubkey,
          powSolver: solvePowFast,
          ...(fetchImpl ? { fetchImpl } : {}),
        });
      } catch (e) {
        avoidGateway(gw.ip);
        throw e;
      }
      setEnrollment(resp);
      const entryEp = routeEndpoint(gw);
      setActiveEntry(entryEp);
      setActiveExit(null);

      // Split tunneling: one compile for the whole chain — every attempt dials
      // the same gateway IP (only the port differs per transport).
      const split = await splitForSession(gwTier, killSwitch, [gw.ip]);
      // The resolver is read per connect, like the split policy, so a change in
      // Settings lands on the next tunnel built — reconnects included.
      const dnsChoice = await loadDnsChoice();

      for (let i = 0; i < chain.length; i += 1) {
        // The user hit Disconnect (or a newer connect started) — stop. Without
        // this the sweep would read their teardown as "this transport failed"
        // and immediately bring the tunnel back up against their wishes. No
        // teardown needed here: this attempt has not started a tunnel yet.
        if (cancelled()) {
          return;
        }
        const wgConfig = singleHopConfig({
          privateKey: keypair.privateKey,
          enrollment: resp,
          transport: chain[i]!,
          dnsChoice,
          split,
          gatewayIp: gw.ip,
        });

        try {
          // Android surfaces this label in the ongoing notification (blank
          // keeps the generic "tunnel active" text — the user's preference);
          // iOS uses the country name (in the app language) as the VPN profile
          // label in system Settings, unaffected by the Android-only setting.
          const countryLabel = countryName(target.code, localeRef.current);
          const tunnelName =
            Platform.OS === 'android'
              ? notifDetails
                ? `${countryLabel} · ${localityOf(gw.city, gw.country)}`
                : ''
              : countryLabel;
          await CumulusTunnel.startTunnel(wgConfig, tunnelName, killSwitch);
        } catch {
          // A native reject is a verdict on this transport, not the node — try
          // the next one rather than failing the whole connect.
          if (cancelled()) {
            return;
          }
          await releaseAttempt();
          continue;
        }

        // startTunnel only means the OS started it; only a handshake proves the
        // transport actually works here.
        const probe = await probeHandshake();
        // Re-check AFTER the probe: a Disconnect landing mid-probe makes the
        // tunnel look dead, which is indistinguishable from a failed transport.
        if (cancelled()) {
          // Superseded. disconnect() and the watchdog deal with this tunnel
          // themselves, and a newer connect() replaces its route in place —
          // or, if it fails before that, holds or stops it in its own error
          // path — so this sweep must leave it alone.
          sessionUpRef.current = true;
          return;
        }
        if (probe === 'up') {
          sessionUpRef.current = true;
          heldRef.current = false;
          setBlocked(false);
          blockedRetriesRef.current = 0;
          connectingRef.current = false;
          setState('connected');
          setSplitActive(split !== undefined);
          // The native 'connected' event is suppressed during a sweep, so the
          // session timer has to be started here or it never starts at all.
          setConnectedSince((prev) => prev ?? Date.now());
          // Persist the live route so a force-quit + relaunch can restore where
          // we're connected (see the launch-reconciliation effect).
          void saveActiveRoute({ entry: entryEp, exit: null });
          return;
        }
        // The attempt left a session up, failed or not — release it per the
        // kill switch (hold) or tear it down.
        sessionUpRef.current = true;
        if (cancelled()) {
          return;
        }
        await releaseAttempt();
      }

      // Every transport this node offers failed — now it IS the node.
      avoidGateway(gw.ip);
      if (holding()) {
        failHeld();
        return;
      }
      connectingRef.current = false;
      setState('error');
      setError({
        key: 'error_chain_none_connected',
        params: { chain: chain.map((t) => t.type).join(' → ') },
      });
      return;
    } catch (e) {
      if (cancelled()) {
        return;
      }
      if (holding()) {
        // A route change failed before (or while) reaching the native side.
        // The session may still be running the OLD route; hold it so the
        // failure can't quietly leave the user on a route they moved away from.
        heldRef.current = true;
        await CumulusTunnel.holdTunnel().catch(() => undefined);
        failHeld();
        return;
      }
      if (sessionUpRef.current) {
        // No kill switch, but a session from before this connect is still up:
        // stop it, or the UI would say "error" over a live VPN.
        await teardownAttempt();
        sessionUpRef.current = false;
      }
      connectingRef.current = false;
      setState('error');
      setError(toUiError(e, 'error_connect_failed'));
    } finally {
      // Belt and braces: never leave native status events suppressed, or the UI
      // would stop tracking the tunnel entirely. Only the CURRENT sweep may
      // clear the gate — an older, cancelled sweep unwinding here would
      // otherwise un-gate the newer sweep that is still running.
      if (!cancelled()) {
        connectingRef.current = false;
      }
    }
  }, [
    keypair,
    countries,
    locations,
    selectedCode,
    routeStyle,
    transportMode,
    entryCode,
    exitCode,
    killSwitch,
    nodeDiversity,
    notifDetails,
    pickGateway,
    avoidGateway,
    availableGateways,
  ]);

  // Tears the session down — the user's Disconnect, the only path that lowers
  // the kill switch.
  const stopSession = useCallback(async (): Promise<void> => {
    // Screenshot builds: there is no native tunnel to stop, so just drop the
    // demo session. Lets a capture session toggle between the connected and
    // disconnected heroes. Compiled out of normal builds.
    if (SCREENSHOT_MODE) {
      setState('disconnected');
      setActiveEntry(null);
      setActiveExit(null);
      setConnectedSince(null);
      setSplitActive(false);
      setSpeed({ down: 0, up: 0 });
      setPingMs(null);
      return;
    }
    // Cancel any in-flight transport sweep FIRST, so it can't misread this
    // teardown as a failed transport and immediately reconnect.
    connectGenRef.current += 1;
    connectingRef.current = false;
    wantConnectedRef.current = false;
    wasConnectedRef.current = false;
    setState('disconnecting');
    setActiveEntry(null);
    setActiveExit(null);
    void saveActiveRoute(null);
    // A deliberate disconnect is a clean slate — forget failed-node history and
    // the enrolled-gateway IP, so entitlement polling resumes sampling the whole
    // fleet (not a node we're no longer on) instead of latching one address.
    avoidRef.current.clear();
    gatewayIpRef.current = null;
    sessionUpRef.current = false;
    heldRef.current = false;
    blockedRetriesRef.current = 0;
    setBlocked(false);
    try {
      await CumulusTunnel.stopTunnel();
    } catch (e) {
      setError(toUiError(e, 'error_disconnect_failed'));
    }
  }, []);

  const disconnect = useCallback(async (): Promise<void> => {
    await stopSession();
  }, [stopSession]);

  // Re-run connect over the live session: connect is the one path that reads
  // every setting, and over a live session its start REPLACES the route in
  // place, so the VPN (and the kill switch) never goes down for a settings
  // change.
  const reconnect = useCallback(async (): Promise<void> => {
    if (state !== 'connected' && state !== 'connecting' && !heldRef.current) {
      return;
    }
    await connect();
  }, [state, connect]);

  // A route setting (location, route style, hops, Stealth) changed while
  // connected: apply it now. `connect` from the same render already carries
  // the new setting.
  useEffect(() => {
    if (switchTick === handledTickRef.current) {
      return;
    }
    handledTickRef.current = switchTick;
    if (state === 'connected' || state === 'connecting' || heldRef.current) {
      void connect();
    }
  }, [switchTick, state, connect]);

  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  useEffect(() => {
    killSwitchRef.current = killSwitch;
  }, [killSwitch]);

  // Held and not connecting: keep trying to bring a route back (the user has no
  // internet until then), backing off to once a minute. Disconnect ends it.
  useEffect(() => {
    if (!blocked || state !== 'error') {
      return undefined;
    }
    const delay = Math.min(60_000, 10_000 * 2 ** blockedRetriesRef.current);
    const id = setTimeout(() => {
      blockedRetriesRef.current += 1;
      // A held node may be what failed — let failover pick another.
      avoidGateway(gatewayIpRef.current);
      void connectRef.current();
    }, delay);
    return () => clearTimeout(id);
  }, [blocked, state, avoidGateway]);

  // ---- auto-reconnect on an unexpected drop ------------------------------
  // If the tunnel drops while the user still wants it (they didn't tap
  // Disconnect) and we had reached 'connected', bring it back up shortly. Only
  // reconnects a genuine drop — initial connect failures are handled by the
  // watchdog + the error message, not a retry loop.
  useEffect(() => {
    if (state === 'connected') {
      wasConnectedRef.current = true;
      return;
    }
    if (state === 'disconnected' && wantConnectedRef.current && wasConnectedRef.current) {
      wasConnectedRef.current = false;
      // The node we were on just dropped us — avoid it so the reconnect fails
      // OVER to the next-best node instead of re-dialling the dead one.
      avoidGateway(gatewayIpRef.current);
      const id = setTimeout(() => void connect(), 3000);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [state, connect, avoidGateway]);

  // ---- auto-connect on launch (opt-in) -----------------------------------
  // Once, after the first successful discovery, if the user enabled auto-connect
  // and nothing is up yet, bring the tunnel up automatically.
  useEffect(() => {
    if (
      autoConnect &&
      !autoConnectedRef.current &&
      !booting &&
      keypair &&
      state === 'disconnected' &&
      countries.length > 0
    ) {
      autoConnectedRef.current = true;
      void connect();
    }
  }, [autoConnect, booting, keypair, state, countries, connect]);

  // Call last in a route setter, once every state update it makes is done.
  const routeChanged = useCallback((): void => setSwitchTick((t) => t + 1), []);

  const selectCountry = useCallback(
    async (code: string | null): Promise<void> => {
      setSelectedCode(code);
      await saveSelectedCountry(code);
      routeChanged();
    },
    [routeChanged],
  );

  const setRouteStyle = useCallback(
    async (style: RouteStyle): Promise<void> => {
      setRouteStyleState(style);
      await saveRouteStyle(style);
      // Picks made under the old style may be impossible under the new one
      // (e.g. DE→NL switched to same-country). Reset the exit to Auto rather
      // than letting connect fail on a pair the UI itself created.
      if (hopsConflict(style, hopCc(entryCode), hopCc(exitCode))) {
        setExitCode(null);
        await saveExitCountry(null);
      }
      routeChanged();
    },
    [entryCode, exitCode, routeChanged],
  );

  const setTransportMode = useCallback(
    async (mode: TransportMode): Promise<void> => {
      setTransportModeState(mode);
      await saveTransportMode(mode);
      routeChanged();
    },
    [routeChanged],
  );

  // Last pick wins: if the other end can no longer satisfy the style's
  // jurisdiction rule, reset it to Auto instead of letting connect fail later.
  const selectEntryCountry = useCallback(
    async (id: string | null): Promise<void> => {
      setEntryCode(id);
      await saveEntryCountry(id);
      if (hopsConflict(routeStyle, hopCc(id), hopCc(exitCode))) {
        setExitCode(null);
        await saveExitCountry(null);
      }
      routeChanged();
    },
    [routeStyle, exitCode, routeChanged],
  );

  const selectExitCountry = useCallback(
    async (id: string | null): Promise<void> => {
      setExitCode(id);
      await saveExitCountry(id);
      if (hopsConflict(routeStyle, hopCc(entryCode), hopCc(id))) {
        setEntryCode(null);
        await saveEntryCountry(null);
      }
      routeChanged();
    },
    [routeStyle, entryCode, routeChanged],
  );

  const setKillSwitch = useCallback(
    async (enabled: boolean): Promise<void> => {
      setKillSwitchState(enabled);
      killSwitchRef.current = enabled;
      await saveKillSwitch(enabled);
      // Turned off while it is blocking: lift the block now, then keep
      // trying to connect the ordinary way.
      if (!enabled && heldRef.current) {
        await stopSession();
        wantConnectedRef.current = true;
        void connectRef.current();
      }
    },
    [stopSession],
  );

  const setNodeDiversity = useCallback(async (enabled: boolean): Promise<void> => {
    setNodeDiversityState(enabled);
    await saveNodeDiversity(enabled);
  }, []);

  const setNotifDetails = useCallback(async (enabled: boolean): Promise<void> => {
    setNotifDetailsState(enabled);
    await saveNotifDetails(enabled);
  }, []);

  const setAutoConnect = useCallback(async (enabled: boolean): Promise<void> => {
    setAutoConnectState(enabled);
    await saveAutoConnect(enabled);
  }, []);

  const toggleFavorite = useCallback(async (code: string): Promise<void> => {
    const cur = favoritesRef.current;
    const next = cur.includes(code) ? cur.filter((c) => c !== code) : [...cur, code];
    favoritesRef.current = next;
    setFavorites(next);
    await saveFavorites(next);
  }, []);

  const openVpnSettings = useCallback(async (): Promise<void> => {
    await CumulusTunnel.openVpnSettings();
  }, []);

  // ---- identity: restore / switch / backup switch (state/identity.ts) ----
  // Swapping the key changes the payment code, so everything derived from the
  // old one — the tunnel, the enrollment, the tier — is dropped and rebuilt;
  // entitlement polling re-reads the tier for the new key on its next pass.
  const replaceIdentity = useCallback(
    async (kp: Keypair): Promise<void> => {
      if (state !== 'disconnected') {
        await disconnect();
      }
      await saveKeypair(kp);
      setEnrollment(null);
      tierRef.current = 'free';
      setTier('free');
      setPaidUntil(null);
      setIdentityRestored(false);
      setKeypair(kp);
    },
    [state, disconnect],
  );

  const setIdentityBackup = useCallback(
    async (enabled: boolean): Promise<void> => {
      await saveIdentityBackup(enabled);
      if (!enabled) {
        // Every copy (both Keychain access groups on iOS).
        await removeBackup(IDENTITY_BACKUPS);
        setIdentityBackupModel({ enabled: false, ...BACKUP_OFF });
        return;
      }
      const status = keypair ? await syncBackup(keypair, IDENTITY_BACKUPS) : BACKUP_OFF;
      setIdentityBackupModel({ enabled: true, ...status });
    },
    [keypair],
  );

  const restoreIdentity = useCallback(
    async (recoveryKey: string): Promise<void> => {
      const kp = decodeRecoveryKey(recoveryKey);
      // The identity being replaced: the restore dialog named it, so its
      // copies may be replaced. Any other backed-up identity stays (`other`).
      const previous = keypair ? [paymentCode(keypair.publicKey)] : [];
      await replaceIdentity(kp);
      if (identityBackup.enabled) {
        // Deliberate: the user chose this identity, so it becomes the backup.
        setIdentityBackupModel({
          enabled: true,
          ...(await replaceBackup(kp, IDENTITY_BACKUPS, previous)),
        });
      }
    },
    [replaceIdentity, identityBackup.enabled, keypair],
  );

  // Both act on the identity Settings is showing as `other` (by its code), so
  // with two copies that disagree each one is decided on separately.
  const switchToBackedUpIdentity = useCallback(async (): Promise<void> => {
    const kp = await readBackedUp(IDENTITY_BACKUPS, identityBackup.other?.code);
    if (!kp) {
      throw new UserFacingError('error_identity_unreadable');
    }
    await replaceIdentity(kp);
    setIdentityBackupModel({ enabled: true, ...(await syncBackup(kp, IDENTITY_BACKUPS)) });
  }, [replaceIdentity, identityBackup.other]);

  const replaceBackupWithCurrent = useCallback(async (): Promise<void> => {
    if (!keypair) {
      return;
    }
    const replacing = identityBackup.other ? [identityBackup.other.code] : [];
    setIdentityBackupModel({
      enabled: true,
      ...(await replaceBackup(keypair, IDENTITY_BACKUPS, replacing)),
    });
  }, [keypair, identityBackup.other]);

  return {
    keypair,
    countries,
    locations,
    selected,
    state,
    status,
    tier,
    paidUntil,
    booting,
    discovering,
    error,
    payment,
    routeStyle,
    transportMode,
    multihop,
    entry,
    exit,
    killSwitch,
    blocked,
    nodeDiversity,
    notifDetails,
    autoConnect,
    connectedSince,
    splitActive,
    activeEntry,
    activeExit,
    speed,
    pingMs,
    favorites,
    connect,
    disconnect,
    reconnect,
    selectCountry,
    refresh,
    setRouteStyle,
    setTransportMode,
    selectEntryCountry,
    selectExitCountry,
    setKillSwitch,
    setNodeDiversity,
    setNotifDetails,
    setAutoConnect,
    toggleFavorite,
    openVpnSettings,
    identityBackup,
    identityRestored,
    setIdentityBackup,
    restoreIdentity,
    switchToBackedUpIdentity,
    replaceBackupWithCurrent,
  };
}

/** Per-transport handshake budget before falling through to the next one.
 *  wireguard-go retries a handshake initiation every ~5s, so this covers two. */
const PROBE_MS = 9_000;
const PROBE_INTERVAL_MS = 500;
/** Grace period before a 'disconnected'/'error' sample is believed — the OS may
 *  still be reporting the pre-start state (see probeHandshake). */
const PROBE_SETTLE_MS = 3_000;
/** Cap on waiting for a failed attempt to actually stop before the next starts. */
const TEARDOWN_MS = 4_000;

/**
 * Wait for evidence the tunnel really came up, or report why not.
 *
 * `startTunnel` resolves once the OS has STARTED the tunnel — not when the
 * WireGuard handshake completes — so it cannot distinguish a working transport
 * from one a censor is dropping. Only the gateway answering proves it:
 * `lastHandshake > 0` (authoritative) or `rxBytes > 0` (bytes came back).
 * `txBytes` is deliberately ignored — handshake retries make it climb forever on
 * a dead tunnel.
 *
 * `'gone'` means the native side already gave up, so there's no point burning
 * the rest of the budget.
 */
async function probeHandshake(budgetMs = PROBE_MS): Promise<'up' | 'dead' | 'gone'> {
  const started = Date.now();
  const deadline = started + budgetMs;
  // Whether we have ever seen the tunnel actually leave its initial state.
  let sawLive = false;
  for (;;) {
    try {
      const s = await CumulusTunnel.getStatus();
      if (s.lastHandshake > 0 || s.rxBytes > 0) {
        return 'up';
      }
      if (s.state === 'connecting' || s.state === 'connected' || s.state === 'reasserting') {
        sawLive = true;
      }
      // A terminal sample only counts once the tunnel has actually started, or
      // once the settle window has elapsed. On iOS `startTunnel` resolves as soon
      // as startVPNTunnel() is called, but NEVPNConnection.status is updated
      // asynchronously — so for the first tens of milliseconds it still reports
      // the PREVIOUS state ('disconnected', or 'invalid' on the very first
      // connect). Treating that as terminal would fail every transport in the
      // chain within milliseconds and blacklist a perfectly healthy gateway.
      const settled = sawLive || Date.now() - started > PROBE_SETTLE_MS;
      if (settled && (s.state === 'error' || s.state === 'disconnected')) {
        return 'gone';
      }
    } catch {
      // Transient (iOS provider-message races) — keep polling until the deadline.
    }
    if (Date.now() >= deadline) {
      return 'dead';
    }
    await new Promise<void>((resolve) => {
      setTimeout(resolve, PROBE_INTERVAL_MS);
    });
  }
}

/**
 * Stop a failed attempt and WAIT for it to actually be down before the next one
 * starts. The wait is load-bearing on both platforms: iOS refuses to start a
 * tunnel while the previous one is still `.disconnecting`, and on Android the
 * next attempt re-enters the same VpnService, which would orphan the previous
 * wgnest handle and its tun fd.
 */
async function teardownAttempt(): Promise<void> {
  try {
    await CumulusTunnel.stopTunnel();
  } catch {
    // Fall through to the poll — the tunnel may already be gone.
  }
  const deadline = Date.now() + TEARDOWN_MS;
  while (Date.now() < deadline) {
    try {
      const s = await CumulusTunnel.getStatus();
      if (s.state === 'disconnected' || s.state === 'error') {
        return;
      }
    } catch {
      return;
    }
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 250);
    });
  }
}

/**
 * The entitlement tier to use when selecting a transport for `gw`, resolved
 * against `gw` itself when it advertises a premium-gated transport.
 *
 * The gate is enforced per-gateway (the gated listener's peer set), but the
 * cached tier is polled fleet-wide, so the two can disagree — a payment one node
 * has seen and another hasn't, or simply a tier we never managed to poll. Acting
 * on a wrong "premium" is the expensive direction: the TLS session connects and
 * the inner WireGuard handshake then hangs until the connect watchdog fires,
 * with no per-transport fallback. So when it matters, ask the node that decides.
 * Returns `cached` unchanged when nothing here is gated, or when the probe fails
 * (conservative: a weaker-but-working transport beats a dead one).
 */
async function resolveGatewayTier(
  gw: GatewayInfo,
  publicKey: string,
  cached: Tier,
  fetchImpl?: FetchImpl,
): Promise<Tier> {
  if (!hasPremiumTransport(gw.transports)) {
    return cached;
  }
  try {
    const s = await fetchStatus(gw.ip, publicKey, {
      ...(gw.sign_pubkey ? { signPubKey: gw.sign_pubkey } : {}),
      ...(fetchImpl ? { fetchImpl } : {}),
    });
    return s.tier;
  } catch {
    return cached;
  }
}

/**
 * Bring up a multi-hop route: enroll the *same* key `K` at both the entry and
 * exit gateways (one payment covers both — entitlement follows the key on every
 * gateway, docs/11), resolve the ordered hops with core `selectHops`, render the
 * two nested `.conf`s with `buildMultihopConfig`, and hand them to the native
 * chained-wireguard-go bridge. No gateway protocol change is involved.
 */
async function connectMultihop(args: {
  keypair: Keypair;
  routeStyle: RouteStyle;
  transportMode: TransportMode;
  /** Entitlement, for premium-gated transports on the entry hop. */
  tier: Tier;
  gateways: readonly GatewayInfo[];
  entryCountry: string | null;
  exitCountry: string | null;
  /** Gateway IPs of the chosen ENTRY city, or null for "anywhere in country". */
  entryIps: readonly string[] | null;
  /** Gateway IPs of the chosen EXIT city, or null. */
  exitIps: readonly string[] | null;
  gatewayIpRef: { current: string | null };
  setEnrollment: (r: EnrollResponse) => void;
  killSwitch: boolean;
  requireDistinctSubnet: boolean;
  notifDetails: boolean;
  /** Control-API fetch while the kill switch holds the session (iOS); else default. */
  fetchImpl: FetchImpl | undefined;
}): Promise<{ entry: GatewayInfo; exit: GatewayInfo; splitApplied: boolean }> {
  const {
    keypair,
    routeStyle,
    transportMode,
    tier,
    gateways,
    entryCountry,
    exitCountry,
    entryIps,
    exitIps,
    gatewayIpRef,
    setEnrollment,
    killSwitch,
    requireDistinctSubnet,
    notifDetails,
    fetchImpl,
  } = args;

  // core enforces entry !== exit and the per-style jurisdiction rule; a null
  // country means "auto-pick" (nearest healthy entry / well-connected exit).
  // With node diversity on, entry and exit must also differ by subnet — which a
  // small fleet may not allow, so translate that failure into a clear message.
  let hops;
  try {
    hops = selectHops(gateways, routeStyle, {
      ...(entryCountry ? { entryCountry } : {}),
      ...(exitCountry ? { exitCountry } : {}),
      ...(entryIps ? { entryIps } : {}),
      ...(exitIps ? { exitIps } : {}),
      ...(requireDistinctSubnet ? { requireDistinctSubnet: true } : {}),
    });
  } catch (e) {
    // Pinning cities narrows each hop to a handful of nodes, so an impossible
    // pair is a normal outcome (one city, one node, used for both ends) rather
    // than a fault. Say which knob to loosen instead of surfacing a raw
    // selectHops error.
    if (entryIps || exitIps) {
      throw new UserFacingError(
        requireDistinctSubnet ? 'error_route_no_city_route_diverse' : 'error_route_no_city_route',
      );
    }
    if (requireDistinctSubnet) {
      // Name where the setting actually lives — it is no longer on this screen,
      // so "turn off Node diversity" alone would send the user hunting.
      throw new UserFacingError('error_route_no_distinct_network');
    }
    throw e;
  }
  if (!hops.exit) {
    throw new UserFacingError('error_multihop_no_exit');
  }

  // Stealth obfuscates the ENTRY hop with AmneziaWG (the exit stays vanilla, so
  // the local censor sees only an obfuscated entry handshake). wg-tls isn't wired
  // for the multi-hop entry, so restrict to awg; if the entry gateway doesn't
  // advertise awg, requireTransport THROWS rather than silently downgrading —
  // resolved BEFORE enrolling so a refusal doesn't spend a PoW/enrollment.
  const entryTransport =
    transportMode === 'stealth'
      ? requireTransport(
          hops.entry.transports,
          'stealth',
          new Set(['awg']),
          // Same rule as single-hop: the entry gateway enforces its own gate.
          await resolveGatewayTier(hops.entry, keypair.publicKey, tier, fetchImpl),
        )
      : undefined;

  // Enroll key K at both hops. Same key → premium at both automatically.
  // Run both concurrently: each solves an independent PoW, and the native
  // solver runs them off the JS thread (on separate cores), so the two solves
  // overlap instead of adding up — roughly halving multi-hop setup time.
  const [entryEnroll, exitEnroll] = await Promise.all([
    enroll(hops.entry.ip, keypair.publicKey, {
      signPubKey: hops.entry.sign_pubkey,
      powSolver: solvePowFast,
      ...(fetchImpl ? { fetchImpl } : {}),
    }),
    enroll(hops.exit.ip, keypair.publicKey, {
      signPubKey: hops.exit.sign_pubkey,
      powSolver: solvePowFast,
      ...(fetchImpl ? { fetchImpl } : {}),
    }),
  ]);

  // Poll entitlement against the entry (key K is premium on both hops).
  gatewayIpRef.current = hops.entry.ip;
  setEnrollment(entryEnroll);

  // Split tunneling: rules apply to the exit hop (§7.2). Both hop IPs go into
  // the endpoint guard so no rule can shadow either pin.
  const split = await splitForSession(tier, killSwitch, [hops.entry.ip, hops.exit.ip]);

  const mh = multihopConfigs({
    privateKey: keypair.privateKey,
    entry: entryEnroll,
    exit: exitEnroll,
    // Read per connect, like the split policy (see the single-hop path).
    dnsChoice: await loadDnsChoice(),
    entryTransport,
    split,
  });

  // Android surfaces this in the ongoing notification (blank = generic text,
  // per the user's preference); iOS keeps the short code form as the VPN
  // profile label in system Settings. Codes and cities read the same in every
  // language, so this label is not localized.
  const label =
    Platform.OS === 'android'
      ? notifDetails
        ? `${localityOf(hops.entry.city, hops.entry.country)} ${hops.entry.country} → ${localityOf(hops.exit.city, hops.exit.country)} ${hops.exit.country}`
        : ''
      : `${hops.entry.country} → ${hops.exit.country}`;
  await CumulusTunnel.startMultihop(mh.outer, mh.inner, label, killSwitch);
  return { entry: hops.entry, exit: hops.exit, splitApplied: split !== undefined };
}

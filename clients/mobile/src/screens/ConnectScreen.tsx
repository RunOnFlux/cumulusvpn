/**
 * Connect — the one screen the whole product is about (mockup shot #1).
 *
 * Orb + tier pill + a country selector row + the big connect/disconnect button,
 * plus live down/up/ping stats when connected. Everything is driven by `useVpn`.
 */
import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { gatewayQuality } from '@cumulusvpn/core';
import type { Locale, RouteStyle } from '@cumulusvpn/core';
import type { Country } from '../lib/gateways';
import { countryName } from '../i18n/countries';
import { formatNumber, isolateLtr } from '../i18n/format';
import { useI18n } from '../i18n/I18nProvider';
import { arrowFor, chevronFor } from '../i18n/rtl';
import type { I18n } from '../i18n/I18nProvider';
import type { MessageKey } from '../i18n';
import { qualityKey } from '../i18n/quality';
import type { VpnActions, VpnModel } from '../state/useVpn';
import { Orb } from '../components/Orb';
import { TierPill } from '../components/TierPill';
import { ErrorMessage } from '../components/ErrorMessage';
import { Toggle } from '../components/Toggle';
import { color, font, radius, space } from '../theme/tokens';

interface Props {
  readonly vpn: VpnModel & VpnActions;
  readonly onOpenCountries: () => void;
  /**
   * Open the in-app upgrade flow. Absent when the `inAppUpgrade` flag is off
   * (always on iOS): the tier pill is then a plain status chip and no upsell
   * line renders — the app must show no purchase surface at all (3.1.1).
   */
  readonly onOpenUpgrade?: (() => void) | undefined;
  /** Open the picker to choose the multi-hop entry country. */
  readonly onOpenEntry: () => void;
  /** Open the picker to choose the multi-hop exit country. */
  readonly onOpenExit: () => void;
  /** Open the settings screen. */
  readonly onOpenSettings: () => void;
}

/** The multi-hop route styles offered in the UI (excludes single-hop). */
const MULTIHOP_STYLES: readonly {
  readonly style: Extract<RouteStyle, `multihop-${string}`>;
  readonly titleKey: MessageKey;
  readonly subKey: MessageKey;
}[] = [
  {
    style: 'multihop-same-country',
    titleKey: 'connect_mh_balanced_title',
    subKey: 'connect_mh_balanced_sub',
  },
  {
    style: 'multihop-cross-jurisdiction',
    titleKey: 'connect_mh_max_title',
    subKey: 'connect_mh_max_sub',
  },
];

export function ConnectScreen({
  vpn,
  onOpenCountries,
  onOpenUpgrade,
  onOpenEntry,
  onOpenExit,
  onOpenSettings,
}: Props): React.JSX.Element {
  const i18n = useI18n();
  const { t, locale, isRtl } = i18n;
  const connected = vpn.state === 'connected';
  // No explicit single-hop location chosen → Automatic (route to the nearest).
  const auto = vpn.selected === null;
  const target: Country | null = vpn.selected ?? vpn.locations[0] ?? null;
  const busy = vpn.state === 'connecting' || vpn.state === 'disconnecting';

  // Tick every second while connected so the session timer stays live.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!connected) {
      return undefined;
    }
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [connected]);
  const elapsed = vpn.connectedSince ? formatDuration(now - vpn.connectedSince, i18n) : null;
  const protectedLine = elapsed ? t('connect_protected_for', { elapsed }) : t('connect_protected');

  return (
    <ScrollView
      style={styles.rootScroll}
      contentContainerStyle={styles.root}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <View style={styles.top}>
        <Text style={styles.brand} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
          CumulusVPN
        </Text>
        <View style={styles.topRight}>
          {onOpenUpgrade ? (
            <Pressable
              onPress={onOpenUpgrade}
              accessibilityRole="button"
              accessibilityLabel={
                vpn.tier === 'premium' ? t('connect_tier_view_plan') : t('connect_tier_upgrade')
              }
              hitSlop={8}
              style={styles.pillPress}
            >
              <TierPill tier={vpn.tier} />
            </Pressable>
          ) : (
            <TierPill tier={vpn.tier} />
          )}
          <Pressable onPress={onOpenSettings} accessibilityRole="button" hitSlop={10}>
            <Text style={styles.gear}>⚙</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.orbWrap}>
        <Orb
          state={vpn.state}
          onPress={() => (connected ? void vpn.disconnect() : void vpn.connect())}
        />

        {connected && vpn.activeExit && vpn.activeEntry ? (
          /* Multi-hop: show the real entry → exit route + both gateway IPs. */
          <View style={styles.loc}>
            <Text style={styles.route}>
              {vpn.activeEntry.flag} {countryName(vpn.activeEntry.code, locale)}
              <Text style={styles.routeArrow}>{`  ${arrowFor(isRtl)}  `}</Text>
              {vpn.activeExit.flag} {countryName(vpn.activeExit.code, locale)}
            </Text>
            <Text style={[styles.ip, styles.ltr]}>
              {t('connect_route_entry', { city: vpn.activeEntry.city, ip: vpn.activeEntry.ip })}
            </Text>
            <Text style={[styles.ip, styles.ltr]}>
              {t('connect_route_exit', { city: vpn.activeExit.city, ip: vpn.activeExit.ip })}
            </Text>
            <Text style={styles.ip}>{protectedLine}</Text>
            {/* docs/17 §8: with split rules active, the user must never be
                unsure whether they are fully protected — say so persistently. */}
            {vpn.splitActive && <Text style={styles.splitOn}>{t('connect_split_on')}</Text>}
          </View>
        ) : connected && vpn.activeEntry ? (
          /* Single-hop: the entry gateway is also the egress. */
          <View style={styles.loc}>
            <Text style={styles.flag}>{vpn.activeEntry.flag}</Text>
            <Text style={styles.country}>{countryName(vpn.activeEntry.code, locale)}</Text>
            <Text style={styles.ip}>
              {vpn.activeEntry.city} · {vpn.activeEntry.ip}
            </Text>
            <Text style={styles.ip}>{protectedLine}</Text>
            {/* docs/17 §8: with split rules active, the user must never be
                unsure whether they are fully protected — say so persistently. */}
            {vpn.splitActive && <Text style={styles.splitOn}>{t('connect_split_on')}</Text>}
          </View>
        ) : (
          <View style={styles.loc}>
            <Text style={styles.notConnected}>
              {vpn.booting || (vpn.discovering && vpn.countries.length === 0)
                ? t('connect_finding_servers')
                : t('connect_not_connected')}
            </Text>
          </View>
        )}

        {connected ? (
          <>
            <View style={styles.statRow}>
              <Stat k={t('connect_stat_download')} v={formatSpeed(vpn.speed.down, locale)} />
              <Stat k={t('connect_stat_upload')} v={formatSpeed(vpn.speed.up, locale)} />
              <Stat
                k={t('connect_stat_ping')}
                v={
                  vpn.pingMs === null
                    ? '—'
                    : t('common_ping_ms', { n: formatNumber(vpn.pingMs, locale) })
                }
              />
            </View>
            {vpn.status ? (
              <Text style={styles.dataLine}>
                {t('connect_data_used', {
                  down: isolateLtr(formatBytes(vpn.status.rxBytes, locale), locale),
                  up: isolateLtr(formatBytes(vpn.status.txBytes, locale), locale),
                })}
              </Text>
            ) : null}
          </>
        ) : null}

        {/* Serving the cached fleet while a background refresh fetches fresh. */}
        {vpn.discovering && vpn.countries.length > 0 ? (
          <View style={styles.updating}>
            <ActivityIndicator size="small" color={color.inkFaint} />
            <Text style={styles.updatingText}>{t('connect_updating_servers')}</Text>
          </View>
        ) : null}
      </View>

      {/* Fast / Multi-hop toggle — multi-hop is OFF by default (docs/11 §UX). */}
      <ModeToggle
        multihop={vpn.multihop}
        disabled={busy}
        onFast={() => void vpn.setRouteStyle('single')}
        onMultihop={() =>
          void vpn.setRouteStyle(
            vpn.routeStyle === 'single' ? 'multihop-same-country' : vpn.routeStyle,
          )
        }
      />

      {vpn.multihop ? (
        <MultihopControls
          vpn={vpn}
          disabled={busy}
          onOpenEntry={onOpenEntry}
          onOpenExit={onOpenExit}
        />
      ) : (
        /* Single-hop country selector row (mockup .loc-btn). `auto` = no explicit
           country chosen → we route to the nearest (`target`). */
        <Pressable style={styles.locBtn} onPress={onOpenCountries} accessibilityRole="button">
          <Text style={styles.locBtnFlag}>{auto ? '⚡' : (target?.flag ?? '🌐')}</Text>
          <View style={styles.locBtnMeta}>
            <Text style={styles.locBtnTitle}>
              {auto
                ? t('connect_location_auto')
                : target
                  ? countryName(target.code, locale)
                  : t('connect_location_choose')}
            </Text>
            {/* Ping / load / quality of the BEST node behind this row (see
                `bestOf` in lib/gateways) — a multi-city country reports the
                best it can actually give you, so the main screen is enough to
                choose from without opening the picker. */}
            <Text style={styles.locBtnSub}>
              {target ? locationSummary(target, auto, i18n) : t('connect_location_tap_to_pick')}
            </Text>
          </View>
          <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
        </Pressable>
      )}

      {/* Stealth mode lives in Settings — it is a set-once preference, not a
          per-connection choice, and the connect screen stays the short path to
          "pick a place, press the button". Node diversity moved there too. */}

      {/* Kill switch — block all traffic if the tunnel drops (docs/05). */}
      <KillSwitchRow
        enabled={vpn.killSwitch}
        disabled={connected || busy}
        onToggle={(v) => {
          void vpn.setKillSwitch(v);
          // Android can't force lockdown from code — send the user to the OS
          // toggle the moment they turn it on so the intent is obvious.
          if (v && Platform.OS === 'android') {
            void vpn.openVpnSettings();
          }
        }}
        onOpenSettings={() => void vpn.openVpnSettings()}
      />

      {/* Free-tier upsell line — only when the in-app purchase flow exists. */}
      {vpn.tier === 'free' && onOpenUpgrade ? <UpgradeLine onPress={onOpenUpgrade} /> : null}

      <Pressable
        style={[
          styles.bigBtn,
          connected ? styles.bigDisc : styles.bigConnect,
          busy && styles.bigBtnBusy,
        ]}
        onPress={busy ? undefined : () => (connected ? void vpn.disconnect() : void vpn.connect())}
        disabled={busy}
        accessibilityRole="button"
        accessibilityState={{ disabled: busy }}
      >
        <Text
          style={[styles.bigBtnLabel, connected ? styles.bigDiscLabel : styles.bigConnectLabel]}
        >
          {busy
            ? vpn.state === 'disconnecting'
              ? t('connect_btn_disconnecting')
              : t('connect_btn_connecting')
            : connected
              ? t('connect_btn_disconnect')
              : vpn.blocked
                ? t('connect_btn_reconnect')
                : t('connect_btn_connect')}
        </Text>
      </Pressable>

      {vpn.blocked ? (
        <BlockedNotice onDisconnect={() => void vpn.disconnect()} />
      ) : vpn.error ? (
        <ErrorMessage error={vpn.error} style={styles.error} />
      ) : null}
    </ScrollView>
  );
}

/** Segmented Fast | Multi-hop control. Fast is the default (multi-hop off). */
function ModeToggle({
  multihop,
  disabled,
  onFast,
  onMultihop,
}: {
  readonly multihop: boolean;
  readonly disabled: boolean;
  readonly onFast: () => void;
  readonly onMultihop: () => void;
}): React.JSX.Element {
  const { t } = useI18n();
  return (
    <View style={[styles.segment, disabled && styles.segmentDisabled]}>
      <Pressable
        style={[styles.segBtn, !multihop && styles.segBtnFast]}
        onPress={disabled ? undefined : onFast}
        accessibilityRole="button"
        accessibilityState={{ selected: !multihop, disabled }}
      >
        <Text style={[styles.segLabel, !multihop && styles.segLabelFast]}>
          {t('connect_mode_fast')}
        </Text>
      </Pressable>
      <Pressable
        style={[styles.segBtn, multihop && styles.segBtnMulti]}
        onPress={disabled ? undefined : onMultihop}
        accessibilityRole="button"
        accessibilityState={{ selected: multihop, disabled }}
      >
        <Text style={[styles.segLabel, multihop && styles.segLabelMulti]}>
          {t('connect_mode_multihop')}
        </Text>
      </Pressable>
    </View>
  );
}

/**
 * Multi-hop panel: route-style chooser, entry/exit pickers, and the honest
 * speed/privacy tradeoff line.
 */
function MultihopControls({
  vpn,
  disabled,
  onOpenEntry,
  onOpenExit,
}: {
  readonly vpn: VpnModel & VpnActions;
  readonly disabled: boolean;
  readonly onOpenEntry: () => void;
  readonly onOpenExit: () => void;
}): React.JSX.Element {
  const { t, isRtl } = useI18n();
  return (
    <View style={styles.mhWrap}>
      {/* Route-style chooser */}
      {MULTIHOP_STYLES.map((opt) => {
        const active = vpn.routeStyle === opt.style;
        return (
          <Pressable
            key={opt.style}
            style={[styles.styleRow, active && styles.styleRowActive]}
            onPress={disabled ? undefined : () => void vpn.setRouteStyle(opt.style)}
            accessibilityRole="radio"
            accessibilityState={{ selected: active, disabled }}
          >
            <View style={[styles.radio, active && styles.radioActive]}>
              {active ? <View style={styles.radioDot} /> : null}
            </View>
            <View style={styles.styleMeta}>
              <Text style={styles.styleTitle}>{t(opt.titleKey)}</Text>
              <Text style={styles.styleSub}>{t(opt.subKey)}</Text>
            </View>
          </Pressable>
        );
      })}

      {/* Entry → Exit pickers (reuse CountryPickerScreen via the parent). */}
      <View style={styles.hopRow}>
        <HopButton
          roleKey="connect_hop_entry"
          country={vpn.entry}
          onPress={disabled ? undefined : onOpenEntry}
        />
        <Text style={styles.hopArrow}>{arrowFor(isRtl)}</Text>
        <HopButton
          roleKey="connect_hop_exit"
          country={vpn.exit}
          onPress={disabled ? undefined : onOpenExit}
        />
      </View>

      {/* Node diversity is in Settings → Connection (it applies to this panel,
          but it is a preference, not a per-route pick). */}

      {/* Honest tradeoff (docs/11 §Performance). */}
      <Text style={styles.tradeoff}>{t('connect_mh_tradeoff')}</Text>
    </View>
  );
}

/** One end of the route (entry or exit) as a compact picker button. */
function HopButton({
  roleKey,
  country,
  onPress,
}: {
  readonly roleKey: MessageKey;
  readonly country: Country | null;
  readonly onPress?: (() => void) | undefined;
}): React.JSX.Element {
  const { t, locale } = useI18n();
  return (
    <Pressable style={styles.hopBtn} onPress={onPress} accessibilityRole="button">
      <Text style={styles.hopRole}>{t(roleKey)}</Text>
      <View style={styles.hopMain}>
        <Text style={styles.hopFlag}>{country?.flag ?? '🎯'}</Text>
        <Text style={styles.hopName} numberOfLines={1}>
          {country ? countryName(country.code, locale) : t('connect_hop_auto')}
        </Text>
      </View>
      {/* Name the city when this hop is pinned to one (a location id carries
          `cc:city`). Without it a city pick is invisible: the card would read
          "Germany" whether you chose the whole country or Nuremberg. */}
      {country && country.id.includes(':') && country.city ? (
        <Text style={styles.hopCity} numberOfLines={1}>
          {country.city}
        </Text>
      ) : null}
    </Pressable>
  );
}

/**
 * Kill-switch row: a glass card with a shield, a plain-language explanation, and
 * a toggle. The app enforces it on both platforms while it runs: a dropped or
 * changing route is held, never released (useVpn). iOS also keeps it when the
 * app is closed (on-demand + includeAllNetworks); on Android only the OS
 * "Block connections without VPN" setting can, so the row links there.
 */
function KillSwitchRow({
  enabled,
  disabled,
  onToggle,
  onOpenSettings,
}: {
  readonly enabled: boolean;
  readonly disabled: boolean;
  readonly onToggle: (value: boolean) => void;
  readonly onOpenSettings: () => void;
}): React.JSX.Element {
  const { t } = useI18n();
  const isAndroid = Platform.OS === 'android';
  const sub = enabled
    ? isAndroid
      ? t('connect_ks_sub_on_android')
      : t('connect_ks_sub_on')
    : t('connect_ks_sub_off');
  return (
    <View style={[styles.ksRow, disabled && styles.ksRowDisabled]}>
      <Text style={styles.ksIcon}>🛡️</Text>
      <View style={styles.ksMeta}>
        <Text style={styles.ksTitle}>{t('connect_ks_title')}</Text>
        <Text style={styles.ksSub}>{sub}</Text>
        {enabled && isAndroid ? (
          <Pressable onPress={onOpenSettings} accessibilityRole="link" hitSlop={6}>
            <Text style={styles.ksLink}>{t('connect_ks_open_settings')}</Text>
          </Pressable>
        ) : null}
      </View>
      <Toggle value={enabled} disabled={disabled} onValueChange={onToggle} />
    </View>
  );
}

/**
 * The kill switch is holding the VPN: every packet is blocked while the app
 * retries a route. Says so plainly, with the one way out that lifts the block.
 */
function BlockedNotice({ onDisconnect }: { readonly onDisconnect: () => void }): React.JSX.Element {
  const { t } = useI18n();
  return (
    <View style={styles.blocked} accessibilityRole="alert">
      <Text style={styles.blockedTitle}>{t('connect_blocked_title')}</Text>
      <Text style={styles.blockedSub}>{t('connect_blocked_sub')}</Text>
      <Pressable onPress={onDisconnect} accessibilityRole="button" hitSlop={6}>
        <Text style={styles.blockedLink}>{t('connect_blocked_disconnect')}</Text>
      </Pressable>
    </View>
  );
}

function UpgradeLine({ onPress }: { readonly onPress: () => void }): React.JSX.Element {
  const { rich } = useI18n();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={styles.upsell}>
      <Text style={styles.upsellText}>
        {rich('connect_upsell', {
          accent: (label) => (
            <Text style={styles.upsellAccent} key="accent">
              {label}
            </Text>
          ),
        })}
      </Text>
    </Pressable>
  );
}

function Stat({ k, v }: { readonly k: string; readonly v: string }): React.JSX.Element {
  return (
    <View style={styles.stat}>
      <Text style={styles.statK}>{k}</Text>
      <Text style={styles.statV}>{v}</Text>
    </View>
  );
}

function formatBytes(n: number, locale: Locale): string {
  if (n < 1024) {
    // Round: speeds are fractional bytes/sec, so `${n}` would print a long tail
    // of decimals (e.g. "523.7481 B/s").
    return `${formatNumber(Math.round(n), locale)} B`;
  }
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i += 1;
  }
  return `${formatNumber(v, locale, 1)} ${units[i]}`;
}

/** A transfer speed, e.g. "1.2 MB/s" (isolated left to right in ar and fa). */
function formatSpeed(bytesPerSecond: number, locale: Locale): string {
  return isolateLtr(`${formatBytes(bytesPerSecond, locale)}/s`, locale);
}

/** Compact elapsed duration: "45s", "12m 03s", "2h 09m" (digits in the locale's own script). */
function formatDuration(ms: number, { t, locale }: Pick<I18n, 't' | 'locale'>): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const zero = formatNumber(0, locale);
  const two = (n: number): string => (n < 10 ? zero : '') + formatNumber(n, locale);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  if (h > 0) {
    return t('connect_duration_hours', { h: formatNumber(h, locale), m: two(m) });
  }
  if (m > 0) {
    return t('connect_duration_minutes', { m: formatNumber(m, locale), s: two(sec) });
  }
  return t('connect_duration_seconds', { s: formatNumber(sec, locale) });
}

/**
 * One line describing a location row: ping, how busy it is, and the quality
 * verdict — all from the best node behind the row. Automatic prefixes the
 * country it resolved to; an explicit pick leads with the city.
 */
function locationSummary(
  target: Country,
  auto: boolean,
  { t, locale }: Pick<I18n, 't' | 'locale'>,
): string {
  const q = gatewayQuality(target.latencyMs, target.best.load);
  // Same rule as the picker: no measurement, no verdict (see CountryPickerScreen).
  const measured = target.latencyMs !== null;
  const name = countryName(target.code, locale);
  const head = auto ? t('connect_location_nearest', { country: name }) : target.city || name;
  return t('connect_location_summary', {
    head,
    ping: measured ? formatNumber(target.latencyMs, locale) : '—',
    load: formatNumber(q.loadPct, locale),
    verdict: t(measured ? qualityKey(q.tone) : 'quality_untested'),
    nodes: t('common_node_count', { n: target.nodeCount }),
  });
}

const styles = StyleSheet.create({
  // ScrollView so short screens scroll instead of the orb overlapping the
  // Fast/Multi-hop toggle. `root` is the content container: flexGrow lets it
  // fill (and vertically centre the orb) on tall screens, and grow past the
  // viewport — scrolling — on short ones.
  rootScroll: { flex: 1 },
  root: {
    flexGrow: 1,
    paddingHorizontal: space.xl,
    paddingBottom: space.xxl,
    paddingTop: space.sm,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    marginTop: space.sm,
  },
  brand: { color: color.ink, fontWeight: '700', fontSize: 15, letterSpacing: -0.2, flexShrink: 1 },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: space.md, flexShrink: 1 },
  pillPress: { flexShrink: 1 },
  gear: { color: color.inkMuted, fontSize: 20 },
  // minHeight floors the orb area (orb 168 + gap + label) so a short screen
  // can't squeeze it into the toggle below; flex:1 still centres it when there
  // is spare room. paddingVertical keeps breathing space at the floor height.
  orbWrap: {
    flex: 1,
    minHeight: 240,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xl,
    paddingVertical: space.md,
  },
  loc: { alignItems: 'center', paddingHorizontal: space.md },
  updating: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  updatingText: { color: color.inkFaint, fontSize: 11.5 },
  route: {
    fontSize: 18,
    fontWeight: '700',
    color: color.ink,
    textAlign: 'center',
    marginBottom: 4,
  },
  routeArrow: { color: color.cyan, fontWeight: '600' },
  flag: { fontSize: 30, lineHeight: 34 },
  country: { fontSize: 21, fontWeight: '700', color: color.ink, marginTop: space.xs },
  // Gateway IPs read left to right even in a right-to-left sentence.
  ltr: { writingDirection: 'ltr' },
  ip: { fontFamily: font.mono, fontSize: 11.5, color: color.inkDim, marginTop: 3 },
  splitOn: { fontFamily: font.mono, fontSize: 11.5, color: color.amber, marginTop: 3 },
  notConnected: { fontSize: 16, color: color.inkMuted },
  statRow: { flexDirection: 'row', gap: 10, alignSelf: 'stretch', marginTop: space.xs },
  dataLine: {
    fontFamily: font.mono,
    fontSize: 11.5,
    color: color.inkFaint,
    textAlign: 'center',
    marginTop: space.sm,
  },
  stat: {
    flex: 1,
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: 10,
  },
  statK: {
    fontSize: 10,
    color: color.inkFaint,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  statV: { fontFamily: font.mono, fontSize: 15, fontWeight: '600', color: color.ink, marginTop: 3 },
  // Fast / Multi-hop segmented toggle.
  segment: {
    flexDirection: 'row',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: 3,
    marginBottom: space.md,
  },
  segmentDisabled: { opacity: 0.5 },
  segBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: radius.sm - 3 },
  segBtnFast: { backgroundColor: color.cyan },
  segBtnMulti: { backgroundColor: color.amber },
  segLabel: { fontSize: 13, fontWeight: '600', color: color.inkMuted },
  segLabelFast: { color: '#05201E' },
  segLabelMulti: { color: color.premiumInk },

  // Multi-hop panel.
  mhWrap: { marginBottom: space.md, gap: space.sm },
  styleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: space.md,
    gap: space.md,
  },
  styleRowActive: { borderColor: 'rgba(245,178,61,0.55)' },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: color.hairlineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: color.amber },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.amber },
  styleMeta: { flex: 1 },
  styleTitle: { color: color.ink, fontSize: 14, fontWeight: '600' },
  styleSub: { color: color.inkDim, fontSize: 11.5, marginTop: 2 },
  hopRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.xs },
  hopArrow: { color: color.amber, fontSize: 18, fontWeight: '700' },
  hopBtn: {
    flex: 1,
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: 10,
  },
  hopRole: {
    fontSize: 9.5,
    color: color.inkFaint,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  hopMain: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  hopFlag: { fontSize: 18 },
  hopCity: { color: color.inkDim, fontSize: 11.5, marginTop: 2 },
  hopName: { flex: 1, color: color.ink, fontSize: 14, fontWeight: '600' },
  tradeoff: { color: color.inkMuted, fontSize: 12, lineHeight: 17, marginTop: space.xs },
  locBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.md,
    marginBottom: space.md,
  },
  locBtnFlag: { fontSize: 24 },
  locBtnMeta: { flex: 1 },
  locBtnTitle: { color: color.ink, fontWeight: '600', fontSize: 15 },
  locBtnSub: { color: color.inkDim, fontSize: 12, marginTop: 2 },
  chev: { color: color.inkDim, fontSize: 22 },
  // Kill-switch row.
  ksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.md,
    marginBottom: space.md,
  },
  ksRowDisabled: { opacity: 0.5 },
  ksIcon: { fontSize: 20 },
  ksMeta: { flex: 1 },
  ksTitle: { color: color.ink, fontWeight: '600', fontSize: 15 },
  ksSub: { color: color.inkDim, fontSize: 12, marginTop: 2 },
  ksLink: { color: color.cyan, fontSize: 12, fontWeight: '600', marginTop: 5 },
  upsell: { alignItems: 'center', marginBottom: space.md },
  upsellText: { color: color.inkMuted, fontSize: 13 },
  upsellAccent: { color: color.amber, fontWeight: '600' },
  bigBtn: { borderRadius: radius.md, paddingVertical: 16, alignItems: 'center' },
  // Clearly-disabled look while connecting/disconnecting (was too subtle before).
  bigBtnBusy: { opacity: 0.45 },
  bigConnect: { backgroundColor: color.cyan },
  bigDisc: { backgroundColor: color.glass, borderColor: color.hairlineStrong, borderWidth: 1 },
  bigBtnLabel: { fontSize: 16, fontWeight: '700' },
  bigConnectLabel: { color: '#05201E' },
  bigDiscLabel: { color: color.ink },
  error: { color: color.red, fontSize: 12, textAlign: 'center', marginTop: space.md },
  blocked: {
    backgroundColor: color.glass,
    borderColor: color.red,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.md,
    marginTop: space.md,
    gap: 6,
  },
  blockedTitle: { color: color.red, fontSize: 14, fontWeight: '700' },
  blockedSub: { color: color.ink, fontSize: 12, lineHeight: 17 },
  blockedLink: { color: color.ink, fontSize: 13, fontWeight: '600' },
});

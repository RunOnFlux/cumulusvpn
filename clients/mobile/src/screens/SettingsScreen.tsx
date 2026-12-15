/**
 * Settings — connection preferences + about. Kept intentionally small: the
 * product is "one screen, one job", so this is prefs, not a control panel.
 */
import { useEffect, useRef, useState } from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type ScrollViewInstance,
} from 'react-native';
import { Text } from '../components/Text';
import type { VpnActions, VpnModel } from '../state/useVpn';
import { CVPN_DIRECTORY_PUBKEY } from '../lib/directory';
import { DnsSection } from '../components/DnsSection';
import { IdentitySection } from '../components/IdentitySection';
import { LanguageSection } from '../components/LanguageSection';
import { PoweredByFlux } from '../components/PoweredByFlux';
import { SplitTunnelingSection } from '../components/SplitTunnelingSection';
import { TierPill } from '../components/TierPill';
import { Toggle } from '../components/Toggle';
import { formatExpiry } from './UpgradeScreen';
import { useI18n } from '../i18n/I18nProvider';
import { chevronFor, endAlign } from '../i18n/rtl';
import { color, font, radius, space } from '../theme/tokens';

/** App version — Babel inlines this from package.json at build time (see
 *  babel.config.js), so the About row never drifts from the shipped release
 *  (bump package.json on release) without bundling the dependency manifest. */
const APP_VERSION = __APP_VERSION__;
const SITE_URL = 'https://cumulusvpn.com';
// Both stores require the privacy policy to be reachable from INSIDE the app,
// not only from the store listing. Support is Apple's required support URL.
const PRIVACY_URL = 'https://cumulusvpn.com/privacy';
const TERMS_URL = 'https://cumulusvpn.com/terms';
const SUPPORT_URL = 'https://cumulusvpn.com/support';

interface Props {
  readonly vpn: VpnModel & VpnActions;
  readonly onClose: () => void;
  /**
   * Open the in-app upgrade flow. Absent when the `inAppUpgrade` flag is off
   * (always on iOS): the plan row is then a plain, non-interactive status —
   * no "tap to upgrade", no navigation (3.1.1: no purchase surface).
   */
  readonly onOpenUpgrade?: (() => void) | undefined;
  /** Re-open the 5.4 data disclosure (also shown as a first-run gate). */
  readonly onOpenPrivacy: () => void;
  /** Whether this build may show purchase/upsell surfaces (`flags.inAppUpgrade`). */
  readonly canUpgrade: boolean;
  /**
   * Open scrolled to "Your identity" with the recovery key shown (from the
   * one-time "save your recovery key" prompt).
   */
  readonly focusIdentity?: boolean;
}

export function SettingsScreen({
  vpn,
  onClose,
  onOpenUpgrade,
  onOpenPrivacy,
  canUpgrade,
  focusIdentity = false,
}: Props): React.JSX.Element {
  const premium = vpn.tier === 'premium';
  const scrollRef = useRef<ScrollViewInstance>(null);
  const focused = useRef(false);
  const onIdentityLayout = (e: LayoutChangeEvent): void => {
    if (focusIdentity && !focused.current) {
      focused.current = true;
      scrollRef.current?.scrollTo({ y: e.nativeEvent.layout.y, animated: false });
    }
  };
  const { locale, t, isRtl } = useI18n();
  const expiry = formatExpiry(vpn.paidUntil, locale);
  /** Premium status line: expiry when known, else the generic full-speed fact. */
  const planStatus = (e: typeof expiry): string =>
    e
      ? t('settings_plan_active_until', { date: e.date, n: e.daysLeft })
      : t('settings_plan_full_speed');
  // Transport and routing choices are read when a tunnel is BUILT. Stealth
  // re-routes a live session in place, so it is only paused mid-transition;
  // node diversity applies from the next connect, so it stays locked while a
  // session exists rather than imply an effect it won't have yet.
  const busy = vpn.state === 'connecting' || vpn.state === 'disconnecting';
  const locked = vpn.state === 'connected' || busy;
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.6}>
          {t('settings_title')}
        </Text>
        <Pressable onPress={onClose} accessibilityRole="button" hitSlop={12}>
          <Text style={styles.done}>{t('settings_done')}</Text>
        </Pressable>
      </View>

      {/* Text fields below (split-tunnel rules, recovery key): iOS insets the
          scroll view and scrolls the field above the keyboard; Android gets the
          same from the KeyboardAvoidingView in App.tsx shrinking this view. */}
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.section}>{t('settings_section_plan')}</Text>
        {onOpenUpgrade ? (
          <Pressable
            style={styles.planRow}
            onPress={onOpenUpgrade}
            accessibilityRole="button"
            accessibilityLabel={
              premium ? t('settings_plan_manage_label') : t('settings_plan_upgrade_label')
            }
          >
            <View style={styles.rowMeta}>
              <View style={styles.planTop}>
                <TierPill tier={vpn.tier} />
              </View>
              <Text style={styles.rowSub}>
                {premium ? planStatus(expiry) : t('settings_plan_limited_upgrade')}
              </Text>
            </View>
            <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
          </Pressable>
        ) : (
          /* No purchase flow in this build: the plan is a plain status fact. */
          <View style={styles.planRow}>
            <View style={styles.rowMeta}>
              <View style={styles.planTop}>
                <TierPill tier={vpn.tier} />
              </View>
              <Text style={styles.rowSub}>
                {premium ? planStatus(expiry) : t('settings_plan_limited')}
              </Text>
            </View>
          </View>
        )}

        <Text style={styles.section}>{t('settings_section_connection')}</Text>
        <ToggleRow
          title={t('settings_autoconnect_title')}
          sub={t('settings_autoconnect_sub')}
          value={vpn.autoConnect}
          onValueChange={(v) => void vpn.setAutoConnect(v)}
        />
        <ToggleRow
          title={t('settings_killswitch_title')}
          sub={t('settings_killswitch_sub')}
          value={vpn.killSwitch}
          onValueChange={(v) => void vpn.setKillSwitch(v)}
        />
        {/* Stealth mode — disguise the tunnel to get through DPI/VPN blocking
            (docs/15-transports.md). Prefers wg-tls, then awg, and never falls
            back to plain WireGuard: a gateway offering no DPI-resistant
            transport is a clear error, not a silent downgrade. Desktop keeps
            the same control in its own Settings panel. */}
        <ToggleRow
          title={t('settings_stealth_title')}
          sub={t('settings_stealth_sub')}
          value={vpn.transportMode === 'stealth'}
          disabled={busy}
          onValueChange={(v) => void vpn.setTransportMode(v ? 'stealth' : 'auto')}
        />
        {/* Node diversity — force the two multi-hop legs onto different subnets
            so they can't be the same rack (docs/11). Off by default; a small
            fleet can make it impossible, and connecting then fails with a note
            pointing back here. Only bites in multi-hop, hence the sub-text. */}
        <ToggleRow
          title={t('settings_diversity_title')}
          sub={t(locked ? 'settings_diversity_sub_locked' : 'settings_diversity_sub')}
          value={vpn.nodeDiversity}
          disabled={locked}
          onValueChange={(v) => void vpn.setNodeDiversity(v)}
        />
        {/* Android only: the ongoing VPN notification always exists (a
            foreground service must post one) — this controls whether it names
            the connected route or stays a generic "tunnel active" line. iOS
            has no equivalent surface (the status-bar VPN badge is system-owned),
            so the row would be a dead switch there. */}
        {Platform.OS === 'android' && (
          <ToggleRow
            title={t('settings_notif_title')}
            sub={t('settings_notif_sub')}
            value={vpn.notifDetails}
            onValueChange={(v) => void vpn.setNotifDetails(v)}
          />
        )}

        {/* DNS (docs/03 "DNS") — which resolver lookups go to, on every tier.
            Read when a tunnel is built, so a change while connected reconnects
            to apply it right away (a brief drop, as when switching location). */}
        <Text style={styles.section}>{t('settings_section_dns')}</Text>
        <DnsSection locked={locked} onChange={() => void vpn.reconnect()} />

        {/* Split tunneling (docs/17) — premium, applied when a tunnel is built,
            like the transport/routing toggles above. Hidden entirely for a
            non-premium user who has no way to buy (iOS store builds): showing a
            locked paid feature with no purchase path is the 3.1.1 upsell
            surface that got a previous build rejected. */}
        {(premium || canUpgrade) && (
          <>
            <Text style={styles.section}>{t('settings_section_split')}</Text>
            <SplitTunnelingSection
              tier={vpn.tier}
              killSwitch={vpn.killSwitch}
              locked={locked}
              canUpgrade={canUpgrade}
            />
          </>
        )}

        {/* The device identity — premium is paid to it — and how it survives
            deleting the app or moving phones (state/identity.ts). */}
        <View onLayout={onIdentityLayout}>
          <Text style={styles.section}>{t('settings_section_identity')}</Text>
          <IdentitySection vpn={vpn} revealKey={focusIdentity} />
        </View>

        <LanguageSection />

        <Text style={styles.section}>{t('settings_section_privacy')}</Text>
        <Pressable
          style={styles.linkRow}
          onPress={onOpenPrivacy}
          accessibilityRole="button"
          accessibilityLabel={t('settings_privacy_data_label')}
        >
          <Text style={styles.linkText}>{t('settings_privacy_data')}</Text>
          <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
        </Pressable>
        <Pressable
          style={styles.linkRow}
          onPress={() => void Linking.openURL(PRIVACY_URL)}
          accessibilityRole="link"
        >
          <Text style={styles.linkText}>{t('settings_privacy_policy')}</Text>
          <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
        </Pressable>
        <Pressable
          style={styles.linkRow}
          onPress={() => void Linking.openURL(TERMS_URL)}
          accessibilityRole="link"
        >
          <Text style={styles.linkText}>{t('settings_terms')}</Text>
          <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
        </Pressable>
        <Pressable
          style={styles.linkRow}
          onPress={() => void Linking.openURL(SUPPORT_URL)}
          accessibilityRole="link"
        >
          <Text style={styles.linkText}>{t('settings_support')}</Text>
          <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
        </Pressable>

        <Text style={styles.section}>{t('settings_section_about')}</Text>
        <InfoRow label={t('settings_version')} value={`CumulusVPN ${APP_VERSION}`} />
        {vpn.payment ? (
          // Neutral device identifier (the payment code) — the handle a user
          // takes to the website to redeem a voucher or get support. Shown on
          // ALL builds; deliberately no purchase or redeem framing here
          // (store guidelines prohibit in-app custom code redemption on iOS).
          <DeviceCodeRow code={vpn.payment.code} />
        ) : null}
        <InfoRow
          label={t('settings_directory_key')}
          value={`${CVPN_DIRECTORY_PUBKEY.slice(0, 16)}…`}
          mono
        />
        <Pressable
          style={styles.linkRow}
          onPress={() => void Linking.openURL(SITE_URL)}
          accessibilityRole="link"
        >
          <Text style={styles.linkText}>cumulusvpn.com</Text>
          <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
        </Pressable>

        <Text style={styles.footer}>{t('settings_footer')}</Text>

        <View style={styles.poweredBy}>
          <PoweredByFlux />
        </View>
      </ScrollView>
    </View>
  );
}

function ToggleRow({
  title,
  sub,
  value,
  disabled = false,
  onValueChange,
}: {
  readonly title: string;
  readonly sub: string;
  readonly value: boolean;
  /** Dim and ignore taps — for settings that only take effect on the next
   *  connect, so flipping one mid-session can't imply it applied live. */
  readonly disabled?: boolean;
  readonly onValueChange: (value: boolean) => void;
}): React.JSX.Element {
  return (
    <View style={[styles.row, disabled && styles.rowDisabled]}>
      <View style={styles.rowMeta}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowSub}>{sub}</Text>
      </View>
      <Toggle value={value} disabled={disabled} onValueChange={onValueChange} />
    </View>
  );
}

/**
 * The Device code with a Copy button — what a user pastes on the website to pay
 * for, or get support for, this device. Long-press still opens the share sheet.
 */
function DeviceCodeRow({ code }: { readonly code: string }): React.JSX.Element {
  const { t, isRtl } = useI18n();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <Pressable
      style={styles.row}
      onLongPress={() => void Share.share({ message: code })}
      accessibilityRole="text"
      accessibilityLabel={t('settings_device_code')}
    >
      <Text style={styles.rowTitle}>{t('settings_device_code')}</Text>
      <Text
        style={[
          styles.infoValue,
          { textAlign: endAlign(isRtl) },
          styles.infoMono,
          styles.codeValue,
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {code}
      </Text>
      <Pressable
        onPress={() => {
          Clipboard.setString(code);
          setCopied(true);
        }}
        accessibilityRole="button"
        accessibilityLabel={t('settings_device_code_copy_label')}
        hitSlop={8}
      >
        <Text style={styles.copy}>{copied ? t('settings_copied') : t('settings_copy')}</Text>
      </Pressable>
    </Pressable>
  );
}

function InfoRow({
  label,
  value,
  mono,
}: {
  readonly label: string;
  readonly value: string;
  readonly mono?: boolean;
}): React.JSX.Element {
  const { isRtl } = useI18n();
  return (
    <View style={styles.row}>
      <Text style={[styles.rowTitle, styles.infoLabel]}>{label}</Text>
      <Text
        style={[styles.infoValue, { textAlign: endAlign(isRtl) }, mono && styles.infoMono]}
        numberOfLines={mono ? 1 : undefined}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: space.xl, paddingTop: space.sm },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    marginTop: space.sm,
    marginBottom: space.md,
  },
  title: { color: color.ink, fontWeight: '700', fontSize: 17, flexShrink: 1 },
  done: { color: color.cyan, fontWeight: '600', fontSize: 15 },
  body: { paddingBottom: space.xxl },
  section: {
    color: color.inkFaint,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginTop: space.lg,
    marginBottom: space.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    marginBottom: space.sm,
    gap: space.md,
  },
  // Matches the dimming ConnectScreen used for the same locked-while-connected
  // rows, so moving them here didn't change how "you can't change this now" reads.
  rowDisabled: { opacity: 0.6 },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    marginBottom: space.sm,
    gap: space.md,
  },
  planTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  rowMeta: { flex: 1 },
  rowTitle: { color: color.ink, fontSize: 15, fontWeight: '600' },
  rowSub: { color: color.inkDim, fontSize: 12, marginTop: 2 },
  infoLabel: { flexShrink: 1 },
  infoValue: { color: color.inkMuted, fontSize: 13, flexShrink: 1 },
  infoMono: { fontFamily: font.mono, fontSize: 11.5, writingDirection: 'ltr' },
  codeValue: { flex: 1 },
  copy: { color: color.cyan, fontSize: 13, fontWeight: '600' },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: 14,
    marginBottom: space.sm,
  },
  linkText: { color: color.cyan, fontSize: 15, fontWeight: '600' },
  chev: { color: color.inkDim, fontSize: 20 },
  footer: { color: color.inkFaint, fontSize: 11.5, lineHeight: 17, marginTop: space.md },
  poweredBy: { marginTop: space.lg, alignItems: 'center' },
});

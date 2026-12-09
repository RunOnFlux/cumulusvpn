/**
 * Upgrade — up to two purchase surfaces, each behind its own remote flag
 * (lib/flags.ts):
 *
 *  - `iapPurchase` → SubscribeSection: auto-renewable store subscriptions
 *    via Apple IAP / Google Play Billing. Store-compliant by construction;
 *    normally the only surface an iOS build renders. Verified server-side by
 *    the payments bridge, which settles the entitlement on the Flux chain
 *    (docs/18-payments-bridge.md).
 *  - `inAppUpgrade` → InAppPay: the FLUX crypto flow (QR + wallet hand-off)
 *    — intended for direct-APK Android builds; a store violation if shown in
 *    a store build. Nothing in the binary prevents it from being enabled on
 *    either platform any more, so the KV value is what keeps it off.
 *
 * With both flags off the app shows NO purchase UI anywhere — this screen is
 * unreachable (no upsell line, no tappable tier pill, no upgrade route).
 *
 * Entitlement is chain-based + device-key-scoped either way, so the phone
 * unlocks itself ~1 min after the chain tx confirms, regardless of rail.
 */
import {
  ActivityIndicator,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Text, TextInput } from '../components/Text';
import { useState } from 'react';
import { ApiError, redeemVoucher, walletDeepLink, walletDeepLinks } from '@cumulusvpn/core';
import type { Tier } from '@cumulusvpn/core';
import { openRedeemOfferCodeAndroid, presentCodeRedemptionSheetIOS } from 'react-native-iap';
import type { PaymentIdentity } from '../state/useVpn';
import type { IapState } from '../state/useIap';
import type { IapPlan } from '../lib/iap';
import { Qr } from '../components/Qr';
import { TierPill } from '../components/TierPill';
import { ErrorMessage } from '../components/ErrorMessage';
import { formatNumber, formatShortDate } from '../i18n/format';
import { useI18n } from '../i18n/I18nProvider';
import type { UiError } from '../i18n/errors';
import type { Locale, MessageKey } from '../i18n';
import { color, font, radius, space } from '../theme/tokens';

interface Props {
  readonly tier: Tier;
  /** RFC3339 timestamp premium is paid through, or null when free/unknown. */
  readonly paidUntil: string | null;
  readonly payment: PaymentIdentity | null;
  /** Crypto (FLUX) section visible — remote `inAppUpgrade` flag. */
  readonly cryptoEnabled: boolean;
  /** In-app voucher redeem box visible — remote `voucherRedeem` flag. */
  readonly voucherEnabled: boolean;
  /** "Pay on the website" button visible — remote `webPayLink` flag. */
  readonly webPayEnabled: boolean;
  /** Store subscription section visible — remote `iapPurchase` flag. */
  readonly iap: IapState | null;
  readonly onClose: () => void;
}

/** OS subscription-management deep link (Apple requires this to be reachable). */
const MANAGE_URL =
  Platform.OS === 'ios'
    ? 'https://apps.apple.com/account/subscriptions'
    : 'https://play.google.com/store/account/subscriptions';
const PRIVACY_URL = 'https://cumulusvpn.com/privacy';
/** The web app's upgrade page; `code` pre-fills this device (it stays in the #fragment, never sent to a server). */
const WEB_PAY_URL = 'https://vpn.cumulusvpn.com/#/upgrade';

/** Link that opens the website's checkout already set to pay for `code`. */
export function webPayUrl(code: string): string {
  return `${WEB_PAY_URL}?code=${encodeURIComponent(code)}`;
}
/**
 * Our Terms of Service — the Terms of Use both stores require next to a
 * subscription. Section 6.3 incorporates Apple's standard EULA for App Store
 * installs, so this one link serves iOS and Android alike.
 */
const TERMS_URL = 'https://cumulusvpn.com/terms';

/**
 * Format an RFC3339 expiry into a short date (in `locale`, see
 * i18n/format.ts) + whole days remaining.
 */
export function formatExpiry(
  iso: string | null,
  locale: Locale,
): { date: string; daysLeft: number } | null {
  if (!iso) {
    return null;
  }
  const t = Date.parse(iso);
  if (Number.isNaN(t)) {
    return null;
  }
  const d = new Date(t);
  const daysLeft = Math.max(0, Math.ceil((t - Date.now()) / 86_400_000));
  return { date: formatShortDate(d, locale), daysLeft };
}

export function UpgradeScreen({
  tier,
  paidUntil,
  payment,
  cryptoEnabled,
  voucherEnabled,
  webPayEnabled,
  iap,
  onClose,
}: Props): React.JSX.Element {
  const { t, rich, locale } = useI18n();
  const premium = tier === 'premium';
  const expiry = formatExpiry(paidUntil, locale);
  const showCrypto = cryptoEnabled && payment !== null;
  return (
    // The redeem field sits near the bottom: iOS insets the scroll view and
    // scrolls it above the keyboard; Android gets the same from the
    // KeyboardAvoidingView in App.tsx shrinking this view.
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.body}
      showsVerticalScrollIndicator={false}
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.6}>
          {premium ? t('upgrade_title_plan') : t('upgrade_title_upgrade')}
        </Text>
        <Pressable onPress={onClose} accessibilityRole="button" hitSlop={12}>
          <Text style={styles.done}>{t('upgrade_done')}</Text>
        </Pressable>
      </View>

      {premium ? (
        <PremiumCard
          expiry={expiry}
          storeSub={
            !iap
              ? null
              : !iap.storeKnown
                ? 'checking'
                : iap.holdsSubscription
                  ? iap.subscriptionRenews
                    ? 'renewing'
                    : 'cancelled'
                  : null
          }
          canAddTime={showCrypto || webPayEnabled || iap !== null}
        />
      ) : (
        <View style={styles.card}>
          <View style={styles.tierRow}>
            <Text style={styles.tierLabel}>{t('upgrade_current_tier')}</Text>
            <TierPill tier={tier} />
          </View>
          <Text style={styles.copy}>
            {showCrypto ? t('upgrade_crypto_free_copy') : t('upgrade_free_copy')}
          </Text>
          {showCrypto ? (
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>{t('upgrade_crypto_price_label')}</Text>
              <Text style={styles.price}>
                {rich(
                  'upgrade_crypto_price',
                  { unit: (label) => <Text style={styles.priceUnit}>{label}</Text> },
                  { price: payment.priceFlux },
                )}
              </Text>
            </View>
          ) : null}
        </View>
      )}

      {iap?.transferOffer ? <TransferOffer iap={iap} /> : null}
      {/* Premium paid in FLUX (or by card) has no store subscription to
          manage, so it can still subscribe: the chain adds the new days on top
          of the current expiry. Hidden only once a store subscription exists. */}
      {iap && !(premium && (iap.holdsSubscription || !iap.storeKnown)) ? (
        <SubscribeSection iap={iap} premium={premium} />
      ) : null}
      {voucherEnabled && payment ? <RedeemSection code={payment.code} /> : null}
      {/* Store codes (Play promo / App Store offer codes) sit with our own code
          box and share its switch: with no campaign running they'd be a button
          to nowhere, so they only appear when codes are being handed out. */}
      {iap && voucherEnabled ? <StoreOfferCodeRow /> : null}
      {webPayEnabled && payment ? <WebPayCard code={payment.code} /> : null}
      {showCrypto ? <InAppPay payment={payment} premium={premium} /> : null}
    </ScrollView>
  );
}

/** Benefits premium unlocks — each one real in this build (split tunneling is premium-gated). */
const PREMIUM_PERKS = [
  'upgrade_perk_full_speed',
  'upgrade_perk_every_server',
  'upgrade_perk_split_tunnel',
] as const satisfies readonly MessageKey[];

/**
 * The premium "your plan" card: days left as the headline, the end date, a
 * gauge that runs down over the last 30 days, what premium unlocks, and how it
 * continues (a store subscription renews on its own; anything else is paid
 * once and topped up — every payment adds its days on top).
 */
function PremiumCard({
  expiry,
  storeSub,
  canAddTime,
}: {
  readonly expiry: ReturnType<typeof formatExpiry>;
  /**
   * A store subscription on this account: 'renewing', or 'cancelled' — the store
   * keeps listing a cancelled one until its paid period ends. 'checking' until
   * the first store answer (only ever on a first launch: the last answer is
   * remembered). Null = none.
   */
  readonly storeSub: 'renewing' | 'cancelled' | 'checking' | null;
  readonly canAddTime: boolean;
}): React.JSX.Element {
  const { t, locale } = useI18n();
  // A fuel gauge, not a timeline: full while 30+ days remain, then runs down.
  const fill = expiry ? Math.min(expiry.daysLeft, 30) / 30 : 1;
  // A renewing subscription isn't running out, however few days the current
  // period has left (TestFlight renews daily).
  const low = expiry !== null && expiry.daysLeft <= 5 && storeSub !== 'renewing';
  return (
    <View style={styles.premCard}>
      <View style={styles.premTop}>
        <Text style={styles.premKicker}>{t('tier_premium')}</Text>
        <View style={styles.premStatus}>
          <View style={[styles.premDot, low && styles.premDotLow]} />
          <Text style={styles.premStatusText}>{t('upgrade_status_active')}</Text>
        </View>
      </View>

      {expiry ? (
        <>
          <View style={styles.premDaysRow}>
            <Text style={styles.premDays}>{formatNumber(expiry.daysLeft, locale)}</Text>
            <Text style={styles.premDaysUnit}>
              {t('upgrade_days_left', { n: expiry.daysLeft })}
            </Text>
          </View>
          <Text style={styles.premUntil}>{t('upgrade_active_until', { date: expiry.date })}</Text>
          <View style={styles.gauge}>
            <View
              style={[styles.gaugeFill, low && styles.gaugeFillLow, { width: `${fill * 100}%` }]}
            />
          </View>
        </>
      ) : (
        <Text style={styles.premUntil}>{t('upgrade_full_speed_everywhere')}</Text>
      )}

      <View style={styles.perks}>
        {PREMIUM_PERKS.map((p) => (
          <View key={p} style={styles.perk}>
            <Text style={styles.perkText}>{t(p)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.premFoot}>
        {storeSub === 'checking' ? (
          <Text style={styles.premFootText}>{t('upgrade_iap_checking')}</Text>
        ) : storeSub ? (
          <>
            <Text style={styles.premFootText}>
              {storeSub === 'renewing'
                ? t('upgrade_iap_renews')
                : expiry
                  ? t('upgrade_iap_cancelled_until', { date: expiry.date })
                  : t('upgrade_iap_cancelled_until_period_end')}
            </Text>
            {/* Only with a store subscription to manage: premium paid in FLUX
                has none, and the store's page would open empty. The store's
                page is also where a cancelled one is resubscribed. */}
            <Pressable
              onPress={() => void Linking.openURL(MANAGE_URL)}
              accessibilityRole="link"
              hitSlop={8}
            >
              <Text style={styles.link}>
                {storeSub === 'renewing' ? t('upgrade_iap_manage') : t('upgrade_iap_resubscribe')}
              </Text>
            </Pressable>
          </>
        ) : (
          <Text style={styles.premFootText}>
            {canAddTime ? t('upgrade_paid_once_add_time') : t('upgrade_paid_once')}
          </Text>
        )}
      </View>
    </View>
  );
}

/**
 * Store-billing subscription section — the only purchase surface store
 * builds render. Prices come from the store (localized); the chain
 * settlement is invisible to the user beyond a brief "Activating…".
 */
function SubscribeSection({
  iap,
  premium,
}: {
  readonly iap: IapState;
  readonly premium: boolean;
}): React.JSX.Element {
  const { t, locale } = useI18n();
  const [plan, setPlan] = useState<IapPlan>('monthly');
  const busy = iap.phase === 'purchasing' || iap.phase === 'verifying';

  if (iap.phase === 'done') {
    return (
      <View style={[styles.card, styles.subscribedCard]}>
        <Text style={styles.copy}>{t('upgrade_iap_done')}</Text>
      </View>
    );
  }

  return (
    <>
      <Text style={styles.section}>
        {premium ? t('upgrade_iap_section_renew') : t('upgrade_iap_section_subscribe')}
      </Text>
      {premium ? (
        <Text style={[styles.note, styles.renewNote]}>{t('upgrade_iap_renew_note')}</Text>
      ) : null}
      {!iap.ready ? (
        <View style={[styles.card, styles.iapLoading]}>
          {iap.error ? (
            <ErrorMessage error={iap.error} style={styles.copy} />
          ) : (
            <>
              <ActivityIndicator color={color.cyan} />
              <Text style={styles.copy}>{t('upgrade_iap_loading')}</Text>
            </>
          )}
        </View>
      ) : iap.phase === 'activating' ? (
        <View style={[styles.card, styles.iapLoading]}>
          <ActivityIndicator color={color.amber} />
          <Text style={styles.copy}>{t('upgrade_iap_activating')}</Text>
        </View>
      ) : iap.phase === 'pending_store' ? (
        <View style={styles.card}>
          <Text style={styles.copy}>{t('upgrade_iap_pending_store')}</Text>
        </View>
      ) : (
        <>
          <View style={styles.planRow}>
            <PlanCard
              label={t('upgrade_iap_plan_monthly')}
              price={iap.prices.monthly}
              unit={t('upgrade_iap_unit_month')}
              selected={plan === 'monthly'}
              onSelect={() => setPlan('monthly')}
            />
            <PlanCard
              label={t('upgrade_iap_plan_annual')}
              price={iap.prices.annual}
              unit={t('upgrade_iap_unit_year')}
              badge={
                iap.prices.annualSavingPct !== null
                  ? t('upgrade_iap_save_badge', {
                      pct: formatNumber(iap.prices.annualSavingPct, locale),
                    })
                  : undefined
              }
              selected={plan === 'annual'}
              onSelect={() => setPlan('annual')}
            />
          </View>

          <Pressable
            onPress={() => iap.purchase(plan)}
            disabled={busy}
            accessibilityRole="button"
            style={({ pressed }) => [styles.payBtn, (pressed || busy) && styles.payBtnPressed]}
          >
            <Text style={styles.payBtnLabel}>
              {busy ? t('upgrade_iap_btn_opening') : t('upgrade_iap_btn_subscribe')}
            </Text>
          </Pressable>
          {iap.error ? <ErrorMessage error={iap.error} style={styles.walletError} /> : null}

          <Text style={styles.note}>{t('upgrade_iap_note')}</Text>
          <View style={styles.legalRow}>
            <Pressable onPress={() => iap.restore()} accessibilityRole="button" hitSlop={8}>
              <Text style={styles.link}>{t('upgrade_iap_restore')}</Text>
            </Pressable>
            {iap.holdsSubscription ? (
              <Pressable
                onPress={() => void Linking.openURL(MANAGE_URL)}
                accessibilityRole="link"
                hitSlop={8}
              >
                <Text style={styles.link}>{t('upgrade_iap_manage_subscription')}</Text>
              </Pressable>
            ) : null}
            <Pressable
              onPress={() => void Linking.openURL(PRIVACY_URL)}
              accessibilityRole="link"
              hitSlop={8}
            >
              <Text style={styles.link}>{t('upgrade_iap_privacy')}</Text>
            </Pressable>
            <Pressable
              onPress={() => void Linking.openURL(TERMS_URL)}
              accessibilityRole="link"
              hitSlop={8}
            >
              <Text style={styles.link}>{t('upgrade_iap_terms')}</Text>
            </Pressable>
          </View>
        </>
      )}
    </>
  );
}

/**
 * "Pay on the website": the web checkout (FLUX or card) opened already set to
 * THIS device's code, so nothing is typed and the right device gets premium.
 * Gated by the remote `webPayLink` flag.
 */
function WebPayCard({ code }: { readonly code: string }): React.JSX.Element {
  const { t } = useI18n();
  // Own section heading like every other block — its top margin is what keeps
  // the card off whatever precedes it (the store promo-code line, the code box).
  return (
    <>
      <Text style={styles.section}>{t('upgrade_web_title')}</Text>
      <View style={styles.card}>
        <Text style={styles.copy}>{t('upgrade_web_copy')}</Text>
        <Pressable
          onPress={() => void Linking.openURL(webPayUrl(code))}
          accessibilityRole="link"
          style={({ pressed }) => [
            styles.payBtn,
            styles.payBtnInCard,
            pressed && styles.payBtnPressed,
          ]}
        >
          <Text style={styles.payBtnLabel}>{t('upgrade_web_btn_checkout')}</Text>
        </Pressable>
      </View>
    </>
  );
}

/**
 * The store account holds a subscription another identity owns — this device
 * before a reinstall, or another phone. Moving it is the user's call (two
 * devices on one store account must not tug it back and forth on their own).
 */
function TransferOffer({ iap }: { readonly iap: IapState }): React.JSX.Element {
  const { t } = useI18n();
  return (
    <View style={styles.card}>
      <Text style={styles.copy}>{t('upgrade_iap_transfer_copy')}</Text>
      <Text style={styles.note}>{t('upgrade_iap_transfer_note')}</Text>
      <Pressable
        onPress={iap.transfer}
        accessibilityRole="button"
        style={({ pressed }) => [styles.payBtn, pressed && styles.payBtnPressed]}
      >
        <Text style={styles.payBtnLabel}>{t('upgrade_iap_transfer_btn')}</Text>
      </Pressable>
      <Pressable onPress={iap.dismissTransfer} accessibilityRole="button" hitSlop={8}>
        <Text style={styles.link}>{t('upgrade_iap_transfer_dismiss')}</Text>
      </Pressable>
      {iap.error ? <ErrorMessage error={iap.error} style={styles.walletError} /> : null}
    </View>
  );
}

function PlanCard({
  label,
  price,
  unit,
  badge,
  selected,
  onSelect,
}: {
  readonly label: string;
  readonly price: string | null;
  readonly unit: string;
  /** e.g. "Save 37%" — computed from the store's prices, never hard-coded. */
  readonly badge?: string | undefined;
  readonly selected: boolean;
  readonly onSelect: () => void;
}): React.JSX.Element {
  return (
    <Pressable
      onPress={onSelect}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.planCard, selected && styles.planCardSelected]}
    >
      <Text style={styles.planLabel}>{label}</Text>
      <Text style={styles.planPrice}>{price ?? '—'}</Text>
      <Text style={styles.planUnit}>{unit}</Text>
      {badge ? (
        <View style={styles.saveBadge}>
          <Text style={styles.saveBadgeText}>{badge}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

/**
 * In-app redeem box for OUR voucher codes, gated by the `voucherRedeem` flag
 * on whichever platforms it is enabled for. A granted code settles on-chain;
 * the app's normal tier polling flips premium within ~1 min of confirmation.
 *
 * On Android the direct-APK and Play builds are the same binary, so the flag
 * is the only thing separating them.
 */
function RedeemSection({ code }: { readonly code: string }): React.JSX.Element {
  const { t } = useI18n();
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<UiError | null>(null);
  const [granted, setGranted] = useState<number | null>(null);

  const redeem = async (): Promise<void> => {
    if (busy || input.trim() === '') {
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const outcome = await redeemVoucher(fetch, { code, voucher: input.trim() });
      if (outcome.type === 'grant_days') {
        setGranted(outcome.days);
      } else {
        setError({ key: 'upgrade_voucher_error_discount' });
      }
    } catch (e) {
      const slug = e instanceof ApiError ? e.slug : '';
      setError({
        key:
          slug === 'expired'
            ? 'upgrade_voucher_error_expired'
            : slug === 'exhausted'
              ? 'upgrade_voucher_error_exhausted'
              : slug === 'already_redeemed'
                ? 'upgrade_voucher_error_already_redeemed'
                : slug === 'temporarily_unavailable' || slug === 'rate_limited'
                  ? 'upgrade_voucher_error_unavailable'
                  : 'upgrade_voucher_error_invalid',
      });
    } finally {
      setBusy(false);
    }
  };

  if (granted !== null) {
    return (
      <>
        <Text style={styles.section}>{t('upgrade_voucher_title')}</Text>
        <View style={[styles.card, styles.iapLoading]}>
          <ActivityIndicator color={color.amber} />
          <Text style={styles.copy}>{t('upgrade_voucher_activating', { n: granted })}</Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Text style={styles.section}>{t('upgrade_voucher_title')}</Text>
      <TextInput
        style={styles.redeemInput}
        value={input}
        onChangeText={(v) => {
          setInput(v);
          setError(null);
        }}
        placeholder={t('upgrade_voucher_placeholder')}
        placeholderTextColor={color.inkFaint}
        autoCapitalize="characters"
        autoCorrect={false}
        onSubmitEditing={() => void redeem()}
      />
      <Pressable
        onPress={() => void redeem()}
        disabled={busy || input.trim() === ''}
        accessibilityRole="button"
        style={({ pressed }) => [styles.payBtn, (pressed || busy) && styles.payBtnPressed]}
      >
        <Text style={styles.payBtnLabel}>
          {busy ? t('upgrade_voucher_btn_checking') : t('upgrade_voucher_btn_redeem')}
        </Text>
      </Pressable>
      {error ? <ErrorMessage error={error} style={styles.walletError} /> : null}
    </>
  );
}

/**
 * Store-sanctioned offer/promo code sheets — Apple's and Play's OWN code
 * systems (configured in the consoles), not our voucher codes. Always legal
 * to show alongside IAP; redemptions surface as ordinary store transactions
 * through the existing purchase listener + reconcile path.
 */
function StoreOfferCodeRow(): React.JSX.Element {
  const { t } = useI18n();
  const open = async (): Promise<void> => {
    try {
      if (Platform.OS === 'ios') {
        await presentCodeRedemptionSheetIOS();
      } else {
        await openRedeemOfferCodeAndroid();
      }
    } catch {
      // Sheet unavailable (old OS, no store session) — nothing to surface.
    }
  };
  return (
    <View style={styles.offerCodeRow}>
      <Text style={styles.offerCodeText}>
        {Platform.OS === 'ios' ? t('upgrade_iap_offer_ios') : t('upgrade_iap_offer_android')}
      </Text>
      <Pressable onPress={() => void open()} accessibilityRole="button" hitSlop={8}>
        <Text style={styles.link}>{t('upgrade_iap_offer_redeem')}</Text>
      </Pressable>
    </View>
  );
}

/** Full in-app pay flow: QR + wallet hand-off + prefilled details. */
function InAppPay({
  payment,
  premium,
}: {
  readonly payment: PaymentIdentity;
  readonly premium: boolean;
}): React.JSX.Element {
  const { t, rich } = useI18n();
  const [walletError, setWalletError] = useState<UiError | null>(null);
  // The QR carries the BIP21 `flux:` payload — that's what a wallet's in-app
  // scanner (Zelcore / SSP) parses to a prefilled send.
  const qrLink = walletDeepLink(payment.address, payment.priceFlux, payment.memo, 'flux');
  // Tapping hands off via the OS. Wallets only open a scheme they registered as
  // an intent filter — Zelcore registers `zel:`, SSP `ssp:` — so try each in
  // preference order until one has a handler (openURL rejects when none does).
  const links = walletDeepLinks(payment.address, payment.priceFlux, payment.memo);

  const openWallet = async (): Promise<void> => {
    setWalletError(null);
    for (const { uri } of links) {
      try {
        await Linking.openURL(uri);
        return;
      } catch {
        // No app registered this scheme — fall through to the next.
      }
    }
    setWalletError({ key: 'upgrade_crypto_error_no_wallet' });
  };

  return (
    <>
      <Text style={styles.section}>
        {premium ? t('upgrade_crypto_title_add') : t('upgrade_crypto_title_pay')}
      </Text>
      <View style={styles.qrWrap}>
        <Qr value={qrLink} size={196} />
        <Text style={styles.qrCap}>{t('upgrade_crypto_scan_caption')}</Text>
      </View>

      <Pressable
        onPress={() => void openWallet()}
        accessibilityRole="button"
        style={({ pressed }) => [styles.payBtn, pressed && styles.payBtnPressed]}
      >
        <Text style={styles.payBtnLabel}>{t('upgrade_crypto_btn_open_wallet')}</Text>
      </Pressable>
      {walletError ? <ErrorMessage error={walletError} style={styles.walletError} /> : null}

      <Field
        label={t('upgrade_crypto_field_amount')}
        value={t('upgrade_crypto_amount', { price: payment.priceFlux })}
      />
      <Field label={t('upgrade_crypto_field_address')} value={payment.address} mono />
      <Field label={t('upgrade_crypto_field_memo')} value={payment.memo} mono />

      <Text style={styles.section}>{t('upgrade_crypto_how_title')}</Text>
      <View style={styles.steps}>
        <Step n={1} text={t('upgrade_crypto_step_1')} />
        <Step n={2} text={t('upgrade_crypto_step_2')} />
        <Step
          n={3}
          text={premium ? t('upgrade_crypto_step_3_add') : t('upgrade_crypto_step_3_unlock')}
        />
      </View>

      <View style={styles.tip}>
        <Text style={styles.tipText}>
          {rich(
            'upgrade_crypto_prepay_tip',
            { lead: (label) => <Text style={styles.tipLead}>{label}</Text> },
            { n: 3, total: payment.priceFlux * 3 },
          )}
        </Text>
      </View>

      <Text style={styles.note}>{t('upgrade_crypto_note')}</Text>
    </>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  readonly label: string;
  readonly value: string;
  readonly mono?: boolean;
}): React.JSX.Element {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={[styles.fieldValue, mono && styles.fieldMono]} selectable>
        {value}
      </Text>
    </View>
  );
}

function Step({ n, text }: { readonly n: number; readonly text: string }): React.JSX.Element {
  return (
    <View style={styles.step}>
      <View style={styles.stepNum}>
        <Text style={styles.stepNumText}>{n}</Text>
      </View>
      <Text style={styles.stepText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: space.xl },
  body: { paddingTop: space.sm, paddingBottom: space.xxl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    marginTop: space.sm,
    marginBottom: space.lg,
  },
  title: { color: color.ink, fontWeight: '700', fontSize: 17, flexShrink: 1 },
  done: { color: color.cyan, fontWeight: '600', fontSize: 15 },
  card: {
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.lg,
    gap: space.md,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  subscribedCard: { marginTop: space.md },
  premCard: {
    backgroundColor: 'rgba(245,178,61,0.08)',
    borderColor: 'rgba(245,178,61,0.35)',
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.lg,
    gap: space.sm,
  },
  premTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  premKicker: { color: color.amber, fontSize: 12, fontWeight: '700', letterSpacing: 1.4 },
  premStatus: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  premDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: color.green },
  premDotLow: { backgroundColor: color.red },
  premStatusText: { color: color.inkMuted, fontSize: 12.5, fontWeight: '600' },
  premDaysRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: space.xs },
  premDays: { color: color.ink, fontSize: 44, fontWeight: '800', letterSpacing: -1 },
  premDaysUnit: { color: color.inkMuted, fontSize: 15, fontWeight: '600' },
  premUntil: { color: color.inkDim, fontSize: 13.5 },
  gauge: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
    marginTop: space.xs,
  },
  gaugeFill: { height: 6, borderRadius: 3, backgroundColor: color.amber },
  gaugeFillLow: { backgroundColor: color.red },
  perks: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: space.sm },
  perk: {
    borderColor: 'rgba(245,178,61,0.30)',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  perkText: { color: color.inkMuted, fontSize: 12, fontWeight: '600' },
  premFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    borderTopColor: 'rgba(245,178,61,0.20)',
    borderTopWidth: 1,
    paddingTop: space.md,
    marginTop: space.sm,
  },
  premFootText: { color: color.inkDim, fontSize: 12.5, lineHeight: 18, flexShrink: 1 },
  tierLabel: { color: color.inkDim, fontSize: 13, flexShrink: 1 },
  copy: { color: color.inkMuted, fontSize: 14, lineHeight: 20 },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopColor: color.hairline,
    borderTopWidth: 1,
    paddingTop: space.md,
  },
  priceLabel: { color: color.inkDim, fontSize: 13 },
  price: { color: color.amber, fontSize: 18, fontWeight: '700' },
  priceUnit: { color: color.inkFaint, fontSize: 12, fontWeight: '500' },
  qrWrap: { alignItems: 'center', gap: 8, marginTop: space.xl },
  qrCap: { color: color.inkFaint, fontSize: 11.5, fontFamily: font.mono },
  payBtn: {
    backgroundColor: color.amber,
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: space.lg,
  },
  payBtnPressed: { opacity: 0.85 },
  payBtnLabel: { color: '#3A2606', fontSize: 15, fontWeight: '700' },
  walletError: { color: color.red, fontSize: 12.5, lineHeight: 17, marginTop: space.sm },
  tip: {
    marginTop: space.lg,
    backgroundColor: color.orbCoreOn,
    borderRadius: radius.sm,
    paddingVertical: space.md,
    paddingHorizontal: space.md,
  },
  tipText: { color: color.inkMuted, fontSize: 13, lineHeight: 19 },
  tipLead: { color: color.amber, fontWeight: '700' },
  field: {
    backgroundColor: color.orbCoreOn,
    borderRadius: radius.sm,
    padding: space.md,
    gap: 4,
    marginTop: space.sm,
  },
  fieldLabel: {
    fontSize: 10.5,
    color: color.inkFaint,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: { color: color.ink, fontSize: 14, fontWeight: '600' },
  fieldMono: { fontFamily: font.mono, fontSize: 12.5, fontWeight: '400', writingDirection: 'ltr' },
  section: {
    color: color.inkFaint,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginTop: space.xl,
    marginBottom: space.sm,
  },
  steps: { gap: space.md },
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md },
  stepNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: color.glassStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumText: { color: color.amber, fontSize: 12, fontWeight: '700' },
  stepText: { flex: 1, color: color.inkMuted, fontSize: 14, lineHeight: 20 },
  note: { color: color.inkFaint, fontSize: 12, lineHeight: 17, marginTop: space.lg },
  renewNote: { marginTop: 0, marginBottom: space.md },
  iapLoading: { alignItems: 'center', gap: space.md },
  planRow: { flexDirection: 'row', gap: space.md },
  planCard: {
    flex: 1,
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.lg,
    alignItems: 'center',
    gap: 4,
  },
  planCardSelected: { borderColor: color.amber, backgroundColor: color.orbCoreOn },
  planLabel: { color: color.inkDim, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  planPrice: { color: color.ink, fontSize: 20, fontWeight: '700' },
  planUnit: { color: color.inkFaint, fontSize: 12 },
  saveBadge: {
    marginTop: 6,
    backgroundColor: color.amber,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  saveBadgeText: { color: '#1A1205', fontSize: 11, fontWeight: '800', letterSpacing: 0.4 },
  link: { color: color.cyan, fontSize: 13, fontWeight: '600' },
  legalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.lg,
    marginTop: space.lg,
    justifyContent: 'center',
  },
  redeemInput: {
    backgroundColor: color.orbCoreOn,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    color: color.ink,
    fontFamily: font.mono,
    fontSize: 15,
    paddingHorizontal: space.md,
    paddingVertical: 12,
  },
  offerCodeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: space.lg,
  },
  offerCodeText: { color: color.inkFaint, fontSize: 13 },
  // The card's own gap already spaces the button; payBtn's top margin is for
  // buttons that follow loose content.
  payBtnInCard: { marginTop: 0 },
});

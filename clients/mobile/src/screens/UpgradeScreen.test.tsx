/**
 * Upgrade screen: English output stays as it was, the flag-gated sections
 * (crypto = `inAppUpgrade`, voucher = `voucherRedeem`, web = `webPayLink`) show
 * only behind their own flag, and their strings live under the catalog prefixes
 * the store-compliance test scans (`upgrade_crypto_*`, `upgrade_voucher_*`,
 * `upgrade_web_*`).
 */
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Linking, Platform, Text, TextInput } from 'react-native';
import type * as core from '@cumulusvpn/core';
import { ApiError, redeemVoucher } from '@cumulusvpn/core';
import { UpgradeScreen, formatExpiry } from './UpgradeScreen';
import type { PaymentIdentity } from '../state/useVpn';
import type { IapState } from '../state/useIap';
import { en } from '../i18n';
import type { Locale } from '../i18n';
import { withI18n } from '../test/withI18n';

jest.mock('@cumulusvpn/core', () => ({
  ...jest.requireActual<typeof core>('@cumulusvpn/core'),
  redeemVoucher: jest.fn(),
}));

const payment: PaymentIdentity = {
  code: 'CODE123',
  memo: 'CVPN1:CODE123',
  address: 't1TestAddress',
  priceFlux: 4,
};

const iap = (over: Partial<IapState> = {}): IapState => ({
  ready: true,
  prices: { monthly: '$1.99', annual: '$19.99', annualSavingPct: 16 },
  phase: 'idle',
  error: null,
  holdsSubscription: false,
  subscriptionRenews: false,
  storeKnown: true,
  transferOffer: false,
  purchase: jest.fn(),
  restore: jest.fn(),
  transfer: jest.fn(),
  dismissTransfer: jest.fn(),
  ...over,
});

interface Setup {
  tier?: 'free' | 'premium';
  paidUntil?: string | null;
  payment?: PaymentIdentity | null;
  crypto?: boolean;
  voucher?: boolean;
  web?: boolean;
  iap?: IapState | null;
  locale?: Locale;
}

function render(s: Setup = {}): ReactTestRenderer {
  let r!: ReactTestRenderer;
  act(() => {
    r = create(
      withI18n(
        <UpgradeScreen
          tier={s.tier ?? 'free'}
          paidUntil={s.paidUntil ?? null}
          payment={s.payment === undefined ? payment : s.payment}
          cryptoEnabled={s.crypto ?? false}
          voucherEnabled={s.voucher ?? false}
          webPayEnabled={s.web ?? false}
          iap={s.iap ?? null}
          onClose={() => undefined}
        />,
        s.locale ?? 'en',
      ),
    );
  });
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

/** Everything a user (or a screen reader) is given as text: Text, placeholders, labels. */
const shownStrings = (r: ReactTestRenderer): string[] => [
  ...texts(r),
  ...r.root.findAllByType(TextInput).map((n) => String(n.props.placeholder)),
  ...r.root
    .findAll((n) => typeof n.props.accessibilityLabel === 'string')
    .map((n) => n.props.accessibilityLabel as string),
];

describe('formatExpiry', () => {
  const noon = '2026-12-08T12:00:00Z';

  it('keeps the English short date and counts whole days', () => {
    jest.useFakeTimers().setSystemTime(Date.parse('2026-12-03T12:00:00Z'));
    try {
      const d = new Date(Date.parse(noon));
      const month = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ][d.getMonth()];
      expect(formatExpiry(noon, 'en')).toEqual({
        date: `${d.getDate()} ${month} ${d.getFullYear()}`,
        daysLeft: 5,
      });
    } finally {
      jest.useRealTimers();
    }
  });

  it('formats the date in the given locale and returns null for no or bad input', () => {
    expect(formatExpiry(noon, 'de')?.date).toBe(
      new Intl.DateTimeFormat('de', { day: 'numeric', month: 'short', year: 'numeric' }).format(
        new Date(Date.parse(noon)),
      ),
    );
    expect(formatExpiry(null, 'en')).toBeNull();
    expect(formatExpiry('not a date', 'en')).toBeNull();
  });
});

describe('<UpgradeScreen /> English output', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('lets a long title wrap to two lines and shrink, keeping Done on screen', () => {
    const r = render();
    const title = r.root.findAllByType(Text).find((n) => n.props.children === 'Upgrade to Premium');
    expect(title?.props.numberOfLines).toBe(2);
    expect(title?.props.adjustsFontSizeToFit).toBe(true);
    const style = Object.assign({}, ...[title?.props.style].flat(Infinity).filter(Boolean));
    expect(style.flexShrink).toBe(1);
    act(() => r.unmount());
  });

  it('free tier without any purchase flag', () => {
    const r = render();
    expect(texts(r)).toEqual(
      expect.arrayContaining([
        'Upgrade to Premium',
        'Done',
        'Current tier',
        'Free is capped at 100 KB/s. Premium unlocks full speed on every gateway — no account needed.',
      ]),
    );
    act(() => r.unmount());
  });

  it('premium card: days-left plural, end date, perks and the paid-once line', () => {
    jest.useFakeTimers().setSystemTime(Date.parse('2026-12-03T12:00:00Z'));
    const days = (until: string): string[] =>
      texts(render({ tier: 'premium', paidUntil: until, web: true }));
    const many = days('2026-12-08T12:00:00Z');
    expect(many).toEqual(
      expect.arrayContaining([
        'Your plan',
        'PREMIUM',
        'Active',
        '5',
        'days left',
        'Active until 8 Dec 2026',
        '✓ Full speed',
        '✓ Every server',
        '✓ Split tunneling',
        'Paid once — add time below any time; it stacks on your end date.',
      ]),
    );
    expect(days('2026-12-04T12:00:00Z')).toEqual(expect.arrayContaining(['1', 'day left']));
    expect(texts(render({ tier: 'premium', paidUntil: null }))).toEqual(
      expect.arrayContaining([
        'Full speed on every server.',
        'Paid once — it stays active until the date above.',
      ]),
    );
  });

  it('store subscription: plans, the save badge and the legal links', () => {
    const r = render({ iap: iap() });
    expect(texts(r)).toEqual(
      expect.arrayContaining([
        'Subscribe',
        'Monthly',
        '$1.99',
        '/ month',
        'Annual',
        '$19.99',
        '/ year',
        'Save 16%',
        'Restore Purchases',
        'Privacy Policy',
        'Terms of Use',
        'Auto-renews until cancelled; cancel any time in your store account. Payment is handled by the store — we never see your card. Your Premium belongs to this device’s key, not to one device: save your recovery key (Settings) to restore it on any phone, tablet or computer — it works best on one device at a time.',
      ]),
    );
    act(() => r.unmount());
  });

  it('subscription state lines for a premium user', () => {
    jest.useFakeTimers().setSystemTime(Date.parse('2026-12-03T12:00:00Z'));
    const sub = (over: Partial<IapState>): string[] =>
      texts(
        render({
          tier: 'premium',
          paidUntil: '2026-12-08T12:00:00Z',
          iap: iap({ holdsSubscription: true, ...over }),
        }),
      );
    expect(sub({ subscriptionRenews: true })).toEqual(
      expect.arrayContaining(['Renews automatically', 'Manage']),
    );
    expect(sub({ subscriptionRenews: false })).toEqual(
      expect.arrayContaining(['Cancelled — premium stays until 8 Dec 2026', 'Resubscribe']),
    );
    expect(sub({ storeKnown: false })).toEqual(
      expect.arrayContaining(['Checking your subscription…']),
    );
    expect(
      texts(render({ tier: 'premium', paidUntil: null, iap: iap({ holdsSubscription: true }) })),
    ).toEqual(
      expect.arrayContaining(['Cancelled — premium stays until the end of the paid period']),
    );
  });

  it('store offer-code row differs by platform', () => {
    const original = Platform.OS;
    try {
      Platform.OS = 'ios';
      expect(texts(render({ iap: iap(), voucher: true }))).toEqual(
        expect.arrayContaining(['Have an App Store offer code?', 'Redeem it']),
      );
      Platform.OS = 'android';
      expect(texts(render({ iap: iap(), voucher: true }))).toEqual(
        expect.arrayContaining(['Have a Google Play promo code?', 'Redeem it']),
      );
    } finally {
      Platform.OS = original;
    }
  });

  it('crypto section: price row, QR caption, steps, prepay tip', () => {
    const r = render({ crypto: true });
    const all = texts(r);
    expect(all).toEqual(
      expect.arrayContaining([
        'Free is capped at 100 KB/s. Premium unlocks full speed on every gateway — no account, paid once with FLUX for 30 days.',
        'Premium',
        'Pay with FLUX',
        'Scan with Zelcore / SSP Wallet',
        'Open in wallet →',
        'Amount',
        '4 FLUX',
        'Pay-to address',
        'Message (required)',
        'How it works',
        'Prepay ahead: ',
      ]),
    );
    expect(all.join('\n')).toContain(
      'send a multiple of the amount to add that many months at once — e.g. 12 FLUX = 3 months. Extra months stack (up to 24), so you can top up any time.',
    );
    expect(all).toContain(
      'This device unlocks automatically within ~1 minute, on every gateway at once.',
    );
    act(() => r.unmount());
  });

  it.each<Locale>(['ar', 'fa'])(
    'the selectable crypto amount copies as plain "4 FLUX" in %s (no bidi controls)',
    (locale) => {
      const r = render({ crypto: true, locale });
      const amount = r.root
        .findAllByType(Text)
        .filter((n) => n.props.selectable === true && [n.props.children].flat().join('') !== '')
        .map((n) => [n.props.children].flat().join(''))
        .find((s) => s.includes('FLUX'));
      expect(amount).toBe('4 FLUX');
      expect(amount).not.toMatch(/[‎‏⁦-⁩]/);
      act(() => r.unmount());
    },
  );

  it('a premium user is offered "Add more time"', () => {
    const r = render({ tier: 'premium', crypto: true });
    expect(texts(r)).toEqual(
      expect.arrayContaining([
        'Add more time',
        'Another 30 days is added on top of your current expiry within ~1 minute, on every gateway at once.',
      ]),
    );
    act(() => r.unmount());
  });

  it('web pay card', () => {
    const r = render({ web: true });
    expect(texts(r)).toEqual(
      expect.arrayContaining([
        'Pay on the website',
        'FLUX or a card, with this device already filled in — premium unlocks here automatically.',
        'Open checkout',
      ]),
    );
    act(() => r.unmount());
  });
});

describe('<UpgradeScreen /> voucher box', () => {
  const press = (r: ReactTestRenderer, label: string): void => {
    let node = r.root.findAllByType(Text).find((t) => t.props.children === label)?.parent;
    while (node && typeof node.props.onPress !== 'function') {
      node = node.parent;
    }
    if (!node) {
      throw new Error(`no button "${label}"`);
    }
    const onPress = node.props.onPress as () => unknown;
    return void act(() => {
      void onPress();
    });
  };
  const redeem = async (r: ReactTestRenderer): Promise<void> => {
    act(() => r.root.findByType(TextInput).props.onChangeText('CVPN-AAAAA-BBBBB'));
    await act(async () => {
      press(r, 'Redeem');
    });
  };

  beforeEach(() => jest.mocked(redeemVoucher).mockReset());

  it.each([
    ['expired', 'This code has expired.'],
    ['exhausted', 'This code has already been fully used.'],
    ['already_redeemed', 'This device has already redeemed this code.'],
    ['rate_limited', 'Redemption is briefly unavailable — try again in a few minutes.'],
    ['temporarily_unavailable', 'Redemption is briefly unavailable — try again in a few minutes.'],
    ['something_else', 'That code isn’t valid. Check for typos and try again.'],
  ])('shows the sentence for a "%s" rejection', async (slug, sentence) => {
    jest
      .mocked(redeemVoucher)
      .mockRejectedValue(new ApiError({ code: '400', name: slug, message: 'x' }));
    const r = render({ voucher: true });
    await redeem(r);
    expect(texts(r)).toContain(sentence);
    act(() => r.unmount());
  });

  it('explains a card-discount code, and reports granted days with the right plural', async () => {
    jest.mocked(redeemVoucher).mockResolvedValue({ type: 'discount' } as never);
    const a = render({ voucher: true });
    await redeem(a);
    expect(texts(a)).toContain(
      'This is a card-discount code — apply it at checkout on cumulusvpn.com.',
    );
    act(() => a.unmount());

    for (const [days, text] of [
      [
        1,
        '1 day of Premium is activating on the decentralized network — it unlocks on every gateway within a minute.',
      ],
      [
        30,
        '30 days of Premium is activating on the decentralized network — it unlocks on every gateway within a minute.',
      ],
    ] as const) {
      jest.mocked(redeemVoucher).mockResolvedValue({ type: 'grant_days', days } as never);
      const r = render({ voucher: true });
      await redeem(r);
      expect(texts(r)).toContain(text);
      act(() => r.unmount());
    }
  });

  it('keeps the code-format placeholder', () => {
    const r = render({ voucher: true });
    expect(r.root.findByType(TextInput).props.placeholder).toBe('CVPN-XXXXX-XXXXX');
    act(() => r.unmount());
  });
});

describe('<UpgradeScreen /> wallet hand-off', () => {
  it('shows a sentence when no wallet app handles the link', async () => {
    jest.spyOn(Linking, 'openURL').mockRejectedValue(new Error('no handler'));
    const r = render({ crypto: true });
    let node = r.root
      .findAllByType(Text)
      .find((t) => t.props.children === 'Open in wallet →')?.parent;
    while (node && typeof node.props.onPress !== 'function') {
      node = node.parent;
    }
    await act(async () => {
      await (node!.props.onPress as () => Promise<void>)();
    });
    expect(texts(r)).toContain(
      'No FLUX wallet found. Install Zelcore or SSP Wallet, or scan the QR / copy the details below.',
    );
    act(() => r.unmount());
  });
});

describe('<UpgradeScreen /> store-compliance gating (Apple 3.1.1)', () => {
  const GATED = /^upgrade_(crypto|voucher|web)_/;
  const gatedKeys = (Object.keys(en) as (keyof typeof en)[]).filter((k) => GATED.test(k));

  const escape = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  /**
   * Is catalog message `key` on screen? A plain sentence (with `{params}`) must
   * be a whole element's text. A rich one (with `<tags>`) renders as nested
   * Text, so its longest literal run must appear in the joined text.
   */
  const isShown = (key: keyof typeof en, shown: readonly string[]): boolean => {
    const msg = en[key] as string | Record<string, string>;
    const forms = typeof msg === 'string' ? [msg] : Object.values(msg);
    return forms.some((form) => {
      if (/<\/?\w+\s*\/?>/.test(form)) {
        const longest = form
          .split(/\{\w+\}|<\/?\w+\s*\/?>/)
          .sort((x, y) => y.length - x.length)[0]!;
        return shown.join('\n').includes(longest);
      }
      const pattern = new RegExp(
        `^${form
          .split(/\{\w+\}/)
          .map(escape)
          .join('.+')}$`,
      );
      return shown.some((text) => pattern.test(text));
    });
  };

  /** Keys only reachable after an action (errors, the granted state, the busy label). */
  const AFTER_ACTION =
    /^upgrade_(voucher_error_|voucher_activating|voucher_btn_checking|crypto_error_)/;

  it('has crypto, voucher and web strings to guard', () => {
    for (const prefix of ['crypto', 'voucher', 'web']) {
      expect(gatedKeys.some((k) => k.startsWith(`upgrade_${prefix}_`))).toBe(true);
    }
  });

  it.each(['ios', 'android'] as const)(
    'shows none of them with every flag off, whatever the plan or store state (%s)',
    (os) => {
      const original = Platform.OS;
      try {
        Platform.OS = os;
        const states: Setup[] = [
          {},
          { iap: iap() },
          { iap: iap({ transferOffer: true, error: { key: 'error_purchase_failed' } }) },
          {
            tier: 'premium',
            paidUntil: '2027-01-08T12:00:00Z',
            iap: iap({ holdsSubscription: true }),
          },
          { tier: 'premium', paidUntil: null },
        ];
        for (const state of states) {
          const r = render(state);
          const shown = shownStrings(r);
          const leaked = gatedKeys.filter((key) => isShown(key, shown));
          expect(leaked).toEqual([]);
          act(() => r.unmount());
        }
      } finally {
        Platform.OS = original;
      }
    },
  );

  it.each(['ios', 'android'] as const)(
    'detects them when the flags are on (the check above is not vacuous) (%s)',
    (os) => {
      const original = Platform.OS;
      try {
        Platform.OS = os;
        const shownByState = [
          shownStrings(render({ crypto: true, voucher: true, web: true, iap: iap() })),
          shownStrings(render({ tier: 'premium', crypto: true, voucher: true, web: true })),
        ];
        const missing = gatedKeys.filter(
          (key) => !AFTER_ACTION.test(key) && !shownByState.some((shown) => isShown(key, shown)),
        );
        expect(missing).toEqual([]);
      } finally {
        Platform.OS = original;
      }
    },
  );

  it('shows only the sections whose own flag is on', () => {
    const only = (s: Setup): string[] => shownStrings(render({ iap: iap(), ...s }));
    const crypto = only({ crypto: true });
    expect(isShown('upgrade_crypto_title_pay', crypto)).toBe(true);
    expect(isShown('upgrade_web_title', crypto)).toBe(false);
    expect(isShown('upgrade_voucher_title', crypto)).toBe(false);
    const web = only({ web: true });
    expect(isShown('upgrade_web_title', web)).toBe(true);
    expect(isShown('upgrade_crypto_title_pay', web)).toBe(false);
    const voucher = only({ voucher: true });
    expect(isShown('upgrade_voucher_title', voucher)).toBe(true);
    expect(isShown('upgrade_web_title', voucher)).toBe(false);
  });

  it('shows nothing gated without a payment identity, even with every flag on', () => {
    const shown = shownStrings(render({ crypto: true, voucher: true, web: true, payment: null }));
    expect(gatedKeys.filter((key) => isShown(key, shown))).toEqual([]);
  });
});

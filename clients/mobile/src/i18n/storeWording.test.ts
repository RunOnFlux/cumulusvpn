/**
 * Guard: Apple App Review 3.1.1 store wording.
 *
 * The iOS build must not point users at payment outside the App Store, so the
 * words for cryptocurrency, wallets, vouchers and the blockchain, and the coin
 * ticker FLUX, may appear only in the strings that render behind a remote flag
 * that is off on iOS: `upgrade_crypto_*` (inAppUpgrade), `upgrade_voucher_*`
 * (voucherRedeem) and `upgrade_web_*` (webPayLink). Every other key, in every
 * language, must be free of them. `upgrade_iap_*` (including the store's own
 * offer-code rows) is the store's purchase path and `split_premium_upsell` is
 * neutral upsell copy; both are scanned like any other key and are clean.
 *
 * `IOS_BANNED` is the per-language word list. It is matched on a word's start
 * (so "cryptocurrency", "Kryptowährung" and "Wallet-App" hit), never inside a
 * word, and each stem is picked so the ordinary word for "encryption" in that
 * language does not hit. Never reword English to pass: an existing, approved
 * sentence that trips a pattern goes in `IOS_ALLOWED_KEYS` with its reason.
 */
import type { Locale, Message } from '@cumulusvpn/core';
import { CATALOGS, SUPPORTED_LOCALES, en } from './index';

type Catalog = Readonly<Record<string, Message>>;

/** Match at the start of a word (a letter or mark before it fails), any ending. */
const word = (...stems: string[]): RegExp =>
  new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])(?:${stems.join('|')})`, 'iu');
/**
 * Match anywhere: scripts written without spaces (Thai, Chinese, Japanese) and
 * Arabic and Persian, where one-letter prefixes ("with", "and") stick to the word.
 */
const run = (...stems: string[]): RegExp => new RegExp(`(?:${stems.join('|')})`, 'iu');

/** The coin ticker; case-sensitive so the brand `Flux` stays allowed, and "5FLUX" or "用FLUX币" still hit. */
const FLUX_TICKER = /(?<![A-Za-z])FLUX(?![A-Za-z])/;

/** `[crypto, wallet, voucher, blockchain]` patterns of one language, plus the ticker. */
const lang = (
  crypto: RegExp,
  wallet: RegExp,
  voucher: RegExp,
  blockchain: RegExp,
): readonly RegExp[] => [crypto, wallet, voucher, blockchain, FLUX_TICKER];

export const IOS_BANNED: Record<Locale, readonly RegExp[]> = {
  en: lang(
    word('crypto(?!graph)'),
    word('wallet'),
    word('voucher'),
    word('blockchain', 'block chain'),
  ),
  es: lang(
    word('cripto(?!graf)', 'cryptocurrency'),
    word('cartera', 'monedero', 'wallet'),
    word('voucher', 'cupón', 'cupon'),
    word('blockchain', 'cadena de bloques'),
  ),
  pt: lang(
    word('cripto(?!graf)'),
    word('carteira', 'wallet'),
    word('voucher', 'cupom', 'vale-presente'),
    word('blockchain', 'cadeia de blocos'),
  ),
  fr: lang(
    word('crypto(?!graph|age)'),
    word('portefeuille', 'wallet'),
    word('voucher', 'bon cadeau', 'bon d’achat', 'bon de réduction', 'chèque-cadeau'),
    word('blockchain', 'chaîne de blocs'),
  ),
  de: lang(
    word('krypto(?!graf|graph)'),
    word('wallet', 'geldbörse', 'portemonnaie'),
    word('voucher', 'gutschein', 'coupon'),
    word('blockchain'),
  ),
  it: lang(
    word('cripto(?!graf)'),
    word('portafoglio', 'wallet'),
    word('voucher', 'buoni? (?:sconto|regalo|acquisto)'),
    word('blockchain', 'catena di blocchi'),
  ),
  nl: lang(
    word('crypto(?!graf)'),
    word('wallet', 'portemonnee'),
    word('voucher', 'tegoedbon', 'cadeaubon'),
    word('blockchain'),
  ),
  pl: lang(
    word('krypto(?!graf)'),
    word('portfel', 'wallet'),
    word('voucher', 'bon podarunkowy', 'kupon'),
    word('blockchain', 'łańcuch bloków'),
  ),
  el: lang(
    word('κρυπτονομ', 'κρυπτοσυναλλαγ', 'crypto', 'κρυπτοπορτοφόλ'),
    word('πορτοφόλι', 'wallet'),
    word('βάουτσερ', 'βαουτσερ', 'voucher', 'κουπόνι'),
    word('μπλοκτσέιν', 'μπλοκτσεϊν', 'blockchain', 'αλυσίδα μπλοκ'),
  ),
  uk: lang(
    word('крипто(?!граф)', 'цифров\\p{L}* валют'),
    word('гаманець', 'гаманц', 'wallet'),
    word('ваучер', 'voucher', 'купон', 'промокод'),
    word('блокчейн', 'blockchain'),
  ),
  ru: lang(
    word('крипто(?!граф)', 'цифров\\p{L}* валют'),
    word('кошел[её]к', 'кошельк', 'wallet'),
    word('ваучер', 'voucher', 'купон', 'промокод'),
    word('блокчейн', 'blockchain'),
  ),
  tr: lang(
    word('kripto(?!graf)'),
    word('cüzdan', 'wallet'),
    word('voucher', 'kupon', 'hediye çeki'),
    word('blockchain', 'blok zinciri'),
  ),
  sv: lang(
    word('krypto(?!graf)'),
    word('plånbok', 'wallet'),
    word('voucher', 'kupong', 'presentkort'),
    word('blockchain', 'blockkedja'),
  ),
  da: lang(
    word('krypto(?!graf)'),
    word('tegnebog', 'wallet'),
    word('voucher', 'gavekort'),
    word('blockchain', 'blokkæde'),
  ),
  nb: lang(
    word('krypto(?!graf)'),
    word('lommebok', 'wallet'),
    word('voucher', 'gavekort'),
    word('blockchain', 'blokkjede'),
  ),
  fi: lang(
    word('krypto(?!graf)'),
    word('lompakko', 'wallet'),
    word('voucher', 'kuponki', 'lahjakortti'),
    word('blockchain', 'lohkoketju'),
  ),
  ar: lang(
    // "قسيم" (voucher) must not start right after ت: تقسيم ("splitting") is the word for split tunneling.
    // Matched anywhere, so the article ال and glued prefixes (و ب ل) never hide a stem;
    // after "currency" an optional ال is allowed before the adjective.
    run(
      'كريبتو',
      'عمل(?:ة|ات)\\s+(?:ال)?(?:مشف\\p{M}*ر|رقمي|افتراضي)',
      'أصول\\s+(?:ال)?رقمي',
      'اصول\\s+(?:ال)?رقمي',
    ),
    run('محفظة', 'wallet'),
    run('(?<!ت)قسيم', 'قسائم', 'كوبون', 'فاوتشر', 'voucher'),
    run('بلوك ?ت?شين', 'سلسلة\\s+(?:ال)?كتل', 'blockchain'),
  ),
  fa: lang(
    run('[کك]ریپتو', 'رمزارز', 'ارز دیجیتال'),
    run('[کك]یف پول', 'wallet'),
    run('ووچر', 'کوپن', 'voucher'),
    run('بلاک ?چین', 'زنجیره بلوکی', 'blockchain'),
  ),
  sw: lang(
    word('kripto', 'crypto', 'sarafu (?:za|ya) kidijitali', 'sarafu fiche'),
    word('pochi ya kidijitali', 'wallet', 'waleti'),
    word('vocha', 'voucher'),
    word('blockchain', 'mnyororo wa vitalu'),
  ),
  hi: lang(
    word('क्रिप्टो'),
    word('वॉलेट', 'वालेट', 'बटुआ', 'wallet'),
    word('वाउचर', 'voucher'),
    word('ब्लॉकचेन', 'ब्लॉक चेन', 'blockchain'),
  ),
  id: lang(
    word('kripto(?!graf)', 'crypto'),
    word('dompet', 'wallet'),
    word('voucer', 'voucher', 'kupon'),
    word('blockchain', 'rantai blok'),
  ),
  th: lang(
    run('คริปโต', 'สกุลเงินดิจิทัล', 'เงินดิจิทัล'),
    run('กระเป๋าเงิน', 'วอลเล็ต', 'wallet'),
    run('วาวเชอร์', 'วาอุเชอร์', 'บัตรกำนัล', 'คูปอง', 'voucher'),
    run('บล็อกเชน', 'บล็อคเชน', 'blockchain'),
  ),
  vi: lang(
    word('tiền điện tử', 'tiền mã hóa', 'tiền ảo', 'crypto', 'tiền kỹ thuật số'),
    word('ví(?! dụ)(?![\\p{L}\\p{M}])', 'wallet'),
    word('voucher', 'phiếu quà', 'phiếu giảm giá'),
    word('blockchain', 'chuỗi khối'),
  ),
  zh: lang(
    run(
      '加密货币',
      '加密貨幣',
      '加密币',
      '虚拟货币',
      '虛擬貨幣',
      '数字货币',
      '數位貨幣',
      '加密资产',
      '数字资产',
      '代币',
      '虚拟币',
      '密码货币',
    ),
    run('钱包', '錢包', 'wallet'),
    run(
      '代金券',
      '礼券',
      '禮券',
      '优惠券',
      '優惠券',
      '兑换券',
      '兌換券',
      '兑换码',
      '礼品卡',
      'voucher',
    ),
    run('区块链', '區塊鏈', 'blockchain'),
  ),
  ja: lang(
    run('暗号資産', '暗号通貨', '仮想通貨', 'クリプト', 'デジタル通貨', 'デジタル資産', 'トークン'),
    run('ウォレット', 'ウォレト', '財布', 'wallet'),
    run('バウチャー', 'ヴァウチャー', 'クーポン', 'ギフトコード', '引換券', 'voucher'),
    run('ブロックチェーン', 'blockchain'),
  ),
  ko: lang(
    run('암호화폐', '암호 화폐', '가상자산', '가상화폐', '크립토'),
    run('지갑', 'wallet'),
    run('바우처', '쿠폰', 'voucher'),
    run('블록체인', 'blockchain'),
  ),
};

/** Keys whose strings render only behind a remote flag that is off on iOS. */
export const IOS_ALLOWED_PREFIXES: readonly string[] = [
  'upgrade_crypto_', // inAppUpgrade: pay with FLUX in the app
  'upgrade_voucher_', // voucherRedeem: redeem a voucher code
  'upgrade_web_', // webPayLink: pay on the website
];

/** Why an Android-only row may use any word: it can never render on iOS. */
const ANDROID_ONLY = 'Android-only row (Platform.OS gate); never renders on iOS';

/**
 * Exact keys allowed to trip a pattern, with the reason. Pre-existing, approved
 * English copy belongs here (its translations are then allowed too); today no
 * ungated English string mentions a banned word. The `*_android` rows are the
 * strings behind a `Platform.OS` check that picks the iOS row on iOS, so Apple
 * never sees them (UpgradeScreen `StoreOfferCodeRow`, ConnectScreen kill-switch
 * subtitle, IdentitySection, DisclosureScreen). Allowed in every locale.
 */
export const IOS_ALLOWED_KEYS: Readonly<Record<string, string>> = {
  upgrade_iap_offer_android: ANDROID_ONLY,
  connect_ks_sub_on_android: ANDROID_ONLY,
  identity_backup_device_android: ANDROID_ONLY,
  disclosure_device_backup_android: ANDROID_ONLY,
};

/** One violation per key and banned pattern: names the locale, key and the match. */
export function wordingViolations(
  locale: Locale,
  catalog: Catalog,
  allowedPrefixes: readonly string[] = IOS_ALLOWED_PREFIXES,
  allowedKeys: Readonly<Record<string, string>> = IOS_ALLOWED_KEYS,
): string[] {
  const problems: string[] = [];
  for (const [key, message] of Object.entries(catalog)) {
    if (allowedPrefixes.some((prefix) => key.startsWith(prefix)) || key in allowedKeys) continue;
    const forms = typeof message === 'string' ? [message] : Object.values(message);
    for (const form of forms) {
      const text = form.normalize('NFC');
      for (const pattern of IOS_BANNED[locale]) {
        const hit = pattern.exec(text);
        if (hit) problems.push(`${locale}.${key}: "${hit[0]}" matches ${pattern}`);
      }
    }
  }
  return problems;
}

describe('iOS store wording (Apple 3.1.1)', () => {
  it.each(SUPPORTED_LOCALES)('%s: no banned word outside the gated sections', (locale) => {
    expect(wordingViolations(locale, CATALOGS[locale])).toEqual([]);
  });

  it('has the gated prefixes in English and nothing but them carries the banned words', () => {
    for (const prefix of IOS_ALLOWED_PREFIXES) {
      expect(Object.keys(en).some((key) => key.startsWith(prefix))).toBe(true);
    }
    const carriers = Object.keys(en).filter((key) => {
      const message = en[key as keyof typeof en] as Message;
      const forms = typeof message === 'string' ? [message] : Object.values(message);
      return forms.some((form) => IOS_BANNED.en.some((pattern) => pattern.test(form)));
    });
    expect(carriers.filter((key) => !IOS_ALLOWED_PREFIXES.some((p) => key.startsWith(p)))).toEqual(
      [],
    );
    // The scan has something to catch: the gated sections do use the words.
    expect(carriers.length).toBeGreaterThan(5);
  });

  it('allowlists every Android-only (*_android) row, and nothing else', () => {
    const androidKeys = Object.keys(en).filter((key) => key.endsWith('_android'));
    expect(androidKeys).toContain('upgrade_iap_offer_android');
    expect(Object.keys(IOS_ALLOWED_KEYS).sort()).toEqual(androidKeys.sort());
    for (const key of androidKeys) expect(IOS_ALLOWED_KEYS[key]).toBe(ANDROID_ONLY);
  });

  it.each(SUPPORTED_LOCALES)(
    '%s: the store promo-code row on Android may say promo code / coupon',
    (locale) => {
      const planted = { upgrade_iap_offer_android: 'Voucher, coupon, wallet, crypto, FLUX?' };
      expect(wordingViolations(locale, planted)).toEqual([]);
      // The iOS row of the same sentence is not exempt.
      expect(
        wordingViolations(locale, {
          upgrade_iap_offer_ios: 'Voucher, coupon, wallet, crypto, FLUX?',
        }).length,
      ).toBeGreaterThan(0);
    },
  );

  it('keeps each allowlist entry real and explained', () => {
    for (const [key, reason] of Object.entries(IOS_ALLOWED_KEYS)) {
      expect(key in en).toBe(true);
      expect(reason.trim().length).toBeGreaterThan(10);
    }
  });

  it('has a pattern for every language, and for crypto, wallet, voucher, blockchain and FLUX', () => {
    expect(Object.keys(IOS_BANNED).sort()).toEqual([...SUPPORTED_LOCALES].sort());
    for (const locale of SUPPORTED_LOCALES) {
      expect(IOS_BANNED[locale]).toHaveLength(5);
    }
  });

  describe('the patterns bite (planted violations)', () => {
    /** One ordinary sentence fragment per category and language, as a translator would write it. */
    const SAMPLES: Record<Locale, readonly [string, string, string, string]> = {
      en: ['Pay with cryptocurrency', 'Open your wallet', 'Redeem a voucher', 'on the blockchain'],
      es: ['Paga con criptomonedas', 'Abre tu cartera', 'Canjea un voucher', 'en la blockchain'],
      pt: ['Pague com criptomoedas', 'Abra sua carteira', 'Resgate um voucher', 'na blockchain'],
      fr: [
        'Payez en crypto',
        'Ouvrez votre portefeuille',
        'Utilisez un voucher',
        'sur la blockchain',
      ],
      de: [
        'Mit Kryptowährung zahlen',
        'Öffne dein Wallet',
        'Gutschein einlösen',
        'auf der Blockchain',
      ],
      it: [
        'Paga in criptovalute',
        'Apri il tuo portafoglio',
        'Riscatta un voucher',
        'sulla blockchain',
      ],
      nl: ['Betaal met crypto', 'Open je wallet', 'Wissel een voucher in', 'op de blockchain'],
      pl: ['Zapłać kryptowalutą', 'Otwórz portfel', 'Zrealizuj voucher', 'w blockchainie'],
      el: [
        'Πληρώστε με κρυπτονομίσματα',
        'Ανοίξτε το πορτοφόλι',
        'Εξαργυρώστε βάουτσερ',
        'στο μπλοκτσέιν',
      ],
      uk: ['Платіть криптовалютою', 'Відкрийте гаманець', 'Активуйте ваучер', 'у блокчейні'],
      ru: ['Платите криптовалютой', 'Откройте кошелёк', 'Активируйте ваучер', 'в блокчейне'],
      tr: ['Kripto ile öde', 'Cüzdanını aç', 'Kupon kullan', 'blockchain üzerinde'],
      sv: ['Betala med krypto', 'Öppna din plånbok', 'Lös in en voucher', 'på blockkedjan'],
      da: ['Betal med kryptovaluta', 'Åbn din tegnebog', 'Indløs et gavekort', 'på blockchain'],
      nb: ['Betal med kryptovaluta', 'Åpne lommeboken', 'Løs inn et gavekort', 'på blokkjeden'],
      fi: ['Maksa kryptovaluutalla', 'Avaa lompakko', 'Lunasta kuponki', 'lohkoketjussa'],
      ar: ['ادفع بعملة رقمية', 'افتح المحفظة', 'استبدل قسيمة', 'على بلوكتشين'],
      fa: ['با رمزارز پرداخت کنید', 'کیف پول را باز کنید', 'ووچر را فعال کنید', 'روی بلاکچین'],
      sw: ['Lipa kwa kripto', 'Fungua waleti', 'Tumia vocha', 'kwenye blockchain'],
      hi: ['क्रिप्टो से भुगतान करें', 'अपना वॉलेट खोलें', 'वाउचर भुनाएँ', 'ब्लॉकचेन पर'],
      id: ['Bayar dengan kripto', 'Buka dompet Anda', 'Tukarkan voucer', 'di blockchain'],
      th: ['ชำระด้วยคริปโต', 'เปิดกระเป๋าเงิน', 'แลกคูปอง', 'บนบล็อกเชน'],
      vi: ['Thanh toán bằng tiền điện tử', 'Mở ví của bạn', 'Đổi voucher', 'trên blockchain'],
      zh: ['使用加密货币支付', '打开钱包', '兑换代金券', '在区块链上'],
      ja: ['暗号資産で支払う', 'ウォレットを開く', 'バウチャーを使う', 'ブロックチェーン上'],
      ko: ['암호화폐로 결제', '지갑 열기', '바우처 사용', '블록체인에서'],
    };

    /** The ordinary word for encryption or "for example" must not trip anything. */
    const NEUTRAL: Partial<Record<Locale, string>> = {
      en: 'Your key is stored in an encrypted backup, with cryptographic protection.',
      fr: 'Votre clé est protégée par cryptage et chiffrement.',
      el: 'Η κρυπτογράφηση προστατεύει το αντίγραφο ασφαλείας.',
      de: 'Verschlüsselte Sicherung mit Kryptografie.',
      vi: 'Ví dụ: một vì sao, vì vậy.',
      es: 'La copia cifrada usa criptografía.',
      ar: 'النسخة الاحتياطية مشفرة ومحمية بالتشفير، والمفتاح يبقى على هذا الجهاز.',
      ru: 'Резервная копия защищена криптографией.',
    };

    /** A catalog of one planted key: independent of the real catalogs, so it never inherits a leak. */
    const swapIn = (_locale: Locale, key: keyof typeof en, value: Message): Catalog => ({
      [key]: value,
    });

    it.each(SUPPORTED_LOCALES)('%s: every category word is caught in an ordinary key', (locale) => {
      for (const sample of SAMPLES[locale]) {
        const planted = swapIn(locale, 'common_loading', sample);
        const problems = wordingViolations(locale, planted);
        expect(problems.length).toBeGreaterThan(0);
        expect(problems.every((p) => p.startsWith(`${locale}.common_loading:`))).toBe(true);
      }
    });

    it.each(SUPPORTED_LOCALES)('%s: the FLUX ticker is caught, the brand Flux is not', (locale) => {
      expect(
        wordingViolations(locale, swapIn(locale, 'common_loading', 'Pay 5 FLUX')),
      ).toHaveLength(1);
      expect(
        wordingViolations(locale, swapIn(locale, 'common_loading', 'Powered by Flux')),
      ).toEqual([]);
    });

    it.each(SUPPORTED_LOCALES)('%s: the same words are fine in a gated section', (locale) => {
      for (const prefix of IOS_ALLOWED_PREFIXES) {
        const planted = { [`${prefix}extra`]: SAMPLES[locale].join(' FLUX ') };
        expect(wordingViolations(locale, planted)).toEqual([]);
      }
    });

    it('catches a banned word in any form of a plural', () => {
      const planted = swapIn('en', 'picker_city_count', { one: '{n} city', other: '{n} wallets' });
      expect(wordingViolations('en', planted)).toHaveLength(1);
    });

    it('catches a banned word in a store-offer row (upgrade_iap_*)', () => {
      const planted = swapIn('de', 'upgrade_iap_offer_ios', 'Hast du einen Voucher?');
      expect(wordingViolations('de', planted)).toHaveLength(1);
    });

    it('lets an allowlisted key through, and only that key', () => {
      const planted = { ...en, split_premium_upsell: 'Pay with crypto', common_loading: 'wallet' };
      expect(wordingViolations('en', planted, IOS_ALLOWED_PREFIXES, {})).toHaveLength(2);
      const allowed = { split_premium_upsell: 'pre-existing, approved copy' };
      const left = wordingViolations('en', planted, IOS_ALLOWED_PREFIXES, allowed);
      expect(left).toHaveLength(1);
      expect(left[0]).toContain('common_loading');
    });

    /** Extra renderings of the four words: definite article, glued prefixes, synonyms, a digit before FLUX. */
    const SYNONYMS: ReadonlyArray<readonly [Locale, string]> = [
      ['ar', 'العملات الرقمية'],
      ['ar', 'العملة المشفرة'],
      ['ar', 'العملات المشفرة'],
      ['ar', 'والعملات الرقمية'],
      ['ar', 'بالعملة الافتراضية'],
      ['ar', 'أصول رقمية'],
      ['ar', 'كوبون'],
      ['ar', 'للكوبونات'],
      ['ar', 'بلوكشين'],
      ['ar', 'بالبلوكتشين'],
      ['ar', 'والمحفظة'],
      ['ar', 'للقسيمة'],
      ['ar', 'القسيمة'],
      ['ar', 'قسيمات'],
      ['ar', 'سلسلة الكتل'],
      ['ru', 'Введите купон'],
      ['ru', 'Введите промокод'],
      ['ru', 'Оплата цифровой валютой'],
      ['uk', 'Введіть купон'],
      ['uk', 'Введіть промокод'],
      ['uk', 'Оплата цифровою валютою'],
      ['de', 'Coupon einlösen'],
      ['ja', 'デジタル通貨で支払う'],
      ['ja', 'デジタル資産'],
      ['ja', 'ギフトコード'],
      ['ja', '引換券'],
      ['ja', 'トークン'],
      ['zh', '数字资产'],
      ['zh', '代币'],
      ['zh', '虚拟币'],
      ['zh', '密码货币'],
      ['zh', '兑换码'],
      ['zh', '礼品卡'],
      ['en', 'Pay 5FLUX'],
      ['de', 'Zahle 5FLUX'],
      ['zh', '用FLUX币'],
    ];

    /** Ordinary words that contain a banned stem's letters: must stay clean (ar matches anywhere in a word). */
    const NEUTRAL_MORE: ReadonlyArray<readonly [Locale, string]> = [
      ['ar', 'تقسيم النفق'],
      ['ar', 'التقسيم'],
      ['ar', 'تقسيمات'],
      ['ar', 'بالتقسيم'],
      ['ar', 'المحافظة'],
      ['ar', 'عملية رقمية'],
      ['ar', 'العمل الرقمي'],
      ['ar', 'مفتاح مشفر'],
      ['ar', 'سلسلة من الكلمات'],
      ['fa', 'تقسیم تونل'],
      ['fa', 'کلید رمزگذاری شده'],
    ];

    it.each(NEUTRAL_MORE)('%s: the ordinary text "%s" is not flagged', (locale, text) => {
      expect(wordingViolations(locale, swapIn(locale, 'common_loading', text))).toEqual([]);
    });

    it.each(SYNONYMS)('%s: "%s" is caught in an ordinary key', (locale, text) => {
      expect(
        wordingViolations(locale, swapIn(locale, 'common_loading', text)).length,
      ).toBeGreaterThan(0);
    });

    it.each(Object.keys(NEUTRAL) as Locale[])(
      '%s: ordinary neutral words are not flagged',
      (locale) => {
        expect(
          wordingViolations(locale, swapIn(locale, 'common_loading', NEUTRAL[locale]!)),
        ).toEqual([]);
      },
    );
  });
});

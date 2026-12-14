/**
 * Per-language lists of the words Apple's review (3.1.1) must not find in iOS
 * store text: cryptocurrency, wallet, voucher, blockchain, and the coin ticker
 * FLUX. Shared by `storeWording.test.ts` (the app catalogs) and
 * `storeListings.test.ts` (the store listing JSON in `store/listings/`).
 *
 * Each list is matched on a word's start (so "cryptocurrency", "Kryptowährung"
 * and "Wallet-App" hit), never inside a word, and each stem is picked so the
 * ordinary word for "encryption" in that language does not hit.
 *
 * `freeWord(locale)` is the word the app catalog uses for the free plan
 * (`tier_free`), for the check that iOS screenshot captions never say "free".
 */
import type { Locale } from '@cumulusvpn/core';
import { CATALOGS } from './index';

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

/**
 * The word for "free" in `locale`'s app catalog: the text of `tier_free` before
 * its " · " (or, when there is no separator, before the first digit), as a
 * pattern matched at the start of a word (anywhere, for scripts that glue
 * prefixes or have no spaces). Never empty: it throws if the catalog gives none.
 */
export function freeWord(locale: Locale): RegExp {
  const raw = CATALOGS[locale].tier_free;
  const text = (typeof raw === 'string' ? raw : (Object.values(raw)[0] ?? '')).normalize('NFC');
  const cut = text.includes(' · ') ? text.indexOf(' · ') : text.search(/\p{N}/u);
  // Strip bidi isolates and spaces around the word.
  const free = (cut < 0 ? text : text.slice(0, cut)).replace(/[⁦-⁩‎‏]/g, '').trim();
  if (!free) throw new Error(`${locale}: no free word in tier_free "${text}"`);
  const escaped = free
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    // Turkish dotted/dotless I do not fold to i under the `i` flag.
    .replace(/[İIıi]/gu, '[İIıi]');
  // Latin/Greek/Cyrillic/Indic/Hangul words with spaces between words: word start.
  // Scripts that glue prefixes (Arabic, Persian) or have no spaces (Thai, CJK): anywhere.
  return /^[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{Script=Devanagari}\p{Script=Hangul}\s]+$/u.test(
    free,
  )
    ? new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${escaped}`, 'iu')
    : new RegExp(escaped, 'iu');
}

import type { Locale } from './locales.js';

export type PluralCategory = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other';

type Rule = (n: number) => PluralCategory;

const other: Rule = () => 'other';
/** CLDR `i = 1 and v = 0` / `n = 1` for integers. */
const oneIfOne: Rule = (n) => (n === 1 ? 'one' : 'other');
/** CLDR `i = 0 or n = 1` for integers (hi, fa). */
const oneIfZeroOrOne: Rule = (n) => (n === 0 || n === 1 ? 'one' : 'other');
/** CLDR `many`: a non-zero whole multiple of one million (es, fr, it, pt). */
const isMillions = (n: number) => n !== 0 && n % 1_000_000 === 0;
const romance =
  (isOne: (n: number) => boolean): Rule =>
  (n) =>
    isOne(n) ? 'one' : isMillions(n) ? 'many' : 'other';

/** East Slavic (ru, uk): one / few / many by the last digits. */
const eastSlavic: Rule = (n) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'one';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'few';
  return 'many';
};

const polish: Rule = (n) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (n === 1) return 'one';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'few';
  return 'many';
};

const arabic: Rule = (n) => {
  if (n === 0) return 'zero';
  if (n === 1) return 'one';
  if (n === 2) return 'two';
  const m100 = n % 100;
  if (m100 >= 3 && m100 <= 10) return 'few';
  if (m100 >= 11) return 'many';
  return 'other';
};

/** CLDR integer rules, written by hand for runtimes without Intl.PluralRules. */
const RULES: Record<Locale, { rule: Rule; categories: readonly PluralCategory[] }> = {
  en: { rule: oneIfOne, categories: ['one', 'other'] },
  es: { rule: romance((n) => n === 1), categories: ['one', 'many', 'other'] },
  pt: { rule: romance((n) => n === 0 || n === 1), categories: ['one', 'many', 'other'] },
  fr: { rule: romance((n) => n === 0 || n === 1), categories: ['one', 'many', 'other'] },
  de: { rule: oneIfOne, categories: ['one', 'other'] },
  it: { rule: romance((n) => n === 1), categories: ['one', 'many', 'other'] },
  nl: { rule: oneIfOne, categories: ['one', 'other'] },
  pl: { rule: polish, categories: ['one', 'few', 'many', 'other'] },
  el: { rule: oneIfOne, categories: ['one', 'other'] },
  uk: { rule: eastSlavic, categories: ['one', 'few', 'many', 'other'] },
  ru: { rule: eastSlavic, categories: ['one', 'few', 'many', 'other'] },
  tr: { rule: oneIfOne, categories: ['one', 'other'] },
  sv: { rule: oneIfOne, categories: ['one', 'other'] },
  da: { rule: oneIfOne, categories: ['one', 'other'] },
  nb: { rule: oneIfOne, categories: ['one', 'other'] },
  fi: { rule: oneIfOne, categories: ['one', 'other'] },
  ar: { rule: arabic, categories: ['zero', 'one', 'two', 'few', 'many', 'other'] },
  fa: { rule: oneIfZeroOrOne, categories: ['one', 'other'] },
  sw: { rule: oneIfOne, categories: ['one', 'other'] },
  hi: { rule: oneIfZeroOrOne, categories: ['one', 'other'] },
  id: { rule: other, categories: ['other'] },
  th: { rule: other, categories: ['other'] },
  vi: { rule: other, categories: ['other'] },
  zh: { rule: other, categories: ['other'] },
  ja: { rule: other, categories: ['other'] },
  ko: { rule: other, categories: ['other'] },
};

/**
 * Hand-written CLDR rules for the 26 locales, for runtimes where
 * Intl.PluralRules is missing or unusable (Hermes without Intl). Integers
 * only; any non-integer is `other`.
 */
export function fallbackPluralCategory(locale: Locale, n: number): PluralCategory {
  if (!Number.isInteger(n)) {
    return 'other';
  }
  return RULES[locale].rule(Math.abs(n));
}

const intlRules = new Map<Locale, Intl.PluralRules | null>();

/** Intl.PluralRules for a locale, or null when Intl lacks it or throws. */
function intlRulesFor(locale: Locale): Intl.PluralRules | null {
  if (typeof Intl === 'undefined' || typeof Intl.PluralRules !== 'function') {
    return null;
  }
  let rules = intlRules.get(locale);
  if (rules === undefined) {
    try {
      rules = new Intl.PluralRules(locale);
    } catch {
      rules = null;
    }
    intlRules.set(locale, rules);
  }
  return rules;
}

/** CLDR plural category of `n` in `locale`; Intl when present, else the fallback table. */
export function pluralCategory(locale: Locale, n: number): PluralCategory {
  const rules = intlRulesFor(locale);
  return rules ? rules.select(n) : fallbackPluralCategory(locale, n);
}

/** The categories `locale` uses (always includes `other`). */
export function pluralCategoriesOf(locale: Locale): readonly PluralCategory[] {
  const rules = intlRulesFor(locale);
  if (rules) {
    return rules.resolvedOptions().pluralCategories as PluralCategory[];
  }
  return RULES[locale].categories;
}

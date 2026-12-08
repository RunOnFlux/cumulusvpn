export const SUPPORTED_LOCALES = [
  'en',
  'es',
  'pt',
  'fr',
  'de',
  'it',
  'nl',
  'pl',
  'el',
  'uk',
  'ru',
  'tr',
  'sv',
  'da',
  'nb',
  'fi',
  'ar',
  'fa',
  'sw',
  'hi',
  'id',
  'th',
  'vi',
  'zh',
  'ja',
  'ko',
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Locales rendered right-to-left (`<html dir="rtl">`). */
export const RTL_LOCALES: readonly Locale[] = ['ar', 'fa'];

/** Endonyms for the header switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  nl: 'Nederlands',
  pl: 'Polski',
  el: 'Ελληνικά',
  uk: 'Українська',
  ru: 'Русский',
  tr: 'Türkçe',
  sv: 'Svenska',
  da: 'Dansk',
  nb: 'Norsk',
  fi: 'Suomi',
  ar: 'العربية',
  fa: 'فارسی',
  sw: 'Kiswahili',
  hi: 'हिन्दी',
  id: 'Bahasa Indonesia',
  th: 'ไทย',
  vi: 'Tiếng Việt',
  zh: '中文',
  ja: '日本語',
  ko: '한국어',
};

// Codes some engines still report: ISO 639-1 changed id/he/yi; Norwegian
// macrolanguage `no` (and Nynorsk) map to our Bokmål catalog.
const LEGACY_ALIASES: Record<string, Locale> = { no: 'nb', nn: 'nb', in: 'id' };

export function isLocale(v: unknown): v is Locale {
  return typeof v === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(v);
}

/** First supported match from BCP-47 tags: exact, then prefix, then alias. */
export function detectLocale(languages: readonly string[]): Locale {
  for (const tag of languages) {
    const lower = tag.toLowerCase();
    if (isLocale(lower)) {
      return lower;
    }
    const prefix = lower.split('-')[0]!;
    if (isLocale(prefix)) {
      return prefix;
    }
    const alias = LEGACY_ALIASES[prefix];
    if (alias) {
      return alias;
    }
  }
  return 'en';
}

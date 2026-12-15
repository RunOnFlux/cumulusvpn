/**
 * Validator for the store listing text in `store/listings/<locale>.json`: the
 * single source for the Play and App Store listings and for the screenshot
 * captions. Checks the stores' limits, the Apple wording rules (3.1.1 banned
 * words, 2.3.7 no "free"/price in iOS captions), the keyword format and the
 * brand lines, per locale.
 */
import type { Locale } from '@cumulusvpn/core';
import { CATALOGS, SUPPORTED_LOCALES } from './index';
import { IOS_BANNED, freeWord } from './storeBanned';

// The app's tsconfig has no Node types (see appLocaleLists.test.ts); jest provides these.
declare const __dirname: string;
const fs = jest.requireActual('fs') as {
  existsSync(file: string): boolean;
  readdirSync(dir: string): string[];
  readFileSync(file: string, encoding: 'utf8'): string;
};
const path = jest.requireActual('path') as {
  resolve(...parts: string[]): string;
  join(...parts: string[]): string;
};

const LISTINGS_DIR = path.resolve(__dirname, '../../../../store/listings');

interface Caption {
  label: string;
  headline: string;
}
interface Listing {
  locale: Locale;
  play: {
    code: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    whatsNew: string;
  };
  appStore: null | {
    code: string;
    name: string;
    subtitle: string;
    promotionalText: string;
    keywords: string;
    description: string;
    whatsNew: string;
  };
  screenshots: Record<string, Caption>;
}

const PLAY_SCREENS = [
  'connect',
  'privacy',
  'countries',
  'tier',
  'killswitch',
  'multihop',
  'dns',
  'brand',
];
/** The screens a caption of which reaches the App Store (no `tier`, no `dns`). */
const IOS_SCREENS = ['connect', 'privacy', 'countries', 'killswitch', 'multihop', 'brand'];
const NO_APP_STORE: readonly Locale[] = ['fa', 'sw'];

const PLAY_CODES: Record<Locale, string> = {
  ar: 'ar',
  da: 'da-DK',
  de: 'de-DE',
  el: 'el-GR',
  en: 'en-US',
  es: 'es-419',
  fa: 'fa',
  fi: 'fi-FI',
  fr: 'fr-FR',
  hi: 'hi-IN',
  id: 'id',
  it: 'it-IT',
  ja: 'ja-JP',
  ko: 'ko-KR',
  nb: 'no-NO',
  nl: 'nl-NL',
  pl: 'pl-PL',
  pt: 'pt-BR',
  ru: 'ru-RU',
  sv: 'sv-SE',
  sw: 'sw',
  th: 'th',
  tr: 'tr-TR',
  uk: 'uk',
  vi: 'vi',
  zh: 'zh-CN',
};
const APP_STORE_CODES: Partial<Record<Locale, string>> = {
  ar: 'ar-SA',
  da: 'da',
  de: 'de-DE',
  el: 'el',
  en: 'en-US',
  es: 'es-MX',
  fi: 'fi',
  fr: 'fr-FR',
  hi: 'hi',
  id: 'id',
  it: 'it',
  ja: 'ja',
  ko: 'ko',
  nb: 'no',
  nl: 'nl-NL',
  pl: 'pl',
  pt: 'pt-BR',
  ru: 'ru',
  sv: 'sv',
  th: 'th',
  tr: 'tr',
  uk: 'uk',
  vi: 'vi',
  zh: 'zh-Hans',
};

/** Characters as a store counts them: code points. */
const len = (s: string): number => [...s].length;

/** The trademark line closes the text: the last blank-line separated paragraph. */
const lastParagraph = (text: string): string =>
  text
    .trim()
    .split(/\n\s*\n/)
    .pop()
    ?.trim() ?? '';

const KEYWORDS = /^[^,\s][^,]*(,[^,\s][^,]*)*$/;

const files = fs.existsSync(LISTINGS_DIR)
  ? fs
      .readdirSync(LISTINGS_DIR)
      .filter((f) => f.endsWith('.json'))
      .sort()
  : [];
const load = (file: string): Listing =>
  JSON.parse(fs.readFileSync(path.join(LISTINGS_DIR, file), 'utf8')) as Listing;

describe('store listings: set of files', () => {
  it('has the English source', () => {
    expect(files).toContain('en.json');
  });

  it('names every file after its locale, and only for supported locales', () => {
    for (const file of files) {
      const listing = load(file);
      expect(SUPPORTED_LOCALES).toContain(listing.locale);
      expect(file).toBe(`${listing.locale}.json`);
    }
  });

  // Switched on in Task 4, when all 25 translations exist.
  it('has a file for every supported locale', () => {
    expect(files.map((f) => f.replace(/\.json$/, '')).sort()).toEqual(
      [...SUPPORTED_LOCALES].sort(),
    );
  });
});

describe('freeWord (from the app catalog)', () => {
  it.each(SUPPORTED_LOCALES)(
    '%s: yields a non-empty pattern that finds the catalog word',
    (locale) => {
      const pattern = freeWord(locale);
      expect(pattern.source.length).toBeGreaterThan(0);
      const tier = CATALOGS[locale].tier_free as string;
      expect(pattern.test(tier)).toBe(true);
      // The pattern is the word, not the whole pill: the speed is not part of it.
      expect(pattern.source).not.toMatch(/\d/);
    },
  );

  it('matches at the start of a word only, case-insensitively', () => {
    expect(freeWord('en').test('Free plan')).toBe(true);
    expect(freeWord('en').test('carefree')).toBe(false);
    expect(freeWord('tr').test('Ücretsiz plan')).toBe(true);
  });
});

describe.each<string>(files)('store listing %s', (file) => {
  const listing = load(file);
  const { locale, play, appStore, screenshots } = listing;
  const caption = (key: string): Caption => {
    const found = screenshots[key];
    if (!found) throw new Error(`${file}: no screenshot caption "${key}"`);
    return found;
  };

  it('is for a supported locale, in a file of that name', () => {
    expect(SUPPORTED_LOCALES).toContain(locale);
    expect(file).toBe(`${locale}.json`);
  });

  it('has Play for every locale and App Store for all but fa and sw', () => {
    expect(play).toBeTruthy();
    if (NO_APP_STORE.includes(locale)) expect(appStore).toBeNull();
    else expect(appStore).not.toBeNull();
  });

  it('uses the store language codes', () => {
    expect(play.code).toBe(PLAY_CODES[locale]);
    if (appStore) expect(appStore.code).toBe(APP_STORE_CODES[locale]);
  });

  it('keeps Play text within the limits', () => {
    const limits = { title: 30, shortDescription: 80, fullDescription: 4000, whatsNew: 500 };
    for (const [field, max] of Object.entries(limits)) {
      const value = play[field as keyof typeof limits];
      expect(value.trim()).not.toBe('');
      expect({ field, length: len(value) <= max }).toEqual({ field, length: true });
    }
  });

  it('keeps App Store text within the limits', () => {
    if (!appStore) return;
    const limits = {
      name: 30,
      subtitle: 30,
      promotionalText: 170,
      keywords: 100,
      description: 4000,
      whatsNew: 4000,
    };
    for (const [field, max] of Object.entries(limits)) {
      const value = appStore[field as keyof typeof limits];
      expect(value.trim()).not.toBe('');
      expect({ field, length: len(value) <= max }).toEqual({ field, length: true });
    }
  });

  it('has keywords with no space after a comma, no empty token and no duplicate', () => {
    if (!appStore) return;
    expect(appStore.keywords).toMatch(KEYWORDS);
    const tokens = appStore.keywords.split(',').map((t) => t.toLowerCase());
    expect(tokens.filter((t, i) => tokens.indexOf(t) !== i)).toEqual([]);
  });

  it('carries the brand in the title and name, and the WireGuard trademark line closing both descriptions', () => {
    expect(play.title).toContain('CumulusVPN');
    expect(lastParagraph(play.fullDescription)).toContain('WireGuard');
    if (appStore) {
      expect(appStore.name).toContain('CumulusVPN');
      expect(lastParagraph(appStore.description)).toContain('WireGuard');
    }
  });

  it('has no Apple-banned word in any App Store field', () => {
    if (!appStore) return;
    const { code, ...text } = appStore;
    expect(code).toBeTruthy();
    const hits: string[] = [];
    for (const [field, value] of Object.entries(text)) {
      for (const pattern of IOS_BANNED[locale]) {
        const m = pattern.exec(value.normalize('NFC'));
        if (m) hits.push(`${field}: "${m[0]}" matches ${pattern}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it('has every screen with a label and a headline', () => {
    expect(Object.keys(screenshots).sort()).toEqual([...PLAY_SCREENS].sort());
    for (const key of PLAY_SCREENS) {
      expect(caption(key).label.trim()).not.toBe('');
      expect(caption(key).headline.trim()).not.toBe('');
    }
  });

  it('keeps headlines to two lines', () => {
    for (const key of PLAY_SCREENS) {
      const lines = caption(key).headline.split('\n');
      expect(lines.length).toBeGreaterThanOrEqual(1);
      expect(lines.length).toBeLessThanOrEqual(2);
      expect(lines.every((l) => l.trim() !== '')).toBe(true);
    }
  });

  it('upper-cases labels where the script has case', () => {
    for (const key of PLAY_SCREENS) {
      const { label } = caption(key);
      // Locale rules (Turkish İ) or plain upper case: Latin product terms like
      // KILL SWITCH stay as the app writes them, not KİLL SWİTCH.
      const upper = [label.toLocaleUpperCase(locale), label.toUpperCase()];
      expect({ key, upper: upper.includes(label) }).toEqual({ key, upper: true });
    }
  });

  it('has iOS captions with no banned word, no "free" and no number', () => {
    if (!appStore) return;
    const free = freeWord(locale);
    const problems: string[] = [];
    for (const key of IOS_SCREENS) {
      const { label, headline } = caption(key);
      for (const [part, value] of [
        ['label', label],
        ['headline', headline],
      ] as const) {
        const text = value.normalize('NFC');
        for (const pattern of IOS_BANNED[locale]) {
          const m = pattern.exec(text);
          if (m) problems.push(`${key}.${part}: banned "${m[0]}"`);
        }
        if (free.test(text)) problems.push(`${key}.${part}: "free" word in "${value}"`);
        if (/\p{N}/u.test(text)) problems.push(`${key}.${part}: digit in "${value}"`);
      }
    }
    expect(problems).toEqual([]);
  });
});

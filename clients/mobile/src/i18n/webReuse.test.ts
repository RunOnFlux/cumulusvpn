/**
 * Guard: a translated mobile string whose English text is word for word an
 * English web string must reuse that web translation (tier names, "Connect",
 * "Copy", "Kill switch", ...), so the app and the website say the same thing.
 *
 * Skipped for locales still in `STUB_LOCALES` (their catalog is English). The
 * web catalogs are loaded at run time only (`jest.requireActual`), so the
 * mobile `tsc` build never pulls web sources in.
 *
 * When one English text appears under several web keys with different
 * translations, any of them is accepted. A mobile key that has a deliberate
 * reason to differ from the web wording goes in `WEB_REUSE_EXEMPT`.
 */
import type { Locale, Message } from '@cumulusvpn/core';
import { CATALOGS, SUPPORTED_LOCALES, en } from './index';
import { STUB_LOCALES } from './stubs';

type Catalog = Readonly<Record<string, Message>>;

/**
 * Mobile keys exempt from web reuse, each with the reason. Add an
 * entry (key and why the web wording does not fit a phone) only with a reason.
 */
export const WEB_REUSE_EXEMPT: Readonly<Record<string, string>> = {
  connect_btn_connect:
    'main action button needs an imperative verb; the web value is a nav-tab noun',
};

/** A message as a comparable string: plural forms in a fixed key order. */
function canon(message: Message): string {
  if (typeof message === 'string') return JSON.stringify(message);
  return JSON.stringify(
    Object.fromEntries(Object.entries(message).sort(([a], [b]) => a.localeCompare(b))),
  );
}

/**
 * A mobile message without the leading U+200F RIGHT-TO-LEFT MARK that ar and fa
 * put before a Latin-led string (see rtlText.test.ts). The mark sets the
 * paragraph direction only; the words still have to match the web exactly.
 * Also drops the U+2066 ... U+2069 left-to-right isolates that keep a number and
 * its unit in order ("100 KB/s", see isolateLtr in format.ts).
 */
function withoutLeadingRlm(message: Message): Message {
  const strip = (text: string): string =>
    text.replace(/^\u200F/, '').replace(/[\u2066\u2069]/g, '');
  if (typeof message === 'string') return strip(message);
  return Object.fromEntries(
    Object.entries(message).map(([form, text]) => [form, strip(text)]),
  ) as Message;
}

/** The web catalog of a locale, loaded only when asked for. */
function webCatalog(locale: Locale): Catalog {
  const mod = jest.requireActual<Record<string, Catalog>>(
    `../../../web/src/i18n/locales/${locale}`,
  );
  return mod[locale]!;
}

/** Web keys by the canonical English text they hold. */
function webKeysByEnglish(): Map<string, string[]> {
  const byText = new Map<string, string[]>();
  for (const [key, message] of Object.entries(webCatalog('en'))) {
    const text = canon(message);
    byText.set(text, [...(byText.get(text) ?? []), key]);
  }
  return byText;
}

/** Mobile keys whose English text is also web English, with the web keys that hold it. */
export function reusableKeys(): Map<string, string[]> {
  const byText = webKeysByEnglish();
  const out = new Map<string, string[]>();
  for (const [key, message] of Object.entries(en)) {
    const webKeys = byText.get(canon(message as Message));
    if (webKeys) out.set(key, webKeys);
  }
  return out;
}

/** One problem per mobile key that has a web translation and differs from all of them. */
export function webReuseViolations(
  locale: Locale,
  catalog: Catalog,
  web: Catalog,
  reusable: Map<string, string[]> = reusableKeys(),
  exempt: Readonly<Record<string, string>> = WEB_REUSE_EXEMPT,
): string[] {
  const problems: string[] = [];
  for (const [key, webKeys] of reusable) {
    if (key in exempt) continue;
    const mine = catalog[key];
    if (mine === undefined) continue;
    const accepted = webKeys.map((webKey) => web[webKey]).filter((m) => m !== undefined);
    if (accepted.length === 0) continue;
    if (!accepted.some((m) => canon(m) === canon(withoutLeadingRlm(mine)))) {
      problems.push(
        `${locale}.${key}: differs from the web translation (web ${webKeys.join(', ')}): ` +
          `mobile ${canon(mine)}, web ${accepted.map((m) => canon(m)).join(' or ')}`,
      );
    }
  }
  return problems;
}

const NON_EN = SUPPORTED_LOCALES.filter((locale): locale is Locale => locale !== 'en');

describe('web reuse', () => {
  it('finds mobile strings that are also web strings (so the guard has work to do)', () => {
    expect(reusableKeys().size).toBeGreaterThan(10);
  });

  it('keeps each exemption real and explained', () => {
    for (const [key, reason] of Object.entries(WEB_REUSE_EXEMPT)) {
      expect(key in en).toBe(true);
      expect(reason.trim().length).toBeGreaterThan(10);
    }
  });

  it.each(NON_EN)('%s: reuses the web translation where the English text matches', (locale) => {
    if (STUB_LOCALES.includes(locale)) {
      // Still English: nothing to compare until its translation task lands.
      expect(CATALOGS[locale]).toBeDefined();
      return;
    }
    expect(webReuseViolations(locale, CATALOGS[locale], webCatalog(locale))).toEqual([]);
  });

  describe('the check bites (planted violations)', () => {
    /** A mobile catalog for `locale` that reuses the web value for every shared key. */
    const reusing = (locale: Locale): Record<string, Message> => {
      const web = webCatalog(locale);
      const catalog: Record<string, Message> = { ...en };
      for (const [key, webKeys] of reusableKeys()) catalog[key] = web[webKeys[0]!]!;
      return catalog;
    };

    it.each(['de', 'ru', 'ja', 'ar'] as const)(
      '%s: a catalog that reuses the web values is clean',
      (locale) => {
        expect(webReuseViolations(locale, reusing(locale), webCatalog(locale))).toEqual([]);
      },
    );

    it('flags a string that differs from the web translation', () => {
      const catalog = reusing('de');
      const [key] = [...reusableKeys().keys()];
      catalog[key!] = 'Eine andere Übersetzung';
      const problems = webReuseViolations('de', catalog, webCatalog('de'));
      expect(problems).toHaveLength(1);
      expect(problems[0]).toContain(`de.${key}`);
    });

    it('flags a string left in English where the web translated it', () => {
      const web = webCatalog('de');
      const translated = [...reusableKeys()].find(
        ([key, webKeys]) => canon(web[webKeys[0]!]!) !== canon(en[key as keyof typeof en]),
      );
      expect(translated).toBeDefined();
      const catalog = reusing('de');
      catalog[translated![0]] = en[translated![0] as keyof typeof en];
      const problems = webReuseViolations('de', catalog, web);
      expect(problems).toHaveLength(1);
      expect(problems[0]).toContain(`de.${translated![0]}`);
    });

    it('flags a plural whose forms differ from the web plural', () => {
      const plural = [...reusableKeys().keys()].find(
        (k) => typeof en[k as keyof typeof en] !== 'string',
      );
      expect(plural).toBeDefined();
      const web = webCatalog('ru');
      const catalog = reusing('ru');
      const original = catalog[plural!] as Record<string, string>;
      catalog[plural!] = { ...original, other: `${original.other} (changed)` } as Message;
      expect(webReuseViolations('ru', catalog, web)).toHaveLength(1);
    });

    it('lets an exempt key differ, and only that key', () => {
      const catalog = reusing('de');
      const [first, second] = [...reusableKeys().keys()];
      catalog[first!] = 'x';
      catalog[second!] = 'y';
      expect(webReuseViolations('de', catalog, webCatalog('de'))).toHaveLength(2);
      const left = webReuseViolations('de', catalog, webCatalog('de'), reusableKeys(), {
        [first!]: 'deliberate: phone wording differs from the website',
      });
      expect(left).toHaveLength(1);
      expect(left[0]).toContain(second!);
    });
  });
});

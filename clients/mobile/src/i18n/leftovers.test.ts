/**
 * Guard: nothing is left in English in a translated catalog.
 *
 * For every locale that is not in `STUB_LOCALES`, a value that is the English
 * text is a miss, unless the key is in `SAME_AS_EN_OK` (strings with nothing to
 * translate: units, placeholders, brand-only text) or in the locale's own
 * `SAME_AS_EN_OK_BY_LOCALE` entry (a word the language really writes the same,
 * "Plan", each with its reason). Four long sentences are sentinels:
 * they must differ from English whatever the allowlists say.
 *
 * Locales still in `STUB_LOCALES` are skipped, but a stub must really still be
 * English, so a finished translation cannot hide behind the list.
 */
import type { Locale, Message } from '@cumulusvpn/core';
import { CATALOGS, SUPPORTED_LOCALES, en } from './index';
import { STUB_LOCALES } from './stubs';

type Catalog = Readonly<Record<string, Message>>;

/**
 * The locales that should still be stubs. Every translation task removes its
 * batch here and from `STUB_LOCALES`; the last one leaves this `[]`.
 */
export const EXPECTED_STUBS: readonly Locale[] = [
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
];

/** Long sentences that every translation must change. */
export const SENTINEL_KEYS = [
  'disclosure_lede',
  'connect_upsell',
  'error_killswitch_blocked',
  'upgrade_free_copy',
] as const satisfies readonly (keyof typeof en)[];

/**
 * Keys that may equal English in every language because they hold nothing to
 * translate: units, placeholders, a layout of `{params}`. A test checks that
 * no word is hiding in one.
 */
export const SAME_AS_EN_OK: ReadonlySet<string> = new Set([
  'common_ping_ms', // "{n} ms": number and unit only
  'picker_row_multi', // "{cities} · {nodes}": params and a separator
  'picker_row_single', // "{nodes} · {city}": params and a separator
  'upgrade_crypto_amount', // "{price} FLUX": amount and the coin ticker
  'upgrade_voucher_placeholder', // CVPN-XXXXX-XXXXX: the code's literal format
  'identity_key_placeholder', // CVPN-…: the key's literal prefix
  'dns_option_label', // "{provider}. {blurb}": params and a separator
  'settings_section_dns', // "DNS": an acronym every language writes the same
]);

/** Same-as-English values one language really uses, key by key, each with its reason. */
export const SAME_AS_EN_OK_BY_LOCALE: Partial<Record<Locale, Readonly<Record<string, string>>>> =
  {};

/** Every text form of a message. */
const forms = (message: Message): string[] =>
  typeof message === 'string' ? [message] : Object.values(message);

/** A translation is "still English" when every one of its forms is a form of the English. */
const isEnglish = (translated: Message, english: Message): boolean => {
  const source = forms(english);
  return forms(translated).every((form) => source.includes(form));
};

/** What a translator would still have to translate: letters left after params, tags, brands, units. */
export function translatableText(message: Message): string {
  return forms(message)
    .join(' ')
    .replace(/\{\w+\}|<\/?\w+\s*\/?>/g, ' ')
    .replace(/CumulusVPN|WireGuard|Flux|FLUX|CVPN|X{3,}|\bms\b|KB\/s|\bDNS\b/g, ' ')
    .replace(/[^\p{L}]/gu, '');
}

/** One problem per untranslated key, and per sentinel kept in English. */
export function leftoverViolations(
  locale: Locale,
  catalog: Catalog,
  globalOk: ReadonlySet<string> = SAME_AS_EN_OK,
  localOk: Readonly<Record<string, string>> = SAME_AS_EN_OK_BY_LOCALE[locale] ?? {},
  sentinels: readonly string[] = SENTINEL_KEYS,
): string[] {
  const problems: string[] = [];
  for (const [key, english] of Object.entries(en) as [string, Message][]) {
    const mine = catalog[key];
    if (mine === undefined) continue;
    const same = isEnglish(mine, english);
    if (sentinels.includes(key) && same) {
      problems.push(`${locale}.${key}: sentinel sentence is still English`);
    } else if (same && !globalOk.has(key) && !(key in localOk)) {
      problems.push(`${locale}.${key}: still English ("${forms(mine)[0]}")`);
    }
  }
  return problems;
}

describe('leftover English', () => {
  it('lists exactly the stubs the translation tasks have not removed yet', () => {
    expect(STUB_LOCALES).toEqual(EXPECTED_STUBS);
  });

  it.each(SUPPORTED_LOCALES.filter((locale) => locale !== 'en'))(
    '%s: a translated catalog has no English left over',
    (locale) => {
      if (STUB_LOCALES.includes(locale)) {
        // Still a stub: it must really be English, or the list hides a translation.
        const translated = Object.entries(en).filter(
          ([key, english]) =>
            !isEnglish(CATALOGS[locale][key as keyof typeof en], english as Message),
        );
        expect(translated.map(([key]) => key)).toEqual([]);
        return;
      }
      expect(leftoverViolations(locale, CATALOGS[locale])).toEqual([]);
    },
  );

  it('has sentinel sentences that are real sentences in English', () => {
    expect(SENTINEL_KEYS).toHaveLength(4);
    for (const key of SENTINEL_KEYS) {
      expect(translatableText(en[key]).length).toBeGreaterThan(20);
    }
  });

  it('keeps the global same-as-English set to strings with nothing to translate', () => {
    for (const key of SAME_AS_EN_OK) {
      expect(key in en).toBe(true);
      expect(translatableText(en[key as keyof typeof en] as Message)).toBe('');
    }
  });

  it('keeps each per-locale entry real and explained', () => {
    for (const [locale, entries] of Object.entries(SAME_AS_EN_OK_BY_LOCALE)) {
      expect(SUPPORTED_LOCALES).toContain(locale);
      for (const [key, reason] of Object.entries(entries)) {
        expect(key in en).toBe(true);
        expect(SAME_AS_EN_OK.has(key)).toBe(false);
        expect(reason.trim().length).toBeGreaterThan(10);
      }
    }
  });

  describe('the check bites (planted violations)', () => {
    /** English with every translatable value changed: a stand-in for a finished translation. */
    const translated = (): Record<string, Message> => {
      const catalog: Record<string, Message> = {};
      for (const [key, message] of Object.entries(en) as [string, Message][]) {
        if (SAME_AS_EN_OK.has(key)) {
          catalog[key] = message;
        } else if (typeof message === 'string') {
          catalog[key] = `${message} (t)`;
        } else {
          catalog[key] = Object.fromEntries(
            Object.entries(message).map(([category, text]) => [category, `${text} (t)`]),
          ) as Message;
        }
      }
      return catalog;
    };

    it('accepts a catalog in which everything is translated', () => {
      expect(leftoverViolations('de', translated())).toEqual([]);
    });

    it('flags a plain string left in English', () => {
      const catalog = { ...translated(), settings_section_plan: en.settings_section_plan };
      expect(leftoverViolations('de', catalog)).toEqual([
        'de.settings_section_plan: still English ("Plan")',
      ]);
    });

    it('flags a plural left in English, including one reduced to its other form', () => {
      const whole = { ...translated(), picker_city_count: en.picker_city_count };
      expect(leftoverViolations('de', whole)).toHaveLength(1);
      const reduced = { ...translated(), picker_city_count: { other: en.picker_city_count.other } };
      expect(leftoverViolations('ja', reduced)).toHaveLength(1);
    });

    it('flags a sentinel left in English even when the key is allowlisted', () => {
      const catalog = { ...translated(), disclosure_lede: en.disclosure_lede };
      const allowed = new Set([...SAME_AS_EN_OK, 'disclosure_lede']);
      const problems = leftoverViolations('de', catalog, allowed, { disclosure_lede: 'x' });
      expect(problems).toEqual(['de.disclosure_lede: sentinel sentence is still English']);
    });

    it('flags every key of a catalog that is a copy of English', () => {
      const problems = leftoverViolations('de', { ...en });
      expect(problems.length).toBe(Object.keys(en).length - SAME_AS_EN_OK.size);
    });

    it('lets an allowlisted key through, and only that key', () => {
      const catalog = {
        ...translated(),
        settings_section_plan: en.settings_section_plan,
        picker_done: en.picker_done,
      };
      expect(leftoverViolations('de', catalog)).toHaveLength(2);
      const left = leftoverViolations('de', catalog, SAME_AS_EN_OK, {
        picker_done: 'the German word is also Done',
      });
      expect(left).toEqual(['de.settings_section_plan: still English ("Plan")']);
    });

    it('flags a stub locale that has been translated but not removed from the list', () => {
      const catalog = { ...en, common_loading: 'Wird geladen…' };
      const differing = Object.entries(en).filter(
        ([key, english]) => !isEnglish(catalog[key as keyof typeof en], english as Message),
      );
      expect(differing.map(([key]) => key)).toEqual(['common_loading']);
    });
  });
});

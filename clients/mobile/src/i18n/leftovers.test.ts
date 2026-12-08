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
export const EXPECTED_STUBS: readonly Locale[] = [];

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
export const SAME_AS_EN_OK_BY_LOCALE: Partial<Record<Locale, Readonly<Record<string, string>>>> = {
  es: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    settings_section_plan: "'Plan': Spanish writes the word the same",
  },
  pt: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    connect_stat_download:
      "'Download': the word speed tests in this language use for the download readout",
    connect_stat_upload:
      "'Upload': the word speed tests in this language use for the upload readout",
  },
  fr: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    settings_version: "'Version': the word is spelled the same in this language",
    quality_excellent: "'Excellent': French writes the word the same",
  },
  it: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    connect_stat_download:
      "'Download': the word speed tests in this language use for the download readout",
    connect_stat_upload:
      "'Upload': the word speed tests in this language use for the upload readout",
  },
  de: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    connect_stat_download:
      "'Download': the word speed tests in this language use for the download readout",
    connect_stat_upload:
      "'Upload': the word speed tests in this language use for the upload readout",
    settings_version: "'Version': the word is spelled the same in this language",
  },
  nl: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    connect_stat_download:
      "'Download': the word speed tests in this language use for the download readout",
    connect_stat_upload:
      "'Upload': the word speed tests in this language use for the upload readout",
    common_node_count:
      "'{n} node(s)': the web nl catalog's own wording, reused verbatim (webReuse)",
    connect_route_entry:
      "'Entry': the web nl catalog keeps Entry/Exit as loanwords (multihop_entry_label)",
    connect_route_exit:
      "'Exit': the web nl catalog keeps Entry/Exit as loanwords (multihop_exit_label)",
  },
  sv: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    settings_version: "'Version': the word is spelled the same in this language",
    settings_support: "'Support': the usual word for customer support in this language",
  },
  da: {
    common_node_count:
      "'{n} node': the singular is spelled the same; web catalog's own wording, reused verbatim (webReuse)",
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    connect_stat_download:
      "'Download': the word speed tests in this language use for the download readout",
    connect_stat_upload:
      "'Upload': the word speed tests in this language use for the upload readout",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    settings_version: "'Version': the word is spelled the same in this language",
    settings_support: "'Support': the usual word for customer support in this language",
  },
  nb: {
    common_node_count:
      "'{n} node': the singular is spelled the same; web catalog's own wording, reused verbatim (webReuse)",
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
  },
  fi: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
  },
  pl: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    connect_hop_auto: "'Auto': the usual short label for automatic in this language",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    settings_section_plan: "'Plan': the word Polish apps use for a subscription plan",
  },
  el: {
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch untranslated (connect_platform_note)",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
  },
  uk: {
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
  },
  ru: {
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
  },
  tr: {
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    settings_section_plan:
      "'Plan': the Turkish word is spelled the same (web upgrade_plan_aria 'Abonelik planı')",
  },
  sw: {
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
  },
  id: {
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    connect_route_entry:
      "'Entry': the web id catalog keeps entry/exit as loanwords (multihop_entry_label)",
    connect_route_exit:
      "'Exit': the web id catalog keeps entry/exit as loanwords (multihop_exit_label)",
  },
  ja: {
    connect_stat_ping:
      "'Ping': Japanese speed tests label the latency readout Ping in Latin letters",
  },
  th: {
    connect_route_entry:
      "'Entry': the web th catalog keeps entry/exit as loanwords (multihop_entry_label)",
    connect_route_exit:
      "'Exit': the web th catalog keeps entry/exit as loanwords (multihop_exit_label)",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
  },
  vi: {
    connect_route_entry:
      "'Entry': the web vi catalog keeps entry/exit as loanwords (multihop_entry_label)",
    connect_route_exit:
      "'Exit': the web vi catalog keeps entry/exit as loanwords (multihop_exit_label)",
    connect_mode_multihop:
      "'Multi-hop': the web catalog keeps multi-hop untranslated (multihop_summary_title)",
    connect_ks_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_killswitch_title:
      "'Kill switch': the web catalog keeps kill switch in English (connect_purpose); standard in VPN apps for this language",
    settings_section_split:
      "'Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    upgrade_perk_split_tunnel:
      "'✓ Split tunneling': the web catalog keeps split tunneling untranslated (split_summary_title)",
    tier_premium:
      "'PREMIUM': the tier name; the web catalog keeps PREMIUM in caps (connect_tier_premium)",
    upgrade_crypto_price_label: "'Premium': the tier name, kept as in the web catalog",
    connect_stat_ping: "'Ping': the network term this language uses unchanged in speed readouts",
  },
};

/** Every text form of a message. */
const forms = (message: Message): string[] =>
  typeof message === 'string' ? [message] : Object.values(message);

/** A translation is "still English" when every one of its forms is a form of the English. */
const isEnglish = (translated: Message, english: Message): boolean => {
  const source = forms(english);
  return forms(translated).every((form) => source.includes(form));
};

/** True when the text has letters left after params, tags, brands and units. */
const hasWords = (text: string): boolean => translatableText(text).length > 0;

/**
 * The forms of a translation that are still the English text, as `[category, text]`
 * (`['string', text]` for a plain string). A plural form is compared with the English
 * form of the same category; a category English lacks (ru `few`, `many`) is a leftover
 * when it equals any English form. Forms with nothing to translate are never leftovers.
 */
export function englishForms(translated: Message, english: Message): [string, string][] {
  const source = forms(english);
  const entries: [string, string][] =
    typeof translated === 'string' ? [['string', translated]] : Object.entries(translated);
  return entries.filter(([category, text]) => {
    if (!hasWords(text)) return false;
    const sameCategory =
      typeof translated !== 'string' && typeof english !== 'string'
        ? english[category as 'other']
        : undefined;
    return sameCategory !== undefined ? text === sameCategory : source.includes(text);
  });
}

/** What a translator would still have to translate: letters left after params, tags, brands, units. */
export function translatableText(message: Message | string): string {
  return (typeof message === 'string' ? [message] : forms(message))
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
    const left = englishForms(mine, english);
    if (left.length === 0) continue;
    if (sentinels.includes(key)) {
      problems.push(`${locale}.${key}: sentinel sentence is still English`);
    } else if (!globalOk.has(key) && !(key in localOk)) {
      const shown = left.map(([category, text]) =>
        category === 'string' ? `"${text}"` : `${category}: "${text}"`,
      );
      problems.push(
        left[0]![0] === 'string'
          ? `${locale}.${key}: still English (${shown[0]})`
          : `${locale}.${key}: still English in plural form ${left.map(([c]) => c).join(', ')} (${shown.join('; ')})`,
      );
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

    it('flags a partly translated plural: one form left in English among translated ones', () => {
      const ru = (many: string): Record<string, Message> => ({
        ...translated(),
        picker_city_count: {
          one: '{n} город',
          few: '{n} города',
          many,
          other: '{n} города',
        },
      });
      expect(leftoverViolations('ru', ru('{n} городов'))).toEqual([]);
      // `many` has no English form of its own: it is a leftover when it equals any English form.
      expect(leftoverViolations('ru', ru('{n} cities'))).toEqual([
        'ru.picker_city_count: still English in plural form many (many: "{n} cities")',
      ]);
      expect(leftoverViolations('ru', ru('{n} city'))).toHaveLength(1);
    });

    it('flags a plural form equal to the English form of its own category', () => {
      const de = {
        ...translated(),
        picker_city_count: { one: '{n} city', other: '{n} Städte' },
      };
      const problems = leftoverViolations('de', de);
      expect(problems).toHaveLength(1);
      expect(problems[0]).toContain('de.picker_city_count');
      expect(problems[0]).toContain('one');
      const other = {
        ...translated(),
        picker_city_count: { one: '{n} Stadt', other: '{n} cities' },
      };
      expect(leftoverViolations('de', other)).toHaveLength(1);
    });

    it('flags a partly translated plural for a locale without `one` (ja keeps only `other`)', () => {
      const ja = { ...translated(), upgrade_days_left: { other: en.upgrade_days_left.other } };
      expect(leftoverViolations('ja', ja)).toHaveLength(1);
      expect(
        leftoverViolations('ja', { ...translated(), upgrade_days_left: { other: '残り日数' } }),
      ).toEqual([]);
    });

    it('lets an allowlisted plural through, and ignores a form with nothing to translate', () => {
      const ru = {
        ...translated(),
        picker_city_count: {
          one: '{n} город',
          few: '{n} города',
          many: '{n} cities',
          other: '{n} города',
        },
      };
      expect(
        leftoverViolations('ru', ru, SAME_AS_EN_OK, { picker_city_count: 'x'.repeat(12) }),
      ).toEqual([]);
      const unitOnly = { ...translated(), common_ping_ms: { other: '{n} ms' } };
      expect(leftoverViolations('ru', unitOnly)).toEqual([]);
    });

    it('flags a sentinel left in English even when the key is allowlisted', () => {
      const catalog = { ...translated(), disclosure_lede: en.disclosure_lede };
      const allowed = new Set([...SAME_AS_EN_OK, 'disclosure_lede']);
      const problems = leftoverViolations('de', catalog, allowed, { disclosure_lede: 'x' });
      expect(problems).toEqual(['de.disclosure_lede: sentinel sentence is still English']);
    });

    it('flags every key of a catalog that is a copy of English', () => {
      // No per-locale allowlist here: every non-global key of a copy of English must be flagged.
      const problems = leftoverViolations('de', { ...en }, SAME_AS_EN_OK, {});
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

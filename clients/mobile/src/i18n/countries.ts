/**
 * Localized country names.
 *
 * Hermes on iOS and Android has no `Intl.DisplayNames` (probed on devices), so
 * the generated table is the path that actually runs there. `Intl.DisplayNames`
 * is still tried first for the engines that do have it. City names stay English.
 */
import type { Locale } from '@cumulusvpn/core';
import { EN_COUNTRY_NAMES } from '../lib/countryNamesEn';
import { COUNTRY_NAMES_BY_LOCALE } from './countryNames.generated';

type RegionNames = { of(code: string): string | undefined };

/** One `Intl.DisplayNames` per locale, rebuilt if the engine's constructor changes. */
const displayNamesCache = new Map<Locale, { ctor: unknown; names: RegionNames | null }>();

/** An `Intl.DisplayNames` for regions in `locale`, or null when the engine has none. */
function regionDisplayNames(locale: Locale): RegionNames | null {
  const ctor = typeof Intl === 'undefined' ? undefined : Intl.DisplayNames;
  const cached = displayNamesCache.get(locale);
  if (cached && cached.ctor === ctor) {
    return cached.names;
  }
  let names: RegionNames | null = null;
  try {
    if (typeof ctor === 'function') {
      names = new Intl.DisplayNames([locale], { type: 'region', fallback: 'none' });
    }
  } catch {
    names = null;
  }
  displayNamesCache.set(locale, { ctor, names });
  return names;
}

/**
 * The name of a country in `locale`: `Intl.DisplayNames`, then the generated
 * table, then the English name, then the upper-case code. English is always the
 * table in `lib/countryNamesEn.ts`, so it is identical to what the app showed
 * before localization.
 */
export function countryName(code: string, locale: Locale): string {
  const cc = code.trim().toUpperCase();
  const english = EN_COUNTRY_NAMES[cc];
  if (locale === 'en') {
    return english ?? cc;
  }
  try {
    const fromIntl = regionDisplayNames(locale)?.of(cc);
    if (fromIntl) {
      return fromIntl;
    }
  } catch {
    // Fall through to the table.
  }
  return COUNTRY_NAMES_BY_LOCALE[locale as Exclude<Locale, 'en'>]?.[cc] ?? english ?? cc;
}

/** Lower-case and strip accents, so "osterreich" finds "Österreich". */
export function foldForSearch(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/**
 * Whether a picker search `query` matches a country: the localized name, the
 * English name or the ISO code, ignoring case and accents. An empty query
 * matches everything.
 */
export function matchesCountryQuery(code: string, query: string, locale: Locale): boolean {
  const q = foldForSearch(query.trim());
  if (!q) {
    return true;
  }
  const cc = code.trim().toUpperCase();
  return [countryName(cc, locale), EN_COUNTRY_NAMES[cc] ?? '', cc].some((candidate) =>
    foldForSearch(candidate).includes(q),
  );
}

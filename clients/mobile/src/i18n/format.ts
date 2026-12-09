import { RTL_LOCALES } from '@cumulusvpn/core';
import type { Locale } from '@cumulusvpn/core';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * A number in the locale's digits and decimal separator, without grouping.
 * With `fractionDigits` the count is fixed (min = max), so English stays
 * byte-identical to `toFixed` (12 -> "12.0"). Falls back to `toFixed`/`String`
 * when `Intl.NumberFormat` is missing or throws.
 */
export function formatNumber(value: number, locale: Locale, fractionDigits?: number): string {
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.NumberFormat === 'function') {
      return new Intl.NumberFormat(locale, {
        useGrouping: false,
        ...(fractionDigits === undefined
          ? {}
          : { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits }),
      }).format(value);
    }
  } catch {
    // Fall through to the plain form.
  }
  return fractionDigits === undefined ? String(value) : value.toFixed(fractionDigits);
}

/** "8 Dec 2026", hand-rolled so it is identical across Hermes and JSC. */
function englishShortDate(d: Date): string {
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** A short calendar date: the English form for `en`, `Intl.DateTimeFormat` elsewhere. */
export function formatShortDate(d: Date, locale: Locale): string {
  if (locale !== 'en') {
    try {
      if (typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat === 'function') {
        return new Intl.DateTimeFormat(locale, {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }).format(d);
      }
    } catch {
      // Fall through to the English form.
    }
  }
  return englishShortDate(d);
}

/**
 * A number with a Latin unit ("206 ms", "1.2 MB/s") kept in left-to-right order
 * inside right-to-left text. In ar and fa the bidi algorithm would otherwise
 * show it as "ms 206". Wraps the value in U+2066 LEFT-TO-RIGHT ISOLATE ...
 * U+2069 POP DIRECTIONAL ISOLATE, which iOS and Android both honour. Other
 * locales get the text unchanged. Catalog values that carry a unit next to a
 * number (common_ping_ms, tier_free, ...) wrap it the same way in ar and fa.
 */
export function isolateLtr(text: string, locale: Locale): string {
  return RTL_LOCALES.includes(locale) ? `\u2066${text}\u2069` : text;
}

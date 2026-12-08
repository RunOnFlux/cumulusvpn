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

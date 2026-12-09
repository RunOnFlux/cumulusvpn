import type { Locale } from '@cumulusvpn/core';

let logged = false;

/**
 * Dev-only, once per launch: which Intl features this JS engine has. Hermes on
 * iOS and Android differ, and the plural fallback and the country-name table
 * exist because of it.
 */
export function logI18nProbeOnce(locale: Locale): void {
  if (!__DEV__ || logged) {
    return;
  }
  logged = true;
  const hasIntl = typeof Intl !== 'undefined';
  const plural = hasIntl && typeof Intl.PluralRules === 'function' ? 'intl' : 'fallback';
  const displayNames =
    hasIntl && typeof (Intl as { DisplayNames?: unknown }).DisplayNames === 'function'
      ? 'intl'
      : 'table';
  const dateTimeFormat = hasIntl && typeof Intl.DateTimeFormat === 'function' ? 'yes' : 'no';
  console.log(
    `[i18n] locale=${locale} plural=${plural} displayNames=${displayNames} dateTimeFormat=${dateTimeFormat}`,
  );
}

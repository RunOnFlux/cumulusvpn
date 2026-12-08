/** Locales whose catalog is still a copy of English. Translation tasks remove codes. */
import type { Locale, Message } from '@cumulusvpn/core';

export const STUB_LOCALES: readonly Locale[] = [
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

/**
 * English as a stub for a language with no `one` plural category (id, th, vi,
 * zh, ja, ko): plural messages keep only their `other` form, so the catalog
 * parity check accepts the stub. Translators replace the whole file.
 */
export function englishWithoutOnePlural(source: Record<string, Message>): Record<string, Message> {
  return Object.fromEntries(
    Object.entries(source).map(([key, message]) => [
      key,
      typeof message === 'string' ? message : { other: message.other },
    ]),
  );
}

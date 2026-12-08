#!/usr/bin/env node
/**
 * Dev-time generator for src/i18n/countryNames.generated.ts.
 *
 * Hermes on iOS and Android ships no `Intl.DisplayNames` (probed in Task 4), so
 * the app carries the CLDR region names for the fleet's countries as a static
 * table. This script reads them from Node's full-ICU `Intl.DisplayNames` for
 * every code in EN_COUNTRY_NAMES and every non-English supported locale.
 *
 * Needs Node >= 23.6 (it imports the .ts sources with type stripping). Run from
 * clients/mobile:  node scripts/gen-country-names.mjs
 * then `corepack yarn prettier --write src/i18n/countryNames.generated.ts`.
 */
import { writeFileSync } from 'node:fs';
import { SUPPORTED_LOCALES } from '@cumulusvpn/core';
import { EN_COUNTRY_NAMES } from '../src/lib/countryNamesEn.ts';

const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 23 || (major === 23 && minor < 6)) {
  console.error(`Node >= 23.6 is required (found ${process.versions.node}).`);
  process.exit(1);
}

const SHORT_STYLE_CODES = new Set(['HK']);
const OUT = new URL('../src/i18n/countryNames.generated.ts', import.meta.url);
const codes = Object.keys(EN_COUNTRY_NAMES);
const locales = SUPPORTED_LOCALES.filter((l) => l !== 'en');

/** Single-quoted TS string literal (double quotes when the text has a single quote). */
function quote(text) {
  return text.includes("'") && !text.includes('"')
    ? JSON.stringify(text)
    : `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
}

let body = '';
for (const locale of locales) {
  const long = new Intl.DisplayNames([locale], { type: 'region', fallback: 'none' });
  const short = new Intl.DisplayNames([locale], {
    type: 'region',
    style: 'short',
    fallback: 'none',
  });
  body += `  ${locale}: {\n`;
  for (const code of codes) {
    // CLDR's long Hong Kong name is clumsy ("Sonderverwaltungsregion Hongkong").
    // Short form only for HK: short US/GB read "USA"/"UK". Keep in step with
    // SHORT_STYLE_CODES in src/i18n/countries.ts.
    const name = (SHORT_STYLE_CODES.has(code) ? short : long).of(code);
    if (!name || name === code) {
      throw new Error(`No CLDR region name for ${code} in ${locale}`);
    }
    body += `    ${code}: ${quote(name)},\n`;
  }
  body += '  },\n';
}

const out = `/**
 * GENERATED FILE. Do not edit by hand.
 *
 * Country names from CLDR, read through Node's \`Intl.DisplayNames\` by
 * scripts/gen-country-names.mjs (Node >= 23.6). Regenerate after changing the
 * country list in src/lib/countryNamesEn.ts or the supported locales. English
 * is not here: it comes from EN_COUNTRY_NAMES.
 */
import type { Locale } from '@cumulusvpn/core';

export const COUNTRY_NAMES_BY_LOCALE: Record<Exclude<Locale, 'en'>, Record<string, string>> = {
${body}};
`;
writeFileSync(OUT, out);
console.log(
  `Wrote ${locales.length} locales x ${codes.length} countries to ${OUT.pathname.split('/').slice(-3).join('/')}`,
);

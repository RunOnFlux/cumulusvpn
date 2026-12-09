/**
 * English country names, kept in their own dependency-free module so the
 * generator (scripts/gen-country-names.mjs) can import it under Node's type
 * stripping. `lib/gateways.ts` re-exports it.
 */

/**
 * ISO code → display name for the whole planned fleet (beta + GA, per
 * deploy/countries.yaml). Any `cumulusvpn<cc>` spec is auto-discovered, so this
 * only needs the display name; an unknown code falls back to the raw code.
 */
export const EN_COUNTRY_NAMES: Readonly<Record<string, string>> = {
  // Beta
  US: 'United States',
  CA: 'Canada',
  DE: 'Germany',
  NL: 'Netherlands',
  FR: 'France',
  GB: 'United Kingdom',
  CZ: 'Czechia',
  PL: 'Poland',
  SG: 'Singapore',
  JP: 'Japan',
  AU: 'Australia',
  BR: 'Brazil',
  // GA additions
  ES: 'Spain',
  IT: 'Italy',
  SE: 'Sweden',
  CH: 'Switzerland',
  AT: 'Austria',
  FI: 'Finland',
  MX: 'Mexico',
  KR: 'South Korea',
  IN: 'India',
  ZA: 'South Africa',
  // Scale additions
  RU: 'Russia',
  MY: 'Malaysia',
  HK: 'Hong Kong',
  AE: 'United Arab Emirates',
};

#!/usr/bin/env node
/**
 * Dev-time starter for a translation task: writes src/i18n/locales/<code>.ts
 * for each code given, ready to translate.
 *
 * The file has the reviewer header, then every key of en.ts in en order. Where
 * the English text is word for word an English web string (clients/web), the
 * web catalog's translation is filled in; everywhere else the English text is
 * kept and the key gets a `// TODO` marker. The translator replaces every
 * marked value and deletes the marker. A plural gets the categories the locale
 * uses (`pluralCategoriesOf`): English forms are copied into the matching
 * categories (`one`/`other`), the other categories start as the `other` text.
 *
 * Needs Node >= 23.6 (it imports the .ts sources with type stripping). Run from
 * clients/mobile:
 *   node scripts/i18n-prefill.mjs de nl
 *   node scripts/i18n-prefill.mjs --out <dir> de      (write there, not into src)
 * then `corepack yarn prettier --write src/i18n/locales/<code>.ts`.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { LOCALE_NAMES, SUPPORTED_LOCALES, pluralCategoriesOf } from '@cumulusvpn/core';
import { en } from '../src/i18n/locales/en.ts';

const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 23 || (major === 23 && minor < 6)) {
  console.error(`Node >= 23.6 is required (found ${process.versions.node}).`);
  process.exit(1);
}

/** English names, for the header (the endonym comes from core's LOCALE_NAMES). */
const ENGLISH_NAMES = {
  es: 'Spanish',
  pt: 'Brazilian Portuguese',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  nl: 'Dutch',
  pl: 'Polish',
  el: 'Greek',
  uk: 'Ukrainian',
  ru: 'Russian',
  tr: 'Turkish',
  sv: 'Swedish',
  da: 'Danish',
  nb: 'Norwegian Bokmål',
  fi: 'Finnish',
  ar: 'Arabic',
  fa: 'Persian',
  sw: 'Swahili',
  hi: 'Hindi',
  id: 'Indonesian',
  th: 'Thai',
  vi: 'Vietnamese',
  zh: 'Simplified Chinese',
  ja: 'Japanese',
  ko: 'Korean',
};

const args = process.argv.slice(2);
let outDir = new URL('../src/i18n/locales/', import.meta.url);
const outFlag = args.indexOf('--out');
if (outFlag !== -1) {
  const dir = args.splice(outFlag, 2)[1];
  if (!dir) {
    console.error('--out needs a directory.');
    process.exit(1);
  }
  mkdirSync(dir, { recursive: true });
  outDir = new URL(`file://${dir.startsWith('/') ? dir : `${process.cwd()}/${dir}`}/`);
}
const codes = args;
const unknown = codes.filter((c) => c === 'en' || !SUPPORTED_LOCALES.includes(c));
if (codes.length === 0 || unknown.length > 0) {
  console.error(
    `Usage: node scripts/i18n-prefill.mjs [--out <dir>] <code…>  (non-en codes; bad: ${unknown.join(', ') || 'none'})`,
  );
  process.exit(1);
}

/** Web catalogs, imported by file (they only use `import type` from siblings). */
async function webCatalog(code) {
  const mod = await import(new URL(`../../web/src/i18n/locales/${code}.ts`, import.meta.url));
  return mod[code];
}

const canon = (message) =>
  typeof message === 'string'
    ? JSON.stringify(message)
    : JSON.stringify(
        Object.fromEntries(Object.entries(message).sort(([a], [b]) => a.localeCompare(b))),
      );

/** Single-quoted TS string literal (double quotes when the text has a single quote). */
function quote(text) {
  const escaped = text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n');
  return escaped.includes("'") && !escaped.includes('"')
    ? `"${escaped}"`
    : `'${escaped.replace(/'/g, "\\'")}'`;
}

function render(message, indent) {
  if (typeof message === 'string') return quote(message);
  const pad = ' '.repeat(indent + 2);
  const lines = Object.entries(message).map(
    ([category, text]) => `${pad}${category}: ${quote(text)},`,
  );
  return `{\n${lines.join('\n')}\n${' '.repeat(indent)}}`;
}

/** Plural forms for the locale: its categories, filled from the English forms. */
function pluralFor(code, source) {
  const out = {};
  for (const category of pluralCategoriesOf(code)) {
    out[category] = source[category] ?? source.other;
  }
  out.other = source.other;
  return out;
}

const webByEnglish = new Map();
for (const [key, message] of Object.entries(await webCatalog('en'))) {
  const text = canon(message);
  webByEnglish.set(text, [...(webByEnglish.get(text) ?? []), key]);
}

const header = (code) => `/**
 * ${LOCALE_NAMES[code]} (${ENGLISH_NAMES[code]}).
 * AI-translated 2026-12-xx, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */`;

for (const code of codes) {
  const web = await webCatalog(code);
  let reused = 0;
  let todo = 0;
  const body = Object.entries(en).map(([key, message]) => {
    const webKeys = webByEnglish.get(canon(message)) ?? [];
    const match = webKeys.map((k) => web[k]).find((m) => m !== undefined);
    if (match !== undefined) {
      reused += 1;
      return `  ${key}: ${render(match, 2)},`;
    }
    todo += 1;
    const value = typeof message === 'string' ? message : pluralFor(code, message);
    return `  ${key}: ${render(value, 2)}, // TODO`;
  });
  const source = `${header(code)}
import type { Catalog } from '../index';

export const ${code}: Catalog = {
${body.join('\n')}
};
`;
  writeFileSync(new URL(`${code}.ts`, outDir), source);
  console.log(`${code}: ${reused} filled from the web catalog, ${todo} marked TODO`);
}

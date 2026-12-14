// Print the app strings capture-android.sh looks for, as "key<TAB>value" lines,
// read straight from the mobile catalogs (clients/mobile/src/i18n/locales/<lc>.ts).
// Needs Node 22.18+ / 24 (runs .ts with type stripping).
//
//   node strings.mjs <repo root> <lc> key...
//
// Plural objects print their "other" form; "{param}" placeholders are cut so
// the caller can match the text before the first one as a substring.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [root, lc, ...keys] = process.argv.slice(2);
const file = path.join(root, 'clients/mobile/src/i18n/locales', `${lc}.ts`);
const mod = await import(pathToFileURL(file).href);
const catalog = mod[lc] ?? Object.values(mod)[0];
for (const k of keys) {
  let v = catalog[k];
  if (v && typeof v === 'object') v = v.other ?? Object.values(v)[0];
  if (typeof v !== 'string') {
    console.error(`missing key ${k} in ${lc}`);
    process.exit(1);
  }
  v = v.split('{')[0].replace(/\s+/g, ' ').trim();
  process.stdout.write(`${k}\t${v}\n`);
}

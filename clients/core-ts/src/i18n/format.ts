import type { Locale } from './locales.js';
import type { Message, Params } from './messages.js';
import { pluralCategory } from './plural.js';

function interpolate(template: string, params: Params): string {
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in params ? String(params[name]) : whole,
  );
}

/**
 * Resolve a message to a string: plural objects select on `params.n` via
 * pluralCategory, then `{param}` placeholders interpolate. An unknown key
 * degrades to the key itself (never throws in render paths).
 */
export function formatMessage(
  catalog: Readonly<Record<string, Message>>,
  locale: Locale,
  key: string,
  params: Params = {},
): string {
  const msg = catalog[key];
  if (msg === undefined) {
    return key;
  }
  if (typeof msg === 'string') {
    return interpolate(msg, params);
  }
  const n = params.n;
  const category = typeof n === 'number' ? pluralCategory(locale, n) : 'other';
  return interpolate(msg[category] ?? msg.other, params);
}

/** A piece of a rich message: plain text, or a `<tag>label</tag>` / `<tag/>` span. */
export type RichSegment =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'tag'; readonly tag: string; readonly label: string; readonly raw: string };

// One nesting level: content tags <x>…</x> and void tags <x/>.
const RICH_TAG = /<(\w+)\s*\/>|<(\w+)>(.*?)<\/\2>/gs;

/**
 * Split an already-formatted rich string into text and tag segments. Void
 * tags get `label: ''`; unclosed tags stay in the surrounding text.
 */
export function tokenizeRich(text: string): RichSegment[] {
  const out: RichSegment[] = [];
  let last = 0;
  for (const m of text.matchAll(RICH_TAG)) {
    if (m.index > last) {
      out.push({ kind: 'text', text: text.slice(last, m.index) });
    }
    out.push({ kind: 'tag', tag: (m[1] ?? m[2])!, label: m[3] ?? '', raw: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    out.push({ kind: 'text', text: text.slice(last) });
  }
  return out;
}

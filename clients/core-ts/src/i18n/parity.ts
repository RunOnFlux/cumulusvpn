import { formatMessage, tokenizeRich } from './format.js';
import type { Locale } from './locales.js';
import type { Message, Params } from './messages.js';
import { pluralCategoriesOf } from './plural.js';

type Catalog = Readonly<Record<string, Message>>;

/** Every text form of a message (one for a string, one per category for a plural). */
function forms(msg: Message): string[] {
  return typeof msg === 'string' ? [msg] : Object.values(msg);
}

/** The form a translation's forms are measured against: the string, or a plural's `other`. */
function reference(msg: Message): string {
  return typeof msg === 'string' ? msg : msg.other;
}

/** Multiset of tag names in a text: `<b>` and `<br/>` count, `</b>` goes with its opener. */
function tagCounts(text: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const m of text.matchAll(/<(\w+)[\s/>]/g)) {
    counts[m[1]!] = (counts[m[1]!] ?? 0) + 1;
  }
  return counts;
}

/** Sorted `{placeholder}` names across the given texts, without duplicates. */
function paramNames(texts: readonly string[]): string[] {
  const names = new Set<string>();
  for (const text of texts) {
    for (const m of text.matchAll(/\{(\w+)\}/g)) {
      names.add(m[1]!);
    }
  }
  return [...names].sort();
}

function sameCounts(a: Record<string, number>, b: Record<string, number>): boolean {
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if ((a[k] ?? 0) !== (b[k] ?? 0)) return false;
  }
  return true;
}

function describeCounts(c: Record<string, number>): string {
  const parts = Object.entries(c).map(([tag, n]) => `<${tag}>x${n}`);
  return parts.length > 0 ? parts.join(' ') : 'none';
}

/** Dummy params for every `{placeholder}` in a text: `n` is 3, the rest `'x'`. */
function dummyParams(text: string): Params {
  const params: Params = {};
  for (const m of text.matchAll(/\{(\w+)\}/g)) {
    params[m[1]!] = m[1] === 'n' ? 3 : 'x';
  }
  return params;
}

/**
 * Compare a translated catalog with its source. Returns human-readable
 * problems (each names the locale and key); an empty array means the target
 * is structurally sound: same keys, same tags and `{params}` per key, only
 * plural categories the locale has, and nothing left over after rendering.
 */
export function checkCatalogParity(source: Catalog, target: Catalog, locale: Locale): string[] {
  const problems: string[] = [];

  for (const key of Object.keys(source)) {
    if (!(key in target)) {
      problems.push(`${locale}: missing key "${key}"`);
    }
  }
  for (const key of Object.keys(target)) {
    if (!(key in source)) {
      problems.push(`${locale}: extra key "${key}"`);
    }
  }

  const allowed = new Set<string>([...pluralCategoriesOf(locale), 'other']);

  for (const key of Object.keys(source)) {
    const src = source[key];
    const msg = target[key];
    if (src === undefined || msg === undefined) continue;

    // A plural source must stay a plural and a plain one a plain string: the
    // count-based word choice (or its absence) is part of the key's contract.
    if ((typeof src === 'string') !== (typeof msg === 'string')) {
      problems.push(
        `${locale}.${key}: ${
          typeof src === 'string'
            ? 'source is a plain string, translation is a plural'
            : 'source is a plural, translation is a plain string'
        }`,
      );
      continue;
    }

    // The render check below assumes a well-formed plural, so a broken one
    // stops further checks on the key.
    if (typeof msg !== 'string') {
      if (typeof msg.other !== 'string') {
        problems.push(`${locale}.${key}: plural has no "other" form`);
        continue;
      }
      const bad = Object.keys(msg).filter((c) => !allowed.has(c));
      if (bad.length > 0) {
        problems.push(`${locale}.${key}: plural category not used by ${locale}: ${bad.join(', ')}`);
        continue;
      }
    }

    const srcTags = tagCounts(reference(src));
    for (const form of forms(msg)) {
      const tags = tagCounts(form);
      if (!sameCounts(tags, srcTags)) {
        problems.push(
          `${locale}.${key}: tags differ from source (source ${describeCounts(srcTags)}; ` +
            `translation ${describeCounts(tags)})`,
        );
        break;
      }
    }

    const srcParams = paramNames(forms(src));
    const params = paramNames(forms(msg));
    if (srcParams.join(',') !== params.join(',')) {
      problems.push(
        `${locale}.${key}: {params} differ from source (source [${srcParams.join(', ')}]; ` +
          `translation [${params.join(', ')}])`,
      );
    }

    for (const form of forms(msg)) {
      const text = tokenizeRich(formatMessage({ [key]: form }, locale, key, dummyParams(form)))
        .map((s) => (s.kind === 'text' ? s.text : s.label))
        .join('');
      if (/\{\w+\}/.test(text)) {
        problems.push(`${locale}.${key}: a {placeholder} is left after rendering`);
        break;
      }
      if (/<\/?\w+/.test(text)) {
        problems.push(`${locale}.${key}: a tag is left unmatched after rendering`);
        break;
      }
    }
  }

  return problems;
}

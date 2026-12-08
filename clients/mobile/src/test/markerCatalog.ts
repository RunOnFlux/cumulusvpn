/**
 * Test helper: proves a screen reads its text from the catalog. It swaps one
 * locale's catalog for markers (`⟦key⟧`, plural forms included) while a test
 * file runs; whatever English the screen still shows is then a literal, a
 * string that bypasses the catalog.
 */
import type { ReactTestRenderer } from 'react-test-renderer';
import { Text } from 'react-native';
import { CATALOGS } from '../i18n';
import type { Catalog, Locale, Message } from '../i18n';

const marked = (key: string): string => `⟦${key}⟧`;

function markerCatalog(source: Catalog): Catalog {
  return Object.fromEntries(
    Object.entries(source).map(([key, message]: [string, Message]) => [
      key,
      typeof message === 'string'
        ? marked(key)
        : Object.fromEntries(Object.keys(message).map((form) => [form, marked(key)])),
    ]),
  ) as Catalog;
}

/** Register hooks that show markers for `locale` for the rest of the test file. */
export function useMarkerCatalog(locale: Locale = 'de'): void {
  const original = CATALOGS[locale];
  beforeAll(() => {
    CATALOGS[locale] = markerCatalog(CATALOGS.en);
  });
  afterAll(() => {
    CATALOGS[locale] = original;
  });
}

/** Every string a user (or a screen reader) can meet in the tree. */
export function visibleStrings(r: ReactTestRenderer): string[] {
  const out: string[] = [];
  for (const node of r.root.findAllByType(Text)) {
    // Nested <Text> children are visited on their own; only the node's own text counts here.
    const own = [node.props.children]
      .flat(Infinity)
      .filter((c) => typeof c === 'string' || typeof c === 'number');
    out.push(own.join(''));
  }
  for (const node of r.root.findAll((n) => typeof n.type === 'string')) {
    for (const prop of ['accessibilityLabel', 'accessibilityHint', 'placeholder', 'title']) {
      const value: unknown = node.props[prop];
      if (typeof value === 'string') {
        out.push(value);
      }
    }
  }
  return out;
}

/** The strings that still carry English words once the markers are removed. */
export function englishLeftovers(
  strings: readonly string[],
  data: readonly string[] = [],
): string[] {
  return strings.filter((s) => {
    const rest = s.replace(/⟦[A-Za-z0-9_]+⟧/g, '');
    return /[A-Za-z]{2,}/.test(rest) && !data.includes(s);
  });
}

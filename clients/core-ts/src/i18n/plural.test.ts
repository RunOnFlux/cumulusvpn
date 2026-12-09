import { afterEach, describe, expect, it, vi } from 'vitest';
import { SUPPORTED_LOCALES } from './locales.js';
import { fallbackPluralCategory, pluralCategoriesOf, pluralCategory } from './plural.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fallbackPluralCategory', () => {
  it('matches Intl.PluralRules for integers 0..1000 in every locale', () => {
    for (const locale of SUPPORTED_LOCALES) {
      const rules = new Intl.PluralRules(locale);
      for (let n = 0; n <= 1000; n++) {
        expect(fallbackPluralCategory(locale, n), `${locale} ${n}`).toBe(rules.select(n));
      }
    }
  });
  it('matches Intl.PluralRules for large round numbers', () => {
    for (const locale of SUPPORTED_LOCALES) {
      const rules = new Intl.PluralRules(locale);
      for (const n of [1_000_000, 2_000_000, 1_000_001, 1_000_011, 5_000_000]) {
        expect(fallbackPluralCategory(locale, n), `${locale} ${n}`).toBe(rules.select(n));
      }
    }
  });
  it('treats non-integers as other', () => {
    expect(fallbackPluralCategory('en', 1.5)).toBe('other');
    expect(fallbackPluralCategory('ru', 2.5)).toBe('other');
  });
});

describe('pluralCategory', () => {
  it('uses Intl when present', () => {
    expect(pluralCategory('en', 1)).toBe('one');
    expect(pluralCategory('en', 2)).toBe('other');
  });
  it('falls back when Intl.PluralRules is missing', () => {
    vi.stubGlobal('Intl', { ...Intl, PluralRules: undefined });
    expect(pluralCategory('ru', 1)).toBe('one');
    expect(pluralCategory('ru', 2)).toBe('few');
    expect(pluralCategory('ru', 5)).toBe('many');
    expect(pluralCategory('ru', 21)).toBe('one');
    expect(pluralCategory('ar', 0)).toBe('zero');
    expect(pluralCategory('ar', 2)).toBe('two');
    expect(pluralCategory('ar', 3)).toBe('few');
    expect(pluralCategory('ar', 11)).toBe('many');
    expect(pluralCategory('ar', 100)).toBe('other');
    expect(pluralCategory('ja', 1)).toBe('other');
  });
  it('falls back when constructing Intl.PluralRules throws', () => {
    vi.stubGlobal('Intl', {
      ...Intl,
      PluralRules: function PluralRules() {
        throw new RangeError('unsupported');
      },
    });
    expect(pluralCategory('ru', 3)).toBe('few');
  });
});

describe('pluralCategoriesOf', () => {
  it('matches Intl for ar, as a set', () => {
    const expected = new Intl.PluralRules('ar').resolvedOptions().pluralCategories;
    expect(new Set(pluralCategoriesOf('ar'))).toEqual(new Set(expected));
  });
  it('fallback table agrees with Intl for every locale', () => {
    const fromIntl = new Map(
      SUPPORTED_LOCALES.map((l) => [l, new Set(pluralCategoriesOf(l))] as const),
    );
    vi.stubGlobal('Intl', { ...Intl, PluralRules: undefined });
    for (const locale of SUPPORTED_LOCALES) {
      expect(new Set(pluralCategoriesOf(locale)), locale).toEqual(fromIntl.get(locale));
    }
  });
  it('always includes other', () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(pluralCategoriesOf(locale)).toContain('other');
    }
  });
});

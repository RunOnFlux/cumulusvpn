import { describe, expect, it } from 'vitest';
import { detectLocale, isLocale, LOCALE_NAMES, RTL_LOCALES, SUPPORTED_LOCALES } from './locales.js';

describe('detectLocale', () => {
  it('matches exact and case-insensitive tags', () => {
    expect(detectLocale(['de'])).toBe('de');
    expect(detectLocale(['DE'])).toBe('de');
  });
  it('matches by language prefix', () => {
    expect(detectLocale(['pt-BR'])).toBe('pt');
    expect(detectLocale(['zh-TW'])).toBe('zh');
  });
  it('maps legacy aliases', () => {
    expect(detectLocale(['no'])).toBe('nb');
    expect(detectLocale(['nn-NO'])).toBe('nb');
    expect(detectLocale(['in'])).toBe('id');
  });
  it('falls through unsupported tags to en', () => {
    expect(detectLocale(['am', 'xx-YY'])).toBe('en');
    expect(detectLocale([])).toBe('en');
  });
  it('prefers the first supported entry', () => {
    expect(detectLocale(['am', 'fr', 'de'])).toBe('fr');
  });
  it('maps script and region subtags onto the language', () => {
    expect(detectLocale(['zh-Hant-TW', 'en'])).toBe('zh');
    expect(detectLocale(['zh-Hans'])).toBe('zh');
    expect(detectLocale(['pt-PT'])).toBe('pt');
    expect(detectLocale(['nb-NO'])).toBe('nb');
  });
  it('skips the unsupported legacy Hebrew code', () => {
    expect(detectLocale(['iw', 'fr'])).toBe('fr');
  });
});

describe('isLocale', () => {
  it('accepts every supported locale and rejects others', () => {
    for (const l of SUPPORTED_LOCALES) expect(isLocale(l)).toBe(true);
    expect(isLocale('xx')).toBe(false);
    expect(isLocale(42)).toBe(false);
  });
});

describe('locale tables', () => {
  it('has 26 locales with an endonym each, and RTL is a subset', () => {
    expect(SUPPORTED_LOCALES).toHaveLength(26);
    for (const l of SUPPORTED_LOCALES) expect(LOCALE_NAMES[l]).toBeTruthy();
    expect([...RTL_LOCALES]).toEqual(['ar', 'fa']);
  });
});

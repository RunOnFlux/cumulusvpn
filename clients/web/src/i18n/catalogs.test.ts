import { describe, expect, it } from 'vitest';
import { checkCatalogParity } from '@cumulusvpn/core';
import type { Catalog, Locale } from './index';
import { SUPPORTED_LOCALES } from './index';
import { en } from './locales/en';
import { es } from './locales/es';
import { pt } from './locales/pt';
import { fr } from './locales/fr';
import { de } from './locales/de';
import { it as itC } from './locales/it';
import { nl } from './locales/nl';
import { pl } from './locales/pl';
import { el } from './locales/el';
import { uk } from './locales/uk';
import { ru } from './locales/ru';
import { tr } from './locales/tr';
import { sv } from './locales/sv';
import { da } from './locales/da';
import { nb } from './locales/nb';
import { fi } from './locales/fi';
import { ar } from './locales/ar';
import { fa } from './locales/fa';
import { sw } from './locales/sw';
import { hi } from './locales/hi';
import { id } from './locales/id';
import { th } from './locales/th';
import { vi } from './locales/vi';
import { zh } from './locales/zh';
import { ja } from './locales/ja';
import { ko } from './locales/ko';

export const ALL_CATALOGS: Record<Locale, Catalog> = {
  en,
  es,
  pt,
  fr,
  de,
  it: itC,
  nl,
  pl,
  el,
  uk,
  ru,
  tr,
  sv,
  da,
  nb,
  fi,
  ar,
  fa,
  sw,
  hi,
  id,
  th,
  vi,
  zh,
  ja,
  ko,
};

describe('catalog parity with en', () => {
  for (const locale of SUPPORTED_LOCALES) {
    it(`${locale}: same keys, tags and params as en; only its own plural categories; renders cleanly`, () => {
      expect(checkCatalogParity(en, ALL_CATALOGS[locale], locale)).toEqual([]);
    });
  }
});

describe('no untranslated stubs', () => {
  for (const locale of SUPPORTED_LOCALES) {
    if (locale === 'en') continue;
    it(`${locale}: differs from English on sentinel keys`, () => {
      const catalog = ALL_CATALOGS[locale];
      expect(catalog.connect_lede).not.toBe(en.connect_lede);
      expect(catalog.upgrade_lede).not.toBe(en.upgrade_lede);
      expect(catalog.multihop_note).not.toBe(en.multihop_note);
      expect(catalog.dns_note).not.toBe(en.dns_note);
    });
  }
});

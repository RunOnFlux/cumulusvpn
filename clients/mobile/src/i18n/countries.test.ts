import { SUPPORTED_LOCALES } from '@cumulusvpn/core';
import { countryName, matchesCountryQuery } from './countries';
import { COUNTRY_NAMES_BY_LOCALE } from './countryNames.generated';
import { EN_COUNTRY_NAMES } from '../lib/gateways';

describe('countryName', () => {
  it('returns the English table for en, byte-identical to the old names', () => {
    expect(countryName('DE', 'en')).toBe('Germany');
    expect(countryName('AE', 'en')).toBe('United Arab Emirates');
    for (const [code, name] of Object.entries(EN_COUNTRY_NAMES)) {
      expect(countryName(code, 'en')).toBe(name);
    }
  });

  it('uses Intl.DisplayNames when it is available', () => {
    expect(countryName('DE', 'de')).toBe('Deutschland');
  });

  describe('without Intl.DisplayNames (Hermes on iOS and Android)', () => {
    const original = Intl.DisplayNames;
    beforeEach(() => {
      Object.defineProperty(Intl, 'DisplayNames', { value: undefined, configurable: true });
    });
    afterEach(() => {
      Object.defineProperty(Intl, 'DisplayNames', { value: original, configurable: true });
    });

    it('falls back to the generated table', () => {
      expect(countryName('DE', 'de')).toBe('Deutschland');
      expect(countryName('JP', 'ja')).toBe('日本');
    });

    it('uses the short Hong Kong name, and the long form for other codes', () => {
      expect(countryName('HK', 'de')).toBe('Hongkong');
      expect(countryName('HK', 'ja')).toBe('香港');
      expect(countryName('US', 'de')).toBe('Vereinigte Staaten');
    });

    it('falls back to the English name, then the upper-case code', () => {
      expect(countryName('XX', 'fr')).toBe('XX');
      expect(countryName('xx', 'fr')).toBe('XX');
    });
  });

  it('prefers Intl.DisplayNames over the table', () => {
    const original = Intl.DisplayNames;
    Object.defineProperty(Intl, 'DisplayNames', {
      value: class {
        of(): string {
          return 'from-intl';
        }
      },
      configurable: true,
    });
    try {
      expect(countryName('DE', 'de')).toBe('from-intl');
    } finally {
      Object.defineProperty(Intl, 'DisplayNames', { value: original, configurable: true });
    }
  });

  it('asks Intl.DisplayNames for the short style for Hong Kong only', () => {
    const original = Intl.DisplayNames;
    const styles: Record<string, string | undefined> = {};
    Object.defineProperty(Intl, 'DisplayNames', {
      value: class {
        private readonly style: string | undefined;
        constructor(_locales: unknown, options: { style?: string }) {
          this.style = options.style;
        }
        of(code: string): string {
          styles[code] = this.style;
          return code;
        }
      },
      configurable: true,
    });
    try {
      countryName('HK', 'de');
      countryName('US', 'de');
      expect(styles).toEqual({ HK: 'short', US: 'long' });
    } finally {
      Object.defineProperty(Intl, 'DisplayNames', { value: original, configurable: true });
    }
  });

  it('falls back to the table when Intl.DisplayNames throws', () => {
    const original = Intl.DisplayNames;
    Object.defineProperty(Intl, 'DisplayNames', {
      value: function Broken() {
        throw new RangeError('no data');
      },
      configurable: true,
    });
    try {
      expect(countryName('JP', 'ja')).toBe('日本');
    } finally {
      Object.defineProperty(Intl, 'DisplayNames', { value: original, configurable: true });
    }
  });

  it('returns the code for an unknown country', () => {
    expect(countryName('XX', 'fr')).toBe('XX');
  });
});

describe('generated table', () => {
  const nonEnglish = SUPPORTED_LOCALES.filter((l) => l !== 'en');

  it('covers the 25 non-English locales', () => {
    expect(Object.keys(COUNTRY_NAMES_BY_LOCALE).sort()).toEqual([...nonEnglish].sort());
    expect(nonEnglish).toHaveLength(25);
  });

  it.each(nonEnglish)('%s has a non-empty name for every English-table code', (locale) => {
    const table = COUNTRY_NAMES_BY_LOCALE[locale as keyof typeof COUNTRY_NAMES_BY_LOCALE];
    for (const code of Object.keys(EN_COUNTRY_NAMES)) {
      expect(typeof table[code]).toBe('string');
      expect(table[code]!.length).toBeGreaterThan(0);
    }
  });
});

describe('matchesCountryQuery', () => {
  it('matches the localized name', () => {
    expect(matchesCountryQuery('DE', 'deutsch', 'de')).toBe(true);
  });
  it('matches the English name in any locale', () => {
    expect(matchesCountryQuery('DE', 'germany', 'de')).toBe(true);
  });
  it('matches the ISO code', () => {
    expect(matchesCountryQuery('DE', 'de', 'ja')).toBe(true);
  });
  it('ignores case and accents', () => {
    expect(matchesCountryQuery('AT', 'osterreich', 'de')).toBe(true);
    expect(matchesCountryQuery('AT', 'ÖSTERREICH', 'de')).toBe(true);
  });
  it('rejects a query that matches nothing', () => {
    expect(matchesCountryQuery('DE', 'france', 'de')).toBe(false);
  });
  it('matches everything for an empty query', () => {
    expect(matchesCountryQuery('DE', '', 'de')).toBe(true);
  });
});

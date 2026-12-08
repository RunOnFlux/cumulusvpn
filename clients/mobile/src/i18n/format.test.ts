import { formatNumber, formatShortDate } from './format';

describe('formatNumber', () => {
  it('keeps English output identical to toFixed / String', () => {
    expect(formatNumber(12.34, 'en', 1)).toBe('12.3');
    expect(formatNumber(12, 'en', 1)).toBe('12.0');
    expect(formatNumber(1234, 'en')).toBe('1234');
  });

  it('uses locale digits and separators elsewhere', () => {
    expect(formatNumber(12.34, 'de', 1)).toBe('12,3');
  });

  it('falls back when Intl.NumberFormat is unavailable', () => {
    const real = Intl.NumberFormat;
    (Intl as { NumberFormat: unknown }).NumberFormat = undefined;
    try {
      expect(formatNumber(12.34, 'de', 1)).toBe('12.3');
      expect(formatNumber(1234, 'de')).toBe('1234');
    } finally {
      Intl.NumberFormat = real;
    }
  });
});

describe('formatShortDate', () => {
  const d = new Date(2026, 11, 8);

  it('keeps the hand-rolled English form', () => {
    expect(formatShortDate(d, 'en')).toBe('8 Dec 2026');
  });

  it('uses Intl.DateTimeFormat for other locales', () => {
    expect(formatShortDate(d, 'de')).toBe(
      new Intl.DateTimeFormat('de', { day: 'numeric', month: 'short', year: 'numeric' }).format(d),
    );
  });

  it('falls back to the English form without Intl.DateTimeFormat', () => {
    const real = Intl.DateTimeFormat;
    (Intl as { DateTimeFormat: unknown }).DateTimeFormat = undefined;
    try {
      expect(formatShortDate(d, 'de')).toBe('8 Dec 2026');
    } finally {
      Intl.DateTimeFormat = real;
    }
  });
});

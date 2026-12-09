import { I18nManager, Platform } from 'react-native';
import { monoFontFor, syncLayoutDirection, trackingFor } from './rtl';

// RN's I18nManager is a JS wrapper over the native module, so spy on it.
const allowRTL = jest.spyOn(I18nManager, 'allowRTL').mockImplementation(() => undefined);
const forceRTL = jest.spyOn(I18nManager, 'forceRTL').mockImplementation(() => undefined);

describe('syncLayoutDirection', () => {
  beforeEach(() => {
    allowRTL.mockClear();
    forceRTL.mockClear();
  });

  it('on iOS, always allows RTL, even for English', () => {
    // RCTI18nUtil persists allowRTL in NSUserDefaults and reads it before JS on
    // the next launch. A stored NO would keep a relaunch in ar/fa left to right.
    // iOS takes the direction from the app's resolved .lproj (ar and fa are the
    // only right-to-left ones), so allowing it is always safe.
    for (const l of ['en', 'de', 'ar', 'fa'] as const) {
      allowRTL.mockClear();
      syncLayoutDirection(l);
      expect(allowRTL).toHaveBeenCalledWith(true);
    }
  });

  it('on Android, forbids RTL for English', () => {
    const os = Platform.OS;
    Platform.OS = 'android';
    try {
      syncLayoutDirection('en');
      expect(allowRTL).toHaveBeenCalledWith(false);
    } finally {
      Platform.OS = os;
    }
  });

  it.each(['ar', 'fa'] as const)('allows RTL for %s', (locale) => {
    syncLayoutDirection(locale);
    expect(allowRTL).toHaveBeenCalledWith(true);
  });

  it('never forces a direction', () => {
    for (const l of ['en', 'ar', 'fa', 'de'] as const) {
      syncLayoutDirection(l);
    }
    expect(forceRTL).not.toHaveBeenCalled();
  });

  it('reports a pending restart only when the live direction differs', () => {
    // The jest environment reports isRTL === false.
    expect(syncLayoutDirection('en')).toBe(false);
    expect(syncLayoutDirection('ar')).toBe(true);
  });
});

describe('trackingFor', () => {
  it('keeps the tracking for Latin, CJK and Thai labels', () => {
    expect(trackingFor('en', 0.9)).toBe(0.9);
    expect(trackingFor('de', 0.9)).toBe(0.9);
    expect(trackingFor('ja', 0.4)).toBe(0.4);
  });
  it('drops it for Arabic script so the letters stay joined', () => {
    expect(trackingFor('ar', 0.9)).toBe(0);
    expect(trackingFor('fa', 0.4)).toBe(0);
  });
  it('drops it for Devanagari (hi), which also joins its letters', () => {
    expect(trackingFor('hi', 0.9)).toBe(0);
  });
});

describe('monoFontFor', () => {
  it('keeps the monospace face outside Arabic script', () => {
    for (const locale of ['en', 'de', 'hi', 'ja', 'th'] as const) {
      expect(monoFontFor(locale)).toBe('Menlo');
    }
  });

  it('uses the system face (undefined) for ar and fa', () => {
    expect(monoFontFor('ar')).toBeUndefined();
    expect(monoFontFor('fa')).toBeUndefined();
  });
});

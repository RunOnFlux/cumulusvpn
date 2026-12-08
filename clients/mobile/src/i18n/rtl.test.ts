import { I18nManager } from 'react-native';
import { syncLayoutDirection } from './rtl';

// RN's I18nManager is a JS wrapper over the native module, so spy on it.
const allowRTL = jest.spyOn(I18nManager, 'allowRTL').mockImplementation(() => undefined);
const forceRTL = jest.spyOn(I18nManager, 'forceRTL').mockImplementation(() => undefined);

describe('syncLayoutDirection', () => {
  beforeEach(() => {
    allowRTL.mockClear();
    forceRTL.mockClear();
  });

  it('forbids RTL for English', () => {
    syncLayoutDirection('en');
    expect(allowRTL).toHaveBeenCalledWith(false);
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

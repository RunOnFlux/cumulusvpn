/**
 * Device-language detection: the native source is stubbed (the iOS ordering and
 * the native method are Task 4's); this pins the code mapping and the failure
 * modes of the JS bridge.
 */
import { NativeModules } from 'react-native';
import { RTL_LOCALES, detectLocale } from '@cumulusvpn/core';
import { act, create } from 'react-test-renderer';
import { Text } from 'react-native';
import { I18nProvider, useI18n } from './I18nProvider';
import { getPreferredLanguages } from '../native/preferredLanguages';

jest.mock('../native/preferredLanguages', () => ({ getPreferredLanguages: jest.fn() }));
const mockPreferred = getPreferredLanguages as jest.Mock;

function Probe(): React.JSX.Element {
  return <Text>{useI18n().locale}</Text>;
}

async function detected(languages: readonly string[]): Promise<string> {
  mockPreferred.mockResolvedValue(languages);
  let r!: ReturnType<typeof create>;
  await act(async () => {
    r = create(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );
  });
  const out = r.root.findByType(Text).props.children as string;
  act(() => r.unmount());
  return out;
}

describe('device language detection', () => {
  it.each([
    [['de-AT'], 'de'],
    [['zh-Hant-TW', 'en'], 'zh'],
    [['pt-PT'], 'pt'],
    [['nb-NO'], 'nb'],
    [['no'], 'nb'],
    [['in-ID'], 'id'],
    [['in'], 'id'],
    [['ar-EG'], 'ar'],
    [['fa-IR'], 'fa'],
    // Hebrew is an RTL language we do not ship: English (so no RTL allowance, see rtl.test.ts).
    [['he-IL'], 'en'],
    [['iw'], 'en'],
    [['he-IL', 'de'], 'de'],
    [[], 'en'],
  ])('%j -> %s', async (languages, expected) => {
    expect(await detected(languages)).toBe(expected);
  });

  it('falls back to English when the native source rejects', async () => {
    mockPreferred.mockRejectedValue(new Error('boom'));
    let r!: ReturnType<typeof create>;
    await act(async () => {
      r = create(
        <I18nProvider>
          <Probe />
        </I18nProvider>,
      );
    });
    expect(r.root.findByType(Text).props.children).toBe('en');
  });
});

describe('getPreferredLanguages (JS bridge)', () => {
  const actual = jest.requireActual('../native/preferredLanguages') as {
    getPreferredLanguages: () => Promise<readonly string[]>;
  };
  const modules = NativeModules as Record<string, unknown>;
  afterEach(() => {
    delete modules.CumulusIdentity;
  });

  it('resolves [] when the module is absent', async () => {
    delete modules.CumulusIdentity;
    await expect(actual.getPreferredLanguages()).resolves.toEqual([]);
  });

  it('resolves [] when the method is absent', async () => {
    modules.CumulusIdentity = {};
    await expect(actual.getPreferredLanguages()).resolves.toEqual([]);
  });

  it('resolves [] when the native call rejects', async () => {
    modules.CumulusIdentity = { preferredLanguages: () => Promise.reject(new Error('x')) };
    await expect(actual.getPreferredLanguages()).resolves.toEqual([]);
  });

  it('passes the native list through, dropping non-strings', async () => {
    modules.CumulusIdentity = { preferredLanguages: async () => ['fr-FR', 7, 'en'] };
    await expect(actual.getPreferredLanguages()).resolves.toEqual(['fr-FR', 'en']);
  });
});

/**
 * Same table as android/.../i18n/AppLocaleTest.kt: AppLocale.kt picks the native
 * layout direction by this rule, so text language and direction always agree.
 */
describe('same rule as AppLocale.kt (native layout direction)', () => {
  it.each([
    [['ar-EG'], 'ar'],
    [['fa-IR'], 'fa'],
    [['xx-YY', 'fa-IR', 'en'], 'fa'],
    [['cy-GB', 'ar'], 'ar'],
    [['en-US', 'ar'], 'en'],
    [['de-DE', 'fa'], 'de'],
    [['zh-Hant-TW'], 'zh'],
    [['zh-Hans-CN'], 'zh'],
    [['pt-BR'], 'pt'],
    [['no-NO'], 'nb'],
    [['nn'], 'nb'],
    [['in'], 'id'],
    [['AR'], 'ar'],
    [['cy', 'xx'], 'en'],
    [[], 'en'],
  ])('%j -> %s', (languages, want) => {
    const got = detectLocale(languages);
    expect(got).toBe(want);
    expect(RTL_LOCALES.includes(got)).toBe(want === 'ar' || want === 'fa');
  });
});

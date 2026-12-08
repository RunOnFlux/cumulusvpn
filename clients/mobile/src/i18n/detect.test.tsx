/**
 * Device-language detection: the native source is stubbed (the iOS ordering and
 * the native method are Task 4's); this pins the code mapping and the failure
 * modes of the JS bridge.
 */
import { NativeModules } from 'react-native';
import { act, create } from 'react-test-renderer';
import { Text } from 'react-native';
import { I18nProvider, useI18n } from './I18nProvider';
import { getPreferredLanguages } from '../native/preferredLanguages';

jest.mock('../native/preferredLanguages', () => ({ getPreferredLanguages: jest.fn() }));
const mockPreferred = getPreferredLanguages as jest.Mock;

function Probe(): React.JSX.Element {
  const { locale, isRtl } = useI18n();
  return <Text>{`${locale}|${isRtl ? 'rtl' : 'ltr'}`}</Text>;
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
    [['de-AT'], 'de|ltr'],
    [['zh-Hant-TW', 'en'], 'zh|ltr'],
    [['pt-PT'], 'pt|ltr'],
    [['nb-NO'], 'nb|ltr'],
    [['no'], 'nb|ltr'],
    [['in-ID'], 'id|ltr'],
    [['in'], 'id|ltr'],
    [['ar-EG'], 'ar|rtl'],
    [['fa-IR'], 'fa|rtl'],
    // Hebrew is an RTL language we do not ship: English, left-to-right.
    [['he-IL'], 'en|ltr'],
    [['iw'], 'en|ltr'],
    [['he-IL', 'de'], 'de|ltr'],
    [[], 'en|ltr'],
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
    expect(r.root.findByType(Text).props.children).toBe('en|ltr');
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

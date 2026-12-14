/**
 * Settings → Language (#221): Android picks in-app and writes the OS per-app
 * language; iOS opens the app's Settings page; an RTL switch shows a restart notice.
 */
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { I18nManager, Linking, NativeModules, Platform, Text } from 'react-native';
import { LanguageSection } from './LanguageSection';
import { withI18n } from '../test/withI18n';

const native = {
  getAppLanguage: jest.fn(async (): Promise<string | null> => null),
  setAppLanguage: jest.fn(async (_tag: string | null) => undefined),
  preferredLanguages: jest.fn(async () => ['en-US']),
};

async function render(): Promise<ReactTestRenderer> {
  let r!: ReactTestRenderer;
  await act(async () => {
    r = create(withI18n(<LanguageSection />, 'en'));
  });
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

async function press(r: ReactTestRenderer, label: string): Promise<void> {
  const target = r.root.findAll(
    (n) =>
      typeof n.props.onPress === 'function' &&
      n.findAllByType(Text).some((t) => [t.props.children].flat().join('') === label),
  )[0];
  if (!target) {
    throw new Error(`no button "${label}" in ${JSON.stringify(texts(r))}`);
  }
  await act(async () => {
    target.props.onPress();
  });
}

const original = Platform.OS;
beforeEach(() => {
  jest.clearAllMocks();
  NativeModules.CumulusIdentity = native;
});
afterEach(() => {
  Platform.OS = original;
  delete NativeModules.CumulusIdentity;
});

describe('Android', () => {
  beforeEach(() => {
    Platform.OS = 'android';
  });

  it('shows the phone language as the default and lists every language by its own name', async () => {
    const r = await render();
    await press(r, 'Phone language · English');
    const shown = texts(r);
    expect(shown).toContain('Deutsch');
    expect(shown).toContain('العربية');
    expect(shown).toContain('日本語');
  });

  it('writes the Android tag for the picked language', async () => {
    const r = await render();
    await press(r, 'Phone language · English');
    await press(r, 'Deutsch');
    expect(native.setAppLanguage).toHaveBeenLastCalledWith('de');

    await press(r, 'English');
    await press(r, LOCALE_ZH);
    expect(native.setAppLanguage).toHaveBeenLastCalledWith('zh-Hans');
  });

  it('clears the choice for "Phone language"', async () => {
    native.getAppLanguage.mockResolvedValueOnce('de');
    const r = await render();
    await press(r, 'English');
    await press(r, 'Phone language');
    expect(native.setAppLanguage).toHaveBeenLastCalledWith(null);
  });

  it('shows a restart notice only when the layout direction changes', async () => {
    // A locale change recreates the Android activity, so the notice must be
    // derived from state (and survive a remount), not a one-shot dialog.
    const notice = 'Restart CumulusVPN to switch the layout direction.';
    const r = await render();
    await press(r, 'Phone language · English');
    await press(r, 'Deutsch');
    expect(texts(r)).not.toContain(notice);

    expect(I18nManager.isRTL).toBe(false);
    await press(r, 'English');
    await press(r, 'العربية');
    expect(texts(r)).toContain(notice);

    // After the activity is recreated the screen mounts fresh.
    native.getAppLanguage.mockResolvedValueOnce('ar');
    const again = await render();
    expect(texts(again)).toContain(notice);
  });
});

describe('iOS', () => {
  it('opens the app page in Settings instead of an in-app list', async () => {
    Platform.OS = 'ios';
    // iOS has no setter: the module only reports the preferred languages.
    NativeModules.CumulusIdentity = { preferredLanguages: native.preferredLanguages };
    const openSettings = jest.spyOn(Linking, 'openSettings').mockResolvedValue(undefined);
    const r = await render();
    expect(texts(r)).toContain('Change it in Settings');
    await press(r, 'English');
    expect(openSettings).toHaveBeenCalled();
    expect(native.setAppLanguage).not.toHaveBeenCalled();
    openSettings.mockRestore();
  });
});

const LOCALE_ZH = '中文';

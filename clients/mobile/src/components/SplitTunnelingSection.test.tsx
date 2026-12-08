/**
 * Split tunneling: the mode radios, notes, warnings, IP rule list and the app
 * picker, all from the catalog with the English unchanged.
 */
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Platform, Text, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EMPTY_POLICY, type SplitPolicy } from '@cumulusvpn/core';
import { SplitTunnelingSection } from './SplitTunnelingSection';
import { withI18n } from '../test/withI18n';
import { englishLeftovers, useMarkerCatalog, visibleStrings } from '../test/markerCatalog';

jest.mock('../native/CumulusTunnel', () => ({
  CumulusTunnel: {
    listInstalledApps: jest.fn(async () => [
      { packageName: 'org.example.mail', label: 'Example Mail' },
      { packageName: 'org.example.maps', label: 'Example Maps' },
    ]),
  },
}));

type Props = Partial<Parameters<typeof SplitTunnelingSection>[0]>;

async function render(
  policy: Partial<SplitPolicy> | null,
  props: Props = {},
  locale: 'en' | 'de' = 'en',
): Promise<ReactTestRenderer> {
  await AsyncStorage.clear();
  if (policy) {
    await AsyncStorage.setItem('cvpn:splitPolicy', JSON.stringify({ ...EMPTY_POLICY, ...policy }));
  }
  let r!: ReactTestRenderer;
  await act(async () => {
    r = create(
      withI18n(
        <SplitTunnelingSection
          tier="premium"
          killSwitch={false}
          locked={false}
          canUpgrade
          {...props}
        />,
        locale,
      ),
    );
  });
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

/** Press the button whose text matches (the picker's opener). */
async function pressButton(r: ReactTestRenderer, label: RegExp): Promise<void> {
  const button = r.root.findAll(
    (n) =>
      typeof n.props.onPress === 'function' &&
      n.findAllByType(Text).some((t) => label.test(String(t.props.children))),
  )[0];
  if (!button) {
    throw new Error(`no button matching ${String(label)}`);
  }
  await act(async () => button.props.onPress());
}

const labels = (r: ReactTestRenderer): string[] =>
  r.root
    .findAll((n) => typeof n.props.accessibilityLabel === 'string')
    .map((n) => n.props.accessibilityLabel as string);

describe('<SplitTunnelingSection />', () => {
  const original = Platform.OS;
  afterEach(() => {
    Platform.OS = original;
  });

  it('lists the three modes and the local network switch', async () => {
    const r = await render(null);
    expect(texts(r)).toEqual([
      'Off',
      'Exclude listed',
      'Only these',
      'Allow local network access (printers, NAS, casting)',
    ]);
  });

  it('points a free user to Premium without giving them the modes', async () => {
    const r = await render(null, { tier: 'free' });
    expect(texts(r)).toContain(
      'Split tunneling is a Premium feature — upgrade to route only the traffic you choose.',
    );
  });

  it('warns what each mode exposes', async () => {
    const exclude = await render({ mode: 'exclude' });
    expect(texts(exclude)).toContain(
      'Excluded traffic leaves this device unprotected and shows your real IP address.',
    );
    const include = await render({ mode: 'include' });
    expect(texts(include)).toContain(
      'Only the listed destinations are protected — everything else shows your real IP address.',
    );
  });

  it('says when rules apply, depending on whether a session exists', async () => {
    expect(texts(await render({ mode: 'exclude' }))).toContain('Rules apply when you connect.');
    expect(texts(await render({ mode: 'exclude' }, { locked: true }))).toContain(
      'Rules apply the next time you connect.',
    );
  });

  it('explains the kill switch conflict on iOS', async () => {
    Platform.OS = 'ios';
    const r = await render({ mode: 'exclude' }, { killSwitch: true });
    expect(texts(r)).toContain(
      'The kill switch routes all traffic through the VPN, so these rules are not applied while it is on. Turn the kill switch off to use split tunneling.',
    );
  });

  it('says plainly that per-app rules are not available on iPhone', async () => {
    Platform.OS = 'ios';
    const r = await render({ mode: 'exclude' });
    expect(texts(r)).toContain(
      'Per-app rules aren’t available on iPhone and iPad — Apple restricts per-app VPN routing to devices managed by an organisation. IP rules below work normally.',
    );
  });

  describe('IP rules', () => {
    it('shows the empty state, the field and the add button', async () => {
      Platform.OS = 'ios';
      const r = await render({ mode: 'exclude' });
      const input = r.root.findByType(TextInput);
      expect(input.props.placeholder).toBe('e.g. 192.168.0.0/16 or 203.0.113.7');
      expect(input.props.accessibilityLabel).toBe('IP address or CIDR range');
      expect(texts(r)).toEqual(
        expect.arrayContaining(['Add', 'No IP rules yet — add a range above.']),
      );
    });

    it('lists a rule with a labelled remove button', async () => {
      Platform.OS = 'ios';
      const r = await render({
        mode: 'exclude',
        rules: [{ kind: 'cidr', value: '10.0.0.0/8' }],
      });
      expect(texts(r)).toContain('10.0.0.0/8');
      expect(labels(r)).toContain('Remove rule 10.0.0.0/8');
    });

    it('rejects a bad range with the translated sentence', async () => {
      Platform.OS = 'ios';
      const r = await render({ mode: 'exclude' });
      await act(async () => r.root.findByType(TextInput).props.onChangeText('nonsense'));
      await act(async () => {
        r.root
          .findAll((n) => n.props.accessibilityRole === 'button' && n.props.onPress)[0]!
          .props.onPress();
      });
      expect(texts(r)).toContain('Not a valid IP address or CIDR range.');
    });
  });

  describe('Android app rules', () => {
    beforeEach(() => {
      Platform.OS = 'android';
    });

    it('offers the right button for the mode and labels the remove button', async () => {
      const exclude = await render({
        mode: 'exclude',
        rules: [
          { kind: 'app', value: 'org.example.mail', label: 'Example Mail', platform: 'android' },
        ],
      });
      expect(texts(exclude)).toContain('Exclude an app…');
      expect(labels(exclude)).toContain('Remove app rule Example Mail');
      const include = await render({ mode: 'include' });
      expect(texts(include)).toContain('Add an app…');
    });

    it('opens the picker with its title, search and rows', async () => {
      const r = await render({ mode: 'exclude' });
      await pressButton(r, /^Exclude an app…$/);
      expect(texts(r)).toEqual(
        expect.arrayContaining(['Choose an app', 'Done', 'Example Mail', 'Example Maps']),
      );
      expect(
        r.root.findAllByType(TextInput).some((i) => i.props.placeholder === 'Search apps'),
      ).toBe(true);
      act(() => r.unmount());
    });

    it('says when the app list could not be loaded', async () => {
      const { CumulusTunnel } = jest.requireMock('../native/CumulusTunnel') as {
        CumulusTunnel: { listInstalledApps?: (() => Promise<unknown[]>) | undefined };
      };
      const list = CumulusTunnel.listInstalledApps;
      CumulusTunnel.listInstalledApps = undefined;
      try {
        const r = await render({ mode: 'exclude' });
        await pressButton(r, /^Exclude an app…$/);
        expect(texts(r)).toContain('Could not load the app list.');
        act(() => r.unmount());
      } finally {
        CumulusTunnel.listInstalledApps = list;
      }
    });
  });

  describe('catalog only', () => {
    useMarkerCatalog('de');

    it.each(['ios', 'android'] as const)('shows no English of its own on %s', async (os) => {
      Platform.OS = os;
      const r = await render(
        { mode: 'exclude', rules: [{ kind: 'cidr', value: '10.0.0.0/8' }] },
        { locked: true, killSwitch: true },
        'de',
      );
      const shown = visibleStrings(r);
      expect(shown.length).toBeGreaterThan(8);
      expect(englishLeftovers(shown, ['10.0.0.0/8'])).toEqual([]);
    });

    it('translates the app picker too', async () => {
      Platform.OS = 'android';
      const r = await render({ mode: 'include' }, {}, 'de');
      await pressButton(r, /^⟦split_(add|exclude)_app⟧$/);
      const shown = visibleStrings(r);
      act(() => r.unmount());
      expect(shown).toContain('⟦split_picker_title⟧');
      expect(
        englishLeftovers(shown, [
          'Example Mail',
          'Example Maps',
          'org.example.mail',
          'org.example.maps',
        ]),
      ).toEqual([]);
    });

    it("translates a non-premium user's note", async () => {
      const r = await render(null, { tier: 'free' }, 'de');
      expect(englishLeftovers(visibleStrings(r))).toEqual([]);
    });
  });
});

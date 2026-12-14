/**
 * Settings: the section headings, rows and links read from the catalog (English
 * byte-identical), the plan line is a plural, and store builds that hide the
 * upgrade flow keep the plain status line.
 */
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Platform, Text } from 'react-native';
import { SettingsScreen } from './SettingsScreen';
import type { VpnActions, VpnModel } from '../state/useVpn';
import { withI18n } from '../test/withI18n';
import { englishLeftovers, useMarkerCatalog, visibleStrings } from '../test/markerCatalog';

jest.mock('../native/CumulusTunnel', () => ({ CumulusTunnel: {} }));
jest.mock('@react-native-clipboard/clipboard', () => ({
  __esModule: true,
  default: { setString: jest.fn() },
}));

function makeVpn(over: Partial<VpnModel> = {}): VpnModel & VpnActions {
  return {
    state: 'disconnected',
    tier: 'free',
    paidUntil: null,
    keypair: null,
    payment: null,
    killSwitch: false,
    nodeDiversity: false,
    notifDetails: true,
    autoConnect: false,
    transportMode: 'auto',
    identityBackup: { enabled: true, where: null, other: null },
    identityRestored: false,
    ...over,
  } as unknown as VpnModel & VpnActions;
}

async function render(
  vpn: VpnModel & VpnActions,
  props: { onOpenUpgrade?: () => void; canUpgrade?: boolean; locale?: 'en' | 'de' } = {},
): Promise<ReactTestRenderer> {
  let r!: ReactTestRenderer;
  await act(async () => {
    r = create(
      withI18n(
        <SettingsScreen
          vpn={vpn}
          onClose={() => undefined}
          onOpenUpgrade={props.onOpenUpgrade}
          onOpenPrivacy={() => undefined}
          canUpgrade={props.canUpgrade ?? true}
        />,
        props.locale,
      ),
    );
  });
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

const labels = (r: ReactTestRenderer): string[] =>
  r.root
    .findAll((n) => typeof n.props.accessibilityLabel === 'string')
    .map((n) => n.props.accessibilityLabel as string);

describe('<SettingsScreen />', () => {
  useMarkerCatalog('de');
  const original = Platform.OS;
  afterEach(() => {
    Platform.OS = original;
    jest.useRealTimers();
  });

  it('shows every section and row in English, byte-identical', async () => {
    Platform.OS = 'android';
    const lines = texts(await render(makeVpn(), { onOpenUpgrade: () => undefined }));
    expect(lines).toEqual(
      expect.arrayContaining([
        'Settings',
        'Done',
        'Plan',
        'Limited to 100 KB/s — tap to upgrade',
        'Connection',
        'Auto-connect on launch',
        'Connect automatically when the app opens',
        'Kill switch',
        'Block all traffic if the VPN drops',
        'Stealth mode',
        'Disguise VPN traffic to get through blocking. Slower.',
        'Node diversity',
        'Force multi-hop entry and exit onto different networks',
        'Notification details',
        'Show the connected route in the ongoing VPN notification',
        'DNS',
        'Split tunneling',
        'Your identity',
        'Privacy & support',
        'What data we collect',
        'Privacy Policy',
        'Terms of Service',
        'Support',
        'About',
        'Version',
        'Directory trust key',
        'cumulusvpn.com',
        'Decentralized WireGuard VPN on Flux Cloud. No logs; your key stays on this device, in its encrypted backup while that is on, and in any recovery key you save.',
      ]),
    );
    expect(lines).toContainEqual(expect.stringMatching(/^CumulusVPN \d+\.\d+\.\d+/));
  });

  it('lets a long title shrink so Done stays on screen at large text sizes', async () => {
    const r = await render(makeVpn({}));
    const title = r.root.findAllByType(Text).find((n) => n.props.children === 'Settings');
    expect(title?.props.numberOfLines).toBe(2);
    expect(title?.props.adjustsFontSizeToFit).toBe(true);
    const flat = Object.assign({}, ...[title?.props.style].flat(Infinity).filter(Boolean));
    expect(flat.flexShrink).toBe(1);
  });

  it('keeps the device code and trust key on one line beside long labels', async () => {
    const r = await render(
      makeVpn({ payment: { code: 'ABCD1234' } } as unknown as Partial<VpnModel>),
    );
    const nodes = r.root.findAllByType(Text);
    const code = nodes.find((n) => n.props.children === 'ABCD1234');
    expect(code?.props.numberOfLines).toBe(1);
    expect(code?.props.adjustsFontSizeToFit).toBe(true);
    const key = nodes.find(
      (n) => typeof n.props.children === 'string' && n.props.children.endsWith('…'),
    );
    expect(key?.props.numberOfLines).toBe(1);
    const label = nodes.find((n) => n.props.children === 'Directory trust key');
    const flat = Object.assign({}, ...[label?.props.style].flat(Infinity).filter(Boolean));
    expect(flat.flexShrink).toBe(1);
  });

  it('locks the diversity row while a session exists and says why', async () => {
    const lines = texts(await render(makeVpn({ state: 'connected' })));
    expect(lines).toContain(
      'Force multi-hop entry and exit onto different networks — disconnect to change',
    );
  });

  it('labels the plan row for the tier, and has no upgrade wording without a purchase flow', async () => {
    const free = await render(makeVpn(), { onOpenUpgrade: () => undefined });
    expect(labels(free)).toContain('Upgrade to Premium');
    const premium = await render(makeVpn({ tier: 'premium' }), { onOpenUpgrade: () => undefined });
    expect(labels(premium)).toContain('Manage your Premium plan');
    const plain = await render(makeVpn());
    expect(texts(plain)).toContain('Limited to 100 KB/s');
    expect(texts(plain).join('\n')).not.toContain('tap to upgrade');
  });

  it('describes the premium plan with a plural day count', async () => {
    jest.useFakeTimers({ now: new Date('2026-12-08T12:00:00Z') });
    const day = await render(
      makeVpn({ tier: 'premium', paidUntil: '2026-12-09T12:00:00Z' } as Partial<VpnModel>),
    );
    expect(texts(day)).toContainEqual(expect.stringMatching(/^Active until .+ · 1 day left$/));
    const days = await render(
      makeVpn({ tier: 'premium', paidUntil: '2026-12-18T12:00:00Z' } as Partial<VpnModel>),
    );
    expect(texts(days)).toContainEqual(expect.stringMatching(/^Active until .+ · 10 days left$/));
    const unknown = await render(makeVpn({ tier: 'premium' }));
    expect(texts(unknown)).toContain('Full speed on every gateway');
  });

  it('shows the device code row with its copy affordances', async () => {
    const r = await render(
      makeVpn({ payment: { code: 'ABCD1234' } } as unknown as Partial<VpnModel>),
    );
    expect(texts(r)).toEqual(expect.arrayContaining(['Device code', 'ABCD1234', 'Copy']));
    expect(labels(r)).toEqual(expect.arrayContaining(['Device code', 'Copy device code']));
  });

  it('labels the Flux attribution and the privacy row for screen readers', async () => {
    const r = await render(makeVpn());
    expect(labels(r)).toEqual(
      expect.arrayContaining([
        'What data CumulusVPN collects and how it is used',
        'Powered by Flux — opens runonflux.com',
      ]),
    );
  });

  it('shows no English of its own, including the DNS, split-tunnel and identity sections', async () => {
    Platform.OS = 'android';
    // Data the screen shows as is: provider names, the version, the directory key, the domain.
    const data = [
      'Cloudflare',
      'Google Public DNS',
      'Quad9',
      'DNS4EU',
      'AdGuard DNS',
      'Cloudflare for Families',
      'cumulusvpn.com',
      // Language names are shown in their own language, never translated.
      'Deutsch',
    ];
    const r = await render(
      makeVpn({
        tier: 'premium',
        paidUntil: '2099-01-01T00:00:00Z',
        payment: { code: 'ABCD1234' },
        identityBackup: { enabled: true, where: 'device', other: null },
        state: 'connected',
      } as unknown as Partial<VpnModel>),
      { locale: 'de', onOpenUpgrade: () => undefined },
    );
    const strings = visibleStrings(r);
    expect(strings.length).toBeGreaterThan(30);
    expect(
      englishLeftovers(strings, data).filter(
        (s) => !/^CumulusVPN \d|^ABCD1234$|^[A-Za-z0-9+/]{16}…$/.test(s),
      ),
    ).toEqual([]);
  });
});

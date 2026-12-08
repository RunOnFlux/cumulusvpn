/**
 * Right-to-left layout: directional glyphs flip with the live layout direction
 * (`I18nManager.isRTL`, what `useI18n().isRtl` reports), the technical strings
 * that must never reorder stay left-to-right, and no screen hard-codes a side.
 */
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { I18nManager, StyleSheet, Text, View } from 'react-native';
import type { GatewayInfo } from '@cumulusvpn/core';
import { arrowFor, backChevronFor, chevronFor } from './rtl';
import { SettingsScreen } from '../screens/SettingsScreen';
import { DisclosureScreen } from '../screens/DisclosureScreen';
import { CountryPickerScreen } from '../screens/CountryPickerScreen';
import { ConnectScreen } from '../screens/ConnectScreen';
import { ErrorMessage } from '../components/ErrorMessage';
import { Qr } from '../components/Qr';
import type { Country, RouteEndpoint } from '../lib/gateways';
import type { VpnActions, VpnModel } from '../state/useVpn';
import { withI18n } from '../test/withI18n';

jest.mock('../native/CumulusTunnel', () => ({ CumulusTunnel: {} }));
jest.mock('@react-native-clipboard/clipboard', () => ({
  __esModule: true,
  default: { setString: jest.fn() },
}));

// The app's tsconfig has no Node types, so the few Node APIs this test needs are
// typed by hand (jest provides `__dirname` and the real modules at run time).
declare const __dirname: string;
interface DirEntry {
  readonly name: string;
  isDirectory(): boolean;
}
const fs = jest.requireActual('fs') as {
  readdirSync(dir: string, options: { withFileTypes: true }): DirEntry[];
  readFileSync(file: string, encoding: 'utf8'): string;
};
const path = jest.requireActual('path') as {
  resolve(...parts: string[]): string;
  join(...parts: string[]): string;
  relative(from: string, to: string): string;
};

const mounted: ReactTestRenderer[] = [];
let replaced: { restore: () => void } | null = null;

beforeEach(() => {
  jest.spyOn(I18nManager, 'allowRTL').mockImplementation(() => undefined);
});

afterEach(() => {
  replaced?.restore();
  replaced = null;
  act(() => mounted.splice(0).forEach((r) => r.unmount()));
  jest.restoreAllMocks();
});

/** Make the live layout right-to-left, as it is after the OS applies ar/fa. */
function liveRtl(rtl: boolean): void {
  replaced?.restore();
  replaced = jest.replaceProperty(I18nManager, 'isRTL', rtl);
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

function mount(ui: React.ReactElement): ReactTestRenderer {
  let r!: ReactTestRenderer;
  act(() => {
    r = create(ui);
  });
  mounted.push(r);
  return r;
}

const country: Country = {
  id: 'DE',
  code: 'DE',
  flag: '🇩🇪',
  name: 'Germany',
  city: 'Frankfurt',
  nodeCount: 3,
  best: { ip: '1.2.3.4', country: 'DE', city: 'Frankfurt', load: 0.2 } as unknown as GatewayInfo,
  ips: ['1.2.3.4'],
  latencyMs: 12,
};
const endpoint: RouteEndpoint = {
  code: 'DE',
  flag: '🇩🇪',
  name: 'Germany',
  city: 'Frankfurt',
  ip: '1.2.3.4',
  controlUrl: 'http://1.2.3.4:51821',
};

function makeVpn(over: Partial<VpnModel>): VpnModel & VpnActions {
  return {
    state: 'disconnected',
    selected: null,
    locations: [country],
    countries: [country],
    booting: false,
    discovering: false,
    connectedSince: null,
    activeEntry: null,
    activeExit: null,
    splitActive: false,
    speed: { down: 0, up: 0 },
    pingMs: null,
    status: null,
    multihop: false,
    routeStyle: 'single',
    tier: 'free',
    entry: null,
    exit: null,
    killSwitch: false,
    blocked: false,
    error: null,
    nodeDiversity: false,
    notifDetails: true,
    autoConnect: false,
    transportMode: 'auto',
    paidUntil: null,
    keypair: null,
    payment: null,
    identityBackup: { enabled: true, where: null, other: null },
    identityRestored: false,
    ...over,
  } as unknown as VpnModel & VpnActions;
}

const settings = (locale: 'en' | 'ar'): ReactTestRenderer =>
  mount(
    withI18n(
      <SettingsScreen
        vpn={makeVpn({})}
        onClose={() => undefined}
        onOpenPrivacy={() => undefined}
        canUpgrade
      />,
      locale,
    ),
  );

const flat = (style: unknown): Record<string, unknown> =>
  (StyleSheet.flatten(style as never) ?? {}) as Record<string, unknown>;

describe('direction-aware glyph helpers', () => {
  it('chevronFor points toward the end of a row', () => {
    expect(chevronFor(false)).toBe('›');
    // Led by U+200E so a right-to-left paragraph does not mirror the glyph.
    expect(chevronFor(true)).toBe('\u200E‹');
  });

  it('backChevronFor points toward the start of a row', () => {
    expect(backChevronFor(false)).toBe('‹');
    expect(backChevronFor(true)).toBe('\u200E›');
  });

  it('arrowFor points from the start toward the end of a row', () => {
    expect(arrowFor(false)).toBe('→');
    expect(arrowFor(true)).toBe('←');
  });
});

describe('directional glyphs follow the live layout direction', () => {
  it('Settings rows render ‹ under ar when the layout is RTL', () => {
    liveRtl(true);
    const lines = texts(settings('ar'));
    expect(lines).toContain('\u200E‹');
    expect(lines).not.toContain('›');
  });

  it('Settings rows keep › in a left-to-right layout', () => {
    liveRtl(false);
    const lines = texts(settings('en'));
    expect(lines).toContain('›');
    expect(lines).not.toContain('‹');
  });

  it('the Disclosure privacy link flips its chevron', () => {
    liveRtl(true);
    const lines = texts(mount(withI18n(<DisclosureScreen />, 'ar')));
    expect(lines).toContain('\u200E‹');
    expect(lines).not.toContain('›');
  });

  it('the Connect location row flips its chevron', () => {
    liveRtl(true);
    const r = mount(
      withI18n(
        <ConnectScreen
          vpn={makeVpn({})}
          onOpenCountries={() => undefined}
          onOpenEntry={() => undefined}
          onOpenExit={() => undefined}
          onOpenSettings={() => undefined}
        />,
        'ar',
      ),
    );
    expect(texts(r)).toContain('\u200E‹');
    expect(texts(r)).not.toContain('›');
  });

  it('the Connect hop arrow points from entry to exit in both directions', () => {
    for (const [rtl, arrow] of [
      [false, '→'],
      [true, '←'],
    ] as const) {
      liveRtl(rtl);
      const r = mount(
        withI18n(
          <ConnectScreen
            vpn={makeVpn({ multihop: true, routeStyle: 'multihop-same-country' })}
            onOpenCountries={() => undefined}
            onOpenEntry={() => undefined}
            onOpenExit={() => undefined}
            onOpenSettings={() => undefined}
          />,
          rtl ? 'ar' : 'en',
        ),
      );
      expect(texts(r)).toContain(arrow);
      expect(texts(r)).not.toContain(rtl ? '→' : '←');
    }
  });

  it('the connected route line points from entry to exit in both directions', () => {
    for (const [rtl, arrow] of [
      [false, '→'],
      [true, '←'],
    ] as const) {
      liveRtl(rtl);
      const r = mount(
        withI18n(
          <ConnectScreen
            vpn={makeVpn({
              state: 'connected',
              multihop: true,
              routeStyle: 'multihop-same-country',
              activeEntry: endpoint,
              activeExit: { ...endpoint, code: 'FR', name: 'France' },
            })}
            onOpenCountries={() => undefined}
            onOpenEntry={() => undefined}
            onOpenExit={() => undefined}
            onOpenSettings={() => undefined}
          />,
          rtl ? 'ar' : 'en',
        ),
      );
      expect(texts(r)).toContain(`  ${arrow}  `);
      expect(texts(r)).not.toContain(`  ${rtl ? '→' : '←'}  `);
    }
  });

  it('the country picker chevron and back glyph flip with the layout', () => {
    const berlin = { ...country, id: 'DE:Berlin', city: 'Berlin' };
    for (const [rtl, forward, back] of [
      [false, '›', '‹'],
      [true, '\u200E‹', '\u200E›'],
    ] as const) {
      liveRtl(rtl);
      const r = mount(
        withI18n(
          <CountryPickerScreen
            countries={[country]}
            locations={[country, berlin]}
            selectedCode={null}
            onSelect={() => undefined}
            onClose={() => undefined}
            onRefresh={async () => undefined}
            onSelectAuto={() => undefined}
            favorites={[]}
            onToggleFavorite={() => undefined}
          />,
          rtl ? 'ar' : 'en',
        ),
      );
      // A multi-city country drills in: the row ends in the forward chevron.
      expect(texts(r)).toContain(forward);
      expect(texts(r)).not.toContain(back);
      // Open it: the header's back glyph points the other way.
      let node = r.root.findAllByType(Text).find((n) => n.props.children === country.flag)?.parent;
      while (node && typeof node.props.onPress !== 'function') {
        node = node.parent;
      }
      act(() => (node?.props.onPress as () => void)());
      expect(texts(r)).toContain(back);
      expect(texts(r)).not.toContain(forward);
    }
  });
});

describe('left-to-right islands inside right-to-left text', () => {
  it('the English error detail is laid out left to right', () => {
    const r = mount(
      withI18n(
        <ErrorMessage error={{ key: 'error_connect_failed', detail: 'E_START boom' }} />,
        'ar',
      ),
    );
    const detail = r.root.findAllByType(Text).find((n) => n.props.children === 'E_START boom');
    expect(flat(detail?.props.style).writingDirection).toBe('ltr');
    const sentence = r.root.findAllByType(Text)[0];
    expect(flat(sentence?.props.style).writingDirection).toBeUndefined();
  });

  it('gateway IPs on the connected route are laid out left to right', () => {
    liveRtl(true);
    const r = mount(
      withI18n(
        <ConnectScreen
          vpn={makeVpn({
            state: 'connected',
            multihop: true,
            routeStyle: 'multihop-same-country',
            activeEntry: endpoint,
            activeExit: { ...endpoint, code: 'FR', name: 'France', ip: '5.6.7.8' },
          })}
          onOpenCountries={() => undefined}
          onOpenEntry={() => undefined}
          onOpenExit={() => undefined}
          onOpenSettings={() => undefined}
        />,
        'ar',
      ),
    );
    const ipLines = r.root
      .findAllByType(Text)
      .filter(
        (n) =>
          [n.props.children].flat().join('').includes('1.2.3.4') ||
          [n.props.children].flat().join('').includes('5.6.7.8'),
      );
    expect(ipLines.length).toBeGreaterThanOrEqual(2);
    for (const n of ipLines) {
      expect(flat(n.props.style).writingDirection).toBe('ltr');
    }
  });

  it('the device code and the directory key rows are laid out left to right', () => {
    liveRtl(true);
    const r = mount(
      withI18n(
        <SettingsScreen
          vpn={makeVpn({ payment: { code: 'ABCD-1234' } as never })}
          onClose={() => undefined}
          onOpenPrivacy={() => undefined}
          canUpgrade
        />,
        'ar',
      ),
    );
    const code = r.root.findAllByType(Text).find((n) => n.props.children === 'ABCD-1234');
    expect(flat(code?.props.style).writingDirection).toBe('ltr');
    const key = r.root
      .findAllByType(Text)
      .find((n) => typeof n.props.children === 'string' && n.props.children.endsWith('…'));
    expect(flat(key?.props.style).writingDirection).toBe('ltr');
  });

  it('Settings value text aligns to the end of the row in both directions', () => {
    for (const [rtl, align] of [
      [false, 'right'],
      [true, 'left'],
    ] as const) {
      liveRtl(rtl);
      const r = settings(rtl ? 'ar' : 'en');
      const version = r.root
        .findAllByType(Text)
        .find((n) => String(n.props.children).startsWith('CumulusVPN '));
      expect(flat(version?.props.style).textAlign).toBe(align);
    }
  });
});

describe('a QR code is never mirrored', () => {
  it('pins its modules to a left-to-right layout inside an RTL screen', () => {
    liveRtl(true);
    const r = mount(withI18n(<Qr value="bitcoin:abc" />, 'ar'));
    const box = r.root.findAllByType(View)[0];
    expect(flat(box?.props.style).direction).toBe('ltr');
  });
});

describe('no hard-coded sides in the layout code', () => {
  const SIDE =
    /(margin|padding|border[A-Za-z]*)(Left|Right)|textAlign: '(left|right)'|\b(left|right):/;
  const root = path.resolve(__dirname, '../..');

  function sources(dir: string): string[] {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        return sources(p);
      }
      return p.endsWith('.tsx') && !p.endsWith('.test.tsx') ? [p] : [];
    });
  }

  it('the pattern catches the forms it is meant to catch', () => {
    for (const bad of [
      'marginLeft: 8',
      'paddingRight: 4',
      'borderRightColor: x',
      "textAlign: 'right'",
      'left: 0',
    ]) {
      expect(SIDE.test(bad)).toBe(true);
    }
    for (const ok of ['marginStart: 8', 'paddingEnd: 4', "textAlign: 'center'", 'leftover: 1']) {
      expect(SIDE.test(ok)).toBe(false);
    }
  });

  it('every remaining hit says why it is safe', () => {
    const files = [path.join(root, 'App.tsx'), ...sources(path.join(root, 'src'))];
    expect(files.length).toBeGreaterThan(10);
    const bare: string[] = [];
    for (const file of files) {
      fs.readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (SIDE.test(line) && !line.includes('rtl-ok:')) {
            bare.push(`${path.relative(root, file)}:${i + 1}: ${line.trim()}`);
          }
        });
    }
    expect(bare).toEqual([]);
  });
});

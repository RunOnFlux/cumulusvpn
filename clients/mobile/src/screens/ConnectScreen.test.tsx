import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { Text, View } from 'react-native';
import type { GatewayInfo } from '@cumulusvpn/core';
import { ConnectScreen } from './ConnectScreen';
import { TierPill } from '../components/TierPill';
import type { Country, RouteEndpoint } from '../lib/gateways';
import type { VpnActions, VpnModel } from '../state/useVpn';
import type { Locale } from '../i18n';
import { withI18n } from '../test/withI18n';

const germany: Country = {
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
    locations: [germany],
    countries: [germany],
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
    ...over,
  } as unknown as VpnModel & VpnActions;
}

function render(vpn: VpnModel & VpnActions, locale: Locale = 'en'): ReactTestRenderer {
  let r!: ReactTestRenderer;
  act(() => {
    r = create(
      withI18n(
        <ConnectScreen
          vpn={vpn}
          onOpenCountries={() => undefined}
          onOpenEntry={() => undefined}
          onOpenExit={() => undefined}
          onOpenSettings={() => undefined}
        />,
        locale,
      ),
    );
  });
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

describe('<ConnectScreen />', () => {
  it('describes the nearest location in one line, English byte-identical', () => {
    const lines = texts(render(makeVpn({})));
    expect(lines).toContain('Automatic');
    expect(lines).toContain('Nearest: Germany · 12 ms · 20% load · Excellent · 3 nodes');
    expect(lines).toContain('Not connected');
  });

  it('keeps the gear reachable: brand and tier pill shrink, never push it off screen', () => {
    const r = render(makeVpn({}), 'de');
    const brand = r.root.findAllByType(Text).find((n) => n.props.children === 'CumulusVPN');
    expect(brand?.props.numberOfLines).toBe(1);
    expect(brand?.props.adjustsFontSizeToFit).toBe(true);
    // Same floor as the tier pill: shrinks, but stays legible.
    expect(brand?.props.minimumFontScale).toBeGreaterThanOrEqual(0.7);
  });

  it('lets the tier pill and its row shrink so the gear stays on screen', () => {
    let r!: ReactTestRenderer;
    act(() => {
      r = create(
        withI18n(
          <ConnectScreen
            vpn={makeVpn({})}
            onOpenCountries={() => undefined}
            onOpenEntry={() => undefined}
            onOpenExit={() => undefined}
            onOpenSettings={() => undefined}
            onOpenUpgrade={() => undefined}
          />,
          'de',
        ),
      );
    });
    const flat = (node: ReactTestInstance): Record<string, unknown> =>
      Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean));
    // The pressable around the pill, then the row that holds pill and gear.
    let pillPress = r.root.findByType(TierPill).parent;
    while (pillPress && typeof pillPress.props.onPress !== 'function') {
      pillPress = pillPress.parent;
    }
    expect(flat(pillPress!).flexShrink).toBe(1);
    let row = pillPress!.parent;
    while (row && row.type !== View) {
      row = row.parent;
    }
    expect(flat(row!).flexShrink).toBe(1);
    act(() => r.unmount());
  });

  it('says untested, with a dash for the ping, before the first measurement', () => {
    const lines = texts(render(makeVpn({ locations: [{ ...germany, latencyMs: null }] })));
    expect(lines).toContain('Nearest: Germany · — ms · 20% load · Untested · 3 nodes');
  });

  it('uses the singular node count', () => {
    const lines = texts(
      render(makeVpn({ selected: { ...germany, nodeCount: 1 }, locations: [germany] })),
    );
    expect(lines).toContain('Frankfurt · 12 ms · 20% load · Excellent · 1 node');
  });

  it('shows the country name in the app language', () => {
    const lines = texts(render(makeVpn({ selected: germany }), 'de'));
    expect(lines).toContain('Deutschland');
  });

  describe('connected', () => {
    beforeEach(() => {
      jest.useFakeTimers({ now: new Date('2026-12-08T12:00:00Z') });
    });
    afterEach(() => {
      jest.useRealTimers();
    });

    it('shows the route, session time and speeds', () => {
      const r = render(
        makeVpn({
          state: 'connected',
          activeEntry: endpoint,
          connectedSince: Date.now() - 125_000,
          speed: { down: 2048, up: 523.7 },
          pingMs: 31,
          status: { rxBytes: 1536, txBytes: 10 } as VpnModel['status'],
        }),
        'en',
      );
      const lines = texts(r);
      expect(lines).toContain('Germany');
      expect(lines).toContain('Frankfurt · 1.2.3.4');
      expect(lines).toContain('Protected · 2m 05s');
      expect(lines).toContain('2.0 KB/s');
      expect(lines).toContain('524 B/s');
      expect(lines).toContain('31 ms');
      expect(lines).toContain('Data used ↓ 1.5 KB · ↑ 10 B');
      expect(lines).toContain('Connected');
    });
  });
});

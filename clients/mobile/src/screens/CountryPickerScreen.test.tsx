import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Text, TextInput } from 'react-native';
import type { GatewayInfo } from '@cumulusvpn/core';
import { CountryPickerScreen } from './CountryPickerScreen';
import type { Country } from '../lib/gateways';
import type { Locale } from '../i18n';
import { withI18n } from '../test/withI18n';

function country(code: string, name: string, city: string, over: Partial<Country> = {}): Country {
  return {
    id: code,
    code,
    flag: '🏳️',
    name,
    city,
    nodeCount: 2,
    best: { ip: '1.1.1.1', country: code, city, load: 0.5 } as unknown as GatewayInfo,
    ips: ['1.1.1.1'],
    latencyMs: 40,
    ...over,
  };
}

const countries = [
  country('DE', 'Germany', 'Frankfurt'),
  country('AT', 'Austria', 'Vienna', { nodeCount: 1, latencyMs: null }),
  country('JP', 'Japan', 'Tokyo'),
  country('FR', 'France', 'Paris'),
];

const mounted: ReactTestRenderer[] = [];

afterEach(() => {
  // Unmount so the list's pending batch-render timers cannot fire after the test.
  act(() => mounted.splice(0).forEach((r) => r.unmount()));
});

async function render(locale: Locale = 'en'): Promise<ReactTestRenderer> {
  let r!: ReactTestRenderer;
  await act(async () => {
    r = create(
      withI18n(
        <CountryPickerScreen
          countries={countries}
          selectedCode={null}
          onSelect={() => undefined}
          onClose={() => undefined}
          onRefresh={async () => undefined}
          onSelectAuto={() => undefined}
          favorites={[]}
          onToggleFavorite={() => undefined}
        />,
        locale,
      ),
    );
  });
  mounted.push(r);
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

async function search(r: ReactTestRenderer, query: string): Promise<void> {
  await act(async () => {
    r.root.findByType(TextInput).props.onChangeText(query);
  });
}

describe('<CountryPickerScreen /> headers', () => {
  const flat = (style: unknown): Record<string, unknown> =>
    Object.assign({}, ...[style].flat(Infinity).filter(Boolean));

  it('lets the list title wrap to two lines and shrink', async () => {
    const r = await render();
    const title = r.root.findAllByType(Text).find((n) => n.props.children === 'Choose location');
    expect(title?.props.numberOfLines).toBe(2);
    expect(title?.props.adjustsFontSizeToFit).toBe(true);
    expect(flat(title?.props.style).flexShrink).toBe(1);
  });

  it('city view: the back button and its title shrink, so Done stays on screen', async () => {
    let r!: ReactTestRenderer;
    await act(async () => {
      r = create(
        withI18n(
          <CountryPickerScreen
            countries={countries}
            locations={[
              country('DE', 'Germany', 'Frankfurt', { id: 'DE:fra' }),
              country('DE', 'Germany', 'Berlin', { id: 'DE:ber' }),
            ]}
            selectedCode={null}
            onSelect={() => undefined}
            onClose={() => undefined}
            onRefresh={async () => undefined}
            favorites={[]}
            onToggleFavorite={() => undefined}
          />,
        ),
      );
    });
    mounted.push(r);
    const row = r.root.findAllByType(Text).find((n) => n.props.children === 'Germany');
    let pressable = row?.parent;
    while (pressable && typeof pressable.props.onPress !== 'function') {
      pressable = pressable.parent;
    }
    const open = pressable!.props.onPress as () => void;
    await act(async () => open());

    const title = r.root
      .findAllByType(Text)
      .find((n) => [n.props.children].flat().join('').endsWith('Germany'));
    expect(title?.props.numberOfLines).toBe(2);
    expect(title?.props.adjustsFontSizeToFit).toBe(true);
    expect(flat(title?.props.style).flexShrink).toBe(1);
    let back = title?.parent;
    while (back && typeof back.props.onPress !== 'function') {
      back = back.parent;
    }
    expect(flat(back?.props.style).flexShrink).toBe(1);
    expect(r.root.findAllByType(Text).some((n) => n.props.children === 'Done')).toBe(true);
  });
});

describe('<CountryPickerScreen />', () => {
  it('renders the English strings and row lines unchanged', async () => {
    const r = await render();
    const lines = texts(r);
    expect(r.root.findByType(TextInput).props.placeholder).toBe('Search 4 countries…');
    expect(lines).toContain('Choose location');
    expect(lines).toContain('Automatic');
    expect(lines).toContain('2 nodes · Frankfurt');
    expect(lines).toContain('1 node · Vienna');
    expect(lines).toContain('40 ms · 50% load');
    expect(lines).toContain('— ms · 50% load');
    expect(lines).toContain('Untested');
  });

  /** The country names in the order the list shows them. */
  const order = (r: ReactTestRenderer, names: readonly string[]): string[] =>
    texts(r).filter((line) => names.includes(line));

  it('sorts A-Z in English, unchanged', async () => {
    const r = await render('en');
    expect(order(r, ['Austria', 'France', 'Germany', 'Japan'])).toEqual([
      'Austria',
      'France',
      'Germany',
      'Japan',
    ]);
  });

  it('sorts A-Z by the displayed name: Deutschland is among the D, before Frankreich', async () => {
    const r = await render('de');
    expect(order(r, ['Deutschland', 'Frankreich', 'Japan', 'Österreich'])).toEqual([
      'Deutschland',
      'Frankreich',
      'Japan',
      'Österreich',
    ]);
  });

  it('lists countries in the app language', async () => {
    const lines = texts(await render('de'));
    expect(lines).toContain('Deutschland');
    expect(lines).toContain('Österreich');
    expect(lines).not.toContain('Germany');
  });

  it('finds a country by its localized name without accents', async () => {
    const r = await render('de');
    await search(r, 'osterreich');
    const lines = texts(r);
    expect(lines).toContain('Österreich');
    expect(lines).not.toContain('Deutschland');
  });

  it('still finds a country by its English name, its code and its city', async () => {
    const r = await render('de');
    await search(r, 'germany');
    expect(texts(r)).toContain('Deutschland');
    await search(r, 'jp');
    expect(texts(r)).toContain('Japan');
    await search(r, 'vienna');
    expect(texts(r)).toContain('Österreich');
  });
});

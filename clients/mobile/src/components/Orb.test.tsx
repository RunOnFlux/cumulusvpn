import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Text } from 'react-native';
import { Orb } from './Orb';
import type { TunnelState } from '../native/CumulusTunnel';
import { withI18n } from '../test/withI18n';

const LABELS: readonly (readonly [TunnelState, string])[] = [
  ['connected', 'Connected'],
  ['connecting', 'Connecting…'],
  ['reasserting', 'Reconnecting…'],
  ['disconnecting', 'Disconnecting…'],
  ['error', 'Tap to retry'],
  ['disconnected', 'Tap to connect'],
];

describe('<Orb />', () => {
  it.each(LABELS)('labels the %s state "%s" for the eye and for VoiceOver', (state, label) => {
    let tree!: ReactTestRenderer;
    act(() => {
      tree = create(withI18n(<Orb state={state} onPress={() => undefined} />));
    });
    expect(tree.root.findByType(Text).props.children).toBe(label);
    expect(tree.root.findAll((n) => n.props.accessibilityLabel === label).length).toBeGreaterThan(
      0,
    );
    act(() => tree.unmount());
  });

  it('keeps a long label centered and inside the core (two lines, then shrink)', () => {
    let tree!: ReactTestRenderer;
    act(() => {
      tree = create(withI18n(<Orb state="disconnected" onPress={() => undefined} />));
    });
    const text = tree.root.findByType(Text);
    expect(text.props.numberOfLines).toBe(2);
    expect(text.props.adjustsFontSizeToFit).toBe(true);
    const style = Object.assign({}, ...[text.props.style].flat(Infinity).filter(Boolean));
    expect(style.textAlign).toBe('center');
    // Room for the longest English label on one line (Menlo 11 pt, ~0.602 em advance +
    // 0.9 tracking per character), inside the 118 pt inner core.
    const longestEnglish = Math.max('Tap to connect'.length, 'Disconnecting…'.length);
    expect(style.maxWidth).toBeGreaterThanOrEqual(longestEnglish * (0.602 * 11 + 0.9));
    expect(style.maxWidth).toBeLessThanOrEqual(118);
    act(() => tree.unmount());
  });

  it('drops the letter tracking for Arabic script so its letters stay joined', () => {
    const spacing = (locale: 'en' | 'ar'): unknown => {
      let tree!: ReactTestRenderer;
      act(() => {
        tree = create(withI18n(<Orb state="disconnected" onPress={() => undefined} />, locale));
      });
      const style = Object.assign(
        {},
        ...[tree.root.findByType(Text).props.style].flat(Infinity).filter(Boolean),
      );
      act(() => tree.unmount());
      return style.letterSpacing;
    };
    expect(spacing('en')).toBe(0.9);
    expect(spacing('ar')).toBe(0);
  });

  it('uses the system font for Arabic script (ar, fa) and the monospace font elsewhere', () => {
    const family = (locale: 'en' | 'de' | 'ar' | 'fa'): unknown => {
      let tree!: ReactTestRenderer;
      act(() => {
        tree = create(withI18n(<Orb state="disconnected" onPress={() => undefined} />, locale));
      });
      const style = Object.assign(
        {},
        ...[tree.root.findByType(Text).props.style].flat(Infinity).filter(Boolean),
      );
      act(() => tree.unmount());
      return style.fontFamily;
    };
    expect(family('en')).toBe('Menlo');
    expect(family('de')).toBe('Menlo');
    expect(family('ar')).toBeUndefined();
    expect(family('fa')).toBeUndefined();
  });
});

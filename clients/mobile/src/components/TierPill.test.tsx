/**
 * Component smoke test for the tier pill.
 *
 * `TierPill` is a pure presentational chip whose text flips on the tier, so it
 * makes a good, dependency-light target for verifying the RN render pipeline
 * (babel-preset + react-test-renderer) actually works end to end.
 */
import { create, act, type ReactTestRenderer } from 'react-test-renderer';
import { Text } from 'react-native';
import { TierPill } from './TierPill';
import { withI18n } from '../test/withI18n';

/** Collect the text content rendered anywhere in the tree. */
function textOf(tree: ReactTestRenderer): string {
  return tree.root
    .findAllByType(Text)
    .flatMap((node) => node.findAll((n) => typeof n.children[0] === 'string'))
    .map((n) => n.children.join(''))
    .join(' ');
}

describe('<TierPill />', () => {
  it('renders the free tier label with its bandwidth cap', () => {
    let tree!: ReactTestRenderer;
    act(() => {
      tree = create(withI18n(<TierPill tier="free" />));
    });
    expect(textOf(tree)).toContain('FREE');
    expect(textOf(tree)).toContain('100 KB/s');
    act(() => tree.unmount());
  });

  it('renders the premium label for premium', () => {
    let tree!: ReactTestRenderer;
    act(() => {
      tree = create(withI18n(<TierPill tier="premium" />));
    });
    expect(textOf(tree)).toContain('PREMIUM');
    act(() => tree.unmount());
  });

  it('keeps Arabic letters joined (no tracking) but tracks Latin', () => {
    const spacing = (locale: 'en' | 'ar'): unknown => {
      let tree!: ReactTestRenderer;
      act(() => {
        tree = create(withI18n(<TierPill tier="free" />, locale));
      });
      const style = Object.assign(
        {},
        ...[tree.root.findByType(Text).props.style].flat(Infinity).filter(Boolean),
      );
      act(() => tree.unmount());
      return style.letterSpacing;
    };
    expect(spacing('en')).toBe(0.4);
    expect(spacing('ar')).toBe(0);
  });

  it('stays on one line and shrinks to fit a narrow header (long locales, large text)', () => {
    let tree!: ReactTestRenderer;
    act(() => {
      tree = create(withI18n(<TierPill tier="free" />, 'de'));
    });
    const text = tree.root.findByType(Text);
    expect(text.props.numberOfLines).toBe(1);
    expect(text.props.adjustsFontSizeToFit).toBe(true);
    // Never shrinks below 70 % of the chosen size, so it stays readable.
    expect(text.props.minimumFontScale).toBeGreaterThanOrEqual(0.7);
    act(() => tree.unmount());
  });

  it('uses the system font for Arabic script (ar, fa) and the monospace font elsewhere', () => {
    const family = (locale: 'en' | 'de' | 'ar' | 'fa'): unknown => {
      let tree!: ReactTestRenderer;
      act(() => {
        tree = create(withI18n(<TierPill tier="free" />, locale));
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

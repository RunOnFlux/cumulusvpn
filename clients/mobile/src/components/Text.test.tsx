/**
 * The app-wide text scaling cap: the Text/TextInput wrappers pass
 * maxFontSizeMultiplier 1.5, and no app source renders React Native's own
 * Text or TextInput around them.
 */
import { create, act, type ReactTestRenderer } from 'react-test-renderer';
import { Text as RNText, TextInput as RNTextInput } from 'react-native';
import { MAX_FONT_SIZE_MULTIPLIER, Text, TextInput } from './Text';
import { TierPill } from './TierPill';
import { withI18n } from '../test/withI18n';

// The app's tsconfig has no Node types (see noLiterals.test.ts); jest provides these.
declare const __dirname: string;
const fs = jest.requireActual('fs') as {
  readdirSync(
    dir: string,
    options: { withFileTypes: true },
  ): { readonly name: string; isDirectory(): boolean }[];
  readFileSync(file: string, encoding: 'utf8'): string;
};
const path = jest.requireActual('path') as {
  resolve(...parts: string[]): string;
  join(...parts: string[]): string;
  dirname(file: string): string;
  relative(from: string, to: string): string;
};

function render(node: React.JSX.Element): ReactTestRenderer {
  let tree!: ReactTestRenderer;
  act(() => {
    tree = create(node);
  });
  return tree;
}

describe('text scaling cap', () => {
  it('is 1.5x', () => {
    expect(MAX_FONT_SIZE_MULTIPLIER).toBe(1.5);
  });

  it('Text and TextInput pass the cap to React Native', () => {
    const text = render(<Text>Hello</Text>);
    expect(text.root.findByType(RNText).props.maxFontSizeMultiplier).toBe(1.5);
    const input = render(<TextInput value="x" />);
    expect(input.root.findByType(RNTextInput).props.maxFontSizeMultiplier).toBe(1.5);
    act(() => {
      text.unmount();
      input.unmount();
    });
  });

  it('keeps the other props and lets a caller set its own cap', () => {
    const tree = render(
      <Text numberOfLines={2} maxFontSizeMultiplier={1.2}>
        Hello
      </Text>,
    );
    const host = tree.root.findByType(RNText);
    expect(host.props.numberOfLines).toBe(2);
    expect(host.props.maxFontSizeMultiplier).toBe(1.2);
    act(() => tree.unmount());
  });

  it('an explicit undefined cap still gets the default cap', () => {
    const tree = render(<Text maxFontSizeMultiplier={undefined}>Hello</Text>);
    expect(tree.root.findByType(RNText).props.maxFontSizeMultiplier).toBe(1.5);
    act(() => tree.unmount());
  });

  it('reaches a real component (TierPill)', () => {
    const tree = render(withI18n(<TierPill tier="free" />));
    expect(tree.root.findByType(RNText).props.maxFontSizeMultiplier).toBe(1.5);
    act(() => tree.unmount());
  });

  it('no app source imports Text or TextInput from react-native', () => {
    const root = path.resolve(__dirname, '..', '..');
    const sources: string[] = [path.join(root, 'App.tsx')];
    const walk = (dir: string): void => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          // src/test holds Jest helpers, not app code.
          if (full !== path.join(root, 'src', 'test')) {
            walk(full);
          }
        } else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) {
          sources.push(full);
        }
      }
    };
    walk(path.join(root, 'src'));
    const wrapper = path.join(__dirname, 'Text.tsx');
    const offenders = sources.filter((file) => {
      if (file === wrapper) {
        return false;
      }
      const src = fs.readFileSync(file, 'utf8');
      // Namespace or default imports reach Text through a member: RN.Text, Animated.Text.
      if (/\b(RN|ReactNative)\.Text(Input)?\b|\bAnimated\.Text\b/.test(src)) {
        return true;
      }
      return [...src.matchAll(/import\s+\{([^}]*)\}\s+from\s+['"]react-native['"]/g)].some((m) =>
        m[1]!
          .split(',')
          .map((name: string) => name.trim())
          .some(
            (name) => name === 'Text' || name === 'TextInput' || /^Text(Input)? as /.test(name),
          ),
      );
    });
    expect(offenders.map((file) => path.relative(root, file))).toEqual([]);
  });
});

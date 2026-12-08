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
});

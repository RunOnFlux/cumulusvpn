/**
 * The pre-connection data disclosure (App Store 5.4): the statements and both
 * buttons, with the key-backup bullet depending on the platform.
 */
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Linking, Platform, Text } from 'react-native';
import { DisclosureScreen } from './DisclosureScreen';
import { withI18n } from '../test/withI18n';

function render(props: Parameters<typeof DisclosureScreen>[0] = {}): ReactTestRenderer {
  let r!: ReactTestRenderer;
  act(() => {
    r = create(withI18n(<DisclosureScreen {...props} />));
  });
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

const press = (r: ReactTestRenderer, label: string): void => {
  let node = r.root.findAllByType(Text).find((t) => t.props.children === label)?.parent;
  while (node && typeof node.props.onPress !== 'function') {
    node = node.parent;
  }
  if (!node) {
    throw new Error(`no button "${label}"`);
  }
  const onPress = node.props.onPress as () => void;
  act(() => onPress());
};

describe('<DisclosureScreen />', () => {
  const original = Platform.OS;
  afterEach(() => {
    Platform.OS = original;
  });

  it('lets a long title wrap to two lines and shrink, not push the header apart', () => {
    const r = render({ onAccept: () => undefined });
    const title = r.root.findAllByType(Text).find((n) => n.props.children === 'Before you connect');
    expect(title?.props.numberOfLines).toBe(2);
    expect(title?.props.adjustsFontSizeToFit).toBe(true);
    const style = Object.assign({}, ...[title?.props.style].flat(Infinity).filter(Boolean));
    expect(style.flexShrink).toBe(1);
  });

  it('states what is collected, kept on the device, seen by a gateway, and the plan', () => {
    const r = render({ onAccept: () => undefined });
    expect(texts(r)).toEqual([
      'Before you connect',
      'CumulusVPN is a decentralized VPN. Here is exactly what is collected and how it is used — in full, before you use the service.',
      'What we collect',
      '•',
      'No activity, traffic, DNS or connection logs. Ever.',
      '•',
      'No account, email address or phone number is required — your identity is just a key.',
      '•',
      'No third-party analytics, advertising or tracking SDKs are bundled in this app.',
      'What stays on this device',
      '•',
      'Your WireGuard keypair is generated on this device. The private key is never sent to us or to any gateway.',
      '•',
      expect.stringMatching(/^A copy of the key is /),
      '•',
      'Your preferences, favourite countries and a cached gateway list are stored locally only.',
      'What a gateway necessarily sees',
      '•',
      'Your IP address and encrypted packets — this is unavoidable, it is how traffic is routed to you.',
      '•',
      'It is used only to carry your session and is not retained after the session ends.',
      '•',
      'Gateways are run by independent Flux node operators, not by us.',
      'Your plan',
      '•',
      'Premium is optional. If you subscribe in the app, payment is handled entirely by your app store — we never see your card or your identity, only the confirmation that unlocks premium.',
      '•',
      'Your plan is checked using your public key alone — no account, no email, no personal details stored.',
      'Read the full privacy policy',
      '›',
      'Continue',
    ]);
    act(() => r.unmount());
  });

  it('names the iPhone Keychain on iOS and Block Store on Android', () => {
    Platform.OS = 'ios';
    const ios = render();
    expect(texts(ios)).toContain(
      'A copy of the key is kept in this iPhone’s Keychain, so deleting and reinstalling the app keeps your identity and plan. You can turn this off in Settings.',
    );
    act(() => ios.unmount());
    Platform.OS = 'android';
    const android = render();
    expect(texts(android)).toContain(
      'A copy of the key is backed up with Google’s Block Store — end-to-end encrypted with your screen lock, so neither Google nor we can read it — so reinstalling or moving to a new phone keeps your identity and plan. You can turn this off in Settings.',
    );
    act(() => android.unmount());
  });

  it('shows Continue only for the first-run gate and Done only when re-opened', () => {
    const onAccept = jest.fn();
    const gate = render({ onAccept });
    expect(texts(gate)).not.toContain('Done');
    press(gate, 'Continue');
    expect(onAccept).toHaveBeenCalledTimes(1);
    act(() => gate.unmount());

    const onClose = jest.fn();
    const reopened = render({ onClose });
    expect(texts(reopened)).not.toContain('Continue');
    press(reopened, 'Done');
    expect(onClose).toHaveBeenCalledTimes(1);
    act(() => reopened.unmount());
  });

  it('labels the link and the continue button for screen readers and opens the policy', () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    const r = render({ onAccept: () => undefined });
    const labels = r.root
      .findAll((n) => typeof n.props.accessibilityLabel === 'string')
      .map((n) => n.props.accessibilityLabel as string);
    expect(labels).toEqual(
      expect.arrayContaining(['Read the full privacy policy', 'Continue to CumulusVPN']),
    );
    press(r, 'Read the full privacy policy');
    expect(open).toHaveBeenCalledWith('https://cumulusvpn.com/privacy');
    act(() => r.unmount());
  });
});

/**
 * Identity backup + recovery key: the backup status lines, the four
 * confirmation dialogs (title, message, buttons) and the outcome messages, all
 * from the catalog with the English unchanged. A failed "keep this one" says
 * what failed, not "couldn't change the identity".
 */
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Alert, Platform, Text, TextInput } from 'react-native';
import { encodeRecoveryKey, generateKeypair, paymentCode, type Keypair } from '@cumulusvpn/core';
import { IdentitySection } from './IdentitySection';
import type { IdentityBackupModel, VpnActions, VpnModel } from '../state/useVpn';
import { withI18n } from '../test/withI18n';
import { englishLeftovers, useMarkerCatalog, visibleStrings } from '../test/markerCatalog';

const mine = generateKeypair();
const other = generateKeypair();
const code = (kp: Keypair): string => paymentCode(kp.publicKey);
const short = (c: string): string => `${c.slice(0, 4)}…${c.slice(-4)}`;

function makeVpn(over: Record<string, unknown> = {}): VpnModel & VpnActions {
  return {
    keypair: mine,
    payment: { code: code(mine) },
    identityRestored: false,
    identityBackup: { enabled: true, where: 'device', other: null },
    setIdentityBackup: jest.fn(async () => undefined),
    restoreIdentity: jest.fn(async () => undefined),
    switchToBackedUpIdentity: jest.fn(async () => undefined),
    replaceBackupWithCurrent: jest.fn(async () => undefined),
    ...over,
  } as unknown as VpnModel & VpnActions;
}

const backup = (b: Partial<IdentityBackupModel>): Record<string, unknown> => ({
  identityBackup: { enabled: true, where: null, other: null, ...b },
});

async function render(
  vpn: VpnModel & VpnActions,
  props: { revealKey?: boolean; locale?: 'en' | 'de' } = {},
): Promise<ReactTestRenderer> {
  let r!: ReactTestRenderer;
  await act(async () => {
    r = create(
      withI18n(<IdentitySection vpn={vpn} revealKey={props.revealKey ?? false} />, props.locale),
    );
  });
  return r;
}

const texts = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => [n.props.children].flat().join(''));

async function press(r: ReactTestRenderer, label: string): Promise<void> {
  const text = r.root.findAllByType(Text).find((t) => [t.props.children].flat().join('') === label);
  let node = text?.parent;
  while (node && typeof node.props.onPress !== 'function') {
    node = node.parent;
  }
  if (!node) {
    throw new Error(`no button "${label}"`);
  }
  const onPress = node.props.onPress as () => void;
  await act(async () => onPress());
}

type Button = { text: string; style?: string; onPress?: () => void };
const lastAlert = (spy: jest.SpyInstance): [string, string, Button[]] =>
  spy.mock.calls.at(-1) as [string, string, Button[]];

describe('<IdentitySection />', () => {
  const original = Platform.OS;
  let alert: jest.SpyInstance;
  beforeEach(() => {
    alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  });
  afterEach(() => {
    Platform.OS = original;
    alert.mockRestore();
  });

  describe('backup status line', () => {
    it.each([
      [
        { enabled: false },
        'ios',
        'Off. Deleting the app deletes this identity unless you saved the recovery key.',
      ],
      [
        { where: 'cloud' },
        'android',
        'Backed up with Google, end-to-end encrypted with your screen lock. Reinstalling or setting up a new phone brings it back.',
      ],
      [
        { where: 'device' },
        'ios',
        'Kept in this iPhone’s Keychain, so deleting and reinstalling the app brings it back.',
      ],
      [
        { where: 'device' },
        'android',
        'Kept on this phone through reinstalls while Google backup is on. Set a screen lock to also back it up with Google, end-to-end encrypted.',
      ],
      [
        { where: 'unavailable' },
        'android',
        'Not available on this phone (it needs Google Play services). Save your recovery key instead.',
      ],
      [
        { where: null },
        'android',
        'Couldn’t confirm the backup just now. It retries on the next launch.',
      ],
    ])('%j on %s', async (b, os, line) => {
      Platform.OS = os as 'ios' | 'android';
      const r = await render(makeVpn(backup(b as Partial<IdentityBackupModel>)));
      expect(texts(r)).toContain(line);
      expect(texts(r)).toContain('Back up identity');
    });

    it('says a different identity paused it', async () => {
      const r = await render(makeVpn(backup({ where: null, other: { code: code(other) } })));
      expect(texts(r)).toContain('Paused: the backup holds a different identity (below).');
    });
  });

  it('welcomes back a restored identity', async () => {
    const r = await render(makeVpn({ identityRestored: true }));
    expect(texts(r)).toContain('Welcome back — this identity was restored from the backup.');
  });

  it('asks before turning the backup off, with translated buttons', async () => {
    const vpn = makeVpn();
    const r = await render(vpn);
    const toggle = r.root.findAll((n) => typeof n.props.onValueChange === 'function')[0]!;
    act(() => (toggle.props.onValueChange as (v: boolean) => void)(false));
    const [title, message, buttons] = lastAlert(alert);
    expect(title).toBe('Turn off backup?');
    expect(message).toBe(
      'This deletes the backup. If you then delete the app, this identity — and any premium on it — can’t be brought back unless you saved the recovery key.',
    );
    expect(buttons.map((b) => [b.text, b.style])).toEqual([
      ['Cancel', 'cancel'],
      ['Turn off', 'destructive'],
    ]);
    buttons[1]!.onPress?.();
    expect(vpn.setIdentityBackup).toHaveBeenCalledWith(false);
  });

  it('names both identities before restoring, and confirms after', async () => {
    const vpn = makeVpn();
    const r = await render(vpn);
    await press(r, 'Restore from recovery key');
    await act(async () => {
      r.root.findByType(TextInput).props.onChangeText(encodeRecoveryKey(other.privateKey));
    });
    await press(r, 'Restore');
    const [title, message, buttons] = lastAlert(alert);
    expect(title).toBe('Restore this identity?');
    expect(message).toBe(
      `This device switches to identity ${short(code(other))} and the VPN disconnects. Premium paid to the current identity (${short(code(mine))}) stays with it — save its recovery key first if it has any.`,
    );
    expect(buttons.map((b) => b.text)).toEqual(['Cancel', 'Restore']);
    await act(async () => buttons[1]!.onPress?.());
    expect(vpn.restoreIdentity).toHaveBeenCalled();
    expect(texts(r)).toContain('Restored. Premium on this identity shows within a minute.');
  });

  it('leaves the current identity out of the restore warning when there is none', async () => {
    const r = await render(makeVpn({ payment: null }));
    await press(r, 'Restore from recovery key');
    await act(async () => {
      r.root.findByType(TextInput).props.onChangeText(encodeRecoveryKey(other.privateKey));
    });
    await press(r, 'Restore');
    expect(lastAlert(alert)[1]).toBe(
      `This device switches to identity ${short(code(other))} and the VPN disconnects.`,
    );
  });

  describe('a different identity in the backup', () => {
    const vpn = (): VpnModel & VpnActions =>
      makeVpn(backup({ where: 'device', other: { code: code(other) } }));

    it('explains it and offers both ways out', async () => {
      const r = await render(vpn());
      expect(texts(r)).toContain(
        `The backup holds a different identity (${short(code(other))}) than this device (${short(code(mine))}). If that’s the one you paid for, switch to it.`,
      );
      expect(texts(r)).toEqual(expect.arrayContaining(['Switch to it', 'Keep this one']));
    });

    it('names the identity without "than this device" when this device has none', async () => {
      const r = await render(
        makeVpn({ ...backup({ where: 'device', other: { code: code(other) } }), payment: null }),
      );
      expect(texts(r)).toContain(
        `The backup holds a different identity (${short(code(other))}). If that’s the one you paid for, switch to it.`,
      );
    });

    it('confirms a switch', async () => {
      const v = vpn();
      const r = await render(v);
      await press(r, 'Switch to it');
      const [title, message, buttons] = lastAlert(alert);
      expect(title).toBe('Switch identity?');
      expect(message).toBe(
        `This device switches to the backed-up identity ${short(code(other))} and the VPN disconnects. Save the recovery key of the current one (${short(code(mine))}) first if it has premium.`,
      );
      expect(buttons.map((b) => [b.text, b.style])).toEqual([
        ['Cancel', 'cancel'],
        ['Switch', undefined],
      ]);
      await act(async () => buttons[1]!.onPress?.());
      expect(texts(r)).toContain('Switched. Premium on this identity shows within a minute.');
    });

    it('confirms replacing the backup', async () => {
      const v = vpn();
      const r = await render(v);
      await press(r, 'Keep this one');
      const [title, message, buttons] = lastAlert(alert);
      expect(title).toBe('Replace the backup?');
      expect(message).toBe(
        `The backed-up identity ${short(code(other))} stops being backed up. Any premium on it is lost unless you have its recovery key.`,
      );
      expect(buttons.map((b) => [b.text, b.style])).toEqual([
        ['Cancel', 'cancel'],
        ['Replace', 'destructive'],
      ]);
      await act(async () => buttons[1]!.onPress?.());
      expect(texts(r)).toContain('This identity is now the backup.');
    });

    it('says the backup could not be replaced, not that the identity could not change', async () => {
      const v = makeVpn({
        ...backup({ where: 'device', other: { code: code(other) } }),
        replaceBackupWithCurrent: jest.fn(async () => {
          throw new Error('keystore locked');
        }),
      });
      const r = await render(v);
      await press(r, 'Keep this one');
      await act(async () => lastAlert(alert)[2][1]!.onPress?.());
      const lines = texts(r);
      expect(lines).toContain('Couldn’t replace the backup.');
      expect(lines).toContain('keystore locked');
      expect(lines).not.toContain('Couldn’t change the identity.');
    });
  });

  it('shows the recovery key with its warning and share button', async () => {
    const r = await render(makeVpn(), { revealKey: true });
    expect(texts(r)).toEqual(
      expect.arrayContaining([
        'Hide recovery key',
        encodeRecoveryKey(mine.privateKey),
        'Anyone with this key gets this identity and its Premium. Keep it private — a password manager is a good place. Restore it on any phone, tablet or computer; it works best on one device at a time, or on devices connected to different countries.',
        'Save or share…',
      ]),
    );
  });

  it('labels the restore field and its buttons', async () => {
    const r = await render(makeVpn());
    await press(r, 'Restore from recovery key');
    expect(texts(r)).toEqual(expect.arrayContaining(['Cancel restore', 'Restore']));
    const input = r.root.findByType(TextInput);
    expect(input.props.placeholder).toBe('CVPN-…');
    expect(input.props.accessibilityLabel).toBe('Recovery key');
  });

  describe('catalog only', () => {
    useMarkerCatalog('de');

    it('shows no English of its own, in the section or its dialogs', async () => {
      Platform.OS = 'android';
      const v = makeVpn({
        ...backup({ where: 'device', other: { code: code(other) } }),
        identityRestored: true,
      });
      const r = await render(v, { locale: 'de', revealKey: true });
      await press(r, '⟦identity_restore_open⟧');
      const shown = visibleStrings(r);
      expect(shown.length).toBeGreaterThan(10);
      const key = encodeRecoveryKey(mine.privateKey);
      expect(englishLeftovers(shown, [key])).toEqual([]);
      for (const label of ['⟦identity_switch_to_it⟧', '⟦identity_keep_this⟧']) {
        await press(r, label);
        const [title, message, buttons] = lastAlert(alert);
        expect(englishLeftovers([title, message, ...buttons.map((b) => b.text)])).toEqual([]);
      }
    });
  });
});

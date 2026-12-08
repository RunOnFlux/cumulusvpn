/**
 * Identity backup + recovery key (Settings). The identity is this device's key
 * and premium is paid to it, so this is where a user makes sure deleting the
 * app — or losing the phone — doesn't lose what they paid for
 * (state/identity.ts).
 *
 * Every action that changes WHICH identity the device runs, or deletes a copy
 * of one, asks first and names the codes involved: a paid identity replaced by
 * a stray tap is not recoverable.
 */
import { useState } from 'react';
import { Alert, Platform, Pressable, Share, StyleSheet, View } from 'react-native';
import { Text, TextInput } from './Text';
import {
  decodeRecoveryKey,
  encodeRecoveryKey,
  InvalidRecoveryKeyError,
  paymentCode,
} from '@cumulusvpn/core';
import type { IdentityBackupModel, VpnActions, VpnModel } from '../state/useVpn';
import { Toggle } from './Toggle';
import { ErrorMessage } from './ErrorMessage';
import { toUiError } from '../i18n/errors';
import type { UiError } from '../i18n/errors';
import { useI18n } from '../i18n/I18nProvider';
import type { MessageKey } from '../i18n';
import { color, font, radius, space } from '../theme/tokens';

interface Props {
  readonly vpn: VpnModel & VpnActions;
  /** Open with the recovery key already shown (from the "save your recovery key" prompt). */
  readonly revealKey?: boolean;
}

/** `2J8Y…AwLD` — enough to tell two identities apart at a glance. */
function short(code: string): string {
  return `${code.slice(0, 4)}…${code.slice(-4)}`;
}

/** The catalog key for the one-line backup status. */
function backupKey(b: IdentityBackupModel): MessageKey {
  if (!b.enabled) {
    return 'identity_backup_off';
  }
  switch (b.where) {
    case 'cloud':
      return 'identity_backup_cloud';
    case 'device':
      return Platform.OS === 'ios' ? 'identity_backup_keychain' : 'identity_backup_device_android';
    case 'unavailable':
      return 'identity_backup_unavailable';
    default:
      return b.other ? 'identity_backup_paused' : 'identity_backup_unconfirmed';
  }
}

function keyError(e: unknown, situation: MessageKey): UiError {
  if (e instanceof InvalidRecoveryKeyError) {
    if (e.reason === 'checksum') {
      return { key: 'error_key_checksum' };
    }
    if (e.reason === 'version') {
      return { key: 'error_key_version' };
    }
    return { key: 'error_key_invalid' };
  }
  return toUiError(e, situation);
}

export function IdentitySection({ vpn, revealKey = false }: Props): React.JSX.Element {
  const { t } = useI18n();
  const [showKey, setShowKey] = useState(revealKey);
  const [restoring, setRestoring] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<UiError | null>(null);
  const [done, setDone] = useState<MessageKey | null>(null);
  const b = vpn.identityBackup;
  const code = vpn.payment?.code ?? null;
  const key = vpn.keypair ? encodeRecoveryKey(vpn.keypair.privateKey) : null;

  const run = async (
    fn: () => Promise<void>,
    ok: MessageKey,
    failed: MessageKey = 'error_identity_failed',
  ): Promise<void> => {
    setBusy(true);
    setError(null);
    setDone(null);
    try {
      await fn();
      setDone(ok);
    } catch (e) {
      setError(keyError(e, failed));
    } finally {
      setBusy(false);
    }
  };

  const onToggle = (enabled: boolean): void => {
    if (enabled) {
      void vpn.setIdentityBackup(true);
      return;
    }
    Alert.alert(t('identity_off_title'), t('identity_off_body'), [
      { text: t('identity_cancel'), style: 'cancel' },
      {
        text: t('identity_off_action'),
        style: 'destructive',
        onPress: () => void vpn.setIdentityBackup(false),
      },
    ]);
  };

  const onRestore = (): void => {
    let next: string;
    try {
      next = paymentCode(decodeRecoveryKey(input).publicKey);
    } catch (e) {
      setError(keyError(e, 'error_identity_failed'));
      return;
    }
    if (next === code) {
      setError({ key: 'error_identity_same' });
      return;
    }
    Alert.alert(
      t('identity_restore_title'),
      code
        ? t('identity_restore_body_with_current', { next: short(next), current: short(code) })
        : t('identity_restore_body', { next: short(next) }),
      [
        { text: t('identity_cancel'), style: 'cancel' },
        {
          text: t('identity_restore_action'),
          onPress: () =>
            void run(async () => {
              await vpn.restoreIdentity(input);
              setInput('');
              setRestoring(false);
              setShowKey(false);
            }, 'identity_restored_ok'),
        },
      ],
    );
  };

  const onSwitch = (other: string): void => {
    Alert.alert(
      t('identity_switch_title'),
      code
        ? t('identity_switch_body_with_current', { other: short(other), current: short(code) })
        : t('identity_switch_body', { other: short(other) }),
      [
        { text: t('identity_cancel'), style: 'cancel' },
        {
          text: t('identity_switch_action'),
          onPress: () => void run(() => vpn.switchToBackedUpIdentity(), 'identity_switched_ok'),
        },
      ],
    );
  };

  const onKeepCurrent = (other: string): void => {
    Alert.alert(t('identity_replace_title'), t('identity_replace_body', { other: short(other) }), [
      { text: t('identity_cancel'), style: 'cancel' },
      {
        text: t('identity_replace_action'),
        style: 'destructive',
        onPress: () =>
          void run(
            () => vpn.replaceBackupWithCurrent(),
            'identity_replaced_ok',
            'error_identity_replace_failed',
          ),
      },
    ]);
  };

  return (
    <View style={styles.card}>
      {vpn.identityRestored && <Text style={styles.ok}>{t('identity_welcome_back')}</Text>}
      <View style={styles.toggleRow}>
        <View style={styles.meta}>
          <Text style={styles.title}>{t('identity_title')}</Text>
          <Text style={styles.note}>{t(backupKey(b))}</Text>
        </View>
        <Toggle value={b.enabled} disabled={busy} onValueChange={onToggle} />
      </View>

      {b.enabled && b.other && (
        <View style={styles.alert}>
          <Text style={styles.warn}>
            {code
              ? t('identity_other_warn_with_current', {
                  other: short(b.other.code),
                  current: short(code),
                })
              : t('identity_other_warn', { other: short(b.other.code) })}
          </Text>
          <View style={styles.btnRow}>
            <Pressable
              style={[styles.btn, busy && styles.btnDisabled]}
              disabled={busy}
              onPress={() => b.other && onSwitch(b.other.code)}
              accessibilityRole="button"
            >
              <Text style={styles.btnText}>{t('identity_switch_to_it')}</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, busy && styles.btnDisabled]}
              disabled={busy}
              onPress={() => b.other && onKeepCurrent(b.other.code)}
              accessibilityRole="button"
            >
              <Text style={styles.btnText}>{t('identity_keep_this')}</Text>
            </Pressable>
          </View>
        </View>
      )}

      <Pressable
        style={styles.btn}
        onPress={() => setShowKey((v) => !v)}
        accessibilityRole="button"
        accessibilityLabel={showKey ? t('identity_hide_key') : t('identity_show_key')}
      >
        <Text style={styles.btnText}>
          {showKey ? t('identity_hide_key') : t('identity_show_key')}
        </Text>
      </Pressable>
      {showKey && key && (
        <>
          <Text style={styles.key} selectable>
            {key}
          </Text>
          <Text style={styles.warn}>{t('identity_key_keep_private')}</Text>
          <Pressable
            style={styles.btn}
            onPress={() => void Share.share({ message: key })}
            accessibilityRole="button"
          >
            <Text style={styles.btnText}>{t('identity_save_share')}</Text>
          </Pressable>
        </>
      )}

      <Pressable
        style={styles.btn}
        onPress={() => {
          setRestoring((v) => !v);
          setError(null);
          setDone(null);
        }}
        accessibilityRole="button"
      >
        <Text style={styles.btnText}>
          {restoring ? t('identity_restore_close') : t('identity_restore_open')}
        </Text>
      </Pressable>
      {restoring && (
        <View style={styles.restoreRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder={t('identity_key_placeholder')}
            placeholderTextColor={color.inkFaint}
            autoCapitalize="none"
            autoCorrect={false}
            multiline
            accessibilityLabel={t('identity_key_label')}
          />
          <Pressable
            style={[styles.btn, (busy || input.trim() === '') && styles.btnDisabled]}
            disabled={busy || input.trim() === ''}
            onPress={onRestore}
            accessibilityRole="button"
          >
            <Text style={styles.btnText}>
              {busy ? t('identity_restoring') : t('identity_restore_action')}
            </Text>
          </Pressable>
        </View>
      )}

      {error && <ErrorMessage error={error} style={styles.error} />}
      {done && <Text style={styles.ok}>{t(done)}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: space.md,
    marginBottom: space.sm,
    gap: space.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  meta: { flex: 1 },
  title: { color: color.ink, fontSize: 15, fontWeight: '600' },
  note: { color: color.inkFaint, fontSize: 12, lineHeight: 17, marginTop: 2 },
  warn: { color: color.amber, fontSize: 12, lineHeight: 17 },
  ok: { color: color.green, fontSize: 12, lineHeight: 17 },
  error: { color: color.amber, fontSize: 12 },
  alert: { gap: space.sm },
  btnRow: { flexDirection: 'row', gap: space.xs },
  btn: {
    flexGrow: 1,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingVertical: 9,
    paddingHorizontal: space.md,
    alignItems: 'center',
  },
  btnDisabled: { opacity: 0.45 },
  btnText: { color: color.ink, fontSize: 13, fontWeight: '600' },
  key: {
    color: color.ink,
    fontFamily: font.mono,
    fontSize: 13,
    lineHeight: 19,
    writingDirection: 'ltr',
  },
  restoreRow: { gap: space.xs },
  input: {
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.sm,
    paddingVertical: 8,
    color: color.ink,
    fontFamily: font.mono,
    fontSize: 13,
    minHeight: 60,
  },
});

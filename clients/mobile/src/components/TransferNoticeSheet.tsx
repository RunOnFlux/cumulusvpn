/**
 * The one-time "save your recovery key" prompt (flag `transferNotice`,
 * state/useTransferNotice.ts). A small sheet over Connect; either button hides
 * it for good. "Show recovery key" opens Settings at the identity section with
 * the key already revealed (components/IdentitySection.tsx), so the key is only
 * ever shown in one place.
 */
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { useI18n } from '../i18n/I18nProvider';
import { color, radius, space } from '../theme/tokens';

interface Props {
  readonly visible: boolean;
  readonly onShowKey: () => void;
  readonly onDismiss: () => void;
}

export function TransferNoticeSheet({ visible, onShowKey, onDismiss }: Props): React.JSX.Element {
  const { t } = useI18n();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onDismiss}
    >
      <View style={styles.scrim}>
        <View style={styles.sheet} accessibilityViewIsModal>
          <Text style={styles.title} accessibilityRole="header">
            {t('transfer_notice_title')}
          </Text>
          <Text style={styles.body}>{t('transfer_notice_body')}</Text>
          <Pressable
            style={[styles.btn, styles.primary]}
            onPress={onShowKey}
            accessibilityRole="button"
          >
            <Text style={styles.primaryText}>{t('transfer_notice_show_key')}</Text>
          </Pressable>
          <Pressable style={styles.btn} onPress={onDismiss} accessibilityRole="button">
            <Text style={styles.btnText}>{t('transfer_notice_dismiss')}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    justifyContent: 'center',
    padding: space.xxl,
    backgroundColor: 'rgba(5,12,22,0.6)',
  },
  sheet: {
    backgroundColor: color.sky1,
    borderColor: color.hairlineStrong,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.xl,
    gap: space.md,
  },
  title: { color: color.ink, fontSize: 18, fontWeight: '700' },
  body: { color: color.inkMuted, fontSize: 14, lineHeight: 20 },
  btn: {
    borderColor: color.hairlineStrong,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primary: { backgroundColor: color.cyan, borderColor: color.cyan },
  primaryText: { color: color.sky1, fontSize: 15, fontWeight: '700' },
  btnText: { color: color.ink, fontSize: 15, fontWeight: '600' },
});

/**
 * Settings → Language (#221). Android: an in-app list ("Phone language" plus the 26
 * languages, each in its own name) that writes the OS per-app language. iOS: one
 * row that opens the app's page in Settings, where iOS lists Language (Apple's
 * pattern; an in-app override would need a relaunch and fight the system value).
 *
 * Text switches at once. Moving into or out of Arabic/Persian also flips the
 * layout direction, which React Native applies only on the next start, so the
 * row shows a restart notice until then. It is derived from state, not a dialog:
 * Android recreates the activity on a locale change, which would drop a dialog.
 */
import { useEffect, useState } from 'react';
import {
  FlatList,
  I18nManager,
  Linking,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { detectLocale, LOCALE_NAMES, RTL_LOCALES, SUPPORTED_LOCALES } from '@cumulusvpn/core';
import type { Locale } from '@cumulusvpn/core';
import { Text } from './Text';
import { useI18n } from '../i18n/I18nProvider';
import { chevronFor } from '../i18n/rtl';
import { canSetAppLanguage, getAppLanguage, setAppLanguage } from '../native/appLanguage';
import { color, radius, space } from '../theme/tokens';

interface Choice {
  readonly locale: Locale | null;
  readonly label: string;
}

export function LanguageSection(): React.JSX.Element {
  const { t, locale, isRtl } = useI18n();
  const inApp = Platform.OS === 'android' && canSetAppLanguage();
  /** The in-app choice: undefined while loading, null when following the phone. */
  const [chosen, setChosen] = useState<Locale | null | undefined>(undefined);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!inApp) {
      return;
    }
    let alive = true;
    void getAppLanguage().then((tags) => {
      if (alive) {
        setChosen(tags ? detectLocale(tags.split(',')) : null);
      }
    });
    return () => {
      alive = false;
    };
  }, [inApp]);

  const current =
    chosen === null
      ? `${t('settings_language_phone')} · ${LOCALE_NAMES[locale]}`
      : LOCALE_NAMES[locale];

  // The language in effect: the in-app choice, else what the phone resolves to.
  const effective = chosen ?? locale;
  const needsRestart = RTL_LOCALES.includes(effective) !== I18nManager.isRTL;

  const onPress = (): void => {
    if (inApp) {
      setOpen(true);
    } else {
      void Linking.openSettings();
    }
  };

  const onPick = async (next: Locale | null): Promise<void> => {
    setOpen(false);
    await setAppLanguage(next);
    setChosen(next);
  };

  const choices: Choice[] = [
    { locale: null, label: t('settings_language_phone') },
    ...SUPPORTED_LOCALES.map((l) => ({ locale: l, label: LOCALE_NAMES[l] })),
  ];

  return (
    <View>
      <Text style={styles.section}>{t('settings_section_language')}</Text>
      <Pressable
        style={styles.row}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={t('settings_section_language')}
        accessibilityValue={{ text: current }}
      >
        <View style={styles.meta}>
          <Text style={styles.title}>{current}</Text>
          {inApp ? null : <Text style={styles.sub}>{t('settings_language_ios_sub')}</Text>}
          {needsRestart ? (
            <Text style={styles.notice}>{t('settings_language_restart')}</Text>
          ) : null}
        </View>
        <Text style={styles.chev}>{chevronFor(isRtl)}</Text>
      </Pressable>

      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.pickerRoot}>
          <View style={styles.pickerHeader}>
            <Text style={styles.pickerTitle}>{t('settings_section_language')}</Text>
            <Pressable onPress={() => setOpen(false)} accessibilityRole="button" hitSlop={12}>
              <Text style={styles.done}>{t('settings_done')}</Text>
            </Pressable>
          </View>
          <FlatList
            data={choices}
            // 27 short rows: render them all, no windowing gaps while scrolling.
            initialNumToRender={choices.length}
            keyExtractor={(c) => c.locale ?? 'phone'}
            renderItem={({ item }) => {
              const selected = item.locale === (chosen ?? null);
              return (
                <Pressable
                  style={styles.choice}
                  onPress={() => void onPick(item.locale)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <Text style={[styles.choiceLabel, selected && styles.choiceSelected]}>
                    {item.label}
                  </Text>
                  {selected ? <Text style={styles.check}>✓</Text> : null}
                </Pressable>
              );
            }}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    color: color.inkFaint,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginTop: space.lg,
    marginBottom: space.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    marginBottom: space.sm,
    gap: space.md,
  },
  meta: { flex: 1 },
  title: { color: color.ink, fontSize: 15, fontWeight: '600' },
  sub: { color: color.inkDim, fontSize: 12, marginTop: 2 },
  notice: { color: color.cyan, fontSize: 12, marginTop: 4 },
  chev: { color: color.inkDim, fontSize: 20 },
  pickerRoot: {
    flex: 1,
    backgroundColor: color.sky1,
    paddingHorizontal: space.xl,
    paddingTop: space.xl,
  },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    marginBottom: space.md,
  },
  pickerTitle: { color: color.ink, fontWeight: '700', fontSize: 17, flexShrink: 1 },
  done: { color: color.cyan, fontWeight: '600', fontSize: 15 },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomColor: color.hairline,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  choiceLabel: { color: color.ink, fontSize: 15 },
  choiceSelected: { color: color.cyan, fontWeight: '600' },
  check: { color: color.cyan, fontSize: 15, fontWeight: '700' },
});

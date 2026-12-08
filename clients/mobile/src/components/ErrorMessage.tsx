import { StyleSheet, View } from 'react-native';
import { Text } from './Text';
import type { StyleProp, TextStyle } from 'react-native';
import { formatMessage } from '@cumulusvpn/core';
import { CATALOGS } from '../i18n';
import type { UiError } from '../i18n/errors';
import { useI18n } from '../i18n/I18nProvider';

/**
 * A translated sentence for what went wrong and, below it, the raw English
 * detail in smaller type (at most three lines, so a long native error cannot
 * push the screen around). The detail is left out when it adds nothing: absent,
 * empty, or the English text of the sentence itself.
 */
export function ErrorMessage({
  error,
  style,
}: {
  readonly error: UiError;
  readonly style?: StyleProp<TextStyle>;
}): React.JSX.Element {
  const { t } = useI18n();
  const sentence = t(error.key, error.params);
  const detail = error.detail?.trim();
  const showDetail =
    !!detail && detail !== formatMessage(CATALOGS.en, 'en', error.key, error.params);
  return (
    <View>
      <Text style={style}>{sentence}</Text>
      {showDetail ? (
        <Text style={[style, styles.detail]} numberOfLines={3}>
          {detail}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  // The raw detail is English (or a native code), so it keeps its own direction.
  detail: { fontSize: 11, marginTop: 2, opacity: 0.75, writingDirection: 'ltr' },
});

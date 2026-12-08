/**
 * The tier pill from the mockup: a translucent "FREE · 100 KB/s" chip or the
 * solid amber "PREMIUM" chip.
 */
import { StyleSheet, View } from 'react-native';
import { Text } from './Text';
import type { Tier } from '@cumulusvpn/core';
import { color, radius } from '../theme/tokens';
import { useI18n } from '../i18n/I18nProvider';
import { monoFontFor, trackingFor } from '../i18n/rtl';

interface Props {
  readonly tier: Tier;
}

export function TierPill({ tier }: Props): React.JSX.Element {
  const { t, locale } = useI18n();
  const premium = tier === 'premium';
  return (
    <View style={[styles.pill, premium ? styles.premium : styles.free]}>
      <Text
        style={[
          styles.label,
          premium ? styles.premiumInk : styles.freeInk,
          { fontFamily: monoFontFor(locale), letterSpacing: trackingFor(locale, 0.4) },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {premium ? t('tier_premium') : t('tier_free')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
    flexShrink: 1,
  },
  free: { backgroundColor: color.glassStrong },
  premium: { backgroundColor: color.premiumBg },
  label: {
    // fontFamily comes from monoFontFor (system face for ar and fa).
    fontSize: 10.5,
    fontWeight: '600',
  },
  freeInk: { color: '#CFE0EE' },
  premiumInk: { color: color.premiumInk },
});

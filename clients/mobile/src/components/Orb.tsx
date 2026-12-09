/**
 * The connect orb — the emotional centre of the app (mockup `.orb`).
 *
 * Off: faint ring, "Tap to connect". On: cyan glow ring, "Connected". While
 * connecting/disconnecting a bright arc orbits the ring (with a subtle scale
 * pulse underneath) so the wait visibly reads as work in progress
 * (docs/05: "motion on the connect state").
 */
import { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { color } from '../theme/tokens';
import type { MessageKey } from '../i18n';
import { useI18n } from '../i18n/I18nProvider';
import { monoFontFor, trackingFor } from '../i18n/rtl';
import type { TunnelState } from '../native/CumulusTunnel';

interface Props {
  readonly state: TunnelState;
  readonly onPress: () => void;
}

function labelKey(state: TunnelState): MessageKey {
  switch (state) {
    case 'connected':
      return 'orb_connected';
    case 'connecting':
      return 'orb_connecting';
    case 'reasserting':
      return 'orb_reconnecting';
    case 'disconnecting':
      return 'orb_disconnecting';
    case 'error':
      return 'orb_retry';
    default:
      return 'orb_tap_to_connect';
  }
}

export function Orb({ state, onPress }: Props): React.JSX.Element {
  const { t, locale } = useI18n();
  const label = t(labelKey(state));
  const on = state === 'connected';
  const busy = state === 'connecting' || state === 'reasserting' || state === 'disconnecting';
  const pulse = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!busy) {
      pulse.stopAnimation();
      pulse.setValue(0);
      spin.stopAnimation();
      spin.setValue(0);
      return;
    }
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 900, useNativeDriver: true }),
      ]),
    );
    const spinLoop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1100,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    pulseLoop.start();
    spinLoop.start();
    return () => {
      pulseLoop.stop();
      spinLoop.stop();
    };
  }, [busy, pulse, spin]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] });
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const glowColor = on ? color.cyan : color.hairlineStrong;
  // Tearing down reads as winding down, not lighting up — mute the arc for it.
  const arcColor = state === 'disconnecting' ? '#9FB2C4' : color.cyan;

  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}>
      <Animated.View style={[styles.orb, { transform: [{ scale }] }]}>
        <View style={[styles.ring, { borderColor: glowColor }, on && styles.ringOn]} />
        {busy && (
          <Animated.View
            style={[
              styles.arc,
              {
                borderTopColor: arcColor,
                borderRightColor: arcColor, // rtl-ok: a spinning half-arc looks the same mirrored
                transform: [{ rotate }],
              },
            ]}
          />
        )}
        <View style={[styles.core, on ? styles.coreOn : styles.coreOff]}>
          <PowerGlyph color={on ? color.cyan : '#9FB2C4'} />
          <Text
            style={[
              styles.state,
              {
                color: on ? color.cyan : '#9FB2C4',
                fontFamily: monoFontFor(locale),
                letterSpacing: trackingFor(locale, 0.9),
              },
            ]}
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.6}
          >
            {label}
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

/**
 * The power glyph (mockup SVG). POC: drawn with plain Views to avoid pulling in
 * react-native-svg; swap for an <Svg> path for a crisp vector.
 */
function PowerGlyph({ color: c }: { readonly color: string }): React.JSX.Element {
  return (
    <View style={styles.glyph}>
      <View style={[styles.glyphArc, { borderColor: c }]} />
      <View style={[styles.glyphStem, { backgroundColor: c }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  orb: {
    width: 168,
    height: 168,
    borderRadius: 84,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    top: 0,
    left: 0, // rtl-ok: symmetric inset, mirroring changes nothing
    right: 0, // rtl-ok: symmetric inset, mirroring changes nothing
    bottom: 0,
    borderRadius: 84,
    borderWidth: 2,
  },
  // Busy spinner: a half-circle arc (top+right borders) rotated by the loop.
  arc: {
    position: 'absolute',
    top: 0,
    left: 0, // rtl-ok: symmetric inset, mirroring changes nothing
    right: 0, // rtl-ok: symmetric inset, mirroring changes nothing
    bottom: 0,
    borderRadius: 84,
    borderWidth: 2.5,
    borderColor: 'transparent',
  },
  ringOn: {
    shadowColor: color.cyan,
    shadowOpacity: 0.6,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 0 },
    // Android glow approximation.
    elevation: 12,
  },
  core: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    borderWidth: 1,
  },
  coreOn: { backgroundColor: color.orbCoreOn, borderColor: 'rgba(52,228,218,0.4)' },
  coreOff: { backgroundColor: color.orbCoreOff, borderColor: color.hairlineStrong },
  state: {
    // fontFamily comes from monoFontFor (system face for ar and fa).
    fontSize: 11,
    textTransform: 'uppercase',
    // Long (de) and tall-script (th, hi) labels: stay centered inside the core
    // circle; wrap to two lines, then shrink, rather than spill past its edge.
    textAlign: 'center',
    maxWidth: 112,
  },
  glyph: { width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
  glyphArc: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2.2,
    borderTopColor: 'transparent',
    position: 'absolute',
    top: 6,
  },
  glyphStem: { width: 2.2, height: 11, borderRadius: 2, position: 'absolute', top: 2 },
});

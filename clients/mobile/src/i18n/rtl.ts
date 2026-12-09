import { I18nManager, Platform } from 'react-native';
import { RTL_LOCALES } from '@cumulusvpn/core';
import type { Locale } from '@cumulusvpn/core';
import { font } from '../theme/tokens';

/**
 * Tell the platform whether this locale may lay out right-to-left. Never calls
 * `forceRTL`: the native layout direction follows the system language (on
 * Android, MainApplication sets it from the app's language before React Native
 * starts, see AppLocale.kt) and only changes on the next launch, so a language
 * switched while the app is running gets its text at once and its mirrored
 * layout after a restart.
 *
 * iOS always allows RTL. RCTI18nUtil stores the flag in NSUserDefaults and reads
 * it at the next launch before any JS runs, so a NO stored while the app ran in
 * English would keep the relaunch iOS does after a switch to ar or fa left to
 * right. iOS takes the direction from the app's resolved .lproj, and ar and fa
 * are the only right-to-left ones the app ships, so an unsupported RTL language
 * (Hebrew, Urdu) still resolves to English, left to right.
 *
 * Returns true when the live direction differs from the wanted one, that is a
 * restart is needed for the layout to follow.
 */
export function syncLayoutDirection(locale: Locale): boolean {
  const wantRtl = RTL_LOCALES.includes(locale);
  I18nManager.allowRTL(Platform.OS === 'ios' ? true : wantRtl);
  return I18nManager.isRTL !== wantRtl;
}

/**
 * U+200E LEFT-TO-RIGHT MARK before a chevron in a mirrored layout. ‹ and › are
 * Bidi_Mirrored: a lone chevron in a right-to-left paragraph (Android lays
 * a mirrored screen's text out that way) is drawn as its mirror image, so "‹"
 * showed as "›". The mark makes the chevron's paragraph left to right, so it is
 * drawn as written on iOS and Android alike. Left-to-right layouts get no mark.
 */
const LRM = '\u200E';

/**
 * The chevron that points toward the end of a row (›, or ‹ when the layout runs
 * right to left).
 */
export function chevronFor(isRtl: boolean): string {
  return isRtl ? `${LRM}‹` : '›';
}

/** The back chevron, pointing toward the start of a row (‹, or › when right to left). */
export function backChevronFor(isRtl: boolean): string {
  return isRtl ? `${LRM}›` : '‹';
}

/** The arrow that reads from the start of a line toward its end (→, or ← when right to left). */
export function arrowFor(isRtl: boolean): string {
  return isRtl ? '←' : '→';
}

/** `textAlign` that sits text at the end of its row, for a layout that may be mirrored. */
export function endAlign(isRtl: boolean): 'left' | 'right' {
  return isRtl ? 'left' : 'right';
}

/** Scripts that join their letters: Arabic (ar, fa) and Devanagari (hi). */
const JOINED_SCRIPT_LOCALES: readonly Locale[] = [...RTL_LOCALES, 'hi'];

/**
 * Letter spacing for a tracked label. Joined scripts (Arabic for ar and fa,
 * Devanagari for hi) break their joins on iOS under any tracking, so those
 * locales get none.
 */
export function trackingFor(locale: Locale, spacing: number): number {
  return JOINED_SCRIPT_LOCALES.includes(locale) ? 0 : spacing;
}

/**
 * Font for the monospace labels (Orb state, tier pill). Arabic-script locales
 * (ar, fa) get the system face (undefined): the monospace face has no Arabic
 * letters, so the platform falls back glyph by glyph and the label looks off.
 * Every other locale keeps the monospace face.
 */
export function monoFontFor(locale: Locale): string | undefined {
  return RTL_LOCALES.includes(locale) ? undefined : font.mono;
}

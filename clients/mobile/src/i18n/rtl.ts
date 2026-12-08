import { I18nManager } from 'react-native';
import { RTL_LOCALES } from '@cumulusvpn/core';
import type { Locale } from '@cumulusvpn/core';

/**
 * Tell the platform whether this locale may lay out right-to-left. Never calls
 * `forceRTL`: the native layout direction follows the system language and only
 * changes on the next launch, so a language switched while the app is running
 * gets its text at once and its mirrored layout after a restart.
 *
 * Returns true when the live direction differs from the wanted one, that is a
 * restart is needed for the layout to follow.
 */
export function syncLayoutDirection(locale: Locale): boolean {
  const wantRtl = RTL_LOCALES.includes(locale);
  I18nManager.allowRTL(wantRtl);
  return I18nManager.isRTL !== wantRtl;
}

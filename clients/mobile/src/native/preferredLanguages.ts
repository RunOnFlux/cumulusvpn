/**
 * The device's preferred languages, in the user's order, as BCP-47 tags.
 *
 * Backed by `CumulusIdentity.preferredLanguages()` on the native side (iOS
 * `Locale.preferredLanguages` then the bundle localizations, Android the per-app
 * `LocaleManager.applicationLocales` (API 33+) else `LocaleList.getDefault()`),
 * because Hermes' own locale is not reliable on either platform. Absent the
 * module or the method (Jest, an older native build) or when it rejects, this
 * resolves `[]` and the app falls back to English: a missing language list must
 * never stop the app from starting.
 */
import { NativeModules } from 'react-native';

interface PreferredLanguagesModule {
  preferredLanguages?: () => Promise<readonly unknown[]>;
}

export async function getPreferredLanguages(): Promise<readonly string[]> {
  const native = NativeModules.CumulusIdentity as PreferredLanguagesModule | undefined;
  if (typeof native?.preferredLanguages !== 'function') {
    return [];
  }
  try {
    const list = await native.preferredLanguages();
    return Array.isArray(list) ? list.filter((l): l is string => typeof l === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * The in-app language choice (#221), backed by the OS per-app language so the
 * picker, the system "App languages" page, RTL and native text never disagree.
 *
 * Android: `CumulusIdentity.getAppLanguage/setAppLanguage` (AppLocale.kt: API 33+
 * LocaleManager via AppCompat, older versions a stored choice). iOS has no
 * in-app setter: the Language row opens the app's page in Settings instead.
 * Absent the native methods (Jest, iOS, an older build) the getter resolves null
 * ("follow the phone") and the setter is a no-op.
 */
import { NativeModules } from 'react-native';
import type { Locale } from '@cumulusvpn/core';

interface AppLanguageModule {
  getAppLanguage?: () => Promise<unknown>;
  setAppLanguage?: (tag: string | null) => Promise<void>;
}

function native(): AppLanguageModule | undefined {
  return NativeModules.CumulusIdentity as AppLanguageModule | undefined;
}

/** Whether this build can set the app language in-app (Android with the new native methods). */
export function canSetAppLanguage(): boolean {
  return typeof native()?.setAppLanguage === 'function';
}

/**
 * Android locale tag for an app locale: the same tags as res/xml/locales_config.xml
 * (pt -> pt-BR, zh -> zh-Hans, the rest unchanged).
 */
export function androidTagFor(locale: Locale): string {
  if (locale === 'pt') {
    return 'pt-BR';
  }
  if (locale === 'zh') {
    return 'zh-Hans';
  }
  return locale;
}

/** The chosen per-app language tags, or null when the app follows the phone. */
export async function getAppLanguage(): Promise<string | null> {
  const get = native()?.getAppLanguage;
  if (typeof get !== 'function') {
    return null;
  }
  try {
    const tags = await get();
    return typeof tags === 'string' && tags.length > 0 ? tags : null;
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();

/** Called after the app language changes in-app, so the i18n provider re-detects. */
export function onAppLanguageChanged(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Sets the app language (null = follow the phone) and tells the listeners. */
export async function setAppLanguage(locale: Locale | null): Promise<void> {
  const set = native()?.setAppLanguage;
  if (typeof set !== 'function') {
    return;
  }
  await set(locale ? androidTagFor(locale) : null);
  listeners.forEach((l) => l());
}

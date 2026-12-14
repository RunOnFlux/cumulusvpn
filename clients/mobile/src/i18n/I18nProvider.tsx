import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { AppState, I18nManager } from 'react-native';
import { detectLocale, formatMessage } from '@cumulusvpn/core';
import type { Locale, Params } from '@cumulusvpn/core';
import { CATALOGS } from './index';
import type { MessageKey } from './index';
import { getPreferredLanguages } from '../native/preferredLanguages';
import { onAppLanguageChanged } from '../native/appLanguage';
import { logI18nProbeOnce } from './probe';
import { formatRich } from './rich';
import type { RichHandlers } from './rich';
import { syncLayoutDirection } from './rtl';

export interface I18n {
  readonly locale: Locale;
  /**
   * The screen is laid out right-to-left right now (`I18nManager.isRTL`), which
   * only changes on restart, so directional icons follow the layout, not the locale.
   */
  readonly isRtl: boolean;
  readonly t: (key: MessageKey, params?: Params) => string;
  /** Result must be a child of `<Text>`; see rich.tsx. */
  readonly rich: (key: MessageKey, handlers: RichHandlers, params?: Params) => ReactNode[];
}

/**
 * How long the first detection may take before the provider gives up on the
 * native list and renders English. A late answer still switches the locale.
 */
export const DETECTION_TIMEOUT_MS = 1500;

const I18nContext = createContext<I18n | null>(null);

/**
 * Provides `t` / `rich` for the current locale. With a `locale` prop (tests)
 * that locale is used as is. Without one, the device's preferred languages
 * pick it: children render only after the first detection (`null` until then),
 * and the list is read again whenever the app returns to the foreground, so a
 * language changed in system settings takes effect without a relaunch. Text
 * switches at once; a mirrored layout needs the restart (see rtl.ts).
 */
export function I18nProvider({
  children,
  locale: fixed,
}: {
  readonly children: ReactNode;
  readonly locale?: Locale;
}) {
  const [detected, setDetected] = useState<Locale | null>(null);
  const locale = fixed ?? detected;

  useEffect(() => {
    if (fixed) {
      return undefined;
    }
    let alive = true;
    // First detection only: if the native list never arrives, fall back to English.
    const timer = setTimeout(() => {
      if (alive) {
        setDetected((current) => current ?? detectLocale([]));
      }
    }, DETECTION_TIMEOUT_MS);
    const detect = (): void => {
      getPreferredLanguages()
        .catch(() => [] as readonly string[])
        .then((languages) => {
          clearTimeout(timer);
          if (alive) {
            setDetected(detectLocale(languages));
          }
        });
    };
    detect();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        detect();
      }
    });
    // A language picked in-app (Settings → Language) takes effect at once.
    const unsubscribe = onAppLanguageChanged(detect);
    return () => {
      alive = false;
      clearTimeout(timer);
      sub.remove();
      unsubscribe();
    };
  }, [fixed]);

  useEffect(() => {
    if (locale) {
      syncLayoutDirection(locale);
      logI18nProbeOnce(locale);
    }
  }, [locale]);

  const value = useMemo<I18n | null>(() => {
    if (!locale) {
      return null;
    }
    const catalog = CATALOGS[locale];
    return {
      locale,
      isRtl: I18nManager.isRTL,
      t: (key, params) => formatMessage(catalog, locale, key, params),
      rich: (key, handlers, params) => formatRich(catalog, locale, key, handlers, params),
    };
  }, [locale]);

  if (!value) {
    return null;
  }
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside <I18nProvider>');
  }
  return ctx;
}

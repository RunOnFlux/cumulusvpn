import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { AppState } from 'react-native';
import { detectLocale, formatMessage, RTL_LOCALES } from '@cumulusvpn/core';
import type { Locale, Params } from '@cumulusvpn/core';
import { CATALOGS } from './index';
import type { MessageKey } from './index';
import { getPreferredLanguages } from '../native/preferredLanguages';
import { logI18nProbeOnce } from './probe';
import { formatRich } from './rich';
import type { RichHandlers } from './rich';
import { syncLayoutDirection } from './rtl';

export interface I18n {
  readonly locale: Locale;
  /** The locale reads right-to-left (mirrored layout follows after a restart). */
  readonly isRtl: boolean;
  readonly t: (key: MessageKey, params?: Params) => string;
  /** Result must be a child of `<Text>`; see rich.tsx. */
  readonly rich: (key: MessageKey, handlers: RichHandlers, params?: Params) => ReactNode[];
}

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
    const detect = (): void => {
      getPreferredLanguages()
        .catch(() => [] as readonly string[])
        .then((languages) => {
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
    return () => {
      alive = false;
      sub.remove();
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
      isRtl: RTL_LOCALES.includes(locale),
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

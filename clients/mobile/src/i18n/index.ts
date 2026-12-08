/**
 * Mobile i18n catalogs (all 26 eager: the strings are small and the app has no
 * code-splitting to lean on).
 *
 * Locale code mapping. Core code -> iOS lproj / Android `values-*` / Android
 * `locales_config`:
 *   pt -> pt-BR / values-pt / pt-BR
 *   zh -> zh-Hans / values-zh / zh-Hans
 *   id -> id / values-in / id
 *   nb -> nb / values-nb / nb
 * Every other code is the same on all three.
 */
import type { Locale, Message } from '@cumulusvpn/core';
import { en } from './locales/en';
import { es } from './locales/es';
import { pt } from './locales/pt';
import { fr } from './locales/fr';
import { de } from './locales/de';
import { it } from './locales/it';
import { nl } from './locales/nl';
import { pl } from './locales/pl';
import { el } from './locales/el';
import { uk } from './locales/uk';
import { ru } from './locales/ru';
import { tr } from './locales/tr';
import { sv } from './locales/sv';
import { da } from './locales/da';
import { nb } from './locales/nb';
import { fi } from './locales/fi';
import { ar } from './locales/ar';
import { fa } from './locales/fa';
import { sw } from './locales/sw';
import { hi } from './locales/hi';
import { id } from './locales/id';
import { th } from './locales/th';
import { vi } from './locales/vi';
import { zh } from './locales/zh';
import { ja } from './locales/ja';
import { ko } from './locales/ko';

export { en };
export type MessageKey = keyof typeof en;
export type Catalog = Record<MessageKey, Message>;
export {
  SUPPORTED_LOCALES,
  RTL_LOCALES,
  LOCALE_NAMES,
  isLocale,
  detectLocale,
} from '@cumulusvpn/core';
export type { Locale, Message, Params, PluralMessage } from '@cumulusvpn/core';

export const CATALOGS: Record<Locale, Catalog> = {
  en,
  es,
  pt,
  fr,
  de,
  it,
  nl,
  pl,
  el,
  uk,
  ru,
  tr,
  sv,
  da,
  nb,
  fi,
  ar,
  fa,
  sw,
  hi,
  id,
  th,
  vi,
  zh,
  ja,
  ko,
};

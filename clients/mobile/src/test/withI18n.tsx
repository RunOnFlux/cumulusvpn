import type { ReactElement } from 'react';
import { I18nProvider } from '../i18n/I18nProvider';
import type { Locale } from '../i18n';

/** Wrap a renderer test's tree in the i18n provider (English unless told otherwise). */
export function withI18n(ui: ReactElement, locale: Locale = 'en'): ReactElement {
  return <I18nProvider locale={locale}>{ui}</I18nProvider>;
}

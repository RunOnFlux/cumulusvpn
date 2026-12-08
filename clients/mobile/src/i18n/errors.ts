/**
 * Translatable errors. A user-facing error is a catalog key (plus params), never
 * a sentence, so it can be shown in the user's language. A raw error from a
 * native module, the network or a library has no key of its own: it is shown
 * under a translated sentence for the situation (`toUiError`), with the raw
 * English text kept below it as the detail (see components/ErrorMessage.tsx).
 */
import { formatMessage } from '@cumulusvpn/core';
import type { Params } from '@cumulusvpn/core';
import { en } from './index';
import type { MessageKey } from './index';

/** What the UI holds in state for an error: render it with `<ErrorMessage>`. */
export type UiError = {
  readonly key: MessageKey;
  readonly params?: Params;
  /** Raw English text of the underlying error, shown in smaller type. */
  readonly detail?: string;
};

/**
 * Thrown where the code itself knows the sentence. `message` is the English
 * text, so logs and crash reports stay English whatever the app language is.
 */
export class UserFacingError extends Error {
  constructor(
    readonly key: MessageKey,
    readonly params?: Params,
  ) {
    super(formatMessage(en, 'en', key, params));
    this.name = 'UserFacingError';
    // Keeps `instanceof` working when classes are down-levelled.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * The state value for a caught error: a `UserFacingError` keeps its own key and
 * params; anything else becomes `situation` with the trimmed raw text as detail
 * (no detail when there is none).
 */
export function toUiError(e: unknown, situation: MessageKey): UiError {
  if (e instanceof UserFacingError) {
    return e.params ? { key: e.key, params: e.params } : { key: e.key };
  }
  const raw = e instanceof Error ? e.message : e === null || e === undefined ? '' : String(e);
  const detail = raw.trim();
  return detail ? { key: situation, detail } : { key: situation };
}

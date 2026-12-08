import { createElement, Fragment } from 'react';
import type { ReactNode } from 'react';
import { formatMessage, tokenizeRich } from '@cumulusvpn/core';
import type { Locale, Message, Params } from '@cumulusvpn/core';
import type { RichHandlers } from './messages';

/**
 * Resolve a rich message to ReactNodes: interpolates params first, then
 * substitutes `<tag>label</tag>` / `<tag/>` via handlers. Unhandled tags stay
 * literal. Handler nodes are keyed for React list rendering.
 */
export function formatRich(
  catalog: Record<string, Message>,
  locale: Locale,
  key: string,
  handlers: RichHandlers,
  params: Params = {},
): ReactNode[] {
  const out: ReactNode[] = [];
  let i = 0;
  for (const seg of tokenizeRich(formatMessage(catalog, locale, key, params))) {
    if (seg.kind === 'text') {
      out.push(seg.text);
      continue;
    }
    const handler = handlers[seg.tag];
    if (handler) {
      const node = handler(seg.label);
      // Strings need no key; elements get one for React list rendering.
      out.push(typeof node === 'string' ? node : createElement(Fragment, { key: i++ }, node));
    } else {
      out.push(seg.raw);
    }
  }
  return out;
}

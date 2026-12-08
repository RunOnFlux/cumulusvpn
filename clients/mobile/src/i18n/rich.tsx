import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { formatMessage, tokenizeRich } from '@cumulusvpn/core';
import type { Locale, Message, Params } from '@cumulusvpn/core';

/**
 * Handlers for rich messages: tag name -> node factory. Content tags
 * (`<b>label</b>`) receive the inner label; void tags (`<br/>`) receive ''.
 */
export type RichHandlers = Record<string, (label: string) => ReactNode>;

/**
 * Resolve a rich message to ReactNodes: interpolates params first, then
 * substitutes `<tag>label</tag>` / `<tag/>` via handlers. Unhandled tags stay
 * literal.
 *
 * Contract: React Native renders raw strings only inside `<Text>`, so the
 * result must be a child of `<Text>`, and handlers return `<Text>` nodes (or
 * plain strings), never `<View>`s.
 */
export function formatRich(
  catalog: Readonly<Record<string, Message>>,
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
      out.push(typeof node === 'string' ? node : <Fragment key={i++}>{node}</Fragment>);
    } else {
      out.push(seg.raw);
    }
  }
  return out;
}

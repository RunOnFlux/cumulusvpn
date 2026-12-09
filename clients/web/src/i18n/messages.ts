import type { ReactNode } from 'react';

export type { Message, Params, PluralMessage } from '@cumulusvpn/core';

/**
 * Handlers for rich messages: tag name → node factory. Content tags
 * (`<up>label</up>`) receive the inner label; void tags (`<br/>`) receive ''.
 */
export type RichHandlers = Record<string, (label: string) => ReactNode>;

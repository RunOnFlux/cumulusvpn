/**
 * English (source language). Every value is the exact literal the UI shows;
 * the 25 other catalogs are checked against these keys, `{params}` and `<tags>`
 * by `checkCatalogParity` (catalogs.test.ts).
 *
 * Key style: `screen_element_purpose`. Plurals are `{ one, other, ... }` objects
 * selected by `{n}`. Rich text uses `<tag>label</tag>` / `<tag/>` and is
 * rendered with `rich()`.
 */
import type { Message } from '@cumulusvpn/core';

export const en = {
  common_loading: 'Loading…',
  boot_connecting: 'Connecting to the decentralized Flux network…',
} satisfies Record<string, Message>;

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

  // ---- errors (see ../errors.ts: sentence here, raw English detail below it) ----
  // Situation sentences: shown when a raw error has no sentence of its own.
  error_connect_failed: 'Couldn’t connect.',
  error_disconnect_failed: 'Couldn’t disconnect.',
  error_purchase_failed: 'The purchase didn’t go through.',
  error_restore_failed: 'Couldn’t restore your purchase.',
  error_identity_failed: 'Couldn’t change the identity.',
  error_split_invalid: 'Not a valid IP address or CIDR range.',
  // Connect / tunnel
  error_killswitch_blocked:
    'Kill switch is on: all internet traffic is blocked until the VPN reconnects. Disconnect to turn it off.',
  error_connect_timeout: 'Connection timed out. Try another location.',
  error_vpn_permission: 'VPN permission is required to connect.',
  error_no_gateways: 'No gateways reachable',
  error_chain_none_connected: 'Tried {chain} — none connected. Try another location.',
  // Multi-hop routing
  error_route_balanced_mismatch:
    'Balanced keeps both hops in one country, but entry and exit are set to different countries. Match them, or set one to Auto.',
  error_route_cross_same:
    'Cross-jurisdiction needs two different countries, but entry and exit are the same. Change one, or set it to Auto.',
  error_route_no_city_route_diverse:
    'No route between those cities. Pick a different city, choose the whole country instead, or turn off Node diversity in Settings.',
  error_route_no_city_route:
    'No route between those cities — they may share the only available node. Pick a different city, or choose the whole country instead.',
  error_route_no_distinct_network:
    'No distinct-network route available. Turn off Node diversity in Settings, or pick different entry/exit countries.',
  error_multihop_no_exit: 'Multi-hop needs a distinct exit gateway',
  // Identity
  error_identity_unreadable: 'The backed-up identity could not be read. Try again.',
  error_key_checksum: 'That key has a typo. Check it character by character.',
  error_key_version: 'That key is from a newer CumulusVPN. Update the app, then try again.',
  error_key_invalid: 'That doesn’t look like a CumulusVPN recovery key.',
  error_identity_same: 'That is already this device’s identity.',
  // In-app purchase
  error_purchase_unverified: 'Purchase could not be verified. It will be retried automatically.',
  error_activation_unreachable:
    'Could not reach the activation service. Your purchase is safe; we will retry.',
  error_store_unavailable: 'Store unavailable right now. Please try again later.',
  error_activation_snag:
    'Activation hit a snag — we retry automatically; premium will appear shortly.',
  error_no_subscription: 'No subscription found in this store account.',
  error_transfer_failed: 'The subscription could not be moved. Please try again later.',
  error_transfer_recent: 'This subscription moved recently. It can move again on {date}.',
} satisfies Record<string, Message>;

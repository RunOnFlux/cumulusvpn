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

  // ---- Connect screen, orb, tier pill, country picker ----
  // Shared pieces
  common_node_count: { one: '{n} node', other: '{n} nodes' },
  common_ping_ms: '{n} ms',
  // Gateway quality (the tone core rates a node with; core's own English label is not shown)
  quality_excellent: 'Excellent',
  quality_good: 'Good',
  quality_fair: 'Fair',
  quality_busy: 'Busy',
  quality_untested: 'Untested',
  // Orb
  orb_connected: 'Connected',
  orb_connecting: 'Connecting…',
  orb_reconnecting: 'Reconnecting…',
  orb_disconnecting: 'Disconnecting…',
  orb_retry: 'Tap to retry',
  orb_tap_to_connect: 'Tap to connect',
  // Tier pill
  tier_premium: 'PREMIUM',
  tier_free: 'FREE · 100 KB/s',
  // Connect screen
  connect_tier_view_plan: 'View your plan',
  connect_tier_upgrade: 'Upgrade to Premium',
  connect_route_entry: 'Entry {city} · {ip}',
  connect_route_exit: 'Exit {city} · {ip}',
  connect_protected: 'Protected',
  connect_protected_for: 'Protected · {elapsed}',
  connect_split_on: 'Split tunneling on',
  connect_finding_servers: 'Finding fastest servers…',
  connect_not_connected: 'Not connected',
  connect_stat_download: 'Download',
  connect_stat_upload: 'Upload',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Data used ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Updating servers from the Flux network…',
  connect_location_auto: 'Automatic',
  connect_location_choose: 'Choose location',
  connect_location_tap_to_pick: 'Tap to pick a country',
  connect_location_nearest: 'Nearest: {country}',
  connect_location_summary: '{head} · {ping} ms · {load}% load · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Disconnecting…',
  connect_btn_connecting: 'Connecting…',
  connect_btn_disconnect: 'Disconnect',
  connect_btn_reconnect: 'Reconnect',
  connect_btn_connect: 'Connect',
  connect_mode_fast: 'Fast',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Balanced — same country',
  connect_mh_balanced_sub: 'Entry ≠ exit, one jurisdiction · ~1.3–1.6× ping',
  connect_mh_max_title: 'Max privacy — cross-jurisdiction',
  connect_mh_max_sub: 'Two countries, two operators · highest ping',
  connect_hop_entry: 'Entry · sees your IP',
  connect_hop_exit: 'Exit · sees your dest',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Slower — expect roughly 2× ping and lower peak speed. In return, no single server sees both who you are and where you go.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Blocks all traffic if the VPN ever drops',
  connect_ks_sub_on: 'On — blocks all traffic if the VPN drops',
  connect_ks_sub_on_android:
    'On — blocks all traffic if the VPN drops. Also turn on “Block connections without VPN” to stay protected when the app is closed',
  connect_ks_open_settings: 'Open VPN settings ›',
  connect_blocked_title: 'Internet blocked by the kill switch',
  connect_blocked_sub:
    'The VPN connection was lost. Nothing is sent outside the VPN while CumulusVPN keeps trying to reconnect.',
  connect_blocked_disconnect: 'Disconnect and turn the VPN off ›',
  connect_upsell: 'Free · 100 KB/s — <accent>Go Premium for full speed ›</accent>',
  connect_duration_hours: '{h}h {m}m',
  connect_duration_minutes: '{m}m {s}s',
  connect_duration_seconds: '{s}s',
  // Country picker
  picker_title: 'Choose location',
  picker_done: 'Done',
  picker_retest: '↻ Re-test',
  picker_search_placeholder: 'Search {n} countries…',
  picker_auto_title: 'Automatic',
  picker_auto_sub: 'Pick the nearest, least-busy node for me',
  picker_empty: 'No gateways reachable — pull to refresh.',
  picker_pin: 'Pin',
  picker_unpin: 'Unpin',
  picker_city_count: { one: '{n} city', other: '{n} cities' },
  picker_any_city: 'Any city',
  picker_any_city_in: 'Any city in {country}',
  picker_whole_country: 'Whole country · best of {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load}% load',
} satisfies Record<string, Message>;

/**
 * English (source language). Every value is the exact literal the UI shows;
 * the 25 other catalogs are checked against these keys, `{params}` and `<tags>`
 * by `checkCatalogParity` (catalogs.test.ts).
 *
 * Key style: `screen_element_purpose`. Plurals are `{ one, other, ... }` objects
 * selected by `{n}`. Rich text uses `<tag>label</tag>` / `<tag/>` and is
 * rendered with `rich()`.
 *
 * Rules for reviewers of every catalog (the translation files carry them too):
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 *  - Never reword an English string to pass a guard test: the store-wording
 *    allowlist is for pre-existing, approved copy, and needs a reason.
 */
import type { Message } from '@cumulusvpn/core';

export const en = {
  common_loading: 'Loading…',
  boot_connecting: 'Connecting to the decentralized Flux network…',

  // ---- errors (see ../errors.ts: sentence here, raw English detail below it) ----
  // Situation sentences: shown when a raw error has no sentence of its own.
  error_connect_failed: 'Couldn’t connect.',
  error_boot_failed: 'Couldn’t load locations. Check your internet connection.',
  error_disconnect_failed: 'Couldn’t disconnect.',
  error_purchase_failed: 'The purchase didn’t go through.',
  error_restore_failed: 'Couldn’t restore your purchase.',
  error_identity_failed: 'Couldn’t change the identity.',
  error_identity_replace_failed: 'Couldn’t replace the backup.',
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

  // ---- Upgrade screen ----
  // Always shown. Sections behind a remote flag use their own prefix, which the
  // store-compliance test scans: upgrade_crypto_* (inAppUpgrade), upgrade_voucher_*
  // (voucherRedeem), upgrade_web_* (webPayLink); upgrade_iap_* is the store billing.
  upgrade_title_plan: 'Your plan',
  upgrade_title_upgrade: 'Upgrade to Premium',
  upgrade_done: 'Done',
  upgrade_current_tier: 'Current tier',
  upgrade_free_copy:
    'Free is capped at 100 KB/s. Premium unlocks full speed on every gateway — no account needed.',
  upgrade_status_active: 'Active',
  upgrade_days_left: { one: 'day left', other: 'days left' },
  upgrade_active_until: 'Active until {date}',
  upgrade_full_speed_everywhere: 'Full speed on every server.',
  upgrade_perk_full_speed: '✓ Full speed',
  upgrade_perk_every_server: '✓ Every server',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time: 'Paid once — add time below any time; it stacks on your end date.',
  upgrade_paid_once: 'Paid once — it stays active until the date above.',
  // Store subscription (iapPurchase) and the store's own offer codes
  upgrade_iap_checking: 'Checking your subscription…',
  upgrade_iap_renews: 'Renews automatically',
  upgrade_iap_cancelled_until: 'Cancelled — premium stays until {date}',
  upgrade_iap_cancelled_until_period_end:
    'Cancelled — premium stays until the end of the paid period',
  upgrade_iap_manage: 'Manage',
  upgrade_iap_resubscribe: 'Resubscribe',
  upgrade_iap_done:
    'Subscribed — this device now gets full speed on every server. Manage or cancel any time in your store account.',
  upgrade_iap_section_renew: 'Renew automatically',
  upgrade_iap_section_subscribe: 'Subscribe',
  upgrade_iap_renew_note:
    'Your premium was paid once. Subscribe to keep it going automatically — each payment adds its time on top of your current end date, so nothing you already paid is lost.',
  upgrade_iap_loading: 'Loading plans…',
  upgrade_iap_activating:
    'Activating on the decentralized network… this device unlocks full speed on every server within a minute. You can leave this screen.',
  upgrade_iap_pending_store:
    'Waiting for your payment to be approved by the store. Premium activates automatically once it completes.',
  upgrade_iap_plan_monthly: 'Monthly',
  upgrade_iap_plan_annual: 'Annual',
  upgrade_iap_unit_month: '/ month',
  upgrade_iap_unit_year: '/ year',
  upgrade_iap_save_badge: 'Save {pct}%',
  upgrade_iap_btn_subscribe: 'Subscribe',
  upgrade_iap_btn_opening: 'Opening store…',
  upgrade_iap_note:
    'Auto-renews until cancelled; cancel any time in your store account. Payment is handled by the store — we never see your card. Your Premium belongs to this device’s key, not to one device: save your recovery key (Settings) to restore it on any phone, tablet or computer — it works best on one device at a time.',
  upgrade_iap_restore: 'Restore Purchases',
  upgrade_iap_manage_subscription: 'Manage Subscription',
  upgrade_iap_privacy: 'Privacy Policy',
  upgrade_iap_terms: 'Terms of Use',
  upgrade_iap_transfer_copy:
    'Your store account has a CumulusVPN subscription that belongs to another identity — this device before it was reinstalled, or another phone. Move it to this device?',
  upgrade_iap_transfer_note:
    'The rest of the current period and all renewals then unlock this device. The other identity keeps premium until its current period ends. A subscription can move once every 30 days.',
  upgrade_iap_transfer_btn: 'Move it here',
  upgrade_iap_transfer_dismiss: 'Not now',
  upgrade_iap_offer_ios: 'Have an App Store offer code?',
  upgrade_iap_offer_android: 'Have a Google Play promo code?',
  upgrade_iap_offer_redeem: 'Redeem it',
  // Redeem a voucher code (voucherRedeem)
  upgrade_voucher_title: 'Redeem a code',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Redeem',
  upgrade_voucher_btn_checking: 'Checking…',
  upgrade_voucher_activating: {
    one: '{n} day of Premium is activating on the decentralized network — it unlocks on every gateway within a minute.',
    other:
      '{n} days of Premium is activating on the decentralized network — it unlocks on every gateway within a minute.',
  },
  upgrade_voucher_error_discount:
    'This is a card-discount code — apply it at checkout on cumulusvpn.com.',
  upgrade_voucher_error_expired: 'This code has expired.',
  upgrade_voucher_error_exhausted: 'This code has already been fully used.',
  upgrade_voucher_error_already_redeemed: 'This device has already redeemed this code.',
  upgrade_voucher_error_unavailable:
    'Redemption is briefly unavailable — try again in a few minutes.',
  upgrade_voucher_error_invalid: 'That code isn’t valid. Check for typos and try again.',
  // Pay on the website (webPayLink)
  upgrade_web_title: 'Pay on the website',
  upgrade_web_copy:
    'FLUX or a card, with this device already filled in — premium unlocks here automatically.',
  upgrade_web_btn_checkout: 'Open checkout',
  // Pay with FLUX in the app (inAppUpgrade)
  upgrade_crypto_free_copy:
    'Free is capped at 100 KB/s. Premium unlocks full speed on every gateway — no account, paid once with FLUX for 30 days.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 days</unit>',
  upgrade_crypto_title_add: 'Add more time',
  upgrade_crypto_title_pay: 'Pay with FLUX',
  upgrade_crypto_qr_label: 'Payment QR code',
  upgrade_crypto_scan_caption: 'Scan with Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Open in wallet →',
  upgrade_crypto_error_no_wallet:
    'No FLUX wallet found. Install Zelcore or SSP Wallet, or scan the QR / copy the details below.',
  upgrade_crypto_field_amount: 'Amount',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Pay-to address',
  upgrade_crypto_field_memo: 'Message (required)',
  upgrade_crypto_how_title: 'How it works',
  upgrade_crypto_step_1:
    'Tap “Open in wallet” (or scan the QR) — your FLUX wallet opens with the amount, address and message prefilled.',
  upgrade_crypto_step_2:
    'Send the transfer. The message is what ties it to this device — don’t remove it.',
  upgrade_crypto_step_3_add:
    'Another 30 days is added on top of your current expiry within ~1 minute, on every gateway at once.',
  upgrade_crypto_step_3_unlock:
    'This device unlocks automatically within ~1 minute, on every gateway at once.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Prepay ahead: </lead>send a multiple of the amount to add that many months at once — e.g. {total} FLUX = {n} month. Extra months stack (up to 24), so you can top up any time.',
    other:
      '<lead>Prepay ahead: </lead>send a multiple of the amount to add that many months at once — e.g. {total} FLUX = {n} months. Extra months stack (up to 24), so you can top up any time.',
  },
  upgrade_crypto_note:
    'Payment is verified on the Flux blockchain and tied to this device’s key — we never see who you are, and there’s no account to create. Tap-and-hold any field to copy it.',

  // ---- Recovery-key reminder (TransferNoticeSheet) ----
  transfer_notice_title: 'Save your recovery key',
  transfer_notice_body:
    'Your Premium belongs to this device’s identity. With its recovery key, you can bring it back after reinstalling the app or on a new phone. A password manager is a good place to keep it.',
  transfer_notice_show_key: 'Show recovery key',
  transfer_notice_dismiss: 'Not now',

  // ---- Settings ----
  settings_title: 'Settings',
  settings_done: 'Done',
  settings_section_plan: 'Plan',
  settings_plan_manage_label: 'Manage your Premium plan',
  settings_plan_upgrade_label: 'Upgrade to Premium',
  settings_plan_limited_upgrade: 'Limited to 100 KB/s — tap to upgrade',
  settings_plan_limited: 'Limited to 100 KB/s',
  settings_plan_active_until: {
    one: 'Active until {date} · {n} day left',
    other: 'Active until {date} · {n} days left',
  },
  settings_plan_full_speed: 'Full speed on every gateway',
  settings_section_connection: 'Connection',
  settings_autoconnect_title: 'Auto-connect on launch',
  settings_autoconnect_sub: 'Connect automatically when the app opens',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Block all traffic if the VPN drops',
  settings_stealth_title: 'Stealth mode',
  settings_stealth_sub: 'Disguise VPN traffic to get through blocking. Slower.',
  settings_diversity_title: 'Node diversity',
  settings_diversity_sub: 'Force multi-hop entry and exit onto different networks',
  settings_diversity_sub_locked:
    'Force multi-hop entry and exit onto different networks — disconnect to change',
  settings_notif_title: 'Notification details',
  settings_notif_sub: 'Show the connected route in the ongoing VPN notification',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Your identity',
  settings_section_language: 'Language',
  settings_language_phone: 'Phone language',
  settings_language_ios_sub: 'Change it in Settings',
  settings_language_restart: 'Restart CumulusVPN to switch the layout direction.',
  settings_section_privacy: 'Privacy & support',
  settings_privacy_data_label: 'What data CumulusVPN collects and how it is used',
  settings_privacy_data: 'What data we collect',
  settings_privacy_policy: 'Privacy Policy',
  settings_terms: 'Terms of Service',
  settings_support: 'Support',
  settings_section_about: 'About',
  settings_version: 'Version',
  settings_device_code: 'Device code',
  settings_device_code_copy_label: 'Copy device code',
  settings_copy: 'Copy',
  settings_copied: 'Copied',
  settings_directory_key: 'Directory trust key',
  settings_footer:
    'Decentralized WireGuard VPN on Flux Cloud. No logs; your key stays on this device, in its encrypted backup while that is on, and in any recovery key you save.',
  flux_powered_by_label: 'Powered by Flux — opens runonflux.com',

  // ---- DNS (names shared with the web catalog where the English is identical) ----
  dns_default: 'Default',
  dns_blurb_cloudflare: 'Fast, no filtering',
  dns_blurb_google: 'No filtering',
  dns_blurb_quad9: 'Blocks known malicious sites',
  dns_blurb_dns4eu: 'EU-based, blocks malware and phishing',
  dns_blurb_adguard: 'Blocks ads and trackers',
  dns_blurb_family: 'Blocks malware and adult content',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, default. {blurb}',
  dns_privacy_note:
    "Your DNS lookups go through the VPN to the provider you choose. It sees the VPN server's address, never yours.",
  dns_reconnect_note: 'Changing it reconnects the VPN.',

  // ---- Split tunneling ----
  split_mode_off: 'Off',
  split_mode_exclude: 'Exclude listed',
  split_mode_include: 'Only these',
  split_premium_upsell:
    'Split tunneling is a Premium feature — upgrade to route only the traffic you choose.',
  split_warn_exclude_device:
    'Excluded traffic leaves this device unprotected and shows your real IP address.',
  split_warn_include:
    'Only the listed destinations are protected — everything else shows your real IP address.',
  split_ios_kill_switch:
    'The kill switch routes all traffic through the VPN, so these rules are not applied while it is on. Turn the kill switch off to use split tunneling.',
  split_lan_label: 'Allow local network access (printers, NAS, casting)',
  split_ios_no_apps:
    'Per-app rules aren’t available on iPhone and iPad — Apple restricts per-app VPN routing to devices managed by an organisation. IP rules below work normally.',
  split_app_remove_label: 'Remove app rule {label}',
  split_exclude_app: 'Exclude an app…',
  split_add_app: 'Add an app…',
  split_cidr_placeholder: 'e.g. 192.168.0.0/16 or 203.0.113.7',
  split_cidr_aria: 'IP address or CIDR range',
  split_add: 'Add',
  split_rules_none: 'No IP rules yet — add a range above.',
  split_remove_aria: 'Remove rule {value}',
  split_rules_apply_next: 'Rules apply the next time you connect.',
  split_rules_apply_now: 'Rules apply when you connect.',
  split_picker_title: 'Choose an app',
  split_picker_done: 'Done',
  split_picker_search: 'Search apps',
  split_picker_failed: 'Could not load the app list.',
  split_picker_loading: 'Loading apps…',
  split_picker_empty: 'No apps match your search.',

  // ---- Identity backup + recovery key ----
  identity_welcome_back: 'Welcome back — this identity was restored from the backup.',
  identity_title: 'Back up identity',
  identity_backup_off:
    'Off. Deleting the app deletes this identity unless you saved the recovery key.',
  identity_backup_cloud:
    'Backed up with Google, end-to-end encrypted with your screen lock. Reinstalling or setting up a new phone brings it back.',
  identity_backup_keychain:
    'Kept in this iPhone’s Keychain, so deleting and reinstalling the app brings it back.',
  identity_backup_device_android:
    'Kept on this phone through reinstalls while Google backup is on. Set a screen lock to also back it up with Google, end-to-end encrypted.',
  identity_backup_unavailable:
    'Not available on this phone (it needs Google Play services). Save your recovery key instead.',
  identity_backup_paused: 'Paused: the backup holds a different identity (below).',
  identity_backup_unconfirmed:
    'Couldn’t confirm the backup just now. It retries on the next launch.',
  identity_other_warn:
    'The backup holds a different identity ({other}). If that’s the one you paid for, switch to it.',
  identity_other_warn_with_current:
    'The backup holds a different identity ({other}) than this device ({current}). If that’s the one you paid for, switch to it.',
  identity_switch_to_it: 'Switch to it',
  identity_keep_this: 'Keep this one',
  identity_show_key: 'Show recovery key',
  identity_hide_key: 'Hide recovery key',
  identity_key_keep_private:
    'Anyone with this key gets this identity and its Premium. Keep it private — a password manager is a good place. Restore it on any phone, tablet or computer; it works best on one device at a time, or on devices connected to different countries.',
  identity_save_share: 'Save or share…',
  identity_restore_open: 'Restore from recovery key',
  identity_restore_close: 'Cancel restore',
  identity_key_label: 'Recovery key',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Restore',
  identity_restoring: 'Restoring…',
  identity_cancel: 'Cancel',
  identity_off_title: 'Turn off backup?',
  identity_off_body:
    'This deletes the backup. If you then delete the app, this identity — and any premium on it — can’t be brought back unless you saved the recovery key.',
  identity_off_action: 'Turn off',
  identity_restore_title: 'Restore this identity?',
  identity_restore_body: 'This device switches to identity {next} and the VPN disconnects.',
  identity_restore_body_with_current:
    'This device switches to identity {next} and the VPN disconnects. Premium paid to the current identity ({current}) stays with it — save its recovery key first if it has any.',
  identity_restored_ok: 'Restored. Premium on this identity shows within a minute.',
  identity_switch_title: 'Switch identity?',
  identity_switch_body:
    'This device switches to the backed-up identity {other} and the VPN disconnects.',
  identity_switch_body_with_current:
    'This device switches to the backed-up identity {other} and the VPN disconnects. Save the recovery key of the current one ({current}) first if it has premium.',
  identity_switch_action: 'Switch',
  identity_switched_ok: 'Switched. Premium on this identity shows within a minute.',
  identity_replace_title: 'Replace the backup?',
  identity_replace_body:
    'The backed-up identity {other} stops being backed up. Any premium on it is lost unless you have its recovery key.',
  identity_replace_action: 'Replace',
  identity_replaced_ok: 'This identity is now the backup.',

  // ---- Data disclosure (App Store 5.4) ----
  disclosure_title: 'Before you connect',
  disclosure_done: 'Done',
  disclosure_lede:
    'CumulusVPN is a decentralized VPN. Here is exactly what is collected and how it is used — in full, before you use the service.',
  disclosure_collect_title: 'What we collect',
  disclosure_collect_1: 'No activity, traffic, DNS or connection logs. Ever.',
  disclosure_collect_2:
    'No account, email address or phone number is required — your identity is just a key.',
  disclosure_collect_3:
    'No third-party analytics, advertising or tracking SDKs are bundled in this app.',
  disclosure_device_title: 'What stays on this device',
  disclosure_device_1:
    'Your WireGuard keypair is generated on this device. The private key is never sent to us or to any gateway.',
  disclosure_device_backup_ios:
    'A copy of the key is kept in this iPhone’s Keychain, so deleting and reinstalling the app keeps your identity and plan. You can turn this off in Settings.',
  disclosure_device_backup_android:
    'A copy of the key is backed up with Google’s Block Store — end-to-end encrypted with your screen lock, so neither Google nor we can read it — so reinstalling or moving to a new phone keeps your identity and plan. You can turn this off in Settings.',
  disclosure_device_3:
    'Your preferences, favourite countries and a cached gateway list are stored locally only.',
  disclosure_gateway_title: 'What a gateway necessarily sees',
  disclosure_gateway_1:
    'Your IP address and encrypted packets — this is unavoidable, it is how traffic is routed to you.',
  disclosure_gateway_2:
    'It is used only to carry your session and is not retained after the session ends.',
  disclosure_gateway_3: 'Gateways are run by independent Flux node operators, not by us.',
  disclosure_plan_title: 'Your plan',
  disclosure_plan_1:
    'Premium is optional. If you subscribe in the app, payment is handled entirely by your app store — we never see your card or your identity, only the confirmation that unlocks premium.',
  disclosure_plan_2:
    'Your plan is checked using your public key alone — no account, no email, no personal details stored.',
  disclosure_privacy_link: 'Read the full privacy policy',
  disclosure_continue: 'Continue',
  disclosure_continue_label: 'Continue to CumulusVPN',
} satisfies Record<string, Message>;

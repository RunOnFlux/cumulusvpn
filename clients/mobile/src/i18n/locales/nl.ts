/**
 * Nederlands (Dutch).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const nl: Catalog = {
  common_loading: 'Laden…',
  boot_connecting: 'Verbinden met het gedecentraliseerde Flux-netwerk…',
  error_connect_failed: 'Verbinden mislukt.',
  error_boot_failed: 'Locaties laden mislukt. Controleer je internetverbinding.',
  error_disconnect_failed: 'Verbreken mislukt.',
  error_purchase_failed: 'De aankoop is niet gelukt.',
  error_restore_failed: 'Je aankoop kon niet worden hersteld.',
  error_identity_failed: 'De identiteit kon niet worden gewisseld.',
  error_identity_replace_failed: 'De back-up kon niet worden vervangen.',
  error_split_invalid: 'Geen geldig IP-adres of CIDR-reeks.',
  error_killswitch_blocked:
    'De kill switch staat aan: al het internetverkeer is geblokkeerd tot de VPN opnieuw verbinding maakt. Verbreek de verbinding om hem uit te zetten.',
  error_connect_timeout: 'Time-out bij het verbinden. Probeer een andere locatie.',
  error_vpn_permission: 'Om te verbinden is VPN-toestemming nodig.',
  error_no_gateways: 'Geen gateways bereikbaar',
  error_chain_none_connected: '{chain} geprobeerd — geen verbinding. Probeer een andere locatie.',
  error_route_balanced_mismatch:
    'Gebalanceerd houdt beide hops in één land, maar entry en exit staan op verschillende landen. Zet ze gelijk, of zet er één op Auto.',
  error_route_cross_same:
    'Over jurisdicties heen vraagt om twee verschillende landen, maar entry en exit zijn hetzelfde. Wijzig er één, of zet die op Auto.',
  error_route_no_city_route_diverse:
    'Geen route tussen die steden. Kies een andere stad, kies in plaats daarvan het hele land, of zet Nodediversiteit uit in Instellingen.',
  error_route_no_city_route:
    'Geen route tussen die steden — mogelijk delen ze de enige beschikbare node. Kies een andere stad, of kies in plaats daarvan het hele land.',
  error_route_no_distinct_network:
    'Geen route via verschillende netwerken beschikbaar. Zet Nodediversiteit uit in Instellingen, of kies andere entry- en exitlanden.',
  error_multihop_no_exit: 'Multi-hop heeft een aparte exit-gateway nodig',
  error_identity_unreadable:
    'De identiteit in de back-up kon niet worden gelezen. Probeer het opnieuw.',
  error_key_checksum: 'Die sleutel bevat een typefout. Controleer hem teken voor teken.',
  error_key_version:
    'Die sleutel komt uit een nieuwere versie van CumulusVPN. Werk de app bij en probeer het opnieuw.',
  error_key_invalid: 'Dat lijkt geen CumulusVPN-herstelsleutel.',
  error_identity_same: 'Dat is al de identiteit van dit apparaat.',
  error_purchase_unverified:
    'De aankoop kon niet worden geverifieerd. Dit wordt automatisch opnieuw geprobeerd.',
  error_activation_unreachable:
    'De activeringsdienst is niet bereikbaar. Je aankoop is veilig; we proberen het opnieuw.',
  error_store_unavailable: 'De store is nu niet beschikbaar. Probeer het later opnieuw.',
  error_activation_snag:
    'De activering liep even vast — we proberen het automatisch opnieuw; Premium verschijnt zo.',
  error_no_subscription: 'Geen abonnement gevonden in dit store-account.',
  error_transfer_failed: 'Het abonnement kon niet worden overgezet. Probeer het later opnieuw.',
  error_transfer_recent: 'Dit abonnement is onlangs verplaatst. Het kan weer verhuizen op {date}.',
  common_node_count: {
    one: '{n} node',
    other: '{n} nodes',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Uitstekend',
  quality_good: 'Goed',
  quality_fair: 'Redelijk',
  quality_busy: 'Druk',
  quality_untested: 'Niet getest',
  orb_connected: 'Verbonden',
  orb_connecting: 'Verbinden…',
  orb_reconnecting: 'Opnieuw verbinden…',
  orb_disconnecting: 'Verbreken…',
  orb_retry: 'Tik om opnieuw te proberen',
  orb_tap_to_connect: 'Tik om te verbinden',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATIS · 100 KB/s',
  connect_tier_view_plan: 'Bekijk je abonnement',
  connect_tier_upgrade: 'Upgraden naar Premium',
  connect_route_entry: 'Entry {city} · {ip}',
  connect_route_exit: 'Exit {city} · {ip}',
  connect_protected: 'Beschermd',
  connect_protected_for: 'Beschermd · {elapsed}',
  connect_split_on: 'Split tunneling aan',
  connect_finding_servers: 'Snelste servers zoeken…',
  connect_not_connected: 'Niet verbonden',
  connect_stat_download: 'Download',
  connect_stat_upload: 'Upload',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Dataverbruik ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Servers bijwerken vanuit het Flux-netwerk…',
  connect_location_auto: 'Automatisch',
  connect_location_choose: 'Kies locatie',
  connect_location_tap_to_pick: 'Tik om een land te kiezen',
  connect_location_nearest: 'Dichtstbij: {country}',
  connect_location_summary: '{head} · {ping} ms · {load}% belasting · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Verbreken…',
  connect_btn_connecting: 'Verbinden…',
  connect_btn_disconnect: 'Verbreken',
  connect_btn_reconnect: 'Opnieuw verbinden',
  connect_btn_connect: 'Verbinden',
  connect_mode_fast: 'Snel',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Gebalanceerd — zelfde land',
  connect_mh_balanced_sub: 'Entry ≠ exit, één jurisdictie · ~1,3–1,6× ping',
  connect_mh_max_title: 'Max. privacy — over jurisdicties heen',
  connect_mh_max_sub: 'Twee landen, twee operators · hoogste ping',
  connect_hop_entry: 'Entry · ziet je IP',
  connect_hop_exit: 'Exit · ziet je bestemming',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Trager — reken op ongeveer 2× ping en een lagere topsnelheid. In ruil daarvoor ziet geen enkele server zowel wie je bent als waar je heen gaat.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Blokkeert al het verkeer als de VPN wegvalt',
  connect_ks_sub_on: 'Aan — blokkeert al het verkeer als de VPN wegvalt',
  connect_ks_sub_on_android:
    'Aan — blokkeert al het verkeer als de VPN wegvalt. Zet ook ‘Verbindingen zonder VPN blokkeren’ aan om beschermd te blijven als de app gesloten is',
  connect_ks_open_settings: 'VPN-instellingen openen ›',
  connect_blocked_title: 'Internet geblokkeerd door de kill switch',
  connect_blocked_sub:
    'De VPN-verbinding is weggevallen. Er wordt niets buiten de VPN om verstuurd terwijl CumulusVPN opnieuw probeert te verbinden.',
  connect_blocked_disconnect: 'Verbreken en VPN uitzetten ›',
  connect_upsell: 'Gratis · 100 KB/s — <accent>Neem Premium voor volle snelheid ›</accent>',
  connect_duration_hours: '{h} u {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Kies locatie',
  picker_done: 'Klaar',
  picker_retest: '↻ Opnieuw testen',
  picker_search_placeholder: 'Zoek in {n} landen…',
  picker_auto_title: 'Automatisch',
  picker_auto_sub: 'Kies voor mij de dichtstbijzijnde, minst drukke node',
  picker_empty: 'Geen gateways bereikbaar — trek omlaag om te vernieuwen.',
  picker_pin: 'Vastzetten',
  picker_unpin: 'Losmaken',
  picker_city_count: {
    one: '{n} stad',
    other: '{n} steden',
  },
  picker_any_city: 'Elke stad',
  picker_any_city_in: 'Elke stad in {country}',
  picker_whole_country: 'Het hele land · beste van {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load}% belasting',
  upgrade_title_plan: 'Je abonnement',
  upgrade_title_upgrade: 'Upgraden naar Premium',
  upgrade_done: 'Klaar',
  upgrade_current_tier: 'Huidig abonnement',
  upgrade_free_copy:
    'Gratis is beperkt tot 100 KB/s. Premium geeft volle snelheid op elke gateway — zonder account.',
  upgrade_status_active: 'Actief',
  upgrade_days_left: {
    one: 'dag over',
    other: 'dagen over',
  },
  upgrade_active_until: 'Actief tot {date}',
  upgrade_full_speed_everywhere: 'Volle snelheid op elke server.',
  upgrade_perk_full_speed: '✓ Volle snelheid',
  upgrade_perk_every_server: '✓ Elke server',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Eenmalig betaald — je kunt hieronder op elk moment tijd toevoegen; die wordt opgeteld bij je einddatum.',
  upgrade_paid_once: 'Eenmalig betaald — blijft actief tot de datum hierboven.',
  upgrade_iap_checking: 'Je abonnement controleren…',
  upgrade_iap_renews: 'Wordt automatisch verlengd',
  upgrade_iap_cancelled_until: 'Opgezegd — Premium blijft tot {date}',
  upgrade_iap_cancelled_until_period_end:
    'Opgezegd — Premium blijft tot het einde van de betaalde periode',
  upgrade_iap_manage: 'Beheren',
  upgrade_iap_resubscribe: 'Opnieuw abonneren',
  upgrade_iap_done:
    'Geabonneerd — dit apparaat heeft nu volle snelheid op elke server. Beheer of zeg op wanneer je wilt in je store-account.',
  upgrade_iap_section_renew: 'Automatisch verlengen',
  upgrade_iap_section_subscribe: 'Abonneren',
  upgrade_iap_renew_note:
    'Je Premium is eenmalig betaald. Neem een abonnement om het automatisch door te laten lopen — elke betaling telt zijn tijd op bij je huidige einddatum, dus je verliest niets van wat je al hebt betaald.',
  upgrade_iap_loading: 'Abonnementen laden…',
  upgrade_iap_activating:
    'Activeren op het gedecentraliseerde netwerk… dit apparaat krijgt binnen een minuut volle snelheid op elke server. Je kunt dit scherm verlaten.',
  upgrade_iap_pending_store:
    'Wachten tot de store je betaling goedkeurt. Premium wordt automatisch geactiveerd zodra die rond is.',
  upgrade_iap_plan_monthly: 'Maandelijks',
  upgrade_iap_plan_annual: 'Jaarlijks',
  upgrade_iap_unit_month: '/ maand',
  upgrade_iap_unit_year: '/ jaar',
  upgrade_iap_save_badge: 'Bespaar {pct}%',
  upgrade_iap_btn_subscribe: 'Abonneren',
  upgrade_iap_btn_opening: 'Store openen…',
  upgrade_iap_note:
    'Wordt automatisch verlengd tot je opzegt; opzeggen kan altijd in je store-account. De betaling loopt via de store — wij zien je kaart nooit. Je Premium hoort bij de sleutel van dit apparaat, niet bij één apparaat: bewaar je herstelsleutel (Instellingen) om het op elke telefoon, tablet of computer terug te zetten — dat werkt het best op één apparaat tegelijk.',
  upgrade_iap_restore: 'Aankopen herstellen',
  upgrade_iap_manage_subscription: 'Abonnement beheren',
  upgrade_iap_privacy: 'Privacybeleid',
  upgrade_iap_terms: 'Gebruiksvoorwaarden',
  upgrade_iap_transfer_copy:
    'Je store-account heeft een CumulusVPN-abonnement dat bij een andere identiteit hoort — dit apparaat vóór de herinstallatie, of een andere telefoon. Overzetten naar dit apparaat?',
  upgrade_iap_transfer_note:
    'De rest van de huidige periode en alle verlengingen ontgrendelen dan dit apparaat. De andere identiteit houdt Premium tot het einde van haar huidige periode. Een abonnement kan eens per 30 dagen worden overgezet.',
  upgrade_iap_transfer_btn: 'Hierheen overzetten',
  upgrade_iap_transfer_dismiss: 'Niet nu',
  upgrade_iap_offer_ios: 'Heb je een App Store-aanbiedingscode?',
  upgrade_iap_offer_android: 'Heb je een Google Play-promotiecode?',
  upgrade_iap_offer_redeem: 'Inwisselen',
  upgrade_voucher_title: 'Code inwisselen',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Inwisselen',
  upgrade_voucher_btn_checking: 'Controleren…',
  upgrade_voucher_activating: {
    one: '{n} dag Premium wordt geactiveerd op het gedecentraliseerde netwerk — binnen een minuut ontgrendeld op elke gateway.',
    other:
      '{n} dagen Premium worden geactiveerd op het gedecentraliseerde netwerk — binnen een minuut ontgrendeld op elke gateway.',
  },
  upgrade_voucher_error_discount:
    'Dit is een kortingscode voor kaartbetaling — gebruik hem bij het afrekenen op cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Deze code is verlopen.',
  upgrade_voucher_error_exhausted: 'Deze code is al volledig gebruikt.',
  upgrade_voucher_error_already_redeemed: 'Dit apparaat heeft deze code al ingewisseld.',
  upgrade_voucher_error_unavailable:
    'Inwisselen is even niet mogelijk — probeer het over een paar minuten opnieuw.',
  upgrade_voucher_error_invalid:
    'Die code is niet geldig. Controleer op typefouten en probeer het opnieuw.',
  upgrade_web_title: 'Betalen op de website',
  upgrade_web_copy:
    'FLUX of kaart, met dit apparaat al ingevuld — Premium wordt hier automatisch ontgrendeld.',
  upgrade_web_btn_checkout: 'Naar de checkout',
  upgrade_crypto_free_copy:
    'Gratis is beperkt tot 100 KB/s. Premium geeft volle snelheid op elke gateway — geen account, eenmalig betaald met FLUX voor 30 dagen.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 dagen</unit>',
  upgrade_crypto_title_add: 'Meer tijd toevoegen',
  upgrade_crypto_title_pay: 'Betalen met FLUX',
  upgrade_crypto_qr_label: 'Betaal-QR-code',
  upgrade_crypto_scan_caption: 'Scan met Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Openen in wallet →',
  upgrade_crypto_error_no_wallet:
    'Geen FLUX-wallet gevonden. Installeer Zelcore of SSP Wallet, of scan de QR-code / kopieer de gegevens hieronder.',
  upgrade_crypto_field_amount: 'Bedrag',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Betaaladres',
  upgrade_crypto_field_memo: 'Bericht (verplicht)',
  upgrade_crypto_how_title: 'Zo werkt het',
  upgrade_crypto_step_1:
    'Tik op ‘Openen in wallet’ (of scan de QR-code) — je FLUX-wallet opent met bedrag, adres en bericht al ingevuld.',
  upgrade_crypto_step_2:
    'Verstuur de overboeking. Het bericht koppelt die aan dit apparaat — verwijder het niet.',
  upgrade_crypto_step_3_add:
    'Binnen ~1 minuut komen er 30 dagen bij je huidige vervaldatum, op alle gateways tegelijk.',
  upgrade_crypto_step_3_unlock:
    'Dit apparaat wordt binnen ~1 minuut automatisch ontgrendeld, op alle gateways tegelijk.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Vooruitbetalen: </lead>stuur een veelvoud van het bedrag om net zoveel maanden ineens toe te voegen — bijv. {total} FLUX = {n} maand. Extra maanden tellen op (tot 24), dus je kunt op elk moment opwaarderen.',
    other:
      '<lead>Vooruitbetalen: </lead>stuur een veelvoud van het bedrag om net zoveel maanden ineens toe te voegen — bijv. {total} FLUX = {n} maanden. Extra maanden tellen op (tot 24), dus je kunt op elk moment opwaarderen.',
  },
  upgrade_crypto_note:
    'De betaling wordt geverifieerd op de Flux-blockchain en gekoppeld aan de sleutel van dit apparaat — wij zien nooit wie je bent, en je hoeft geen account aan te maken. Houd een veld ingedrukt om het te kopiëren.',
  transfer_notice_title: 'Bewaar je herstelsleutel',
  transfer_notice_body:
    'Je Premium hoort bij de identiteit van dit apparaat. Met de herstelsleutel haal je het terug na een herinstallatie van de app of op een nieuwe telefoon. Een wachtwoordmanager is een goede plek om hem te bewaren.',
  transfer_notice_show_key: 'Herstelsleutel tonen',
  transfer_notice_dismiss: 'Niet nu',
  settings_title: 'Instellingen',
  settings_done: 'Klaar',
  settings_section_plan: 'Abonnement',
  settings_plan_manage_label: 'Je Premium-abonnement beheren',
  settings_plan_upgrade_label: 'Upgraden naar Premium',
  settings_plan_limited_upgrade: 'Beperkt tot 100 KB/s — tik om te upgraden',
  settings_plan_limited: 'Beperkt tot 100 KB/s',
  settings_plan_active_until: {
    one: 'Actief tot {date} · nog {n} dag',
    other: 'Actief tot {date} · nog {n} dagen',
  },
  settings_plan_full_speed: 'Volle snelheid op elke gateway',
  settings_section_connection: 'Verbinding',
  settings_autoconnect_title: 'Verbinden bij openen',
  settings_autoconnect_sub: 'Automatisch verbinden als de app opent',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Al het verkeer blokkeren als de VPN wegvalt',
  settings_stealth_title: 'Stealth-modus',
  settings_stealth_sub: 'Vermomt VPN-verkeer om blokkades te omzeilen. Trager.',
  settings_diversity_title: 'Nodediversiteit',
  settings_diversity_sub: 'Multi-hop-entry en -exit op verschillende netwerken afdwingen',
  settings_diversity_sub_locked:
    'Multi-hop-entry en -exit op verschillende netwerken afdwingen — verbreek de verbinding om te wijzigen',
  settings_notif_title: 'Details in melding',
  settings_notif_sub: 'De verbonden route tonen in de doorlopende VPN-melding',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Je identiteit',
  settings_section_language: 'Taal',
  settings_language_phone: 'Taal van de telefoon',
  settings_language_ios_sub: 'Wijzig dit in Instellingen',
  settings_language_restart: 'Start CumulusVPN opnieuw om de leesrichting te wisselen.',
  settings_section_privacy: 'Privacy & hulp',
  settings_privacy_data_label: 'Welke gegevens CumulusVPN verzamelt en hoe ze worden gebruikt',
  settings_privacy_data: 'Welke gegevens we verzamelen',
  settings_privacy_policy: 'Privacybeleid',
  settings_terms: 'Gebruiksvoorwaarden',
  settings_support: 'Hulp',
  settings_section_about: 'Over',
  settings_version: 'Versie',
  settings_device_code: 'Apparaatcode',
  settings_device_code_copy_label: 'Apparaatcode kopiëren',
  settings_copy: 'Kopiëren',
  settings_copied: 'Gekopieerd',
  settings_directory_key: 'Vertrouwenssleutel van de directory',
  settings_footer:
    'Gedecentraliseerde WireGuard-VPN op Flux Cloud. Geen logs; je sleutel blijft op dit apparaat, in de versleutelde back-up zolang die aan staat, en in elke herstelsleutel die je bewaart.',
  flux_powered_by_label: 'Powered by Flux — opent runonflux.com',
  dns_default: 'Standaard',
  dns_blurb_cloudflare: 'Snel, geen filtering',
  dns_blurb_google: 'Geen filtering',
  dns_blurb_quad9: 'Blokkeert bekende kwaadaardige sites',
  dns_blurb_dns4eu: 'Gevestigd in de EU, blokkeert malware en phishing',
  dns_blurb_adguard: 'Blokkeert advertenties en trackers',
  dns_blurb_family: 'Blokkeert malware en content voor volwassenen',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, standaard. {blurb}',
  dns_privacy_note:
    'Je DNS-verzoeken gaan via de VPN naar de provider die je kiest. Die ziet het adres van de VPN-server, nooit het jouwe.',
  dns_reconnect_note: 'Wijzigen verbindt de VPN opnieuw.',
  split_mode_off: 'Uit',
  split_mode_exclude: 'Lijst uitsluiten',
  split_mode_include: 'Alleen deze',
  split_premium_upsell:
    'Split tunneling is een Premium-functie — upgrade om alleen het verkeer van jouw keuze te routeren.',
  split_warn_exclude_device:
    'Uitgesloten verkeer verlaat dit apparaat onbeschermd en toont je echte IP-adres.',
  split_warn_include:
    'Alleen de vermelde bestemmingen zijn beschermd — al het andere toont je echte IP-adres.',
  split_ios_kill_switch:
    'De kill switch stuurt al het verkeer door de VPN, dus deze regels gelden niet zolang hij aan staat. Zet de kill switch uit om split tunneling te gebruiken.',
  split_lan_label: 'Toegang tot lokaal netwerk toestaan (printers, NAS, casten)',
  split_ios_no_apps:
    'Regels per app zijn niet beschikbaar op iPhone en iPad — Apple beperkt VPN-routering per app tot apparaten die door een organisatie worden beheerd. De IP-regels hieronder werken gewoon.',
  split_app_remove_label: 'App-regel {label} verwijderen',
  split_exclude_app: 'App uitsluiten…',
  split_add_app: 'App toevoegen…',
  split_cidr_placeholder: 'bijv. 192.168.0.0/16 of 203.0.113.7',
  split_cidr_aria: 'IP-adres of CIDR-reeks',
  split_add: 'Toevoegen',
  split_rules_none: 'Nog geen IP-regels — voeg hierboven een bereik toe.',
  split_remove_aria: 'Regel {value} verwijderen',
  split_rules_apply_next: 'De regels gelden vanaf de volgende verbinding.',
  split_rules_apply_now: 'De regels gelden zodra je verbindt.',
  split_picker_title: 'Kies een app',
  split_picker_done: 'Klaar',
  split_picker_search: 'Apps zoeken',
  split_picker_failed: 'De lijst met apps kon niet worden geladen.',
  split_picker_loading: 'Apps laden…',
  split_picker_empty: 'Geen apps gevonden voor je zoekopdracht.',
  identity_welcome_back: 'Welkom terug — deze identiteit is hersteld uit de back-up.',
  identity_title: 'Identiteit back-uppen',
  identity_backup_off:
    'Uit. Als je de app verwijdert, verdwijnt deze identiteit, tenzij je de herstelsleutel hebt bewaard.',
  identity_backup_cloud:
    'Geback-upt bij Google, end-to-end versleuteld met je schermvergrendeling. Na een herinstallatie of op een nieuwe telefoon komt hij terug.',
  identity_backup_keychain:
    'Bewaard in de sleutelhanger van deze iPhone, dus na verwijderen en opnieuw installeren van de app komt hij terug.',
  identity_backup_device_android:
    'Blijft bij herinstallaties op deze telefoon staan zolang de Google-back-up aan staat. Stel een schermvergrendeling in om hem ook end-to-end versleuteld bij Google te back-uppen.',
  identity_backup_unavailable:
    'Niet beschikbaar op deze telefoon (Google Play-services vereist). Bewaar in plaats daarvan je herstelsleutel.',
  identity_backup_paused: 'Gepauzeerd: de back-up bevat een andere identiteit (hieronder).',
  identity_backup_unconfirmed:
    'De back-up kon nu niet worden bevestigd. Bij de volgende start wordt het opnieuw geprobeerd.',
  identity_other_warn:
    'De back-up bevat een andere identiteit ({other}). Als je daarvoor hebt betaald, wissel er dan naar.',
  identity_other_warn_with_current:
    'De back-up bevat een andere identiteit ({other}) dan dit apparaat ({current}). Als je daarvoor hebt betaald, wissel er dan naar.',
  identity_switch_to_it: 'Overschakelen',
  identity_keep_this: 'Deze houden',
  identity_show_key: 'Herstelsleutel tonen',
  identity_hide_key: 'Herstelsleutel verbergen',
  identity_key_keep_private:
    'Wie deze sleutel heeft, krijgt deze identiteit en het Premium ervan. Houd hem privé — een wachtwoordmanager is een goede plek. Zet hem terug op elke telefoon, tablet of computer; dat werkt het best op één apparaat tegelijk, of op apparaten die met verschillende landen verbonden zijn.',
  identity_save_share: 'Bewaren of delen…',
  identity_restore_open: 'Herstellen met herstelsleutel',
  identity_restore_close: 'Herstellen annuleren',
  identity_key_label: 'Herstelsleutel',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Herstellen',
  identity_restoring: 'Herstellen…',
  identity_cancel: 'Annuleren',
  identity_off_title: 'Back-up uitzetten?',
  identity_off_body:
    'Hiermee wordt de back-up verwijderd. Verwijder je daarna de app, dan is deze identiteit — en eventueel Premium erop — niet meer terug te halen, tenzij je de herstelsleutel hebt bewaard.',
  identity_off_action: 'Uitzetten',
  identity_restore_title: 'Deze identiteit herstellen?',
  identity_restore_body: 'Dit apparaat wisselt naar identiteit {next} en de VPN wordt verbroken.',
  identity_restore_body_with_current:
    'Dit apparaat wisselt naar identiteit {next} en de VPN wordt verbroken. Premium dat voor de huidige identiteit ({current}) is betaald, blijft daarbij — bewaar eerst de herstelsleutel ervan als daar Premium op staat.',
  identity_restored_ok: 'Hersteld. Premium van deze identiteit verschijnt binnen een minuut.',
  identity_switch_title: 'Van identiteit wisselen?',
  identity_switch_body:
    'Dit apparaat wisselt naar de geback-upte identiteit {other} en de VPN wordt verbroken.',
  identity_switch_body_with_current:
    'Dit apparaat wisselt naar de geback-upte identiteit {other} en de VPN wordt verbroken. Bewaar eerst de herstelsleutel van de huidige ({current}) als daar Premium op staat.',
  identity_switch_action: 'Wisselen',
  identity_switched_ok: 'Gewisseld. Premium van deze identiteit verschijnt binnen een minuut.',
  identity_replace_title: 'Back-up vervangen?',
  identity_replace_body:
    'Van de geback-upte identiteit {other} wordt geen back-up meer gemaakt. Premium erop gaat verloren, tenzij je de herstelsleutel ervan hebt.',
  identity_replace_action: 'Vervangen',
  identity_replaced_ok: 'Deze identiteit staat nu in de back-up.',
  disclosure_title: 'Voordat je verbindt',
  disclosure_done: 'Klaar',
  disclosure_lede:
    'CumulusVPN is een gedecentraliseerde VPN. Hier lees je precies wat er wordt verzameld en hoe het wordt gebruikt — volledig, voordat je de dienst gebruikt.',
  disclosure_collect_title: 'Wat we verzamelen',
  disclosure_collect_1: 'Geen activiteits-, verkeers-, DNS- of verbindingslogs. Nooit.',
  disclosure_collect_2:
    'Geen account, e-mailadres of telefoonnummer nodig — je identiteit is gewoon een sleutel.',
  disclosure_collect_3: 'Deze app bevat geen analyse-, advertentie- of tracking-SDK’s van derden.',
  disclosure_device_title: 'Wat op dit apparaat blijft',
  disclosure_device_1:
    'Je WireGuard-sleutelpaar wordt op dit apparaat gegenereerd. De privésleutel wordt nooit naar ons of naar een gateway gestuurd.',
  disclosure_device_backup_ios:
    'Een kopie van de sleutel staat in de sleutelhanger van deze iPhone, dus als je de app verwijdert en opnieuw installeert, blijven je identiteit en abonnement behouden. Je kunt dit uitzetten in Instellingen.',
  disclosure_device_backup_android:
    'Er wordt een back-up van de sleutel gemaakt in Googles Block Store — end-to-end versleuteld met je schermvergrendeling, zodat Google en wij hem niet kunnen lezen — dus bij een herinstallatie of een nieuwe telefoon blijven je identiteit en abonnement behouden. Je kunt dit uitzetten in Instellingen.',
  disclosure_device_3:
    'Je voorkeuren, favoriete landen en een gecachte gatewaylijst worden alleen lokaal opgeslagen.',
  disclosure_gateway_title: 'Wat een gateway noodzakelijkerwijs ziet',
  disclosure_gateway_1:
    'Je IP-adres en versleutelde pakketten — dat is onvermijdelijk, zo komt het verkeer bij je terecht.',
  disclosure_gateway_2:
    'Dit wordt alleen gebruikt om je sessie te verzorgen en wordt na afloop van de sessie niet bewaard.',
  disclosure_gateway_3:
    'Gateways worden gedraaid door onafhankelijke Flux-nodeoperators, niet door ons.',
  disclosure_plan_title: 'Je abonnement',
  disclosure_plan_1:
    'Premium is optioneel. Als je in de app een abonnement neemt, regelt je app store de betaling volledig — wij zien nooit je kaart of je identiteit, alleen de bevestiging die Premium ontgrendelt.',
  disclosure_plan_2:
    'Je abonnement wordt alleen met je publieke sleutel gecontroleerd — geen account, geen e-mail, geen persoonsgegevens opgeslagen.',
  disclosure_privacy_link: 'Lees het volledige privacybeleid',
  disclosure_continue: 'Doorgaan',
  disclosure_continue_label: 'Doorgaan naar CumulusVPN',
};

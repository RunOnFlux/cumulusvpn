/**
 * Svenska (Swedish).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const sv: Catalog = {
  common_loading: 'Läser in…',
  boot_connecting: 'Ansluter till det decentraliserade Flux-nätverket…',
  error_connect_failed: 'Det gick inte att ansluta.',
  error_boot_failed: 'Det gick inte att läsa in platser. Kontrollera din internetanslutning.',
  error_disconnect_failed: 'Det gick inte att koppla från.',
  error_purchase_failed: 'Köpet gick inte igenom.',
  error_restore_failed: 'Det gick inte att återställa ditt köp.',
  error_identity_failed: 'Det gick inte att byta identitet.',
  error_identity_replace_failed: 'Det gick inte att ersätta säkerhetskopian.',
  error_split_invalid: 'Ogiltig IP-adress eller ogiltigt CIDR-intervall.',
  error_killswitch_blocked:
    'Kill switch är på: all internettrafik blockeras tills VPN:et ansluter igen. Koppla från för att stänga av den.',
  error_connect_timeout: 'Anslutningen tog för lång tid. Prova en annan plats.',
  error_vpn_permission: 'Du måste ge VPN-behörighet för att ansluta.',
  error_no_gateways: 'Inga gateways går att nå',
  error_chain_none_connected:
    'Provade {chain} — ingen gick att ansluta till. Prova en annan plats.',
  error_route_balanced_mismatch:
    'Balanserad håller båda hoppen i ett land, men ingång och utgång är inställda på olika länder. Välj samma land, eller sätt ett av dem till Auto.',
  error_route_cross_same:
    'Läget Mellan jurisdiktioner kräver två olika länder, men ingång och utgång ligger i samma land. Ändra ett av dem, eller sätt det till Auto.',
  error_route_no_city_route_diverse:
    'Det finns ingen rutt mellan de städerna. Välj en annan stad, välj hela landet i stället eller stäng av Nodmångfald i Inställningar.',
  error_route_no_city_route:
    'Det finns ingen rutt mellan de städerna — de kanske delar den enda tillgängliga noden. Välj en annan stad eller välj hela landet i stället.',
  error_route_no_distinct_network:
    'Det finns ingen rutt via olika nätverk. Stäng av Nodmångfald i Inställningar eller välj andra ingångs- och utgångsländer.',
  error_multihop_no_exit: 'Multi-hop kräver en separat utgångsgateway',
  error_identity_unreadable: 'Den säkerhetskopierade identiteten gick inte att läsa. Försök igen.',
  error_key_checksum: 'Nyckeln har ett skrivfel. Kontrollera den tecken för tecken.',
  error_key_version: 'Nyckeln kommer från en nyare CumulusVPN. Uppdatera appen och försök igen.',
  error_key_invalid: 'Det ser inte ut som en återställningsnyckel för CumulusVPN.',
  error_identity_same: 'Det är redan den här enhetens identitet.',
  error_purchase_unverified: 'Köpet kunde inte verifieras. Vi försöker igen automatiskt.',
  error_activation_unreachable:
    'Det gick inte att nå aktiveringstjänsten. Ditt köp är säkert – vi försöker igen.',
  error_store_unavailable: 'Butiken är inte tillgänglig just nu. Försök igen senare.',
  error_activation_snag:
    'Aktiveringen stötte på problem – vi försöker igen automatiskt, och Premium dyker upp inom kort.',
  error_no_subscription: 'Ingen prenumeration hittades på det här butikskontot.',
  error_transfer_failed: 'Prenumerationen kunde inte flyttas. Försök igen senare.',
  error_transfer_recent: 'Den här prenumerationen flyttades nyligen. Den kan flyttas igen {date}.',
  common_node_count: {
    one: '{n} nod',
    other: '{n} noder',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Utmärkt',
  quality_good: 'Bra',
  quality_fair: 'Okej',
  quality_busy: 'Belastad',
  quality_untested: 'Otestad',
  orb_connected: 'Ansluten',
  orb_connecting: 'Ansluter…',
  orb_reconnecting: 'Ansluter igen…',
  orb_disconnecting: 'Kopplar från…',
  orb_retry: 'Tryck för att försöka igen',
  orb_tap_to_connect: 'Tryck för att ansluta',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATIS · 100 KB/s',
  connect_tier_view_plan: 'Visa din prenumeration',
  connect_tier_upgrade: 'Uppgradera till Premium',
  connect_route_entry: 'Ingång {city} · {ip}',
  connect_route_exit: 'Utgång {city} · {ip}',
  connect_protected: 'Skyddad',
  connect_protected_for: 'Skyddad · {elapsed}',
  connect_split_on: 'Split tunneling på',
  connect_finding_servers: 'Letar efter de snabbaste servrarna…',
  connect_not_connected: 'Inte ansluten',
  connect_stat_download: 'Nedladdning',
  connect_stat_upload: 'Uppladdning',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Dataförbrukning ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Uppdaterar servrar från Flux-nätverket…',
  connect_location_auto: 'Automatisk',
  connect_location_choose: 'Välj plats',
  connect_location_tap_to_pick: 'Tryck för att välja ett land',
  connect_location_nearest: 'Närmast: {country}',
  connect_location_summary: '{head} · {ping} ms · {load} % belastning · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Kopplar från…',
  connect_btn_connecting: 'Ansluter…',
  connect_btn_disconnect: 'Koppla från',
  connect_btn_reconnect: 'Anslut igen',
  connect_btn_connect: 'Anslut',
  connect_mode_fast: 'Snabb',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Balanserad — samma land',
  connect_mh_balanced_sub: 'Ingång ≠ utgång, en jurisdiktion · ~1,3–1,6× ping',
  connect_mh_max_title: 'Max integritet — mellan jurisdiktioner',
  connect_mh_max_sub: 'Två länder, två operatörer · högst ping',
  connect_hop_entry: 'Ingång · ser din IP',
  connect_hop_exit: 'Utgång · ser ditt mål',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Långsammare — räkna med ungefär dubbel ping och lägre topphastighet. I gengäld ser ingen enskild server både vem du är och vart du ska.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Blockerar all trafik om VPN:et skulle tappa anslutningen',
  connect_ks_sub_on: 'På — blockerar all trafik om VPN:et tappar anslutningen',
  connect_ks_sub_on_android:
    'På — blockerar all trafik om VPN:et tappar anslutningen. Slå också på ”Blockera anslutningar utan VPN” för att vara skyddad när appen är stängd',
  connect_ks_open_settings: 'Öppna VPN-inställningar ›',
  connect_blocked_title: 'Internet blockeras av kill switch',
  connect_blocked_sub:
    'VPN-anslutningen bröts. Inget skickas utanför VPN:et medan CumulusVPN försöker ansluta igen.',
  connect_blocked_disconnect: 'Koppla från och stäng av VPN:et ›',
  connect_upsell: 'Gratis · 100 KB/s — <accent>Skaffa Premium för full hastighet ›</accent>',
  connect_duration_hours: '{h} h {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Välj plats',
  picker_done: 'Klar',
  picker_retest: '↻ Testa igen',
  picker_search_placeholder: 'Sök bland {n} länder…',
  picker_auto_title: 'Automatisk',
  picker_auto_sub: 'Välj den närmaste och minst belastade noden åt mig',
  picker_empty: 'Inga gateways går att nå — dra nedåt för att uppdatera.',
  picker_pin: 'Fäst',
  picker_unpin: 'Lossa',
  picker_city_count: {
    one: '{n} stad',
    other: '{n} städer',
  },
  picker_any_city: 'Valfri stad',
  picker_any_city_in: 'Valfri stad i {country}',
  picker_whole_country: 'Hela landet · bästa av {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load} % belastning',
  upgrade_title_plan: 'Din prenumeration',
  upgrade_title_upgrade: 'Uppgradera till Premium',
  upgrade_done: 'Klar',
  upgrade_current_tier: 'Nuvarande nivå',
  upgrade_free_copy:
    'Gratisversionen är begränsad till 100 KB/s. Premium ger full hastighet på alla gateways — inget konto behövs.',
  upgrade_status_active: 'Aktiv',
  upgrade_days_left: {
    one: 'dag kvar',
    other: 'dagar kvar',
  },
  upgrade_active_until: 'Aktiv till {date}',
  upgrade_full_speed_everywhere: 'Full hastighet på alla servrar.',
  upgrade_perk_full_speed: '✓ Full hastighet',
  upgrade_perk_every_server: '✓ Alla servrar',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Engångsbetalning — du kan när som helst lägga till tid nedan; den läggs på ditt slutdatum.',
  upgrade_paid_once: 'Engångsbetalning — gäller till datumet ovan.',
  upgrade_iap_checking: 'Kontrollerar din prenumeration…',
  upgrade_iap_renews: 'Förnyas automatiskt',
  upgrade_iap_cancelled_until: 'Avslutad — Premium gäller till {date}',
  upgrade_iap_cancelled_until_period_end:
    'Avslutad — Premium gäller till slutet av den betalda perioden',
  upgrade_iap_manage: 'Hantera',
  upgrade_iap_resubscribe: 'Prenumerera igen',
  upgrade_iap_done:
    'Klart — den här enheten har nu full hastighet på alla servrar. Hantera eller avsluta när som helst i ditt butikskonto.',
  upgrade_iap_section_renew: 'Förnya automatiskt',
  upgrade_iap_section_subscribe: 'Prenumerera',
  upgrade_iap_renew_note:
    'Ditt Premium betalades en gång. Prenumerera för att det ska fortsätta automatiskt — varje betalning läggs till efter ditt nuvarande slutdatum, så inget du redan har betalat går förlorat.',
  upgrade_iap_loading: 'Läser in prenumerationer…',
  upgrade_iap_activating:
    'Aktiveras i det decentraliserade nätverket… den här enheten får full hastighet på alla servrar inom en minut. Du kan lämna den här skärmen.',
  upgrade_iap_pending_store:
    'Väntar på att butiken godkänner din betalning. Premium aktiveras automatiskt när den är klar.',
  upgrade_iap_plan_monthly: 'Månadsvis',
  upgrade_iap_plan_annual: 'Årsvis',
  upgrade_iap_unit_month: '/ mån',
  upgrade_iap_unit_year: '/ år',
  upgrade_iap_save_badge: 'Spara {pct} %',
  upgrade_iap_btn_subscribe: 'Prenumerera',
  upgrade_iap_btn_opening: 'Öppnar butiken…',
  upgrade_iap_note:
    'Förnyas automatiskt tills du avslutar – avsluta när som helst i ditt butikskonto. Betalningen hanteras av butiken, så vi ser aldrig ditt kort. Ditt Premium hör till den här enhetens nyckel, inte till en viss enhet: spara din återställningsnyckel (Inställningar) för att återställa det på valfri telefon, surfplatta eller dator. Det fungerar bäst på en enhet i taget.',
  upgrade_iap_restore: 'Återställ köp',
  upgrade_iap_manage_subscription: 'Hantera prenumeration',
  upgrade_iap_privacy: 'Integritetspolicy',
  upgrade_iap_terms: 'Användarvillkor',
  upgrade_iap_transfer_copy:
    'Ditt butikskonto har en CumulusVPN-prenumeration som hör till en annan identitet — den här enheten innan appen installerades om, eller en annan telefon. Vill du flytta den till den här enheten?',
  upgrade_iap_transfer_note:
    'Resten av den aktuella perioden och alla förnyelser låser då upp den här enheten. Den andra identiteten behåller Premium tills dess aktuella period tar slut. En prenumeration kan flyttas en gång var 30:e dag.',
  upgrade_iap_transfer_btn: 'Flytta hit den',
  upgrade_iap_transfer_dismiss: 'Inte nu',
  upgrade_iap_offer_ios: 'Har du en erbjudandekod från App Store?',
  upgrade_iap_offer_android: 'Har du en kampanjkod för Google Play?',
  upgrade_iap_offer_redeem: 'Lös in den',
  upgrade_voucher_title: 'Lös in en kod',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Lös in',
  upgrade_voucher_btn_checking: 'Kontrollerar…',
  upgrade_voucher_activating: {
    one: '{n} dag Premium aktiveras i det decentraliserade nätverket — den låses upp på alla gateways inom en minut.',
    other:
      '{n} dagar Premium aktiveras i det decentraliserade nätverket — de låses upp på alla gateways inom en minut.',
  },
  upgrade_voucher_error_discount:
    'Det här är en rabattkod för kortbetalning — använd den i kassan på cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Den här koden har gått ut.',
  upgrade_voucher_error_exhausted: 'Den här koden är redan helt förbrukad.',
  upgrade_voucher_error_already_redeemed: 'Den här enheten har redan löst in koden.',
  upgrade_voucher_error_unavailable:
    'Inlösen är tillfälligt otillgänglig — försök igen om några minuter.',
  upgrade_voucher_error_invalid:
    'Den koden är inte giltig. Kontrollera stavningen och försök igen.',
  upgrade_web_title: 'Betala på webbplatsen',
  upgrade_web_copy:
    'FLUX eller kort, med den här enheten redan ifylld — Premium låses upp här automatiskt.',
  upgrade_web_btn_checkout: 'Öppna kassan',
  upgrade_crypto_free_copy:
    'Gratisversionen är begränsad till 100 KB/s. Premium ger full hastighet på alla gateways — inget konto, en engångsbetalning med FLUX för 30 dagar.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 dagar</unit>',
  upgrade_crypto_title_add: 'Lägg till mer tid',
  upgrade_crypto_title_pay: 'Betala med FLUX',
  upgrade_crypto_qr_label: 'QR-kod för betalning',
  upgrade_crypto_scan_caption: 'Skanna med Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Öppna i plånbok →',
  upgrade_crypto_error_no_wallet:
    'Ingen FLUX-plånbok hittades. Installera Zelcore eller SSP Wallet, eller skanna QR-koden / kopiera uppgifterna nedan.',
  upgrade_crypto_field_amount: 'Belopp',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Mottagaradress',
  upgrade_crypto_field_memo: 'Meddelande (krävs)',
  upgrade_crypto_how_title: 'Så fungerar det',
  upgrade_crypto_step_1:
    'Tryck på ”Öppna i plånbok” (eller skanna QR-koden) — din FLUX-plånbok öppnas med belopp, adress och meddelande ifyllda.',
  upgrade_crypto_step_2:
    'Skicka överföringen. Det är meddelandet som kopplar den till den här enheten — ta inte bort det.',
  upgrade_crypto_step_3_add:
    'Ytterligare 30 dagar läggs till efter ditt nuvarande slutdatum inom ~1 minut, på alla gateways samtidigt.',
  upgrade_crypto_step_3_unlock:
    'Den här enheten låses upp automatiskt inom ~1 minut, på alla gateways samtidigt.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Förbetala: </lead>skicka en multipel av beloppet för att lägga till lika många månader på en gång — t.ex. {total} FLUX = {n} månad. Extra månader staplas (upp till 24), så du kan fylla på när som helst.',
    other:
      '<lead>Förbetala: </lead>skicka en multipel av beloppet för att lägga till lika många månader på en gång — t.ex. {total} FLUX = {n} månader. Extra månader staplas (upp till 24), så du kan fylla på när som helst.',
  },
  upgrade_crypto_note:
    'Betalningen verifieras på Flux-blockkedjan och kopplas till den här enhetens nyckel — vi ser aldrig vem du är, och det finns inget konto att skapa. Tryck och håll på ett fält för att kopiera det.',
  transfer_notice_title: 'Spara din återställningsnyckel',
  transfer_notice_body:
    'Ditt Premium hör till den här enhetens identitet. Med återställningsnyckeln kan du få tillbaka det efter att du installerat om appen eller på en ny telefon. En lösenordshanterare är ett bra ställe att förvara den på.',
  transfer_notice_show_key: 'Visa återställningsnyckel',
  transfer_notice_dismiss: 'Inte nu',
  settings_title: 'Inställningar',
  settings_done: 'Klar',
  settings_section_plan: 'Prenumeration',
  settings_plan_manage_label: 'Hantera din Premium-prenumeration',
  settings_plan_upgrade_label: 'Uppgradera till Premium',
  settings_plan_limited_upgrade: 'Begränsad till 100 KB/s — tryck för att uppgradera',
  settings_plan_limited: 'Begränsad till 100 KB/s',
  settings_plan_active_until: {
    one: 'Aktiv till {date} · {n} dag kvar',
    other: 'Aktiv till {date} · {n} dagar kvar',
  },
  settings_plan_full_speed: 'Full hastighet på alla gateways',
  settings_section_connection: 'Anslutning',
  settings_autoconnect_title: 'Anslut automatiskt vid start',
  settings_autoconnect_sub: 'Anslut automatiskt när appen öppnas',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Blockera all trafik om VPN:et tappar anslutningen',
  settings_stealth_title: 'Stealth-läge',
  settings_stealth_sub: 'Döljer VPN-trafiken för att ta sig förbi blockeringar. Långsammare.',
  settings_diversity_title: 'Nodmångfald',
  settings_diversity_sub: 'Tvinga multi-hop-ingång och -utgång till olika nätverk',
  settings_diversity_sub_locked:
    'Tvinga multi-hop-ingång och -utgång till olika nätverk — koppla från för att ändra',
  settings_notif_title: 'Detaljer i aviseringen',
  settings_notif_sub: 'Visa den anslutna rutten i den pågående VPN-aviseringen',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Din identitet',
  settings_section_language: 'Språk',
  settings_language_phone: 'Telefonens språk',
  settings_language_ios_sub: 'Ändra det i Inställningar',
  settings_language_restart: 'Starta om CumulusVPN för att byta layoutens riktning.',
  settings_section_privacy: 'Integritet och support',
  settings_privacy_data_label: 'Vilka data CumulusVPN samlar in och hur de används',
  settings_privacy_data: 'Vilka data vi samlar in',
  settings_privacy_policy: 'Integritetspolicy',
  settings_terms: 'Användarvillkor',
  settings_support: 'Support',
  settings_section_about: 'Om',
  settings_version: 'Version',
  settings_device_code: 'Enhetskod',
  settings_device_code_copy_label: 'Kopiera enhetskod',
  settings_copy: 'Kopiera',
  settings_copied: 'Kopierat',
  settings_directory_key: 'Katalogens förtroendenyckel',
  settings_footer:
    'Decentraliserat WireGuard-VPN på Flux Cloud. Inga loggar; din nyckel stannar på den här enheten, i dess krypterade säkerhetskopia när den är på och i varje återställningsnyckel du sparar.',
  flux_powered_by_label: 'Powered by Flux — öppnar runonflux.com',
  dns_default: 'Standard',
  dns_blurb_cloudflare: 'Snabb, ingen filtrering',
  dns_blurb_google: 'Ingen filtrering',
  dns_blurb_quad9: 'Blockerar kända skadliga webbplatser',
  dns_blurb_dns4eu: 'EU-baserad, blockerar skadlig kod och nätfiske',
  dns_blurb_adguard: 'Blockerar annonser och spårare',
  dns_blurb_family: 'Blockerar skadlig kod och vuxeninnehåll',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, standard. {blurb}',
  dns_privacy_note:
    'Dina DNS-uppslag går genom VPN:et till den leverantör du väljer. Den ser VPN-serverns adress, aldrig din.',
  dns_reconnect_note: 'Om du ändrar detta ansluter VPN:et igen.',
  split_mode_off: 'Av',
  split_mode_exclude: 'Uteslut listan',
  split_mode_include: 'Endast dessa',
  split_premium_upsell:
    'Split tunneling är en Premium-funktion — uppgradera för att bara skicka den trafik du väljer genom VPN:et.',
  split_warn_exclude_device:
    'Utesluten trafik lämnar den här enheten oskyddad och visar din riktiga IP-adress.',
  split_warn_include:
    'Endast de listade destinationerna är skyddade — allt annat visar din riktiga IP-adress.',
  split_ios_kill_switch:
    'Kill switch skickar all trafik genom VPN:et, så de här reglerna tillämpas inte medan den är på. Stäng av kill switch för att använda split tunneling.',
  split_lan_label: 'Tillåt åtkomst till lokalt nätverk (skrivare, NAS, casting)',
  split_ios_no_apps:
    'Regler per app är inte tillgängliga på iPhone och iPad — Apple begränsar VPN-routning per app till enheter som hanteras av en organisation. IP-reglerna nedan fungerar som vanligt.',
  split_app_remove_label: 'Ta bort appregeln {label}',
  split_exclude_app: 'Undanta en app…',
  split_add_app: 'Lägg till en app…',
  split_cidr_placeholder: 't.ex. 192.168.0.0/16 eller 203.0.113.7',
  split_cidr_aria: 'IP-adress eller CIDR-intervall',
  split_add: 'Lägg till',
  split_rules_none: 'Inga IP-regler ännu — lägg till ett intervall ovan.',
  split_remove_aria: 'Ta bort regeln {value}',
  split_rules_apply_next: 'Reglerna gäller nästa gång du ansluter.',
  split_rules_apply_now: 'Reglerna gäller när du ansluter.',
  split_picker_title: 'Välj en app',
  split_picker_done: 'Klar',
  split_picker_search: 'Sök appar',
  split_picker_failed: 'Det gick inte att läsa in applistan.',
  split_picker_loading: 'Läser in appar…',
  split_picker_empty: 'Inga appar matchar din sökning.',
  identity_welcome_back:
    'Välkommen tillbaka — den här identiteten återställdes från säkerhetskopian.',
  identity_title: 'Säkerhetskopiera identitet',
  identity_backup_off:
    'Av. Om du raderar appen raderas den här identiteten, om du inte har sparat återställningsnyckeln.',
  identity_backup_cloud:
    'Säkerhetskopierad hos Google, end-to-end-krypterad med ditt skärmlås. Den kommer tillbaka om du installerar om appen eller konfigurerar en ny telefon.',
  identity_backup_keychain:
    'Sparad i den här iPhonens nyckelring, så den kommer tillbaka om du raderar och installerar om appen.',
  identity_backup_device_android:
    'Sparas på den här telefonen när appen installeras om, så länge säkerhetskopiering till Google är på. Ställ in ett skärmlås för att även säkerhetskopiera den hos Google, end-to-end-krypterad.',
  identity_backup_unavailable:
    'Inte tillgängligt på den här telefonen (Google Play-tjänster krävs). Spara din återställningsnyckel i stället.',
  identity_backup_paused: 'Pausad: säkerhetskopian innehåller en annan identitet (nedan).',
  identity_backup_unconfirmed:
    'Det gick inte att bekräfta säkerhetskopian just nu. Ett nytt försök görs vid nästa start.',
  identity_other_warn:
    'Säkerhetskopian innehåller en annan identitet ({other}). Om det är den du betalade för, byt till den.',
  identity_other_warn_with_current:
    'Säkerhetskopian innehåller en annan identitet ({other}) än den här enheten ({current}). Om det är den du betalade för, byt till den.',
  identity_switch_to_it: 'Byt till den',
  identity_keep_this: 'Behåll den här',
  identity_show_key: 'Visa återställningsnyckel',
  identity_hide_key: 'Dölj återställningsnyckel',
  identity_key_keep_private:
    'Den som har den här nyckeln får den här identiteten och dess Premium. Håll den privat — en lösenordshanterare är ett bra ställe. Återställ den på valfri telefon, surfplatta eller dator; den fungerar bäst på en enhet i taget, eller på enheter som är anslutna till olika länder.',
  identity_save_share: 'Spara eller dela…',
  identity_restore_open: 'Återställ från återställningsnyckel',
  identity_restore_close: 'Avbryt återställning',
  identity_key_label: 'Återställningsnyckel',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Återställ',
  identity_restoring: 'Återställer…',
  identity_cancel: 'Avbryt',
  identity_off_title: 'Stänga av säkerhetskopiering?',
  identity_off_body:
    'Det här raderar säkerhetskopian. Om du sedan raderar appen går den här identiteten — och eventuellt Premium på den — inte att få tillbaka, om du inte har sparat återställningsnyckeln.',
  identity_off_action: 'Stäng av',
  identity_restore_title: 'Återställa den här identiteten?',
  identity_restore_body: 'Enheten byter till identiteten {next} och VPN:et kopplas från.',
  identity_restore_body_with_current:
    'Enheten byter till identiteten {next} och VPN:et kopplas från. Premium som betalats för den nuvarande identiteten ({current}) stannar hos den — spara dess återställningsnyckel först om den har något.',
  identity_restored_ok: 'Återställd. Premium för den här identiteten syns inom en minut.',
  identity_switch_title: 'Byta identitet?',
  identity_switch_body:
    'Enheten byter till den säkerhetskopierade identiteten {other} och VPN:et kopplas från.',
  identity_switch_body_with_current:
    'Enheten byter till den säkerhetskopierade identiteten {other} och VPN:et kopplas från. Spara först återställningsnyckeln för den nuvarande ({current}) om den har Premium.',
  identity_switch_action: 'Byt',
  identity_switched_ok: 'Bytt. Premium för den här identiteten syns inom en minut.',
  identity_replace_title: 'Ersätta säkerhetskopian?',
  identity_replace_body:
    'Den säkerhetskopierade identiteten {other} säkerhetskopieras inte längre. Eventuellt Premium på den går förlorat om du inte har dess återställningsnyckel.',
  identity_replace_action: 'Ersätt',
  identity_replaced_ok: 'Den här identiteten är nu säkerhetskopian.',
  disclosure_title: 'Innan du ansluter',
  disclosure_done: 'Klar',
  disclosure_lede:
    'CumulusVPN är ett decentraliserat VPN. Här står exakt vad som samlas in och hur det används — i sin helhet, innan du använder tjänsten.',
  disclosure_collect_title: 'Vad vi samlar in',
  disclosure_collect_1: 'Inga aktivitets-, trafik-, DNS- eller anslutningsloggar. Aldrig.',
  disclosure_collect_2:
    'Inget konto, ingen e-postadress och inget telefonnummer krävs — din identitet är bara en nyckel.',
  disclosure_collect_3:
    'Appen innehåller inga SDK:er från tredje part för analys, annonsering eller spårning.',
  disclosure_device_title: 'Vad som stannar på den här enheten',
  disclosure_device_1:
    'Ditt WireGuard-nyckelpar skapas på den här enheten. Den privata nyckeln skickas aldrig till oss eller till någon gateway.',
  disclosure_device_backup_ios:
    'En kopia av nyckeln sparas i den här iPhonens nyckelring, så om du raderar och installerar om appen behåller du din identitet och din prenumeration. Du kan stänga av detta i Inställningar.',
  disclosure_device_backup_android:
    'En kopia av nyckeln säkerhetskopieras med Googles Block Store — end-to-end-krypterad med ditt skärmlås, så att varken Google eller vi kan läsa den — så om du installerar om appen eller byter till en ny telefon behåller du din identitet och din prenumeration. Du kan stänga av detta i Inställningar.',
  disclosure_device_3:
    'Dina inställningar, favoritländer och en cachad gatewaylista lagras bara lokalt.',
  disclosure_gateway_title: 'Vad en gateway nödvändigtvis ser',
  disclosure_gateway_1:
    'Din IP-adress och krypterade paket — det går inte att undvika, det är så trafiken når dig.',
  disclosure_gateway_2:
    'Uppgifterna används bara för att föra din session och sparas inte efter att sessionen har avslutats.',
  disclosure_gateway_3: 'Gateways drivs av oberoende Flux-nodoperatörer, inte av oss.',
  disclosure_plan_title: 'Din prenumeration',
  disclosure_plan_1:
    'Premium är valfritt. Om du prenumererar i appen hanteras betalningen helt av din appbutik — vi ser aldrig ditt kort eller din identitet, bara bekräftelsen som låser upp Premium.',
  disclosure_plan_2:
    'Din prenumeration kontrolleras enbart med din publika nyckel — inget konto, ingen e-post, inga personuppgifter lagras.',
  disclosure_privacy_link: 'Läs hela integritetspolicyn',
  disclosure_continue: 'Fortsätt',
  disclosure_continue_label: 'Fortsätt till CumulusVPN',
};

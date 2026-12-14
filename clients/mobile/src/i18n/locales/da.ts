/**
 * Dansk (Danish).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const da: Catalog = {
  common_loading: 'Indlæser…',
  boot_connecting: 'Opretter forbindelse til det decentrale Flux-netværk…',
  error_connect_failed: 'Kunne ikke oprette forbindelse.',
  error_boot_failed: 'Kunne ikke hente placeringer. Tjek din internetforbindelse.',
  error_disconnect_failed: 'Kunne ikke afbryde forbindelsen.',
  error_purchase_failed: 'Købet gik ikke igennem.',
  error_restore_failed: 'Kunne ikke gendanne dit køb.',
  error_identity_failed: 'Kunne ikke skifte identitet.',
  error_identity_replace_failed: 'Kunne ikke erstatte sikkerhedskopien.',
  error_split_invalid: 'Ikke en gyldig IP-adresse eller et gyldigt CIDR-område.',
  error_killswitch_blocked:
    'Kill switch er slået til: al internettrafik blokeres, indtil VPN’en har forbindelse igen. Afbryd forbindelsen for at slå den fra.',
  error_connect_timeout: 'Forbindelsen fik timeout. Prøv en anden placering.',
  error_vpn_permission: 'VPN-tilladelse er påkrævet for at oprette forbindelse.',
  error_no_gateways: 'Ingen gateways kan nås',
  error_chain_none_connected: 'Prøvede {chain} — ingen fik forbindelse. Prøv en anden placering.',
  error_route_balanced_mismatch:
    'Afbalanceret holder begge hop i ét land, men indgang og udgang er sat til forskellige lande. Vælg det samme land, eller sæt et af dem til Auto.',
  error_route_cross_same:
    'Tilstanden På tværs af jurisdiktioner kræver to forskellige lande, men indgang og udgang er i samme land. Skift et af dem, eller sæt det til Auto.',
  error_route_no_city_route_diverse:
    'Der er ingen rute mellem de byer. Vælg en anden by, vælg hele landet i stedet, eller slå Nodediversitet fra i Indstillinger.',
  error_route_no_city_route:
    'Der er ingen rute mellem de byer — de deler måske den eneste tilgængelige node. Vælg en anden by, eller vælg hele landet i stedet.',
  error_route_no_distinct_network:
    'Der er ingen rute via forskellige netværk. Slå Nodediversitet fra i Indstillinger, eller vælg andre indgangs- og udgangslande.',
  error_multihop_no_exit: 'Multi-hop kræver en separat udgangsgateway',
  error_identity_unreadable: 'Den sikkerhedskopierede identitet kunne ikke læses. Prøv igen.',
  error_key_checksum: 'Nøglen har en tastefejl. Tjek den tegn for tegn.',
  error_key_version: 'Nøglen stammer fra en nyere CumulusVPN. Opdatér appen, og prøv igen.',
  error_key_invalid: 'Det ligner ikke en CumulusVPN-gendannelsesnøgle.',
  error_identity_same: 'Det er allerede denne enheds identitet.',
  error_purchase_unverified: 'Købet kunne ikke bekræftes. Vi prøver igen automatisk.',
  error_activation_unreachable:
    'Kunne ikke nå aktiveringstjenesten. Dit køb er sikkert – vi prøver igen.',
  error_store_unavailable: 'Butikken er ikke tilgængelig lige nu. Prøv igen senere.',
  error_activation_snag:
    'Aktiveringen løb ind i et problem – vi prøver igen automatisk, og Premium dukker snart op.',
  error_no_subscription: 'Der blev ikke fundet noget abonnement på denne butikskonto.',
  error_transfer_failed: 'Abonnementet kunne ikke flyttes. Prøv igen senere.',
  error_transfer_recent: 'Dette abonnement blev flyttet for nylig. Det kan flyttes igen {date}.',
  common_node_count: {
    one: '{n} node',
    other: '{n} noder',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Fremragende',
  quality_good: 'God',
  quality_fair: 'Rimelig',
  quality_busy: 'Belastet',
  quality_untested: 'Ikke testet',
  orb_connected: 'Forbundet',
  orb_connecting: 'Forbinder…',
  orb_reconnecting: 'Genopretter forbindelse…',
  orb_disconnecting: 'Afbryder…',
  orb_retry: 'Tryk for at prøve igen',
  orb_tap_to_connect: 'Tryk for at oprette forbindelse',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATIS · 100 KB/s',
  connect_tier_view_plan: 'Se dit abonnement',
  connect_tier_upgrade: 'Opgradér til Premium',
  connect_route_entry: 'Indgang {city} · {ip}',
  connect_route_exit: 'Udgang {city} · {ip}',
  connect_protected: 'Beskyttet',
  connect_protected_for: 'Beskyttet · {elapsed}',
  connect_split_on: 'Split tunneling er slået til',
  connect_finding_servers: 'Finder de hurtigste servere…',
  connect_not_connected: 'Ikke forbundet',
  connect_stat_download: 'Download',
  connect_stat_upload: 'Upload',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Dataforbrug ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Opdaterer servere fra Flux-netværket…',
  connect_location_auto: 'Automatisk',
  connect_location_choose: 'Vælg placering',
  connect_location_tap_to_pick: 'Tryk for at vælge et land',
  connect_location_nearest: 'Nærmeste: {country}',
  connect_location_summary: '{head} · {ping} ms · {load} % belastning · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Afbryder…',
  connect_btn_connecting: 'Forbinder…',
  connect_btn_disconnect: 'Afbryd',
  connect_btn_reconnect: 'Forbind igen',
  connect_btn_connect: 'Forbind',
  connect_mode_fast: 'Hurtig',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Afbalanceret — samme land',
  connect_mh_balanced_sub: 'Indgang ≠ udgang, én jurisdiktion · ~1,3–1,6× ping',
  connect_mh_max_title: 'Maks. privatliv — på tværs af jurisdiktioner',
  connect_mh_max_sub: 'To lande, to operatører · højest ping',
  connect_hop_entry: 'Indgang · ser din IP',
  connect_hop_exit: 'Udgang · ser din destination',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Langsommere — regn med omkring dobbelt ping og lavere tophastighed. Til gengæld ser ingen enkelt server både, hvem du er, og hvor du går hen.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Blokerer al trafik, hvis VPN’en mister forbindelsen',
  connect_ks_sub_on: 'Til — blokerer al trafik, hvis VPN’en mister forbindelsen',
  connect_ks_sub_on_android:
    'Til — blokerer al trafik, hvis VPN’en mister forbindelsen. Slå også »Bloker forbindelser uden VPN« til for at være beskyttet, når appen er lukket',
  connect_ks_open_settings: 'Åbn VPN-indstillinger ›',
  connect_blocked_title: 'Internettet er blokeret af kill switch',
  connect_blocked_sub:
    'VPN-forbindelsen blev afbrudt. Intet sendes uden om VPN’en, mens CumulusVPN prøver at genoprette forbindelsen.',
  connect_blocked_disconnect: 'Afbryd, og slå VPN’en fra ›',
  connect_upsell: 'Gratis · 100 KB/s — <accent>Få Premium for fuld hastighed ›</accent>',
  connect_duration_hours: '{h} t {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Vælg placering',
  picker_done: 'Færdig',
  picker_retest: '↻ Test igen',
  picker_search_placeholder: 'Søg blandt {n} lande…',
  picker_auto_title: 'Automatisk',
  picker_auto_sub: 'Vælg den nærmeste og mindst belastede node for mig',
  picker_empty: 'Ingen gateways kan nås — træk ned for at opdatere.',
  picker_pin: 'Fastgør',
  picker_unpin: 'Frigør',
  picker_city_count: {
    one: '{n} by',
    other: '{n} byer',
  },
  picker_any_city: 'Hvilken som helst by',
  picker_any_city_in: 'Hvilken som helst by i {country}',
  picker_whole_country: 'Hele landet · bedste af {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load} % belastning',
  upgrade_title_plan: 'Dit abonnement',
  upgrade_title_upgrade: 'Opgradér til Premium',
  upgrade_done: 'Færdig',
  upgrade_current_tier: 'Nuværende niveau',
  upgrade_free_copy:
    'Gratisversionen er begrænset til 100 KB/s. Premium giver fuld hastighed på alle gateways — ingen konto nødvendig.',
  upgrade_status_active: 'Aktiv',
  upgrade_days_left: {
    one: 'dag tilbage',
    other: 'dage tilbage',
  },
  upgrade_active_until: 'Aktiv til {date}',
  upgrade_full_speed_everywhere: 'Fuld hastighed på alle servere.',
  upgrade_perk_full_speed: '✓ Fuld hastighed',
  upgrade_perk_every_server: '✓ Alle servere',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Betalt én gang — du kan når som helst tilføje tid nedenfor; den lægges oven i din slutdato.',
  upgrade_paid_once: 'Betalt én gang — det er aktivt indtil datoen ovenfor.',
  upgrade_iap_checking: 'Tjekker dit abonnement…',
  upgrade_iap_renews: 'Fornyes automatisk',
  upgrade_iap_cancelled_until: 'Opsagt — Premium gælder til {date}',
  upgrade_iap_cancelled_until_period_end:
    'Opsagt — Premium gælder til slutningen af den betalte periode',
  upgrade_iap_manage: 'Administrér',
  upgrade_iap_resubscribe: 'Abonnér igen',
  upgrade_iap_done:
    'Abonnement oprettet — denne enhed har nu fuld hastighed på alle servere. Administrér eller opsig når som helst på din butikskonto.',
  upgrade_iap_section_renew: 'Forny automatisk',
  upgrade_iap_section_subscribe: 'Abonnér',
  upgrade_iap_renew_note:
    'Dit Premium blev betalt én gang. Abonnér for at holde det kørende automatisk — hver betaling lægger sin tid oven i din nuværende slutdato, så intet af det, du allerede har betalt, går tabt.',
  upgrade_iap_loading: 'Indlæser abonnementer…',
  upgrade_iap_activating:
    'Aktiveres på det decentrale netværk… denne enhed får fuld hastighed på alle servere inden for et minut. Du kan godt forlade denne skærm.',
  upgrade_iap_pending_store:
    'Venter på, at butikken godkender din betaling. Premium aktiveres automatisk, når den er gennemført.',
  upgrade_iap_plan_monthly: 'Månedligt',
  upgrade_iap_plan_annual: 'Årligt',
  upgrade_iap_unit_month: '/ md.',
  upgrade_iap_unit_year: '/ år',
  upgrade_iap_save_badge: 'Spar {pct} %',
  upgrade_iap_btn_subscribe: 'Abonnér',
  upgrade_iap_btn_opening: 'Åbner butikken…',
  upgrade_iap_note:
    'Fornyes automatisk, indtil du opsiger – opsig når som helst på din butikskonto. Betalingen håndteres af butikken, så vi ser aldrig dit kort. Dit Premium hører til denne enheds nøgle, ikke til én bestemt enhed: Gem din gendannelsesnøgle (Indstillinger) for at gendanne det på enhver telefon, tablet eller computer. Det fungerer bedst på én enhed ad gangen.',
  upgrade_iap_restore: 'Gendan køb',
  upgrade_iap_manage_subscription: 'Administrér abonnement',
  upgrade_iap_privacy: 'Privatlivspolitik',
  upgrade_iap_terms: 'Vilkår for brug',
  upgrade_iap_transfer_copy:
    'Din butikskonto har et CumulusVPN-abonnement, der hører til en anden identitet — denne enhed, før appen blev geninstalleret, eller en anden telefon. Vil du flytte det til denne enhed?',
  upgrade_iap_transfer_note:
    'Resten af den nuværende periode og alle fornyelser låser derefter denne enhed op. Den anden identitet beholder Premium, indtil dens nuværende periode udløber. Et abonnement kan flyttes én gang hver 30. dag.',
  upgrade_iap_transfer_btn: 'Flyt det hertil',
  upgrade_iap_transfer_dismiss: 'Ikke nu',
  upgrade_iap_offer_ios: 'Har du en tilbudskode til App Store?',
  upgrade_iap_offer_android: 'Har du en kampagnekode til Google Play?',
  upgrade_iap_offer_redeem: 'Indløs den',
  upgrade_voucher_title: 'Indløs en kode',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Indløs',
  upgrade_voucher_btn_checking: 'Kontrollerer…',
  upgrade_voucher_activating: {
    one: '{n} dags Premium aktiveres på det decentrale netværk — det låses op på alle gateways inden for et minut.',
    other:
      '{n} dages Premium aktiveres på det decentrale netværk — det låses op på alle gateways inden for et minut.',
  },
  upgrade_voucher_error_discount:
    'Dette er en rabatkode til kortbetaling — brug den ved betalingen på cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Denne kode er udløbet.',
  upgrade_voucher_error_exhausted: 'Denne kode er allerede brugt fuldt ud.',
  upgrade_voucher_error_already_redeemed: 'Denne enhed har allerede indløst denne kode.',
  upgrade_voucher_error_unavailable:
    'Indløsning er midlertidigt utilgængelig — prøv igen om et par minutter.',
  upgrade_voucher_error_invalid: 'Den kode er ikke gyldig. Tjek for tastefejl, og prøv igen.',
  upgrade_web_title: 'Betal på hjemmesiden',
  upgrade_web_copy:
    'FLUX eller kort, med denne enhed allerede udfyldt — Premium låses op her automatisk.',
  upgrade_web_btn_checkout: 'Gå til betaling',
  upgrade_crypto_free_copy:
    'Gratisversionen er begrænset til 100 KB/s. Premium giver fuld hastighed på alle gateways — ingen konto, betalt én gang med FLUX for 30 dage.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 dage</unit>',
  upgrade_crypto_title_add: 'Tilføj mere tid',
  upgrade_crypto_title_pay: 'Betal med FLUX',
  upgrade_crypto_qr_label: 'QR-kode til betaling',
  upgrade_crypto_scan_caption: 'Scan med Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Åbn i tegnebog →',
  upgrade_crypto_error_no_wallet:
    'Der blev ikke fundet nogen FLUX-tegnebog. Installér Zelcore eller SSP Wallet, eller scan QR-koden / kopiér oplysningerne nedenfor.',
  upgrade_crypto_field_amount: 'Beløb',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Modtageradresse',
  upgrade_crypto_field_memo: 'Besked (påkrævet)',
  upgrade_crypto_how_title: 'Sådan fungerer det',
  upgrade_crypto_step_1:
    'Tryk på »Åbn i tegnebog« (eller scan QR-koden) — din FLUX-tegnebog åbner med beløb, adresse og besked udfyldt.',
  upgrade_crypto_step_2:
    'Send overførslen. Det er beskeden, der knytter den til denne enhed — fjern den ikke.',
  upgrade_crypto_step_3_add:
    'Yderligere 30 dage lægges oven i din nuværende udløbsdato inden for ~1 minut, på alle gateways på én gang.',
  upgrade_crypto_step_3_unlock:
    'Denne enhed låses op automatisk inden for ~1 minut, på alle gateways på én gang.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Forudbetal: </lead>send et multiplum af beløbet for at lægge lige så mange måneder til på én gang — f.eks. {total} FLUX = {n} måned. Ekstra måneder lægges oveni (op til 24), så du kan fylde op når som helst.',
    other:
      '<lead>Forudbetal: </lead>send et multiplum af beløbet for at lægge lige så mange måneder til på én gang — f.eks. {total} FLUX = {n} måneder. Ekstra måneder lægges oveni (op til 24), så du kan fylde op når som helst.',
  },
  upgrade_crypto_note:
    'Betalingen verificeres på Flux-blockchainen og knyttes til denne enheds nøgle — vi ser aldrig, hvem du er, og der er ingen konto at oprette. Tryk og hold på et felt for at kopiere det.',
  transfer_notice_title: 'Gem din gendannelsesnøgle',
  transfer_notice_body:
    'Dit Premium hører til denne enheds identitet. Med gendannelsesnøglen kan du få det tilbage, når du har geninstalleret appen, eller på en ny telefon. En adgangskodeadministrator er et godt sted at gemme den.',
  transfer_notice_show_key: 'Vis gendannelsesnøgle',
  transfer_notice_dismiss: 'Ikke nu',
  settings_title: 'Indstillinger',
  settings_done: 'Færdig',
  settings_section_plan: 'Abonnement',
  settings_plan_manage_label: 'Administrér dit Premium-abonnement',
  settings_plan_upgrade_label: 'Opgradér til Premium',
  settings_plan_limited_upgrade: 'Begrænset til 100 KB/s — tryk for at opgradere',
  settings_plan_limited: 'Begrænset til 100 KB/s',
  settings_plan_active_until: {
    one: 'Aktiv til {date} · {n} dag tilbage',
    other: 'Aktiv til {date} · {n} dage tilbage',
  },
  settings_plan_full_speed: 'Fuld hastighed på alle gateways',
  settings_section_connection: 'Forbindelse',
  settings_autoconnect_title: 'Forbind automatisk ved start',
  settings_autoconnect_sub: 'Opret forbindelse automatisk, når appen åbner',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Bloker al trafik, hvis VPN’en mister forbindelsen',
  settings_stealth_title: 'Stealth-tilstand',
  settings_stealth_sub: 'Skjuler VPN-trafikken for at komme forbi blokeringer. Langsommere.',
  settings_diversity_title: 'Nodediversitet',
  settings_diversity_sub: 'Tving multi-hop-indgang og -udgang over på forskellige netværk',
  settings_diversity_sub_locked:
    'Tving multi-hop-indgang og -udgang over på forskellige netværk — afbryd for at ændre',
  settings_notif_title: 'Detaljer i notifikationen',
  settings_notif_sub: 'Vis den forbundne rute i den løbende VPN-notifikation',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Din identitet',
  settings_section_language: 'Sprog',
  settings_language_phone: 'Telefonens sprog',
  settings_language_ios_sub: 'Skift det i Indstillinger',
  settings_language_restart: 'Genstart CumulusVPN for at skifte layoutets retning.',
  settings_section_privacy: 'Privatliv og support',
  settings_privacy_data_label: 'Hvilke data CumulusVPN indsamler, og hvordan de bruges',
  settings_privacy_data: 'Hvilke data vi indsamler',
  settings_privacy_policy: 'Privatlivspolitik',
  settings_terms: 'Servicevilkår',
  settings_support: 'Support',
  settings_section_about: 'Om',
  settings_version: 'Version',
  settings_device_code: 'Enhedskode',
  settings_device_code_copy_label: 'Kopiér enhedskode',
  settings_copy: 'Kopiér',
  settings_copied: 'Kopieret',
  settings_directory_key: 'Katalogets tillidsnøgle',
  settings_footer:
    'Decentral WireGuard-VPN på Flux Cloud. Ingen logning; din nøgle bliver på denne enhed, i dens krypterede sikkerhedskopi, mens den er slået til, og i enhver gendannelsesnøgle, du gemmer.',
  flux_powered_by_label: 'Powered by Flux — åbner runonflux.com',
  dns_default: 'Standard',
  dns_blurb_cloudflare: 'Hurtig, ingen filtrering',
  dns_blurb_google: 'Ingen filtrering',
  dns_blurb_quad9: 'Blokerer kendte skadelige websteder',
  dns_blurb_dns4eu: 'EU-baseret, blokerer malware og phishing',
  dns_blurb_adguard: 'Blokerer reklamer og trackere',
  dns_blurb_family: 'Blokerer malware og voksenindhold',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, standard. {blurb}',
  dns_privacy_note:
    'Dine DNS-opslag går gennem VPN’en til den udbyder, du vælger. Den ser VPN-serverens adresse, aldrig din.',
  dns_reconnect_note: 'Hvis du ændrer det, genopretter VPN’en forbindelsen.',
  split_mode_off: 'Fra',
  split_mode_exclude: 'Udeluk listen',
  split_mode_include: 'Kun disse',
  split_premium_upsell:
    'Split tunneling er en Premium-funktion — opgradér for kun at sende den trafik, du vælger, gennem VPN’en.',
  split_warn_exclude_device:
    'Udeladt trafik forlader denne enhed ubeskyttet og viser din rigtige IP-adresse.',
  split_warn_include:
    'Kun de anførte destinationer er beskyttet — alt andet viser din rigtige IP-adresse.',
  split_ios_kill_switch:
    'Kill switch sender al trafik gennem VPN’en, så disse regler anvendes ikke, mens den er slået til. Slå kill switch fra for at bruge split tunneling.',
  split_lan_label: 'Tillad adgang til lokalnetværk (printere, NAS, casting)',
  split_ios_no_apps:
    'Regler pr. app er ikke tilgængelige på iPhone og iPad — Apple begrænser VPN-routing pr. app til enheder, der administreres af en organisation. IP-reglerne nedenfor fungerer som normalt.',
  split_app_remove_label: 'Fjern appreglen {label}',
  split_exclude_app: 'Udelad en app…',
  split_add_app: 'Tilføj en app…',
  split_cidr_placeholder: 'f.eks. 192.168.0.0/16 eller 203.0.113.7',
  split_cidr_aria: 'IP-adresse eller CIDR-område',
  split_add: 'Tilføj',
  split_rules_none: 'Ingen IP-regler endnu — tilføj et område ovenfor.',
  split_remove_aria: 'Fjern reglen {value}',
  split_rules_apply_next: 'Reglerne gælder, næste gang du opretter forbindelse.',
  split_rules_apply_now: 'Reglerne gælder, når du opretter forbindelse.',
  split_picker_title: 'Vælg en app',
  split_picker_done: 'Færdig',
  split_picker_search: 'Søg i apps',
  split_picker_failed: 'Kunne ikke indlæse listen over apps.',
  split_picker_loading: 'Indlæser apps…',
  split_picker_empty: 'Ingen apps matcher din søgning.',
  identity_welcome_back: 'Velkommen tilbage — denne identitet blev gendannet fra sikkerhedskopien.',
  identity_title: 'Sikkerhedskopiér identitet',
  identity_backup_off:
    'Fra. Hvis du sletter appen, slettes denne identitet, medmindre du har gemt gendannelsesnøglen.',
  identity_backup_cloud:
    'Sikkerhedskopieret hos Google, end-to-end-krypteret med din skærmlås. Den kommer tilbage, hvis du geninstallerer appen eller konfigurerer en ny telefon.',
  identity_backup_keychain:
    'Gemt i denne iPhones nøglering, så den kommer tilbage, hvis du sletter og geninstallerer appen.',
  identity_backup_device_android:
    'Bevares på denne telefon ved geninstallation, så længe Google-sikkerhedskopiering er slået til. Indstil en skærmlås for også at sikkerhedskopiere den hos Google, end-to-end-krypteret.',
  identity_backup_unavailable:
    'Ikke tilgængelig på denne telefon (kræver Google Play-tjenester). Gem din gendannelsesnøgle i stedet.',
  identity_backup_paused:
    'Sat på pause: sikkerhedskopien indeholder en anden identitet (nedenfor).',
  identity_backup_unconfirmed:
    'Kunne ikke bekræfte sikkerhedskopien lige nu. Den prøver igen ved næste start.',
  identity_other_warn:
    'Sikkerhedskopien indeholder en anden identitet ({other}). Hvis det er den, du betalte for, så skift til den.',
  identity_other_warn_with_current:
    'Sikkerhedskopien indeholder en anden identitet ({other}) end denne enhed ({current}). Hvis det er den, du betalte for, så skift til den.',
  identity_switch_to_it: 'Skift til den',
  identity_keep_this: 'Behold denne',
  identity_show_key: 'Vis gendannelsesnøgle',
  identity_hide_key: 'Skjul gendannelsesnøgle',
  identity_key_keep_private:
    'Alle med denne nøgle får denne identitet og dens Premium. Hold den privat — en adgangskodeadministrator er et godt sted. Gendan den på enhver telefon, tablet eller computer; den fungerer bedst på én enhed ad gangen eller på enheder, der er forbundet til forskellige lande.',
  identity_save_share: 'Gem eller del…',
  identity_restore_open: 'Gendan fra gendannelsesnøgle',
  identity_restore_close: 'Annullér gendannelse',
  identity_key_label: 'Gendannelsesnøgle',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Gendan',
  identity_restoring: 'Gendanner…',
  identity_cancel: 'Annuller',
  identity_off_title: 'Slå sikkerhedskopiering fra?',
  identity_off_body:
    'Det sletter sikkerhedskopien. Hvis du derefter sletter appen, kan denne identitet — og eventuelt Premium på den — ikke hentes tilbage, medmindre du har gemt gendannelsesnøglen.',
  identity_off_action: 'Slå fra',
  identity_restore_title: 'Gendan denne identitet?',
  identity_restore_body: 'Enheden skifter til identiteten {next}, og VPN’en afbrydes.',
  identity_restore_body_with_current:
    'Enheden skifter til identiteten {next}, og VPN’en afbrydes. Premium betalt for den nuværende identitet ({current}) bliver hos den — gem først dens gendannelsesnøgle, hvis den har noget.',
  identity_restored_ok: 'Gendannet. Premium for denne identitet vises inden for et minut.',
  identity_switch_title: 'Skift identitet?',
  identity_switch_body:
    'Enheden skifter til den sikkerhedskopierede identitet {other}, og VPN’en afbrydes.',
  identity_switch_body_with_current:
    'Enheden skifter til den sikkerhedskopierede identitet {other}, og VPN’en afbrydes. Gem først gendannelsesnøglen til den nuværende ({current}), hvis den har Premium.',
  identity_switch_action: 'Skift',
  identity_switched_ok: 'Skiftet. Premium for denne identitet vises inden for et minut.',
  identity_replace_title: 'Erstat sikkerhedskopien?',
  identity_replace_body:
    'Den sikkerhedskopierede identitet {other} bliver ikke længere sikkerhedskopieret. Eventuelt Premium på den går tabt, medmindre du har dens gendannelsesnøgle.',
  identity_replace_action: 'Erstat',
  identity_replaced_ok: 'Denne identitet er nu sikkerhedskopien.',
  disclosure_title: 'Før du opretter forbindelse',
  disclosure_done: 'Færdig',
  disclosure_lede:
    'CumulusVPN er en decentral VPN. Her står præcis, hvad der indsamles, og hvordan det bruges — fuldt ud, før du bruger tjenesten.',
  disclosure_collect_title: 'Hvad vi indsamler',
  disclosure_collect_1: 'Ingen aktivitets-, trafik-, DNS- eller forbindelseslogs. Aldrig.',
  disclosure_collect_2:
    'Der kræves ingen konto, e-mailadresse eller telefonnummer — din identitet er bare en nøgle.',
  disclosure_collect_3:
    'Appen indeholder ingen SDK’er fra tredjeparter til analyse, annoncering eller sporing.',
  disclosure_device_title: 'Hvad der bliver på denne enhed',
  disclosure_device_1:
    'Dit WireGuard-nøglepar oprettes på denne enhed. Den private nøgle sendes aldrig til os eller til nogen gateway.',
  disclosure_device_backup_ios:
    'En kopi af nøglen gemmes i denne iPhones nøglering, så du beholder din identitet og dit abonnement, hvis du sletter og geninstallerer appen. Du kan slå det fra i Indstillinger.',
  disclosure_device_backup_android:
    'En kopi af nøglen sikkerhedskopieres med Googles Block Store — end-to-end-krypteret med din skærmlås, så hverken Google eller vi kan læse den — så du beholder din identitet og dit abonnement, hvis du geninstallerer appen eller skifter til en ny telefon. Du kan slå det fra i Indstillinger.',
  disclosure_device_3:
    'Dine præferencer, favoritlande og en cachelagret liste over gateways gemmes kun lokalt.',
  disclosure_gateway_title: 'Hvad en gateway nødvendigvis ser',
  disclosure_gateway_1:
    'Din IP-adresse og krypterede pakker — det kan ikke undgås, det er sådan trafikken når frem til dig.',
  disclosure_gateway_2:
    'Oplysningerne bruges kun til at føre din session og gemmes ikke, efter at sessionen er afsluttet.',
  disclosure_gateway_3: 'Gateways drives af uafhængige Flux-nodeoperatører, ikke af os.',
  disclosure_plan_title: 'Dit abonnement',
  disclosure_plan_1:
    'Premium er valgfrit. Hvis du abonnerer i appen, håndteres betalingen helt af din appbutik — vi ser aldrig dit kort eller din identitet, kun bekræftelsen, der låser Premium op.',
  disclosure_plan_2:
    'Dit abonnement tjekkes udelukkende med din offentlige nøgle — ingen konto, ingen e-mail, ingen personlige oplysninger gemt.',
  disclosure_privacy_link: 'Læs hele privatlivspolitikken',
  disclosure_continue: 'Fortsæt',
  disclosure_continue_label: 'Fortsæt til CumulusVPN',
};

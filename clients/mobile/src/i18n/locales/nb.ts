/**
 * Norsk (Norwegian Bokmål).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const nb: Catalog = {
  common_loading: 'Laster inn…',
  boot_connecting: 'Kobler til det desentraliserte Flux-nettverket…',
  error_connect_failed: 'Kunne ikke koble til.',
  error_boot_failed: 'Kunne ikke laste inn steder. Sjekk internettforbindelsen din.',
  error_disconnect_failed: 'Kunne ikke koble fra.',
  error_purchase_failed: 'Kjøpet gikk ikke gjennom.',
  error_restore_failed: 'Kunne ikke gjenopprette kjøpet ditt.',
  error_identity_failed: 'Kunne ikke bytte identitet.',
  error_identity_replace_failed: 'Kunne ikke erstatte sikkerhetskopien.',
  error_split_invalid: 'Ikke en gyldig IP-adresse eller et gyldig CIDR-område.',
  error_killswitch_blocked:
    'Kill switch er på: all internettrafikk blokkeres til VPN-en kobler til igjen. Koble fra for å slå den av.',
  error_connect_timeout: 'Tilkoblingen ble tidsavbrutt. Prøv et annet sted.',
  error_vpn_permission: 'Du må gi VPN-tillatelse for å koble til.',
  error_no_gateways: 'Ingen gatewayer kan nås',
  error_chain_none_connected: 'Prøvde {chain} — ingen koblet til. Prøv et annet sted.',
  error_route_balanced_mismatch:
    'Balansert holder begge hoppene i ett land, men inngang og utgang er satt til ulike land. Velg samme land, eller sett ett av dem til Auto.',
  error_route_cross_same:
    'Modusen På tvers av jurisdiksjoner krever to ulike land, men inngang og utgang er i samme land. Endre ett av dem, eller sett det til Auto.',
  error_route_no_city_route_diverse:
    'Det finnes ingen rute mellom de byene. Velg en annen by, velg hele landet i stedet, eller slå av Nodemangfold i Innstillinger.',
  error_route_no_city_route:
    'Det finnes ingen rute mellom de byene — de deler kanskje den eneste tilgjengelige noden. Velg en annen by, eller velg hele landet i stedet.',
  error_route_no_distinct_network:
    'Det finnes ingen rute via ulike nettverk. Slå av Nodemangfold i Innstillinger, eller velg andre inngangs- og utgangsland.',
  error_multihop_no_exit: 'Multi-hop krever en separat utgangsgateway',
  error_identity_unreadable: 'Den sikkerhetskopierte identiteten kunne ikke leses. Prøv igjen.',
  error_key_checksum: 'Nøkkelen har en skrivefeil. Sjekk den tegn for tegn.',
  error_key_version: 'Nøkkelen er fra en nyere CumulusVPN. Oppdater appen og prøv igjen.',
  error_key_invalid: 'Det ser ikke ut som en gjenopprettingsnøkkel for CumulusVPN.',
  error_identity_same: 'Det er allerede identiteten til denne enheten.',
  error_purchase_unverified: 'Kjøpet kunne ikke bekreftes. Vi prøver igjen automatisk.',
  error_activation_unreachable:
    'Fikk ikke kontakt med aktiveringstjenesten. Kjøpet ditt er trygt – vi prøver igjen.',
  error_store_unavailable: 'Butikken er ikke tilgjengelig akkurat nå. Prøv igjen senere.',
  error_activation_snag:
    'Aktiveringen møtte et problem – vi prøver igjen automatisk, og Premium dukker opp om kort tid.',
  error_no_subscription: 'Fant ikke noe abonnement på denne butikkontoen.',
  error_transfer_failed: 'Abonnementet kunne ikke flyttes. Prøv igjen senere.',
  error_transfer_recent: 'Dette abonnementet ble flyttet nylig. Det kan flyttes igjen {date}.',
  common_node_count: {
    one: '{n} node',
    other: '{n} noder',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Utmerket',
  quality_good: 'God',
  quality_fair: 'Grei',
  quality_busy: 'Belastet',
  quality_untested: 'Ikke testet',
  orb_connected: 'Tilkoblet',
  orb_connecting: 'Kobler til…',
  orb_reconnecting: 'Kobler til igjen…',
  orb_disconnecting: 'Kobler fra…',
  orb_retry: 'Trykk for å prøve igjen',
  orb_tap_to_connect: 'Trykk for å koble til',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATIS · 100 KB/s',
  connect_tier_view_plan: 'Se abonnementet ditt',
  connect_tier_upgrade: 'Oppgrader til Premium',
  connect_route_entry: 'Inngang {city} · {ip}',
  connect_route_exit: 'Utgang {city} · {ip}',
  connect_protected: 'Beskyttet',
  connect_protected_for: 'Beskyttet · {elapsed}',
  connect_split_on: 'Split tunneling er på',
  connect_finding_servers: 'Finner de raskeste serverne…',
  connect_not_connected: 'Ikke tilkoblet',
  connect_stat_download: 'Nedlasting',
  connect_stat_upload: 'Opplasting',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Databruk ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Oppdaterer servere fra Flux-nettverket…',
  connect_location_auto: 'Automatisk',
  connect_location_choose: 'Velg sted',
  connect_location_tap_to_pick: 'Trykk for å velge et land',
  connect_location_nearest: 'Nærmest: {country}',
  connect_location_summary: '{head} · {ping} ms · {load} % belastning · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Kobler fra…',
  connect_btn_connecting: 'Kobler til…',
  connect_btn_disconnect: 'Koble fra',
  connect_btn_reconnect: 'Koble til igjen',
  connect_btn_connect: 'Koble til',
  connect_mode_fast: 'Rask',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Balansert — samme land',
  connect_mh_balanced_sub: 'Inngang ≠ utgang, én jurisdiksjon · ~1,3–1,6× ping',
  connect_mh_max_title: 'Maks personvern — på tvers av jurisdiksjoner',
  connect_mh_max_sub: 'To land, to operatører · høyest ping',
  connect_hop_entry: 'Inngang · ser IP-en din',
  connect_hop_exit: 'Utgang · ser målet ditt',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Tregere — regn med omtrent dobbel ping og lavere topphastighet. Til gjengjeld ser ingen enkelt server både hvem du er og hvor du skal.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Blokkerer all trafikk hvis VPN-en skulle falle ut',
  connect_ks_sub_on: 'På — blokkerer all trafikk hvis VPN-en faller ut',
  connect_ks_sub_on_android:
    'På — blokkerer all trafikk hvis VPN-en faller ut. Slå også på «Blokker tilkoblinger uten VPN» for å være beskyttet når appen er lukket',
  connect_ks_open_settings: 'Åpne VPN-innstillinger ›',
  connect_blocked_title: 'Internett er blokkert av kill switch',
  connect_blocked_sub:
    'VPN-tilkoblingen ble brutt. Ingenting sendes utenom VPN-en mens CumulusVPN prøver å koble til igjen.',
  connect_blocked_disconnect: 'Koble fra og slå av VPN-en ›',
  connect_upsell: 'Gratis · 100 KB/s — <accent>Få Premium for full hastighet ›</accent>',
  connect_duration_hours: '{h} t {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Velg sted',
  picker_done: 'Ferdig',
  picker_retest: '↻ Test på nytt',
  picker_search_placeholder: 'Søk blant {n} land…',
  picker_auto_title: 'Automatisk',
  picker_auto_sub: 'Velg den nærmeste og minst belastede noden for meg',
  picker_empty: 'Ingen gatewayer kan nås — dra ned for å oppdatere.',
  picker_pin: 'Fest',
  picker_unpin: 'Løsne',
  picker_city_count: {
    one: '{n} by',
    other: '{n} byer',
  },
  picker_any_city: 'Hvilken som helst by',
  picker_any_city_in: 'Hvilken som helst by i {country}',
  picker_whole_country: 'Hele landet · beste av {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load} % belastning',
  upgrade_title_plan: 'Abonnementet ditt',
  upgrade_title_upgrade: 'Oppgrader til Premium',
  upgrade_done: 'Ferdig',
  upgrade_current_tier: 'Nåværende nivå',
  upgrade_free_copy:
    'Gratisversjonen er begrenset til 100 KB/s. Premium gir full hastighet på alle gatewayer — ingen konto nødvendig.',
  upgrade_status_active: 'Aktiv',
  upgrade_days_left: {
    one: 'dag igjen',
    other: 'dager igjen',
  },
  upgrade_active_until: 'Aktiv til {date}',
  upgrade_full_speed_everywhere: 'Full hastighet på alle servere.',
  upgrade_perk_full_speed: '✓ Full hastighet',
  upgrade_perk_every_server: '✓ Alle servere',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Betalt én gang — du kan når som helst legge til tid nedenfor; den legges oppå sluttdatoen din.',
  upgrade_paid_once: 'Betalt én gang — det er aktivt til datoen ovenfor.',
  upgrade_iap_checking: 'Sjekker abonnementet ditt…',
  upgrade_iap_renews: 'Fornyes automatisk',
  upgrade_iap_cancelled_until: 'Avsluttet — Premium varer til {date}',
  upgrade_iap_cancelled_until_period_end:
    'Avsluttet — Premium varer til slutten av den betalte perioden',
  upgrade_iap_manage: 'Administrer',
  upgrade_iap_resubscribe: 'Abonner igjen',
  upgrade_iap_done:
    'Abonnert — denne enheten har nå full hastighet på alle servere. Administrer eller avslutt når som helst i butikkontoen din.',
  upgrade_iap_section_renew: 'Forny automatisk',
  upgrade_iap_section_subscribe: 'Abonner',
  upgrade_iap_renew_note:
    'Premium ble betalt én gang. Abonner for å holde det i gang automatisk — hver betaling legger tiden sin oppå den nåværende sluttdatoen, så ingenting du allerede har betalt, går tapt.',
  upgrade_iap_loading: 'Laster inn abonnementer…',
  upgrade_iap_activating:
    'Aktiveres på det desentraliserte nettverket… denne enheten får full hastighet på alle servere innen ett minutt. Du kan forlate denne skjermen.',
  upgrade_iap_pending_store:
    'Venter på at butikken godkjenner betalingen din. Premium aktiveres automatisk når den er fullført.',
  upgrade_iap_plan_monthly: 'Månedlig',
  upgrade_iap_plan_annual: 'Årlig',
  upgrade_iap_unit_month: '/ mnd.',
  upgrade_iap_unit_year: '/ år',
  upgrade_iap_save_badge: 'Spar {pct} %',
  upgrade_iap_btn_subscribe: 'Abonner',
  upgrade_iap_btn_opening: 'Åpner butikken…',
  upgrade_iap_note:
    'Fornyes automatisk til du avslutter – avslutt når som helst i butikkontoen din. Betalingen håndteres av butikken, så vi ser aldri kortet ditt. Premium hører til nøkkelen til denne enheten, ikke til én bestemt enhet: Lagre gjenopprettingsnøkkelen din (Innstillinger) for å gjenopprette det på hvilken som helst telefon, nettbrett eller datamaskin. Det fungerer best på én enhet om gangen.',
  upgrade_iap_restore: 'Gjenopprett kjøp',
  upgrade_iap_manage_subscription: 'Administrer abonnement',
  upgrade_iap_privacy: 'Personvernerklæring',
  upgrade_iap_terms: 'Bruksvilkår',
  upgrade_iap_transfer_copy:
    'Butikkontoen din har et CumulusVPN-abonnement som hører til en annen identitet — denne enheten før appen ble installert på nytt, eller en annen telefon. Vil du flytte det til denne enheten?',
  upgrade_iap_transfer_note:
    'Resten av den nåværende perioden og alle fornyelser låser da opp denne enheten. Den andre identiteten beholder Premium til den nåværende perioden er over. Et abonnement kan flyttes én gang hver 30. dag.',
  upgrade_iap_transfer_btn: 'Flytt det hit',
  upgrade_iap_transfer_dismiss: 'Ikke nå',
  upgrade_iap_offer_ios: 'Har du en tilbudskode fra App Store?',
  upgrade_iap_offer_android: 'Har du en kampanjekode for Google Play?',
  upgrade_iap_offer_redeem: 'Løs den inn',
  upgrade_voucher_title: 'Løs inn en kode',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Løs inn',
  upgrade_voucher_btn_checking: 'Sjekker…',
  upgrade_voucher_activating: {
    one: '{n} dag med Premium aktiveres på det desentraliserte nettverket — det låses opp på alle gatewayer innen ett minutt.',
    other:
      '{n} dager med Premium aktiveres på det desentraliserte nettverket — det låses opp på alle gatewayer innen ett minutt.',
  },
  upgrade_voucher_error_discount:
    'Dette er en rabattkode for kortbetaling — bruk den i kassen på cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Denne koden er utløpt.',
  upgrade_voucher_error_exhausted: 'Denne koden er allerede brukt opp.',
  upgrade_voucher_error_already_redeemed: 'Denne enheten har allerede løst inn denne koden.',
  upgrade_voucher_error_unavailable:
    'Innløsning er midlertidig utilgjengelig — prøv igjen om noen minutter.',
  upgrade_voucher_error_invalid: 'Den koden er ikke gyldig. Sjekk for skrivefeil og prøv igjen.',
  upgrade_web_title: 'Betal på nettstedet',
  upgrade_web_copy:
    'FLUX eller kort, med denne enheten allerede fylt ut — Premium låses opp her automatisk.',
  upgrade_web_btn_checkout: 'Gå til kassen',
  upgrade_crypto_free_copy:
    'Gratisversjonen er begrenset til 100 KB/s. Premium gir full hastighet på alle gatewayer — ingen konto, betalt én gang med FLUX for 30 dager.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 dager</unit>',
  upgrade_crypto_title_add: 'Legg til mer tid',
  upgrade_crypto_title_pay: 'Betal med FLUX',
  upgrade_crypto_qr_label: 'QR-kode for betaling',
  upgrade_crypto_scan_caption: 'Skann med Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Åpne i lommebok →',
  upgrade_crypto_error_no_wallet:
    'Fant ingen FLUX-lommebok. Installer Zelcore eller SSP Wallet, eller skann QR-koden / kopier opplysningene nedenfor.',
  upgrade_crypto_field_amount: 'Beløp',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Mottakeradresse',
  upgrade_crypto_field_memo: 'Melding (påkrevd)',
  upgrade_crypto_how_title: 'Slik fungerer det',
  upgrade_crypto_step_1:
    'Trykk på «Åpne i lommebok» (eller skann QR-koden) — FLUX-lommeboken din åpnes med beløp, adresse og melding ferdig utfylt.',
  upgrade_crypto_step_2:
    'Send overføringen. Det er meldingen som knytter den til denne enheten — ikke fjern den.',
  upgrade_crypto_step_3_add:
    'Ytterligere 30 dager legges oppå den nåværende utløpsdatoen innen ~1 minutt, på alle gatewayer samtidig.',
  upgrade_crypto_step_3_unlock:
    'Denne enheten låses opp automatisk innen ~1 minutt, på alle gatewayer samtidig.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Forhåndsbetal: </lead>send et multiplum av beløpet for å legge til like mange måneder på én gang — f.eks. {total} FLUX = {n} måned. Ekstra måneder stables (opptil 24), så du kan fylle på når som helst.',
    other:
      '<lead>Forhåndsbetal: </lead>send et multiplum av beløpet for å legge til like mange måneder på én gang — f.eks. {total} FLUX = {n} måneder. Ekstra måneder stables (opptil 24), så du kan fylle på når som helst.',
  },
  upgrade_crypto_note:
    'Betalingen bekreftes på Flux-blokkjeden og knyttes til nøkkelen til denne enheten — vi ser aldri hvem du er, og det finnes ingen konto å opprette. Trykk og hold på et felt for å kopiere det.',
  transfer_notice_title: 'Lagre gjenopprettingsnøkkelen din',
  transfer_notice_body:
    'Premium hører til identiteten til denne enheten. Med gjenopprettingsnøkkelen kan du få det tilbake etter at du har installert appen på nytt, eller på en ny telefon. En passordbehandler er et godt sted å oppbevare den.',
  transfer_notice_show_key: 'Vis gjenopprettingsnøkkel',
  transfer_notice_dismiss: 'Ikke nå',
  settings_title: 'Innstillinger',
  settings_done: 'Ferdig',
  settings_section_plan: 'Abonnement',
  settings_plan_manage_label: 'Administrer Premium-abonnementet ditt',
  settings_plan_upgrade_label: 'Oppgrader til Premium',
  settings_plan_limited_upgrade: 'Begrenset til 100 KB/s — trykk for å oppgradere',
  settings_plan_limited: 'Begrenset til 100 KB/s',
  settings_plan_active_until: {
    one: 'Aktiv til {date} · {n} dag igjen',
    other: 'Aktiv til {date} · {n} dager igjen',
  },
  settings_plan_full_speed: 'Full hastighet på alle gatewayer',
  settings_section_connection: 'Tilkobling',
  settings_autoconnect_title: 'Koble til automatisk ved oppstart',
  settings_autoconnect_sub: 'Koble til automatisk når appen åpnes',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Blokker all trafikk hvis VPN-en faller ut',
  settings_stealth_title: 'Stealth-modus',
  settings_stealth_sub: 'Skjuler VPN-trafikken for å komme forbi blokkering. Tregere.',
  settings_diversity_title: 'Nodemangfold',
  settings_diversity_sub: 'Tving multi-hop-inngang og -utgang over på ulike nettverk',
  settings_diversity_sub_locked:
    'Tving multi-hop-inngang og -utgang over på ulike nettverk — koble fra for å endre',
  settings_notif_title: 'Detaljer i varselet',
  settings_notif_sub: 'Vis den tilkoblede ruten i det pågående VPN-varselet',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Identiteten din',
  settings_section_language: 'Språk',
  settings_language_phone: 'Telefonens språk',
  settings_language_ios_sub: 'Endre det i Innstillinger',
  settings_language_restart: 'Start CumulusVPN på nytt for å bytte retning på oppsettet.',
  settings_section_privacy: 'Personvern og støtte',
  settings_privacy_data_label: 'Hvilke data CumulusVPN samler inn, og hvordan de brukes',
  settings_privacy_data: 'Hvilke data vi samler inn',
  settings_privacy_policy: 'Personvernerklæring',
  settings_terms: 'Brukervilkår',
  settings_support: 'Støtte',
  settings_section_about: 'Om',
  settings_version: 'Versjon',
  settings_device_code: 'Enhetskode',
  settings_device_code_copy_label: 'Kopier enhetskode',
  settings_copy: 'Kopier',
  settings_copied: 'Kopiert',
  settings_directory_key: 'Katalogens tillitsnøkkel',
  settings_footer:
    'Desentralisert WireGuard-VPN på Flux Cloud. Ingen logger; nøkkelen din blir på denne enheten, i den krypterte sikkerhetskopien mens den er på, og i alle gjenopprettingsnøkler du lagrer.',
  flux_powered_by_label: 'Powered by Flux — åpner runonflux.com',
  dns_default: 'Standard',
  dns_blurb_cloudflare: 'Rask, ingen filtrering',
  dns_blurb_google: 'Ingen filtrering',
  dns_blurb_quad9: 'Blokkerer kjente skadelige nettsteder',
  dns_blurb_dns4eu: 'EU-basert, blokkerer skadevare og phishing',
  dns_blurb_adguard: 'Blokkerer annonser og sporere',
  dns_blurb_family: 'Blokkerer skadevare og voksent innhold',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, standard. {blurb}',
  dns_privacy_note:
    'DNS-oppslagene dine går gjennom VPN-en til leverandøren du velger. Den ser adressen til VPN-serveren, aldri din.',
  dns_reconnect_note: 'Hvis du endrer dette, kobler VPN-en til på nytt.',
  split_mode_off: 'Av',
  split_mode_exclude: 'Utelukk listen',
  split_mode_include: 'Bare disse',
  split_premium_upsell:
    'Split tunneling er en Premium-funksjon — oppgrader for å sende bare trafikken du velger, gjennom VPN-en.',
  split_warn_exclude_device:
    'Utelatt trafikk forlater denne enheten ubeskyttet og viser den ekte IP-adressen din.',
  split_warn_include:
    'Bare de oppførte destinasjonene er beskyttet — alt annet viser den ekte IP-adressen din.',
  split_ios_kill_switch:
    'Kill switch sender all trafikk gjennom VPN-en, så disse reglene brukes ikke mens den er på. Slå av kill switch for å bruke split tunneling.',
  split_lan_label: 'Tillat tilgang til lokalnett (skrivere, NAS, casting)',
  split_ios_no_apps:
    'Regler per app er ikke tilgjengelige på iPhone og iPad — Apple begrenser VPN-ruting per app til enheter som administreres av en organisasjon. IP-reglene nedenfor fungerer som normalt.',
  split_app_remove_label: 'Fjern appregelen {label}',
  split_exclude_app: 'Utelat en app…',
  split_add_app: 'Legg til en app…',
  split_cidr_placeholder: 'f.eks. 192.168.0.0/16 eller 203.0.113.7',
  split_cidr_aria: 'IP-adresse eller CIDR-område',
  split_add: 'Legg til',
  split_rules_none: 'Ingen IP-regler ennå — legg til et område ovenfor.',
  split_remove_aria: 'Fjern regelen {value}',
  split_rules_apply_next: 'Reglene gjelder neste gang du kobler til.',
  split_rules_apply_now: 'Reglene gjelder når du kobler til.',
  split_picker_title: 'Velg en app',
  split_picker_done: 'Ferdig',
  split_picker_search: 'Søk i apper',
  split_picker_failed: 'Kunne ikke laste inn applisten.',
  split_picker_loading: 'Laster inn apper…',
  split_picker_empty: 'Ingen apper samsvarer med søket ditt.',
  identity_welcome_back:
    'Velkommen tilbake — denne identiteten ble gjenopprettet fra sikkerhetskopien.',
  identity_title: 'Sikkerhetskopier identitet',
  identity_backup_off:
    'Av. Hvis du sletter appen, slettes denne identiteten, med mindre du har lagret gjenopprettingsnøkkelen.',
  identity_backup_cloud:
    'Sikkerhetskopiert hos Google, ende-til-ende-kryptert med skjermlåsen din. Den kommer tilbake hvis du installerer appen på nytt eller setter opp en ny telefon.',
  identity_backup_keychain:
    'Lagret i nøkkelringen på denne iPhonen, så den kommer tilbake hvis du sletter og installerer appen på nytt.',
  identity_backup_device_android:
    'Beholdes på denne telefonen ved ny installasjon så lenge Google-sikkerhetskopiering er på. Angi en skjermlås for også å sikkerhetskopiere den hos Google, ende-til-ende-kryptert.',
  identity_backup_unavailable:
    'Ikke tilgjengelig på denne telefonen (krever Google Play-tjenester). Lagre gjenopprettingsnøkkelen din i stedet.',
  identity_backup_paused:
    'Satt på pause: sikkerhetskopien inneholder en annen identitet (nedenfor).',
  identity_backup_unconfirmed:
    'Kunne ikke bekrefte sikkerhetskopien akkurat nå. Den prøver igjen ved neste oppstart.',
  identity_other_warn:
    'Sikkerhetskopien inneholder en annen identitet ({other}). Hvis det er den du betalte for, bytter du til den.',
  identity_other_warn_with_current:
    'Sikkerhetskopien inneholder en annen identitet ({other}) enn denne enheten ({current}). Hvis det er den du betalte for, bytter du til den.',
  identity_switch_to_it: 'Bytt til den',
  identity_keep_this: 'Behold denne',
  identity_show_key: 'Vis gjenopprettingsnøkkel',
  identity_hide_key: 'Skjul gjenopprettingsnøkkel',
  identity_key_keep_private:
    'Alle som har denne nøkkelen, får denne identiteten og Premium som hører til den. Hold den privat — en passordbehandler er et godt sted. Gjenopprett den på hvilken som helst telefon, nettbrett eller datamaskin; den fungerer best på én enhet om gangen, eller på enheter som er koblet til ulike land.',
  identity_save_share: 'Lagre eller del…',
  identity_restore_open: 'Gjenopprett fra gjenopprettingsnøkkel',
  identity_restore_close: 'Avbryt gjenoppretting',
  identity_key_label: 'Gjenopprettingsnøkkel',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Gjenopprett',
  identity_restoring: 'Gjenoppretter…',
  identity_cancel: 'Avbryt',
  identity_off_title: 'Slå av sikkerhetskopiering?',
  identity_off_body:
    'Dette sletter sikkerhetskopien. Hvis du deretter sletter appen, kan ikke denne identiteten — eller eventuell Premium på den — hentes tilbake, med mindre du har lagret gjenopprettingsnøkkelen.',
  identity_off_action: 'Slå av',
  identity_restore_title: 'Gjenopprette denne identiteten?',
  identity_restore_body: 'Enheten bytter til identiteten {next}, og VPN-en kobles fra.',
  identity_restore_body_with_current:
    'Enheten bytter til identiteten {next}, og VPN-en kobles fra. Premium betalt for den nåværende identiteten ({current}) blir værende hos den — lagre gjenopprettingsnøkkelen dens først hvis den har noe.',
  identity_restored_ok: 'Gjenopprettet. Premium for denne identiteten vises innen ett minutt.',
  identity_switch_title: 'Bytte identitet?',
  identity_switch_body:
    'Enheten bytter til den sikkerhetskopierte identiteten {other}, og VPN-en kobles fra.',
  identity_switch_body_with_current:
    'Enheten bytter til den sikkerhetskopierte identiteten {other}, og VPN-en kobles fra. Lagre først gjenopprettingsnøkkelen til den nåværende ({current}) hvis den har Premium.',
  identity_switch_action: 'Bytt',
  identity_switched_ok: 'Byttet. Premium for denne identiteten vises innen ett minutt.',
  identity_replace_title: 'Erstatte sikkerhetskopien?',
  identity_replace_body:
    'Den sikkerhetskopierte identiteten {other} blir ikke lenger sikkerhetskopiert. Eventuell Premium på den går tapt med mindre du har gjenopprettingsnøkkelen dens.',
  identity_replace_action: 'Erstatt',
  identity_replaced_ok: 'Denne identiteten er nå sikkerhetskopien.',
  disclosure_title: 'Før du kobler til',
  disclosure_done: 'Ferdig',
  disclosure_lede:
    'CumulusVPN er en desentralisert VPN. Her er nøyaktig hva som samles inn og hvordan det brukes — i sin helhet, før du tar tjenesten i bruk.',
  disclosure_collect_title: 'Hva vi samler inn',
  disclosure_collect_1: 'Ingen aktivitets-, trafikk-, DNS- eller tilkoblingslogger. Aldri.',
  disclosure_collect_2:
    'Ingen konto, e-postadresse eller telefonnummer kreves — identiteten din er bare en nøkkel.',
  disclosure_collect_3:
    'Appen inneholder ingen SDK-er fra tredjeparter for analyse, annonsering eller sporing.',
  disclosure_device_title: 'Hva som blir på denne enheten',
  disclosure_device_1:
    'WireGuard-nøkkelparet ditt genereres på denne enheten. Den private nøkkelen sendes aldri til oss eller til noen gateway.',
  disclosure_device_backup_ios:
    'En kopi av nøkkelen lagres i nøkkelringen på denne iPhonen, så du beholder identiteten og abonnementet ditt hvis du sletter og installerer appen på nytt. Du kan slå dette av i Innstillinger.',
  disclosure_device_backup_android:
    'En kopi av nøkkelen sikkerhetskopieres med Googles Block Store — ende-til-ende-kryptert med skjermlåsen din, så verken Google eller vi kan lese den — så du beholder identiteten og abonnementet ditt hvis du installerer appen på nytt eller bytter til en ny telefon. Du kan slå dette av i Innstillinger.',
  disclosure_device_3:
    'Innstillingene dine, favorittlandene og en hurtigbufret gatewayliste lagres bare lokalt.',
  disclosure_gateway_title: 'Hva en gateway nødvendigvis ser',
  disclosure_gateway_1:
    'IP-adressen din og krypterte pakker — dette er uunngåelig, det er slik trafikken rutes til deg.',
  disclosure_gateway_2:
    'Opplysningene brukes bare til å formidle økten din og lagres ikke etter at økten er avsluttet.',
  disclosure_gateway_3: 'Gatewayer drives av uavhengige Flux-nodeoperatører, ikke av oss.',
  disclosure_plan_title: 'Abonnementet ditt',
  disclosure_plan_1:
    'Premium er valgfritt. Hvis du abonnerer i appen, håndteres betalingen helt av appbutikken din — vi ser aldri kortet eller identiteten din, bare bekreftelsen som låser opp Premium.',
  disclosure_plan_2:
    'Abonnementet ditt sjekkes kun med den offentlige nøkkelen din — ingen konto, ingen e-post, ingen personopplysninger lagret.',
  disclosure_privacy_link: 'Les hele personvernerklæringen',
  disclosure_continue: 'Fortsett',
  disclosure_continue_label: 'Fortsett til CumulusVPN',
};

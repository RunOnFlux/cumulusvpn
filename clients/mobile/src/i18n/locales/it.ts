/**
 * Italiano (Italian).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const it: Catalog = {
  common_loading: 'Caricamento…',
  boot_connecting: 'Connessione alla rete decentralizzata Flux…',
  error_connect_failed: 'Impossibile connettersi.',
  error_boot_failed: 'Impossibile caricare le località. Controlla la connessione a internet.',
  error_disconnect_failed: 'Impossibile disconnettersi.',
  error_purchase_failed: 'L’acquisto non è andato a buon fine.',
  error_restore_failed: 'Impossibile ripristinare l’acquisto.',
  error_identity_failed: 'Impossibile cambiare identità.',
  error_identity_replace_failed: 'Impossibile sostituire il backup.',
  error_split_invalid: 'Indirizzo IP o intervallo CIDR non valido.',
  error_killswitch_blocked:
    'Il kill switch è attivo: tutto il traffico internet è bloccato finché la VPN non si riconnette. Disconnettiti per disattivarlo.',
  error_connect_timeout: 'Connessione scaduta. Prova un’altra posizione.',
  error_vpn_permission: 'Per connetterti serve l’autorizzazione VPN.',
  error_no_gateways: 'Nessun gateway raggiungibile',
  error_chain_none_connected: 'Provati {chain}: nessuno si è connesso. Prova un’altra posizione.',
  error_route_balanced_mismatch:
    'La modalità bilanciata tiene entrambi gli hop nello stesso paese, ma ingresso e uscita sono impostati su paesi diversi. Allineali, oppure imposta uno dei due su Auto.',
  error_route_cross_same:
    'La modalità tra giurisdizioni richiede due paesi diversi, ma ingresso e uscita coincidono. Cambiane uno, oppure impostalo su Auto.',
  error_route_no_city_route_diverse:
    'Nessun percorso tra queste città. Scegli un’altra città, seleziona l’intero paese oppure disattiva Diversità dei nodi nelle Impostazioni.',
  error_route_no_city_route:
    'Nessun percorso tra queste città: forse condividono l’unico nodo disponibile. Scegli un’altra città oppure seleziona l’intero paese.',
  error_route_no_distinct_network:
    'Nessun percorso su reti distinte disponibile. Disattiva Diversità dei nodi nelle Impostazioni oppure scegli altri paesi di ingresso e uscita.',
  error_multihop_no_exit: 'Il multi-hop richiede un gateway di uscita distinto',
  error_identity_unreadable: 'Impossibile leggere l’identità dal backup. Riprova.',
  error_key_checksum:
    'Questa chiave contiene un errore di battitura. Controllala carattere per carattere.',
  error_key_version:
    'Questa chiave proviene da una versione più recente di CumulusVPN. Aggiorna l’app e riprova.',
  error_key_invalid: 'Non sembra una chiave di recupero di CumulusVPN.',
  error_identity_same: 'Questa è già l’identità di questo dispositivo.',
  error_purchase_unverified: 'Impossibile verificare l’acquisto. Verrà ritentato automaticamente.',
  error_activation_unreachable:
    'Impossibile raggiungere il servizio di attivazione. Il tuo acquisto è al sicuro; riproveremo.',
  error_store_unavailable: 'Store al momento non disponibile. Riprova più tardi.',
  error_activation_snag:
    'L’attivazione ha avuto un intoppo: riproviamo automaticamente e il premium comparirà a breve.',
  error_no_subscription: 'Nessun abbonamento trovato in questo account dello store.',
  error_transfer_failed: 'Impossibile trasferire l’abbonamento. Riprova più tardi.',
  error_transfer_recent:
    'Questo abbonamento è stato spostato di recente. Potrà essere spostato di nuovo il {date}.',
  common_node_count: {
    one: '{n} nodo',
    other: '{n} nodi',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Ottimo',
  quality_good: 'Buono',
  quality_fair: 'Discreto',
  quality_busy: 'Carico',
  quality_untested: 'Non testato',
  orb_connected: 'Connesso',
  orb_connecting: 'Connessione…',
  orb_reconnecting: 'Riconnessione…',
  orb_disconnecting: 'Disconnessione…',
  orb_retry: 'Tocca per riprovare',
  orb_tap_to_connect: 'Tocca per connetterti',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATIS · 100 KB/s',
  connect_tier_view_plan: 'Vedi il tuo piano',
  connect_tier_upgrade: 'Passa a Premium',
  connect_route_entry: 'Ingresso {city} · {ip}',
  connect_route_exit: 'Uscita {city} · {ip}',
  connect_protected: 'Protetto',
  connect_protected_for: 'Protetto · {elapsed}',
  connect_split_on: 'Split tunneling attivo',
  connect_finding_servers: 'Ricerca dei server più veloci…',
  connect_not_connected: 'Non connesso',
  connect_stat_download: 'Download',
  connect_stat_upload: 'Upload',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Dati usati ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Aggiornamento dei server dalla rete Flux…',
  connect_location_auto: 'Automatica',
  connect_location_choose: 'Scegli posizione',
  connect_location_tap_to_pick: 'Tocca per scegliere un paese',
  connect_location_nearest: 'Più vicino: {country}',
  connect_location_summary: '{head} · {ping} ms · carico {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Disconnessione…',
  connect_btn_connecting: 'Connessione…',
  connect_btn_disconnect: 'Disconnetti',
  connect_btn_reconnect: 'Riconnetti',
  connect_btn_connect: 'Connetti',
  connect_mode_fast: 'Veloce',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Bilanciato — stesso paese',
  connect_mh_balanced_sub: 'Ingresso ≠ uscita, una giurisdizione · ~1,3–1,6× ping',
  connect_mh_max_title: 'Massima privacy — tra giurisdizioni',
  connect_mh_max_sub: 'Due paesi, due operatori · ping più alto',
  connect_hop_entry: 'Ingresso · vede il tuo IP',
  connect_hop_exit: 'Uscita · vede la destinazione',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Più lento: aspettati circa 2× il ping e una velocità di picco inferiore. In cambio, nessun singolo server vede sia chi sei sia dove vai.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Blocca tutto il traffico se la VPN cade',
  connect_ks_sub_on: 'Attivo: blocca tutto il traffico se la VPN cade',
  connect_ks_sub_on_android:
    'Attivo: blocca tutto il traffico se la VPN cade. Attiva anche “Blocca connessioni senza VPN” per restare protetto quando l’app è chiusa',
  connect_ks_open_settings: 'Apri impostazioni VPN ›',
  connect_blocked_title: 'Internet bloccato dal kill switch',
  connect_blocked_sub:
    'La connessione VPN si è interrotta. Nulla viene inviato fuori dalla VPN mentre CumulusVPN prova a riconnettersi.',
  connect_blocked_disconnect: 'Disconnetti e spegni la VPN ›',
  connect_upsell: 'Gratis · 100 KB/s — <accent>Passa a Premium per la piena velocità ›</accent>',
  connect_duration_hours: '{h} h {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Scegli posizione',
  picker_done: 'Fatto',
  picker_retest: '↻ Ritesta',
  picker_search_placeholder: 'Cerca tra {n} paesi…',
  picker_auto_title: 'Automatica',
  picker_auto_sub: 'Scegli per me il nodo più vicino e meno carico',
  picker_empty: 'Nessun gateway raggiungibile: trascina in basso per aggiornare.',
  picker_pin: 'Fissa',
  picker_unpin: 'Non fissare',
  picker_city_count: {
    one: '{n} città',
    many: '{n} città',
    other: '{n} città',
  },
  picker_any_city: 'Qualsiasi città',
  picker_any_city_in: 'Qualsiasi città · {country}',
  picker_whole_country: 'Intero paese · il migliore di {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · carico {load}%',
  upgrade_title_plan: 'Il tuo piano',
  upgrade_title_upgrade: 'Passa a Premium',
  upgrade_done: 'Fatto',
  upgrade_current_tier: 'Piano attuale',
  upgrade_free_copy:
    'Il piano gratuito è limitato a 100 KB/s. Premium sblocca la piena velocità su ogni gateway, senza bisogno di account.',
  upgrade_status_active: 'Attivo',
  upgrade_days_left: {
    one: 'giorno rimasto',
    many: 'giorni rimasti',
    other: 'giorni rimasti',
  },
  upgrade_active_until: 'Attivo fino al {date}',
  upgrade_full_speed_everywhere: 'Piena velocità su tutti i server.',
  upgrade_perk_full_speed: '✓ Piena velocità',
  upgrade_perk_every_server: '✓ Tutti i server',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Pagamento unico: aggiungi tempo qui sotto quando vuoi, si somma alla tua data di scadenza.',
  upgrade_paid_once: 'Pagamento unico: resta attivo fino alla data qui sopra.',
  upgrade_iap_checking: 'Verifica dell’abbonamento…',
  upgrade_iap_renews: 'Si rinnova automaticamente',
  upgrade_iap_cancelled_until: 'Annullato: il premium resta fino al {date}',
  upgrade_iap_cancelled_until_period_end:
    'Annullato: il premium resta fino alla fine del periodo pagato',
  upgrade_iap_manage: 'Gestisci',
  upgrade_iap_resubscribe: 'Riabbonati',
  upgrade_iap_done:
    'Abbonamento attivo: questo dispositivo ora ha la piena velocità su tutti i server. Gestisci o annulla quando vuoi dal tuo account dello store.',
  upgrade_iap_section_renew: 'Rinnovo automatico',
  upgrade_iap_section_subscribe: 'Abbonati',
  upgrade_iap_renew_note:
    'Il tuo premium è stato pagato una volta sola. Abbonati per mantenerlo attivo automaticamente: ogni pagamento aggiunge il suo periodo alla tua data di scadenza attuale, quindi non perdi nulla di quanto hai già pagato.',
  upgrade_iap_loading: 'Caricamento dei piani…',
  upgrade_iap_activating:
    'Attivazione sulla rete decentralizzata… questo dispositivo sblocca la piena velocità su tutti i server entro un minuto. Puoi lasciare questa schermata.',
  upgrade_iap_pending_store:
    'In attesa che lo store approvi il pagamento. Il premium si attiva automaticamente appena è completato.',
  upgrade_iap_plan_monthly: 'Mensile',
  upgrade_iap_plan_annual: 'Annuale',
  upgrade_iap_unit_month: '/ mese',
  upgrade_iap_unit_year: '/ anno',
  upgrade_iap_save_badge: 'Risparmi il {pct}%',
  upgrade_iap_btn_subscribe: 'Abbonati',
  upgrade_iap_btn_opening: 'Apertura dello store…',
  upgrade_iap_note:
    'Si rinnova automaticamente fino all’annullamento; annulla quando vuoi dal tuo account dello store. Il pagamento è gestito dallo store: non vediamo mai la tua carta. Il tuo Premium appartiene alla chiave di questo dispositivo, non a un solo dispositivo: salva la tua chiave di recupero (Impostazioni) per ripristinarlo su qualsiasi telefono, tablet o computer. Funziona meglio su un dispositivo alla volta.',
  upgrade_iap_restore: 'Ripristina acquisti',
  upgrade_iap_manage_subscription: 'Gestisci abbonamento',
  upgrade_iap_privacy: 'Informativa sulla privacy',
  upgrade_iap_terms: 'Condizioni d’uso',
  upgrade_iap_transfer_copy:
    'Il tuo account dello store ha un abbonamento CumulusVPN che appartiene a un’altra identità: questo dispositivo prima della reinstallazione, oppure un altro telefono. Vuoi spostarlo su questo dispositivo?',
  upgrade_iap_transfer_note:
    'Il resto del periodo attuale e tutti i rinnovi sbloccheranno questo dispositivo. L’altra identità mantiene il premium fino alla fine del suo periodo attuale. Un abbonamento può essere spostato una volta ogni 30 giorni.',
  upgrade_iap_transfer_btn: 'Spostalo qui',
  upgrade_iap_transfer_dismiss: 'Non ora',
  upgrade_iap_offer_ios: 'Hai un codice offerta dell’App Store?',
  upgrade_iap_offer_android: 'Hai un codice promozionale di Google Play?',
  upgrade_iap_offer_redeem: 'Riscattalo',
  upgrade_voucher_title: 'Riscatta un codice',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Riscatta',
  upgrade_voucher_btn_checking: 'Verifica in corso…',
  upgrade_voucher_activating: {
    one: '{n} giorno di Premium è in attivazione sulla rete decentralizzata: si sblocca su ogni gateway entro un minuto.',
    many: '{n} giorni di Premium sono in attivazione sulla rete decentralizzata: si sbloccano su ogni gateway entro un minuto.',
    other:
      '{n} giorni di Premium sono in attivazione sulla rete decentralizzata: si sbloccano su ogni gateway entro un minuto.',
  },
  upgrade_voucher_error_discount:
    'Questo è un codice sconto per il pagamento con carta: applicalo al checkout su cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Questo codice è scaduto.',
  upgrade_voucher_error_exhausted: 'Questo codice è già stato utilizzato completamente.',
  upgrade_voucher_error_already_redeemed: 'Questo dispositivo ha già riscattato questo codice.',
  upgrade_voucher_error_unavailable:
    'Il riscatto è momentaneamente non disponibile: riprova tra qualche minuto.',
  upgrade_voucher_error_invalid:
    'Questo codice non è valido. Controlla eventuali errori di battitura e riprova.',
  upgrade_web_title: 'Paga sul sito',
  upgrade_web_copy:
    'FLUX o carta, con questo dispositivo già inserito: il premium si sblocca qui automaticamente.',
  upgrade_web_btn_checkout: 'Apri il checkout',
  upgrade_crypto_free_copy:
    'Il piano gratuito è limitato a 100 KB/s. Premium sblocca la piena velocità su ogni gateway: senza account, con un unico pagamento in FLUX per 30 giorni.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 giorni</unit>',
  upgrade_crypto_title_add: 'Aggiungi altro tempo',
  upgrade_crypto_title_pay: 'Paga con FLUX',
  upgrade_crypto_qr_label: 'Codice QR di pagamento',
  upgrade_crypto_scan_caption: 'Scansiona con Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Apri nel wallet →',
  upgrade_crypto_error_no_wallet:
    'Nessun wallet FLUX trovato. Installa Zelcore o SSP Wallet, oppure scansiona il QR / copia i dati qui sotto.',
  upgrade_crypto_field_amount: 'Importo',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Indirizzo di pagamento',
  upgrade_crypto_field_memo: 'Messaggio (obbligatorio)',
  upgrade_crypto_how_title: 'Come funziona',
  upgrade_crypto_step_1:
    'Tocca “Apri nel wallet” (o scansiona il QR): il tuo wallet FLUX si apre con importo, indirizzo e messaggio già compilati.',
  upgrade_crypto_step_2:
    'Invia il trasferimento. È il messaggio a collegarlo a questo dispositivo: non rimuoverlo.',
  upgrade_crypto_step_3_add:
    'Altri 30 giorni si aggiungono alla tua scadenza attuale entro ~1 minuto, su tutti i gateway contemporaneamente.',
  upgrade_crypto_step_3_unlock:
    'Questo dispositivo si sblocca automaticamente entro ~1 minuto, su tutti i gateway contemporaneamente.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Paga in anticipo: </lead>invia un multiplo dell’importo per aggiungere altrettanti mesi in una volta — es. {total} FLUX = {n} mese. I mesi extra si accumulano (fino a 24), così puoi ricaricare quando vuoi.',
    many: '<lead>Paga in anticipo: </lead>invia un multiplo dell’importo per aggiungere altrettanti mesi in una volta — es. {total} FLUX = {n} mesi. I mesi extra si accumulano (fino a 24), così puoi ricaricare quando vuoi.',
    other:
      '<lead>Paga in anticipo: </lead>invia un multiplo dell’importo per aggiungere altrettanti mesi in una volta — es. {total} FLUX = {n} mesi. I mesi extra si accumulano (fino a 24), così puoi ricaricare quando vuoi.',
  },
  upgrade_crypto_note:
    'Il pagamento è verificato sulla blockchain di Flux e legato alla chiave di questo dispositivo: non vediamo mai chi sei e non c’è nessun account da creare. Tieni premuto un campo per copiarlo.',
  transfer_notice_title: 'Salva la tua chiave di recupero',
  transfer_notice_body:
    'Il tuo Premium appartiene all’identità di questo dispositivo. Con la sua chiave di recupero puoi riaverlo dopo aver reinstallato l’app o su un nuovo telefono. Un gestore di password è un buon posto dove conservarla.',
  transfer_notice_show_key: 'Mostra chiave di recupero',
  transfer_notice_dismiss: 'Non ora',
  settings_title: 'Impostazioni',
  settings_done: 'Fatto',
  settings_section_plan: 'Piano',
  settings_plan_manage_label: 'Gestisci il tuo piano Premium',
  settings_plan_upgrade_label: 'Passa a Premium',
  settings_plan_limited_upgrade: 'Limitato a 100 KB/s: tocca per passare a Premium',
  settings_plan_limited: 'Limitato a 100 KB/s',
  settings_plan_active_until: {
    one: 'Attivo fino al {date} · {n} giorno rimasto',
    many: 'Attivo fino al {date} · {n} giorni rimasti',
    other: 'Attivo fino al {date} · {n} giorni rimasti',
  },
  settings_plan_full_speed: 'Piena velocità su ogni gateway',
  settings_section_connection: 'Connessione',
  settings_autoconnect_title: 'Connetti all’avvio',
  settings_autoconnect_sub: 'Connettiti automaticamente all’apertura dell’app',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Blocca tutto il traffico se la VPN cade',
  settings_stealth_title: 'Modalità Stealth',
  settings_stealth_sub: 'Camuffa il traffico VPN per superare i blocchi. Più lenta.',
  settings_diversity_title: 'Diversità dei nodi',
  settings_diversity_sub: 'Forza ingresso e uscita del multi-hop su reti diverse',
  settings_diversity_sub_locked:
    'Forza ingresso e uscita del multi-hop su reti diverse: disconnettiti per cambiare',
  settings_notif_title: 'Dettagli nella notifica',
  settings_notif_sub: 'Mostra il percorso connesso nella notifica fissa della VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'La tua identità',
  settings_section_language: 'Lingua',
  settings_language_phone: 'Lingua del telefono',
  settings_language_ios_sub: 'Cambiala in Impostazioni',
  settings_language_restart: 'Riavvia CumulusVPN per cambiare la direzione del layout.',
  settings_section_privacy: 'Privacy e assistenza',
  settings_privacy_data_label: 'Quali dati raccoglie CumulusVPN e come vengono usati',
  settings_privacy_data: 'Quali dati raccogliamo',
  settings_privacy_policy: 'Informativa sulla privacy',
  settings_terms: 'Termini di servizio',
  settings_support: 'Assistenza',
  settings_section_about: 'Informazioni',
  settings_version: 'Versione',
  settings_device_code: 'Codice dispositivo',
  settings_device_code_copy_label: 'Copia il codice dispositivo',
  settings_copy: 'Copia',
  settings_copied: 'Copiato',
  settings_directory_key: 'Chiave di fiducia della directory',
  settings_footer:
    'VPN WireGuard decentralizzata su Flux Cloud. Nessun log; la tua chiave resta su questo dispositivo, nel suo backup cifrato finché è attivo e in ogni chiave di recupero che salvi.',
  flux_powered_by_label: 'Powered by Flux — apre runonflux.com',
  dns_default: 'Predefinito',
  dns_blurb_cloudflare: 'Veloce, nessun filtro',
  dns_blurb_google: 'Nessun filtro',
  dns_blurb_quad9: 'Blocca i siti dannosi noti',
  dns_blurb_dns4eu: 'Con sede nell’UE, blocca malware e phishing',
  dns_blurb_adguard: 'Blocca pubblicità e tracker',
  dns_blurb_family: 'Blocca malware e contenuti per adulti',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, predefinito. {blurb}',
  dns_privacy_note:
    'Le tue richieste DNS passano attraverso la VPN fino al provider che scegli. Il provider vede l’indirizzo del server VPN, mai il tuo.',
  dns_reconnect_note: 'Cambiarlo riconnette la VPN.',
  split_mode_off: 'Disattivato',
  split_mode_exclude: 'Escludi elencati',
  split_mode_include: 'Solo questi',
  split_premium_upsell:
    'Lo split tunneling è una funzione Premium: passa a Premium per instradare solo il traffico che scegli.',
  split_warn_exclude_device:
    'Il traffico escluso lascia questo dispositivo senza protezione e mostra il tuo vero indirizzo IP.',
  split_warn_include:
    'Solo le destinazioni elencate sono protette — tutto il resto mostra il tuo vero indirizzo IP.',
  split_ios_kill_switch:
    'Il kill switch instrada tutto il traffico nella VPN, quindi queste regole non si applicano mentre è attivo. Disattiva il kill switch per usare lo split tunneling.',
  split_lan_label: 'Consenti accesso alla rete locale (stampanti, NAS, casting)',
  split_ios_no_apps:
    'Le regole per app non sono disponibili su iPhone e iPad: Apple limita l’instradamento VPN per app ai dispositivi gestiti da un’organizzazione. Le regole IP qui sotto funzionano normalmente.',
  split_app_remove_label: 'Rimuovi la regola dell’app {label}',
  split_exclude_app: 'Escludi un’app…',
  split_add_app: 'Aggiungi un’app…',
  split_cidr_placeholder: 'es. 192.168.0.0/16 o 203.0.113.7',
  split_cidr_aria: 'Indirizzo IP o intervallo CIDR',
  split_add: 'Aggiungi',
  split_rules_none: 'Ancora nessuna regola IP: aggiungi un intervallo qui sopra.',
  split_remove_aria: 'Rimuovi la regola {value}',
  split_rules_apply_next: 'Le regole si applicano alla prossima connessione.',
  split_rules_apply_now: 'Le regole si applicano quando ti connetti.',
  split_picker_title: 'Scegli un’app',
  split_picker_done: 'Fatto',
  split_picker_search: 'Cerca app',
  split_picker_failed: 'Impossibile caricare l’elenco delle app.',
  split_picker_loading: 'Caricamento delle app…',
  split_picker_empty: 'Nessuna app corrisponde alla ricerca.',
  identity_welcome_back: 'Ti diamo il bentornato: questa identità è stata ripristinata dal backup.',
  identity_title: 'Backup dell’identità',
  identity_backup_off:
    'Disattivato. Eliminando l’app elimini questa identità, a meno che tu non abbia salvato la chiave di recupero.',
  identity_backup_cloud:
    'Backup su Google, cifrato end-to-end con il blocco schermo. Reinstallando l’app o configurando un nuovo telefono la ritrovi.',
  identity_backup_keychain:
    'Conservata nel Portachiavi di questo iPhone: se elimini e reinstalli l’app, la ritrovi.',
  identity_backup_device_android:
    'Resta su questo telefono anche dopo una reinstallazione, finché il backup di Google è attivo. Imposta un blocco schermo per salvarla anche su Google, cifrata end-to-end.',
  identity_backup_unavailable:
    'Non disponibile su questo telefono (servono i servizi Google Play). Salva invece la tua chiave di recupero.',
  identity_backup_paused: 'In pausa: il backup contiene un’identità diversa (qui sotto).',
  identity_backup_unconfirmed:
    'Impossibile confermare il backup in questo momento. Si riproverà al prossimo avvio.',
  identity_other_warn:
    'Il backup contiene un’identità diversa ({other}). Se è quella per cui hai pagato, passa a quella.',
  identity_other_warn_with_current:
    'Il backup contiene un’identità ({other}) diversa da quella di questo dispositivo ({current}). Se è quella per cui hai pagato, passa a quella.',
  identity_switch_to_it: 'Passa a quella',
  identity_keep_this: 'Tieni questa',
  identity_show_key: 'Mostra chiave di recupero',
  identity_hide_key: 'Nascondi chiave di recupero',
  identity_key_keep_private:
    'Chiunque abbia questa chiave ottiene questa identità e il suo Premium. Tienila privata: un gestore di password è un buon posto. Ripristinala su qualsiasi telefono, tablet o computer; funziona meglio su un dispositivo alla volta, o su dispositivi collegati a paesi diversi.',
  identity_save_share: 'Salva o condividi…',
  identity_restore_open: 'Ripristina da chiave di recupero',
  identity_restore_close: 'Annulla ripristino',
  identity_key_label: 'Chiave di recupero',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Ripristina',
  identity_restoring: 'Ripristino…',
  identity_cancel: 'Annulla',
  identity_off_title: 'Disattivare il backup?',
  identity_off_body:
    'Il backup verrà eliminato. Se poi elimini l’app, questa identità, e l’eventuale premium associato, non potrà essere recuperata, a meno che tu non abbia salvato la chiave di recupero.',
  identity_off_action: 'Disattiva',
  identity_restore_title: 'Ripristinare questa identità?',
  identity_restore_body: 'Questo dispositivo passa all’identità {next} e la VPN si disconnette.',
  identity_restore_body_with_current:
    'Questo dispositivo passa all’identità {next} e la VPN si disconnette. Il premium pagato per l’identità attuale ({current}) resta a quella: salva prima la sua chiave di recupero, se ne ha.',
  identity_restored_ok: 'Ripristinata. Il premium di questa identità compare entro un minuto.',
  identity_switch_title: 'Cambiare identità?',
  identity_switch_body:
    'Questo dispositivo passa all’identità del backup {other} e la VPN si disconnette.',
  identity_switch_body_with_current:
    'Questo dispositivo passa all’identità del backup {other} e la VPN si disconnette. Salva prima la chiave di recupero di quella attuale ({current}), se ha del premium.',
  identity_switch_action: 'Cambia',
  identity_switched_ok: 'Fatto. Il premium di questa identità compare entro un minuto.',
  identity_replace_title: 'Sostituire il backup?',
  identity_replace_body:
    'L’identità {other} non sarà più inclusa nel backup. L’eventuale premium associato andrà perso, a meno che tu non abbia la sua chiave di recupero.',
  identity_replace_action: 'Sostituisci',
  identity_replaced_ok: 'Ora il backup contiene questa identità.',
  disclosure_title: 'Prima di connetterti',
  disclosure_done: 'Fatto',
  disclosure_lede:
    'CumulusVPN è una VPN decentralizzata. Ecco esattamente quali dati vengono raccolti e come vengono usati, per intero, prima che tu usi il servizio.',
  disclosure_collect_title: 'Cosa raccogliamo',
  disclosure_collect_1: 'Nessun log di attività, traffico, DNS o connessione. Mai.',
  disclosure_collect_2:
    'Non servono account, indirizzo e-mail né numero di telefono: la tua identità è solo una chiave.',
  disclosure_collect_3:
    'Quest’app non include SDK di terze parti per analisi, pubblicità o tracciamento.',
  disclosure_device_title: 'Cosa resta su questo dispositivo',
  disclosure_device_1:
    'La tua coppia di chiavi WireGuard viene generata su questo dispositivo. La chiave privata non viene mai inviata a noi né ad alcun gateway.',
  disclosure_device_backup_ios:
    'Una copia della chiave è conservata nel Portachiavi di questo iPhone, così eliminando e reinstallando l’app mantieni identità e piano. Puoi disattivarlo nelle Impostazioni.',
  disclosure_device_backup_android:
    'Una copia della chiave è salvata nel Block Store di Google, cifrata end-to-end con il blocco schermo (né Google né noi possiamo leggerla), così reinstallando l’app o passando a un nuovo telefono mantieni identità e piano. Puoi disattivarlo nelle Impostazioni.',
  disclosure_device_3:
    'Le tue preferenze, i paesi preferiti e un elenco di gateway in cache sono salvati solo in locale.',
  disclosure_gateway_title: 'Cosa vede necessariamente un gateway',
  disclosure_gateway_1:
    'Il tuo indirizzo IP e i pacchetti cifrati: è inevitabile, è così che il traffico arriva a te.',
  disclosure_gateway_2:
    'Viene usato solo per gestire la tua sessione e non viene conservato al termine della sessione.',
  disclosure_gateway_3:
    'I gateway sono gestiti da operatori indipendenti di nodi Flux, non da noi.',
  disclosure_plan_title: 'Il tuo piano',
  disclosure_plan_1:
    'Premium è facoltativo. Se ti abboni nell’app, il pagamento è gestito interamente dal tuo app store: non vediamo mai la tua carta né la tua identità, solo la conferma che sblocca il premium.',
  disclosure_plan_2:
    'Il tuo piano viene verificato solo tramite la tua chiave pubblica: nessun account, nessuna e-mail, nessun dato personale salvato.',
  disclosure_privacy_link: 'Leggi l’informativa sulla privacy completa',
  disclosure_continue: 'Continua',
  disclosure_continue_label: 'Continua su CumulusVPN',
};

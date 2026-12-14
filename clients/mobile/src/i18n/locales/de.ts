/**
 * Deutsch (German).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const de: Catalog = {
  common_loading: 'Wird geladen…',
  boot_connecting: 'Verbindung mit dem dezentralen Flux-Netzwerk…',
  error_connect_failed: 'Verbindung fehlgeschlagen.',
  error_boot_failed: 'Standorte konnten nicht geladen werden. Prüfe deine Internetverbindung.',
  error_disconnect_failed: 'Trennen fehlgeschlagen.',
  error_purchase_failed: 'Der Kauf wurde nicht abgeschlossen.',
  error_restore_failed: 'Dein Kauf konnte nicht wiederhergestellt werden.',
  error_identity_failed: 'Die Identität konnte nicht gewechselt werden.',
  error_identity_replace_failed: 'Das Backup konnte nicht ersetzt werden.',
  error_split_invalid: 'Keine gültige IP-Adresse und kein gültiger CIDR-Bereich.',
  error_killswitch_blocked:
    'Der Kill Switch ist an: Der gesamte Internetverkehr ist blockiert, bis das VPN wieder verbunden ist. Trenne die Verbindung, um ihn auszuschalten.',
  error_connect_timeout: 'Zeitüberschreitung beim Verbinden. Probiere einen anderen Standort.',
  error_vpn_permission: 'Zum Verbinden ist die VPN-Berechtigung nötig.',
  error_no_gateways: 'Keine Gateways erreichbar',
  error_chain_none_connected:
    '{chain} versucht – keine Verbindung. Probiere einen anderen Standort.',
  error_route_balanced_mismatch:
    'Ausgewogen hält beide Hops in einem Land, aber Eingang und Ausgang sind auf verschiedene Länder gesetzt. Gleiche sie an oder stelle einen auf Auto.',
  error_route_cross_same:
    'Länderübergreifend braucht zwei verschiedene Länder, aber Eingang und Ausgang sind gleich. Ändere eins davon oder stelle es auf Auto.',
  error_route_no_city_route_diverse:
    'Keine Route zwischen diesen Städten. Wähle eine andere Stadt, nimm stattdessen das ganze Land oder schalte Knotenvielfalt in den Einstellungen aus.',
  error_route_no_city_route:
    'Keine Route zwischen diesen Städten – sie teilen sich womöglich den einzigen verfügbaren Knoten. Wähle eine andere Stadt oder nimm stattdessen das ganze Land.',
  error_route_no_distinct_network:
    'Keine Route über getrennte Netzwerke verfügbar. Schalte Knotenvielfalt in den Einstellungen aus oder wähle andere Eingangs- und Ausgangsländer.',
  error_multihop_no_exit: 'Multi-Hop braucht ein eigenes Ausgangs-Gateway',
  error_identity_unreadable:
    'Die gesicherte Identität konnte nicht gelesen werden. Versuche es erneut.',
  error_key_checksum: 'Dieser Schlüssel enthält einen Tippfehler. Prüfe ihn Zeichen für Zeichen.',
  error_key_version:
    'Dieser Schlüssel stammt aus einer neueren CumulusVPN-Version. Aktualisiere die App und versuche es dann erneut.',
  error_key_invalid: 'Das sieht nicht nach einem CumulusVPN-Wiederherstellungsschlüssel aus.',
  error_identity_same: 'Das ist bereits die Identität dieses Geräts.',
  error_purchase_unverified:
    'Der Kauf konnte nicht bestätigt werden. Es wird automatisch erneut versucht.',
  error_activation_unreachable:
    'Der Aktivierungsdienst ist nicht erreichbar. Dein Kauf ist sicher; wir versuchen es erneut.',
  error_store_unavailable: 'Der Store ist gerade nicht verfügbar. Bitte versuche es später erneut.',
  error_activation_snag:
    'Bei der Aktivierung hakt es – wir versuchen es automatisch erneut; Premium erscheint in Kürze.',
  error_no_subscription: 'In diesem Store-Konto wurde kein Abo gefunden.',
  error_transfer_failed: 'Das Abo konnte nicht übertragen werden. Bitte versuche es später erneut.',
  error_transfer_recent: 'Dieses Abo wurde kürzlich übertragen. Es kann ab {date} wieder umziehen.',
  common_node_count: {
    one: '{n} Knoten',
    other: '{n} Knoten',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Sehr gut',
  quality_good: 'Gut',
  quality_fair: 'Mittel',
  quality_busy: 'Ausgelastet',
  quality_untested: 'Nicht getestet',
  orb_connected: 'Verbunden',
  orb_connecting: 'Verbinden…',
  orb_reconnecting: 'Wird neu verbunden…',
  orb_disconnecting: 'Trennen…',
  orb_retry: 'Tippen für neuen Versuch',
  orb_tap_to_connect: 'Tippen zum Verbinden',
  tier_premium: 'PREMIUM',
  tier_free: 'KOSTENLOS · 100 KB/s',
  connect_tier_view_plan: 'Deinen Tarif ansehen',
  connect_tier_upgrade: 'Upgrade auf Premium',
  connect_route_entry: 'Eingang {city} · {ip}',
  connect_route_exit: 'Ausgang {city} · {ip}',
  connect_protected: 'Geschützt',
  connect_protected_for: 'Geschützt · {elapsed}',
  connect_split_on: 'Split-Tunneling an',
  connect_finding_servers: 'Schnellste Server werden gesucht…',
  connect_not_connected: 'Nicht verbunden',
  connect_stat_download: 'Download',
  connect_stat_upload: 'Upload',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Datenverbrauch ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Server werden aus dem Flux-Netzwerk aktualisiert…',
  connect_location_auto: 'Automatisch',
  connect_location_choose: 'Standort wählen',
  connect_location_tap_to_pick: 'Tippen, um ein Land zu wählen',
  connect_location_nearest: 'Nächstgelegen: {country}',
  connect_location_summary: '{head} · {ping} ms · {load} % Last · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Trennen…',
  connect_btn_connecting: 'Verbinden…',
  connect_btn_disconnect: 'Trennen',
  connect_btn_reconnect: 'Neu verbinden',
  connect_btn_connect: 'Verbinden',
  connect_mode_fast: 'Schnell',
  connect_mode_multihop: 'Multi-Hop',
  connect_mh_balanced_title: 'Ausgewogen — gleiches Land',
  connect_mh_balanced_sub: 'Eingang ≠ Ausgang, eine Rechtsordnung · ~1,3–1,6× Ping',
  connect_mh_max_title: 'Max. Privatsphäre — länderübergreifend',
  connect_mh_max_sub: 'Zwei Länder, zwei Betreiber · höchster Ping',
  connect_hop_entry: 'Eingang · sieht deine IP',
  connect_hop_exit: 'Ausgang · sieht dein Ziel',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Langsamer – rechne mit etwa doppeltem Ping und geringerer Spitzengeschwindigkeit. Dafür sieht kein einzelner Server, wer du bist und wohin du gehst.',
  connect_ks_title: 'Kill Switch',
  connect_ks_sub_off: 'Blockiert allen Verkehr, falls das VPN abbricht',
  connect_ks_sub_on: 'An – blockiert allen Verkehr, falls das VPN abbricht',
  connect_ks_sub_on_android:
    'An – blockiert allen Verkehr, falls das VPN abbricht. Schalte auch „Verbindungen ohne VPN blockieren“ ein, um geschützt zu bleiben, wenn die App geschlossen ist',
  connect_ks_open_settings: 'VPN-Einstellungen öffnen ›',
  connect_blocked_title: 'Internet vom Kill Switch blockiert',
  connect_blocked_sub:
    'Die VPN-Verbindung ist abgebrochen. Nichts wird außerhalb des VPN gesendet, während CumulusVPN versucht, sich neu zu verbinden.',
  connect_blocked_disconnect: 'Trennen und VPN ausschalten ›',
  connect_upsell: 'Kostenlos · 100 KB/s — <accent>Premium für volle Geschwindigkeit ›</accent>',
  connect_duration_hours: '{h} Std. {m} Min.',
  connect_duration_minutes: '{m} Min. {s} Sek.',
  connect_duration_seconds: '{s} Sek.',
  picker_title: 'Standort wählen',
  picker_done: 'Fertig',
  picker_retest: '↻ Neu testen',
  picker_search_placeholder: '{n} Länder durchsuchen…',
  picker_auto_title: 'Automatisch',
  picker_auto_sub: 'Den nächstgelegenen, am wenigsten ausgelasteten Knoten für mich wählen',
  picker_empty: 'Keine Gateways erreichbar – zum Aktualisieren nach unten ziehen.',
  picker_pin: 'Anheften',
  picker_unpin: 'Loslösen',
  picker_city_count: {
    one: '{n} Stadt',
    other: '{n} Städte',
  },
  picker_any_city: 'Beliebige Stadt',
  picker_any_city_in: 'Beliebige Stadt in {country}',
  picker_whole_country: 'Ganzes Land · bester von {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load} % Last',
  upgrade_title_plan: 'Dein Tarif',
  upgrade_title_upgrade: 'Upgrade auf Premium',
  upgrade_done: 'Fertig',
  upgrade_current_tier: 'Aktueller Tarif',
  upgrade_free_copy:
    'Die kostenlose Version ist auf 100 KB/s begrenzt. Premium schaltet volle Geschwindigkeit auf jedem Gateway frei – ganz ohne Konto.',
  upgrade_status_active: 'Aktiv',
  upgrade_days_left: {
    one: 'Tag übrig',
    other: 'Tage übrig',
  },
  upgrade_active_until: 'Aktiv bis {date}',
  upgrade_full_speed_everywhere: 'Volle Geschwindigkeit auf jedem Server.',
  upgrade_perk_full_speed: '✓ Volle Geschwindigkeit',
  upgrade_perk_every_server: '✓ Alle Server',
  upgrade_perk_split_tunnel: '✓ Split-Tunneling',
  upgrade_paid_once_add_time:
    'Einmal bezahlt – füge unten jederzeit Zeit hinzu; sie wird an dein Enddatum angehängt.',
  upgrade_paid_once: 'Einmal bezahlt – bleibt bis zum obigen Datum aktiv.',
  upgrade_iap_checking: 'Dein Abo wird geprüft…',
  upgrade_iap_renews: 'Verlängert sich automatisch',
  upgrade_iap_cancelled_until: 'Gekündigt – Premium bleibt bis {date}',
  upgrade_iap_cancelled_until_period_end:
    'Gekündigt – Premium bleibt bis zum Ende des bezahlten Zeitraums',
  upgrade_iap_manage: 'Verwalten',
  upgrade_iap_resubscribe: 'Erneut abonnieren',
  upgrade_iap_done:
    'Abonniert – dieses Gerät hat jetzt volle Geschwindigkeit auf jedem Server. Verwalte oder kündige jederzeit in deinem Store-Konto.',
  upgrade_iap_section_renew: 'Automatisch verlängern',
  upgrade_iap_section_subscribe: 'Abonnieren',
  upgrade_iap_renew_note:
    'Dein Premium wurde einmalig bezahlt. Abonniere, damit es automatisch weiterläuft – jede Zahlung hängt ihre Laufzeit an dein aktuelles Enddatum an, sodass nichts verloren geht, was du schon bezahlt hast.',
  upgrade_iap_loading: 'Tarife werden geladen…',
  upgrade_iap_activating:
    'Aktivierung im dezentralen Netzwerk… dieses Gerät bekommt innerhalb einer Minute volle Geschwindigkeit auf jedem Server. Du kannst diesen Bildschirm verlassen.',
  upgrade_iap_pending_store:
    'Warten auf die Freigabe deiner Zahlung durch den Store. Premium wird automatisch aktiviert, sobald sie abgeschlossen ist.',
  upgrade_iap_plan_monthly: 'Monatlich',
  upgrade_iap_plan_annual: 'Jährlich',
  upgrade_iap_unit_month: '/ Monat',
  upgrade_iap_unit_year: '/ Jahr',
  upgrade_iap_save_badge: '{pct} % sparen',
  upgrade_iap_btn_subscribe: 'Abonnieren',
  upgrade_iap_btn_opening: 'Store wird geöffnet…',
  upgrade_iap_note:
    'Verlängert sich automatisch bis zur Kündigung; kündige jederzeit in deinem Store-Konto. Die Zahlung wickelt der Store ab – wir sehen deine Karte nie. Dein Premium gehört zum Schlüssel dieses Geräts, nicht zu einem einzelnen Gerät: Speichere deinen Wiederherstellungsschlüssel (Einstellungen), um es auf jedem Handy, Tablet oder Computer wiederherzustellen – das klappt am besten auf jeweils einem Gerät.',
  upgrade_iap_restore: 'Käufe wiederherstellen',
  upgrade_iap_manage_subscription: 'Abo verwalten',
  upgrade_iap_privacy: 'Datenschutzerklärung',
  upgrade_iap_terms: 'Nutzungsbedingungen',
  upgrade_iap_transfer_copy:
    'Dein Store-Konto hat ein CumulusVPN-Abo, das zu einer anderen Identität gehört – zu diesem Gerät vor der Neuinstallation oder zu einem anderen Handy. Auf dieses Gerät übertragen?',
  upgrade_iap_transfer_note:
    'Der Rest des aktuellen Zeitraums und alle Verlängerungen schalten dann dieses Gerät frei. Die andere Identität behält Premium bis zum Ende ihres aktuellen Zeitraums. Ein Abo lässt sich einmal alle 30 Tage übertragen.',
  upgrade_iap_transfer_btn: 'Hierher übertragen',
  upgrade_iap_transfer_dismiss: 'Später',
  upgrade_iap_offer_ios: 'Hast du einen App-Store-Angebotscode?',
  upgrade_iap_offer_android: 'Hast du einen Google-Play-Promocode?',
  upgrade_iap_offer_redeem: 'Einlösen',
  upgrade_voucher_title: 'Code einlösen',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Einlösen',
  upgrade_voucher_btn_checking: 'Wird geprüft…',
  upgrade_voucher_activating: {
    one: '{n} Tag Premium wird im dezentralen Netzwerk aktiviert – er wird innerhalb einer Minute auf jedem Gateway freigeschaltet.',
    other:
      '{n} Tage Premium werden im dezentralen Netzwerk aktiviert – sie werden innerhalb einer Minute auf jedem Gateway freigeschaltet.',
  },
  upgrade_voucher_error_discount:
    'Das ist ein Rabattcode für Kartenzahlung – löse ihn beim Checkout auf cumulusvpn.com ein.',
  upgrade_voucher_error_expired: 'Dieser Code ist abgelaufen.',
  upgrade_voucher_error_exhausted: 'Dieser Code wurde bereits vollständig eingelöst.',
  upgrade_voucher_error_already_redeemed: 'Dieses Gerät hat diesen Code bereits eingelöst.',
  upgrade_voucher_error_unavailable:
    'Das Einlösen ist kurz nicht verfügbar – versuche es in ein paar Minuten erneut.',
  upgrade_voucher_error_invalid:
    'Dieser Code ist nicht gültig. Prüfe auf Tippfehler und versuche es erneut.',
  upgrade_web_title: 'Auf der Website bezahlen',
  upgrade_web_copy:
    'Mit FLUX oder Karte, dieses Gerät ist schon eingetragen – Premium wird hier automatisch freigeschaltet.',
  upgrade_web_btn_checkout: 'Zum Checkout',
  upgrade_crypto_free_copy:
    'Die kostenlose Version ist auf 100 KB/s begrenzt. Premium schaltet volle Geschwindigkeit auf jedem Gateway frei – ohne Konto, einmalig mit FLUX für 30 Tage bezahlt.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 Tage</unit>',
  upgrade_crypto_title_add: 'Mehr Zeit hinzufügen',
  upgrade_crypto_title_pay: 'Mit FLUX bezahlen',
  upgrade_crypto_qr_label: 'Zahlungs-QR-Code',
  upgrade_crypto_scan_caption: 'Mit Zelcore / SSP Wallet scannen',
  upgrade_crypto_btn_open_wallet: 'In der Wallet öffnen →',
  upgrade_crypto_error_no_wallet:
    'Keine FLUX-Wallet gefunden. Installiere Zelcore oder SSP Wallet, oder scanne den QR-Code / kopiere die Angaben unten.',
  upgrade_crypto_field_amount: 'Betrag',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Zahlungsadresse',
  upgrade_crypto_field_memo: 'Nachricht (erforderlich)',
  upgrade_crypto_how_title: 'So funktioniert’s',
  upgrade_crypto_step_1:
    'Tippe auf „In der Wallet öffnen“ (oder scanne den QR-Code) – deine FLUX-Wallet öffnet sich mit Betrag, Adresse und Nachricht bereits ausgefüllt.',
  upgrade_crypto_step_2:
    'Sende die Überweisung. Die Nachricht verknüpft sie mit diesem Gerät – entferne sie nicht.',
  upgrade_crypto_step_3_add:
    'Innerhalb von ~1 Minute kommen weitere 30 Tage zu deinem aktuellen Ablaufdatum hinzu, auf allen Gateways gleichzeitig.',
  upgrade_crypto_step_3_unlock:
    'Dieses Gerät wird innerhalb von ~1 Minute automatisch freigeschaltet, auf allen Gateways gleichzeitig.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Im Voraus zahlen: </lead>sende ein Vielfaches des Betrags, um entsprechend viele Monate auf einmal hinzuzufügen – z. B. {total} FLUX = {n} Monat. Zusätzliche Monate stapeln sich (bis zu 24), du kannst also jederzeit aufstocken.',
    other:
      '<lead>Im Voraus zahlen: </lead>sende ein Vielfaches des Betrags, um entsprechend viele Monate auf einmal hinzuzufügen – z. B. {total} FLUX = {n} Monate. Zusätzliche Monate stapeln sich (bis zu 24), du kannst also jederzeit aufstocken.',
  },
  upgrade_crypto_note:
    'Die Zahlung wird auf der Flux-Blockchain verifiziert und an den Schlüssel dieses Geräts gebunden – wir sehen nie, wer du bist, und du musst kein Konto anlegen. Halte ein Feld gedrückt, um es zu kopieren.',
  transfer_notice_title: 'Speichere deinen Wiederherstellungsschlüssel',
  transfer_notice_body:
    'Dein Premium gehört zur Identität dieses Geräts. Mit ihrem Wiederherstellungsschlüssel holst du es nach einer Neuinstallation der App oder auf einem neuen Handy zurück. Ein Passwortmanager ist ein guter Ort dafür.',
  transfer_notice_show_key: 'Wiederherstellungsschlüssel anzeigen',
  transfer_notice_dismiss: 'Später',
  settings_title: 'Einstellungen',
  settings_done: 'Fertig',
  settings_section_plan: 'Tarif',
  settings_plan_manage_label: 'Deinen Premium-Tarif verwalten',
  settings_plan_upgrade_label: 'Upgrade auf Premium',
  settings_plan_limited_upgrade: 'Auf 100 KB/s begrenzt – tippen zum Upgraden',
  settings_plan_limited: 'Auf 100 KB/s begrenzt',
  settings_plan_active_until: {
    one: 'Aktiv bis {date} · noch {n} Tag',
    other: 'Aktiv bis {date} · noch {n} Tage',
  },
  settings_plan_full_speed: 'Volle Geschwindigkeit auf jedem Gateway',
  settings_section_connection: 'Verbindung',
  settings_autoconnect_title: 'Beim Start verbinden',
  settings_autoconnect_sub: 'Automatisch verbinden, wenn die App geöffnet wird',
  settings_killswitch_title: 'Kill Switch',
  settings_killswitch_sub: 'Allen Verkehr blockieren, falls das VPN abbricht',
  settings_stealth_title: 'Stealth-Modus',
  settings_stealth_sub: 'Tarnt VPN-Verkehr, um Sperren zu umgehen. Langsamer.',
  settings_diversity_title: 'Knotenvielfalt',
  settings_diversity_sub: 'Multi-Hop-Eingang und -Ausgang in verschiedene Netzwerke zwingen',
  settings_diversity_sub_locked:
    'Multi-Hop-Eingang und -Ausgang in verschiedene Netzwerke zwingen – zum Ändern Verbindung trennen',
  settings_notif_title: 'Details in der Mitteilung',
  settings_notif_sub: 'Die verbundene Route in der dauerhaften VPN-Mitteilung anzeigen',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split-Tunneling',
  settings_section_identity: 'Deine Identität',
  settings_section_language: 'Sprache',
  settings_language_phone: 'Sprache des Telefons',
  settings_language_ios_sub: 'In den Einstellungen ändern',
  settings_language_restart: 'Starte CumulusVPN neu, um die Leserichtung zu wechseln.',
  settings_section_privacy: 'Datenschutz & Support',
  settings_privacy_data_label: 'Welche Daten CumulusVPN erhebt und wie sie verwendet werden',
  settings_privacy_data: 'Welche Daten wir erheben',
  settings_privacy_policy: 'Datenschutzerklärung',
  settings_terms: 'Nutzungsbedingungen',
  settings_support: 'Hilfe',
  settings_section_about: 'Über',
  settings_version: 'Version',
  settings_device_code: 'Gerätecode',
  settings_device_code_copy_label: 'Gerätecode kopieren',
  settings_copy: 'Kopieren',
  settings_copied: 'Kopiert',
  settings_directory_key: 'Vertrauensschlüssel des Verzeichnisses',
  settings_footer:
    'Dezentrales WireGuard-VPN auf Flux Cloud. Keine Logs; dein Schlüssel bleibt auf diesem Gerät, in seinem verschlüsselten Backup, solange es an ist, und in jedem Wiederherstellungsschlüssel, den du speicherst.',
  flux_powered_by_label: 'Powered by Flux — öffnet runonflux.com',
  dns_default: 'Standard',
  dns_blurb_cloudflare: 'Schnell, ohne Filter',
  dns_blurb_google: 'Ohne Filter',
  dns_blurb_quad9: 'Blockiert bekannte schädliche Websites',
  dns_blurb_dns4eu: 'Aus der EU, blockiert Malware und Phishing',
  dns_blurb_adguard: 'Blockiert Werbung und Tracker',
  dns_blurb_family: 'Blockiert Malware und Inhalte für Erwachsene',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, Standard. {blurb}',
  dns_privacy_note:
    'Deine DNS-Anfragen laufen durch das VPN zum Anbieter deiner Wahl. Er sieht die Adresse des VPN-Servers, nie deine.',
  dns_reconnect_note: 'Eine Änderung verbindet das VPN neu.',
  split_mode_off: 'Aus',
  split_mode_exclude: 'Liste ausschließen',
  split_mode_include: 'Nur diese',
  split_premium_upsell:
    'Split-Tunneling ist eine Premium-Funktion – mach ein Upgrade, um nur den Verkehr deiner Wahl durchs VPN zu leiten.',
  split_warn_exclude_device:
    'Ausgeschlossener Verkehr verlässt dieses Gerät ungeschützt und zeigt deine echte IP-Adresse.',
  split_warn_include:
    'Nur die aufgeführten Ziele sind geschützt — alles andere zeigt deine echte IP-Adresse.',
  split_ios_kill_switch:
    'Der Kill Switch leitet allen Verkehr durchs VPN, daher gelten diese Regeln nicht, solange er an ist. Schalte den Kill Switch aus, um Split-Tunneling zu nutzen.',
  split_lan_label: 'Zugriff aufs lokale Netzwerk erlauben (Drucker, NAS, Casting)',
  split_ios_no_apps:
    'Regeln pro App gibt es auf iPhone und iPad nicht – Apple erlaubt VPN-Routing pro App nur auf Geräten, die von einer Organisation verwaltet werden. Die IP-Regeln unten funktionieren ganz normal.',
  split_app_remove_label: 'App-Regel {label} entfernen',
  split_exclude_app: 'App ausschließen…',
  split_add_app: 'App hinzufügen…',
  split_cidr_placeholder: 'z. B. 192.168.0.0/16 oder 203.0.113.7',
  split_cidr_aria: 'IP-Adresse oder CIDR-Bereich',
  split_add: 'Hinzufügen',
  split_rules_none: 'Noch keine IP-Regeln – füge oben einen Bereich hinzu.',
  split_remove_aria: 'Regel {value} entfernen',
  split_rules_apply_next: 'Die Regeln gelten ab der nächsten Verbindung.',
  split_rules_apply_now: 'Die Regeln gelten, sobald du dich verbindest.',
  split_picker_title: 'App wählen',
  split_picker_done: 'Fertig',
  split_picker_search: 'Apps durchsuchen',
  split_picker_failed: 'Die App-Liste konnte nicht geladen werden.',
  split_picker_loading: 'Apps werden geladen…',
  split_picker_empty: 'Keine App passt zu deiner Suche.',
  identity_welcome_back:
    'Willkommen zurück – diese Identität wurde aus dem Backup wiederhergestellt.',
  identity_title: 'Identität sichern',
  identity_backup_off:
    'Aus. Wenn du die App löschst, ist diese Identität weg – außer du hast den Wiederherstellungsschlüssel gespeichert.',
  identity_backup_cloud:
    'Bei Google gesichert, Ende-zu-Ende-verschlüsselt mit deiner Displaysperre. Nach einer Neuinstallation oder auf einem neuen Handy ist sie wieder da.',
  identity_backup_keychain:
    'Im Schlüsselbund dieses iPhones gespeichert – nach Löschen und Neuinstallieren der App ist sie wieder da.',
  identity_backup_device_android:
    'Bleibt bei Neuinstallationen auf diesem Handy erhalten, solange das Google-Backup an ist. Richte eine Displaysperre ein, um sie zusätzlich Ende-zu-Ende-verschlüsselt bei Google zu sichern.',
  identity_backup_unavailable:
    'Auf diesem Handy nicht verfügbar (dafür sind die Google Play-Dienste nötig). Speichere stattdessen deinen Wiederherstellungsschlüssel.',
  identity_backup_paused: 'Pausiert: Das Backup enthält eine andere Identität (unten).',
  identity_backup_unconfirmed:
    'Das Backup konnte gerade nicht bestätigt werden. Beim nächsten Start wird es erneut versucht.',
  identity_other_warn:
    'Das Backup enthält eine andere Identität ({other}). Wenn du für diese bezahlt hast, wechsle zu ihr.',
  identity_other_warn_with_current:
    'Das Backup enthält eine andere Identität ({other}) als dieses Gerät ({current}). Wenn du für diese bezahlt hast, wechsle zu ihr.',
  identity_switch_to_it: 'Zu ihr wechseln',
  identity_keep_this: 'Diese behalten',
  identity_show_key: 'Wiederherstellungsschlüssel anzeigen',
  identity_hide_key: 'Wiederherstellungsschlüssel ausblenden',
  identity_key_keep_private:
    'Wer diesen Schlüssel hat, bekommt diese Identität und ihr Premium. Halte ihn geheim – ein Passwortmanager ist ein guter Ort dafür. Stelle ihn auf jedem Handy, Tablet oder Computer wieder her; das klappt am besten auf jeweils einem Gerät oder auf Geräten, die mit verschiedenen Ländern verbunden sind.',
  identity_save_share: 'Speichern oder teilen…',
  identity_restore_open: 'Aus Wiederherstellungsschlüssel wiederherstellen',
  identity_restore_close: 'Wiederherstellen abbrechen',
  identity_key_label: 'Wiederherstellungsschlüssel',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Wiederherstellen',
  identity_restoring: 'Wird wiederhergestellt…',
  identity_cancel: 'Abbrechen',
  identity_off_title: 'Backup ausschalten?',
  identity_off_body:
    'Dadurch wird das Backup gelöscht. Löschst du danach die App, lässt sich diese Identität – samt Premium darauf – nicht zurückholen, außer du hast den Wiederherstellungsschlüssel gespeichert.',
  identity_off_action: 'Ausschalten',
  identity_restore_title: 'Diese Identität wiederherstellen?',
  identity_restore_body: 'Dieses Gerät wechselt zur Identität {next}, und das VPN wird getrennt.',
  identity_restore_body_with_current:
    'Dieses Gerät wechselt zur Identität {next}, und das VPN wird getrennt. Premium, das für die aktuelle Identität ({current}) bezahlt wurde, bleibt bei ihr – speichere vorher ihren Wiederherstellungsschlüssel, falls sie welches hat.',
  identity_restored_ok:
    'Wiederhergestellt. Premium dieser Identität erscheint innerhalb einer Minute.',
  identity_switch_title: 'Identität wechseln?',
  identity_switch_body:
    'Dieses Gerät wechselt zur gesicherten Identität {other}, und das VPN wird getrennt.',
  identity_switch_body_with_current:
    'Dieses Gerät wechselt zur gesicherten Identität {other}, und das VPN wird getrennt. Speichere vorher den Wiederherstellungsschlüssel der aktuellen ({current}), falls sie Premium hat.',
  identity_switch_action: 'Wechseln',
  identity_switched_ok: 'Gewechselt. Premium dieser Identität erscheint innerhalb einer Minute.',
  identity_replace_title: 'Backup ersetzen?',
  identity_replace_body:
    'Die gesicherte Identität {other} wird nicht mehr gesichert. Premium darauf geht verloren, außer du hast ihren Wiederherstellungsschlüssel.',
  identity_replace_action: 'Ersetzen',
  identity_replaced_ok: 'Diese Identität ist jetzt im Backup.',
  disclosure_title: 'Bevor du dich verbindest',
  disclosure_done: 'Fertig',
  disclosure_lede:
    'CumulusVPN ist ein dezentrales VPN. Hier steht genau, was erhoben wird und wie es verwendet wird – vollständig, bevor du den Dienst nutzt.',
  disclosure_collect_title: 'Was wir erheben',
  disclosure_collect_1: 'Keine Aktivitäts-, Verkehrs-, DNS- oder Verbindungs-Logs. Niemals.',
  disclosure_collect_2:
    'Kein Konto, keine E-Mail-Adresse, keine Telefonnummer nötig – deine Identität ist nur ein Schlüssel.',
  disclosure_collect_3:
    'Diese App enthält keine Analyse-, Werbe- oder Tracking-SDKs von Drittanbietern.',
  disclosure_device_title: 'Was auf diesem Gerät bleibt',
  disclosure_device_1:
    'Dein WireGuard-Schlüsselpaar wird auf diesem Gerät erzeugt. Der private Schlüssel wird nie an uns oder an ein Gateway gesendet.',
  disclosure_device_backup_ios:
    'Eine Kopie des Schlüssels liegt im Schlüsselbund dieses iPhones, sodass deine Identität und dein Tarif erhalten bleiben, wenn du die App löschst und neu installierst. Du kannst das in den Einstellungen ausschalten.',
  disclosure_device_backup_android:
    'Eine Kopie des Schlüssels wird in Googles Block Store gesichert – Ende-zu-Ende-verschlüsselt mit deiner Displaysperre, sodass weder Google noch wir sie lesen können –, damit deine Identität und dein Tarif bei einer Neuinstallation oder einem neuen Handy erhalten bleiben. Du kannst das in den Einstellungen ausschalten.',
  disclosure_device_3:
    'Deine Einstellungen, Lieblingsländer und eine zwischengespeicherte Gateway-Liste werden nur lokal gespeichert.',
  disclosure_gateway_title: 'Was ein Gateway zwangsläufig sieht',
  disclosure_gateway_1:
    'Deine IP-Adresse und verschlüsselte Pakete – das ist unvermeidlich, so wird der Verkehr zu dir geleitet.',
  disclosure_gateway_2:
    'Sie werden nur für deine Sitzung verwendet und nach deren Ende nicht aufbewahrt.',
  disclosure_gateway_3:
    'Gateways werden von unabhängigen Flux-Knotenbetreibern betrieben, nicht von uns.',
  disclosure_plan_title: 'Dein Tarif',
  disclosure_plan_1:
    'Premium ist optional. Wenn du in der App abonnierst, wickelt der App-Store deines Geräts die Zahlung komplett ab – wir sehen nie deine Karte oder deine Identität, nur die Bestätigung, die Premium freischaltet.',
  disclosure_plan_2:
    'Dein Tarif wird allein anhand deines öffentlichen Schlüssels geprüft – kein Konto, keine E-Mail, keine gespeicherten persönlichen Daten.',
  disclosure_privacy_link: 'Vollständige Datenschutzerklärung lesen',
  disclosure_continue: 'Weiter',
  disclosure_continue_label: 'Weiter zu CumulusVPN',
};

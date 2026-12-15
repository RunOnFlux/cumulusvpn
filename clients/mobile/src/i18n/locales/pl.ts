/**
 * Polski (Polish).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const pl: Catalog = {
  common_loading: 'Wczytywanie…',
  boot_connecting: 'Łączenie ze zdecentralizowaną siecią Flux…',
  error_connect_failed: 'Nie udało się połączyć.',
  error_boot_failed: 'Nie udało się wczytać lokalizacji. Sprawdź połączenie z internetem.',
  error_disconnect_failed: 'Nie udało się rozłączyć.',
  error_purchase_failed: 'Zakup nie został zrealizowany.',
  error_restore_failed: 'Nie udało się przywrócić zakupu.',
  error_identity_failed: 'Nie udało się zmienić tożsamości.',
  error_identity_replace_failed: 'Nie udało się zastąpić kopii zapasowej.',
  error_split_invalid: 'Nieprawidłowy adres IP lub zakres CIDR.',
  error_killswitch_blocked:
    'Kill switch jest włączony: cały ruch internetowy jest blokowany, dopóki VPN nie połączy się ponownie. Rozłącz, aby go wyłączyć.',
  error_connect_timeout: 'Przekroczono limit czasu połączenia. Wybierz inną lokalizację.',
  error_vpn_permission: 'Do połączenia potrzebne jest uprawnienie VPN.',
  error_no_gateways: 'Brak dostępnych bramek',
  error_chain_none_connected:
    'Wypróbowano {chain} — z żadną nie udało się połączyć. Wybierz inną lokalizację.',
  error_route_balanced_mismatch:
    'Tryb zrównoważony utrzymuje oba przeskoki w jednym kraju, ale wejście i wyjście ustawiono na różne kraje. Wybierz ten sam kraj albo ustaw jeden z nich na Auto.',
  error_route_cross_same:
    'Tryb między jurysdykcjami wymaga dwóch różnych krajów, ale wejście i wyjście są w tym samym kraju. Zmień jeden z nich albo ustaw go na Auto.',
  error_route_no_city_route_diverse:
    'Brak trasy między tymi miastami. Wybierz inne miasto, wybierz zamiast tego cały kraj albo wyłącz Różnorodność węzłów w Ustawieniach.',
  error_route_no_city_route:
    'Brak trasy między tymi miastami — mogą korzystać z jedynego dostępnego węzła. Wybierz inne miasto albo zamiast tego cały kraj.',
  error_route_no_distinct_network:
    'Brak trasy przez różne sieci. Wyłącz Różnorodność węzłów w Ustawieniach albo wybierz inne kraje wejścia i wyjścia.',
  error_multihop_no_exit: 'Multi-hop wymaga osobnej bramki wyjściowej',
  error_identity_unreadable:
    'Nie udało się odczytać tożsamości z kopii zapasowej. Spróbuj ponownie.',
  error_key_checksum: 'W tym kluczu jest literówka. Sprawdź go znak po znaku.',
  error_key_version:
    'Ten klucz pochodzi z nowszej wersji CumulusVPN. Zaktualizuj aplikację i spróbuj ponownie.',
  error_key_invalid: 'To nie wygląda na klucz odzyskiwania CumulusVPN.',
  error_identity_same: 'To już jest tożsamość tego urządzenia.',
  error_purchase_unverified: 'Nie udało się zweryfikować zakupu. Ponowimy próbę automatycznie.',
  error_activation_unreachable:
    'Brak połączenia z usługą aktywacji. Twój zakup jest bezpieczny – spróbujemy ponownie.',
  error_store_unavailable: 'Sklep jest teraz niedostępny. Spróbuj ponownie później.',
  error_activation_snag:
    'Aktywacja napotkała problem – ponawiamy automatycznie, a Premium wkrótce się pojawi.',
  error_no_subscription: 'Na tym koncie sklepu nie znaleziono subskrypcji.',
  error_transfer_failed: 'Nie udało się przenieść subskrypcji. Spróbuj ponownie później.',
  error_transfer_recent:
    'Ta subskrypcja została niedawno przeniesiona. Ponownie będzie można ją przenieść {date}.',
  common_node_count: {
    one: '{n} węzeł',
    few: '{n} węzły',
    many: '{n} węzłów',
    other: '{n} węzła',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Świetnie',
  quality_good: 'Dobrze',
  quality_fair: 'Średnio',
  quality_busy: 'Duże obciążenie',
  quality_untested: 'Bez testu',
  orb_connected: 'Połączono',
  orb_connecting: 'Łączenie…',
  orb_reconnecting: 'Ponowne łączenie…',
  orb_disconnecting: 'Rozłączanie…',
  orb_retry: 'Dotknij, aby spróbować ponownie',
  orb_tap_to_connect: 'Dotknij, aby połączyć',
  tier_premium: 'PREMIUM',
  tier_free: 'DARMOWY · 100 KB/s',
  connect_tier_view_plan: 'Zobacz swój plan',
  connect_tier_upgrade: 'Przejdź na Premium',
  connect_route_entry: 'Wejście {city} · {ip}',
  connect_route_exit: 'Wyjście {city} · {ip}',
  connect_protected: 'Ochrona włączona',
  connect_protected_for: 'Ochrona włączona · {elapsed}',
  connect_split_on: 'Split tunneling włączony',
  connect_finding_servers: 'Szukanie najszybszych serwerów…',
  connect_not_connected: 'Nie połączono',
  connect_stat_download: 'Pobieranie',
  connect_stat_upload: 'Wysyłanie',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Zużycie danych ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Aktualizowanie serwerów z sieci Flux…',
  connect_location_auto: 'Automatycznie',
  connect_location_choose: 'Wybierz lokalizację',
  connect_location_tap_to_pick: 'Dotknij, aby wybrać kraj',
  connect_location_nearest: 'Najbliżej: {country}',
  connect_location_summary: '{head} · {ping} ms · obciążenie {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Rozłączanie…',
  connect_btn_connecting: 'Łączenie…',
  connect_btn_disconnect: 'Rozłącz',
  connect_btn_reconnect: 'Połącz ponownie',
  connect_btn_connect: 'Połącz',
  connect_mode_fast: 'Szybki',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Zrównoważony — ten sam kraj',
  connect_mh_balanced_sub: 'Wejście ≠ wyjście, jedna jurysdykcja · ~1,3–1,6× ping',
  connect_mh_max_title: 'Maksymalna prywatność — między jurysdykcjami',
  connect_mh_max_sub: 'Dwa kraje, dwóch operatorów · najwyższy ping',
  connect_hop_entry: 'Wejście · widzi twój IP',
  connect_hop_exit: 'Wyjście · widzi twój cel',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Wolniej — licz się z mniej więcej dwukrotnie wyższym pingiem i niższą prędkością maksymalną. W zamian żaden pojedynczy serwer nie widzi jednocześnie, kim jesteś i dokąd się łączysz.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Blokuje cały ruch, jeśli VPN się rozłączy',
  connect_ks_sub_on: 'Włączony — blokuje cały ruch, jeśli VPN się rozłączy',
  connect_ks_sub_on_android:
    'Włączony — blokuje cały ruch, jeśli VPN się rozłączy. Włącz też „Blokuj połączenia bez VPN”, aby ochrona działała także wtedy, gdy aplikacja jest zamknięta',
  connect_ks_open_settings: 'Otwórz ustawienia VPN ›',
  connect_blocked_title: 'Internet zablokowany przez kill switch',
  connect_blocked_sub:
    'Połączenie VPN zostało przerwane. Nic nie jest wysyłane poza VPN, dopóki CumulusVPN próbuje połączyć się ponownie.',
  connect_blocked_disconnect: 'Rozłącz i wyłącz VPN ›',
  connect_upsell:
    'Darmowy · 100 KB/s — <accent>Przejdź na Premium, by mieć pełną prędkość ›</accent>',
  connect_duration_hours: '{h} godz. {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Wybierz lokalizację',
  picker_done: 'Gotowe',
  picker_retest: '↻ Testuj ponownie',
  picker_search_placeholder: 'Szukaj wśród {n} krajów…',
  picker_auto_title: 'Automatycznie',
  picker_auto_sub: 'Wybierz za mnie najbliższy, najmniej obciążony węzeł',
  picker_empty: 'Brak dostępnych bramek — przeciągnij w dół, aby odświeżyć.',
  picker_pin: 'Przypnij',
  picker_unpin: 'Odepnij',
  picker_city_count: {
    one: '{n} miasto',
    few: '{n} miasta',
    many: '{n} miast',
    other: '{n} miasta',
  },
  picker_any_city: 'Dowolne miasto',
  picker_any_city_in: 'Dowolne miasto: {country}',
  picker_whole_country: 'Cały kraj · najlepszy węzeł ({nodes})',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · obciążenie {load}%',
  upgrade_title_plan: 'Twój plan',
  upgrade_title_upgrade: 'Przejdź na Premium',
  upgrade_done: 'Gotowe',
  upgrade_current_tier: 'Obecny poziom',
  upgrade_free_copy:
    'Wersja darmowa jest ograniczona do 100 KB/s. Premium odblokowuje pełną prędkość na każdej bramce — bez zakładania konta.',
  upgrade_status_active: 'Aktywny',
  upgrade_days_left: {
    one: 'dzień do końca',
    few: 'dni do końca',
    many: 'dni do końca',
    other: 'dnia do końca',
  },
  upgrade_active_until: 'Aktywny do {date}',
  upgrade_full_speed_everywhere: 'Pełna prędkość na każdym serwerze.',
  upgrade_perk_full_speed: '✓ Pełna prędkość',
  upgrade_perk_every_server: '✓ Każdy serwer',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Płatność jednorazowa — w dowolnym momencie możesz dodać czas poniżej; zostanie doliczony do daty zakończenia.',
  upgrade_paid_once: 'Płatność jednorazowa — plan jest aktywny do powyższej daty.',
  upgrade_iap_checking: 'Sprawdzanie subskrypcji…',
  upgrade_iap_renews: 'Odnawia się automatycznie',
  upgrade_iap_cancelled_until: 'Anulowano — Premium działa do {date}',
  upgrade_iap_cancelled_until_period_end: 'Anulowano — Premium działa do końca opłaconego okresu',
  upgrade_iap_manage: 'Zarządzaj',
  upgrade_iap_resubscribe: 'Odnów subskrypcję',
  upgrade_iap_done:
    'Subskrypcja aktywna — to urządzenie ma teraz pełną prędkość na każdym serwerze. Zarządzaj nią lub anuluj w dowolnym momencie na koncie w sklepie.',
  upgrade_iap_section_renew: 'Odnawiaj automatycznie',
  upgrade_iap_section_subscribe: 'Subskrybuj',
  upgrade_iap_renew_note:
    'Twoje Premium zostało opłacone jednorazowo. Wykup subskrypcję, aby przedłużało się automatycznie — każda płatność dodaje swój czas po obecnej dacie zakończenia, więc nic, za co już zapłacono, nie przepada.',
  upgrade_iap_loading: 'Wczytywanie planów…',
  upgrade_iap_activating:
    'Aktywacja w zdecentralizowanej sieci… w ciągu minuty to urządzenie odblokuje pełną prędkość na każdym serwerze. Możesz opuścić ten ekran.',
  upgrade_iap_pending_store:
    'Czekamy, aż sklep zatwierdzi płatność. Premium aktywuje się automatycznie, gdy się zakończy.',
  upgrade_iap_plan_monthly: 'Miesięczny',
  upgrade_iap_plan_annual: 'Roczny',
  upgrade_iap_unit_month: '/ mies.',
  upgrade_iap_unit_year: '/ rok',
  upgrade_iap_save_badge: 'Oszczędź {pct}%',
  upgrade_iap_btn_subscribe: 'Subskrybuj',
  upgrade_iap_btn_opening: 'Otwieranie sklepu…',
  upgrade_iap_note:
    'Odnawia się automatycznie do czasu anulowania; anuluj w dowolnym momencie na koncie w sklepie. Płatność obsługuje sklep — nigdy nie widzimy twojej karty. Premium należy do klucza tego urządzenia, a nie do jednego urządzenia: zapisz klucz odzyskiwania (Ustawienia), aby przywrócić je na dowolnym telefonie, tablecie lub komputerze — najlepiej działa na jednym urządzeniu naraz.',
  upgrade_iap_restore: 'Przywróć zakupy',
  upgrade_iap_manage_subscription: 'Zarządzaj subskrypcją',
  upgrade_iap_privacy: 'Polityka prywatności',
  upgrade_iap_terms: 'Warunki korzystania',
  upgrade_iap_transfer_copy:
    'Na twoim koncie w sklepie jest subskrypcja CumulusVPN należąca do innej tożsamości — tego urządzenia sprzed ponownej instalacji albo innego telefonu. Przenieść ją na to urządzenie?',
  upgrade_iap_transfer_note:
    'Pozostała część bieżącego okresu i wszystkie odnowienia odblokują wtedy to urządzenie. Druga tożsamość zachowa Premium do końca swojego bieżącego okresu. Subskrypcję można przenieść raz na 30 dni.',
  upgrade_iap_transfer_btn: 'Przenieś tutaj',
  upgrade_iap_transfer_dismiss: 'Nie teraz',
  upgrade_iap_offer_ios: 'Masz kod oferty z App Store?',
  upgrade_iap_offer_android: 'Masz kod promocyjny Google Play?',
  upgrade_iap_offer_redeem: 'Zrealizuj go',
  upgrade_voucher_title: 'Zrealizuj kod',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Wykorzystaj',
  upgrade_voucher_btn_checking: 'Sprawdzanie…',
  upgrade_voucher_activating: {
    one: 'Aktywujemy {n} dzień Premium w zdecentralizowanej sieci — w ciągu minuty zadziała na każdej bramce.',
    few: 'Aktywujemy {n} dni Premium w zdecentralizowanej sieci — w ciągu minuty zadziała na każdej bramce.',
    many: 'Aktywujemy {n} dni Premium w zdecentralizowanej sieci — w ciągu minuty zadziała na każdej bramce.',
    other:
      'Aktywujemy {n} dnia Premium w zdecentralizowanej sieci — w ciągu minuty zadziała na każdej bramce.',
  },
  upgrade_voucher_error_discount:
    'To kod rabatowy na płatność kartą — użyj go przy kasie na cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Ten kod wygasł.',
  upgrade_voucher_error_exhausted: 'Ten kod został już w pełni wykorzystany.',
  upgrade_voucher_error_already_redeemed: 'To urządzenie już zrealizowało ten kod.',
  upgrade_voucher_error_unavailable:
    'Realizacja kodów jest chwilowo niedostępna — spróbuj ponownie za kilka minut.',
  upgrade_voucher_error_invalid:
    'Ten kod jest nieprawidłowy. Sprawdź, czy nie ma literówek, i spróbuj ponownie.',
  upgrade_web_title: 'Zapłać na stronie',
  upgrade_web_copy:
    'FLUX lub karta, z tym urządzeniem już wpisanym — Premium odblokuje się tutaj automatycznie.',
  upgrade_web_btn_checkout: 'Przejdź do płatności',
  upgrade_crypto_free_copy:
    'Wersja darmowa jest ograniczona do 100 KB/s. Premium odblokowuje pełną prędkość na każdej bramce — bez konta, jednorazowa płatność w FLUX za 30 dni.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 dni</unit>',
  upgrade_crypto_title_add: 'Dodaj więcej czasu',
  upgrade_crypto_title_pay: 'Zapłać w FLUX',
  upgrade_crypto_qr_label: 'Kod QR płatności',
  upgrade_crypto_scan_caption: 'Zeskanuj Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Otwórz w portfelu →',
  upgrade_crypto_error_no_wallet:
    'Nie znaleziono portfela FLUX. Zainstaluj Zelcore lub SSP Wallet albo zeskanuj kod QR / skopiuj dane poniżej.',
  upgrade_crypto_field_amount: 'Kwota',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Adres odbiorcy',
  upgrade_crypto_field_memo: 'Wiadomość (wymagana)',
  upgrade_crypto_how_title: 'Jak to działa',
  upgrade_crypto_step_1:
    'Dotknij „Otwórz w portfelu” (lub zeskanuj kod QR) — portfel FLUX otworzy się z wpisaną kwotą, adresem i wiadomością.',
  upgrade_crypto_step_2:
    'Wyślij przelew. To wiadomość wiąże go z tym urządzeniem — nie usuwaj jej.',
  upgrade_crypto_step_3_add:
    'Kolejne 30 dni zostanie doliczone do obecnej daty wygaśnięcia w ciągu ~1 minuty, na wszystkich bramkach naraz.',
  upgrade_crypto_step_3_unlock:
    'To urządzenie odblokuje się automatycznie w ciągu ~1 minuty, na wszystkich bramkach naraz.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Zapłać z góry: </lead>wyślij wielokrotność kwoty, aby dodać odpowiednio więcej miesięcy naraz — np. {total} FLUX = {n} miesiąc. Dodatkowe miesiące się kumulują (do 24), więc możesz doładować w dowolnym momencie.',
    few: '<lead>Zapłać z góry: </lead>wyślij wielokrotność kwoty, aby dodać odpowiednio więcej miesięcy naraz — np. {total} FLUX = {n} miesiące. Dodatkowe miesiące się kumulują (do 24), więc możesz doładować w dowolnym momencie.',
    many: '<lead>Zapłać z góry: </lead>wyślij wielokrotność kwoty, aby dodać odpowiednio więcej miesięcy naraz — np. {total} FLUX = {n} miesięcy. Dodatkowe miesiące się kumulują (do 24), więc możesz doładować w dowolnym momencie.',
    other:
      '<lead>Zapłać z góry: </lead>wyślij wielokrotność kwoty, aby dodać odpowiednio więcej miesięcy naraz — np. {total} FLUX = {n} miesiąca. Dodatkowe miesiące się kumulują (do 24), więc możesz doładować w dowolnym momencie.',
  },
  upgrade_crypto_note:
    'Płatność jest weryfikowana w blockchainie Flux i powiązana z kluczem tego urządzenia — nigdy nie wiemy, kim jesteś, i nie trzeba zakładać konta. Przytrzymaj dowolne pole, aby je skopiować.',
  transfer_notice_title: 'Zapisz klucz odzyskiwania',
  transfer_notice_body:
    'Twoje Premium należy do tożsamości tego urządzenia. Dzięki kluczowi odzyskiwania odzyskasz je po ponownej instalacji aplikacji lub na nowym telefonie. Menedżer haseł to dobre miejsce, by go przechowywać.',
  transfer_notice_show_key: 'Pokaż klucz odzyskiwania',
  transfer_notice_dismiss: 'Nie teraz',
  settings_title: 'Ustawienia',
  settings_done: 'Gotowe',
  settings_section_plan: 'Plan',
  settings_plan_manage_label: 'Zarządzaj planem Premium',
  settings_plan_upgrade_label: 'Przejdź na Premium',
  settings_plan_limited_upgrade: 'Ograniczenie do 100 KB/s — dotknij, aby przejść na Premium',
  settings_plan_limited: 'Ograniczenie do 100 KB/s',
  settings_plan_active_until: {
    one: 'Aktywny do {date} · jeszcze {n} dzień',
    few: 'Aktywny do {date} · jeszcze {n} dni',
    many: 'Aktywny do {date} · jeszcze {n} dni',
    other: 'Aktywny do {date} · jeszcze {n} dnia',
  },
  settings_plan_full_speed: 'Pełna prędkość na każdej bramce',
  settings_section_connection: 'Połączenie',
  settings_autoconnect_title: 'Łącz automatycznie po uruchomieniu',
  settings_autoconnect_sub: 'Łącz automatycznie, gdy aplikacja się otwiera',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Blokuj cały ruch, jeśli VPN się rozłączy',
  settings_stealth_title: 'Tryb Stealth',
  settings_stealth_sub: 'Maskuje ruch VPN, by ominąć blokady. Wolniejszy.',
  settings_diversity_title: 'Różnorodność węzłów',
  settings_diversity_sub: 'Wymuś różne sieci dla wejścia i wyjścia multi-hop',
  settings_diversity_sub_locked:
    'Wymuś różne sieci dla wejścia i wyjścia multi-hop — rozłącz, aby zmienić',
  settings_notif_title: 'Szczegóły w powiadomieniu',
  settings_notif_sub: 'Pokazuj połączoną trasę w stałym powiadomieniu VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Twoja tożsamość',
  settings_section_language: 'Język',
  settings_language_phone: 'Język telefonu',
  settings_language_ios_sub: 'Zmień w Ustawieniach',
  settings_language_restart: 'Uruchom ponownie CumulusVPN, aby zmienić kierunek układu.',
  settings_section_privacy: 'Prywatność i pomoc',
  settings_privacy_data_label: 'Jakie dane zbiera CumulusVPN i jak są wykorzystywane',
  settings_privacy_data: 'Jakie dane zbieramy',
  settings_privacy_policy: 'Polityka prywatności',
  settings_terms: 'Regulamin usługi',
  settings_support: 'Pomoc',
  settings_section_about: 'Informacje',
  settings_version: 'Wersja',
  settings_device_code: 'Kod urządzenia',
  settings_device_code_copy_label: 'Kopiuj kod urządzenia',
  settings_copy: 'Kopiuj',
  settings_copied: 'Skopiowano',
  settings_directory_key: 'Klucz zaufania katalogu',
  settings_footer:
    'Zdecentralizowany VPN WireGuard w Flux Cloud. Bez logów; twój klucz pozostaje na tym urządzeniu, w jego zaszyfrowanej kopii zapasowej, gdy jest włączona, oraz w każdym zapisanym przez ciebie kluczu odzyskiwania.',
  flux_powered_by_label: 'Powered by Flux — otwiera runonflux.com',
  dns_default: 'Domyślny',
  dns_blurb_cloudflare: 'Szybki, bez filtrowania',
  dns_blurb_google: 'Bez filtrowania',
  dns_blurb_quad9: 'Blokuje znane złośliwe strony',
  dns_blurb_dns4eu: 'Z siedzibą w UE, blokuje złośliwe oprogramowanie i phishing',
  dns_blurb_adguard: 'Blokuje reklamy i elementy śledzące',
  dns_blurb_family: 'Blokuje złośliwe oprogramowanie i treści dla dorosłych',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, domyślny. {blurb}',
  dns_privacy_note:
    'Twoje zapytania DNS trafiają przez VPN do wybranego dostawcy. Widzi on adres serwera VPN, nigdy twój.',
  dns_reconnect_note: 'Zmiana spowoduje ponowne połączenie VPN.',
  split_mode_off: 'Wyłączony',
  split_mode_exclude: 'Wyklucz z listy',
  split_mode_include: 'Tylko te',
  split_premium_upsell:
    'Split tunneling to funkcja Premium — przejdź na Premium, aby kierować przez VPN tylko wybrany ruch.',
  split_warn_exclude_device:
    'Wykluczony ruch opuszcza to urządzenie bez ochrony i ujawnia twój prawdziwy adres IP.',
  split_warn_include:
    'Chronione są tylko wymienione miejsca docelowe — cała reszta ujawnia twój prawdziwy adres IP.',
  split_ios_kill_switch:
    'Kill switch kieruje cały ruch przez VPN, więc te reguły nie są stosowane, gdy jest włączony. Wyłącz kill switch, aby korzystać ze split tunnelingu.',
  split_lan_label: 'Zezwól na dostęp do sieci lokalnej (drukarki, NAS, przesyłanie)',
  split_ios_no_apps:
    'Reguły dla aplikacji nie są dostępne na iPhonie i iPadzie — Apple ogranicza kierowanie VPN per aplikacja do urządzeń zarządzanych przez organizację. Reguły IP poniżej działają normalnie.',
  split_app_remove_label: 'Usuń regułę aplikacji {label}',
  split_exclude_app: 'Wyklucz aplikację…',
  split_add_app: 'Dodaj aplikację…',
  split_cidr_placeholder: 'np. 192.168.0.0/16 lub 203.0.113.7',
  split_cidr_aria: 'Adres IP lub zakres CIDR',
  split_add: 'Dodaj',
  split_rules_none: 'Brak reguł IP — dodaj zakres powyżej.',
  split_remove_aria: 'Usuń regułę {value}',
  split_rules_apply_next: 'Reguły zaczną działać przy następnym połączeniu.',
  split_rules_apply_now: 'Reguły zaczną działać po połączeniu.',
  split_picker_title: 'Wybierz aplikację',
  split_picker_done: 'Gotowe',
  split_picker_search: 'Szukaj aplikacji',
  split_picker_failed: 'Nie udało się wczytać listy aplikacji.',
  split_picker_loading: 'Wczytywanie aplikacji…',
  split_picker_empty: 'Żadna aplikacja nie pasuje do wyszukiwania.',
  identity_welcome_back: 'Witaj ponownie — tę tożsamość przywrócono z kopii zapasowej.',
  identity_title: 'Kopia zapasowa tożsamości',
  identity_backup_off:
    'Wyłączona. Usunięcie aplikacji usunie tę tożsamość, chyba że masz zapisany klucz odzyskiwania.',
  identity_backup_cloud:
    'Kopia zapasowa w Google, zaszyfrowana end-to-end blokadą ekranu. Ponowna instalacja lub konfiguracja nowego telefonu ją przywraca.',
  identity_backup_keychain:
    'Przechowywana w pęku kluczy tego iPhone’a, więc po usunięciu i ponownej instalacji aplikacji wraca.',
  identity_backup_device_android:
    'Zostaje na tym telefonie po ponownej instalacji, dopóki kopia zapasowa Google jest włączona. Ustaw blokadę ekranu, aby tworzyć też kopię w Google, zaszyfrowaną end-to-end.',
  identity_backup_unavailable:
    'Niedostępne na tym telefonie (wymaga Usług Google Play). Zamiast tego zapisz klucz odzyskiwania.',
  identity_backup_paused: 'Wstrzymana: kopia zapasowa zawiera inną tożsamość (poniżej).',
  identity_backup_unconfirmed:
    'Nie udało się teraz potwierdzić kopii zapasowej. Ponowna próba nastąpi przy następnym uruchomieniu.',
  identity_other_warn:
    'Kopia zapasowa zawiera inną tożsamość ({other}). Jeśli to za nią zapłacono, przełącz się na nią.',
  identity_other_warn_with_current:
    'Kopia zapasowa zawiera inną tożsamość ({other}) niż to urządzenie ({current}). Jeśli to za nią zapłacono, przełącz się na nią.',
  identity_switch_to_it: 'Przełącz na nią',
  identity_keep_this: 'Zachowaj tę',
  identity_show_key: 'Pokaż klucz odzyskiwania',
  identity_hide_key: 'Ukryj klucz odzyskiwania',
  identity_key_keep_private:
    'Każdy, kto ma ten klucz, dostaje tę tożsamość i jej Premium. Zachowaj go w tajemnicy — menedżer haseł to dobre miejsce. Przywróć go na dowolnym telefonie, tablecie lub komputerze; najlepiej działa na jednym urządzeniu naraz albo na urządzeniach połączonych z różnymi krajami.',
  identity_save_share: 'Zapisz lub udostępnij…',
  identity_restore_open: 'Przywróć z klucza odzyskiwania',
  identity_restore_close: 'Anuluj przywracanie',
  identity_key_label: 'Klucz odzyskiwania',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Przywróć',
  identity_restoring: 'Przywracanie…',
  identity_cancel: 'Anuluj',
  identity_off_title: 'Wyłączyć kopię zapasową?',
  identity_off_body:
    'Spowoduje to usunięcie kopii zapasowej. Jeśli potem usuniesz aplikację, tej tożsamości — ani przypisanego do niej Premium — nie da się odzyskać, chyba że masz zapisany klucz odzyskiwania.',
  identity_off_action: 'Wyłącz',
  identity_restore_title: 'Przywrócić tę tożsamość?',
  identity_restore_body: 'To urządzenie przełączy się na tożsamość {next}, a VPN się rozłączy.',
  identity_restore_body_with_current:
    'To urządzenie przełączy się na tożsamość {next}, a VPN się rozłączy. Premium opłacone dla obecnej tożsamości ({current}) zostaje przy niej — jeśli je ma, najpierw zapisz jej klucz odzyskiwania.',
  identity_restored_ok: 'Przywrócono. Premium tej tożsamości pojawi się w ciągu minuty.',
  identity_switch_title: 'Zmienić tożsamość?',
  identity_switch_body:
    'To urządzenie przełączy się na tożsamość {other} z kopii zapasowej, a VPN się rozłączy.',
  identity_switch_body_with_current:
    'To urządzenie przełączy się na tożsamość {other} z kopii zapasowej, a VPN się rozłączy. Jeśli obecna tożsamość ({current}) ma Premium, najpierw zapisz jej klucz odzyskiwania.',
  identity_switch_action: 'Przełącz',
  identity_switched_ok: 'Przełączono. Premium tej tożsamości pojawi się w ciągu minuty.',
  identity_replace_title: 'Zastąpić kopię zapasową?',
  identity_replace_body:
    'Tożsamość {other} z kopii zapasowej przestanie być w niej przechowywana. Ewentualne Premium tej tożsamości przepadnie, jeśli nie masz jej klucza odzyskiwania.',
  identity_replace_action: 'Zastąp',
  identity_replaced_ok: 'Ta tożsamość jest teraz w kopii zapasowej.',
  disclosure_title: 'Zanim się połączysz',
  disclosure_done: 'Gotowe',
  disclosure_lede:
    'CumulusVPN to zdecentralizowany VPN. Oto dokładnie, jakie dane są zbierane i jak są wykorzystywane — w całości, zanim zaczniesz korzystać z usługi.',
  disclosure_collect_title: 'Co zbieramy',
  disclosure_collect_1: 'Żadnych logów aktywności, ruchu, DNS ani połączeń. Nigdy.',
  disclosure_collect_2:
    'Nie potrzeba konta, adresu e-mail ani numeru telefonu — twoja tożsamość to po prostu klucz.',
  disclosure_collect_3:
    'Aplikacja nie zawiera zewnętrznych SDK do analityki, reklam ani śledzenia.',
  disclosure_device_title: 'Co zostaje na tym urządzeniu',
  disclosure_device_1:
    'Twoja para kluczy WireGuard jest generowana na tym urządzeniu. Klucz prywatny nigdy nie jest wysyłany do nas ani do żadnej bramki.',
  disclosure_device_backup_ios:
    'Kopia klucza jest przechowywana w pęku kluczy tego iPhone’a, więc po usunięciu i ponownej instalacji aplikacji zachowujesz tożsamość i plan. Możesz to wyłączyć w Ustawieniach.',
  disclosure_device_backup_android:
    'Kopia klucza jest zapisywana w Block Store Google — zaszyfrowana end-to-end blokadą ekranu, więc ani Google, ani my nie możemy jej odczytać — dzięki czemu po ponownej instalacji lub przejściu na nowy telefon zachowujesz tożsamość i plan. Możesz to wyłączyć w Ustawieniach.',
  disclosure_device_3:
    'Twoje preferencje, ulubione kraje i zapisana w pamięci podręcznej lista bramek są przechowywane wyłącznie lokalnie.',
  disclosure_gateway_title: 'Co bramka z konieczności widzi',
  disclosure_gateway_1:
    'Twój adres IP i zaszyfrowane pakiety — tego nie da się uniknąć, w ten sposób ruch trafia do ciebie.',
  disclosure_gateway_2:
    'Dane te służą wyłącznie do obsługi twojej sesji i nie są przechowywane po jej zakończeniu.',
  disclosure_gateway_3:
    'Bramki są prowadzone przez niezależnych operatorów węzłów Flux, nie przez nas.',
  disclosure_plan_title: 'Twój plan',
  disclosure_plan_1:
    'Premium jest opcjonalne. Jeśli subskrybujesz w aplikacji, płatność w całości obsługuje sklep z aplikacjami — nigdy nie widzimy twojej karty ani tożsamości, tylko potwierdzenie, które odblokowuje Premium.',
  disclosure_plan_2:
    'Twój plan jest sprawdzany wyłącznie na podstawie klucza publicznego — bez konta, bez e-maila, bez przechowywania danych osobowych.',
  disclosure_privacy_link: 'Przeczytaj pełną politykę prywatności',
  disclosure_continue: 'Dalej',
  disclosure_continue_label: 'Przejdź do CumulusVPN',
};

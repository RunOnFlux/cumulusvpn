/**
 * Suomi (Finnish).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const fi: Catalog = {
  common_loading: 'Ladataan…',
  boot_connecting: 'Yhdistetään hajautettuun Flux-verkkoon…',
  error_connect_failed: 'Yhdistäminen epäonnistui.',
  error_boot_failed: 'Sijaintien lataaminen epäonnistui. Tarkista internetyhteytesi.',
  error_disconnect_failed: 'Yhteyden katkaiseminen epäonnistui.',
  error_purchase_failed: 'Osto ei onnistunut.',
  error_restore_failed: 'Ostoksen palauttaminen epäonnistui.',
  error_identity_failed: 'Identiteetin vaihtaminen epäonnistui.',
  error_identity_replace_failed: 'Varmuuskopion korvaaminen epäonnistui.',
  error_split_invalid: 'Ei kelvollinen IP-osoite tai CIDR-alue.',
  error_killswitch_blocked:
    'Kill switch on päällä: kaikki internetliikenne on estetty, kunnes VPN yhdistää uudelleen. Katkaise yhteys poistaaksesi sen käytöstä.',
  error_connect_timeout: 'Yhteyden aikakatkaisu. Kokeile toista sijaintia.',
  error_vpn_permission: 'Yhdistäminen vaatii VPN-luvan.',
  error_no_gateways: 'Yhdyskäytäviä ei tavoiteta',
  error_chain_none_connected:
    'Kokeiltiin: {chain} — yhteyttä ei saatu mihinkään. Kokeile toista sijaintia.',
  error_route_balanced_mismatch:
    'Tasapainoinen pitää molemmat hypyt samassa maassa, mutta sisääntulo ja uloskäynti on asetettu eri maihin. Valitse sama maa tai aseta toinen arvoon Autom.',
  error_route_cross_same:
    'Tila Lainkäyttöalueiden välillä vaatii kaksi eri maata, mutta sisääntulo ja uloskäynti ovat samassa maassa. Vaihda toinen niistä tai aseta se arvoon Autom.',
  error_route_no_city_route_diverse:
    'Näiden kaupunkien välillä ei ole reittiä. Valitse toinen kaupunki, valitse sen sijaan koko maa tai poista Solmujen monimuotoisuus käytöstä asetuksista.',
  error_route_no_city_route:
    'Näiden kaupunkien välillä ei ole reittiä — niillä voi olla yhteinen ainoa saatavilla oleva solmu. Valitse toinen kaupunki tai valitse sen sijaan koko maa.',
  error_route_no_distinct_network:
    'Eri verkkojen kautta kulkevaa reittiä ei ole saatavilla. Poista Solmujen monimuotoisuus käytöstä asetuksista tai valitse eri sisääntulo- ja uloskäyntimaat.',
  error_multihop_no_exit: 'Multi-hop vaatii erillisen uloskäynti-yhdyskäytävän',
  error_identity_unreadable: 'Varmuuskopioitua identiteettiä ei voitu lukea. Yritä uudelleen.',
  error_key_checksum: 'Avaimessa on kirjoitusvirhe. Tarkista se merkki merkiltä.',
  error_key_version:
    'Avain on uudemmasta CumulusVPN-versiosta. Päivitä sovellus ja yritä uudelleen.',
  error_key_invalid: 'Tämä ei näytä CumulusVPN-palautusavaimelta.',
  error_identity_same: 'Tämä on jo tämän laitteen identiteetti.',
  error_purchase_unverified: 'Ostoa ei voitu vahvistaa. Sitä yritetään automaattisesti uudelleen.',
  error_activation_unreachable:
    'Aktivointipalveluun ei saatu yhteyttä. Ostoksesi on tallessa – yritämme uudelleen.',
  error_store_unavailable: 'Kauppa ei ole juuri nyt käytettävissä. Yritä myöhemmin uudelleen.',
  error_activation_snag:
    'Aktivoinnissa ilmeni ongelma – yritämme automaattisesti uudelleen, ja Premium näkyy pian.',
  error_no_subscription: 'Tältä kauppatililtä ei löytynyt tilausta.',
  error_transfer_failed: 'Tilausta ei voitu siirtää. Yritä myöhemmin uudelleen.',
  error_transfer_recent: 'Tämä tilaus siirrettiin äskettäin. Sen voi siirtää uudelleen {date}.',
  common_node_count: {
    one: '{n} solmu',
    other: '{n} solmua',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Erinomainen',
  quality_good: 'Hyvä',
  quality_fair: 'Kohtalainen',
  quality_busy: 'Ruuhkainen',
  quality_untested: 'Testaamaton',
  orb_connected: 'Yhdistetty',
  orb_connecting: 'Yhdistetään…',
  orb_reconnecting: 'Yhdistetään uudelleen…',
  orb_disconnecting: 'Katkaistaan…',
  orb_retry: 'Yritä uudelleen napauttamalla',
  orb_tap_to_connect: 'Yhdistä napauttamalla',
  tier_premium: 'PREMIUM',
  tier_free: 'ILMAINEN · 100 KB/s',
  connect_tier_view_plan: 'Näytä tilauksesi',
  connect_tier_upgrade: 'Päivitä Premiumiin',
  connect_route_entry: 'Sisääntulo {city} · {ip}',
  connect_route_exit: 'Uloskäynti {city} · {ip}',
  connect_protected: 'Suojattu',
  connect_protected_for: 'Suojattu · {elapsed}',
  connect_split_on: 'Jaettu tunnelointi päällä',
  connect_finding_servers: 'Etsitään nopeimpia palvelimia…',
  connect_not_connected: 'Ei yhdistetty',
  connect_stat_download: 'Lataus',
  connect_stat_upload: 'Lähetys',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Datankulutus ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Päivitetään palvelimia Flux-verkosta…',
  connect_location_auto: 'Automaattinen',
  connect_location_choose: 'Valitse sijainti',
  connect_location_tap_to_pick: 'Valitse maa napauttamalla',
  connect_location_nearest: 'Lähin: {country}',
  connect_location_summary: '{head} · {ping} ms · kuormitus {load} % · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Katkaistaan…',
  connect_btn_connecting: 'Yhdistetään…',
  connect_btn_disconnect: 'Katkaise yhteys',
  connect_btn_reconnect: 'Yhdistä uudelleen',
  connect_btn_connect: 'Yhdistä',
  connect_mode_fast: 'Nopea',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Tasapainoinen — sama maa',
  connect_mh_balanced_sub: 'Sisääntulo ≠ uloskäynti, yksi lainkäyttöalue · ~1,3–1,6× ping',
  connect_mh_max_title: 'Paras yksityisyys — lainkäyttöalueiden välillä',
  connect_mh_max_sub: 'Kaksi maata, kaksi operaattoria · suurin ping',
  connect_hop_entry: 'Sisääntulo · näkee IP:si',
  connect_hop_exit: 'Uloskäynti · näkee kohteesi',
  connect_hop_auto: 'Autom.',
  connect_mh_tradeoff:
    'Hitaampi — odota noin kaksinkertaista pingiä ja pienempää huippunopeutta. Vastineeksi mikään yksittäinen palvelin ei näe sekä sitä, kuka olet, että sitä, minne olet menossa.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Estää kaiken liikenteen, jos VPN-yhteys katkeaa',
  connect_ks_sub_on: 'Päällä — estää kaiken liikenteen, jos VPN-yhteys katkeaa',
  connect_ks_sub_on_android:
    'Päällä — estää kaiken liikenteen, jos VPN-yhteys katkeaa. Ota käyttöön myös ”Estä yhteydet ilman VPN:ää”, niin olet suojattu myös sovelluksen ollessa suljettuna',
  connect_ks_open_settings: 'Avaa VPN-asetukset ›',
  connect_blocked_title: 'Kill switch estää internetin',
  connect_blocked_sub:
    'VPN-yhteys katkesi. Mitään ei lähetetä VPN:n ohi sillä aikaa, kun CumulusVPN yrittää yhdistää uudelleen.',
  connect_blocked_disconnect: 'Katkaise yhteys ja sulje VPN ›',
  connect_upsell: 'Ilmainen · 100 KB/s — <accent>Hanki Premium täyteen nopeuteen ›</accent>',
  connect_duration_hours: '{h} h {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Valitse sijainti',
  picker_done: 'Valmis',
  picker_retest: '↻ Testaa uudelleen',
  picker_search_placeholder: 'Hae {n} maan joukosta…',
  picker_auto_title: 'Automaattinen',
  picker_auto_sub: 'Valitse minulle lähin ja vähiten kuormitettu solmu',
  picker_empty: 'Yhdyskäytäviä ei tavoiteta — päivitä vetämällä alas.',
  picker_pin: 'Kiinnitä',
  picker_unpin: 'Irrota',
  picker_city_count: {
    one: '{n} kaupunki',
    other: '{n} kaupunkia',
  },
  picker_any_city: 'Mikä tahansa kaupunki',
  picker_any_city_in: 'Mikä tahansa kaupunki: {country}',
  picker_whole_country: 'Koko maa · paras solmu ({nodes})',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · kuormitus {load} %',
  upgrade_title_plan: 'Tilauksesi',
  upgrade_title_upgrade: 'Päivitä Premiumiin',
  upgrade_done: 'Valmis',
  upgrade_current_tier: 'Nykyinen taso',
  upgrade_free_copy:
    'Ilmaisversion nopeus on rajattu 100 KB/s:iin. Premium avaa täyden nopeuden kaikissa yhdyskäytävissä — tiliä ei tarvita.',
  upgrade_status_active: 'Aktiivinen',
  upgrade_days_left: {
    one: 'päivä jäljellä',
    other: 'päivää jäljellä',
  },
  upgrade_active_until: 'Voimassa {date} asti',
  upgrade_full_speed_everywhere: 'Täysi nopeus kaikilla palvelimilla.',
  upgrade_perk_full_speed: '✓ Täysi nopeus',
  upgrade_perk_every_server: '✓ Kaikki palvelimet',
  upgrade_perk_split_tunnel: '✓ Jaettu tunnelointi',
  upgrade_paid_once_add_time:
    'Maksettu kerran — voit lisätä aikaa alla milloin tahansa; se lisätään päättymispäivääsi.',
  upgrade_paid_once: 'Maksettu kerran — voimassa yllä olevaan päivään asti.',
  upgrade_iap_checking: 'Tarkistetaan tilaustasi…',
  upgrade_iap_renews: 'Uusiutuu automaattisesti',
  upgrade_iap_cancelled_until: 'Peruttu — Premium on voimassa {date} asti',
  upgrade_iap_cancelled_until_period_end:
    'Peruttu — Premium on voimassa maksetun jakson loppuun asti',
  upgrade_iap_manage: 'Hallinnoi',
  upgrade_iap_resubscribe: 'Tilaa uudelleen',
  upgrade_iap_done:
    'Tilattu — tällä laitteella on nyt täysi nopeus kaikilla palvelimilla. Hallinnoi tai peru milloin tahansa kauppatililläsi.',
  upgrade_iap_section_renew: 'Automaattinen uusiminen',
  upgrade_iap_section_subscribe: 'Tilaa',
  upgrade_iap_renew_note:
    'Premiumisi maksettiin kerran. Tilaa, niin se jatkuu automaattisesti — jokainen maksu lisää aikansa nykyisen päättymispäiväsi päälle, joten jo maksamasi aika ei mene hukkaan.',
  upgrade_iap_loading: 'Ladataan tilausvaihtoehtoja…',
  upgrade_iap_activating:
    'Aktivoidaan hajautetussa verkossa… tämä laite saa täyden nopeuden kaikilla palvelimilla minuutin kuluessa. Voit poistua tästä näkymästä.',
  upgrade_iap_pending_store:
    'Odotetaan, että kauppa hyväksyy maksusi. Premium aktivoituu automaattisesti, kun maksu on valmis.',
  upgrade_iap_plan_monthly: 'Kuukausittain',
  upgrade_iap_plan_annual: 'Vuosittain',
  upgrade_iap_unit_month: '/ kk',
  upgrade_iap_unit_year: '/ v',
  upgrade_iap_save_badge: 'Säästä {pct} %',
  upgrade_iap_btn_subscribe: 'Tilaa',
  upgrade_iap_btn_opening: 'Avataan kauppaa…',
  upgrade_iap_note:
    'Uusiutuu automaattisesti, kunnes perut sen – voit perua milloin tahansa kauppatililläsi. Maksun hoitaa kauppa, joten emme koskaan näe korttiasi. Premiumisi kuuluu tämän laitteen avaimelle, ei yhdelle laitteelle: tallenna palautusavaimesi (Asetukset), niin voit palauttaa sen millä tahansa puhelimella, tabletilla tai tietokoneella. Se toimii parhaiten yhdellä laitteella kerrallaan.',
  upgrade_iap_restore: 'Palauta ostot',
  upgrade_iap_manage_subscription: 'Hallinnoi tilausta',
  upgrade_iap_privacy: 'Tietosuojaseloste',
  upgrade_iap_terms: 'Käyttöehdot',
  upgrade_iap_transfer_copy:
    'Kauppatililläsi on CumulusVPN-tilaus, joka kuuluu toiselle identiteetille — tälle laitteelle ennen uudelleenasennusta tai toiselle puhelimelle. Siirretäänkö se tälle laitteelle?',
  upgrade_iap_transfer_note:
    'Nykyisen jakson loppuosa ja kaikki uusinnat avaavat sen jälkeen tämän laitteen. Toinen identiteetti säilyttää Premiumin nykyisen jaksonsa loppuun. Tilauksen voi siirtää kerran 30 päivässä.',
  upgrade_iap_transfer_btn: 'Siirrä tänne',
  upgrade_iap_transfer_dismiss: 'Ei nyt',
  upgrade_iap_offer_ios: 'Onko sinulla App Storen tarjouskoodi?',
  upgrade_iap_offer_android: 'Onko sinulla Google Playn kampanjakoodi?',
  upgrade_iap_offer_redeem: 'Lunasta se',
  upgrade_voucher_title: 'Lunasta koodi',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Lunasta',
  upgrade_voucher_btn_checking: 'Tarkistetaan…',
  upgrade_voucher_activating: {
    one: '{n} päivä Premiumia aktivoituu hajautetussa verkossa — se avautuu kaikissa yhdyskäytävissä minuutin kuluessa.',
    other:
      '{n} päivää Premiumia aktivoituu hajautetussa verkossa — se avautuu kaikissa yhdyskäytävissä minuutin kuluessa.',
  },
  upgrade_voucher_error_discount:
    'Tämä on korttimaksun alennuskoodi — käytä sitä kassalla osoitteessa cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Tämä koodi on vanhentunut.',
  upgrade_voucher_error_exhausted: 'Tämä koodi on jo käytetty kokonaan.',
  upgrade_voucher_error_already_redeemed: 'Tämä laite on jo lunastanut tämän koodin.',
  upgrade_voucher_error_unavailable:
    'Lunastus ei ole hetkeen käytettävissä — yritä uudelleen muutaman minuutin päästä.',
  upgrade_voucher_error_invalid: 'Koodi ei kelpaa. Tarkista kirjoitusvirheet ja yritä uudelleen.',
  upgrade_web_title: 'Maksa verkkosivustolla',
  upgrade_web_copy:
    'FLUX tai kortti, tämä laite valmiiksi täytettynä — Premium avautuu täällä automaattisesti.',
  upgrade_web_btn_checkout: 'Avaa kassa',
  upgrade_crypto_free_copy:
    'Ilmaisversion nopeus on rajattu 100 KB/s:iin. Premium avaa täyden nopeuden kaikissa yhdyskäytävissä — ei tiliä, kertamaksu FLUXilla 30 päiväksi.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 päivää</unit>',
  upgrade_crypto_title_add: 'Lisää aikaa',
  upgrade_crypto_title_pay: 'Maksa FLUXilla',
  upgrade_crypto_qr_label: 'Maksun QR-koodi',
  upgrade_crypto_scan_caption: 'Skannaa Zelcorella / SSP Walletilla',
  upgrade_crypto_btn_open_wallet: 'Avaa lompakossa →',
  upgrade_crypto_error_no_wallet:
    'FLUX-lompakkoa ei löytynyt. Asenna Zelcore tai SSP Wallet, tai skannaa QR-koodi / kopioi alla olevat tiedot.',
  upgrade_crypto_field_amount: 'Summa',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Maksuosoite',
  upgrade_crypto_field_memo: 'Viesti (pakollinen)',
  upgrade_crypto_how_title: 'Näin se toimii',
  upgrade_crypto_step_1:
    'Napauta ”Avaa lompakossa” (tai skannaa QR-koodi) — FLUX-lompakkosi avautuu, ja summa, osoite ja viesti on valmiiksi täytetty.',
  upgrade_crypto_step_2: 'Lähetä siirto. Viesti yhdistää sen tähän laitteeseen — älä poista sitä.',
  upgrade_crypto_step_3_add:
    'Nykyisen päättymispäiväsi päälle lisätään 30 päivää noin minuutin kuluessa, kaikissa yhdyskäytävissä kerralla.',
  upgrade_crypto_step_3_unlock:
    'Tämä laite avautuu automaattisesti noin minuutin kuluessa, kaikissa yhdyskäytävissä kerralla.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Maksa etukäteen: </lead>lähetä summan monikerta, niin saat vastaavan määrän kuukausia kerralla — esim. {total} FLUX = {n} kuukausi. Lisäkuukaudet kasautuvat (enintään 24), joten voit täydentää milloin tahansa.',
    other:
      '<lead>Maksa etukäteen: </lead>lähetä summan monikerta, niin saat vastaavan määrän kuukausia kerralla — esim. {total} FLUX = {n} kuukautta. Lisäkuukaudet kasautuvat (enintään 24), joten voit täydentää milloin tahansa.',
  },
  upgrade_crypto_note:
    'Maksu vahvistetaan Fluxin lohkoketjussa ja sidotaan tämän laitteen avaimeen — emme koskaan näe, kuka olet, eikä tiliä tarvitse luoda. Kopioi kenttä painamalla sitä pitkään.',
  transfer_notice_title: 'Tallenna palautusavaimesi',
  transfer_notice_body:
    'Premiumisi kuuluu tämän laitteen identiteetille. Palautusavaimella saat sen takaisin, kun asennat sovelluksen uudelleen tai otat käyttöön uuden puhelimen. Salasanojen hallintasovellus on hyvä paikka säilyttää sitä.',
  transfer_notice_show_key: 'Näytä palautusavain',
  transfer_notice_dismiss: 'Ei nyt',
  settings_title: 'Asetukset',
  settings_done: 'Valmis',
  settings_section_plan: 'Tilaus',
  settings_plan_manage_label: 'Hallinnoi Premium-tilaustasi',
  settings_plan_upgrade_label: 'Päivitä Premiumiin',
  settings_plan_limited_upgrade: 'Rajattu 100 KB/s:iin — päivitä napauttamalla',
  settings_plan_limited: 'Rajattu 100 KB/s:iin',
  settings_plan_active_until: {
    one: 'Voimassa {date} asti · {n} päivä jäljellä',
    other: 'Voimassa {date} asti · {n} päivää jäljellä',
  },
  settings_plan_full_speed: 'Täysi nopeus kaikissa yhdyskäytävissä',
  settings_section_connection: 'Yhteys',
  settings_autoconnect_title: 'Yhdistä automaattisesti käynnistettäessä',
  settings_autoconnect_sub: 'Yhdistä automaattisesti, kun sovellus avataan',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Estä kaikki liikenne, jos VPN-yhteys katkeaa',
  settings_stealth_title: 'Stealth-tila',
  settings_stealth_sub: 'Naamioi VPN-liikenteen estojen ohittamiseksi. Hitaampi.',
  settings_diversity_title: 'Solmujen monimuotoisuus',
  settings_diversity_sub: 'Pakota multi-hopin sisääntulo ja uloskäynti eri verkkoihin',
  settings_diversity_sub_locked:
    'Pakota multi-hopin sisääntulo ja uloskäynti eri verkkoihin — katkaise yhteys muuttaaksesi',
  settings_notif_title: 'Ilmoituksen tiedot',
  settings_notif_sub: 'Näytä yhdistetty reitti jatkuvassa VPN-ilmoituksessa',
  settings_section_dns: 'DNS',
  settings_section_split: 'Jaettu tunnelointi',
  settings_section_identity: 'Identiteettisi',
  settings_section_language: 'Kieli',
  settings_language_phone: 'Puhelimen kieli',
  settings_language_ios_sub: 'Vaihda Asetuksissa',
  settings_language_restart: 'Käynnistä CumulusVPN uudelleen, jotta asettelun suunta vaihtuu.',
  settings_section_privacy: 'Yksityisyys ja tuki',
  settings_privacy_data_label: 'Mitä tietoja CumulusVPN kerää ja miten niitä käytetään',
  settings_privacy_data: 'Mitä tietoja keräämme',
  settings_privacy_policy: 'Tietosuojaseloste',
  settings_terms: 'Käyttöehdot',
  settings_support: 'Tuki',
  settings_section_about: 'Tietoja',
  settings_version: 'Versio',
  settings_device_code: 'Laitekoodi',
  settings_device_code_copy_label: 'Kopioi laitekoodi',
  settings_copy: 'Kopioi',
  settings_copied: 'Kopioitu',
  settings_directory_key: 'Hakemiston luottamusavain',
  settings_footer:
    'Hajautettu WireGuard-VPN Flux Cloudissa. Ei lokeja; avaimesi pysyy tällä laitteella, sen salatussa varmuuskopiossa, kun se on päällä, ja jokaisessa tallentamassasi palautusavaimessa.',
  flux_powered_by_label: 'Powered by Flux — avaa runonflux.com-sivuston',
  dns_default: 'Oletus',
  dns_blurb_cloudflare: 'Nopea, ei suodatusta',
  dns_blurb_google: 'Ei suodatusta',
  dns_blurb_quad9: 'Estää tunnetut haitalliset sivustot',
  dns_blurb_dns4eu: 'EU:ssa toimiva, estää haittaohjelmat ja tietojenkalastelun',
  dns_blurb_adguard: 'Estää mainokset ja seurannan',
  dns_blurb_family: 'Estää haittaohjelmat ja aikuisille suunnatun sisällön',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, oletus. {blurb}',
  dns_privacy_note:
    'DNS-hakusi kulkevat VPN:n kautta valitsemallesi palveluntarjoajalle. Se näkee VPN-palvelimen osoitteen, ei koskaan sinun osoitettasi.',
  dns_reconnect_note: 'Muutos yhdistää VPN:n uudelleen.',
  split_mode_off: 'Pois',
  split_mode_exclude: 'Sulje listatut pois',
  split_mode_include: 'Vain nämä',
  split_premium_upsell:
    'Jaettu tunnelointi on Premium-ominaisuus — päivitä, niin voit ohjata VPN:n kautta vain valitsemasi liikenteen.',
  split_warn_exclude_device:
    'Ohitettu liikenne lähtee tältä laitteelta suojaamattomana ja paljastaa todellisen IP-osoitteesi.',
  split_warn_include:
    'Vain listatut kohteet on suojattu — kaikki muu paljastaa oikean IP-osoitteesi.',
  split_ios_kill_switch:
    'Kill switch ohjaa kaiken liikenteen VPN:n kautta, joten näitä sääntöjä ei käytetä, kun se on päällä. Poista kill switch käytöstä, jos haluat käyttää jaettua tunnelointia.',
  split_lan_label: 'Salli pääsy lähiverkkoon (tulostimet, NAS, suoratoisto)',
  split_ios_no_apps:
    'Sovelluskohtaiset säännöt eivät ole käytettävissä iPhonessa ja iPadissa — Apple rajaa sovelluskohtaisen VPN-reitityksen organisaation hallinnoimiin laitteisiin. Alla olevat IP-säännöt toimivat normaalisti.',
  split_app_remove_label: 'Poista sovellussääntö {label}',
  split_exclude_app: 'Ohita sovellus…',
  split_add_app: 'Lisää sovellus…',
  split_cidr_placeholder: 'esim. 192.168.0.0/16 tai 203.0.113.7',
  split_cidr_aria: 'IP-osoite tai CIDR-alue',
  split_add: 'Lisää',
  split_rules_none: 'Ei vielä IP-sääntöjä — lisää alue yllä.',
  split_remove_aria: 'Poista sääntö {value}',
  split_rules_apply_next: 'Säännöt tulevat voimaan, kun seuraavan kerran yhdistät.',
  split_rules_apply_now: 'Säännöt tulevat voimaan, kun yhdistät.',
  split_picker_title: 'Valitse sovellus',
  split_picker_done: 'Valmis',
  split_picker_search: 'Hae sovelluksia',
  split_picker_failed: 'Sovellusluetteloa ei voitu ladata.',
  split_picker_loading: 'Ladataan sovelluksia…',
  split_picker_empty: 'Hakuasi vastaavia sovelluksia ei ole.',
  identity_welcome_back: 'Tervetuloa takaisin — tämä identiteetti palautettiin varmuuskopiosta.',
  identity_title: 'Varmuuskopioi identiteetti',
  identity_backup_off:
    'Pois. Sovelluksen poistaminen poistaa tämän identiteetin, ellet ole tallentanut palautusavainta.',
  identity_backup_cloud:
    'Varmuuskopioitu Googleen, päästä päähän salattuna näytön lukituksellasi. Se palautuu, kun asennat sovelluksen uudelleen tai otat uuden puhelimen käyttöön.',
  identity_backup_keychain:
    'Tallessa tämän iPhonen avainnipussa, joten se palautuu, kun poistat sovelluksen ja asennat sen uudelleen.',
  identity_backup_device_android:
    'Säilyy tällä puhelimella uudelleenasennusten yli, kun Googlen varmuuskopiointi on päällä. Aseta näytön lukitus, niin se varmuuskopioidaan myös Googleen päästä päähän salattuna.',
  identity_backup_unavailable:
    'Ei käytettävissä tällä puhelimella (vaatii Google Play -palvelut). Tallenna sen sijaan palautusavaimesi.',
  identity_backup_paused: 'Keskeytetty: varmuuskopiossa on eri identiteetti (alla).',
  identity_backup_unconfirmed:
    'Varmuuskopiota ei voitu juuri nyt vahvistaa. Sitä yritetään uudelleen seuraavalla käynnistyskerralla.',
  identity_other_warn:
    'Varmuuskopiossa on eri identiteetti ({other}). Jos maksoit siitä, vaihda siihen.',
  identity_other_warn_with_current:
    'Varmuuskopiossa on eri identiteetti ({other}) kuin tällä laitteella ({current}). Jos maksoit siitä, vaihda siihen.',
  identity_switch_to_it: 'Vaihda siihen',
  identity_keep_this: 'Pidä tämä',
  identity_show_key: 'Näytä palautusavain',
  identity_hide_key: 'Piilota palautusavain',
  identity_key_keep_private:
    'Kuka tahansa, jolla on tämä avain, saa tämän identiteetin ja sen Premiumin. Pidä se yksityisenä — salasanojen hallintasovellus on hyvä paikka. Palauta se millä tahansa puhelimella, tabletilla tai tietokoneella; se toimii parhaiten yhdellä laitteella kerrallaan tai laitteilla, jotka on yhdistetty eri maihin.',
  identity_save_share: 'Tallenna tai jaa…',
  identity_restore_open: 'Palauta palautusavaimella',
  identity_restore_close: 'Peruuta palautus',
  identity_key_label: 'Palautusavain',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Palauta',
  identity_restoring: 'Palautetaan…',
  identity_cancel: 'Peruuta',
  identity_off_title: 'Poistetaanko varmuuskopiointi käytöstä?',
  identity_off_body:
    'Tämä poistaa varmuuskopion. Jos sen jälkeen poistat sovelluksen, tätä identiteettiä — ja sen mahdollista Premiumia — ei voi palauttaa, ellet ole tallentanut palautusavainta.',
  identity_off_action: 'Poista käytöstä',
  identity_restore_title: 'Palautetaanko tämä identiteetti?',
  identity_restore_body: 'Laite vaihtaa identiteettiin {next}, ja VPN-yhteys katkeaa.',
  identity_restore_body_with_current:
    'Laite vaihtaa identiteettiin {next}, ja VPN-yhteys katkeaa. Nykyiselle identiteetille ({current}) maksettu Premium jää sille — tallenna ensin sen palautusavain, jos sillä on Premiumia.',
  identity_restored_ok: 'Palautettu. Tämän identiteetin Premium näkyy minuutin kuluessa.',
  identity_switch_title: 'Vaihdetaanko identiteetti?',
  identity_switch_body:
    'Laite vaihtaa varmuuskopioituun identiteettiin {other}, ja VPN-yhteys katkeaa.',
  identity_switch_body_with_current:
    'Laite vaihtaa varmuuskopioituun identiteettiin {other}, ja VPN-yhteys katkeaa. Tallenna ensin nykyisen identiteetin ({current}) palautusavain, jos sillä on Premium.',
  identity_switch_action: 'Vaihda',
  identity_switched_ok: 'Vaihdettu. Tämän identiteetin Premium näkyy minuutin kuluessa.',
  identity_replace_title: 'Korvataanko varmuuskopio?',
  identity_replace_body:
    'Varmuuskopioitua identiteettiä {other} ei enää varmuuskopioida. Sen mahdollinen Premium menetetään, ellei sinulla ole sen palautusavainta.',
  identity_replace_action: 'Korvaa',
  identity_replaced_ok: 'Tämä identiteetti on nyt varmuuskopiona.',
  disclosure_title: 'Ennen kuin yhdistät',
  disclosure_done: 'Valmis',
  disclosure_lede:
    'CumulusVPN on hajautettu VPN. Tässä kerrotaan tarkalleen, mitä tietoja kerätään ja miten niitä käytetään — kokonaisuudessaan, ennen kuin käytät palvelua.',
  disclosure_collect_title: 'Mitä keräämme',
  disclosure_collect_1: 'Ei toiminta-, liikenne-, DNS- eikä yhteyslokeja. Ei koskaan.',
  disclosure_collect_2:
    'Tiliä, sähköpostiosoitetta tai puhelinnumeroa ei tarvita — identiteettisi on pelkkä avain.',
  disclosure_collect_3:
    'Sovelluksessa ei ole kolmannen osapuolen analytiikka-, mainos- tai seuranta-SDK:ita.',
  disclosure_device_title: 'Mitä jää tälle laitteelle',
  disclosure_device_1:
    'WireGuard-avainparisi luodaan tällä laitteella. Yksityistä avainta ei koskaan lähetetä meille eikä millekään yhdyskäytävälle.',
  disclosure_device_backup_ios:
    'Avaimesta säilytetään kopio tämän iPhonen avainnipussa, joten identiteettisi ja tilauksesi säilyvät, vaikka poistaisit sovelluksen ja asentaisit sen uudelleen. Voit poistaa tämän käytöstä asetuksista.',
  disclosure_device_backup_android:
    'Avaimesta varmuuskopioidaan kopio Googlen Block Storeen — päästä päähän salattuna näytön lukituksellasi, joten Google ja me emme kumpikaan voi lukea sitä. Näin identiteettisi ja tilauksesi säilyvät, kun asennat sovelluksen uudelleen tai siirryt uuteen puhelimeen. Voit poistaa tämän käytöstä asetuksista.',
  disclosure_device_3:
    'Asetuksesi, suosikkimaasi ja välimuistissa oleva yhdyskäytäväluettelo tallennetaan vain paikallisesti.',
  disclosure_gateway_title: 'Mitä yhdyskäytävä väistämättä näkee',
  disclosure_gateway_1:
    'IP-osoitteesi ja salatut paketit — tämä on väistämätöntä, koska niin liikenne ohjataan sinulle.',
  disclosure_gateway_2:
    'Niitä käytetään vain istuntosi välittämiseen, eikä niitä säilytetä istunnon päätyttyä.',
  disclosure_gateway_3:
    'Yhdyskäytäviä ylläpitävät riippumattomat Flux-solmujen operaattorit, eivät me.',
  disclosure_plan_title: 'Tilauksesi',
  disclosure_plan_1:
    'Premium on vapaaehtoinen. Jos tilaat sovelluksessa, maksun hoitaa kokonaan sovelluskauppasi — emme koskaan näe korttiasi tai henkilöllisyyttäsi, vain vahvistuksen, joka avaa Premiumin.',
  disclosure_plan_2:
    'Tilauksesi tarkistetaan pelkän julkisen avaimesi perusteella — ei tiliä, ei sähköpostia, ei tallennettuja henkilötietoja.',
  disclosure_privacy_link: 'Lue koko tietosuojaseloste',
  disclosure_continue: 'Jatka',
  disclosure_continue_label: 'Jatka CumulusVPN:ään',
};

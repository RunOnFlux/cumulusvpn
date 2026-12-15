/**
 * Kiswahili (Swahili).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const sw: Catalog = {
  common_loading: 'Inapakia…',
  boot_connecting: 'Inaunganisha kwenye mtandao uliogatuliwa wa Flux…',
  error_connect_failed: 'Imeshindwa kuunganisha.',
  error_boot_failed: 'Imeshindwa kupakia maeneo. Angalia muunganisho wako wa intaneti.',
  error_disconnect_failed: 'Imeshindwa kukata muunganisho.',
  error_purchase_failed: 'Ununuzi haukufanikiwa.',
  error_restore_failed: 'Imeshindwa kurejesha ununuzi wako.',
  error_identity_failed: 'Imeshindwa kubadilisha utambulisho.',
  error_identity_replace_failed: 'Imeshindwa kubadilisha nakala rudufu.',
  error_split_invalid: 'Si anwani ya IP au safu ya CIDR halali.',
  error_killswitch_blocked:
    'Kill switch imewashwa: trafiki yote ya intaneti imezuiwa hadi VPN iunganishwe tena. Kata muunganisho ili uizime.',
  error_connect_timeout: 'Muda wa kuunganisha umeisha. Jaribu eneo lingine.',
  error_vpn_permission: 'Ruhusa ya VPN inahitajika ili kuunganisha.',
  error_no_gateways: 'Hakuna lango linalofikika',
  error_chain_none_connected: 'Tumejaribu {chain} — hakuna lililounganika. Jaribu eneo lingine.',
  error_route_balanced_mismatch:
    'Hali ya Uwiano huweka hop zote mbili katika nchi moja, lakini sehemu ya kuingilia na ya kutokea zimewekwa nchi tofauti. Zilinganishe, au weka moja kuwa Otomatiki.',
  error_route_cross_same:
    'Mamlaka tofauti zinahitaji nchi mbili tofauti, lakini sehemu ya kuingilia na ya kutokea ni nchi moja. Badilisha moja, au iweke kuwa Otomatiki.',
  error_route_no_city_route_diverse:
    'Hakuna njia kati ya miji hiyo. Chagua mji mwingine, chagua nchi nzima badala yake, au zima Utofauti wa nodi katika Mipangilio.',
  error_route_no_city_route:
    'Hakuna njia kati ya miji hiyo — huenda inatumia nodi ileile pekee inayopatikana. Chagua mji mwingine, au chagua nchi nzima badala yake.',
  error_route_no_distinct_network:
    'Hakuna njia inayopitia mitandao tofauti. Zima Utofauti wa nodi katika Mipangilio, au chagua nchi tofauti za kuingilia/kutokea.',
  error_multihop_no_exit: 'Multi-hop inahitaji lango tofauti la kutokea',
  error_identity_unreadable: 'Utambulisho uliohifadhiwa haukuweza kusomwa. Jaribu tena.',
  error_key_checksum: 'Ufunguo huo una kosa la uandishi. Uangalie herufi moja baada ya nyingine.',
  error_key_version:
    'Ufunguo huo ni wa toleo jipya zaidi la CumulusVPN. Sasisha programu, kisha ujaribu tena.',
  error_key_invalid: 'Huo hauonekani kama ufunguo wa kurejesha wa CumulusVPN.',
  error_identity_same: 'Huo tayari ni utambulisho wa kifaa hiki.',
  error_purchase_unverified: 'Ununuzi haukuweza kuthibitishwa. Utajaribiwa tena kiotomatiki.',
  error_activation_unreachable:
    'Huduma ya kuwasha haikuweza kufikiwa. Ununuzi wako uko salama; tutajaribu tena.',
  error_store_unavailable: 'Duka halipatikani kwa sasa. Tafadhali jaribu tena baadaye.',
  error_activation_snag:
    'Uwashaji umekwama kidogo — tunajaribu tena kiotomatiki; premium itaonekana hivi punde.',
  error_no_subscription: 'Hakuna usajili uliopatikana kwenye akaunti hii ya duka.',
  error_transfer_failed: 'Usajili haukuweza kuhamishwa. Tafadhali jaribu tena baadaye.',
  error_transfer_recent:
    'Usajili huu ulihamishwa hivi karibuni. Unaweza kuhamishwa tena tarehe {date}.',
  common_node_count: {
    one: '{n} nodi',
    other: '{n} nodi',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Bora sana',
  quality_good: 'Nzuri',
  quality_fair: 'Wastani',
  quality_busy: 'Imejaa',
  quality_untested: 'Haijajaribiwa',
  orb_connected: 'Imeunganishwa',
  orb_connecting: 'Inaunganisha…',
  orb_reconnecting: 'Inaunganisha tena…',
  orb_disconnecting: 'Inakata muunganisho…',
  orb_retry: 'Gusa ili ujaribu tena',
  orb_tap_to_connect: 'Gusa ili uunganishe',
  tier_premium: 'PREMIUM',
  tier_free: 'BURE · 100 KB/s',
  connect_tier_view_plan: 'Tazama mpango wako',
  connect_tier_upgrade: 'Pandisha hadi Premium',
  connect_route_entry: 'Kuingilia {city} · {ip}',
  connect_route_exit: 'Kutokea {city} · {ip}',
  connect_protected: 'Umelindwa',
  connect_protected_for: 'Umelindwa · {elapsed}',
  connect_split_on: 'Split tunneling imewashwa',
  connect_finding_servers: 'Inatafuta seva zenye kasi zaidi…',
  connect_not_connected: 'Haijaunganishwa',
  connect_stat_download: 'Kupakua',
  connect_stat_upload: 'Kupakia',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Data iliyotumika ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Inasasisha seva kutoka mtandao wa Flux…',
  connect_location_auto: 'Otomatiki',
  connect_location_choose: 'Chagua eneo',
  connect_location_tap_to_pick: 'Gusa ili uchague nchi',
  connect_location_nearest: 'Iliyo karibu zaidi: {country}',
  connect_location_summary: '{head} · {ping} ms · mzigo {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Inakata muunganisho…',
  connect_btn_connecting: 'Inaunganisha…',
  connect_btn_disconnect: 'Kata muunganisho',
  connect_btn_reconnect: 'Unganisha tena',
  connect_btn_connect: 'Unganisha',
  connect_mode_fast: 'Haraka',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Uwiano — nchi moja',
  connect_mh_balanced_sub: 'Kuingilia ≠ kutokea, mamlaka moja · ping ~1.3–1.6×',
  connect_mh_max_title: 'Faragha ya juu — mamlaka tofauti',
  connect_mh_max_sub: 'Nchi mbili, waendeshaji wawili · ping ya juu zaidi',
  connect_hop_entry: 'Kuingilia · inaona IP yako',
  connect_hop_exit: 'Kutokea · inaona unakoenda',
  connect_hop_auto: 'Otomatiki',
  connect_mh_tradeoff:
    'Ni polepole zaidi — tarajia ping karibu mara 2 na kasi ya juu ndogo zaidi. Badala yake, hakuna seva moja inayoona wewe ni nani na unakoenda kwa wakati mmoja.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Huzuia trafiki yote VPN ikikatika',
  connect_ks_sub_on: 'Imewashwa — huzuia trafiki yote VPN ikikatika',
  connect_ks_sub_on_android:
    'Imewashwa — huzuia trafiki yote VPN ikikatika. Washa pia “Zuia miunganisho isiyotumia VPN” ili ubaki umelindwa programu ikiwa imefungwa',
  connect_ks_open_settings: 'Fungua mipangilio ya VPN ›',
  connect_blocked_title: 'Intaneti imezuiwa na kill switch',
  connect_blocked_sub:
    'Muunganisho wa VPN umekatika. Hakuna kinachotumwa nje ya VPN wakati CumulusVPN inajaribu kuunganisha tena.',
  connect_blocked_disconnect: 'Kata muunganisho na uzime VPN ›',
  connect_upsell: 'Bure · 100 KB/s — <accent>Pata Premium kwa kasi kamili ›</accent>',
  connect_duration_hours: 'saa {h} dak {m}',
  connect_duration_minutes: 'dak {m} sek {s}',
  connect_duration_seconds: 'sek {s}',
  picker_title: 'Chagua eneo',
  picker_done: 'Nimemaliza',
  picker_retest: '↻ Jaribu tena',
  picker_search_placeholder: 'Tafuta kati ya nchi {n}…',
  picker_auto_title: 'Otomatiki',
  picker_auto_sub: 'Nichagulie nodi iliyo karibu zaidi na isiyo na msongamano',
  picker_empty: 'Hakuna lango linalofikika — vuta chini ili kuonyesha upya.',
  picker_pin: 'Bandika',
  picker_unpin: 'Bandua',
  picker_city_count: {
    one: 'mji {n}',
    other: 'miji {n}',
  },
  picker_any_city: 'Mji wowote',
  picker_any_city_in: 'Mji wowote nchini {country}',
  picker_whole_country: 'Nchi nzima · bora kati ya {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · mzigo {load}%',
  upgrade_title_plan: 'Mpango wako',
  upgrade_title_upgrade: 'Pandisha hadi Premium',
  upgrade_done: 'Nimemaliza',
  upgrade_current_tier: 'Kiwango cha sasa',
  upgrade_free_copy:
    'Toleo la bure lina kikomo cha 100 KB/s. Premium hufungua kasi kamili kwenye kila lango — hakuna akaunti inayohitajika.',
  upgrade_status_active: 'Inatumika',
  upgrade_days_left: {
    one: 'siku imebaki',
    other: 'siku zimebaki',
  },
  upgrade_active_until: 'Inatumika hadi {date}',
  upgrade_full_speed_everywhere: 'Kasi kamili kwenye kila seva.',
  upgrade_perk_full_speed: '✓ Kasi kamili',
  upgrade_perk_every_server: '✓ Kila seva',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Umelipa mara moja — ongeza muda hapa chini wakati wowote; unaongezwa juu ya tarehe yako ya mwisho.',
  upgrade_paid_once: 'Umelipa mara moja — inatumika hadi tarehe iliyo hapo juu.',
  upgrade_iap_checking: 'Inakagua usajili wako…',
  upgrade_iap_renews: 'Husasishwa kiotomatiki',
  upgrade_iap_cancelled_until: 'Umeghairiwa — premium inaendelea hadi {date}',
  upgrade_iap_cancelled_until_period_end:
    'Umeghairiwa — premium inaendelea hadi mwisho wa kipindi kilicholipiwa',
  upgrade_iap_manage: 'Dhibiti',
  upgrade_iap_resubscribe: 'Jisajili tena',
  upgrade_iap_done:
    'Umejisajili — kifaa hiki sasa kinapata kasi kamili kwenye kila seva. Dhibiti au ghairi wakati wowote kwenye akaunti yako ya duka.',
  upgrade_iap_section_renew: 'Sasisha kiotomatiki',
  upgrade_iap_section_subscribe: 'Jisajili',
  upgrade_iap_renew_note:
    'Premium yako ililipwa mara moja. Jisajili ili iendelee kiotomatiki — kila malipo huongeza muda wake juu ya tarehe yako ya mwisho ya sasa, kwa hivyo hupotezi chochote ulicholipia tayari.',
  upgrade_iap_loading: 'Inapakia mipango…',
  upgrade_iap_activating:
    'Inawasha kwenye mtandao uliogatuliwa… kifaa hiki kitapata kasi kamili kwenye kila seva ndani ya dakika moja. Unaweza kuondoka kwenye skrini hii.',
  upgrade_iap_pending_store:
    'Inasubiri duka liidhinishe malipo yako. Premium itawashwa kiotomatiki malipo yakikamilika.',
  upgrade_iap_plan_monthly: 'Kila mwezi',
  upgrade_iap_plan_annual: 'Kila mwaka',
  upgrade_iap_unit_month: '/ mwezi',
  upgrade_iap_unit_year: '/ mwaka',
  upgrade_iap_save_badge: 'Okoa {pct}%',
  upgrade_iap_btn_subscribe: 'Jisajili',
  upgrade_iap_btn_opening: 'Inafungua duka…',
  upgrade_iap_note:
    'Husasishwa kiotomatiki hadi utakapoghairi; ghairi wakati wowote kwenye akaunti yako ya duka. Malipo yanashughulikiwa na duka — hatuoni kadi yako kamwe. Premium yako imeunganishwa na ufunguo wa kifaa hiki, si kifaa kimoja: hifadhi ufunguo wako wa kurejesha (Mipangilio) ili uirejeshe kwenye simu, kompyuta kibao au kompyuta yoyote — hufanya kazi vizuri zaidi kwenye kifaa kimoja kwa wakati mmoja.',
  upgrade_iap_restore: 'Rejesha Ununuzi',
  upgrade_iap_manage_subscription: 'Dhibiti Usajili',
  upgrade_iap_privacy: 'Sera ya Faragha',
  upgrade_iap_terms: 'Masharti ya Matumizi',
  upgrade_iap_transfer_copy:
    'Akaunti yako ya duka ina usajili wa CumulusVPN uliounganishwa na utambulisho mwingine — kifaa hiki kabla ya kusakinishwa upya, au simu nyingine. Uuhamishie kifaa hiki?',
  upgrade_iap_transfer_note:
    'Kisha muda uliobaki wa kipindi cha sasa na usasishaji wote vitafungua kifaa hiki. Utambulisho mwingine utaendelea na premium hadi kipindi chake cha sasa kiishe. Usajili unaweza kuhamishwa mara moja kila siku 30.',
  upgrade_iap_transfer_btn: 'Uhamishe hapa',
  upgrade_iap_transfer_dismiss: 'Si sasa',
  upgrade_iap_offer_ios: 'Una msimbo wa ofa wa App Store?',
  upgrade_iap_offer_android: 'Una msimbo wa promosheni wa Google Play?',
  upgrade_iap_offer_redeem: 'Utumie',
  upgrade_voucher_title: 'Tumia msimbo',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Tumia msimbo',
  upgrade_voucher_btn_checking: 'Inakagua…',
  upgrade_voucher_activating: {
    one: 'Siku {n} ya Premium inawashwa kwenye mtandao uliogatuliwa — itafunguka kwenye kila lango ndani ya dakika moja.',
    other:
      'Siku {n} za Premium zinawashwa kwenye mtandao uliogatuliwa — zitafunguka kwenye kila lango ndani ya dakika moja.',
  },
  upgrade_voucher_error_discount:
    'Huu ni msimbo wa punguzo la kadi — utumie wakati wa kulipa kwenye cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Msimbo huu umekwisha muda wake.',
  upgrade_voucher_error_exhausted: 'Msimbo huu tayari umetumika wote.',
  upgrade_voucher_error_already_redeemed: 'Kifaa hiki tayari kimetumia msimbo huu.',
  upgrade_voucher_error_unavailable:
    'Kutumia misimbo hakupatikani kwa muda — jaribu tena baada ya dakika chache.',
  upgrade_voucher_error_invalid:
    'Msimbo huo si sahihi. Angalia makosa ya uandishi kisha ujaribu tena.',
  upgrade_web_title: 'Lipa kwenye tovuti',
  upgrade_web_copy:
    'FLUX au kadi, kifaa hiki kikiwa kimejazwa tayari — premium itafunguka hapa kiotomatiki.',
  upgrade_web_btn_checkout: 'Fungua malipo',
  upgrade_crypto_free_copy:
    'Toleo la bure lina kikomo cha 100 KB/s. Premium hufungua kasi kamili kwenye kila lango — bila akaunti, unalipa mara moja kwa FLUX kwa siku 30.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ siku 30</unit>',
  upgrade_crypto_title_add: 'Ongeza muda zaidi',
  upgrade_crypto_title_pay: 'Lipa kwa FLUX',
  upgrade_crypto_qr_label: 'Msimbo wa QR wa malipo',
  upgrade_crypto_scan_caption: 'Changanua kwa Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Fungua kwenye wallet →',
  upgrade_crypto_error_no_wallet:
    'Hakuna wallet ya FLUX iliyopatikana. Sakinisha Zelcore au SSP Wallet, au changanua QR / nakili maelezo hapa chini.',
  upgrade_crypto_field_amount: 'Kiasi',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Anwani ya kulipia',
  upgrade_crypto_field_memo: 'Ujumbe (unahitajika)',
  upgrade_crypto_how_title: 'Jinsi inavyofanya kazi',
  upgrade_crypto_step_1:
    'Gusa “Fungua kwenye wallet” (au changanua QR) — wallet yako ya FLUX inafunguka ikiwa na kiasi, anwani na ujumbe vimejazwa tayari.',
  upgrade_crypto_step_2: 'Tuma uhamisho. Ujumbe ndio unaouunganisha na kifaa hiki — usiuondoe.',
  upgrade_crypto_step_3_add:
    'Siku nyingine 30 zinaongezwa juu ya tarehe yako ya sasa ya mwisho ndani ya takriban dakika 1, kwenye kila lango kwa wakati mmoja.',
  upgrade_crypto_step_3_unlock:
    'Kifaa hiki kinafunguka kiotomatiki ndani ya takriban dakika 1, kwenye kila lango kwa wakati mmoja.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Lipia mapema: </lead>tuma kiasi hicho kikizidishwa (mara 2, 3…) katika muamala mmoja ili kuongeza idadi hiyo ya miezi kwa mara moja — k.m. {total} FLUX = mwezi {n}. Miezi ya ziada hujumlishwa (hadi 24), kwa hivyo unaweza kuongeza muda wakati wowote.',
    other:
      '<lead>Lipia mapema: </lead>tuma kiasi hicho kikizidishwa (mara 2, 3…) katika muamala mmoja ili kuongeza idadi hiyo ya miezi kwa mara moja — k.m. {total} FLUX = miezi {n}. Miezi ya ziada hujumlishwa (hadi 24), kwa hivyo unaweza kuongeza muda wakati wowote.',
  },
  upgrade_crypto_note:
    'Malipo yanathibitishwa kwenye blockchain ya Flux na kuunganishwa na ufunguo wa kifaa hiki — hatujui wewe ni nani kamwe, na hakuna akaunti ya kufungua. Gusa na ushikilie sehemu yoyote ili kuinakili.',
  transfer_notice_title: 'Hifadhi ufunguo wako wa kurejesha',
  transfer_notice_body:
    'Premium yako imeunganishwa na utambulisho wa kifaa hiki. Ukiwa na ufunguo wake wa kurejesha, unaweza kuirudisha baada ya kusakinisha programu upya au kwenye simu mpya. Kidhibiti cha manenosiri ni mahali pazuri pa kuuhifadhi.',
  transfer_notice_show_key: 'Onyesha ufunguo wa kurejesha',
  transfer_notice_dismiss: 'Si sasa',
  settings_title: 'Mipangilio',
  settings_done: 'Nimemaliza',
  settings_section_plan: 'Mpango',
  settings_plan_manage_label: 'Dhibiti mpango wako wa Premium',
  settings_plan_upgrade_label: 'Pandisha hadi Premium',
  settings_plan_limited_upgrade: 'Kikomo cha 100 KB/s — gusa ili upandishe',
  settings_plan_limited: 'Kikomo cha 100 KB/s',
  settings_plan_active_until: {
    one: 'Inatumika hadi {date} · imebaki siku {n}',
    other: 'Inatumika hadi {date} · zimebaki siku {n}',
  },
  settings_plan_full_speed: 'Kasi kamili kwenye kila lango',
  settings_section_connection: 'Muunganisho',
  settings_autoconnect_title: 'Unganisha kiotomatiki inapofunguliwa',
  settings_autoconnect_sub: 'Unganisha kiotomatiki programu inapofunguliwa',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Zuia trafiki yote VPN ikikatika',
  settings_stealth_title: 'Hali ya kujificha',
  settings_stealth_sub: 'Huficha trafiki ya VPN ili kupita vizuizi. Ni polepole zaidi.',
  settings_diversity_title: 'Utofauti wa nodi',
  settings_diversity_sub:
    'Lazimisha sehemu ya kuingilia na ya kutokea ya multi-hop ziwe kwenye mitandao tofauti',
  settings_diversity_sub_locked:
    'Lazimisha sehemu ya kuingilia na ya kutokea ya multi-hop ziwe kwenye mitandao tofauti — kata muunganisho ili ubadilishe',
  settings_notif_title: 'Maelezo ya arifa',
  settings_notif_sub: 'Onyesha njia iliyounganishwa kwenye arifa ya kudumu ya VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Utambulisho wako',
  settings_section_language: 'Lugha',
  settings_language_phone: 'Lugha ya simu',
  settings_language_ios_sub: 'Ibadilishe kwenye Mipangilio',
  settings_language_restart: 'Fungua upya CumulusVPN ili kubadilisha mwelekeo wa mpangilio.',
  settings_section_privacy: 'Faragha na usaidizi',
  settings_privacy_data_label: 'Data ambayo CumulusVPN inakusanya na jinsi inavyotumika',
  settings_privacy_data: 'Data tunayokusanya',
  settings_privacy_policy: 'Sera ya Faragha',
  settings_terms: 'Masharti ya Huduma',
  settings_support: 'Usaidizi',
  settings_section_about: 'Kuhusu',
  settings_version: 'Toleo',
  settings_device_code: 'Msimbo wa kifaa',
  settings_device_code_copy_label: 'Nakili msimbo wa kifaa',
  settings_copy: 'Nakili',
  settings_copied: 'Imenakiliwa',
  settings_directory_key: 'Ufunguo wa kuaminika wa saraka',
  settings_footer:
    'VPN ya WireGuard iliyogatuliwa kwenye Flux Cloud. Hakuna kumbukumbu; ufunguo wako unabaki kwenye kifaa hiki, kwenye nakala rudufu yake iliyosimbwa ikiwa imewashwa, na kwenye ufunguo wowote wa kurejesha utakaouhifadhi.',
  flux_powered_by_label: 'Powered by Flux — inafungua runonflux.com',
  dns_default: 'Chaguo-msingi',
  dns_blurb_cloudflare: 'Haraka, bila kuchuja',
  dns_blurb_google: 'Bila kuchuja',
  dns_blurb_quad9: 'Huzuia tovuti hasidi zinazojulikana',
  dns_blurb_dns4eu: 'Iko EU, huzuia programu hasidi na hadaa',
  dns_blurb_adguard: 'Huzuia matangazo na vifuatiliaji',
  dns_blurb_family: 'Huzuia programu hasidi na maudhui ya watu wazima',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, chaguo-msingi. {blurb}',
  dns_privacy_note:
    'Maombi yako ya DNS yanapita kupitia VPN hadi kwa mtoa huduma unayemchagua. Anaona anwani ya seva ya VPN, kamwe si yako.',
  dns_reconnect_note: 'Kuibadilisha huunganisha VPN upya.',
  split_mode_off: 'Zima',
  split_mode_exclude: 'Ondoa vilivyoorodheshwa',
  split_mode_include: 'Hivi pekee',
  split_premium_upsell:
    'Split tunneling ni kipengele cha Premium — pandisha ili kupitisha trafiki unayochagua pekee.',
  split_warn_exclude_device:
    'Trafiki iliyoondolewa inatoka kwenye kifaa hiki bila ulinzi na inaonyesha anwani yako halisi ya IP.',
  split_warn_include:
    'Maeneo yaliyoorodheshwa pekee ndiyo yanalindwa — mengine yote yanaonyesha anwani yako halisi ya IP.',
  split_ios_kill_switch:
    'Kill switch hupitisha trafiki yote kupitia VPN, kwa hivyo sheria hizi hazitumiki ikiwa imewashwa. Zima kill switch ili utumie split tunneling.',
  split_lan_label: 'Ruhusu ufikiaji wa mtandao wa karibu (printa, NAS, casting)',
  split_ios_no_apps:
    'Sheria za kila programu hazipatikani kwenye iPhone na iPad — Apple inaruhusu uelekezaji wa VPN kwa kila programu kwenye vifaa vinavyodhibitiwa na shirika pekee. Sheria za IP zilizo hapa chini zinafanya kazi kama kawaida.',
  split_app_remove_label: 'Ondoa sheria ya programu {label}',
  split_exclude_app: 'Tenga programu…',
  split_add_app: 'Ongeza programu…',
  split_cidr_placeholder: 'mf. 192.168.0.0/16 au 203.0.113.7',
  split_cidr_aria: 'Anwani ya IP au safu ya CIDR',
  split_add: 'Ongeza',
  split_rules_none: 'Bado hakuna sheria za IP — ongeza masafa hapo juu.',
  split_remove_aria: 'Ondoa sheria {value}',
  split_rules_apply_next: 'Sheria zitatumika utakapounganisha tena.',
  split_rules_apply_now: 'Sheria zitatumika utakapounganisha.',
  split_picker_title: 'Chagua programu',
  split_picker_done: 'Nimemaliza',
  split_picker_search: 'Tafuta programu',
  split_picker_failed: 'Imeshindwa kupakia orodha ya programu.',
  split_picker_loading: 'Inapakia programu…',
  split_picker_empty: 'Hakuna programu inayolingana na utafutaji wako.',
  identity_welcome_back: 'Karibu tena — utambulisho huu umerejeshwa kutoka kwenye nakala rudufu.',
  identity_title: 'Hifadhi nakala ya utambulisho',
  identity_backup_off:
    'Imezimwa. Ukifuta programu, utambulisho huu utafutwa pia, isipokuwa kama umehifadhi ufunguo wa kurejesha.',
  identity_backup_cloud:
    'Imehifadhiwa na Google, ikiwa imesimbwa mwisho hadi mwisho kwa kufuli ya skrini yako. Kusakinisha upya au kuweka simu mpya kunaurudisha.',
  identity_backup_keychain:
    'Unahifadhiwa kwenye Keychain ya iPhone hii, kwa hivyo kufuta na kusakinisha programu upya kunaurudisha.',
  identity_backup_device_android:
    'Unabaki kwenye simu hii hata ukisakinisha upya, mradi nakala rudufu ya Google imewashwa. Weka kufuli ya skrini ili pia uuhifadhi na Google, ukiwa umesimbwa mwisho hadi mwisho.',
  identity_backup_unavailable:
    'Haipatikani kwenye simu hii (inahitaji huduma za Google Play). Hifadhi ufunguo wako wa kurejesha badala yake.',
  identity_backup_paused: 'Imesitishwa: nakala rudufu ina utambulisho tofauti (hapa chini).',
  identity_backup_unconfirmed:
    'Imeshindwa kuthibitisha nakala rudufu kwa sasa. Itajaribu tena utakapofungua programu.',
  identity_other_warn:
    'Nakala rudufu ina utambulisho tofauti ({other}). Ikiwa ndio uliolipia, hamia huo.',
  identity_other_warn_with_current:
    'Nakala rudufu ina utambulisho ({other}) tofauti na wa kifaa hiki ({current}). Ikiwa ndio uliolipia, hamia huo.',
  identity_switch_to_it: 'Hamia huo',
  identity_keep_this: 'Baki na huu',
  identity_show_key: 'Onyesha ufunguo wa kurejesha',
  identity_hide_key: 'Ficha ufunguo wa kurejesha',
  identity_key_keep_private:
    'Yeyote mwenye ufunguo huu anapata utambulisho huu na Premium yake. Uweke siri — kidhibiti cha manenosiri ni mahali pazuri. Urejeshe kwenye simu, kompyuta kibao au kompyuta yoyote; hufanya kazi vizuri zaidi kwenye kifaa kimoja kwa wakati mmoja, au kwenye vifaa vilivyounganishwa na nchi tofauti.',
  identity_save_share: 'Hifadhi au shiriki…',
  identity_restore_open: 'Rejesha kwa ufunguo wa kurejesha',
  identity_restore_close: 'Ghairi urejeshaji',
  identity_key_label: 'Ufunguo wa kurejesha',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Rejesha',
  identity_restoring: 'Inarejesha…',
  identity_cancel: 'Ghairi',
  identity_off_title: 'Zima nakala rudufu?',
  identity_off_body:
    'Hii inafuta nakala rudufu. Ukifuta programu baadaye, utambulisho huu — na premium yoyote iliyo juu yake — hauwezi kurejeshwa isipokuwa kama umehifadhi ufunguo wa kurejesha.',
  identity_off_action: 'Zima',
  identity_restore_title: 'Rejesha utambulisho huu?',
  identity_restore_body: 'Kifaa hiki kinahamia utambulisho {next} na VPN inakatika.',
  identity_restore_body_with_current:
    'Kifaa hiki kinahamia utambulisho {next} na VPN inakatika. Premium iliyolipiwa utambulisho wa sasa ({current}) inabaki nao — hifadhi kwanza ufunguo wake wa kurejesha ikiwa utambulisho huo una premium.',
  identity_restored_ok: 'Umerejeshwa. Premium ya utambulisho huu itaonekana ndani ya dakika moja.',
  identity_switch_title: 'Badilisha utambulisho?',
  identity_switch_body: 'Kifaa hiki kinahamia utambulisho uliohifadhiwa {other} na VPN inakatika.',
  identity_switch_body_with_current:
    'Kifaa hiki kinahamia utambulisho uliohifadhiwa {other} na VPN inakatika. Hifadhi kwanza ufunguo wa kurejesha wa utambulisho wa sasa ({current}) ikiwa utambulisho huo una premium.',
  identity_switch_action: 'Badilisha',
  identity_switched_ok:
    'Umebadilishwa. Premium ya utambulisho huu itaonekana ndani ya dakika moja.',
  identity_replace_title: 'Badilisha nakala rudufu?',
  identity_replace_body:
    'Utambulisho uliohifadhiwa {other} hautahifadhiwa tena. Premium yoyote iliyo juu yake itapotea usipokuwa na ufunguo wake wa kurejesha.',
  identity_replace_action: 'Badilisha',
  identity_replaced_ok: 'Utambulisho huu sasa ndio nakala rudufu.',
  disclosure_title: 'Kabla hujaunganisha',
  disclosure_done: 'Nimemaliza',
  disclosure_lede:
    'CumulusVPN ni VPN iliyogatuliwa. Haya ndiyo hasa yanayokusanywa na jinsi yanavyotumika — yote kikamilifu, kabla hujatumia huduma.',
  disclosure_collect_title: 'Tunachokusanya',
  disclosure_collect_1: 'Hakuna kumbukumbu za shughuli, trafiki, DNS wala miunganisho. Kamwe.',
  disclosure_collect_2:
    'Hakuna akaunti, anwani ya barua pepe wala nambari ya simu inayohitajika — utambulisho wako ni ufunguo tu.',
  disclosure_collect_3:
    'Hakuna SDK za takwimu, matangazo au ufuatiliaji za wahusika wengine ndani ya programu hii.',
  disclosure_device_title: 'Kinachobaki kwenye kifaa hiki',
  disclosure_device_1:
    'Jozi yako ya funguo za WireGuard inatengenezwa kwenye kifaa hiki. Ufunguo wa siri hautumwi kamwe kwetu wala kwa lango lolote.',
  disclosure_device_backup_ios:
    'Nakala ya ufunguo inahifadhiwa kwenye Keychain ya iPhone hii, kwa hivyo kufuta na kusakinisha programu upya kunahifadhi utambulisho na mpango wako. Unaweza kuzima hili katika Mipangilio.',
  disclosure_device_backup_android:
    'Nakala ya ufunguo inahifadhiwa kwenye Block Store ya Google — ikiwa imesimbwa mwisho hadi mwisho kwa kufuli ya skrini yako, kwa hivyo si Google wala sisi tunaoweza kuisoma — kwa hivyo kusakinisha upya au kuhamia simu mpya kunahifadhi utambulisho na mpango wako. Unaweza kuzima hili katika Mipangilio.',
  disclosure_device_3:
    'Mapendeleo yako, nchi unazopenda na orodha ya malango iliyohifadhiwa vinahifadhiwa kwenye kifaa hiki pekee.',
  disclosure_gateway_title: 'Kile ambacho lango lazima lione',
  disclosure_gateway_1:
    'Anwani yako ya IP na pakiti zilizosimbwa — hili haliepukiki, ndivyo trafiki inavyoelekezwa kwako.',
  disclosure_gateway_2:
    'Anwani ya IP na pakiti hizo zinatumika tu kubeba kipindi chako na hazihifadhiwi baada ya kipindi kuisha.',
  disclosure_gateway_3: 'Malango yanaendeshwa na waendeshaji huru wa nodi za Flux, si sisi.',
  disclosure_plan_title: 'Mpango wako',
  disclosure_plan_1:
    'Premium ni ya hiari. Ukijisajili ndani ya programu, malipo yanashughulikiwa kikamilifu na duka lako la programu — hatuoni kamwe kadi yako wala utambulisho wako, ila uthibitisho unaofungua premium pekee.',
  disclosure_plan_2:
    'Mpango wako unakaguliwa kwa kutumia ufunguo wako wa umma pekee — hakuna akaunti, hakuna barua pepe, hakuna maelezo ya kibinafsi yanayohifadhiwa.',
  disclosure_privacy_link: 'Soma sera kamili ya faragha',
  disclosure_continue: 'Endelea',
  disclosure_continue_label: 'Endelea kwenye CumulusVPN',
};

/**
 * हिन्दी (Hindi).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const hi: Catalog = {
  common_loading: 'लोड हो रहा है…',
  boot_connecting: 'विकेंद्रीकृत Flux नेटवर्क से कनेक्ट हो रहा है…',
  error_connect_failed: 'कनेक्ट नहीं हो सका।',
  error_boot_failed: 'लोकेशन लोड नहीं हो सकीं। अपना इंटरनेट कनेक्शन जांचें।',
  error_disconnect_failed: 'डिस्कनेक्ट नहीं हो सका।',
  error_purchase_failed: 'खरीदारी पूरी नहीं हुई।',
  error_restore_failed: 'आपकी खरीदारी रिस्टोर नहीं हो सकी।',
  error_identity_failed: 'पहचान बदली नहीं जा सकी।',
  error_identity_replace_failed: 'बैकअप बदला नहीं जा सका।',
  error_split_invalid: 'मान्य IP पता या CIDR रेंज नहीं है।',
  error_killswitch_blocked:
    'किल स्विच चालू है: VPN दोबारा कनेक्ट होने तक सारा इंटरनेट ट्रैफ़िक ब्लॉक है। इसे बंद करने के लिए डिस्कनेक्ट करें।',
  error_connect_timeout: 'कनेक्शन का समय खत्म हो गया। कोई दूसरी लोकेशन आज़माएँ।',
  error_vpn_permission: 'कनेक्ट करने के लिए VPN अनुमति ज़रूरी है।',
  error_no_gateways: 'कोई गेटवे उपलब्ध नहीं',
  error_chain_none_connected: '{chain} आज़माए गए — कोई कनेक्ट नहीं हुआ। कोई दूसरी लोकेशन आज़माएँ।',
  error_route_balanced_mismatch:
    'बैलेंस्ड मोड दोनों हॉप एक ही देश में रखता है, लेकिन एंट्री और एग्ज़िट अलग-अलग देशों पर सेट हैं। दोनों को एक जैसा करें, या किसी एक को ऑटो पर सेट करें।',
  error_route_cross_same:
    'क्रॉस-ज्यूरिस्डिक्शन के लिए दो अलग देश चाहिए, लेकिन एंट्री और एग्ज़िट एक ही देश हैं। किसी एक को बदलें, या उसे ऑटो पर सेट करें।',
  error_route_no_city_route_diverse:
    'इन शहरों के बीच कोई रूट नहीं है। कोई दूसरा शहर चुनें, पूरा देश चुनें, या सेटिंग्स में नोड विविधता बंद करें।',
  error_route_no_city_route:
    'इन शहरों के बीच कोई रूट नहीं है — हो सकता है कि दोनों एक ही उपलब्ध नोड पर हों। कोई दूसरा शहर चुनें, या पूरा देश चुनें।',
  error_route_no_distinct_network:
    'अलग-अलग नेटवर्क वाला कोई रूट उपलब्ध नहीं है। सेटिंग्स में नोड विविधता बंद करें, या अलग एंट्री/एग्ज़िट देश चुनें।',
  error_multihop_no_exit: 'मल्टी-हॉप के लिए एक अलग एग्ज़िट गेटवे चाहिए',
  error_identity_unreadable: 'बैकअप की गई पहचान पढ़ी नहीं जा सकी। फिर से कोशिश करें।',
  error_key_checksum: 'इस कुंजी में टाइपिंग की गलती है। इसे एक-एक अक्षर करके जाँचें।',
  error_key_version: 'यह कुंजी CumulusVPN के नए वर्शन की है। ऐप अपडेट करें, फिर से कोशिश करें।',
  error_key_invalid: 'यह CumulusVPN की रिकवरी कुंजी जैसी नहीं लगती।',
  error_identity_same: 'यह पहले से ही इस डिवाइस की पहचान है।',
  error_purchase_unverified: 'खरीदारी की पुष्टि नहीं हो सकी। इसे अपने-आप फिर से आज़माया जाएगा।',
  error_activation_unreachable:
    'एक्टिवेशन सेवा तक पहुँचा नहीं जा सका। आपकी खरीदारी सुरक्षित है; हम फिर से कोशिश करेंगे।',
  error_store_unavailable: 'स्टोर अभी उपलब्ध नहीं है। कृपया बाद में फिर से कोशिश करें।',
  error_activation_snag:
    'एक्टिवेशन में थोड़ी रुकावट आई — हम अपने-आप फिर से कोशिश कर रहे हैं; प्रीमियम जल्द ही दिखेगा।',
  error_no_subscription: 'इस स्टोर खाते में कोई सदस्यता नहीं मिली।',
  error_transfer_failed: 'सदस्यता ट्रांसफ़र नहीं हो सकी। कृपया बाद में फिर से कोशिश करें।',
  error_transfer_recent:
    'यह सदस्यता हाल ही में ले जाई गई थी। इसे {date} को फिर से ले जाया जा सकता है।',
  common_node_count: {
    one: '{n} नोड',
    other: '{n} नोड्स',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'बहुत बढ़िया',
  quality_good: 'अच्छा',
  quality_fair: 'ठीक-ठाक',
  quality_busy: 'ज़्यादा लोड',
  quality_untested: 'जाँचा नहीं गया',
  orb_connected: 'कनेक्टेड',
  orb_connecting: 'कनेक्ट हो रहा है…',
  orb_reconnecting: 'फिर से कनेक्ट हो रहा है…',
  orb_disconnecting: 'डिस्कनेक्ट हो रहा है…',
  orb_retry: 'फिर से कोशिश करने के लिए टैप करें',
  orb_tap_to_connect: 'कनेक्ट करने के लिए टैप करें',
  tier_premium: 'प्रीमियम',
  tier_free: 'मुफ़्त · 100 KB/s',
  connect_tier_view_plan: 'अपना प्लान देखें',
  connect_tier_upgrade: 'प्रीमियम में अपग्रेड करें',
  connect_route_entry: 'एंट्री {city} · {ip}',
  connect_route_exit: 'एग्ज़िट {city} · {ip}',
  connect_protected: 'सुरक्षित',
  connect_protected_for: 'सुरक्षित · {elapsed}',
  connect_split_on: 'स्प्लिट टनलिंग चालू',
  connect_finding_servers: 'सबसे तेज़ सर्वर खोजे जा रहे हैं…',
  connect_not_connected: 'कनेक्टेड नहीं',
  connect_stat_download: 'डाउनलोड',
  connect_stat_upload: 'अपलोड',
  connect_stat_ping: 'पिंग',
  connect_data_used: 'इस्तेमाल हुआ डेटा ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Flux नेटवर्क से सर्वर अपडेट हो रहे हैं…',
  connect_location_auto: 'अपने-आप',
  connect_location_choose: 'लोकेशन चुनें',
  connect_location_tap_to_pick: 'देश चुनने के लिए टैप करें',
  connect_location_nearest: 'सबसे नज़दीक: {country}',
  connect_location_summary: '{head} · {ping} ms · {load}% लोड · {verdict} · {nodes}',
  connect_btn_disconnecting: 'डिस्कनेक्ट हो रहा है…',
  connect_btn_connecting: 'कनेक्ट हो रहा है…',
  connect_btn_disconnect: 'डिस्कनेक्ट करें',
  connect_btn_reconnect: 'फिर से कनेक्ट करें',
  connect_btn_connect: 'कनेक्ट करें',
  connect_mode_fast: 'तेज़',
  connect_mode_multihop: 'मल्टी-हॉप',
  connect_mh_balanced_title: 'बैलेंस्ड — एक ही देश',
  connect_mh_balanced_sub: 'एंट्री ≠ एग्ज़िट, एक ज्यूरिस्डिक्शन · ~1.3–1.6× पिंग',
  connect_mh_max_title: 'अधिकतम प्राइवेसी — दो ज्यूरिस्डिक्शन',
  connect_mh_max_sub: 'दो देश, दो ऑपरेटर · सबसे ज़्यादा पिंग',
  connect_hop_entry: 'एंट्री · आपकी IP देखता है',
  connect_hop_exit: 'एग्ज़िट · आपकी मंज़िल देखता है',
  connect_hop_auto: 'ऑटो',
  connect_mh_tradeoff:
    'धीमा — पिंग लगभग 2× और अधिकतम स्पीड कम रहेगी। बदले में, कोई भी एक सर्वर यह नहीं देख पाता कि आप कौन हैं और कहाँ जा रहे हैं, दोनों एक साथ।',
  connect_ks_title: 'किल स्विच',
  connect_ks_sub_off: 'VPN कभी भी कट जाए तो सारा ट्रैफ़िक ब्लॉक करता है',
  connect_ks_sub_on: 'चालू — VPN कट जाए तो सारा ट्रैफ़िक ब्लॉक करता है',
  connect_ks_sub_on_android:
    'चालू — VPN कट जाए तो सारा ट्रैफ़िक ब्लॉक करता है। ऐप बंद होने पर भी सुरक्षित रहने के लिए “VPN के बिना कनेक्शन ब्लॉक करें” भी चालू करें',
  connect_ks_open_settings: 'VPN सेटिंग्स खोलें ›',
  connect_blocked_title: 'किल स्विच ने इंटरनेट ब्लॉक किया है',
  connect_blocked_sub:
    'VPN कनेक्शन टूट गया। जब तक CumulusVPN फिर से कनेक्ट करने की कोशिश कर रहा है, VPN के बाहर कुछ भी नहीं भेजा जाता।',
  connect_blocked_disconnect: 'डिस्कनेक्ट करें और VPN बंद करें ›',
  connect_upsell: 'मुफ़्त · 100 KB/s — <accent>पूरी स्पीड के लिए प्रीमियम लें ›</accent>',
  connect_duration_hours: '{h} घं {m} मि',
  connect_duration_minutes: '{m} मि {s} से',
  connect_duration_seconds: '{s} से',
  picker_title: 'लोकेशन चुनें',
  picker_done: 'हो गया',
  picker_retest: '↻ फिर से जाँचें',
  picker_search_placeholder: '{n} देशों में खोजें…',
  picker_auto_title: 'अपने-आप',
  picker_auto_sub: 'मेरे लिए सबसे नज़दीकी, सबसे कम लोड वाला नोड चुनें',
  picker_empty: 'कोई गेटवे उपलब्ध नहीं — रीफ़्रेश करने के लिए नीचे खींचें।',
  picker_pin: 'पिन करें',
  picker_unpin: 'अनपिन करें',
  picker_city_count: {
    one: '{n} शहर',
    other: '{n} शहर',
  },
  picker_any_city: 'कोई भी शहर',
  picker_any_city_in: '{country} में कोई भी शहर',
  picker_whole_country: 'पूरा देश · {nodes} में से सबसे अच्छा',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load}% लोड',
  upgrade_title_plan: 'आपका प्लान',
  upgrade_title_upgrade: 'प्रीमियम में अपग्रेड करें',
  upgrade_done: 'हो गया',
  upgrade_current_tier: 'मौजूदा प्लान',
  upgrade_free_copy:
    'मुफ़्त वर्शन की स्पीड 100 KB/s तक सीमित है। प्रीमियम हर गेटवे पर पूरी स्पीड देता है — किसी खाते की ज़रूरत नहीं।',
  upgrade_status_active: 'सक्रिय',
  upgrade_days_left: {
    one: 'दिन बाकी',
    other: 'दिन बाकी',
  },
  upgrade_active_until: '{date} तक सक्रिय',
  upgrade_full_speed_everywhere: 'हर सर्वर पर पूरी स्पीड।',
  upgrade_perk_full_speed: '✓ पूरी स्पीड',
  upgrade_perk_every_server: '✓ हर सर्वर',
  upgrade_perk_split_tunnel: '✓ स्प्लिट टनलिंग',
  upgrade_paid_once_add_time:
    'एक बार भुगतान किया गया — नीचे कभी भी समय जोड़ें; यह आपकी समाप्ति तिथि में जुड़ जाता है।',
  upgrade_paid_once: 'एक बार भुगतान किया गया — यह ऊपर दी गई तारीख तक सक्रिय रहता है।',
  upgrade_iap_checking: 'आपकी सदस्यता जाँची जा रही है…',
  upgrade_iap_renews: 'अपने-आप रिन्यू होती है',
  upgrade_iap_cancelled_until: 'रद्द — प्रीमियम {date} तक रहेगा',
  upgrade_iap_cancelled_until_period_end: 'रद्द — प्रीमियम भुगतान की गई अवधि के अंत तक रहेगा',
  upgrade_iap_manage: 'मैनेज करें',
  upgrade_iap_resubscribe: 'फिर से सब्सक्राइब करें',
  upgrade_iap_done:
    'सब्सक्राइब हो गया — इस डिवाइस को अब हर सर्वर पर पूरी स्पीड मिलती है। अपने स्टोर खाते में कभी भी मैनेज या रद्द करें।',
  upgrade_iap_section_renew: 'अपने-आप रिन्यू करें',
  upgrade_iap_section_subscribe: 'सब्सक्राइब करें',
  upgrade_iap_renew_note:
    'आपके प्रीमियम का भुगतान एक बार हुआ था। इसे अपने-आप जारी रखने के लिए सब्सक्राइब करें — हर भुगतान का समय आपकी मौजूदा समाप्ति तिथि के ऊपर जुड़ता है, इसलिए जो आप पहले चुका चुके हैं वह बेकार नहीं जाता।',
  upgrade_iap_loading: 'प्लान लोड हो रहे हैं…',
  upgrade_iap_activating:
    'विकेंद्रीकृत नेटवर्क पर सक्रिय किया जा रहा है… एक मिनट के भीतर इस डिवाइस को हर सर्वर पर पूरी स्पीड मिलने लगेगी। आप यह स्क्रीन छोड़ सकते हैं।',
  upgrade_iap_pending_store:
    'स्टोर से आपके भुगतान की मंज़ूरी का इंतज़ार है। भुगतान पूरा होते ही प्रीमियम अपने-आप सक्रिय हो जाएगा।',
  upgrade_iap_plan_monthly: 'मासिक',
  upgrade_iap_plan_annual: 'वार्षिक',
  upgrade_iap_unit_month: '/ माह',
  upgrade_iap_unit_year: '/ वर्ष',
  upgrade_iap_save_badge: '{pct}% बचाएँ',
  upgrade_iap_btn_subscribe: 'सब्सक्राइब करें',
  upgrade_iap_btn_opening: 'स्टोर खुल रहा है…',
  upgrade_iap_note:
    'रद्द करने तक अपने-आप रिन्यू होती है; अपने स्टोर खाते में कभी भी रद्द करें। भुगतान स्टोर संभालता है — हम आपका कार्ड कभी नहीं देखते। आपका प्रीमियम इस डिवाइस की कुंजी से जुड़ा है, किसी एक डिवाइस से नहीं: अपनी रिकवरी कुंजी सेव करें (सेटिंग्स), ताकि इसे किसी भी फ़ोन, टैबलेट या कंप्यूटर पर रिस्टोर कर सकें — यह एक समय में एक डिवाइस पर सबसे अच्छा काम करता है।',
  upgrade_iap_restore: 'खरीदारी रिस्टोर करें',
  upgrade_iap_manage_subscription: 'सदस्यता मैनेज करें',
  upgrade_iap_privacy: 'प्राइवेसी नीति',
  upgrade_iap_terms: 'उपयोग की शर्तें',
  upgrade_iap_transfer_copy:
    'आपके स्टोर खाते में एक CumulusVPN सदस्यता है जो किसी दूसरी पहचान से जुड़ी है — रीइंस्टॉल से पहले का यही डिवाइस, या कोई दूसरा फ़ोन। क्या इसे इस डिवाइस पर ले आएँ?',
  upgrade_iap_transfer_note:
    'इसके बाद मौजूदा अवधि का बाकी हिस्सा और सभी रिन्यूअल इस डिवाइस को अनलॉक करेंगे। दूसरी पहचान के पास उसकी मौजूदा अवधि खत्म होने तक प्रीमियम रहेगा। सदस्यता 30 दिनों में एक बार ही ले जाई जा सकती है।',
  upgrade_iap_transfer_btn: 'इसे यहाँ लाएँ',
  upgrade_iap_transfer_dismiss: 'अभी नहीं',
  upgrade_iap_offer_ios: 'App Store ऑफ़र कोड है?',
  upgrade_iap_offer_android: 'Google Play प्रोमो कोड है?',
  upgrade_iap_offer_redeem: 'इस्तेमाल करें',
  upgrade_voucher_title: 'कोड रिडीम करें',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'रिडीम करें',
  upgrade_voucher_btn_checking: 'जाँच हो रही है…',
  upgrade_voucher_activating: {
    one: '{n} दिन का प्रीमियम विकेंद्रीकृत नेटवर्क पर सक्रिय हो रहा है — यह एक मिनट के भीतर हर गेटवे पर अनलॉक हो जाएगा।',
    other:
      '{n} दिनों का प्रीमियम विकेंद्रीकृत नेटवर्क पर सक्रिय हो रहा है — यह एक मिनट के भीतर हर गेटवे पर अनलॉक हो जाएगा।',
  },
  upgrade_voucher_error_discount:
    'यह कार्ड डिस्काउंट कोड है — इसे cumulusvpn.com पर चेकआउट के समय लगाएँ।',
  upgrade_voucher_error_expired: 'इस कोड की अवधि समाप्त हो चुकी है।',
  upgrade_voucher_error_exhausted: 'यह कोड पहले ही पूरी तरह इस्तेमाल हो चुका है।',
  upgrade_voucher_error_already_redeemed: 'यह डिवाइस यह कोड पहले ही रिडीम कर चुका है।',
  upgrade_voucher_error_unavailable:
    'रिडीम करना कुछ देर के लिए उपलब्ध नहीं है — कुछ मिनट बाद फिर से कोशिश करें।',
  upgrade_voucher_error_invalid: 'यह कोड मान्य नहीं है। टाइपिंग की गलती जाँचें और फिर कोशिश करें।',
  upgrade_web_title: 'वेबसाइट पर भुगतान करें',
  upgrade_web_copy:
    'FLUX या कार्ड से, यह डिवाइस पहले से भरा हुआ — प्रीमियम यहाँ अपने-आप अनलॉक हो जाएगा।',
  upgrade_web_btn_checkout: 'चेकआउट खोलें',
  upgrade_crypto_free_copy:
    'मुफ़्त वर्शन की स्पीड 100 KB/s तक सीमित है। प्रीमियम हर गेटवे पर पूरी स्पीड देता है — कोई खाता नहीं, 30 दिनों के लिए FLUX में एक बार भुगतान।',
  upgrade_crypto_price_label: 'प्रीमियम',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 दिन</unit>',
  upgrade_crypto_title_add: 'और समय जोड़ें',
  upgrade_crypto_title_pay: 'FLUX से भुगतान करें',
  upgrade_crypto_qr_label: 'भुगतान QR कोड',
  upgrade_crypto_scan_caption: 'Zelcore / SSP Wallet से स्कैन करें',
  upgrade_crypto_btn_open_wallet: 'वॉलेट में खोलें →',
  upgrade_crypto_error_no_wallet:
    'कोई FLUX वॉलेट नहीं मिला। Zelcore या SSP Wallet इंस्टॉल करें, या QR स्कैन करें / नीचे दी गई जानकारी कॉपी करें।',
  upgrade_crypto_field_amount: 'राशि',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'भुगतान का पता',
  upgrade_crypto_field_memo: 'मैसेज (आवश्यक)',
  upgrade_crypto_how_title: 'यह कैसे काम करता है',
  upgrade_crypto_step_1:
    '“वॉलेट में खोलें” पर टैप करें (या QR स्कैन करें) — आपका FLUX वॉलेट राशि, पता और मैसेज पहले से भरे हुए खुलेगा।',
  upgrade_crypto_step_2: 'ट्रांसफ़र भेजें। मैसेज ही इसे इस डिवाइस से जोड़ता है — इसे न हटाएँ।',
  upgrade_crypto_step_3_add:
    'लगभग 1 मिनट में आपकी मौजूदा समाप्ति तिथि के ऊपर 30 दिन और जुड़ जाते हैं, सभी गेटवे पर एक साथ।',
  upgrade_crypto_step_3_unlock:
    'लगभग 1 मिनट में यह डिवाइस अपने-आप अनलॉक हो जाता है, सभी गेटवे पर एक साथ।',
  upgrade_crypto_prepay_tip: {
    one: '<lead>पहले से भुगतान करें: </lead>राशि का गुणज भेजकर एक साथ उतने महीने जोड़ें — जैसे {total} FLUX = {n} महीना। अतिरिक्त महीने जुड़ते जाते हैं (24 तक), इसलिए आप कभी भी टॉप अप कर सकते हैं।',
    other:
      '<lead>पहले से भुगतान करें: </lead>राशि का गुणज भेजकर एक साथ उतने महीने जोड़ें — जैसे {total} FLUX = {n} महीने। अतिरिक्त महीने जुड़ते जाते हैं (24 तक), इसलिए आप कभी भी टॉप अप कर सकते हैं।',
  },
  upgrade_crypto_note:
    'भुगतान की पुष्टि Flux ब्लॉकचेन पर होती है और यह इस डिवाइस की कुंजी से जुड़ जाता है — हम कभी नहीं जानते कि आप कौन हैं, और कोई खाता नहीं बनाना पड़ता। किसी भी फ़ील्ड को कॉपी करने के लिए उसे टैप करके दबाए रखें।',
  transfer_notice_title: 'अपनी रिकवरी कुंजी सेव करें',
  transfer_notice_body:
    'आपका प्रीमियम इस डिवाइस की पहचान से जुड़ा है। इसकी रिकवरी कुंजी से आप ऐप रीइंस्टॉल करने के बाद या नए फ़ोन पर इसे वापस ला सकते हैं। इसे रखने के लिए पासवर्ड मैनेजर एक अच्छी जगह है।',
  transfer_notice_show_key: 'रिकवरी कुंजी दिखाएँ',
  transfer_notice_dismiss: 'अभी नहीं',
  settings_title: 'सेटिंग्स',
  settings_done: 'हो गया',
  settings_section_plan: 'प्लान',
  settings_plan_manage_label: 'अपना प्रीमियम प्लान मैनेज करें',
  settings_plan_upgrade_label: 'प्रीमियम में अपग्रेड करें',
  settings_plan_limited_upgrade: '100 KB/s तक सीमित — अपग्रेड करने के लिए टैप करें',
  settings_plan_limited: '100 KB/s तक सीमित',
  settings_plan_active_until: {
    one: '{date} तक सक्रिय · {n} दिन बाकी',
    other: '{date} तक सक्रिय · {n} दिन बाकी',
  },
  settings_plan_full_speed: 'हर गेटवे पर पूरी स्पीड',
  settings_section_connection: 'कनेक्शन',
  settings_autoconnect_title: 'लॉन्च पर अपने-आप कनेक्ट करें',
  settings_autoconnect_sub: 'ऐप खुलने पर अपने-आप कनेक्ट करें',
  settings_killswitch_title: 'किल स्विच',
  settings_killswitch_sub: 'VPN कट जाए तो सारा ट्रैफ़िक ब्लॉक करें',
  settings_stealth_title: 'स्टेल्थ मोड',
  settings_stealth_sub: 'ब्लॉकिंग से बचने के लिए VPN ट्रैफ़िक को छिपाता है। धीमा है।',
  settings_diversity_title: 'नोड विविधता',
  settings_diversity_sub: 'मल्टी-हॉप की एंट्री और एग्ज़िट को अलग-अलग नेटवर्क पर रखें',
  settings_diversity_sub_locked:
    'मल्टी-हॉप की एंट्री और एग्ज़िट को अलग-अलग नेटवर्क पर रखें — बदलने के लिए डिस्कनेक्ट करें',
  settings_notif_title: 'नोटिफ़िकेशन विवरण',
  settings_notif_sub: 'चालू VPN नोटिफ़िकेशन में कनेक्टेड रूट दिखाएँ',
  settings_section_dns: 'DNS',
  settings_section_split: 'स्प्लिट टनलिंग',
  settings_section_identity: 'आपकी पहचान',
  settings_section_privacy: 'प्राइवेसी और सहायता',
  settings_privacy_data_label: 'CumulusVPN कौन-सा डेटा इकट्ठा करता है और उसका उपयोग कैसे होता है',
  settings_privacy_data: 'हम कौन-सा डेटा इकट्ठा करते हैं',
  settings_privacy_policy: 'प्राइवेसी नीति',
  settings_terms: 'सेवा की शर्तें',
  settings_support: 'सहायता',
  settings_section_about: 'जानकारी',
  settings_version: 'वर्शन',
  settings_device_code: 'डिवाइस कोड',
  settings_device_code_copy_label: 'डिवाइस कोड कॉपी करें',
  settings_copy: 'कॉपी करें',
  settings_copied: 'कॉपी हो गया',
  settings_directory_key: 'डायरेक्टरी ट्रस्ट कुंजी',
  settings_footer:
    'Flux Cloud पर विकेंद्रीकृत WireGuard VPN। कोई लॉग नहीं; आपकी कुंजी इसी डिवाइस पर रहती है, बैकअप चालू होने पर उसके एन्क्रिप्टेड बैकअप में, और आपकी सेव की गई किसी भी रिकवरी कुंजी में।',
  flux_powered_by_label: 'Powered by Flux — runonflux.com खोलता है',
  dns_default: 'डिफ़ॉल्ट',
  dns_blurb_cloudflare: 'तेज़, कोई फ़िल्टरिंग नहीं',
  dns_blurb_google: 'कोई फ़िल्टरिंग नहीं',
  dns_blurb_quad9: 'ज्ञात हानिकारक साइटें ब्लॉक करता है',
  dns_blurb_dns4eu: 'ईयू-आधारित, मैलवेयर और फ़िशिंग ब्लॉक करता है',
  dns_blurb_adguard: 'विज्ञापन और ट्रैकर ब्लॉक करता है',
  dns_blurb_family: 'मैलवेयर और वयस्क सामग्री ब्लॉक करता है',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, डिफ़ॉल्ट। {blurb}',
  dns_privacy_note:
    'आपके DNS लुकअप VPN के ज़रिए आपके चुने हुए प्रोवाइडर तक जाते हैं। उसे VPN सर्वर का पता दिखता है, आपका कभी नहीं।',
  dns_reconnect_note: 'इसे बदलने पर VPN फिर से कनेक्ट होता है।',
  split_mode_off: 'बंद',
  split_mode_exclude: 'सूचीबद्ध को बाहर रखें',
  split_mode_include: 'केवल ये',
  split_premium_upsell:
    'स्प्लिट टनलिंग एक प्रीमियम फ़ीचर है — सिर्फ़ अपना चुना हुआ ट्रैफ़िक रूट करने के लिए अपग्रेड करें।',
  split_warn_exclude_device:
    'बाहर रखा गया ट्रैफ़िक बिना सुरक्षा के इस डिवाइस से निकलता है और आपका असली IP पता दिखाता है।',
  split_warn_include: 'केवल सूचीबद्ध गंतव्य सुरक्षित हैं — बाकी सब आपका असली IP पता दिखाता है।',
  split_ios_kill_switch:
    'किल स्विच सारा ट्रैफ़िक VPN से भेजता है, इसलिए इसके चालू रहते ये नियम लागू नहीं होते। स्प्लिट टनलिंग इस्तेमाल करने के लिए किल स्विच बंद करें।',
  split_lan_label: 'लोकल नेटवर्क एक्सेस की अनुमति दें (प्रिंटर, NAS, कास्टिंग)',
  split_ios_no_apps:
    'ऐप के हिसाब से नियम iPhone और iPad पर उपलब्ध नहीं हैं — Apple ऐप के हिसाब से VPN रूटिंग सिर्फ़ किसी संगठन द्वारा मैनेज किए गए डिवाइस पर ही देता है। नीचे दिए IP नियम सामान्य रूप से काम करते हैं।',
  split_app_remove_label: 'ऐप नियम {label} हटाएँ',
  split_exclude_app: 'कोई ऐप बाहर रखें…',
  split_add_app: 'ऐप जोड़ें…',
  split_cidr_placeholder: 'जैसे 192.168.0.0/16 या 203.0.113.7',
  split_cidr_aria: 'IP पता या CIDR रेंज',
  split_add: 'जोड़ें',
  split_rules_none: 'अभी कोई IP नियम नहीं — ऊपर एक रेंज जोड़ें।',
  split_remove_aria: 'नियम {value} हटाएँ',
  split_rules_apply_next: 'नियम अगली बार कनेक्ट करने पर लागू होंगे।',
  split_rules_apply_now: 'नियम कनेक्ट करने पर लागू होंगे।',
  split_picker_title: 'ऐप चुनें',
  split_picker_done: 'हो गया',
  split_picker_search: 'ऐप खोजें',
  split_picker_failed: 'ऐप सूची लोड नहीं हो सकी।',
  split_picker_loading: 'ऐप लोड हो रहे हैं…',
  split_picker_empty: 'आपकी खोज से कोई ऐप मेल नहीं खाता।',
  identity_welcome_back: 'वापसी पर स्वागत है — यह पहचान बैकअप से रिस्टोर की गई।',
  identity_title: 'पहचान का बैकअप',
  identity_backup_off:
    'बंद। ऐप डिलीट करने पर यह पहचान भी डिलीट हो जाएगी, जब तक आपने रिकवरी कुंजी सेव न की हो।',
  identity_backup_cloud:
    'Google के साथ बैकअप, आपके स्क्रीन लॉक से एंड-टू-एंड एन्क्रिप्टेड। रीइंस्टॉल करने या नया फ़ोन सेट करने पर यह वापस आ जाती है।',
  identity_backup_keychain:
    'इस iPhone के Keychain में रखी जाती है, इसलिए ऐप डिलीट करके फिर से इंस्टॉल करने पर यह वापस आ जाती है।',
  identity_backup_device_android:
    'Google बैकअप चालू रहने तक रीइंस्टॉल के बाद भी इस फ़ोन पर रहती है। Google के साथ एंड-टू-एंड एन्क्रिप्टेड बैकअप के लिए स्क्रीन लॉक भी सेट करें।',
  identity_backup_unavailable:
    'इस फ़ोन पर उपलब्ध नहीं (इसके लिए Google Play सेवाएँ चाहिए)। इसके बजाय अपनी रिकवरी कुंजी सेव करें।',
  identity_backup_paused: 'रुका हुआ: बैकअप में एक अलग पहचान है (नीचे)।',
  identity_backup_unconfirmed:
    'अभी बैकअप की पुष्टि नहीं हो सकी। अगली बार ऐप खोलने पर फिर से कोशिश होगी।',
  identity_other_warn:
    'बैकअप में एक अलग पहचान ({other}) है। अगर आपने उसी के लिए भुगतान किया था, तो उस पर स्विच करें।',
  identity_other_warn_with_current:
    'बैकअप में इस डिवाइस ({current}) से अलग पहचान ({other}) है। अगर आपने उसी के लिए भुगतान किया था, तो उस पर स्विच करें।',
  identity_switch_to_it: 'उस पर स्विच करें',
  identity_keep_this: 'यही रखें',
  identity_show_key: 'रिकवरी कुंजी दिखाएँ',
  identity_hide_key: 'रिकवरी कुंजी छिपाएँ',
  identity_key_keep_private:
    'जिसके पास भी यह कुंजी है, उसे यह पहचान और इसका प्रीमियम मिल जाता है। इसे निजी रखें — पासवर्ड मैनेजर एक अच्छी जगह है। इसे किसी भी फ़ोन, टैबलेट या कंप्यूटर पर रिस्टोर करें; यह एक समय में एक डिवाइस पर, या अलग-अलग देशों से जुड़े डिवाइस पर सबसे अच्छा काम करता है।',
  identity_save_share: 'सेव या शेयर करें…',
  identity_restore_open: 'रिकवरी कुंजी से रिस्टोर करें',
  identity_restore_close: 'रिस्टोर रद्द करें',
  identity_key_label: 'रिकवरी कुंजी',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'रिस्टोर करें',
  identity_restoring: 'रिस्टोर हो रहा है…',
  identity_cancel: 'रद्द करें',
  identity_off_title: 'बैकअप बंद करें?',
  identity_off_body:
    'इससे बैकअप डिलीट हो जाएगा। अगर आप फिर ऐप डिलीट करते हैं, तो यह पहचान — और इस पर मौजूद प्रीमियम — वापस नहीं लाई जा सकती, जब तक आपने रिकवरी कुंजी सेव न की हो।',
  identity_off_action: 'बंद करें',
  identity_restore_title: 'यह पहचान रिस्टोर करें?',
  identity_restore_body: 'यह डिवाइस पहचान {next} पर स्विच हो जाएगा और VPN डिस्कनेक्ट हो जाएगा।',
  identity_restore_body_with_current:
    'यह डिवाइस पहचान {next} पर स्विच हो जाएगा और VPN डिस्कनेक्ट हो जाएगा। मौजूदा पहचान ({current}) के लिए चुकाया गया प्रीमियम उसी के पास रहेगा — अगर उस पर प्रीमियम है, तो पहले उसकी रिकवरी कुंजी सेव करें।',
  identity_restored_ok: 'रिस्टोर हो गया। इस पहचान का प्रीमियम एक मिनट के भीतर दिखेगा।',
  identity_switch_title: 'पहचान बदलें?',
  identity_switch_body:
    'यह डिवाइस बैकअप की गई पहचान {other} पर स्विच हो जाएगा और VPN डिस्कनेक्ट हो जाएगा।',
  identity_switch_body_with_current:
    'यह डिवाइस बैकअप की गई पहचान {other} पर स्विच हो जाएगा और VPN डिस्कनेक्ट हो जाएगा। अगर मौजूदा पहचान ({current}) पर प्रीमियम है, तो पहले उसकी रिकवरी कुंजी सेव करें।',
  identity_switch_action: 'स्विच करें',
  identity_switched_ok: 'स्विच हो गया। इस पहचान का प्रीमियम एक मिनट के भीतर दिखेगा।',
  identity_replace_title: 'बैकअप बदलें?',
  identity_replace_body:
    'बैकअप की गई पहचान {other} का अब बैकअप नहीं रहेगा। अगर आपके पास उसकी रिकवरी कुंजी नहीं है, तो उस पर मौजूद प्रीमियम खो जाएगा।',
  identity_replace_action: 'बदलें',
  identity_replaced_ok: 'अब यही पहचान बैकअप में है।',
  disclosure_title: 'कनेक्ट करने से पहले',
  disclosure_done: 'हो गया',
  disclosure_lede:
    'CumulusVPN एक विकेंद्रीकृत VPN है। सेवा इस्तेमाल करने से पहले, यहाँ पूरी और सटीक जानकारी है कि क्या इकट्ठा किया जाता है और उसका उपयोग कैसे होता है।',
  disclosure_collect_title: 'हम क्या इकट्ठा करते हैं',
  disclosure_collect_1: 'कोई गतिविधि, ट्रैफ़िक, DNS या कनेक्शन लॉग नहीं। कभी नहीं।',
  disclosure_collect_2:
    'किसी खाते, ईमेल पते या फ़ोन नंबर की ज़रूरत नहीं — आपकी पहचान सिर्फ़ एक कुंजी है।',
  disclosure_collect_3:
    'इस ऐप में कोई थर्ड-पार्टी एनालिटिक्स, विज्ञापन या ट्रैकिंग SDK शामिल नहीं है।',
  disclosure_device_title: 'इस डिवाइस पर क्या रहता है',
  disclosure_device_1:
    'आपकी WireGuard कुंजी-जोड़ी इसी डिवाइस पर बनती है। प्राइवेट कुंजी कभी भी हमें या किसी गेटवे को नहीं भेजी जाती।',
  disclosure_device_backup_ios:
    'कुंजी की एक कॉपी इस iPhone के Keychain में रखी जाती है, इसलिए ऐप डिलीट करके फिर से इंस्टॉल करने पर आपकी पहचान और प्लान बने रहते हैं। आप इसे सेटिंग्स में बंद कर सकते हैं।',
  disclosure_device_backup_android:
    'कुंजी की एक कॉपी Google के Block Store में बैकअप की जाती है — आपके स्क्रीन लॉक से एंड-टू-एंड एन्क्रिप्टेड, इसलिए न Google और न हम इसे पढ़ सकते हैं — ताकि रीइंस्टॉल करने या नए फ़ोन पर जाने पर आपकी पहचान और प्लान बने रहें। आप इसे सेटिंग्स में बंद कर सकते हैं।',
  disclosure_device_3:
    'आपकी प्राथमिकताएँ, पसंदीदा देश और गेटवे की कैश की गई सूची सिर्फ़ इसी डिवाइस पर रखी जाती हैं।',
  disclosure_gateway_title: 'गेटवे को अनिवार्य रूप से क्या दिखता है',
  disclosure_gateway_1:
    'आपका IP पता और एन्क्रिप्टेड पैकेट — यह अनिवार्य है, इसी से ट्रैफ़िक आप तक पहुँचाया जाता है।',
  disclosure_gateway_2:
    'आपका IP पता और पैकेट सिर्फ़ आपके सेशन को आगे पहुँचाने के लिए इस्तेमाल होते हैं और सेशन खत्म होने के बाद रखे नहीं जाते।',
  disclosure_gateway_3: 'गेटवे स्वतंत्र Flux नोड ऑपरेटर चलाते हैं, हम नहीं।',
  disclosure_plan_title: 'आपका प्लान',
  disclosure_plan_1:
    'प्रीमियम वैकल्पिक है। अगर आप ऐप में सब्सक्राइब करते हैं, तो भुगतान पूरी तरह आपका ऐप स्टोर संभालता है — हम कभी आपका कार्ड या आपकी पहचान नहीं देखते, सिर्फ़ वह पुष्टि देखते हैं जो प्रीमियम अनलॉक करती है।',
  disclosure_plan_2:
    'आपका प्लान सिर्फ़ आपकी पब्लिक कुंजी से जाँचा जाता है — कोई खाता नहीं, कोई ईमेल नहीं, कोई निजी जानकारी स्टोर नहीं की जाती।',
  disclosure_privacy_link: 'पूरी प्राइवेसी पॉलिसी पढ़ें',
  disclosure_continue: 'जारी रखें',
  disclosure_continue_label: 'CumulusVPN पर जारी रखें',
};

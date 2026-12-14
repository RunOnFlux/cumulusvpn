/**
 * Türkçe (Turkish).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const tr: Catalog = {
  common_loading: 'Yükleniyor…',
  boot_connecting: 'Merkeziyetsiz Flux ağına bağlanılıyor…',
  error_connect_failed: 'Bağlanılamadı.',
  error_boot_failed: 'Konumlar yüklenemedi. İnternet bağlantınızı kontrol edin.',
  error_disconnect_failed: 'Bağlantı kesilemedi.',
  error_purchase_failed: 'Satın alma tamamlanamadı.',
  error_restore_failed: 'Satın alman geri yüklenemedi.',
  error_identity_failed: 'Kimlik değiştirilemedi.',
  error_identity_replace_failed: 'Yedek değiştirilemedi.',
  error_split_invalid: 'Geçerli bir IP adresi veya CIDR aralığı değil.',
  error_killswitch_blocked:
    'Kill switch açık: VPN yeniden bağlanana kadar tüm internet trafiği engelleniyor. Kapatmak için bağlantıyı kes.',
  error_connect_timeout: 'Bağlantı zaman aşımına uğradı. Başka bir konum dene.',
  error_vpn_permission: 'Bağlanmak için VPN izni gerekiyor.',
  error_no_gateways: 'Erişilebilir gateway yok',
  error_chain_none_connected: '{chain} denendi — hiçbiri bağlanmadı. Başka bir konum dene.',
  error_route_balanced_mismatch:
    'Dengeli mod iki hop’u aynı ülkede tutar, ama giriş ve çıkış farklı ülkelere ayarlı. İkisini eşitle ya da birini Otomatik yap.',
  error_route_cross_same:
    'Çapraz yargı alanı modu iki farklı ülke ister, ama giriş ve çıkış aynı ülke. Birini değiştir ya da Otomatik yap.',
  error_route_no_city_route_diverse:
    'Bu şehirler arasında rota yok. Başka bir şehir seç, ülkenin tamamını seç ya da Ayarlar’dan Düğüm çeşitliliğini kapat.',
  error_route_no_city_route:
    'Bu şehirler arasında rota yok — kullanılabilir tek düğümü paylaşıyor olabilirler. Başka bir şehir ya da ülkenin tamamını seç.',
  error_route_no_distinct_network:
    'Farklı ağlardan geçen bir rota yok. Ayarlar’dan Düğüm çeşitliliğini kapat ya da farklı giriş/çıkış ülkeleri seç.',
  error_multihop_no_exit: 'Multi-hop için ayrı bir çıkış gateway’i gerekiyor',
  error_identity_unreadable: 'Yedeklenen kimlik okunamadı. Tekrar dene.',
  error_key_checksum: 'Bu anahtarda bir yazım hatası var. Karakter karakter kontrol et.',
  error_key_version:
    'Bu anahtar daha yeni bir CumulusVPN sürümüne ait. Uygulamayı güncelleyip tekrar dene.',
  error_key_invalid: 'Bu bir CumulusVPN kurtarma anahtarına benzemiyor.',
  error_identity_same: 'Bu zaten bu cihazın kimliği.',
  error_purchase_unverified: 'Satın alma doğrulanamadı. Otomatik olarak yeniden denenecek.',
  error_activation_unreachable:
    'Etkinleştirme hizmetine ulaşılamadı. Satın alman güvende; yeniden deneyeceğiz.',
  error_store_unavailable: 'Mağaza şu anda kullanılamıyor. Lütfen daha sonra tekrar dene.',
  error_activation_snag:
    'Etkinleştirmede bir aksaklık oldu — otomatik olarak yeniden deniyoruz; premium kısa süre içinde görünecek.',
  error_no_subscription: 'Bu mağaza hesabında abonelik bulunamadı.',
  error_transfer_failed: 'Abonelik taşınamadı. Lütfen daha sonra tekrar dene.',
  error_transfer_recent:
    'Bu abonelik kısa süre önce taşındı. {date} tarihinde yeniden taşınabilir.',
  common_node_count: {
    one: '{n} düğüm',
    other: '{n} düğüm',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Mükemmel',
  quality_good: 'İyi',
  quality_fair: 'Orta',
  quality_busy: 'Yoğun',
  quality_untested: 'Test edilmedi',
  orb_connected: 'Bağlı',
  orb_connecting: 'Bağlanıyor…',
  orb_reconnecting: 'Yeniden bağlanıyor…',
  orb_disconnecting: 'Bağlantı kesiliyor…',
  orb_retry: 'Tekrar denemek için dokun',
  orb_tap_to_connect: 'Bağlanmak için dokun',
  tier_premium: 'PREMIUM',
  tier_free: 'ÜCRETSİZ · 100 KB/s',
  connect_tier_view_plan: 'Planını gör',
  connect_tier_upgrade: 'Premium’a yükselt',
  connect_route_entry: 'Giriş {city} · {ip}',
  connect_route_exit: 'Çıkış {city} · {ip}',
  connect_protected: 'Korunuyor',
  connect_protected_for: 'Korunuyor · {elapsed}',
  connect_split_on: 'Split tunneling açık',
  connect_finding_servers: 'En hızlı sunucular aranıyor…',
  connect_not_connected: 'Bağlı değil',
  connect_stat_download: 'İndirme',
  connect_stat_upload: 'Yükleme',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Kullanılan veri ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Sunucular Flux ağından güncelleniyor…',
  connect_location_auto: 'Otomatik',
  connect_location_choose: 'Konum seç',
  connect_location_tap_to_pick: 'Ülke seçmek için dokun',
  connect_location_nearest: 'En yakın: {country}',
  connect_location_summary: '{head} · {ping} ms · %{load} yük · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Bağlantı kesiliyor…',
  connect_btn_connecting: 'Bağlanıyor…',
  connect_btn_disconnect: 'Bağlantıyı kes',
  connect_btn_reconnect: 'Yeniden bağlan',
  connect_btn_connect: 'Bağlan',
  connect_mode_fast: 'Hızlı',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Dengeli — aynı ülke',
  connect_mh_balanced_sub: 'Giriş ≠ çıkış, tek yargı alanı · ~1,3–1,6× ping',
  connect_mh_max_title: 'Maks. gizlilik — iki yargı alanı',
  connect_mh_max_sub: 'İki ülke, iki operatör · en yüksek ping',
  connect_hop_entry: 'Giriş · IP’ni görür',
  connect_hop_exit: 'Çıkış · hedefini görür',
  connect_hop_auto: 'Otomatik',
  connect_mh_tradeoff:
    'Daha yavaş — ping yaklaşık 2 katına çıkar, en yüksek hız düşer. Karşılığında hiçbir sunucu hem kim olduğunu hem de nereye gittiğini birlikte göremez.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'VPN koparsa tüm trafiği engeller',
  connect_ks_sub_on: 'Açık — VPN koparsa tüm trafiği engeller',
  connect_ks_sub_on_android:
    'Açık — VPN koparsa tüm trafiği engeller. Uygulama kapalıyken de korunmak için “VPN’siz bağlantıları engelle” ayarını da aç',
  connect_ks_open_settings: 'VPN ayarlarını aç ›',
  connect_blocked_title: 'İnternet kill switch tarafından engellendi',
  connect_blocked_sub:
    'VPN bağlantısı koptu. CumulusVPN yeniden bağlanmaya çalışırken VPN dışına hiçbir şey gönderilmez.',
  connect_blocked_disconnect: 'Bağlantıyı kes ve VPN’i kapat ›',
  connect_upsell: 'Ücretsiz · 100 KB/s — <accent>Tam hız için Premium’a geç ›</accent>',
  connect_duration_hours: '{h} sa {m} dk',
  connect_duration_minutes: '{m} dk {s} sn',
  connect_duration_seconds: '{s} sn',
  picker_title: 'Konum seç',
  picker_done: 'Tamam',
  picker_retest: '↻ Yeniden test et',
  picker_search_placeholder: '{n} ülkede ara…',
  picker_auto_title: 'Otomatik',
  picker_auto_sub: 'En yakın ve en az yoğun düğümü benim için seç',
  picker_empty: 'Erişilebilir gateway yok — yenilemek için aşağı çek.',
  picker_pin: 'Sabitle',
  picker_unpin: 'Sabitlemeyi kaldır',
  picker_city_count: {
    one: '{n} şehir',
    other: '{n} şehir',
  },
  picker_any_city: 'Herhangi bir şehir',
  picker_any_city_in: '{country} içinde herhangi bir şehir',
  picker_whole_country: 'Tüm ülke · {nodes} arasından en iyisi',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · %{load} yük',
  upgrade_title_plan: 'Planın',
  upgrade_title_upgrade: 'Premium’a yükselt',
  upgrade_done: 'Tamam',
  upgrade_current_tier: 'Mevcut plan',
  upgrade_free_copy:
    'Ücretsiz sürüm 100 KB/s ile sınırlıdır. Premium her gateway’de tam hızın kilidini açar — hesap gerekmez.',
  upgrade_status_active: 'Etkin',
  upgrade_days_left: {
    one: 'gün kaldı',
    other: 'gün kaldı',
  },
  upgrade_active_until: '{date} tarihine kadar etkin',
  upgrade_full_speed_everywhere: 'Her sunucuda tam hız.',
  upgrade_perk_full_speed: '✓ Tam hız',
  upgrade_perk_every_server: '✓ Her sunucu',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Tek seferlik ödendi — istediğin zaman aşağıdan süre ekleyebilirsin; bitiş tarihinin üstüne eklenir.',
  upgrade_paid_once: 'Tek seferlik ödendi — yukarıdaki tarihe kadar etkin kalır.',
  upgrade_iap_checking: 'Aboneliğin kontrol ediliyor…',
  upgrade_iap_renews: 'Otomatik yenilenir',
  upgrade_iap_cancelled_until: 'İptal edildi — premium {date} tarihine kadar sürer',
  upgrade_iap_cancelled_until_period_end:
    'İptal edildi — premium ödenen dönemin sonuna kadar sürer',
  upgrade_iap_manage: 'Yönet',
  upgrade_iap_resubscribe: 'Yeniden abone ol',
  upgrade_iap_done:
    'Abone oldun — bu cihaz artık her sunucuda tam hız alıyor. Mağaza hesabından istediğin zaman yönetebilir veya iptal edebilirsin.',
  upgrade_iap_section_renew: 'Otomatik yenile',
  upgrade_iap_section_subscribe: 'Abone ol',
  upgrade_iap_renew_note:
    'Premium’un tek seferlik ödendi. Otomatik devam etmesi için abone ol — her ödeme süresini mevcut bitiş tarihinin üstüne ekler, böylece daha önce ödediğin hiçbir şey kaybolmaz.',
  upgrade_iap_loading: 'Planlar yükleniyor…',
  upgrade_iap_activating:
    'Merkeziyetsiz ağda etkinleştiriliyor… bu cihaz bir dakika içinde her sunucuda tam hıza kavuşur. Bu ekrandan çıkabilirsin.',
  upgrade_iap_pending_store:
    'Ödemenin mağaza tarafından onaylanması bekleniyor. Tamamlanınca premium otomatik olarak etkinleşir.',
  upgrade_iap_plan_monthly: 'Aylık',
  upgrade_iap_plan_annual: 'Yıllık',
  upgrade_iap_unit_month: '/ ay',
  upgrade_iap_unit_year: '/ yıl',
  upgrade_iap_save_badge: '%{pct} tasarruf',
  upgrade_iap_btn_subscribe: 'Abone ol',
  upgrade_iap_btn_opening: 'Mağaza açılıyor…',
  upgrade_iap_note:
    'İptal edilene kadar otomatik yenilenir; mağaza hesabından istediğin zaman iptal edebilirsin. Ödemeyi mağaza yürütür — kartını asla görmeyiz. Premium’un tek bir cihaza değil, bu cihazın anahtarına bağlıdır: herhangi bir telefona, tablete veya bilgisayara geri yüklemek için kurtarma anahtarını kaydet (Ayarlar) — en iyi aynı anda tek bir cihazda çalışır.',
  upgrade_iap_restore: 'Satın Almaları Geri Yükle',
  upgrade_iap_manage_subscription: 'Aboneliği Yönet',
  upgrade_iap_privacy: 'Gizlilik Politikası',
  upgrade_iap_terms: 'Kullanım Koşulları',
  upgrade_iap_transfer_copy:
    'Mağaza hesabında başka bir kimliğe bağlı bir CumulusVPN aboneliği var — yeniden yüklenmeden önceki bu cihaz ya da başka bir telefon. Bu cihaza taşınsın mı?',
  upgrade_iap_transfer_note:
    'Mevcut dönemin kalanı ve tüm yenilemeler bundan sonra bu cihazın kilidini açar. Diğer kimlik, mevcut dönemi bitene kadar premium’u korur. Bir abonelik 30 günde bir taşınabilir.',
  upgrade_iap_transfer_btn: 'Buraya taşı',
  upgrade_iap_transfer_dismiss: 'Şimdi değil',
  upgrade_iap_offer_ios: 'App Store teklif kodun mu var?',
  upgrade_iap_offer_android: 'Google Play promosyon kodun mu var?',
  upgrade_iap_offer_redeem: 'Kodu kullan',
  upgrade_voucher_title: 'Kod kullan',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Kodu kullan',
  upgrade_voucher_btn_checking: 'Kontrol ediliyor…',
  upgrade_voucher_activating: {
    one: '{n} günlük Premium merkeziyetsiz ağda etkinleştiriliyor — bir dakika içinde her gateway’de açılır.',
    other:
      '{n} günlük Premium merkeziyetsiz ağda etkinleştiriliyor — bir dakika içinde her gateway’de açılır.',
  },
  upgrade_voucher_error_discount:
    'Bu bir kart indirimi kodu — cumulusvpn.com’da ödeme sırasında kullan.',
  upgrade_voucher_error_expired: 'Bu kodun süresi dolmuş.',
  upgrade_voucher_error_exhausted: 'Bu kod zaten tamamen kullanılmış.',
  upgrade_voucher_error_already_redeemed: 'Bu cihaz bu kodu zaten kullandı.',
  upgrade_voucher_error_unavailable:
    'Kod kullanımı kısa süreliğine devre dışı — birkaç dakika sonra tekrar dene.',
  upgrade_voucher_error_invalid:
    'Bu kod geçerli değil. Yazım hatası olup olmadığını kontrol edip tekrar dene.',
  upgrade_web_title: 'Web sitesinde öde',
  upgrade_web_copy:
    'FLUX veya kartla, bu cihaz önceden doldurulmuş olarak — premium burada otomatik açılır.',
  upgrade_web_btn_checkout: 'Ödemeyi aç',
  upgrade_crypto_free_copy:
    'Ücretsiz sürüm 100 KB/s ile sınırlıdır. Premium her gateway’de tam hızın kilidini açar — hesap yok, 30 gün için FLUX ile tek seferlik ödeme.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 gün</unit>',
  upgrade_crypto_title_add: 'Süre ekle',
  upgrade_crypto_title_pay: 'FLUX ile öde',
  upgrade_crypto_qr_label: 'Ödeme QR kodu',
  upgrade_crypto_scan_caption: 'Zelcore / SSP Wallet ile tara',
  upgrade_crypto_btn_open_wallet: 'Cüzdanda aç →',
  upgrade_crypto_error_no_wallet:
    'FLUX cüzdanı bulunamadı. Zelcore veya SSP Wallet’ı yükle ya da QR’ı tara / aşağıdaki bilgileri kopyala.',
  upgrade_crypto_field_amount: 'Tutar',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Alıcı adresi',
  upgrade_crypto_field_memo: 'Mesaj (zorunlu)',
  upgrade_crypto_how_title: 'Nasıl çalışır',
  upgrade_crypto_step_1:
    '“Cüzdanda aç”a dokun (ya da QR’ı tara) — FLUX cüzdanın tutar, adres ve mesaj önceden doldurulmuş olarak açılır.',
  upgrade_crypto_step_2: 'Transferi gönder. Ödemeyi bu cihaza bağlayan mesajdır — silme.',
  upgrade_crypto_step_3_add:
    'Yaklaşık 1 dakika içinde mevcut bitiş tarihinin üstüne 30 gün daha eklenir, tüm gateway’lerde aynı anda.',
  upgrade_crypto_step_3_unlock:
    'Bu cihazın kilidi yaklaşık 1 dakika içinde otomatik açılır, tüm gateway’lerde aynı anda.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Önceden öde: </lead>tutarın katlarını göndererek birden fazla ayı tek seferde ekle — ör. {total} FLUX = {n} ay. Ek aylar birikir (24’e kadar), yani istediğin zaman süre ekleyebilirsin.',
    other:
      '<lead>Önceden öde: </lead>tutarın katlarını göndererek birden fazla ayı tek seferde ekle — ör. {total} FLUX = {n} ay. Ek aylar birikir (24’e kadar), yani istediğin zaman süre ekleyebilirsin.',
  },
  upgrade_crypto_note:
    'Ödeme Flux blockchain’inde doğrulanır ve bu cihazın anahtarına bağlanır — kim olduğunu asla görmeyiz ve hesap oluşturman gerekmez. Kopyalamak için herhangi bir alana dokunup basılı tut.',
  transfer_notice_title: 'Kurtarma anahtarını kaydet',
  transfer_notice_body:
    'Premium’un bu cihazın kimliğine bağlıdır. Kurtarma anahtarıyla, uygulamayı yeniden yükledikten sonra veya yeni bir telefonda onu geri getirebilirsin. Saklamak için parola yöneticisi iyi bir yer.',
  transfer_notice_show_key: 'Kurtarma anahtarını göster',
  transfer_notice_dismiss: 'Şimdi değil',
  settings_title: 'Ayarlar',
  settings_done: 'Tamam',
  settings_section_plan: 'Plan',
  settings_plan_manage_label: 'Premium planını yönet',
  settings_plan_upgrade_label: 'Premium’a yükselt',
  settings_plan_limited_upgrade: '100 KB/s ile sınırlı — yükseltmek için dokun',
  settings_plan_limited: '100 KB/s ile sınırlı',
  settings_plan_active_until: {
    one: '{date} tarihine kadar etkin · {n} gün kaldı',
    other: '{date} tarihine kadar etkin · {n} gün kaldı',
  },
  settings_plan_full_speed: 'Her gateway’de tam hız',
  settings_section_connection: 'Bağlantı',
  settings_autoconnect_title: 'Açılışta otomatik bağlan',
  settings_autoconnect_sub: 'Uygulama açıldığında otomatik bağlan',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'VPN koparsa tüm trafiği engelle',
  settings_stealth_title: 'Gizlenme modu',
  settings_stealth_sub: 'Engellemeleri aşmak için VPN trafiğini gizler. Daha yavaştır.',
  settings_diversity_title: 'Düğüm çeşitliliği',
  settings_diversity_sub: 'Multi-hop giriş ve çıkışını farklı ağlara zorla',
  settings_diversity_sub_locked:
    'Multi-hop giriş ve çıkışını farklı ağlara zorla — değiştirmek için bağlantıyı kes',
  settings_notif_title: 'Bildirim ayrıntıları',
  settings_notif_sub: 'Bağlı rotayı kalıcı VPN bildiriminde göster',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Kimliğin',
  settings_section_language: 'Dil',
  settings_language_phone: 'Telefonun dili',
  settings_language_ios_sub: 'Ayarlar’dan değiştirin',
  settings_language_restart: 'Düzen yönünü değiştirmek için CumulusVPN’i yeniden başlatın.',
  settings_section_privacy: 'Gizlilik ve destek',
  settings_privacy_data_label: 'CumulusVPN hangi verileri topluyor ve nasıl kullanıyor',
  settings_privacy_data: 'Hangi verileri topluyoruz',
  settings_privacy_policy: 'Gizlilik Politikası',
  settings_terms: 'Kullanım Koşulları',
  settings_support: 'Destek',
  settings_section_about: 'Hakkında',
  settings_version: 'Sürüm',
  settings_device_code: 'Cihaz kodu',
  settings_device_code_copy_label: 'Cihaz kodunu kopyala',
  settings_copy: 'Kopyala',
  settings_copied: 'Kopyalandı',
  settings_directory_key: 'Dizin güven anahtarı',
  settings_footer:
    'Flux Cloud üzerinde merkeziyetsiz WireGuard VPN. Kayıt yok; anahtarın yalnızca bu cihazda, açıkken şifreli yedeğinde ve kaydettiğin her kurtarma anahtarında durur.',
  flux_powered_by_label: 'Powered by Flux — runonflux.com açar',
  dns_default: 'Varsayılan',
  dns_blurb_cloudflare: 'Hızlı, filtreleme yok',
  dns_blurb_google: 'Filtreleme yok',
  dns_blurb_quad9: 'Bilinen kötü amaçlı siteleri engeller',
  dns_blurb_dns4eu: 'AB merkezli, kötü amaçlı yazılımları ve kimlik avını engeller',
  dns_blurb_adguard: 'Reklamları ve izleyicileri engeller',
  dns_blurb_family: 'Kötü amaçlı yazılımları ve yetişkin içeriği engeller',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, varsayılan. {blurb}',
  dns_privacy_note:
    'DNS sorguların VPN üzerinden seçtiğin sağlayıcıya gider. Sağlayıcı VPN sunucusunun adresini görür, seninkini asla.',
  dns_reconnect_note: 'Değiştirmek VPN’i yeniden bağlar.',
  split_mode_off: 'Kapalı',
  split_mode_exclude: 'Listeyi hariç tut',
  split_mode_include: 'Yalnızca bunlar',
  split_premium_upsell:
    'Split tunneling bir Premium özelliğidir — yalnızca seçtiğin trafiği yönlendirmek için yükselt.',
  split_warn_exclude_device:
    'Hariç tutulan trafik bu cihazdan korumasız çıkar ve gerçek IP adresini gösterir.',
  split_warn_include:
    'Yalnızca listelenen hedefler korunur — geri kalan her şey gerçek IP adresini gösterir.',
  split_ios_kill_switch:
    'Kill switch tüm trafiği VPN üzerinden yönlendirir, bu yüzden açıkken bu kurallar uygulanmaz. Split tunneling kullanmak için kill switch’i kapat.',
  split_lan_label: 'Yerel ağ erişimine izin ver (yazıcılar, NAS, yayın)',
  split_ios_no_apps:
    'Uygulama bazlı kurallar iPhone ve iPad’de kullanılamaz — Apple, uygulama bazlı VPN yönlendirmesini yalnızca bir kuruluş tarafından yönetilen cihazlarla sınırlar. Aşağıdaki IP kuralları normal çalışır.',
  split_app_remove_label: '{label} uygulama kuralını kaldır',
  split_exclude_app: 'Bir uygulamayı hariç tut…',
  split_add_app: 'Uygulama ekle…',
  split_cidr_placeholder: 'örn. 192.168.0.0/16 veya 203.0.113.7',
  split_cidr_aria: 'IP adresi veya CIDR aralığı',
  split_add: 'Ekle',
  split_rules_none: 'Henüz IP kuralı yok — yukarıdan bir aralık ekle.',
  split_remove_aria: '{value} kuralını kaldır',
  split_rules_apply_next: 'Kurallar bir sonraki bağlantında uygulanır.',
  split_rules_apply_now: 'Kurallar bağlandığında uygulanır.',
  split_picker_title: 'Uygulama seç',
  split_picker_done: 'Tamam',
  split_picker_search: 'Uygulama ara',
  split_picker_failed: 'Uygulama listesi yüklenemedi.',
  split_picker_loading: 'Uygulamalar yükleniyor…',
  split_picker_empty: 'Aramanla eşleşen uygulama yok.',
  identity_welcome_back: 'Tekrar hoş geldin — bu kimlik yedekten geri yüklendi.',
  identity_title: 'Kimliği yedekle',
  identity_backup_off:
    'Kapalı. Kurtarma anahtarını kaydetmediysen uygulamayı silmek bu kimliği de siler.',
  identity_backup_cloud:
    'Google ile yedeklendi, ekran kilidinle uçtan uca şifreli. Yeniden yükleme ya da yeni telefon kurulumu onu geri getirir.',
  identity_backup_keychain:
    'Bu iPhone’un Anahtar Zinciri’nde tutulur; uygulamayı silip yeniden yüklemek onu geri getirir.',
  identity_backup_device_android:
    'Google yedeklemesi açık olduğu sürece yeniden yüklemelerde bu telefonda kalır. Google ile uçtan uca şifreli olarak da yedeklemek için bir ekran kilidi ayarla.',
  identity_backup_unavailable:
    'Bu telefonda kullanılamıyor (Google Play hizmetleri gerekir). Bunun yerine kurtarma anahtarını kaydet.',
  identity_backup_paused: 'Duraklatıldı: yedekte farklı bir kimlik var (aşağıda).',
  identity_backup_unconfirmed:
    'Yedek şu anda doğrulanamadı. Bir sonraki açılışta yeniden denenecek.',
  identity_other_warn:
    'Yedekte farklı bir kimlik var ({other}). Ödemeyi o kimlik için yaptıysan ona geç.',
  identity_other_warn_with_current:
    'Yedekte bu cihazdakinden ({current}) farklı bir kimlik var ({other}). Ödemeyi o kimlik için yaptıysan ona geç.',
  identity_switch_to_it: 'Ona geç',
  identity_keep_this: 'Bunu koru',
  identity_show_key: 'Kurtarma anahtarını göster',
  identity_hide_key: 'Kurtarma anahtarını gizle',
  identity_key_keep_private:
    'Bu anahtara sahip olan herkes bu kimliği ve Premium’unu alır. Gizli tut — parola yöneticisi iyi bir yer. Herhangi bir telefona, tablete veya bilgisayara geri yükleyebilirsin; en iyi aynı anda tek bir cihazda ya da farklı ülkelere bağlı cihazlarda çalışır.',
  identity_save_share: 'Kaydet veya paylaş…',
  identity_restore_open: 'Kurtarma anahtarından geri yükle',
  identity_restore_close: 'Geri yüklemeyi iptal et',
  identity_key_label: 'Kurtarma anahtarı',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Geri yükle',
  identity_restoring: 'Geri yükleniyor…',
  identity_cancel: 'Vazgeç',
  identity_off_title: 'Yedekleme kapatılsın mı?',
  identity_off_body:
    'Bu işlem yedeği siler. Ardından uygulamayı silersen bu kimlik — ve üzerindeki premium — kurtarma anahtarını kaydetmediysen geri getirilemez.',
  identity_off_action: 'Kapat',
  identity_restore_title: 'Bu kimlik geri yüklensin mi?',
  identity_restore_body: 'Bu cihaz {next} kimliğine geçer ve VPN bağlantısı kesilir.',
  identity_restore_body_with_current:
    'Bu cihaz {next} kimliğine geçer ve VPN bağlantısı kesilir. Mevcut kimlik ({current}) için ödenen premium onda kalır — varsa önce onun kurtarma anahtarını kaydet.',
  identity_restored_ok: 'Geri yüklendi. Bu kimlikteki premium bir dakika içinde görünür.',
  identity_switch_title: 'Kimlik değiştirilsin mi?',
  identity_switch_body: 'Bu cihaz yedeklenen {other} kimliğine geçer ve VPN bağlantısı kesilir.',
  identity_switch_body_with_current:
    'Bu cihaz yedeklenen {other} kimliğine geçer ve VPN bağlantısı kesilir. Mevcut kimlikte ({current}) premium varsa önce onun kurtarma anahtarını kaydet.',
  identity_switch_action: 'Geç',
  identity_switched_ok: 'Geçiş yapıldı. Bu kimlikteki premium bir dakika içinde görünür.',
  identity_replace_title: 'Yedek değiştirilsin mi?',
  identity_replace_body:
    'Yedeklenen {other} kimliği artık yedeklenmez. Kurtarma anahtarı sende yoksa üzerindeki premium kaybolur.',
  identity_replace_action: 'Değiştir',
  identity_replaced_ok: 'Artık yedekte bu kimlik var.',
  disclosure_title: 'Bağlanmadan önce',
  disclosure_done: 'Tamam',
  disclosure_lede:
    'CumulusVPN merkeziyetsiz bir VPN’dir. Hizmeti kullanmadan önce, neyin toplandığını ve nasıl kullanıldığını burada eksiksiz ve tam olarak görebilirsin.',
  disclosure_collect_title: 'Neleri topluyoruz',
  disclosure_collect_1: 'Etkinlik, trafik, DNS veya bağlantı kaydı yok. Asla.',
  disclosure_collect_2:
    'Hesap, e-posta adresi veya telefon numarası gerekmez — kimliğin yalnızca bir anahtardır.',
  disclosure_collect_3: 'Bu uygulamada üçüncü taraf analiz, reklam veya izleme SDK’sı yoktur.',
  disclosure_device_title: 'Bu cihazda neler kalır',
  disclosure_device_1:
    'WireGuard anahtar çiftin bu cihazda oluşturulur. Özel anahtar asla bize veya herhangi bir gateway’e gönderilmez.',
  disclosure_device_backup_ios:
    'Anahtarın bir kopyası bu iPhone’un Anahtar Zinciri’nde tutulur; böylece uygulamayı silip yeniden yüklediğinde kimliğin ve planın korunur. Bunu Ayarlar’dan kapatabilirsin.',
  disclosure_device_backup_android:
    'Anahtarın bir kopyası Google Block Store ile yedeklenir — ekran kilidinle uçtan uca şifrelidir, bu yüzden ne Google ne de biz okuyabiliriz — böylece yeniden yüklediğinde veya yeni bir telefona geçtiğinde kimliğin ve planın korunur. Bunu Ayarlar’dan kapatabilirsin.',
  disclosure_device_3:
    'Tercihlerin, favori ülkelerin ve önbelleğe alınmış gateway listesi yalnızca cihazda saklanır.',
  disclosure_gateway_title: 'Bir gateway’in görmek zorunda olduğu şeyler',
  disclosure_gateway_1:
    'IP adresin ve şifreli paketlerin — bu kaçınılmazdır, trafik sana bu şekilde yönlendirilir.',
  disclosure_gateway_2:
    'IP adresin ve paketlerin yalnızca oturumunu taşımak için kullanılır ve oturum bittikten sonra saklanmaz.',
  disclosure_gateway_3:
    'Gateway’ler bizim tarafımızdan değil, bağımsız Flux düğüm operatörleri tarafından çalıştırılır.',
  disclosure_plan_title: 'Planın',
  disclosure_plan_1:
    'Premium isteğe bağlıdır. Uygulama içinden abone olursan ödemeyi tamamen uygulama mağazan yürütür — kartını veya kimliğini asla görmeyiz, yalnızca premium’un kilidini açan onayı görürüz.',
  disclosure_plan_2:
    'Planın yalnızca açık anahtarınla kontrol edilir — hesap yok, e-posta yok, saklanan kişisel bilgi yok.',
  disclosure_privacy_link: 'Gizlilik politikasının tamamını oku',
  disclosure_continue: 'Devam',
  disclosure_continue_label: 'CumulusVPN’e devam et',
};

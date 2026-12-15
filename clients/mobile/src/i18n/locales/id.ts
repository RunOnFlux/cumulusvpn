/**
 * Bahasa Indonesia (Indonesian).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const id: Catalog = {
  common_loading: 'Memuat…',
  boot_connecting: 'Menghubungkan ke jaringan Flux yang terdesentralisasi…',
  error_connect_failed: 'Tidak dapat terhubung.',
  error_boot_failed: 'Tidak dapat memuat lokasi. Periksa koneksi internet Anda.',
  error_disconnect_failed: 'Tidak dapat memutuskan koneksi.',
  error_purchase_failed: 'Pembelian tidak berhasil.',
  error_restore_failed: 'Tidak dapat memulihkan pembelian Anda.',
  error_identity_failed: 'Tidak dapat mengganti identitas.',
  error_identity_replace_failed: 'Tidak dapat mengganti cadangan.',
  error_split_invalid: 'Bukan alamat IP atau rentang CIDR yang valid.',
  error_killswitch_blocked:
    'Kill switch aktif: semua lalu lintas internet diblokir sampai VPN tersambung kembali. Putuskan koneksi untuk mematikannya.',
  error_connect_timeout: 'Waktu koneksi habis. Coba lokasi lain.',
  error_vpn_permission: 'Izin VPN diperlukan untuk terhubung.',
  error_no_gateways: 'Tidak ada gateway yang terjangkau',
  error_chain_none_connected:
    'Sudah mencoba {chain} — tidak ada yang tersambung. Coba lokasi lain.',
  error_route_balanced_mismatch:
    'Mode Seimbang menempatkan kedua hop di satu negara, tetapi entry dan exit diatur ke negara yang berbeda. Samakan keduanya, atau atur salah satunya ke Otomatis.',
  error_route_cross_same:
    'Lintas yurisdiksi memerlukan dua negara berbeda, tetapi entry dan exit sama. Ganti salah satunya, atau atur ke Otomatis.',
  error_route_no_city_route_diverse:
    'Tidak ada rute antara kota-kota itu. Pilih kota lain, pilih seluruh negara, atau matikan Keragaman node di Pengaturan.',
  error_route_no_city_route:
    'Tidak ada rute antara kota-kota itu — mungkin keduanya memakai satu-satunya node yang tersedia. Pilih kota lain, atau pilih seluruh negara.',
  error_route_no_distinct_network:
    'Tidak ada rute lewat jaringan yang berbeda. Matikan Keragaman node di Pengaturan, atau pilih negara entry/exit yang berbeda.',
  error_multihop_no_exit: 'Multi-hop memerlukan gateway exit yang terpisah',
  error_identity_unreadable: 'Identitas yang dicadangkan tidak dapat dibaca. Coba lagi.',
  error_key_checksum: 'Kunci itu salah ketik. Periksa karakter demi karakter.',
  error_key_version:
    'Kunci itu berasal dari CumulusVPN versi lebih baru. Perbarui aplikasi, lalu coba lagi.',
  error_key_invalid: 'Itu tidak terlihat seperti kunci pemulihan CumulusVPN.',
  error_identity_same: 'Itu sudah menjadi identitas perangkat ini.',
  error_purchase_unverified:
    'Pembelian tidak dapat diverifikasi. Akan dicoba lagi secara otomatis.',
  error_activation_unreachable:
    'Layanan aktivasi tidak dapat dijangkau. Pembelian Anda aman; kami akan mencoba lagi.',
  error_store_unavailable: 'Toko sedang tidak tersedia. Silakan coba lagi nanti.',
  error_activation_snag:
    'Aktivasi sedikit tersendat — kami mencoba lagi secara otomatis; premium akan segera muncul.',
  error_no_subscription: 'Tidak ada langganan di akun toko ini.',
  error_transfer_failed: 'Langganan tidak dapat dipindahkan. Silakan coba lagi nanti.',
  error_transfer_recent:
    'Langganan ini baru saja dipindahkan. Langganan bisa dipindahkan lagi pada {date}.',
  common_node_count: {
    other: '{n} node',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Sangat baik',
  quality_good: 'Baik',
  quality_fair: 'Cukup',
  quality_busy: 'Padat',
  quality_untested: 'Belum diuji',
  orb_connected: 'Terhubung',
  orb_connecting: 'Menghubungkan…',
  orb_reconnecting: 'Menghubungkan ulang…',
  orb_disconnecting: 'Memutuskan…',
  orb_retry: 'Ketuk untuk mencoba lagi',
  orb_tap_to_connect: 'Ketuk untuk terhubung',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATIS · 100 KB/s',
  connect_tier_view_plan: 'Lihat paket Anda',
  connect_tier_upgrade: 'Upgrade ke Premium',
  connect_route_entry: 'Entry {city} · {ip}',
  connect_route_exit: 'Exit {city} · {ip}',
  connect_protected: 'Terlindungi',
  connect_protected_for: 'Terlindungi · {elapsed}',
  connect_split_on: 'Split tunneling aktif',
  connect_finding_servers: 'Mencari server tercepat…',
  connect_not_connected: 'Tidak terhubung',
  connect_stat_download: 'Unduh',
  connect_stat_upload: 'Unggah',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Data terpakai ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Memperbarui server dari jaringan Flux…',
  connect_location_auto: 'Otomatis',
  connect_location_choose: 'Pilih lokasi',
  connect_location_tap_to_pick: 'Ketuk untuk memilih negara',
  connect_location_nearest: 'Terdekat: {country}',
  connect_location_summary: '{head} · {ping} ms · beban {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Memutuskan…',
  connect_btn_connecting: 'Menghubungkan…',
  connect_btn_disconnect: 'Putuskan',
  connect_btn_reconnect: 'Hubungkan ulang',
  connect_btn_connect: 'Hubungkan',
  connect_mode_fast: 'Cepat',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Seimbang — satu negara',
  connect_mh_balanced_sub: 'Entry ≠ exit, satu yurisdiksi · ping ~1,3–1,6×',
  connect_mh_max_title: 'Privasi maksimal — lintas yurisdiksi',
  connect_mh_max_sub: 'Dua negara, dua operator · ping tertinggi',
  connect_hop_entry: 'Entry · melihat IP Anda',
  connect_hop_exit: 'Exit · melihat tujuan Anda',
  connect_hop_auto: 'Otomatis',
  connect_mh_tradeoff:
    'Lebih lambat — ping kira-kira 2× dan kecepatan puncak lebih rendah. Sebagai gantinya, tidak ada satu server pun yang tahu siapa Anda sekaligus ke mana Anda pergi.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Memblokir semua lalu lintas jika VPN terputus',
  connect_ks_sub_on: 'Aktif — memblokir semua lalu lintas jika VPN terputus',
  connect_ks_sub_on_android:
    'Aktif — memblokir semua lalu lintas jika VPN terputus. Aktifkan juga “Blokir koneksi tanpa VPN” agar tetap terlindungi saat aplikasi ditutup',
  connect_ks_open_settings: 'Buka pengaturan VPN ›',
  connect_blocked_title: 'Internet diblokir oleh kill switch',
  connect_blocked_sub:
    'Koneksi VPN terputus. Tidak ada yang dikirim di luar VPN selama CumulusVPN terus mencoba menyambung kembali.',
  connect_blocked_disconnect: 'Putuskan dan matikan VPN ›',
  connect_upsell: 'Gratis · 100 KB/s — <accent>Pakai Premium untuk kecepatan penuh ›</accent>',
  connect_duration_hours: '{h} j {m} mnt',
  connect_duration_minutes: '{m} mnt {s} dtk',
  connect_duration_seconds: '{s} dtk',
  picker_title: 'Pilih lokasi',
  picker_done: 'Selesai',
  picker_retest: '↻ Uji ulang',
  picker_search_placeholder: 'Cari di {n} negara…',
  picker_auto_title: 'Otomatis',
  picker_auto_sub: 'Pilihkan node terdekat yang paling tidak padat',
  picker_empty: 'Tidak ada gateway yang terjangkau — tarik untuk memuat ulang.',
  picker_pin: 'Sematkan',
  picker_unpin: 'Lepas sematan',
  picker_city_count: {
    other: '{n} kota',
  },
  picker_any_city: 'Kota mana saja',
  picker_any_city_in: 'Kota mana saja di {country}',
  picker_whole_country: 'Seluruh negara · terbaik dari {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · beban {load}%',
  upgrade_title_plan: 'Paket Anda',
  upgrade_title_upgrade: 'Upgrade ke Premium',
  upgrade_done: 'Selesai',
  upgrade_current_tier: 'Paket saat ini',
  upgrade_free_copy:
    'Versi gratis dibatasi hingga 100 KB/s. Premium membuka kecepatan penuh di semua gateway — tanpa perlu akun.',
  upgrade_status_active: 'Aktif',
  upgrade_days_left: {
    other: 'hari tersisa',
  },
  upgrade_active_until: 'Aktif hingga {date}',
  upgrade_full_speed_everywhere: 'Kecepatan penuh di semua server.',
  upgrade_perk_full_speed: '✓ Kecepatan penuh',
  upgrade_perk_every_server: '✓ Semua server',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Dibayar sekali — tambahkan waktu di bawah kapan saja; waktu itu ditambahkan ke tanggal berakhir Anda.',
  upgrade_paid_once: 'Dibayar sekali — tetap aktif hingga tanggal di atas.',
  upgrade_iap_checking: 'Memeriksa langganan Anda…',
  upgrade_iap_renews: 'Diperpanjang otomatis',
  upgrade_iap_cancelled_until: 'Dibatalkan — premium tetap aktif hingga {date}',
  upgrade_iap_cancelled_until_period_end:
    'Dibatalkan — premium tetap aktif hingga akhir periode yang sudah dibayar',
  upgrade_iap_manage: 'Kelola',
  upgrade_iap_resubscribe: 'Berlangganan lagi',
  upgrade_iap_done:
    'Berlangganan — perangkat ini sekarang mendapat kecepatan penuh di semua server. Kelola atau batalkan kapan saja di akun toko Anda.',
  upgrade_iap_section_renew: 'Perpanjang otomatis',
  upgrade_iap_section_subscribe: 'Berlangganan',
  upgrade_iap_renew_note:
    'Premium Anda dibayar sekali. Berlanggananlah agar terus berlanjut secara otomatis — setiap pembayaran menambahkan waktunya di atas tanggal berakhir Anda saat ini, jadi tidak ada yang sudah Anda bayar yang hilang.',
  upgrade_iap_loading: 'Memuat paket…',
  upgrade_iap_activating:
    'Mengaktifkan di jaringan terdesentralisasi… perangkat ini akan mendapat kecepatan penuh di semua server dalam satu menit. Anda boleh meninggalkan layar ini.',
  upgrade_iap_pending_store:
    'Menunggu pembayaran Anda disetujui oleh toko. Premium aktif otomatis setelah pembayaran selesai.',
  upgrade_iap_plan_monthly: 'Bulanan',
  upgrade_iap_plan_annual: 'Tahunan',
  upgrade_iap_unit_month: '/ bulan',
  upgrade_iap_unit_year: '/ tahun',
  upgrade_iap_save_badge: 'Hemat {pct}%',
  upgrade_iap_btn_subscribe: 'Berlangganan',
  upgrade_iap_btn_opening: 'Membuka toko…',
  upgrade_iap_note:
    'Diperpanjang otomatis sampai dibatalkan; batalkan kapan saja di akun toko Anda. Pembayaran ditangani oleh toko — kami tidak pernah melihat kartu Anda. Premium Anda terkait dengan kunci perangkat ini, bukan dengan satu perangkat: simpan kunci pemulihan Anda (Pengaturan) untuk memulihkannya di ponsel, tablet, atau komputer mana pun — paling baik dipakai di satu perangkat dalam satu waktu.',
  upgrade_iap_restore: 'Pulihkan Pembelian',
  upgrade_iap_manage_subscription: 'Kelola Langganan',
  upgrade_iap_privacy: 'Kebijakan Privasi',
  upgrade_iap_terms: 'Ketentuan Penggunaan',
  upgrade_iap_transfer_copy:
    'Akun toko Anda memiliki langganan CumulusVPN yang terkait dengan identitas lain — perangkat ini sebelum diinstal ulang, atau ponsel lain. Pindahkan ke perangkat ini?',
  upgrade_iap_transfer_note:
    'Sisa periode saat ini dan semua perpanjangan selanjutnya akan membuka perangkat ini. Identitas lain tetap memiliki premium sampai periodenya saat ini berakhir. Langganan bisa dipindahkan sekali setiap 30 hari.',
  upgrade_iap_transfer_btn: 'Pindahkan ke sini',
  upgrade_iap_transfer_dismiss: 'Nanti saja',
  upgrade_iap_offer_ios: 'Punya kode penawaran App Store?',
  upgrade_iap_offer_android: 'Punya kode promo Google Play?',
  upgrade_iap_offer_redeem: 'Tukarkan',
  upgrade_voucher_title: 'Tukarkan kode',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Tukarkan',
  upgrade_voucher_btn_checking: 'Memeriksa…',
  upgrade_voucher_activating: {
    other:
      '{n} hari Premium sedang diaktifkan di jaringan terdesentralisasi — akan terbuka di semua gateway dalam satu menit.',
  },
  upgrade_voucher_error_discount:
    'Ini kode diskon kartu — gunakan saat checkout di cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Kode ini sudah kedaluwarsa.',
  upgrade_voucher_error_exhausted: 'Kode ini sudah terpakai sepenuhnya.',
  upgrade_voucher_error_already_redeemed: 'Perangkat ini sudah menukarkan kode ini.',
  upgrade_voucher_error_unavailable:
    'Penukaran kode sedang tidak tersedia — coba lagi beberapa menit lagi.',
  upgrade_voucher_error_invalid: 'Kode itu tidak valid. Periksa salah ketik dan coba lagi.',
  upgrade_web_title: 'Bayar di situs web',
  upgrade_web_copy:
    'FLUX atau kartu, dengan perangkat ini sudah terisi — premium terbuka di sini secara otomatis.',
  upgrade_web_btn_checkout: 'Buka checkout',
  upgrade_crypto_free_copy:
    'Versi gratis dibatasi hingga 100 KB/s. Premium membuka kecepatan penuh di semua gateway — tanpa akun, dibayar sekali dengan FLUX untuk 30 hari.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 hari</unit>',
  upgrade_crypto_title_add: 'Tambah waktu',
  upgrade_crypto_title_pay: 'Bayar dengan FLUX',
  upgrade_crypto_qr_label: 'Kode QR pembayaran',
  upgrade_crypto_scan_caption: 'Pindai dengan Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Buka di dompet →',
  upgrade_crypto_error_no_wallet:
    'Dompet FLUX tidak ditemukan. Instal Zelcore atau SSP Wallet, atau pindai QR / salin detail di bawah.',
  upgrade_crypto_field_amount: 'Jumlah',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Alamat tujuan',
  upgrade_crypto_field_memo: 'Pesan (wajib)',
  upgrade_crypto_how_title: 'Cara kerjanya',
  upgrade_crypto_step_1:
    'Ketuk “Buka di dompet” (atau pindai QR) — dompet FLUX Anda terbuka dengan jumlah, alamat, dan pesan yang sudah terisi.',
  upgrade_crypto_step_2:
    'Kirim transfernya. Pesan itulah yang mengaitkannya dengan perangkat ini — jangan dihapus.',
  upgrade_crypto_step_3_add:
    '30 hari lagi ditambahkan di atas tanggal berakhir Anda saat ini dalam ~1 menit, di semua gateway sekaligus.',
  upgrade_crypto_step_3_unlock:
    'Perangkat ini terbuka otomatis dalam ~1 menit, di semua gateway sekaligus.',
  upgrade_crypto_prepay_tip: {
    other:
      '<lead>Bayar di muka: </lead>kirim kelipatan jumlahnya untuk menambah bulan sebanyak itu sekaligus — misalnya {total} FLUX = {n} bulan. Bulan tambahan bisa menumpuk (hingga 24), jadi Anda bisa menambah waktu kapan saja.',
  },
  upgrade_crypto_note:
    'Pembayaran diverifikasi di blockchain Flux dan dikaitkan dengan kunci perangkat ini — kami tidak pernah tahu siapa Anda, dan tidak ada akun yang perlu dibuat. Ketuk dan tahan kolom mana pun untuk menyalinnya.',
  transfer_notice_title: 'Simpan kunci pemulihan Anda',
  transfer_notice_body:
    'Premium Anda terkait dengan identitas perangkat ini. Dengan kunci pemulihannya, Anda bisa mengembalikannya setelah menginstal ulang aplikasi atau di ponsel baru. Pengelola kata sandi adalah tempat yang tepat untuk menyimpannya.',
  transfer_notice_show_key: 'Tampilkan kunci pemulihan',
  transfer_notice_dismiss: 'Nanti saja',
  settings_title: 'Pengaturan',
  settings_done: 'Selesai',
  settings_section_plan: 'Paket',
  settings_plan_manage_label: 'Kelola paket Premium Anda',
  settings_plan_upgrade_label: 'Upgrade ke Premium',
  settings_plan_limited_upgrade: 'Dibatasi 100 KB/s — ketuk untuk upgrade',
  settings_plan_limited: 'Dibatasi 100 KB/s',
  settings_plan_active_until: {
    other: 'Aktif hingga {date} · {n} hari tersisa',
  },
  settings_plan_full_speed: 'Kecepatan penuh di semua gateway',
  settings_section_connection: 'Koneksi',
  settings_autoconnect_title: 'Sambungkan otomatis saat dibuka',
  settings_autoconnect_sub: 'Terhubung otomatis saat aplikasi dibuka',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Blokir semua lalu lintas jika VPN terputus',
  settings_stealth_title: 'Mode siluman',
  settings_stealth_sub: 'Menyamarkan lalu lintas VPN agar lolos dari pemblokiran. Lebih lambat.',
  settings_diversity_title: 'Keragaman node',
  settings_diversity_sub: 'Paksa entry dan exit multi-hop ke jaringan yang berbeda',
  settings_diversity_sub_locked:
    'Paksa entry dan exit multi-hop ke jaringan yang berbeda — putuskan koneksi untuk mengubah',
  settings_notif_title: 'Detail notifikasi',
  settings_notif_sub: 'Tampilkan rute yang terhubung di notifikasi VPN yang sedang berjalan',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Identitas Anda',
  settings_section_language: 'Bahasa',
  settings_language_phone: 'Bahasa ponsel',
  settings_language_ios_sub: 'Ubah di Pengaturan',
  settings_language_restart: 'Mulai ulang CumulusVPN untuk mengganti arah tata letak.',
  settings_section_privacy: 'Privasi & dukungan',
  settings_privacy_data_label:
    'Data apa yang dikumpulkan CumulusVPN dan bagaimana data itu digunakan',
  settings_privacy_data: 'Data yang kami kumpulkan',
  settings_privacy_policy: 'Kebijakan Privasi',
  settings_terms: 'Ketentuan Layanan',
  settings_support: 'Dukungan',
  settings_section_about: 'Tentang',
  settings_version: 'Versi',
  settings_device_code: 'Kode perangkat',
  settings_device_code_copy_label: 'Salin kode perangkat',
  settings_copy: 'Salin',
  settings_copied: 'Tersalin',
  settings_directory_key: 'Kunci kepercayaan direktori',
  settings_footer:
    'VPN WireGuard terdesentralisasi di Flux Cloud. Tanpa log; kunci Anda tetap di perangkat ini, di cadangan terenkripsinya selama cadangan aktif, dan di kunci pemulihan mana pun yang Anda simpan.',
  flux_powered_by_label: 'Powered by Flux — membuka runonflux.com',
  dns_default: 'Bawaan',
  dns_blurb_cloudflare: 'Cepat, tanpa penyaringan',
  dns_blurb_google: 'Tanpa penyaringan',
  dns_blurb_quad9: 'Memblokir situs berbahaya yang dikenal',
  dns_blurb_dns4eu: 'Berbasis di UE, memblokir malware dan phishing',
  dns_blurb_adguard: 'Memblokir iklan dan pelacak',
  dns_blurb_family: 'Memblokir malware dan konten dewasa',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, bawaan. {blurb}',
  dns_privacy_note:
    'Permintaan DNS Anda melewati VPN menuju penyedia yang Anda pilih. Penyedia itu melihat alamat server VPN, tidak pernah alamat Anda.',
  dns_reconnect_note: 'Mengubahnya akan menyambungkan ulang VPN.',
  split_mode_off: 'Mati',
  split_mode_exclude: 'Kecualikan daftar',
  split_mode_include: 'Hanya ini',
  split_premium_upsell:
    'Split tunneling adalah fitur Premium — upgrade untuk merutekan hanya lalu lintas yang Anda pilih.',
  split_warn_exclude_device:
    'Lalu lintas yang dikecualikan keluar dari perangkat ini tanpa perlindungan dan menampilkan alamat IP asli Anda.',
  split_warn_include:
    'Hanya tujuan yang terdaftar yang terlindungi — sisanya menampilkan alamat IP asli Anda.',
  split_ios_kill_switch:
    'Kill switch merutekan semua lalu lintas lewat VPN, jadi aturan ini tidak diterapkan selama kill switch aktif. Matikan kill switch untuk memakai split tunneling.',
  split_lan_label: 'Izinkan akses jaringan lokal (printer, NAS, casting)',
  split_ios_no_apps:
    'Aturan per aplikasi tidak tersedia di iPhone dan iPad — Apple membatasi perutean VPN per aplikasi hanya untuk perangkat yang dikelola organisasi. Aturan IP di bawah tetap berfungsi normal.',
  split_app_remove_label: 'Hapus aturan aplikasi {label}',
  split_exclude_app: 'Kecualikan aplikasi…',
  split_add_app: 'Tambah aplikasi…',
  split_cidr_placeholder: 'mis. 192.168.0.0/16 atau 203.0.113.7',
  split_cidr_aria: 'Alamat IP atau rentang CIDR',
  split_add: 'Tambah',
  split_rules_none: 'Belum ada aturan IP — tambahkan rentang di atas.',
  split_remove_aria: 'Hapus aturan {value}',
  split_rules_apply_next: 'Aturan berlaku saat Anda terhubung berikutnya.',
  split_rules_apply_now: 'Aturan berlaku saat Anda terhubung.',
  split_picker_title: 'Pilih aplikasi',
  split_picker_done: 'Selesai',
  split_picker_search: 'Cari aplikasi',
  split_picker_failed: 'Tidak dapat memuat daftar aplikasi.',
  split_picker_loading: 'Memuat aplikasi…',
  split_picker_empty: 'Tidak ada aplikasi yang cocok dengan pencarian Anda.',
  identity_welcome_back: 'Selamat datang kembali — identitas ini dipulihkan dari cadangan.',
  identity_title: 'Cadangkan identitas',
  identity_backup_off:
    'Nonaktif. Menghapus aplikasi akan menghapus identitas ini, kecuali Anda sudah menyimpan kunci pemulihan.',
  identity_backup_cloud:
    'Dicadangkan dengan Google, terenkripsi end-to-end dengan kunci layar Anda. Menginstal ulang atau menyiapkan ponsel baru akan mengembalikannya.',
  identity_backup_keychain:
    'Disimpan di Keychain iPhone ini, jadi menghapus lalu menginstal ulang aplikasi akan mengembalikannya.',
  identity_backup_device_android:
    'Tetap ada di ponsel ini meski aplikasi diinstal ulang, selama pencadangan Google aktif. Atur kunci layar agar juga dicadangkan dengan Google, terenkripsi end-to-end.',
  identity_backup_unavailable:
    'Tidak tersedia di ponsel ini (memerlukan layanan Google Play). Simpan kunci pemulihan Anda sebagai gantinya.',
  identity_backup_paused: 'Dijeda: cadangan berisi identitas lain (di bawah).',
  identity_backup_unconfirmed:
    'Cadangan belum bisa dikonfirmasi. Akan dicoba lagi saat aplikasi dibuka berikutnya.',
  identity_other_warn:
    'Cadangan berisi identitas lain ({other}). Jika itu yang Anda bayar, beralihlah ke sana.',
  identity_other_warn_with_current:
    'Cadangan berisi identitas ({other}) yang berbeda dari perangkat ini ({current}). Jika itu yang Anda bayar, beralihlah ke sana.',
  identity_switch_to_it: 'Beralih ke sana',
  identity_keep_this: 'Pertahankan yang ini',
  identity_show_key: 'Tampilkan kunci pemulihan',
  identity_hide_key: 'Sembunyikan kunci pemulihan',
  identity_key_keep_private:
    'Siapa pun yang memiliki kunci ini mendapatkan identitas ini beserta Premium-nya. Jaga kerahasiaannya — pengelola kata sandi adalah tempat yang tepat. Pulihkan di ponsel, tablet, atau komputer mana pun; paling baik dipakai di satu perangkat dalam satu waktu, atau di perangkat yang terhubung ke negara berbeda.',
  identity_save_share: 'Simpan atau bagikan…',
  identity_restore_open: 'Pulihkan dari kunci pemulihan',
  identity_restore_close: 'Batalkan pemulihan',
  identity_key_label: 'Kunci pemulihan',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Pulihkan',
  identity_restoring: 'Memulihkan…',
  identity_cancel: 'Batal',
  identity_off_title: 'Matikan cadangan?',
  identity_off_body:
    'Ini menghapus cadangan. Jika Anda lalu menghapus aplikasi, identitas ini — dan premium di dalamnya — tidak bisa dikembalikan kecuali Anda sudah menyimpan kunci pemulihan.',
  identity_off_action: 'Matikan',
  identity_restore_title: 'Pulihkan identitas ini?',
  identity_restore_body: 'Perangkat ini beralih ke identitas {next} dan VPN terputus.',
  identity_restore_body_with_current:
    'Perangkat ini beralih ke identitas {next} dan VPN terputus. Premium yang dibayar untuk identitas saat ini ({current}) tetap pada identitas itu — simpan dulu kunci pemulihannya jika ada premium.',
  identity_restored_ok: 'Dipulihkan. Premium pada identitas ini muncul dalam satu menit.',
  identity_switch_title: 'Ganti identitas?',
  identity_switch_body: 'Perangkat ini beralih ke identitas cadangan {other} dan VPN terputus.',
  identity_switch_body_with_current:
    'Perangkat ini beralih ke identitas cadangan {other} dan VPN terputus. Simpan dulu kunci pemulihan identitas saat ini ({current}) jika memiliki premium.',
  identity_switch_action: 'Ganti',
  identity_switched_ok: 'Sudah beralih. Premium pada identitas ini muncul dalam satu menit.',
  identity_replace_title: 'Ganti cadangan?',
  identity_replace_body:
    'Identitas cadangan {other} tidak lagi dicadangkan. Premium apa pun di dalamnya akan hilang kecuali Anda memiliki kunci pemulihannya.',
  identity_replace_action: 'Ganti',
  identity_replaced_ok: 'Identitas ini sekarang menjadi cadangan.',
  disclosure_title: 'Sebelum Anda terhubung',
  disclosure_done: 'Selesai',
  disclosure_lede:
    'CumulusVPN adalah VPN terdesentralisasi. Inilah secara persis apa yang dikumpulkan dan bagaimana penggunaannya — selengkapnya, sebelum Anda memakai layanan ini.',
  disclosure_collect_title: 'Yang kami kumpulkan',
  disclosure_collect_1: 'Tidak ada log aktivitas, lalu lintas, DNS, atau koneksi. Tidak pernah.',
  disclosure_collect_2:
    'Tidak perlu akun, alamat email, atau nomor telepon — identitas Anda hanyalah sebuah kunci.',
  disclosure_collect_3:
    'Tidak ada SDK analitik, iklan, atau pelacakan pihak ketiga di dalam aplikasi ini.',
  disclosure_device_title: 'Yang tetap ada di perangkat ini',
  disclosure_device_1:
    'Pasangan kunci WireGuard Anda dibuat di perangkat ini. Kunci privat tidak pernah dikirim ke kami atau ke gateway mana pun.',
  disclosure_device_backup_ios:
    'Salinan kunci disimpan di Keychain iPhone ini, jadi menghapus lalu menginstal ulang aplikasi tetap mempertahankan identitas dan paket Anda. Anda bisa mematikannya di Pengaturan.',
  disclosure_device_backup_android:
    'Salinan kunci dicadangkan dengan Block Store Google — terenkripsi end-to-end dengan kunci layar Anda, sehingga baik Google maupun kami tidak bisa membacanya — jadi menginstal ulang atau pindah ke ponsel baru tetap mempertahankan identitas dan paket Anda. Anda bisa mematikannya di Pengaturan.',
  disclosure_device_3:
    'Preferensi, negara favorit, dan daftar gateway yang di-cache hanya disimpan secara lokal.',
  disclosure_gateway_title: 'Yang pasti dilihat oleh gateway',
  disclosure_gateway_1:
    'Alamat IP Anda dan paket terenkripsi — ini tidak bisa dihindari, karena begitulah lalu lintas dirutekan kepada Anda.',
  disclosure_gateway_2:
    'Alamat IP dan paket itu hanya digunakan untuk membawa sesi Anda dan tidak disimpan setelah sesi berakhir.',
  disclosure_gateway_3: 'Gateway dijalankan oleh operator node Flux independen, bukan oleh kami.',
  disclosure_plan_title: 'Paket Anda',
  disclosure_plan_1:
    'Premium bersifat opsional. Jika Anda berlangganan di aplikasi, pembayaran sepenuhnya ditangani oleh toko aplikasi Anda — kami tidak pernah melihat kartu atau identitas Anda, hanya konfirmasi yang membuka premium.',
  disclosure_plan_2:
    'Paket Anda diperiksa hanya dengan kunci publik Anda — tanpa akun, tanpa email, tanpa data pribadi yang disimpan.',
  disclosure_privacy_link: 'Baca kebijakan privasi lengkap',
  disclosure_continue: 'Lanjut',
  disclosure_continue_label: 'Lanjut ke CumulusVPN',
};

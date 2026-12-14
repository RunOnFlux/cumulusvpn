/**
 * Tiếng Việt (Vietnamese).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const vi: Catalog = {
  common_loading: 'Đang tải…',
  boot_connecting: 'Đang kết nối với mạng phi tập trung Flux…',
  error_connect_failed: 'Không thể kết nối.',
  error_boot_failed: 'Không thể tải danh sách vị trí. Hãy kiểm tra kết nối internet.',
  error_disconnect_failed: 'Không thể ngắt kết nối.',
  error_purchase_failed: 'Giao dịch mua không thành công.',
  error_restore_failed: 'Không thể khôi phục giao dịch mua của bạn.',
  error_identity_failed: 'Không thể đổi danh tính.',
  error_identity_replace_failed: 'Không thể thay thế bản sao lưu.',
  error_split_invalid: 'Không phải địa chỉ IP hoặc dải CIDR hợp lệ.',
  error_killswitch_blocked:
    'Kill switch đang bật: mọi lưu lượng internet bị chặn cho đến khi VPN kết nối lại. Ngắt kết nối để tắt.',
  error_connect_timeout: 'Hết thời gian kết nối. Hãy thử vị trí khác.',
  error_vpn_permission: 'Cần cấp quyền VPN để kết nối.',
  error_no_gateways: 'Không truy cập được gateway nào',
  error_chain_none_connected: 'Đã thử {chain} — không kết nối được. Hãy thử vị trí khác.',
  error_route_balanced_mismatch:
    'Chế độ Cân bằng giữ cả hai hop trong một quốc gia, nhưng entry và exit đang đặt ở hai quốc gia khác nhau. Hãy chọn cùng quốc gia, hoặc đặt một bên thành Tự động.',
  error_route_cross_same:
    'Chế độ Đa khu vực pháp lý cần hai quốc gia khác nhau, nhưng entry và exit đang trùng nhau. Hãy đổi một bên, hoặc đặt thành Tự động.',
  error_route_no_city_route_diverse:
    'Không có tuyến giữa các thành phố đó. Hãy chọn thành phố khác, chọn cả quốc gia, hoặc tắt Đa dạng node trong Cài đặt.',
  error_route_no_city_route:
    'Không có tuyến giữa các thành phố đó — có thể chúng dùng chung node duy nhất hiện có. Hãy chọn thành phố khác, hoặc chọn cả quốc gia.',
  error_route_no_distinct_network:
    'Không có tuyến qua các mạng khác nhau. Hãy tắt Đa dạng node trong Cài đặt, hoặc chọn quốc gia entry/exit khác.',
  error_multihop_no_exit: 'Multi-hop cần một gateway exit riêng',
  error_identity_unreadable: 'Không đọc được danh tính đã sao lưu. Hãy thử lại.',
  error_key_checksum: 'Khóa đó có lỗi gõ. Hãy kiểm tra từng ký tự.',
  error_key_version:
    'Khóa này đến từ phiên bản CumulusVPN mới hơn. Hãy cập nhật ứng dụng rồi thử lại.',
  error_key_invalid: 'Đó có vẻ không phải là khóa khôi phục CumulusVPN.',
  error_identity_same: 'Đây đã là danh tính của thiết bị này.',
  error_purchase_unverified: 'Không thể xác minh giao dịch mua. Hệ thống sẽ tự động thử lại.',
  error_activation_unreachable:
    'Không kết nối được dịch vụ kích hoạt. Giao dịch mua của bạn vẫn an toàn; chúng tôi sẽ thử lại.',
  error_store_unavailable: 'Cửa hàng hiện không khả dụng. Vui lòng thử lại sau.',
  error_activation_snag:
    'Kích hoạt gặp trục trặc — chúng tôi tự động thử lại; Premium sẽ sớm xuất hiện.',
  error_no_subscription: 'Không tìm thấy gói đăng ký nào trong tài khoản cửa hàng này.',
  error_transfer_failed: 'Không thể chuyển gói đăng ký. Vui lòng thử lại sau.',
  error_transfer_recent: 'Gói đăng ký này vừa được chuyển gần đây. Có thể chuyển lại vào {date}.',
  common_node_count: {
    other: '{n} node',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Rất tốt',
  quality_good: 'Tốt',
  quality_fair: 'Khá',
  quality_busy: 'Tải cao',
  quality_untested: 'Chưa kiểm tra',
  orb_connected: 'Đã kết nối',
  orb_connecting: 'Đang kết nối…',
  orb_reconnecting: 'Đang kết nối lại…',
  orb_disconnecting: 'Đang ngắt kết nối…',
  orb_retry: 'Chạm để thử lại',
  orb_tap_to_connect: 'Chạm để kết nối',
  tier_premium: 'PREMIUM',
  tier_free: 'MIỄN PHÍ · 100 KB/s',
  connect_tier_view_plan: 'Xem gói của bạn',
  connect_tier_upgrade: 'Nâng cấp lên Premium',
  connect_route_entry: 'Entry {city} · {ip}',
  connect_route_exit: 'Exit {city} · {ip}',
  connect_protected: 'Đã được bảo vệ',
  connect_protected_for: 'Đã được bảo vệ · {elapsed}',
  connect_split_on: 'Split tunneling đang bật',
  connect_finding_servers: 'Đang tìm máy chủ nhanh nhất…',
  connect_not_connected: 'Chưa kết nối',
  connect_stat_download: 'Tải xuống',
  connect_stat_upload: 'Tải lên',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Dữ liệu đã dùng ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Đang cập nhật máy chủ từ mạng Flux…',
  connect_location_auto: 'Tự động',
  connect_location_choose: 'Chọn vị trí',
  connect_location_tap_to_pick: 'Chạm để chọn quốc gia',
  connect_location_nearest: 'Gần nhất: {country}',
  connect_location_summary: '{head} · {ping} ms · tải {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Đang ngắt kết nối…',
  connect_btn_connecting: 'Đang kết nối…',
  connect_btn_disconnect: 'Ngắt kết nối',
  connect_btn_reconnect: 'Kết nối lại',
  connect_btn_connect: 'Kết nối',
  connect_mode_fast: 'Nhanh',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Cân bằng — cùng quốc gia',
  connect_mh_balanced_sub: 'Entry ≠ exit, một khu vực pháp lý · ping ~1,3–1,6×',
  connect_mh_max_title: 'Riêng tư tối đa — đa khu vực pháp lý',
  connect_mh_max_sub: 'Hai quốc gia, hai nhà vận hành · ping cao nhất',
  connect_hop_entry: 'Entry · thấy IP của bạn',
  connect_hop_exit: 'Exit · thấy đích đến',
  connect_hop_auto: 'Tự động',
  connect_mh_tradeoff:
    'Chậm hơn — ping khoảng gấp đôi và tốc độ tối đa thấp hơn. Đổi lại, không máy chủ nào thấy được cả bạn là ai lẫn bạn truy cập đâu.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Chặn mọi lưu lượng nếu VPN bị ngắt bất cứ lúc nào',
  connect_ks_sub_on: 'Bật — chặn mọi lưu lượng nếu VPN bị ngắt',
  connect_ks_sub_on_android:
    'Bật — chặn mọi lưu lượng nếu VPN bị ngắt. Hãy bật thêm “Chặn kết nối không có VPN” để vẫn được bảo vệ khi ứng dụng đã đóng',
  connect_ks_open_settings: 'Mở cài đặt VPN ›',
  connect_blocked_title: 'Internet bị kill switch chặn',
  connect_blocked_sub:
    'Mất kết nối VPN. Không có dữ liệu nào được gửi ra ngoài VPN trong khi CumulusVPN đang thử kết nối lại.',
  connect_blocked_disconnect: 'Ngắt kết nối và tắt VPN ›',
  connect_upsell: 'Miễn phí · 100 KB/s — <accent>Nâng cấp Premium để có tốc độ tối đa ›</accent>',
  connect_duration_hours: '{h} giờ {m} phút',
  connect_duration_minutes: '{m} phút {s} giây',
  connect_duration_seconds: '{s} giây',
  picker_title: 'Chọn vị trí',
  picker_done: 'Xong',
  picker_retest: '↻ Kiểm tra lại',
  picker_search_placeholder: 'Tìm trong {n} quốc gia…',
  picker_auto_title: 'Tự động',
  picker_auto_sub: 'Chọn giúp tôi node gần nhất, ít tải nhất',
  picker_empty: 'Không truy cập được gateway nào — kéo xuống để làm mới.',
  picker_pin: 'Ghim',
  picker_unpin: 'Bỏ ghim',
  picker_city_count: {
    other: '{n} thành phố',
  },
  picker_any_city: 'Thành phố bất kỳ',
  picker_any_city_in: 'Thành phố bất kỳ ở {country}',
  picker_whole_country: 'Cả quốc gia · tốt nhất trong {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · tải {load}%',
  upgrade_title_plan: 'Gói của bạn',
  upgrade_title_upgrade: 'Nâng cấp lên Premium',
  upgrade_done: 'Xong',
  upgrade_current_tier: 'Hạng hiện tại',
  upgrade_free_copy:
    'Bản miễn phí giới hạn ở 100 KB/s. Premium mở khóa tốc độ tối đa trên mọi gateway — không cần tài khoản.',
  upgrade_status_active: 'Đang hoạt động',
  upgrade_days_left: {
    other: 'ngày còn lại',
  },
  upgrade_active_until: 'Hoạt động đến {date}',
  upgrade_full_speed_everywhere: 'Tốc độ tối đa trên mọi máy chủ.',
  upgrade_perk_full_speed: '✓ Tốc độ tối đa',
  upgrade_perk_every_server: '✓ Mọi máy chủ',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Thanh toán một lần — thêm thời gian bên dưới bất cứ lúc nào; thời gian được cộng dồn vào ngày hết hạn.',
  upgrade_paid_once: 'Thanh toán một lần — gói hoạt động đến ngày ở trên.',
  upgrade_iap_checking: 'Đang kiểm tra gói đăng ký…',
  upgrade_iap_renews: 'Tự động gia hạn',
  upgrade_iap_cancelled_until: 'Đã huỷ — Premium vẫn dùng được đến {date}',
  upgrade_iap_cancelled_until_period_end: 'Đã huỷ — Premium vẫn dùng được đến hết kỳ đã thanh toán',
  upgrade_iap_manage: 'Quản lý',
  upgrade_iap_resubscribe: 'Đăng ký lại',
  upgrade_iap_done:
    'Đã đăng ký — thiết bị này giờ có tốc độ tối đa trên mọi máy chủ. Quản lý hoặc huỷ bất cứ lúc nào trong tài khoản cửa hàng.',
  upgrade_iap_section_renew: 'Tự động gia hạn',
  upgrade_iap_section_subscribe: 'Đăng ký',
  upgrade_iap_renew_note:
    'Premium của bạn được thanh toán một lần. Hãy đăng ký để tự động duy trì — mỗi lần thanh toán sẽ cộng thêm thời gian vào ngày hết hạn hiện tại, nên bạn không mất phần nào đã trả.',
  upgrade_iap_loading: 'Đang tải các gói…',
  upgrade_iap_activating:
    'Đang kích hoạt trên mạng phi tập trung… thiết bị này sẽ có tốc độ tối đa trên mọi máy chủ trong vòng một phút. Bạn có thể rời màn hình này.',
  upgrade_iap_pending_store:
    'Đang chờ cửa hàng duyệt thanh toán. Premium sẽ tự kích hoạt khi hoàn tất.',
  upgrade_iap_plan_monthly: 'Hằng tháng',
  upgrade_iap_plan_annual: 'Hằng năm',
  upgrade_iap_unit_month: '/ tháng',
  upgrade_iap_unit_year: '/ năm',
  upgrade_iap_save_badge: 'Tiết kiệm {pct}%',
  upgrade_iap_btn_subscribe: 'Đăng ký',
  upgrade_iap_btn_opening: 'Đang mở cửa hàng…',
  upgrade_iap_note:
    'Tự động gia hạn cho đến khi huỷ; huỷ bất cứ lúc nào trong tài khoản cửa hàng. Cửa hàng xử lý thanh toán — chúng tôi không bao giờ thấy thẻ của bạn. Premium gắn với khóa của thiết bị này, không gắn với một máy cụ thể: hãy lưu khóa khôi phục (Cài đặt) để khôi phục trên bất kỳ điện thoại, máy tính bảng hay máy tính nào — hoạt động tốt nhất khi dùng trên một thiết bị tại một thời điểm.',
  upgrade_iap_restore: 'Khôi phục giao dịch mua',
  upgrade_iap_manage_subscription: 'Quản lý gói đăng ký',
  upgrade_iap_privacy: 'Chính sách quyền riêng tư',
  upgrade_iap_terms: 'Điều khoản sử dụng',
  upgrade_iap_transfer_copy:
    'Tài khoản cửa hàng của bạn có một gói đăng ký CumulusVPN đang gắn với danh tính khác — thiết bị này trước khi cài lại, hoặc một điện thoại khác. Chuyển gói sang thiết bị này?',
  upgrade_iap_transfer_note:
    'Phần còn lại của kỳ hiện tại và mọi lần gia hạn sau đó sẽ mở khóa thiết bị này. Danh tính kia vẫn giữ Premium đến hết kỳ hiện tại. Mỗi gói đăng ký chỉ chuyển được một lần trong 30 ngày.',
  upgrade_iap_transfer_btn: 'Chuyển về đây',
  upgrade_iap_transfer_dismiss: 'Để sau',
  upgrade_iap_offer_ios: 'Bạn có mã ưu đãi App Store?',
  upgrade_iap_offer_android: 'Bạn có mã khuyến mãi Google Play?',
  upgrade_iap_offer_redeem: 'Đổi mã',
  upgrade_voucher_title: 'Đổi mã',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Đổi mã',
  upgrade_voucher_btn_checking: 'Đang kiểm tra…',
  upgrade_voucher_activating: {
    other:
      '{n} ngày Premium đang được kích hoạt trên mạng phi tập trung — sẽ mở khóa trên mọi gateway trong vòng một phút.',
  },
  upgrade_voucher_error_discount:
    'Đây là mã giảm giá khi thanh toán bằng thẻ — hãy dùng ở bước thanh toán trên cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Mã này đã hết hạn.',
  upgrade_voucher_error_exhausted: 'Mã này đã được dùng hết.',
  upgrade_voucher_error_already_redeemed: 'Thiết bị này đã đổi mã này rồi.',
  upgrade_voucher_error_unavailable: 'Tạm thời chưa đổi mã được — hãy thử lại sau vài phút.',
  upgrade_voucher_error_invalid: 'Mã đó không hợp lệ. Kiểm tra lỗi gõ phím và thử lại.',
  upgrade_web_title: 'Thanh toán trên trang web',
  upgrade_web_copy:
    'Bằng FLUX hoặc thẻ, thông tin thiết bị này đã được điền sẵn — Premium sẽ tự mở khóa tại đây.',
  upgrade_web_btn_checkout: 'Mở trang thanh toán',
  upgrade_crypto_free_copy:
    'Bản miễn phí giới hạn ở 100 KB/s. Premium mở khóa tốc độ tối đa trên mọi gateway — không cần tài khoản, thanh toán một lần bằng FLUX cho 30 ngày.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 ngày</unit>',
  upgrade_crypto_title_add: 'Thêm thời gian',
  upgrade_crypto_title_pay: 'Thanh toán bằng FLUX',
  upgrade_crypto_qr_label: 'Mã QR thanh toán',
  upgrade_crypto_scan_caption: 'Quét bằng Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Mở trong ví →',
  upgrade_crypto_error_no_wallet:
    'Không tìm thấy ví FLUX. Hãy cài Zelcore hoặc SSP Wallet, hoặc quét mã QR / sao chép thông tin bên dưới.',
  upgrade_crypto_field_amount: 'Số tiền',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Địa chỉ nhận',
  upgrade_crypto_field_memo: 'Tin nhắn (bắt buộc)',
  upgrade_crypto_how_title: 'Cách hoạt động',
  upgrade_crypto_step_1:
    'Chạm “Mở trong ví” (hoặc quét mã QR) — ví FLUX sẽ mở với số tiền, địa chỉ và lời nhắn đã điền sẵn.',
  upgrade_crypto_step_2:
    'Gửi giao dịch. Lời nhắn là thứ liên kết giao dịch với thiết bị này — đừng xóa nó.',
  upgrade_crypto_step_3_add:
    'Thêm 30 ngày được cộng vào ngày hết hạn hiện tại trong khoảng 1 phút, trên mọi gateway cùng lúc.',
  upgrade_crypto_step_3_unlock:
    'Thiết bị này tự động được mở khóa trong khoảng 1 phút, trên mọi gateway cùng lúc.',
  upgrade_crypto_prepay_tip: {
    other:
      '<lead>Trả trước: </lead>gửi một lần số tiền gấp nhiều lần mức phí để thêm bấy nhiêu tháng cùng lúc — ví dụ {total} FLUX = {n} tháng. Các tháng thêm được cộng dồn (tối đa 24), nên bạn có thể gia hạn bất cứ lúc nào.',
  },
  upgrade_crypto_note:
    'Thanh toán được xác minh trên blockchain Flux và gắn với khóa của thiết bị này — chúng tôi không bao giờ biết bạn là ai, và không cần tạo tài khoản. Chạm và giữ vào trường bất kỳ để sao chép.',
  transfer_notice_title: 'Lưu khóa khôi phục của bạn',
  transfer_notice_body:
    'Premium của bạn gắn với danh tính của thiết bị này. Với khóa khôi phục, bạn có thể lấy lại sau khi cài lại ứng dụng hoặc trên điện thoại mới. Trình quản lý mật khẩu là nơi lưu trữ tốt.',
  transfer_notice_show_key: 'Hiện khóa khôi phục',
  transfer_notice_dismiss: 'Để sau',
  settings_title: 'Cài đặt',
  settings_done: 'Xong',
  settings_section_plan: 'Gói',
  settings_plan_manage_label: 'Quản lý gói Premium',
  settings_plan_upgrade_label: 'Nâng cấp lên Premium',
  settings_plan_limited_upgrade: 'Giới hạn 100 KB/s — chạm để nâng cấp',
  settings_plan_limited: 'Giới hạn 100 KB/s',
  settings_plan_active_until: {
    other: 'Hoạt động đến {date} · còn {n} ngày',
  },
  settings_plan_full_speed: 'Tốc độ tối đa trên mọi gateway',
  settings_section_connection: 'Kết nối',
  settings_autoconnect_title: 'Tự kết nối khi mở',
  settings_autoconnect_sub: 'Tự động kết nối khi mở ứng dụng',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Chặn mọi lưu lượng nếu VPN bị ngắt',
  settings_stealth_title: 'Chế độ Stealth',
  settings_stealth_sub: 'Ngụy trang lưu lượng VPN để vượt chặn. Chậm hơn.',
  settings_diversity_title: 'Đa dạng node',
  settings_diversity_sub: 'Buộc entry và exit của multi-hop nằm trên các mạng khác nhau',
  settings_diversity_sub_locked:
    'Buộc entry và exit của multi-hop nằm trên các mạng khác nhau — ngắt kết nối để thay đổi',
  settings_notif_title: 'Chi tiết thông báo',
  settings_notif_sub: 'Hiển thị tuyến đang kết nối trong thông báo VPN thường trực',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Danh tính của bạn',
  settings_section_language: 'Ngôn ngữ',
  settings_language_phone: 'Ngôn ngữ của điện thoại',
  settings_language_ios_sub: 'Đổi trong Cài đặt',
  settings_language_restart: 'Khởi động lại CumulusVPN để đổi hướng bố cục.',
  settings_section_privacy: 'Quyền riêng tư & hỗ trợ',
  settings_privacy_data_label: 'CumulusVPN thu thập dữ liệu gì và sử dụng như thế nào',
  settings_privacy_data: 'Dữ liệu chúng tôi thu thập',
  settings_privacy_policy: 'Chính sách quyền riêng tư',
  settings_terms: 'Điều khoản dịch vụ',
  settings_support: 'Hỗ trợ',
  settings_section_about: 'Giới thiệu',
  settings_version: 'Phiên bản',
  settings_device_code: 'Mã thiết bị',
  settings_device_code_copy_label: 'Sao chép mã thiết bị',
  settings_copy: 'Sao chép',
  settings_copied: 'Đã sao chép',
  settings_directory_key: 'Khóa tin cậy của danh bạ',
  settings_footer:
    'VPN WireGuard phi tập trung trên Flux Cloud. Không lưu nhật ký; khóa của bạn chỉ nằm trên thiết bị này, trong bản sao lưu mã hóa khi tính năng đó bật, và trong khóa khôi phục bạn đã lưu.',
  flux_powered_by_label: 'Powered by Flux — mở runonflux.com',
  dns_default: 'Mặc định',
  dns_blurb_cloudflare: 'Nhanh, không lọc',
  dns_blurb_google: 'Không lọc',
  dns_blurb_quad9: 'Chặn các trang độc hại đã biết',
  dns_blurb_dns4eu: 'Đặt tại EU, chặn phần mềm độc hại và lừa đảo',
  dns_blurb_adguard: 'Chặn quảng cáo và trình theo dõi',
  dns_blurb_family: 'Chặn phần mềm độc hại và nội dung người lớn',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, mặc định. {blurb}',
  dns_privacy_note:
    'Các truy vấn DNS của bạn đi qua VPN đến nhà cung cấp bạn chọn. Nhà cung cấp chỉ thấy địa chỉ của máy chủ VPN, không bao giờ thấy địa chỉ của bạn.',
  dns_reconnect_note: 'Thay đổi sẽ kết nối lại VPN.',
  split_mode_off: 'Tắt',
  split_mode_exclude: 'Loại trừ danh sách',
  split_mode_include: 'Chỉ những mục này',
  split_premium_upsell:
    'Split tunneling là tính năng Premium — nâng cấp để chỉ định tuyến lưu lượng bạn chọn.',
  split_warn_exclude_device:
    'Lưu lượng bị loại trừ rời thiết bị này mà không được bảo vệ và để lộ địa chỉ IP thật của bạn.',
  split_warn_include:
    'Chỉ các đích trong danh sách được bảo vệ — mọi thứ khác lộ địa chỉ IP thật của bạn.',
  split_ios_kill_switch:
    'Kill switch định tuyến mọi lưu lượng qua VPN, nên các quy tắc này không được áp dụng khi nó đang bật. Hãy tắt kill switch để dùng split tunneling.',
  split_lan_label: 'Cho phép truy cập mạng cục bộ (máy in, NAS, truyền phát)',
  split_ios_no_apps:
    'Quy tắc theo ứng dụng không khả dụng trên iPhone và iPad — Apple chỉ cho phép định tuyến VPN theo ứng dụng trên thiết bị do tổ chức quản lý. Quy tắc IP bên dưới vẫn hoạt động bình thường.',
  split_app_remove_label: 'Xóa quy tắc ứng dụng {label}',
  split_exclude_app: 'Loại trừ một ứng dụng…',
  split_add_app: 'Thêm một ứng dụng…',
  split_cidr_placeholder: 'vd. 192.168.0.0/16 hoặc 203.0.113.7',
  split_cidr_aria: 'Địa chỉ IP hoặc dải CIDR',
  split_add: 'Thêm',
  split_rules_none: 'Chưa có quy tắc IP — hãy thêm một dải ở trên.',
  split_remove_aria: 'Xóa quy tắc {value}',
  split_rules_apply_next: 'Quy tắc áp dụng từ lần kết nối tiếp theo.',
  split_rules_apply_now: 'Quy tắc áp dụng khi bạn kết nối.',
  split_picker_title: 'Chọn ứng dụng',
  split_picker_done: 'Xong',
  split_picker_search: 'Tìm ứng dụng',
  split_picker_failed: 'Không thể tải danh sách ứng dụng.',
  split_picker_loading: 'Đang tải ứng dụng…',
  split_picker_empty: 'Không có ứng dụng nào khớp với tìm kiếm.',
  identity_welcome_back: 'Chào mừng trở lại — danh tính này đã được khôi phục từ bản sao lưu.',
  identity_title: 'Sao lưu danh tính',
  identity_backup_off: 'Tắt. Xóa ứng dụng sẽ xóa danh tính này, trừ khi bạn đã lưu khóa khôi phục.',
  identity_backup_cloud:
    'Đã sao lưu với Google, mã hóa đầu cuối bằng khóa màn hình của bạn. Cài lại ứng dụng hoặc thiết lập điện thoại mới sẽ khôi phục nó.',
  identity_backup_keychain:
    'Được lưu trong Keychain của iPhone này, nên xóa rồi cài lại ứng dụng vẫn khôi phục được.',
  identity_backup_device_android:
    'Được giữ trên điện thoại này qua các lần cài lại khi bật sao lưu Google. Hãy đặt khóa màn hình để sao lưu thêm với Google, được mã hóa đầu cuối.',
  identity_backup_unavailable:
    'Không khả dụng trên điện thoại này (cần dịch vụ Google Play). Hãy lưu khóa khôi phục thay thế.',
  identity_backup_paused: 'Tạm dừng: bản sao lưu đang chứa một danh tính khác (bên dưới).',
  identity_backup_unconfirmed:
    'Chưa xác nhận được bản sao lưu. Ứng dụng sẽ thử lại ở lần mở tiếp theo.',
  identity_other_warn:
    'Bản sao lưu chứa một danh tính khác ({other}). Nếu đó là danh tính bạn đã thanh toán, hãy chuyển sang nó.',
  identity_other_warn_with_current:
    'Bản sao lưu chứa danh tính ({other}) khác với thiết bị này ({current}). Nếu đó là danh tính bạn đã thanh toán, hãy chuyển sang nó.',
  identity_switch_to_it: 'Chuyển sang danh tính đó',
  identity_keep_this: 'Giữ danh tính này',
  identity_show_key: 'Hiện khóa khôi phục',
  identity_hide_key: 'Ẩn khóa khôi phục',
  identity_key_keep_private:
    'Ai có khóa này sẽ có danh tính này cùng Premium của nó. Hãy giữ bí mật — trình quản lý mật khẩu là nơi lưu tốt. Bạn có thể khôi phục trên bất kỳ điện thoại, máy tính bảng hay máy tính nào; khóa hoạt động tốt nhất khi chỉ dùng trên một thiết bị tại một thời điểm, hoặc khi các thiết bị kết nối tới các quốc gia khác nhau.',
  identity_save_share: 'Lưu hoặc chia sẻ…',
  identity_restore_open: 'Khôi phục từ khóa khôi phục',
  identity_restore_close: 'Huỷ khôi phục',
  identity_key_label: 'Khóa khôi phục',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Khôi phục',
  identity_restoring: 'Đang khôi phục…',
  identity_cancel: 'Huỷ',
  identity_off_title: 'Tắt sao lưu?',
  identity_off_body:
    'Thao tác này xóa bản sao lưu. Nếu sau đó bạn xóa ứng dụng, danh tính này — và Premium trên nó — sẽ không thể lấy lại, trừ khi bạn đã lưu khóa khôi phục.',
  identity_off_action: 'Tắt',
  identity_restore_title: 'Khôi phục danh tính này?',
  identity_restore_body: 'Thiết bị này sẽ chuyển sang danh tính {next} và VPN sẽ ngắt kết nối.',
  identity_restore_body_with_current:
    'Thiết bị này sẽ chuyển sang danh tính {next} và VPN sẽ ngắt kết nối. Premium đã trả cho danh tính hiện tại ({current}) vẫn ở lại với nó — nếu có, hãy lưu khóa khôi phục của nó trước.',
  identity_restored_ok: 'Đã khôi phục. Premium của danh tính này sẽ hiển thị trong vòng một phút.',
  identity_switch_title: 'Chuyển danh tính?',
  identity_switch_body:
    'Thiết bị này sẽ chuyển sang danh tính đã sao lưu {other} và VPN sẽ ngắt kết nối.',
  identity_switch_body_with_current:
    'Thiết bị này sẽ chuyển sang danh tính đã sao lưu {other} và VPN sẽ ngắt kết nối. Nếu danh tính hiện tại ({current}) có Premium, hãy lưu khóa khôi phục của nó trước.',
  identity_switch_action: 'Chuyển',
  identity_switched_ok: 'Đã chuyển. Premium của danh tính này sẽ hiển thị trong vòng một phút.',
  identity_replace_title: 'Thay thế bản sao lưu?',
  identity_replace_body:
    'Danh tính đã sao lưu {other} sẽ không còn được sao lưu. Premium trên đó sẽ mất nếu bạn không có khóa khôi phục của nó.',
  identity_replace_action: 'Thay thế',
  identity_replaced_ok: 'Danh tính này giờ là bản sao lưu.',
  disclosure_title: 'Trước khi kết nối',
  disclosure_done: 'Xong',
  disclosure_lede:
    'CumulusVPN là VPN phi tập trung. Dưới đây là chính xác những gì được thu thập và cách sử dụng — đầy đủ, trước khi bạn dùng dịch vụ.',
  disclosure_collect_title: 'Những gì chúng tôi thu thập',
  disclosure_collect_1: 'Không có nhật ký hoạt động, lưu lượng, DNS hay kết nối. Không bao giờ.',
  disclosure_collect_2:
    'Không cần tài khoản, email hay số điện thoại — danh tính của bạn chỉ là một khóa.',
  disclosure_collect_3:
    'Ứng dụng không tích hợp SDK phân tích, quảng cáo hay theo dõi của bên thứ ba.',
  disclosure_device_title: 'Những gì ở lại trên thiết bị này',
  disclosure_device_1:
    'Cặp khóa WireGuard của bạn được tạo trên thiết bị này. Khóa riêng không bao giờ được gửi cho chúng tôi hay bất kỳ gateway nào.',
  disclosure_device_backup_ios:
    'Một bản sao của khóa được lưu trong Keychain của iPhone này, nên xóa rồi cài lại ứng dụng vẫn giữ danh tính và gói của bạn. Bạn có thể tắt tính năng này trong Cài đặt.',
  disclosure_device_backup_android:
    'Một bản sao của khóa được sao lưu với Block Store của Google — mã hóa đầu cuối bằng khóa màn hình, nên cả Google lẫn chúng tôi đều không đọc được — nhờ đó cài lại hoặc chuyển sang điện thoại mới vẫn giữ danh tính và gói của bạn. Bạn có thể tắt tính năng này trong Cài đặt.',
  disclosure_device_3:
    'Tùy chọn, quốc gia yêu thích và danh sách gateway đã lưu đệm chỉ được lưu trên thiết bị.',
  disclosure_gateway_title: 'Những gì gateway buộc phải thấy',
  disclosure_gateway_1:
    'Địa chỉ IP và các gói tin đã mã hóa của bạn — điều này là không thể tránh, vì đó là cách lưu lượng được chuyển đến bạn.',
  disclosure_gateway_2:
    'Địa chỉ IP và gói tin này chỉ được dùng để truyền dữ liệu trong phiên của bạn và không được lưu giữ sau khi phiên kết thúc.',
  disclosure_gateway_3:
    'Gateway do các nhà vận hành node Flux độc lập điều hành, không phải chúng tôi.',
  disclosure_plan_title: 'Gói của bạn',
  disclosure_plan_1:
    'Premium là tùy chọn. Nếu bạn đăng ký trong ứng dụng, việc thanh toán do cửa hàng ứng dụng xử lý hoàn toàn — chúng tôi không bao giờ thấy thẻ hay danh tính của bạn, chỉ thấy xác nhận mở khóa Premium.',
  disclosure_plan_2:
    'Gói của bạn được kiểm tra chỉ bằng khóa công khai — không tài khoản, không email, không lưu thông tin cá nhân.',
  disclosure_privacy_link: 'Đọc toàn bộ chính sách quyền riêng tư',
  disclosure_continue: 'Tiếp tục',
  disclosure_continue_label: 'Tiếp tục đến CumulusVPN',
};

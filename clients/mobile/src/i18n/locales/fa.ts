/**
 * فارسی (Persian).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const fa: Catalog = {
  common_loading: 'در حال بارگذاری…',
  boot_connecting: 'در حال اتصال به شبکهٔ غیرمتمرکز Flux…',
  error_connect_failed: 'اتصال برقرار نشد.',
  error_boot_failed: 'بارگیری مکان‌ها ممکن نشد. اتصال اینترنت خود را بررسی کنید.',
  error_disconnect_failed: 'قطع اتصال انجام نشد.',
  error_purchase_failed: 'خرید انجام نشد.',
  error_restore_failed: 'بازیابی خرید شما انجام نشد.',
  error_identity_failed: 'تغییر هویت انجام نشد.',
  error_identity_replace_failed: 'جایگزینی نسخهٔ پشتیبان انجام نشد.',
  error_split_invalid: 'نشانی IP یا بازهٔ CIDR معتبر نیست.',
  error_killswitch_blocked:
    'کلید قطع اضطراری روشن است: همهٔ ترافیک اینترنت تا اتصال دوبارهٔ VPN مسدود است. برای خاموش کردنش، اتصال را قطع کنید.',
  error_connect_timeout: 'مهلت اتصال تمام شد. مکان دیگری را امتحان کنید.',
  error_vpn_permission: 'برای اتصال، مجوز VPN لازم است.',
  error_no_gateways: 'هیچ دروازه‌ای در دسترس نیست',
  error_chain_none_connected: '{chain} امتحان شد — هیچ‌کدام وصل نشد. مکان دیگری را امتحان کنید.',
  error_route_balanced_mismatch:
    'حالت متعادل هر دو جهش را در یک کشور نگه می‌دارد، اما ورودی و خروجی روی دو کشور مختلف تنظیم شده‌اند. آن‌ها را یکی کنید، یا یکی را روی «خودکار» بگذارید.',
  error_route_cross_same:
    'حالت چندحوزه‌ای به دو کشور مختلف نیاز دارد، اما ورودی و خروجی یکی‌اند. یکی را تغییر دهید، یا روی «خودکار» بگذارید.',
  error_route_no_city_route_diverse:
    'بین این دو شهر مسیری نیست. شهر دیگری انتخاب کنید، به‌جای آن کل کشور را برگزینید، یا «تنوع گره‌ها» را در تنظیمات خاموش کنید.',
  error_route_no_city_route:
    'بین این دو شهر مسیری نیست — شاید هر دو از تنها گرهٔ موجود استفاده می‌کنند. شهر دیگری انتخاب کنید، یا به‌جای آن کل کشور را برگزینید.',
  error_route_no_distinct_network:
    'مسیری روی دو شبکهٔ متفاوت در دسترس نیست. «تنوع گره‌ها» را در تنظیمات خاموش کنید، یا کشورهای ورودی و خروجی دیگری انتخاب کنید.',
  error_multihop_no_exit: 'حالت چندجهشی به یک دروازهٔ خروجی جداگانه نیاز دارد',
  error_identity_unreadable: 'هویت پشتیبان‌گیری‌شده خوانده نشد. دوباره امتحان کنید.',
  error_key_checksum: 'این کلید غلط تایپی دارد. آن را نویسه به نویسه بررسی کنید.',
  error_key_version:
    'این کلید از نسخهٔ جدیدتر CumulusVPN است. برنامه را به‌روز کنید و دوباره امتحان کنید.',
  error_key_invalid: 'این شبیه کلید بازیابی CumulusVPN نیست.',
  error_identity_same: 'این از قبل هویت همین دستگاه است.',
  error_purchase_unverified: 'خرید تأیید نشد. به‌طور خودکار دوباره امتحان می‌شود.',
  error_activation_unreachable:
    'دسترسی به سرویس فعال‌سازی ممکن نشد. خرید شما محفوظ است؛ دوباره امتحان می‌کنیم.',
  error_store_unavailable: 'فروشگاه فعلاً در دسترس نیست. لطفاً بعداً دوباره امتحان کنید.',
  error_activation_snag:
    'فعال‌سازی به مشکل خورد — خودکار دوباره امتحان می‌کنیم؛ پریمیوم به‌زودی نمایش داده می‌شود.',
  error_no_subscription: 'در این حساب فروشگاه اشتراکی پیدا نشد.',
  error_transfer_failed: 'انتقال اشتراک انجام نشد. لطفاً بعداً دوباره امتحان کنید.',
  error_transfer_recent: 'این اشتراک اخیراً منتقل شده است. از {date} دوباره قابل انتقال است.',
  common_node_count: {
    one: '{n} گره',
    other: '{n} گره',
  },
  common_ping_ms: '\u200F\u2066{n} ms\u2069',
  quality_excellent: 'عالی',
  quality_good: 'خوب',
  quality_fair: 'متوسط',
  quality_busy: 'شلوغ',
  quality_untested: 'آزمایش‌نشده',
  orb_connected: 'متصل',
  orb_connecting: 'در حال اتصال…',
  orb_reconnecting: 'در حال اتصال دوباره…',
  orb_disconnecting: 'در حال قطع اتصال…',
  orb_retry: 'برای تلاش دوباره ضربه بزنید',
  orb_tap_to_connect: 'برای اتصال ضربه بزنید',
  tier_premium: 'پریمیوم',
  tier_free: 'رایگان · \u2066100 KB/s\u2069',
  connect_tier_view_plan: 'مشاهدهٔ طرح شما',
  connect_tier_upgrade: 'ارتقا به پریمیوم',
  connect_route_entry: 'ورودی {city} · {ip}',
  connect_route_exit: 'خروجی {city} · {ip}',
  connect_protected: 'محافظت‌شده',
  connect_protected_for: 'محافظت‌شده · {elapsed}',
  connect_split_on: 'تقسیم تونل روشن است',
  connect_finding_servers: 'در حال یافتن سریع‌ترین سرورها…',
  connect_not_connected: 'متصل نیست',
  connect_stat_download: 'دانلود',
  connect_stat_upload: 'آپلود',
  connect_stat_ping: 'پینگ',
  connect_data_used: 'دادهٔ مصرف‌شده ↓ {down} · ↑ {up}',
  connect_updating_servers: 'در حال به‌روزرسانی سرورها از شبکهٔ Flux…',
  connect_location_auto: 'خودکار',
  connect_location_choose: 'انتخاب مکان',
  connect_location_tap_to_pick: 'برای انتخاب کشور ضربه بزنید',
  connect_location_nearest: 'نزدیک‌ترین: {country}',
  connect_location_summary:
    '\u200F{head} · \u2066{ping} ms\u2069 · بار {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'در حال قطع اتصال…',
  connect_btn_connecting: 'در حال اتصال…',
  connect_btn_disconnect: 'قطع اتصال',
  connect_btn_reconnect: 'اتصال دوباره',
  connect_btn_connect: 'وصل شوید',
  connect_mode_fast: 'سریع',
  connect_mode_multihop: 'چندجهشی',
  connect_mh_balanced_title: 'متعادل — یک کشور',
  connect_mh_balanced_sub: 'ورودی ≠ خروجی، یک حوزهٔ قضایی · پینگ \u2066~1.3–1.6×\u2069',
  connect_mh_max_title: 'حداکثر حریم خصوصی — دو حوزهٔ قضایی',
  connect_mh_max_sub: 'دو کشور، دو گرداننده · بالاترین پینگ',
  connect_hop_entry: 'ورودی · IP شما را می‌بیند',
  connect_hop_exit: 'خروجی · مقصد شما را می‌بیند',
  connect_hop_auto: 'خودکار',
  connect_mh_tradeoff:
    'کندتر — حدوداً پینگ دو برابر و سرعت اوج کمتر را انتظار داشته باشید. در عوض، هیچ سروری به‌تنهایی هم هویت شما و هم مقصدتان را نمی‌بیند.',
  connect_ks_title: 'کلید قطع اضطراری',
  connect_ks_sub_off: 'اگر VPN هر زمان قطع شود، همهٔ ترافیک را مسدود می‌کند',
  connect_ks_sub_on: 'روشن — اگر VPN قطع شود، همهٔ ترافیک را مسدود می‌کند',
  connect_ks_sub_on_android:
    'روشن — اگر VPN قطع شود، همهٔ ترافیک را مسدود می‌کند. «مسدود کردن اتصال‌های بدون VPN» را هم روشن کنید تا وقتی برنامه بسته است هم محافظت شوید',
  connect_ks_open_settings: 'باز کردن تنظیمات VPN ›',
  connect_blocked_title: 'اینترنت با کلید قطع اضطراری مسدود شده است',
  connect_blocked_sub:
    'اتصال VPN قطع شد. تا وقتی CumulusVPN برای اتصال دوباره تلاش می‌کند، هیچ چیزی بیرون از VPN فرستاده نمی‌شود.',
  connect_blocked_disconnect: 'قطع اتصال و خاموش کردن VPN ›',
  connect_upsell:
    'رایگان · \u2066100 KB/s\u2069 — <accent>برای سرعت کامل پریمیوم بگیرید ›</accent>',
  connect_duration_hours: '{h} ساعت {m} دقیقه',
  connect_duration_minutes: '{m} دقیقه {s} ثانیه',
  connect_duration_seconds: '{s} ثانیه',
  picker_title: 'انتخاب مکان',
  picker_done: 'انجام شد',
  picker_retest: '↻ آزمایش دوباره',
  picker_search_placeholder: 'جست‌وجو در {n} کشور…',
  picker_auto_title: 'خودکار',
  picker_auto_sub: 'نزدیک‌ترین و کم‌بارترین گره را برایم انتخاب کن',
  picker_empty: 'هیچ دروازه‌ای در دسترس نیست — برای تازه‌سازی به پایین بکشید.',
  picker_pin: 'سنجاق',
  picker_unpin: 'برداشتن سنجاق',
  picker_city_count: {
    one: '{n} شهر',
    other: '{n} شهر',
  },
  picker_any_city: 'هر شهری',
  picker_any_city_in: 'هر شهری در {country}',
  picker_whole_country: 'کل کشور · بهترین از میان {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '\u200F\u2066{ping} ms\u2069 · بار {load}%',
  upgrade_title_plan: 'طرح شما',
  upgrade_title_upgrade: 'ارتقا به پریمیوم',
  upgrade_done: 'انجام شد',
  upgrade_current_tier: 'سطح فعلی',
  upgrade_free_copy:
    'نسخهٔ رایگان به \u2066100 KB/s\u2069 محدود است. پریمیوم سرعت کامل را روی همهٔ دروازه‌ها باز می‌کند — بدون نیاز به حساب کاربری.',
  upgrade_status_active: 'فعال',
  upgrade_days_left: {
    one: 'روز مانده',
    other: 'روز مانده',
  },
  upgrade_active_until: 'فعال تا {date}',
  upgrade_full_speed_everywhere: 'سرعت کامل روی همهٔ سرورها.',
  upgrade_perk_full_speed: '✓ سرعت کامل',
  upgrade_perk_every_server: '✓ همهٔ سرورها',
  upgrade_perk_split_tunnel: '✓ تقسیم تونل',
  upgrade_paid_once_add_time:
    'یک‌بار پرداخت‌شده — هر زمان خواستید از پایین زمان اضافه کنید؛ به تاریخ پایان شما افزوده می‌شود.',
  upgrade_paid_once: 'یک‌بار پرداخت‌شده — تا تاریخ بالا فعال می‌ماند.',
  upgrade_iap_checking: 'در حال بررسی اشتراک شما…',
  upgrade_iap_renews: 'به‌طور خودکار تمدید می‌شود',
  upgrade_iap_cancelled_until: 'لغو شد — پریمیوم تا {date} می‌ماند',
  upgrade_iap_cancelled_until_period_end: 'لغو شد — پریمیوم تا پایان دورهٔ پرداخت‌شده می‌ماند',
  upgrade_iap_manage: 'مدیریت',
  upgrade_iap_resubscribe: 'اشتراک دوباره',
  upgrade_iap_done:
    'مشترک شدید — این دستگاه اکنون روی همهٔ سرورها سرعت کامل دارد. هر زمان خواستید در حساب فروشگاه آن را مدیریت یا لغو کنید.',
  upgrade_iap_section_renew: 'تمدید خودکار',
  upgrade_iap_section_subscribe: 'اشتراک',
  upgrade_iap_renew_note:
    'پریمیوم شما یک‌بار پرداخت شده است. مشترک شوید تا خودکار ادامه پیدا کند — مدت هر پرداخت به تاریخ پایان فعلی شما افزوده می‌شود، پس چیزی از آنچه پرداخته‌اید از دست نمی‌رود.',
  upgrade_iap_loading: 'در حال بارگذاری طرح‌ها…',
  upgrade_iap_activating:
    'در حال فعال‌سازی روی شبکهٔ غیرمتمرکز… این دستگاه ظرف یک دقیقه روی همهٔ سرورها سرعت کامل می‌گیرد. می‌توانید این صفحه را ترک کنید.',
  upgrade_iap_pending_store:
    'در انتظار تأیید پرداخت شما از سوی فروشگاه. پریمیوم پس از تکمیل آن به‌طور خودکار فعال می‌شود.',
  upgrade_iap_plan_monthly: 'ماهانه',
  upgrade_iap_plan_annual: 'سالانه',
  upgrade_iap_unit_month: '/ ماه',
  upgrade_iap_unit_year: '/ سال',
  upgrade_iap_save_badge: '{pct}% صرفه‌جویی',
  upgrade_iap_btn_subscribe: 'مشترک شوید',
  upgrade_iap_btn_opening: 'در حال باز کردن فروشگاه…',
  upgrade_iap_note:
    'تا زمان لغو خودکار تمدید می‌شود؛ هر زمان خواستید در حساب فروشگاه لغو کنید. پرداخت را فروشگاه انجام می‌دهد — ما هرگز کارت شما را نمی‌بینیم. پریمیوم شما به کلید این دستگاه تعلق دارد، نه به یک دستگاه خاص: کلید بازیابی را (در تنظیمات) ذخیره کنید تا آن را روی هر گوشی، تبلت یا رایانه‌ای بازیابی کنید — بهترین کارکرد روی یک دستگاه در هر زمان است.',
  upgrade_iap_restore: 'بازیابی خریدها',
  upgrade_iap_manage_subscription: 'مدیریت اشتراک',
  upgrade_iap_privacy: 'سیاست حریم خصوصی',
  upgrade_iap_terms: 'شرایط استفاده',
  upgrade_iap_transfer_copy:
    'حساب فروشگاه شما اشتراک CumulusVPN دارد که به هویت دیگری تعلق دارد — همین دستگاه پیش از نصب دوباره، یا گوشی دیگری. آن را به این دستگاه منتقل کنیم؟',
  upgrade_iap_transfer_note:
    'در این صورت پریمیوم برای باقی‌ماندهٔ دورهٔ فعلی و همهٔ تمدیدها روی این دستگاه فعال می‌شود. هویت دیگر تا پایان دورهٔ فعلی‌اش پریمیوم را نگه می‌دارد. هر اشتراک را می‌توان هر 30 روز یک‌بار منتقل کرد.',
  upgrade_iap_transfer_btn: 'انتقال به اینجا',
  upgrade_iap_transfer_dismiss: 'الان نه',
  upgrade_iap_offer_ios: 'کد پیشنهاد App Store دارید؟',
  upgrade_iap_offer_android: 'کد تبلیغاتی Google Play دارید؟',
  upgrade_iap_offer_redeem: 'استفاده از آن',
  upgrade_voucher_title: 'استفاده از کد',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'استفاده از کد',
  upgrade_voucher_btn_checking: 'در حال بررسی…',
  upgrade_voucher_activating: {
    one: '{n} روز پریمیوم در حال فعال‌سازی روی شبکهٔ غیرمتمرکز است — ظرف یک دقیقه روی همهٔ دروازه‌ها فعال می‌شود.',
    other:
      '{n} روز پریمیوم در حال فعال‌سازی روی شبکهٔ غیرمتمرکز است — ظرف یک دقیقه روی همهٔ دروازه‌ها فعال می‌شود.',
  },
  upgrade_voucher_error_discount:
    'این کد تخفیف کارت است — هنگام پرداخت در cumulusvpn.com از آن استفاده کنید.',
  upgrade_voucher_error_expired: 'این کد منقضی شده است.',
  upgrade_voucher_error_exhausted: 'این کد قبلاً به‌طور کامل استفاده شده است.',
  upgrade_voucher_error_already_redeemed: 'این دستگاه قبلاً از این کد استفاده کرده است.',
  upgrade_voucher_error_unavailable:
    'استفاده از کد موقتاً ممکن نیست — چند دقیقهٔ دیگر دوباره امتحان کنید.',
  upgrade_voucher_error_invalid:
    'این کد معتبر نیست. غلط‌های تایپی را بررسی کنید و دوباره تلاش کنید.',
  upgrade_web_title: 'پرداخت در وب‌سایت',
  upgrade_web_copy:
    '\u200FFLUX یا کارت، با اطلاعات این دستگاه از پیش پرشده — پریمیوم اینجا خودکار فعال می‌شود.',
  upgrade_web_btn_checkout: 'باز کردن صفحهٔ پرداخت',
  upgrade_crypto_free_copy:
    'نسخهٔ رایگان به \u2066100 KB/s\u2069 محدود است. پریمیوم سرعت کامل را روی همهٔ دروازه‌ها باز می‌کند — بدون حساب کاربری، با یک‌بار پرداخت FLUX برای 30 روز.',
  upgrade_crypto_price_label: 'پریمیوم',
  upgrade_crypto_price: '\u200F\u2066{price} FLUX\u2069 <unit>/ 30 روز</unit>',
  upgrade_crypto_title_add: 'افزودن زمان بیشتر',
  upgrade_crypto_title_pay: 'پرداخت با FLUX',
  upgrade_crypto_qr_label: 'کد QR پرداخت',
  upgrade_crypto_scan_caption: 'با Zelcore / SSP Wallet اسکن کنید',
  upgrade_crypto_btn_open_wallet: 'باز کردن در کیف پول ←',
  upgrade_crypto_error_no_wallet:
    'کیف پول FLUX پیدا نشد. Zelcore یا SSP Wallet را نصب کنید، یا QR را اسکن کنید / جزئیات زیر را کپی کنید.',
  upgrade_crypto_field_amount: 'مبلغ',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'نشانی دریافت',
  upgrade_crypto_field_memo: 'پیام (الزامی)',
  upgrade_crypto_how_title: 'چطور کار می‌کند',
  upgrade_crypto_step_1:
    'روی «باز کردن در کیف پول» ضربه بزنید (یا QR را اسکن کنید) — کیف پول FLUX شما با مبلغ، نشانی و پیام از پیش پرشده باز می‌شود.',
  upgrade_crypto_step_2:
    'انتقال را بفرستید. همین پیام است که آن را به این دستگاه پیوند می‌دهد — پاکش نکنید.',
  upgrade_crypto_step_3_add:
    '30 روز دیگر ظرف حدود 1 دقیقه به تاریخ انقضای فعلی شما افزوده می‌شود، روی همهٔ دروازه‌ها به‌طور هم‌زمان.',
  upgrade_crypto_step_3_unlock:
    'پریمیوم این دستگاه ظرف حدود 1 دقیقه خودکار فعال می‌شود، روی همهٔ دروازه‌ها به‌طور هم‌زمان.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>پیش‌پرداخت: </lead>در یک انتقال، مضربی از مبلغ را بفرستید تا همان تعداد ماه یک‌جا افزوده شود — مثلاً {total} FLUX = {n} ماه. ماه‌های اضافه روی هم جمع می‌شوند (تا 24)، پس هر زمان خواستید می‌توانید تمدید کنید.',
    other:
      '<lead>پیش‌پرداخت: </lead>در یک انتقال، مضربی از مبلغ را بفرستید تا همان تعداد ماه یک‌جا افزوده شود — مثلاً {total} FLUX = {n} ماه. ماه‌های اضافه روی هم جمع می‌شوند (تا 24)، پس هر زمان خواستید می‌توانید تمدید کنید.',
  },
  upgrade_crypto_note:
    'پرداخت روی بلاک‌چین Flux تأیید و به کلید این دستگاه پیوند داده می‌شود — ما هرگز نمی‌دانیم شما کیستید و حسابی هم برای ساختن نیست. برای کپی، هر فیلد را لمس کنید و نگه دارید.',
  transfer_notice_title: 'کلید بازیابی خود را ذخیره کنید',
  transfer_notice_body:
    'پریمیوم شما به هویت این دستگاه تعلق دارد. با کلید بازیابی آن می‌توانید پس از نصب دوبارهٔ برنامه یا روی گوشی جدید آن را برگردانید. مدیر رمز عبور جای خوبی برای نگه‌داری آن است.',
  transfer_notice_show_key: 'نمایش کلید بازیابی',
  transfer_notice_dismiss: 'الان نه',
  settings_title: 'تنظیمات',
  settings_done: 'انجام شد',
  settings_section_plan: 'طرح',
  settings_plan_manage_label: 'مدیریت طرح پریمیوم شما',
  settings_plan_upgrade_label: 'ارتقا به پریمیوم',
  settings_plan_limited_upgrade: 'محدود به \u2066100 KB/s\u2069 — برای ارتقا ضربه بزنید',
  settings_plan_limited: 'محدود به \u2066100 KB/s\u2069',
  settings_plan_active_until: {
    one: 'فعال تا {date} · {n} روز مانده',
    other: 'فعال تا {date} · {n} روز مانده',
  },
  settings_plan_full_speed: 'سرعت کامل روی همهٔ دروازه‌ها',
  settings_section_connection: 'اتصال',
  settings_autoconnect_title: 'اتصال خودکار هنگام اجرا',
  settings_autoconnect_sub: 'با باز شدن برنامه خودکار وصل شود',
  settings_killswitch_title: 'کلید قطع اضطراری',
  settings_killswitch_sub: 'اگر VPN قطع شود، همهٔ ترافیک مسدود شود',
  settings_stealth_title: 'حالت پنهان',
  settings_stealth_sub: 'ترافیک VPN را پنهان می‌کند تا از سد فیلترینگ بگذرد. کندتر.',
  settings_diversity_title: 'تنوع گره‌ها',
  settings_diversity_sub: 'ورودی و خروجی چندجهشی را روی شبکه‌های مختلف قرار می‌دهد',
  settings_diversity_sub_locked:
    'ورودی و خروجی چندجهشی را روی شبکه‌های مختلف قرار می‌دهد — برای تغییر، اتصال را قطع کنید',
  settings_notif_title: 'جزئیات اعلان',
  settings_notif_sub: 'نمایش مسیر متصل در اعلان دائمی VPN',
  settings_section_dns: '\u200FDNS',
  settings_section_split: 'تقسیم تونل',
  settings_section_identity: 'هویت شما',
  settings_section_language: 'زبان',
  settings_language_phone: 'زبان تلفن',
  settings_language_ios_sub: 'در تنظیمات تغییرش دهید',
  settings_language_restart: 'برای تغییر جهت صفحه، CumulusVPN را دوباره باز کنید.',
  settings_section_privacy: 'حریم خصوصی و پشتیبانی',
  settings_privacy_data_label:
    '\u200FCumulusVPN چه داده‌هایی جمع می‌کند و چگونه از آن‌ها استفاده می‌شود',
  settings_privacy_data: 'چه داده‌هایی جمع می‌کنیم',
  settings_privacy_policy: 'سیاست حریم خصوصی',
  settings_terms: 'شرایط استفاده',
  settings_support: 'پشتیبانی',
  settings_section_about: 'درباره',
  settings_version: 'نسخه',
  settings_device_code: 'کد دستگاه',
  settings_device_code_copy_label: 'کپی کد دستگاه',
  settings_copy: 'کپی',
  settings_copied: 'کپی شد',
  settings_directory_key: 'کلید اعتماد فهرست',
  settings_footer:
    '\u200FVPN غیرمتمرکز WireGuard روی Flux Cloud. بدون ثبت لاگ؛ کلید شما روی همین دستگاه می‌ماند، در نسخهٔ پشتیبان رمزگذاری‌شده‌اش تا وقتی روشن است، و در هر کلید بازیابی‌ای که ذخیره کنید.',
  flux_powered_by_label: '\u200FPowered by Flux — runonflux.com را باز می‌کند',
  dns_default: 'پیش‌فرض',
  dns_blurb_cloudflare: 'سریع، بدون فیلتر',
  dns_blurb_google: 'بدون فیلتر',
  dns_blurb_quad9: 'سایت‌های مخرب شناخته‌شده را مسدود می‌کند',
  dns_blurb_dns4eu: 'مستقر در اتحادیه اروپا، بدافزار و فیشینگ را مسدود می‌کند',
  dns_blurb_adguard: 'تبلیغات و ردیاب‌ها را مسدود می‌کند',
  dns_blurb_family: 'بدافزار و محتوای بزرگسالان را مسدود می‌کند',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}، پیش‌فرض. {blurb}',
  dns_privacy_note:
    'جست‌وجوهای DNS شما از طریق VPN به ارائه‌دهنده‌ای که انتخاب می‌کنید می‌رود. او نشانی سرور VPN را می‌بیند، هرگز نشانی شما را.',
  dns_reconnect_note: 'تغییر آن، VPN را دوباره وصل می‌کند.',
  split_mode_off: 'خاموش',
  split_mode_exclude: 'حذف موارد فهرست',
  split_mode_include: 'فقط این‌ها',
  split_premium_upsell:
    'تقسیم تونل یک قابلیت پریمیوم است — ارتقا دهید تا فقط ترافیکی که انتخاب می‌کنید از VPN عبور کند.',
  split_warn_exclude_device:
    'ترافیک مستثناشده بدون محافظت از این دستگاه خارج می‌شود و نشانی IP واقعی شما را نشان می‌دهد.',
  split_warn_include:
    'فقط مقصدهای فهرست‌شده محافظت می‌شوند — بقیه نشانی IP واقعی شما را نشان می‌دهند.',
  split_ios_kill_switch:
    'کلید قطع اضطراری همهٔ ترافیک را از VPN عبور می‌دهد، پس تا وقتی روشن است این قواعد اعمال نمی‌شوند. برای استفاده از تقسیم تونل، کلید قطع اضطراری را خاموش کنید.',
  split_lan_label: 'اجازهٔ دسترسی به شبکهٔ محلی (چاپگرها، NAS، پخش)',
  split_ios_no_apps:
    'قواعد مخصوص برنامه روی iPhone و iPad در دسترس نیست — Apple مسیریابی VPN برای هر برنامه را به دستگاه‌های تحت مدیریت سازمان محدود کرده است. قواعد IP زیر به‌طور عادی کار می‌کنند.',
  split_app_remove_label: 'حذف قاعدهٔ برنامهٔ {label}',
  split_exclude_app: 'مستثنا کردن یک برنامه…',
  split_add_app: 'افزودن یک برنامه…',
  split_cidr_placeholder: 'مثلاً 192.168.0.0/16 یا 203.0.113.7',
  split_cidr_aria: 'نشانی IP یا بازهٔ CIDR',
  split_add: 'افزودن',
  split_rules_none: 'هنوز قاعدهٔ IP ندارید — از بالا یک محدوده اضافه کنید.',
  split_remove_aria: 'حذف قاعدهٔ {value}',
  split_rules_apply_next: 'قواعد از اتصال بعدی اعمال می‌شوند.',
  split_rules_apply_now: 'قواعد هنگام اتصال اعمال می‌شوند.',
  split_picker_title: 'انتخاب برنامه',
  split_picker_done: 'انجام شد',
  split_picker_search: 'جست‌وجوی برنامه‌ها',
  split_picker_failed: 'فهرست برنامه‌ها بارگذاری نشد.',
  split_picker_loading: 'در حال بارگذاری برنامه‌ها…',
  split_picker_empty: 'هیچ برنامه‌ای با جست‌وجوی شما مطابقت ندارد.',
  identity_welcome_back: 'خوش برگشتید — این هویت از نسخهٔ پشتیبان بازیابی شد.',
  identity_title: 'پشتیبان‌گیری از هویت',
  identity_backup_off:
    'خاموش. با حذف برنامه این هویت هم حذف می‌شود، مگر اینکه کلید بازیابی را ذخیره کرده باشید.',
  identity_backup_cloud:
    'نزد Google پشتیبان‌گیری شده و با قفل صفحه‌تان سرتاسر رمزگذاری شده است. نصب دوباره یا راه‌اندازی گوشی جدید آن را برمی‌گرداند.',
  identity_backup_keychain:
    'در Keychain این iPhone نگه داشته می‌شود، پس حذف و نصب دوبارهٔ برنامه آن را برمی‌گرداند.',
  identity_backup_device_android:
    'تا وقتی پشتیبان‌گیری Google روشن است، پس از نصب دوباره روی این گوشی می‌ماند. یک قفل صفحه تنظیم کنید تا نزد Google هم پشتیبان‌گیری شود، با رمزگذاری سرتاسری.',
  identity_backup_unavailable:
    'روی این گوشی در دسترس نیست (به سرویس‌های Google Play نیاز دارد). به‌جای آن کلید بازیابی را ذخیره کنید.',
  identity_backup_paused: 'موقتاً متوقف: نسخهٔ پشتیبان هویت دیگری را نگه می‌دارد (پایین).',
  identity_backup_unconfirmed:
    'تأیید نسخهٔ پشتیبان الان ممکن نشد. در اجرای بعدی دوباره امتحان می‌شود.',
  identity_other_warn:
    'نسخهٔ پشتیبان هویت دیگری ({other}) را نگه می‌دارد. اگر همان است که برایش پرداخت کرده‌اید، به آن تغییر دهید.',
  identity_other_warn_with_current:
    'نسخهٔ پشتیبان هویتی ({other}) متفاوت با این دستگاه ({current}) را نگه می‌دارد. اگر همان است که برایش پرداخت کرده‌اید، به آن تغییر دهید.',
  identity_switch_to_it: 'رفتن به آن',
  identity_keep_this: 'همین را نگه دار',
  identity_show_key: 'نمایش کلید بازیابی',
  identity_hide_key: 'پنهان کردن کلید بازیابی',
  identity_key_keep_private:
    'هر کس این کلید را داشته باشد، این هویت و پریمیوم آن را به دست می‌آورد. آن را خصوصی نگه دارید — مدیر رمز عبور جای خوبی است. آن را روی هر گوشی، تبلت یا رایانه‌ای بازیابی کنید؛ بهترین کارکرد روی یک دستگاه در هر زمان است، یا روی دستگاه‌هایی که به کشورهای مختلف وصل‌اند.',
  identity_save_share: 'ذخیره یا اشتراک‌گذاری…',
  identity_restore_open: 'بازیابی با کلید بازیابی',
  identity_restore_close: 'لغو بازیابی',
  identity_key_label: 'کلید بازیابی',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'بازیابی',
  identity_restoring: 'در حال بازیابی…',
  identity_cancel: 'لغو',
  identity_off_title: 'پشتیبان‌گیری خاموش شود؟',
  identity_off_body:
    'با این کار نسخهٔ پشتیبان حذف می‌شود. اگر پس از آن برنامه را حذف کنید، این هویت — و هر پریمیومی که دارد — برگرداندنی نیست، مگر اینکه کلید بازیابی را ذخیره کرده باشید.',
  identity_off_action: 'خاموش کردن',
  identity_restore_title: 'این هویت بازیابی شود؟',
  identity_restore_body: 'این دستگاه به هویت {next} می‌رود و اتصال VPN قطع می‌شود.',
  identity_restore_body_with_current:
    'این دستگاه به هویت {next} می‌رود و اتصال VPN قطع می‌شود. پریمیومی که برای هویت فعلی ({current}) پرداخت شده نزد همان می‌ماند — اگر پریمیوم دارد، اول کلید بازیابی‌اش را ذخیره کنید.',
  identity_restored_ok: 'بازیابی شد. پریمیوم این هویت تا یک دقیقهٔ دیگر نمایش داده می‌شود.',
  identity_switch_title: 'هویت عوض شود؟',
  identity_switch_body:
    'این دستگاه به هویت پشتیبان‌گیری‌شدهٔ {other} می‌رود و اتصال VPN قطع می‌شود.',
  identity_switch_body_with_current:
    'این دستگاه به هویت پشتیبان‌گیری‌شدهٔ {other} می‌رود و اتصال VPN قطع می‌شود. اگر هویت فعلی ({current}) پریمیوم دارد، اول کلید بازیابی‌اش را ذخیره کنید.',
  identity_switch_action: 'تعویض',
  identity_switched_ok: 'عوض شد. پریمیوم این هویت تا یک دقیقهٔ دیگر نمایش داده می‌شود.',
  identity_replace_title: 'نسخهٔ پشتیبان جایگزین شود؟',
  identity_replace_body:
    'از هویت {other} دیگر پشتیبان‌گیری نمی‌شود. هر پریمیومی که دارد از دست می‌رود، مگر اینکه کلید بازیابی‌اش را داشته باشید.',
  identity_replace_action: 'جایگزینی',
  identity_replaced_ok: 'این هویت اکنون نسخهٔ پشتیبان است.',
  disclosure_title: 'پیش از اتصال',
  disclosure_done: 'انجام شد',
  disclosure_lede:
    '\u200FCumulusVPN یک VPN غیرمتمرکز است. اینجا دقیقاً می‌گوییم چه چیزی جمع‌آوری می‌شود و چگونه استفاده می‌شود — به‌طور کامل، پیش از آنکه از سرویس استفاده کنید.',
  disclosure_collect_title: 'آنچه جمع‌آوری می‌کنیم',
  disclosure_collect_1: 'هیچ لاگی از فعالیت، ترافیک، DNS یا اتصال. هرگز.',
  disclosure_collect_2:
    'به حساب کاربری، ایمیل یا شمارهٔ تلفن نیازی نیست — هویت شما فقط یک کلید است.',
  disclosure_collect_3:
    'هیچ SDK تحلیل، تبلیغات یا ردیابی شخص ثالثی در این برنامه گنجانده نشده است.',
  disclosure_device_title: 'آنچه روی این دستگاه می‌ماند',
  disclosure_device_1:
    'جفت‌کلید WireGuard شما روی همین دستگاه ساخته می‌شود. کلید خصوصی هرگز برای ما یا هیچ دروازه‌ای فرستاده نمی‌شود.',
  disclosure_device_backup_ios:
    'نسخه‌ای از کلید در Keychain این iPhone نگه داشته می‌شود، پس با حذف و نصب دوبارهٔ برنامه، هویت و طرح شما حفظ می‌شود. می‌توانید این را در تنظیمات خاموش کنید.',
  disclosure_device_backup_android:
    'نسخه‌ای از کلید در Block Store از Google پشتیبان‌گیری می‌شود — با قفل صفحه‌تان سرتاسر رمزگذاری شده، پس نه Google و نه ما نمی‌توانیم آن را بخوانیم — پس با نصب دوباره یا رفتن به گوشی جدید، هویت و طرح شما حفظ می‌شود. می‌توانید این را در تنظیمات خاموش کنید.',
  disclosure_device_3:
    'ترجیحات شما، کشورهای مورد علاقه و فهرست ذخیره‌شدهٔ دروازه‌ها فقط به‌صورت محلی نگه داشته می‌شوند.',
  disclosure_gateway_title: 'آنچه یک دروازه ناگزیر می‌بیند',
  disclosure_gateway_1:
    'نشانی IP شما و بسته‌های رمزگذاری‌شده — این اجتناب‌ناپذیر است؛ ترافیک از همین راه به شما می‌رسد.',
  disclosure_gateway_2:
    'نشانی IP و بسته‌ها فقط برای انتقال نشست شما به کار می‌روند و پس از پایان نشست نگه داشته نمی‌شوند.',
  disclosure_gateway_3: 'دروازه‌ها را گردانندگان مستقل گره‌های Flux اداره می‌کنند، نه ما.',
  disclosure_plan_title: 'طرح شما',
  disclosure_plan_1:
    'پریمیوم اختیاری است. اگر در برنامه مشترک شوید، پرداخت کاملاً با فروشگاه برنامه‌هاست — ما هرگز کارت یا هویت شما را نمی‌بینیم، فقط تأییدیه‌ای که پریمیوم را فعال می‌کند.',
  disclosure_plan_2:
    'طرح شما فقط با کلید عمومی‌تان بررسی می‌شود — بدون حساب کاربری، بدون ایمیل، بدون ذخیرهٔ هیچ اطلاعات شخصی.',
  disclosure_privacy_link: 'خواندن متن کامل سیاست حریم خصوصی',
  disclosure_continue: 'ادامه',
  disclosure_continue_label: 'ادامه به CumulusVPN',
};

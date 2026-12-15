/**
 * Русский (Russian).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const ru: Catalog = {
  common_loading: 'Загрузка…',
  boot_connecting: 'Подключаемся к децентрализованной сети Flux…',
  error_connect_failed: 'Не удалось подключиться.',
  error_boot_failed: 'Не удалось загрузить локации. Проверьте подключение к интернету.',
  error_disconnect_failed: 'Не удалось отключиться.',
  error_purchase_failed: 'Покупка не прошла.',
  error_restore_failed: 'Не удалось восстановить покупку.',
  error_identity_failed: 'Не удалось сменить идентичность.',
  error_identity_replace_failed: 'Не удалось заменить резервную копию.',
  error_split_invalid: 'Недопустимый IP-адрес или диапазон CIDR.',
  error_killswitch_blocked:
    'Kill switch включён: весь интернет-трафик заблокирован, пока VPN не переподключится. Отключись, чтобы снять блокировку.',
  error_connect_timeout: 'Время подключения истекло. Попробуй другую локацию.',
  error_vpn_permission: 'Для подключения нужно разрешение на VPN.',
  error_no_gateways: 'Нет доступных шлюзов',
  error_chain_none_connected:
    'Пробовали {chain} — ни один не подключился. Попробуй другую локацию.',
  error_route_balanced_mismatch:
    'В режиме «Баланс» оба хопа в одной стране, а для входа и выхода выбраны разные страны. Выбери одну и ту же страну или поставь для одной из них «Авто».',
  error_route_cross_same:
    'Для режима с двумя юрисдикциями нужны две разные страны, а для входа и выхода выбрана одна и та же. Измени одну из них или поставь «Авто».',
  error_route_no_city_route_diverse:
    'Между этими городами нет маршрута. Выбери другой город, всю страну целиком или отключи «Разнообразие узлов» в настройках.',
  error_route_no_city_route:
    'Между этими городами нет маршрута — возможно, у них один и тот же единственный доступный узел. Выбери другой город или всю страну целиком.',
  error_route_no_distinct_network:
    'Нет маршрута через разные сети. Отключи «Разнообразие узлов» в настройках или выбери другие страны входа и выхода.',
  error_multihop_no_exit: 'Для multi-hop нужен отдельный шлюз выхода',
  error_identity_unreadable: 'Не удалось прочитать сохранённую идентичность. Попробуй ещё раз.',
  error_key_checksum: 'В этом ключе опечатка. Проверь его символ за символом.',
  error_key_version:
    'Этот ключ из более новой версии CumulusVPN. Обнови приложение и попробуй снова.',
  error_key_invalid: 'Это не похоже на ключ восстановления CumulusVPN.',
  error_identity_same: 'Это уже идентичность этого устройства.',
  error_purchase_unverified: 'Не удалось подтвердить покупку. Мы повторим попытку автоматически.',
  error_activation_unreachable:
    'Сервис активации недоступен. Твоя покупка в сохранности — мы повторим попытку.',
  error_store_unavailable: 'Магазин сейчас недоступен. Попробуй позже.',
  error_activation_snag:
    'Активация застопорилась — мы повторяем попытку автоматически, премиум скоро появится.',
  error_no_subscription: 'В этом аккаунте магазина подписка не найдена.',
  error_transfer_failed: 'Не удалось перенести подписку. Попробуй позже.',
  error_transfer_recent: 'Эту подписку недавно переносили. Снова перенести её можно будет {date}.',
  common_node_count: {
    one: '{n} узел',
    few: '{n} узла',
    many: '{n} узлов',
    other: '{n} узла',
  },
  common_ping_ms: '{n} мс',
  quality_excellent: 'Отлично',
  quality_good: 'Хорошо',
  quality_fair: 'Средне',
  quality_busy: 'Загружен',
  quality_untested: 'Не проверен',
  orb_connected: 'Подключено',
  orb_connecting: 'Подключение…',
  orb_reconnecting: 'Переподключение…',
  orb_disconnecting: 'Отключение…',
  orb_retry: 'Нажми, чтобы повторить',
  orb_tap_to_connect: 'Нажми, чтобы подключиться',
  tier_premium: 'ПРЕМИУМ',
  tier_free: 'БЕСПЛАТНО · 100 KB/s',
  connect_tier_view_plan: 'Посмотреть план',
  connect_tier_upgrade: 'Перейти на Premium',
  connect_route_entry: 'Вход {city} · {ip}',
  connect_route_exit: 'Выход {city} · {ip}',
  connect_protected: 'Защищено',
  connect_protected_for: 'Защищено · {elapsed}',
  connect_split_on: 'Раздельное туннелирование вкл.',
  connect_finding_servers: 'Ищем самые быстрые серверы…',
  connect_not_connected: 'Не подключено',
  connect_stat_download: 'Загрузка',
  connect_stat_upload: 'Отдача',
  connect_stat_ping: 'Пинг',
  connect_data_used: 'Трафик ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Обновляем серверы из сети Flux…',
  connect_location_auto: 'Автоматически',
  connect_location_choose: 'Выбрать локацию',
  connect_location_tap_to_pick: 'Нажми, чтобы выбрать страну',
  connect_location_nearest: 'Ближайшая: {country}',
  connect_location_summary: '{head} · {ping} мс · нагрузка {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Отключение…',
  connect_btn_connecting: 'Подключение…',
  connect_btn_disconnect: 'Отключиться',
  connect_btn_reconnect: 'Переподключиться',
  connect_btn_connect: 'Подключиться',
  connect_mode_fast: 'Быстро',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Баланс — одна страна',
  connect_mh_balanced_sub: 'Вход ≠ выход, одна юрисдикция · пинг ~1,3–1,6×',
  connect_mh_max_title: 'Макс. приватность — две юрисдикции',
  connect_mh_max_sub: 'Две страны, два оператора · самый высокий пинг',
  connect_hop_entry: 'Вход · видит твой IP',
  connect_hop_exit: 'Выход · видит, куда ты идёшь',
  connect_hop_auto: 'Авто',
  connect_mh_tradeoff:
    'Медленнее — пинг примерно вдвое выше, пиковая скорость ниже. Зато ни один сервер не видит одновременно, кто ты и куда ты заходишь.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Блокирует весь трафик, если VPN вдруг отключится',
  connect_ks_sub_on: 'Вкл. — блокирует весь трафик, если VPN отключится',
  connect_ks_sub_on_android:
    'Вкл. — блокирует весь трафик, если VPN отключится. Включи ещё «Блокировать соединения без VPN», чтобы оставаться под защитой, когда приложение закрыто',
  connect_ks_open_settings: 'Открыть настройки VPN ›',
  connect_blocked_title: 'Интернет заблокирован функцией kill switch',
  connect_blocked_sub:
    'Соединение VPN потеряно. Пока CumulusVPN пытается переподключиться, ничего не отправляется в обход VPN.',
  connect_blocked_disconnect: 'Отключиться и выключить VPN ›',
  connect_upsell:
    'Бесплатно · 100 KB/s — <accent>Перейди на Premium ради полной скорости ›</accent>',
  connect_duration_hours: '{h} ч {m} мин',
  connect_duration_minutes: '{m} мин {s} с',
  connect_duration_seconds: '{s} с',
  picker_title: 'Выбор локации',
  picker_done: 'Готово',
  picker_retest: '↻ Перепроверить',
  picker_search_placeholder: 'Поиск по {n} странам…',
  picker_auto_title: 'Автоматически',
  picker_auto_sub: 'Выбрать ближайший и наименее загруженный узел',
  picker_empty: 'Нет доступных шлюзов — потяни вниз, чтобы обновить.',
  picker_pin: 'Закрепить',
  picker_unpin: 'Открепить',
  picker_city_count: {
    one: '{n} город',
    few: '{n} города',
    many: '{n} городов',
    other: '{n} города',
  },
  picker_any_city: 'Любой город',
  picker_any_city_in: 'Любой город: {country}',
  picker_whole_country: 'Вся страна · лучший из {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} мс · нагрузка {load}%',
  upgrade_title_plan: 'Твой план',
  upgrade_title_upgrade: 'Перейти на Premium',
  upgrade_done: 'Готово',
  upgrade_current_tier: 'Текущий план',
  upgrade_free_copy:
    'Бесплатная версия ограничена скоростью 100 KB/s. Premium открывает полную скорость на всех шлюзах — без аккаунта.',
  upgrade_status_active: 'Активен',
  upgrade_days_left: {
    one: 'день остался',
    few: 'дня осталось',
    many: 'дней осталось',
    other: 'дня осталось',
  },
  upgrade_active_until: 'Активен до {date}',
  upgrade_full_speed_everywhere: 'Полная скорость на всех серверах.',
  upgrade_perk_full_speed: '✓ Полная скорость',
  upgrade_perk_every_server: '✓ Все серверы',
  upgrade_perk_split_tunnel: '✓ Раздельное туннелирование',
  upgrade_paid_once_add_time:
    'Оплачено разово — добавить время можно ниже в любой момент; оно прибавится к дате окончания.',
  upgrade_paid_once: 'Оплачено разово — действует до даты выше.',
  upgrade_iap_checking: 'Проверяем подписку…',
  upgrade_iap_renews: 'Продлевается автоматически',
  upgrade_iap_cancelled_until: 'Отменена — премиум действует до {date}',
  upgrade_iap_cancelled_until_period_end:
    'Отменена — премиум действует до конца оплаченного периода',
  upgrade_iap_manage: 'Управлять',
  upgrade_iap_resubscribe: 'Оформить снова',
  upgrade_iap_done:
    'Подписка оформлена — теперь это устройство получает полную скорость на всех серверах. Управлять подпиской или отменить её можно в любой момент в аккаунте магазина.',
  upgrade_iap_section_renew: 'Автопродление',
  upgrade_iap_section_subscribe: 'Подписка',
  upgrade_iap_renew_note:
    'Твой премиум оплачен разово. Оформи подписку, чтобы он продлевался автоматически: каждый платёж прибавляет время к текущей дате окончания, так что уже оплаченное не пропадёт.',
  upgrade_iap_loading: 'Загружаем планы…',
  upgrade_iap_activating:
    'Активируем в децентрализованной сети… в течение минуты это устройство получит полную скорость на всех серверах. Можно уйти с этого экрана.',
  upgrade_iap_pending_store:
    'Ждём, пока магазин подтвердит платёж. Премиум активируется автоматически, как только оплата пройдёт.',
  upgrade_iap_plan_monthly: 'Ежемесячно',
  upgrade_iap_plan_annual: 'Ежегодно',
  upgrade_iap_unit_month: '/ месяц',
  upgrade_iap_unit_year: '/ год',
  upgrade_iap_save_badge: 'Выгода {pct}%',
  upgrade_iap_btn_subscribe: 'Подписаться',
  upgrade_iap_btn_opening: 'Открываем магазин…',
  upgrade_iap_note:
    'Продлевается автоматически до отмены; отменить можно в любой момент в аккаунте магазина. Оплату обрабатывает магазин — мы никогда не видим твою карту. Твой Premium привязан к ключу этого устройства, а не к самому устройству: сохрани ключ восстановления (Настройки), чтобы восстановить его на любом телефоне, планшете или компьютере — лучше всего он работает на одном устройстве за раз.',
  upgrade_iap_restore: 'Восстановить покупки',
  upgrade_iap_manage_subscription: 'Управлять подпиской',
  upgrade_iap_privacy: 'Политика конфиденциальности',
  upgrade_iap_terms: 'Условия использования',
  upgrade_iap_transfer_copy:
    'В твоём аккаунте магазина есть подписка CumulusVPN, привязанная к другой идентичности — к этому устройству до переустановки или к другому телефону. Перенести её на это устройство?',
  upgrade_iap_transfer_note:
    'Остаток текущего периода и все продления перейдут на это устройство. Другая идентичность сохранит премиум до конца текущего периода. Переносить подписку можно раз в 30 дней.',
  upgrade_iap_transfer_btn: 'Перенести сюда',
  upgrade_iap_transfer_dismiss: 'Не сейчас',
  upgrade_iap_offer_ios: 'Есть код предложения App Store?',
  upgrade_iap_offer_android: 'Есть промокод Google Play?',
  upgrade_iap_offer_redeem: 'Активировать',
  upgrade_voucher_title: 'Активировать код',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Активировать',
  upgrade_voucher_btn_checking: 'Проверяем…',
  upgrade_voucher_activating: {
    one: 'Активируем {n} день Premium в децентрализованной сети — он заработает на всех шлюзах в течение минуты.',
    few: 'Активируем {n} дня Premium в децентрализованной сети — он заработает на всех шлюзах в течение минуты.',
    many: 'Активируем {n} дней Premium в децентрализованной сети — он заработает на всех шлюзах в течение минуты.',
    other:
      'Активируем {n} дня Premium в децентрализованной сети — он заработает на всех шлюзах в течение минуты.',
  },
  upgrade_voucher_error_discount:
    'Это код скидки на оплату картой — примени его при оформлении заказа на cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Срок действия этого кода истёк.',
  upgrade_voucher_error_exhausted: 'Этот код уже полностью использован.',
  upgrade_voucher_error_already_redeemed: 'Это устройство уже активировало этот код.',
  upgrade_voucher_error_unavailable:
    'Активация кодов временно недоступна — попробуй через несколько минут.',
  upgrade_voucher_error_invalid:
    'Этот код недействителен. Проверь, нет ли опечаток, и попробуй снова.',
  upgrade_web_title: 'Оплатить на сайте',
  upgrade_web_copy:
    'FLUX или карта, данные этого устройства уже подставлены — премиум откроется здесь автоматически.',
  upgrade_web_btn_checkout: 'Перейти к оплате',
  upgrade_crypto_free_copy:
    'Бесплатная версия ограничена скоростью 100 KB/s. Premium открывает полную скорость на всех шлюзах — без аккаунта, разовая оплата в FLUX на 30 дней.',
  upgrade_crypto_price_label: 'Премиум',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 дней</unit>',
  upgrade_crypto_title_add: 'Добавить время',
  upgrade_crypto_title_pay: 'Оплатить в FLUX',
  upgrade_crypto_qr_label: 'QR-код для оплаты',
  upgrade_crypto_scan_caption: 'Отсканируй через Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Открыть в кошельке →',
  upgrade_crypto_error_no_wallet:
    'Кошелёк FLUX не найден. Установи Zelcore или SSP Wallet либо отсканируй QR-код / скопируй данные ниже.',
  upgrade_crypto_field_amount: 'Сумма',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Адрес получателя',
  upgrade_crypto_field_memo: 'Сообщение (обязательно)',
  upgrade_crypto_how_title: 'Как это работает',
  upgrade_crypto_step_1:
    'Нажми «Открыть в кошельке» (или отсканируй QR-код) — откроется твой кошелёк FLUX с уже заполненными суммой, адресом и сообщением.',
  upgrade_crypto_step_2:
    'Отправь перевод. Именно сообщение связывает его с этим устройством — не удаляй его.',
  upgrade_crypto_step_3_add:
    'Ещё 30 дней прибавятся к текущей дате окончания примерно за минуту — сразу на всех шлюзах.',
  upgrade_crypto_step_3_unlock:
    'Это устройство разблокируется автоматически примерно за минуту — сразу на всех шлюзах.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Оплати заранее: </lead>отправь сумму, кратную цене, чтобы добавить сразу несколько месяцев — например, {total} FLUX = {n} месяц. Дополнительные месяцы суммируются (до 24), так что пополнять можно в любой момент.',
    few: '<lead>Оплати заранее: </lead>отправь сумму, кратную цене, чтобы добавить сразу несколько месяцев — например, {total} FLUX = {n} месяца. Дополнительные месяцы суммируются (до 24), так что пополнять можно в любой момент.',
    many: '<lead>Оплати заранее: </lead>отправь сумму, кратную цене, чтобы добавить сразу несколько месяцев — например, {total} FLUX = {n} месяцев. Дополнительные месяцы суммируются (до 24), так что пополнять можно в любой момент.',
    other:
      '<lead>Оплати заранее: </lead>отправь сумму, кратную цене, чтобы добавить сразу несколько месяцев — например, {total} FLUX = {n} месяца. Дополнительные месяцы суммируются (до 24), так что пополнять можно в любой момент.',
  },
  upgrade_crypto_note:
    'Платёж проверяется в блокчейне Flux и привязывается к ключу этого устройства — мы никогда не узнаём, кто ты, и аккаунт создавать не нужно. Нажми и удерживай любое поле, чтобы скопировать его.',
  transfer_notice_title: 'Сохрани ключ восстановления',
  transfer_notice_body:
    'Твой Premium привязан к идентичности этого устройства. С ключом восстановления ты вернёшь его после переустановки приложения или на новом телефоне. Ключ удобно хранить в менеджере паролей.',
  transfer_notice_show_key: 'Показать ключ восстановления',
  transfer_notice_dismiss: 'Не сейчас',
  settings_title: 'Настройки',
  settings_done: 'Готово',
  settings_section_plan: 'План',
  settings_plan_manage_label: 'Управлять планом Premium',
  settings_plan_upgrade_label: 'Перейти на Premium',
  settings_plan_limited_upgrade: 'Ограничено 100 KB/s — нажми, чтобы улучшить',
  settings_plan_limited: 'Ограничено 100 KB/s',
  settings_plan_active_until: {
    one: 'Активен до {date} · остался {n} день',
    few: 'Активен до {date} · осталось {n} дня',
    many: 'Активен до {date} · осталось {n} дней',
    other: 'Активен до {date} · осталось {n} дня',
  },
  settings_plan_full_speed: 'Полная скорость на всех шлюзах',
  settings_section_connection: 'Подключение',
  settings_autoconnect_title: 'Автоподключение при запуске',
  settings_autoconnect_sub: 'Подключаться автоматически при открытии приложения',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Блокировать весь трафик, если VPN отключится',
  settings_stealth_title: 'Режим маскировки',
  settings_stealth_sub: 'Маскирует VPN-трафик, чтобы обходить блокировки. Медленнее.',
  settings_diversity_title: 'Разнообразие узлов',
  settings_diversity_sub: 'Размещать вход и выход multi-hop в разных сетях',
  settings_diversity_sub_locked:
    'Размещать вход и выход multi-hop в разных сетях — отключись, чтобы изменить',
  settings_notif_title: 'Подробности в уведомлении',
  settings_notif_sub: 'Показывать текущий маршрут в постоянном уведомлении VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Раздельное туннелирование',
  settings_section_identity: 'Твоя идентичность',
  settings_section_language: 'Язык',
  settings_language_phone: 'Язык телефона',
  settings_language_ios_sub: 'Изменить в Настройках',
  settings_language_restart: 'Перезапустите CumulusVPN, чтобы сменить направление интерфейса.',
  settings_section_privacy: 'Приватность и поддержка',
  settings_privacy_data_label: 'Какие данные собирает CumulusVPN и как они используются',
  settings_privacy_data: 'Какие данные мы собираем',
  settings_privacy_policy: 'Политика конфиденциальности',
  settings_terms: 'Условия использования',
  settings_support: 'Поддержка',
  settings_section_about: 'О приложении',
  settings_version: 'Версия',
  settings_device_code: 'Код устройства',
  settings_device_code_copy_label: 'Скопировать код устройства',
  settings_copy: 'Копировать',
  settings_copied: 'Скопировано',
  settings_directory_key: 'Ключ доверия каталога',
  settings_footer:
    'Децентрализованный VPN на WireGuard в Flux Cloud. Без логов; твой ключ хранится только на этом устройстве, в его зашифрованной резервной копии, пока она включена, и в любом ключе восстановления, который ты сохранишь.',
  flux_powered_by_label: 'Powered by Flux — открывает runonflux.com',
  dns_default: 'По умолчанию',
  dns_blurb_cloudflare: 'Быстрый, без фильтрации',
  dns_blurb_google: 'Без фильтрации',
  dns_blurb_quad9: 'Блокирует известные вредоносные сайты',
  dns_blurb_dns4eu: 'Работает в ЕС, блокирует вредоносное ПО и фишинг',
  dns_blurb_adguard: 'Блокирует рекламу и трекеры',
  dns_blurb_family: 'Блокирует вредоносное ПО и контент для взрослых',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, по умолчанию. {blurb}',
  dns_privacy_note:
    'DNS-запросы идут через VPN к выбранному тобой провайдеру. Он видит адрес VPN-сервера, но никогда — твой.',
  dns_reconnect_note: 'При изменении VPN переподключится.',
  split_mode_off: 'Выкл',
  split_mode_exclude: 'Исключить список',
  split_mode_include: 'Только эти',
  split_premium_upsell:
    'Раздельное туннелирование доступно в Premium — перейди на него, чтобы пускать через VPN только выбранный трафик.',
  split_warn_exclude_device:
    'Исключённый трафик покидает устройство без защиты и показывает твой настоящий IP-адрес.',
  split_warn_include:
    'Защищены только перечисленные адреса — всё остальное показывает твой настоящий IP-адрес.',
  split_ios_kill_switch:
    'Kill switch направляет весь трафик через VPN, поэтому, пока он включён, эти правила не применяются. Выключи kill switch, чтобы пользоваться раздельным туннелированием.',
  split_lan_label: 'Разрешить доступ к локальной сети (принтеры, NAS, трансляция)',
  split_ios_no_apps:
    'Правила для приложений недоступны на iPhone и iPad — Apple разрешает маршрутизацию VPN по приложениям только на устройствах, которыми управляет организация. Правила для IP ниже работают как обычно.',
  split_app_remove_label: 'Удалить правило для приложения {label}',
  split_exclude_app: 'Исключить приложение…',
  split_add_app: 'Добавить приложение…',
  split_cidr_placeholder: 'напр. 192.168.0.0/16 или 203.0.113.7',
  split_cidr_aria: 'IP-адрес или диапазон CIDR',
  split_add: 'Добавить',
  split_rules_none: 'Правил для IP пока нет — добавь диапазон выше.',
  split_remove_aria: 'Удалить правило {value}',
  split_rules_apply_next: 'Правила применятся при следующем подключении.',
  split_rules_apply_now: 'Правила применятся при подключении.',
  split_picker_title: 'Выбор приложения',
  split_picker_done: 'Готово',
  split_picker_search: 'Поиск приложений',
  split_picker_failed: 'Не удалось загрузить список приложений.',
  split_picker_loading: 'Загружаем приложения…',
  split_picker_empty: 'Ничего не найдено.',
  identity_welcome_back: 'С возвращением! Эта идентичность восстановлена из резервной копии.',
  identity_title: 'Резервная копия идентичности',
  identity_backup_off:
    'Выключено. Если удалить приложение, удалится и эта идентичность — если ключ восстановления не сохранён.',
  identity_backup_cloud:
    'Сохранено в Google со сквозным шифрованием через блокировку экрана. После переустановки или на новом телефоне идентичность вернётся.',
  identity_backup_keychain:
    'Хранится в Связке ключей этого iPhone, поэтому вернётся, если удалить и снова установить приложение.',
  identity_backup_device_android:
    'Сохраняется на этом телефоне при переустановке, пока включено резервное копирование Google. Установи блокировку экрана, чтобы копия хранилась и в Google со сквозным шифрованием.',
  identity_backup_unavailable:
    'Недоступно на этом телефоне (нужны сервисы Google Play). Сохрани ключ восстановления.',
  identity_backup_paused: 'Приостановлено: в резервной копии другая идентичность (ниже).',
  identity_backup_unconfirmed:
    'Не удалось проверить резервную копию. Повторим при следующем запуске.',
  identity_other_warn:
    'В резервной копии другая идентичность ({other}). Если оплата была за неё, переключись на неё.',
  identity_other_warn_with_current:
    'В резервной копии идентичность ({other}) отличается от идентичности этого устройства ({current}). Если оплата была за неё, переключись на неё.',
  identity_switch_to_it: 'Переключиться',
  identity_keep_this: 'Оставить эту',
  identity_show_key: 'Показать ключ восстановления',
  identity_hide_key: 'Скрыть ключ восстановления',
  identity_key_keep_private:
    'Любой, у кого есть этот ключ, получает эту идентичность и её Premium. Храни его в секрете — например, в менеджере паролей. Восстановить его можно на любом телефоне, планшете или компьютере; лучше всего он работает на одном устройстве за раз или на устройствах, подключённых к разным странам.',
  identity_save_share: 'Сохранить или поделиться…',
  identity_restore_open: 'Восстановить из ключа восстановления',
  identity_restore_close: 'Отменить восстановление',
  identity_key_label: 'Ключ восстановления',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Восстановить',
  identity_restoring: 'Восстанавливаем…',
  identity_cancel: 'Отмена',
  identity_off_title: 'Выключить резервную копию?',
  identity_off_body:
    'Резервная копия будет удалена. Если потом удалить приложение, эту идентичность — и премиум на ней — не вернуть без сохранённого ключа восстановления.',
  identity_off_action: 'Выключить',
  identity_restore_title: 'Восстановить эту идентичность?',
  identity_restore_body: 'Устройство переключится на идентичность {next}, а VPN отключится.',
  identity_restore_body_with_current:
    'Устройство переключится на идентичность {next}, а VPN отключится. Премиум, оплаченный для текущей идентичности ({current}), останется за ней — если он есть, сначала сохрани её ключ восстановления.',
  identity_restored_ok: 'Восстановлено. Премиум этой идентичности появится в течение минуты.',
  identity_switch_title: 'Сменить идентичность?',
  identity_switch_body:
    'Устройство переключится на идентичность из резервной копии {other}, а VPN отключится.',
  identity_switch_body_with_current:
    'Устройство переключится на идентичность из резервной копии {other}, а VPN отключится. Если у текущей ({current}) есть премиум, сначала сохрани её ключ восстановления.',
  identity_switch_action: 'Сменить',
  identity_switched_ok: 'Переключено. Премиум этой идентичности появится в течение минуты.',
  identity_replace_title: 'Заменить резервную копию?',
  identity_replace_body:
    'Идентичность {other} больше не будет сохраняться в резервной копии. Премиум на ней пропадёт, если у тебя нет её ключа восстановления.',
  identity_replace_action: 'Заменить',
  identity_replaced_ok: 'Теперь в резервной копии эта идентичность.',
  disclosure_title: 'Перед подключением',
  disclosure_done: 'Готово',
  disclosure_lede:
    'CumulusVPN — децентрализованный VPN. Здесь точно и полностью описано, что собирается и как используется, — ещё до того, как ты начнёшь пользоваться сервисом.',
  disclosure_collect_title: 'Что мы собираем',
  disclosure_collect_1: 'Никаких логов активности, трафика, DNS или подключений. Никогда.',
  disclosure_collect_2:
    'Не нужны ни аккаунт, ни email, ни номер телефона — твоя идентичность — это просто ключ.',
  disclosure_collect_3: 'В приложении нет сторонних SDK для аналитики, рекламы или отслеживания.',
  disclosure_device_title: 'Что остаётся на этом устройстве',
  disclosure_device_1:
    'Пара ключей WireGuard создаётся на этом устройстве. Закрытый ключ никогда не отправляется ни нам, ни какому-либо шлюзу.',
  disclosure_device_backup_ios:
    'Копия ключа хранится в Связке ключей этого iPhone, поэтому после удаления и переустановки приложения твоя идентичность и план сохраняются. Это можно выключить в настройках.',
  disclosure_device_backup_android:
    'Копия ключа сохраняется в Google Block Store со сквозным шифрованием через блокировку экрана, поэтому её не может прочитать ни Google, ни мы — и при переустановке или переходе на новый телефон твоя идентичность и план сохраняются. Это можно выключить в настройках.',
  disclosure_device_3:
    'Настройки, избранные страны и кэшированный список шлюзов хранятся только локально.',
  disclosure_gateway_title: 'Что неизбежно видит шлюз',
  disclosure_gateway_1:
    'Твой IP-адрес и зашифрованные пакеты — этого не избежать, так трафик доставляется к тебе.',
  disclosure_gateway_2:
    'IP-адрес и пакеты используются только для передачи данных твоего сеанса и не хранятся после его окончания.',
  disclosure_gateway_3: 'Шлюзы работают у независимых операторов узлов Flux, а не у нас.',
  disclosure_plan_title: 'Твой план',
  disclosure_plan_1:
    'Premium необязателен. Если ты оформишь подписку в приложении, оплату полностью обрабатывает магазин приложений — мы никогда не видим ни твою карту, ни твою личность, только подтверждение, которое открывает премиум.',
  disclosure_plan_2:
    'План проверяется только по твоему открытому ключу — без аккаунта, без email, без хранения личных данных.',
  disclosure_privacy_link: 'Читать полную политику конфиденциальности',
  disclosure_continue: 'Далее',
  disclosure_continue_label: 'Продолжить в CumulusVPN',
};

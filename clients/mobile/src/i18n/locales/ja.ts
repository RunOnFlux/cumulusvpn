/**
 * 日本語 (Japanese).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const ja: Catalog = {
  common_loading: '読み込み中…',
  boot_connecting: '分散型 Flux ネットワークに接続しています…',
  error_connect_failed: '接続できませんでした。',
  error_boot_failed: 'ロケーションを読み込めませんでした。インターネット接続を確認してください。',
  error_disconnect_failed: '切断できませんでした。',
  error_purchase_failed: '購入を完了できませんでした。',
  error_restore_failed: '購入を復元できませんでした。',
  error_identity_failed: '識別情報を変更できませんでした。',
  error_identity_replace_failed: 'バックアップを置き換えられませんでした。',
  error_split_invalid: '有効な IP アドレスまたは CIDR 範囲ではありません。',
  error_killswitch_blocked:
    'キルスイッチがオンです。VPN が再接続するまで、すべてのインターネット通信をブロックしています。オフにするには切断してください。',
  error_connect_timeout: '接続がタイムアウトしました。別の場所をお試しください。',
  error_vpn_permission: '接続するには VPN の許可が必要です。',
  error_no_gateways: '到達できるゲートウェイがありません',
  error_chain_none_connected:
    '{chain} を試しましたが、どれにも接続できませんでした。別の場所をお試しください。',
  error_route_balanced_mismatch:
    'バランスでは 2 つのホップを同じ国に置きますが、入口と出口が別々の国に設定されています。国を揃えるか、どちらかを自動にしてください。',
  error_route_cross_same:
    '国をまたぐ経路には 2 つの異なる国が必要ですが、入口と出口が同じ国です。どちらかを変更するか、自動にしてください。',
  error_route_no_city_route_diverse:
    'これらの都市を結ぶ経路がありません。別の都市を選ぶか、国全体を選ぶか、設定でノードの分散をオフにしてください。',
  error_route_no_city_route:
    'これらの都市を結ぶ経路がありません。利用できるノードが同じ 1 台しかない可能性があります。別の都市か、国全体を選んでください。',
  error_route_no_distinct_network:
    '別々のネットワークを通る経路がありません。設定でノードの分散をオフにするか、入口と出口に別の国を選んでください。',
  error_multihop_no_exit: 'マルチホップには入口とは別の出口ゲートウェイが必要です',
  error_identity_unreadable:
    'バックアップされた識別情報を読み取れませんでした。もう一度お試しください。',
  error_key_checksum: 'この鍵には入力ミスがあります。1 文字ずつ確認してください。',
  error_key_version:
    'この鍵は新しいバージョンの CumulusVPN のものです。アプリを更新してから、もう一度お試しください。',
  error_key_invalid: 'CumulusVPN のリカバリーキーではないようです。',
  error_identity_same: 'これはすでにこの端末の識別情報です。',
  error_purchase_unverified: '購入を確認できませんでした。自動的に再試行します。',
  error_activation_unreachable:
    '有効化サービスに接続できませんでした。購入は失われていません。再試行します。',
  error_store_unavailable: '現在ストアを利用できません。しばらくしてからもう一度お試しください。',
  error_activation_snag:
    '有効化で問題が発生しました。自動的に再試行するので、まもなくプレミアムが反映されます。',
  error_no_subscription: 'このストアアカウントにサブスクリプションが見つかりません。',
  error_transfer_failed:
    'サブスクリプションを移行できませんでした。しばらくしてからもう一度お試しください。',
  error_transfer_recent:
    'このサブスクリプションは最近移行されました。{date} 以降に再度移行できます。',
  common_node_count: {
    other: '{n} 件のノード',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: '非常に良好',
  quality_good: '良好',
  quality_fair: '普通',
  quality_busy: '混雑',
  quality_untested: '未測定',
  orb_connected: '接続済み',
  orb_connecting: '接続中…',
  orb_reconnecting: '再接続中…',
  orb_disconnecting: '切断中…',
  orb_retry: 'タップして再試行',
  orb_tap_to_connect: 'タップして接続',
  tier_premium: 'プレミアム',
  tier_free: '無料 · 100 KB/s',
  connect_tier_view_plan: 'プランを見る',
  connect_tier_upgrade: 'プレミアムにアップグレード',
  connect_route_entry: '入口 {city} · {ip}',
  connect_route_exit: '出口 {city} · {ip}',
  connect_protected: '保護中',
  connect_protected_for: '保護中 · {elapsed}',
  connect_split_on: 'スプリットトンネリング オン',
  connect_finding_servers: '最速のサーバーを探しています…',
  connect_not_connected: '未接続',
  connect_stat_download: 'ダウンロード',
  connect_stat_upload: 'アップロード',
  connect_stat_ping: 'Ping',
  connect_data_used: '通信量 ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Flux ネットワークからサーバー情報を更新しています…',
  connect_location_auto: '自動',
  connect_location_choose: '場所を選択',
  connect_location_tap_to_pick: 'タップして国を選択',
  connect_location_nearest: '最寄り: {country}',
  connect_location_summary: '{head} · {ping} ms · 負荷 {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: '切断中…',
  connect_btn_connecting: '接続中…',
  connect_btn_disconnect: '切断する',
  connect_btn_reconnect: '再接続する',
  connect_btn_connect: '接続する',
  connect_mode_fast: '高速',
  connect_mode_multihop: 'マルチホップ',
  connect_mh_balanced_title: 'バランス — 同じ国',
  connect_mh_balanced_sub: '入口 ≠ 出口、同じ法域 · Ping 約 1.3〜1.6 倍',
  connect_mh_max_title: '最大限のプライバシー — 国をまたぐ',
  connect_mh_max_sub: '2 つの国、2 つの運営者 · Ping は最も高い',
  connect_hop_entry: '入口 · あなたの IP が見える',
  connect_hop_exit: '出口 · 接続先が見える',
  connect_hop_auto: '自動',
  connect_mh_tradeoff:
    '速度は落ちます。Ping はおよそ 2 倍になり、最高速度も下がります。その代わり、あなたが誰で、どこにアクセスしているかの両方を知るサーバーはなくなります。',
  connect_ks_title: 'キルスイッチ',
  connect_ks_sub_off: 'VPN が切れたときにすべての通信をブロック',
  connect_ks_sub_on: 'オン — VPN が切れたらすべての通信をブロック',
  connect_ks_sub_on_android:
    'オン — VPN が切れたらすべての通信をブロックします。アプリを閉じているときも保護するには、「VPN なしの接続をブロック」もオンにしてください',
  connect_ks_open_settings: 'VPN 設定を開く ›',
  connect_blocked_title: 'キルスイッチがインターネットをブロック中',
  connect_blocked_sub:
    'VPN 接続が切れました。CumulusVPN が再接続を試みている間、VPN の外には何も送信されません。',
  connect_blocked_disconnect: '切断して VPN をオフにする ›',
  connect_upsell: '無料 · 100 KB/s — <accent>プレミアムでフルスピードに ›</accent>',
  connect_duration_hours: '{h}時間{m}分',
  connect_duration_minutes: '{m}分{s}秒',
  connect_duration_seconds: '{s}秒',
  picker_title: '場所を選択',
  picker_done: '完了',
  picker_retest: '↻ 再測定',
  picker_search_placeholder: '{n} か国を検索…',
  picker_auto_title: '自動',
  picker_auto_sub: '最寄りで最も空いているノードを自動で選びます',
  picker_empty: '到達できるゲートウェイがありません。引っ張って更新してください。',
  picker_pin: 'ピン留め',
  picker_unpin: 'ピン留めを解除',
  picker_city_count: {
    other: '{n} 都市',
  },
  picker_any_city: 'どの都市でも',
  picker_any_city_in: '{country} のどの都市でも',
  picker_whole_country: '国全体 · {nodes} から最適',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · 負荷 {load}%',
  upgrade_title_plan: 'あなたのプラン',
  upgrade_title_upgrade: 'プレミアムにアップグレード',
  upgrade_done: '完了',
  upgrade_current_tier: '現在のプラン',
  upgrade_free_copy:
    '無料版は 100 KB/s に制限されます。プレミアムなら、すべてのゲートウェイでフルスピード。アカウントは不要です。',
  upgrade_status_active: '有効',
  upgrade_days_left: {
    other: '日残り',
  },
  upgrade_active_until: '{date} まで有効',
  upgrade_full_speed_everywhere: 'すべてのサーバーでフルスピード。',
  upgrade_perk_full_speed: '✓ フルスピード',
  upgrade_perk_every_server: '✓ すべてのサーバー',
  upgrade_perk_split_tunnel: '✓ スプリットトンネリング',
  upgrade_paid_once_add_time:
    '支払いは 1 回のみ。下からいつでも期間を追加でき、現在の終了日に上乗せされます。',
  upgrade_paid_once: '支払いは 1 回のみ。上記の日付まで有効です。',
  upgrade_iap_checking: 'サブスクリプションを確認しています…',
  upgrade_iap_renews: '自動更新',
  upgrade_iap_cancelled_until: '解約済み — {date} までプレミアムを利用できます',
  upgrade_iap_cancelled_until_period_end:
    '解約済み — 支払い済みの期間が終わるまでプレミアムを利用できます',
  upgrade_iap_manage: '管理',
  upgrade_iap_resubscribe: '再購読',
  upgrade_iap_done:
    '登録が完了しました。この端末はすべてのサーバーでフルスピードになります。管理や解約は、ストアのアカウントからいつでもできます。',
  upgrade_iap_section_renew: '自動更新にする',
  upgrade_iap_section_subscribe: '購読する',
  upgrade_iap_renew_note:
    'あなたのプレミアムは 1 回払いです。購読すると自動で継続されます。各支払いの期間は現在の終了日に上乗せされるため、支払い済みの分が無駄になることはありません。',
  upgrade_iap_loading: 'プランを読み込んでいます…',
  upgrade_iap_activating:
    '分散型ネットワークで有効化しています… 1 分以内に、この端末はすべてのサーバーでフルスピードになります。この画面を閉じてもかまいません。',
  upgrade_iap_pending_store:
    'ストアによる支払いの承認を待っています。承認されるとプレミアムが自動的に有効になります。',
  upgrade_iap_plan_monthly: '月額',
  upgrade_iap_plan_annual: '年額',
  upgrade_iap_unit_month: '/ 月',
  upgrade_iap_unit_year: '/ 年',
  upgrade_iap_save_badge: '{pct}% お得',
  upgrade_iap_btn_subscribe: '購読する',
  upgrade_iap_btn_opening: 'ストアを開いています…',
  upgrade_iap_note:
    '解約するまで自動更新されます。解約はストアのアカウントからいつでもできます。支払いはストアが処理するため、私たちがカード情報を見ることはありません。プレミアムは端末そのものではなく、この端末の鍵に属します。リカバリーキー（設定）を保存しておけば、どのスマートフォン、タブレット、パソコンでも復元できます。同時に使うのは 1 台だけにするのがおすすめです。',
  upgrade_iap_restore: '購入を復元',
  upgrade_iap_manage_subscription: 'サブスクリプションを管理',
  upgrade_iap_privacy: 'プライバシーポリシー',
  upgrade_iap_terms: '利用規約',
  upgrade_iap_transfer_copy:
    'このストアアカウントには、別の識別情報に属する CumulusVPN のサブスクリプションがあります（再インストール前のこの端末、または別のスマートフォン）。この端末に移行しますか？',
  upgrade_iap_transfer_note:
    '移行すると、現在の期間の残りとこれ以降のすべての更新がこの端末で有効になります。もう一方の識別情報は、現在の期間が終わるまでプレミアムを利用できます。サブスクリプションの移行は 30 日に 1 回までです。',
  upgrade_iap_transfer_btn: 'ここに移行する',
  upgrade_iap_transfer_dismiss: '後で',
  upgrade_iap_offer_ios: 'App Store のオファーコードをお持ちですか？',
  upgrade_iap_offer_android: 'Google Play のプロモーションコードをお持ちですか？',
  upgrade_iap_offer_redeem: '使用する',
  upgrade_voucher_title: 'コードを使用',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: '引き換える',
  upgrade_voucher_btn_checking: '確認中…',
  upgrade_voucher_activating: {
    other:
      '{n} 日分のプレミアムを分散型ネットワークで有効化しています。1 分以内にすべてのゲートウェイで利用できるようになります。',
  },
  upgrade_voucher_error_discount:
    'これはカード払いの割引コードです。cumulusvpn.com のお支払い画面で入力してください。',
  upgrade_voucher_error_expired: 'このコードは有効期限が切れています。',
  upgrade_voucher_error_exhausted: 'このコードはすでに使い切られています。',
  upgrade_voucher_error_already_redeemed: 'この端末ではすでにこのコードを使用しています。',
  upgrade_voucher_error_unavailable:
    '一時的にコードを使用できません。数分後にもう一度お試しください。',
  upgrade_voucher_error_invalid:
    'このコードは有効ではありません。入力ミスがないか確認して、もう一度お試しください。',
  upgrade_web_title: 'ウェブサイトで支払う',
  upgrade_web_copy:
    'FLUX またはカードで支払えます。この端末の情報は入力済みで、支払い後はここでプレミアムが自動的に有効になります。',
  upgrade_web_btn_checkout: '支払い画面を開く',
  upgrade_crypto_free_copy:
    '無料版は 100 KB/s に制限されます。プレミアムなら、すべてのゲートウェイでフルスピード。アカウント不要、FLUX で 30 日分を 1 回払い。',
  upgrade_crypto_price_label: 'プレミアム',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 日</unit>',
  upgrade_crypto_title_add: '期間を追加',
  upgrade_crypto_title_pay: 'FLUX で支払う',
  upgrade_crypto_qr_label: '支払い用 QR コード',
  upgrade_crypto_scan_caption: 'Zelcore / SSP Wallet で読み取り',
  upgrade_crypto_btn_open_wallet: 'ウォレットで開く →',
  upgrade_crypto_error_no_wallet:
    'FLUX ウォレットが見つかりません。Zelcore か SSP Wallet をインストールするか、QR コードを読み取るか、下の詳細をコピーしてください。',
  upgrade_crypto_field_amount: '金額',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: '送金先アドレス',
  upgrade_crypto_field_memo: 'メッセージ（必須）',
  upgrade_crypto_how_title: '仕組み',
  upgrade_crypto_step_1:
    '「ウォレットで開く」をタップ（または QR コードを読み取り）すると、金額・アドレス・メッセージが入力された状態で FLUX ウォレットが開きます。',
  upgrade_crypto_step_2:
    '送金します。メッセージがこの端末と支払いを結びつけるので、削除しないでください。',
  upgrade_crypto_step_3_add:
    '約 1 分以内に、現在の有効期限に 30 日が追加されます。すべてのゲートウェイで同時に反映されます。',
  upgrade_crypto_step_3_unlock:
    '約 1 分以内に、この端末のロックが自動で解除されます。すべてのゲートウェイで同時に反映されます。',
  upgrade_crypto_prepay_tip: {
    other:
      '<lead>まとめて前払い: </lead>金額の倍数を 1 回で送金すると、その月数分をまとめて追加できます。例: {total} FLUX = {n} か月。追加した月は上乗せされる（最大 24 か月）ので、いつでも追加できます。',
  },
  upgrade_crypto_note:
    '支払いは Flux ブロックチェーン上で確認され、この端末の鍵に結びつけられます。私たちがあなたの身元を知ることはなく、アカウントの作成も不要です。各項目は長押しでコピーできます。',
  transfer_notice_title: 'リカバリーキーを保存してください',
  transfer_notice_body:
    'プレミアムはこの端末の識別情報に属します。リカバリーキーがあれば、アプリを再インストールした後や新しいスマートフォンでも復元できます。保管にはパスワードマネージャーがおすすめです。',
  transfer_notice_show_key: 'リカバリーキーを表示',
  transfer_notice_dismiss: '後で',
  settings_title: '設定',
  settings_done: '完了',
  settings_section_plan: 'プラン',
  settings_plan_manage_label: 'プレミアムプランを管理',
  settings_plan_upgrade_label: 'プレミアムにアップグレード',
  settings_plan_limited_upgrade: '100 KB/s に制限中 — タップしてアップグレード',
  settings_plan_limited: '100 KB/s に制限中',
  settings_plan_active_until: {
    other: '{date} まで有効 · 残り {n} 日',
  },
  settings_plan_full_speed: 'すべてのゲートウェイでフルスピード',
  settings_section_connection: '接続',
  settings_autoconnect_title: '起動時に自動接続',
  settings_autoconnect_sub: 'アプリを開いたときに自動で接続します',
  settings_killswitch_title: 'キルスイッチ',
  settings_killswitch_sub: 'VPN が切れたらすべての通信をブロック',
  settings_stealth_title: 'ステルスモード',
  settings_stealth_sub: 'VPN 通信を偽装してブロックを回避します。速度は低下します。',
  settings_diversity_title: 'ノードの分散',
  settings_diversity_sub: 'マルチホップの入口と出口を必ず別々のネットワークにします',
  settings_diversity_sub_locked:
    'マルチホップの入口と出口を必ず別々のネットワークにします — 変更するには切断してください',
  settings_notif_title: '通知の詳細',
  settings_notif_sub: 'VPN の常駐通知に接続中の経路を表示します',
  settings_section_dns: 'DNS',
  settings_section_split: 'スプリットトンネリング',
  settings_section_identity: 'あなたの識別情報',
  settings_section_language: '言語',
  settings_language_phone: '端末の言語',
  settings_language_ios_sub: '「設定」で変更',
  settings_language_restart: 'レイアウトの向きを切り替えるには CumulusVPN を再起動してください。',
  settings_section_privacy: 'プライバシーとサポート',
  settings_privacy_data_label: 'CumulusVPN が収集するデータとその利用方法',
  settings_privacy_data: '収集するデータ',
  settings_privacy_policy: 'プライバシーポリシー',
  settings_terms: '利用規約',
  settings_support: 'サポート',
  settings_section_about: 'このアプリについて',
  settings_version: 'バージョン',
  settings_device_code: '端末コード',
  settings_device_code_copy_label: '端末コードをコピー',
  settings_copy: 'コピー',
  settings_copied: 'コピーしました',
  settings_directory_key: 'ディレクトリの信頼キー',
  settings_footer:
    'Flux Cloud 上の分散型 WireGuard VPN。ログは記録しません。鍵はこの端末と、オンにしている場合はその暗号化バックアップ、そして保存したリカバリーキーの中にだけあります。',
  flux_powered_by_label: 'Powered by Flux — runonflux.com を開きます',
  dns_default: 'デフォルト',
  dns_blurb_cloudflare: '高速、フィルタリングなし',
  dns_blurb_google: 'フィルタリングなし',
  dns_blurb_quad9: '既知の悪意あるサイトをブロック',
  dns_blurb_dns4eu: 'EU拠点、マルウェアとフィッシングをブロック',
  dns_blurb_adguard: '広告とトラッカーをブロック',
  dns_blurb_family: 'マルウェアとアダルトコンテンツをブロック',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}（デフォルト）. {blurb}',
  dns_privacy_note:
    'DNS の問い合わせは VPN を通って、選んだプロバイダーに届きます。プロバイダーに見えるのは VPN サーバーのアドレスで、あなたのアドレスではありません。',
  dns_reconnect_note: '変更すると VPN が再接続されます。',
  split_mode_off: 'オフ',
  split_mode_exclude: 'リストを除外',
  split_mode_include: 'これらのみ',
  split_premium_upsell:
    'スプリットトンネリングはプレミアムの機能です。アップグレードすると、選んだ通信だけを VPN 経由にできます。',
  split_warn_exclude_device:
    '除外した通信はこの端末から保護されずに送信され、実際の IP アドレスが見えてしまいます。',
  split_warn_include:
    'リストされた宛先だけが保護されます — それ以外はすべて実際の IP アドレスが見えます。',
  split_ios_kill_switch:
    'キルスイッチはすべての通信を VPN 経由にするため、オンの間はこれらのルールは適用されません。スプリットトンネリングを使うには、キルスイッチをオフにしてください。',
  split_lan_label: 'ローカルネットワークへのアクセスを許可（プリンター、NAS、キャスト）',
  split_ios_no_apps:
    'iPhone と iPad ではアプリごとのルールを使えません。Apple はアプリ単位の VPN ルーティングを組織が管理する端末に限定しています。下の IP ルールは通常どおり機能します。',
  split_app_remove_label: 'アプリのルール {label} を削除',
  split_exclude_app: 'アプリを除外…',
  split_add_app: 'アプリを追加…',
  split_cidr_placeholder: '例: 192.168.0.0/16 または 203.0.113.7',
  split_cidr_aria: 'IP アドレスまたは CIDR 範囲',
  split_add: '追加',
  split_rules_none: 'IP ルールはまだありません。上で範囲を追加してください。',
  split_remove_aria: 'ルール {value} を削除',
  split_rules_apply_next: 'ルールは次回の接続時に適用されます。',
  split_rules_apply_now: 'ルールは接続時に適用されます。',
  split_picker_title: 'アプリを選択',
  split_picker_done: '完了',
  split_picker_search: 'アプリを検索',
  split_picker_failed: 'アプリの一覧を読み込めませんでした。',
  split_picker_loading: 'アプリを読み込んでいます…',
  split_picker_empty: '検索に一致するアプリはありません。',
  identity_welcome_back: 'おかえりなさい。この識別情報はバックアップから復元されました。',
  identity_title: '識別情報のバックアップ',
  identity_backup_off:
    'オフ。リカバリーキーを保存していない場合、アプリを削除するとこの識別情報も削除されます。',
  identity_backup_cloud:
    'Google にバックアップ済み。画面ロックでエンドツーエンド暗号化されています。再インストールや新しいスマートフォンの設定時に復元されます。',
  identity_backup_keychain:
    'この iPhone のキーチェーンに保存されているため、アプリを削除して再インストールしても復元されます。',
  identity_backup_device_android:
    'Google バックアップがオンなら、再インストールしてもこのスマートフォンに残ります。画面ロックを設定すると、エンドツーエンド暗号化で Google にもバックアップされます。',
  identity_backup_unavailable:
    'このスマートフォンでは利用できません（Google Play 開発者サービスが必要です）。代わりにリカバリーキーを保存してください。',
  identity_backup_paused: '一時停止中: バックアップには別の識別情報があります（下記）。',
  identity_backup_unconfirmed: 'バックアップを確認できませんでした。次回の起動時に再試行します。',
  identity_other_warn:
    'バックアップには別の識別情報（{other}）があります。支払ったのがそちらなら、切り替えてください。',
  identity_other_warn_with_current:
    'バックアップには、この端末（{current}）とは別の識別情報（{other}）があります。支払ったのがそちらなら、切り替えてください。',
  identity_switch_to_it: 'そちらに切り替える',
  identity_keep_this: 'このまま使う',
  identity_show_key: 'リカバリーキーを表示',
  identity_hide_key: 'リカバリーキーを隠す',
  identity_key_keep_private:
    'この鍵を持つ人は誰でも、この識別情報とそのプレミアムを使えます。他人に知られないよう保管してください。パスワードマネージャーがおすすめです。どのスマートフォン、タブレット、パソコンでも復元できます。同時に使うのは 1 台だけにするか、別々の国に接続した端末どうしにするのがおすすめです。',
  identity_save_share: '保存または共有…',
  identity_restore_open: 'リカバリーキーから復元',
  identity_restore_close: '復元をキャンセル',
  identity_key_label: 'リカバリーキー',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: '復元',
  identity_restoring: '復元しています…',
  identity_cancel: 'キャンセル',
  identity_off_title: 'バックアップをオフにしますか？',
  identity_off_body:
    'バックアップは削除されます。その後アプリを削除すると、リカバリーキーを保存していない限り、この識別情報とそのプレミアムは元に戻せません。',
  identity_off_action: 'オフにする',
  identity_restore_title: 'この識別情報を復元しますか？',
  identity_restore_body: 'この端末は識別情報 {next} に切り替わり、VPN は切断されます。',
  identity_restore_body_with_current:
    'この端末は識別情報 {next} に切り替わり、VPN は切断されます。現在の識別情報（{current}）に支払われたプレミアムは、その識別情報に残ります。プレミアムがある場合は、先にそのリカバリーキーを保存してください。',
  identity_restored_ok: '復元しました。この識別情報のプレミアムは 1 分以内に表示されます。',
  identity_switch_title: '識別情報を切り替えますか？',
  identity_switch_body:
    'この端末はバックアップされた識別情報 {other} に切り替わり、VPN は切断されます。',
  identity_switch_body_with_current:
    'この端末はバックアップされた識別情報 {other} に切り替わり、VPN は切断されます。現在の識別情報（{current}）にプレミアムがある場合は、先にそのリカバリーキーを保存してください。',
  identity_switch_action: '切り替える',
  identity_switched_ok: '切り替えました。この識別情報のプレミアムは 1 分以内に表示されます。',
  identity_replace_title: 'バックアップを置き換えますか？',
  identity_replace_body:
    'バックアップされている識別情報 {other} はバックアップされなくなります。そのリカバリーキーがない限り、その識別情報のプレミアムは失われます。',
  identity_replace_action: '置き換える',
  identity_replaced_ok: 'この識別情報がバックアップになりました。',
  disclosure_title: '接続する前に',
  disclosure_done: '完了',
  disclosure_lede:
    'CumulusVPN は分散型 VPN です。サービスを使う前に、何が収集され、どう使われるのかをここですべてご説明します。',
  disclosure_collect_title: '収集するもの',
  disclosure_collect_1: 'アクティビティ、通信内容、DNS、接続のログは一切記録しません。',
  disclosure_collect_2:
    'アカウント、メールアドレス、電話番号は不要です。あなたの識別情報は鍵ひとつだけです。',
  disclosure_collect_3: 'このアプリには、第三者の分析・広告・トラッキング SDK は含まれていません。',
  disclosure_device_title: 'この端末に残るもの',
  disclosure_device_1:
    'WireGuard の鍵ペアはこの端末で生成されます。秘密鍵が私たちやゲートウェイに送られることはありません。',
  disclosure_device_backup_ios:
    '鍵のコピーはこの iPhone のキーチェーンに保存されるため、アプリを削除して再インストールしても識別情報とプランは引き継がれます。これは設定でオフにできます。',
  disclosure_device_backup_android:
    '鍵のコピーは Google の Block Store にバックアップされます。画面ロックでエンドツーエンド暗号化されるため、Google も私たちも読むことはできません。再インストールや新しいスマートフォンへの移行後も、識別情報とプランは引き継がれます。これは設定でオフにできます。',
  disclosure_device_3:
    '設定、お気に入りの国、キャッシュされたゲートウェイ一覧は、端末内にのみ保存されます。',
  disclosure_gateway_title: 'ゲートウェイに必ず見えるもの',
  disclosure_gateway_1:
    'あなたの IP アドレスと暗号化されたパケット。通信をあなたに届けるために必要で、避けることはできません。',
  disclosure_gateway_2:
    'これらはセッションの通信を運ぶためだけに使われ、セッション終了後は保持されません。',
  disclosure_gateway_3:
    'ゲートウェイは私たちではなく、独立した Flux ノード運営者が運用しています。',
  disclosure_plan_title: 'あなたのプラン',
  disclosure_plan_1:
    'プレミアムは任意です。アプリ内で購読する場合、支払いはすべてアプリストアが処理します。私たちがあなたのカードや身元を知ることはなく、受け取るのはプレミアムを有効にするための確認だけです。',
  disclosure_plan_2:
    'プランの確認には公開鍵だけを使います。アカウントも、メールアドレスも、個人情報も保存しません。',
  disclosure_privacy_link: 'プライバシーポリシー全文を読む',
  disclosure_continue: '次へ',
  disclosure_continue_label: 'CumulusVPN に進む',
};

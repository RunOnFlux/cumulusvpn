/**
 * Português (Brazilian Portuguese).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const pt: Catalog = {
  common_loading: 'Carregando…',
  boot_connecting: 'Conectando à rede descentralizada da Flux…',
  error_connect_failed: 'Não foi possível conectar.',
  error_boot_failed: 'Não foi possível carregar os locais. Verifique sua conexão com a internet.',
  error_disconnect_failed: 'Não foi possível desconectar.',
  error_purchase_failed: 'A compra não foi concluída.',
  error_restore_failed: 'Não foi possível restaurar sua compra.',
  error_identity_failed: 'Não foi possível trocar a identidade.',
  error_identity_replace_failed: 'Não foi possível substituir o backup.',
  error_split_invalid: 'Endereço IP ou faixa CIDR inválido.',
  error_killswitch_blocked:
    'O kill switch está ativado: todo o tráfego de internet fica bloqueado até a VPN se reconectar. Desconecte para desativá-lo.',
  error_connect_timeout: 'Tempo de conexão esgotado. Tente outro local.',
  error_vpn_permission: 'É preciso permitir a VPN para conectar.',
  error_no_gateways: 'Nenhum gateway acessível',
  error_chain_none_connected: 'Tentamos {chain}, mas nenhum conectou. Tente outro local.',
  error_route_balanced_mismatch:
    'O modo equilibrado mantém os dois saltos no mesmo país, mas a entrada e a saída estão em países diferentes. Deixe-os iguais ou coloque um em Auto.',
  error_route_cross_same:
    'O modo entre jurisdições precisa de dois países diferentes, mas a entrada e a saída estão no mesmo país. Troque um deles ou coloque-o em Auto.',
  error_route_no_city_route_diverse:
    'Não há rota entre essas cidades. Escolha outra cidade, selecione o país inteiro ou desative Diversidade de nós nas Configurações.',
  error_route_no_city_route:
    'Não há rota entre essas cidades — talvez elas dividam o único nó disponível. Escolha outra cidade ou selecione o país inteiro.',
  error_route_no_distinct_network:
    'Nenhuma rota por redes diferentes disponível. Desative Diversidade de nós nas Configurações ou escolha outros países de entrada e saída.',
  error_multihop_no_exit: 'Multi-hop precisa de um gateway de saída diferente',
  error_identity_unreadable: 'Não foi possível ler a identidade do backup. Tente de novo.',
  error_key_checksum: 'Essa chave tem um erro de digitação. Confira caractere por caractere.',
  error_key_version:
    'Essa chave é de uma versão mais recente do CumulusVPN. Atualize o app e tente de novo.',
  error_key_invalid: 'Isso não parece uma chave de recuperação do CumulusVPN.',
  error_identity_same: 'Essa já é a identidade deste dispositivo.',
  error_purchase_unverified:
    'Não foi possível verificar a compra. Vamos tentar de novo automaticamente.',
  error_activation_unreachable:
    'Não foi possível acessar o serviço de ativação. Sua compra está segura; vamos tentar de novo.',
  error_store_unavailable: 'A loja está indisponível no momento. Tente novamente mais tarde.',
  error_activation_snag:
    'A ativação teve um problema — tentamos de novo automaticamente; o Premium vai aparecer em breve.',
  error_no_subscription: 'Nenhuma assinatura encontrada nesta conta da loja.',
  error_transfer_failed: 'Não foi possível transferir a assinatura. Tente novamente mais tarde.',
  error_transfer_recent:
    'Esta assinatura foi movida recentemente. Ela poderá ser movida de novo em {date}.',
  common_node_count: {
    one: '{n} nó',
    other: '{n} nós',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Excelente',
  quality_good: 'Bom',
  quality_fair: 'Regular',
  quality_busy: 'Lotado',
  quality_untested: 'Não testado',
  orb_connected: 'Conectado',
  orb_connecting: 'Conectando…',
  orb_reconnecting: 'Reconectando…',
  orb_disconnecting: 'Desconectando…',
  orb_retry: 'Toque para tentar de novo',
  orb_tap_to_connect: 'Toque para conectar',
  tier_premium: 'PREMIUM',
  tier_free: 'GRÁTIS · 100 KB/s',
  connect_tier_view_plan: 'Ver seu plano',
  connect_tier_upgrade: 'Fazer upgrade para Premium',
  connect_route_entry: 'Entrada {city} · {ip}',
  connect_route_exit: 'Saída {city} · {ip}',
  connect_protected: 'Protegido',
  connect_protected_for: 'Protegido · {elapsed}',
  connect_split_on: 'Split tunneling ativado',
  connect_finding_servers: 'Procurando os servidores mais rápidos…',
  connect_not_connected: 'Desconectado',
  connect_stat_download: 'Download',
  connect_stat_upload: 'Upload',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Dados usados ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Atualizando servidores pela rede Flux…',
  connect_location_auto: 'Automático',
  connect_location_choose: 'Escolher local',
  connect_location_tap_to_pick: 'Toque para escolher um país',
  connect_location_nearest: 'Mais próximo: {country}',
  connect_location_summary: '{head} · {ping} ms · {load}% de carga · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Desconectando…',
  connect_btn_connecting: 'Conectando…',
  connect_btn_disconnect: 'Desconectar',
  connect_btn_reconnect: 'Reconectar',
  connect_btn_connect: 'Conectar',
  connect_mode_fast: 'Rápido',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Equilibrado — mesmo país',
  connect_mh_balanced_sub: 'Entrada ≠ saída, uma jurisdição · ~1,3–1,6× ping',
  connect_mh_max_title: 'Privacidade máxima — entre jurisdições',
  connect_mh_max_sub: 'Dois países, dois operadores · ping mais alto',
  connect_hop_entry: 'Entrada · vê seu IP',
  connect_hop_exit: 'Saída · vê seu destino',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Mais lento — conte com cerca de 2× de ping e velocidade máxima menor. Em troca, nenhum servidor vê ao mesmo tempo quem você é e para onde vai.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Bloqueia todo o tráfego se a VPN cair',
  connect_ks_sub_on: 'Ativado — bloqueia todo o tráfego se a VPN cair',
  connect_ks_sub_on_android:
    'Ativado — bloqueia todo o tráfego se a VPN cair. Ative também “Bloquear conexões sem VPN” para continuar protegido com o app fechado',
  connect_ks_open_settings: 'Abrir configurações de VPN ›',
  connect_blocked_title: 'Internet bloqueada pelo kill switch',
  connect_blocked_sub:
    'A conexão VPN caiu. Nada é enviado fora da VPN enquanto o CumulusVPN tenta se reconectar.',
  connect_blocked_disconnect: 'Desconectar e desligar a VPN ›',
  connect_upsell:
    'Grátis · 100 KB/s — <accent>Assine o Premium para ter velocidade máxima ›</accent>',
  connect_duration_hours: '{h} h {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Escolher local',
  picker_done: 'Pronto',
  picker_retest: '↻ Testar de novo',
  picker_search_placeholder: 'Buscar entre {n} países…',
  picker_auto_title: 'Automático',
  picker_auto_sub: 'Escolher para mim o nó mais próximo e menos ocupado',
  picker_empty: 'Nenhum gateway acessível — puxe para atualizar.',
  picker_pin: 'Fixar',
  picker_unpin: 'Desafixar',
  picker_city_count: {
    one: '{n} cidade',
    many: '{n} cidades',
    other: '{n} cidades',
  },
  picker_any_city: 'Qualquer cidade',
  picker_any_city_in: 'Qualquer cidade em {country}',
  picker_whole_country: 'País inteiro · o melhor de {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load}% de carga',
  upgrade_title_plan: 'Seu plano',
  upgrade_title_upgrade: 'Fazer upgrade para Premium',
  upgrade_done: 'Pronto',
  upgrade_current_tier: 'Plano atual',
  upgrade_free_copy:
    'O plano grátis é limitado a 100 KB/s. O Premium libera velocidade máxima em todos os gateways — sem precisar de conta.',
  upgrade_status_active: 'Ativo',
  upgrade_days_left: {
    one: 'dia restante',
    many: 'dias restantes',
    other: 'dias restantes',
  },
  upgrade_active_until: 'Ativo até {date}',
  upgrade_full_speed_everywhere: 'Velocidade máxima em todos os servidores.',
  upgrade_perk_full_speed: '✓ Velocidade máxima',
  upgrade_perk_every_server: '✓ Todos os servidores',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Pagamento único — adicione tempo abaixo quando quiser; ele se soma à sua data de término.',
  upgrade_paid_once: 'Pagamento único — fica ativo até a data acima.',
  upgrade_iap_checking: 'Verificando sua assinatura…',
  upgrade_iap_renews: 'Renova automaticamente',
  upgrade_iap_cancelled_until: 'Cancelada — o Premium continua até {date}',
  upgrade_iap_cancelled_until_period_end:
    'Cancelada — o Premium continua até o fim do período pago',
  upgrade_iap_manage: 'Gerenciar',
  upgrade_iap_resubscribe: 'Assinar de novo',
  upgrade_iap_done:
    'Assinatura feita — este dispositivo agora tem velocidade máxima em todos os servidores. Gerencie ou cancele quando quiser na sua conta da loja.',
  upgrade_iap_section_renew: 'Renovar automaticamente',
  upgrade_iap_section_subscribe: 'Assinar',
  upgrade_iap_renew_note:
    'Seu Premium foi pago uma única vez. Assine para ele continuar automaticamente — cada pagamento soma o tempo à sua data de término atual, então você não perde nada do que já pagou.',
  upgrade_iap_loading: 'Carregando planos…',
  upgrade_iap_activating:
    'Ativando na rede descentralizada… este dispositivo libera velocidade máxima em todos os servidores em até um minuto. Você pode sair desta tela.',
  upgrade_iap_pending_store:
    'Aguardando a loja aprovar seu pagamento. O Premium é ativado automaticamente assim que ele for concluído.',
  upgrade_iap_plan_monthly: 'Mensal',
  upgrade_iap_plan_annual: 'Anual',
  upgrade_iap_unit_month: '/ mês',
  upgrade_iap_unit_year: '/ ano',
  upgrade_iap_save_badge: 'Economize {pct}%',
  upgrade_iap_btn_subscribe: 'Assinar',
  upgrade_iap_btn_opening: 'Abrindo a loja…',
  upgrade_iap_note:
    'Renova automaticamente até ser cancelada; cancele quando quiser na sua conta da loja. O pagamento é feito pela loja — nunca vemos seu cartão. Seu Premium pertence à chave deste dispositivo, não a um aparelho só: salve sua chave de recuperação (Configurações) para restaurá-lo em qualquer celular, tablet ou computador — funciona melhor em um dispositivo por vez.',
  upgrade_iap_restore: 'Restaurar compras',
  upgrade_iap_manage_subscription: 'Gerenciar assinatura',
  upgrade_iap_privacy: 'Política de privacidade',
  upgrade_iap_terms: 'Termos de uso',
  upgrade_iap_transfer_copy:
    'Sua conta da loja tem uma assinatura do CumulusVPN que pertence a outra identidade — este dispositivo antes de o app ser reinstalado, ou outro celular. Transferir para este dispositivo?',
  upgrade_iap_transfer_note:
    'O restante do período atual e todas as renovações passam a liberar este dispositivo. A outra identidade mantém o Premium até o fim do período atual dela. Uma assinatura pode ser transferida uma vez a cada 30 dias.',
  upgrade_iap_transfer_btn: 'Transferir para cá',
  upgrade_iap_transfer_dismiss: 'Agora não',
  upgrade_iap_offer_ios: 'Tem um código de oferta da App Store?',
  upgrade_iap_offer_android: 'Tem um código promocional do Google Play?',
  upgrade_iap_offer_redeem: 'Resgatar',
  upgrade_voucher_title: 'Resgatar um código',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Resgatar',
  upgrade_voucher_btn_checking: 'Verificando…',
  upgrade_voucher_activating: {
    one: '{n} dia de Premium está sendo ativado na rede descentralizada — ele é liberado em todos os gateways em até um minuto.',
    many: '{n} dias de Premium estão sendo ativados na rede descentralizada — eles são liberados em todos os gateways em até um minuto.',
    other:
      '{n} dias de Premium estão sendo ativados na rede descentralizada — eles são liberados em todos os gateways em até um minuto.',
  },
  upgrade_voucher_error_discount:
    'Este é um código de desconto para cartão — use-o no checkout em cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Este código expirou.',
  upgrade_voucher_error_exhausted: 'Este código já foi totalmente utilizado.',
  upgrade_voucher_error_already_redeemed: 'Este dispositivo já resgatou este código.',
  upgrade_voucher_error_unavailable:
    'O resgate está indisponível no momento — tente de novo em alguns minutos.',
  upgrade_voucher_error_invalid:
    'Esse código não é válido. Confira se não há erros de digitação e tente de novo.',
  upgrade_web_title: 'Pagar no site',
  upgrade_web_copy:
    'FLUX ou cartão, com este dispositivo já preenchido — o Premium é liberado aqui automaticamente.',
  upgrade_web_btn_checkout: 'Abrir checkout',
  upgrade_crypto_free_copy:
    'O plano grátis é limitado a 100 KB/s. O Premium libera velocidade máxima em todos os gateways — sem conta, pago uma única vez com FLUX por 30 dias.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 dias</unit>',
  upgrade_crypto_title_add: 'Adicionar mais tempo',
  upgrade_crypto_title_pay: 'Pagar com FLUX',
  upgrade_crypto_qr_label: 'QR code de pagamento',
  upgrade_crypto_scan_caption: 'Escaneie com Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Abrir na carteira →',
  upgrade_crypto_error_no_wallet:
    'Nenhuma carteira FLUX encontrada. Instale o Zelcore ou o SSP Wallet, ou escaneie o QR / copie os dados abaixo.',
  upgrade_crypto_field_amount: 'Valor',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Endereço de pagamento',
  upgrade_crypto_field_memo: 'Mensagem (obrigatória)',
  upgrade_crypto_how_title: 'Como funciona',
  upgrade_crypto_step_1:
    'Toque em “Abrir na carteira” (ou escaneie o QR) — sua carteira FLUX abre com o valor, o endereço e a mensagem já preenchidos.',
  upgrade_crypto_step_2:
    'Envie a transferência. É a mensagem que a vincula a este dispositivo — não a apague.',
  upgrade_crypto_step_3_add:
    'Mais 30 dias são somados à sua data de vencimento atual em ~1 minuto, em todos os gateways de uma vez.',
  upgrade_crypto_step_3_unlock:
    'Este dispositivo é liberado automaticamente em ~1 minuto, em todos os gateways de uma vez.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Pague adiantado: </lead>envie um múltiplo do valor para somar essa quantidade de meses de uma vez — ex.: {total} FLUX = {n} mês. Meses extras se acumulam (até 24), então você pode recarregar quando quiser.',
    many: '<lead>Pague adiantado: </lead>envie um múltiplo do valor para somar essa quantidade de meses de uma vez — ex.: {total} FLUX = {n} meses. Meses extras se acumulam (até 24), então você pode recarregar quando quiser.',
    other:
      '<lead>Pague adiantado: </lead>envie um múltiplo do valor para somar essa quantidade de meses de uma vez — ex.: {total} FLUX = {n} meses. Meses extras se acumulam (até 24), então você pode recarregar quando quiser.',
  },
  upgrade_crypto_note:
    'O pagamento é verificado na blockchain da Flux e vinculado à chave deste dispositivo — nunca vemos quem você é, e não há conta para criar. Toque e segure qualquer campo para copiá-lo.',
  transfer_notice_title: 'Salve sua chave de recuperação',
  transfer_notice_body:
    'Seu Premium pertence à identidade deste dispositivo. Com a chave de recuperação, você pode recuperá-lo depois de reinstalar o app ou em um celular novo. Um gerenciador de senhas é um bom lugar para guardá-la.',
  transfer_notice_show_key: 'Mostrar chave de recuperação',
  transfer_notice_dismiss: 'Agora não',
  settings_title: 'Configurações',
  settings_done: 'Pronto',
  settings_section_plan: 'Plano',
  settings_plan_manage_label: 'Gerenciar seu plano Premium',
  settings_plan_upgrade_label: 'Fazer upgrade para Premium',
  settings_plan_limited_upgrade: 'Limitado a 100 KB/s — toque para fazer upgrade',
  settings_plan_limited: 'Limitado a 100 KB/s',
  settings_plan_active_until: {
    one: 'Ativo até {date} · resta {n} dia',
    many: 'Ativo até {date} · restam {n} dias',
    other: 'Ativo até {date} · restam {n} dias',
  },
  settings_plan_full_speed: 'Velocidade máxima em todos os gateways',
  settings_section_connection: 'Conexão',
  settings_autoconnect_title: 'Conectar ao abrir',
  settings_autoconnect_sub: 'Conectar automaticamente quando o app abrir',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Bloquear todo o tráfego se a VPN cair',
  settings_stealth_title: 'Modo Stealth',
  settings_stealth_sub: 'Disfarça o tráfego da VPN para passar por bloqueios. Mais lento.',
  settings_diversity_title: 'Diversidade de nós',
  settings_diversity_sub: 'Força a entrada e a saída do multi-hop em redes diferentes',
  settings_diversity_sub_locked:
    'Força a entrada e a saída do multi-hop em redes diferentes — desconecte para alterar',
  settings_notif_title: 'Detalhes na notificação',
  settings_notif_sub: 'Mostrar a rota conectada na notificação fixa da VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Sua identidade',
  settings_section_language: 'Idioma',
  settings_language_phone: 'Idioma do celular',
  settings_language_ios_sub: 'Altere em Ajustes',
  settings_language_restart: 'Reinicie o CumulusVPN para mudar a direção do layout.',
  settings_section_privacy: 'Privacidade e suporte',
  settings_privacy_data_label: 'Quais dados o CumulusVPN coleta e como são usados',
  settings_privacy_data: 'Quais dados coletamos',
  settings_privacy_policy: 'Política de privacidade',
  settings_terms: 'Termos de serviço',
  settings_support: 'Suporte',
  settings_section_about: 'Sobre',
  settings_version: 'Versão',
  settings_device_code: 'Código do dispositivo',
  settings_device_code_copy_label: 'Copiar código do dispositivo',
  settings_copy: 'Copiar',
  settings_copied: 'Copiado',
  settings_directory_key: 'Chave de confiança do diretório',
  settings_footer:
    'VPN WireGuard descentralizada na Flux Cloud. Sem registros; sua chave fica neste dispositivo, no backup criptografado dele enquanto estiver ativado e em qualquer chave de recuperação que você salvar.',
  flux_powered_by_label: 'Powered by Flux — abre runonflux.com',
  dns_default: 'Padrão',
  dns_blurb_cloudflare: 'Rápido, sem filtragem',
  dns_blurb_google: 'Sem filtragem',
  dns_blurb_quad9: 'Bloqueia sites maliciosos conhecidos',
  dns_blurb_dns4eu: 'Sediado na UE, bloqueia malware e phishing',
  dns_blurb_adguard: 'Bloqueia anúncios e rastreadores',
  dns_blurb_family: 'Bloqueia malware e conteúdo adulto',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, padrão. {blurb}',
  dns_privacy_note:
    'Suas consultas DNS passam pela VPN até o provedor que você escolher. Ele vê o endereço do servidor VPN, nunca o seu.',
  dns_reconnect_note: 'Alterar isso reconecta a VPN.',
  split_mode_off: 'Desligado',
  split_mode_exclude: 'Excluir listados',
  split_mode_include: 'Apenas estes',
  split_premium_upsell:
    'Split tunneling é um recurso Premium — faça upgrade para rotear só o tráfego que você escolher.',
  split_warn_exclude_device:
    'O tráfego excluído sai deste dispositivo sem proteção e mostra seu endereço IP real.',
  split_warn_include:
    'Apenas os destinos listados são protegidos — todo o resto mostra seu endereço IP real.',
  split_ios_kill_switch:
    'O kill switch envia todo o tráfego pela VPN, então estas regras não são aplicadas enquanto ele estiver ativado. Desative o kill switch para usar o split tunneling.',
  split_lan_label: 'Permitir acesso à rede local (impressoras, NAS, casting)',
  split_ios_no_apps:
    'Regras por app não estão disponíveis no iPhone e no iPad — a Apple restringe o roteamento de VPN por app a dispositivos gerenciados por uma organização. As regras de IP abaixo funcionam normalmente.',
  split_app_remove_label: 'Remover a regra do app {label}',
  split_exclude_app: 'Deixar um app fora da VPN…',
  split_add_app: 'Adicionar um app…',
  split_cidr_placeholder: 'ex.: 192.168.0.0/16 ou 203.0.113.7',
  split_cidr_aria: 'Endereço IP ou faixa CIDR',
  split_add: 'Adicionar',
  split_rules_none: 'Nenhuma regra de IP ainda — adicione um intervalo acima.',
  split_remove_aria: 'Remover a regra {value}',
  split_rules_apply_next: 'As regras valem na próxima vez que você conectar.',
  split_rules_apply_now: 'As regras valem quando você conectar.',
  split_picker_title: 'Escolher um app',
  split_picker_done: 'Pronto',
  split_picker_search: 'Buscar apps',
  split_picker_failed: 'Não foi possível carregar a lista de apps.',
  split_picker_loading: 'Carregando apps…',
  split_picker_empty: 'Nenhum app corresponde à sua busca.',
  identity_welcome_back: 'Que bom ter você de volta — esta identidade foi restaurada do backup.',
  identity_title: 'Backup da identidade',
  identity_backup_off:
    'Desativado. Apagar o app apaga esta identidade, a menos que você tenha salvado a chave de recuperação.',
  identity_backup_cloud:
    'Backup no Google, com criptografia de ponta a ponta pelo seu bloqueio de tela. Reinstalar o app ou configurar um celular novo a traz de volta.',
  identity_backup_keychain:
    'Guardada nas Chaves deste iPhone, então apagar e reinstalar o app a traz de volta.',
  identity_backup_device_android:
    'Fica neste celular entre reinstalações enquanto o backup do Google estiver ativado. Defina um bloqueio de tela para também fazer backup no Google, com criptografia de ponta a ponta.',
  identity_backup_unavailable:
    'Indisponível neste celular (exige o Google Play Services). Salve sua chave de recuperação.',
  identity_backup_paused: 'Pausado: o backup contém outra identidade (abaixo).',
  identity_backup_unconfirmed:
    'Não foi possível confirmar o backup agora. Tentaremos de novo na próxima vez que o app abrir.',
  identity_other_warn:
    'O backup contém outra identidade ({other}). Se foi por ela que você pagou, troque para ela.',
  identity_other_warn_with_current:
    'O backup contém uma identidade ({other}) diferente da deste dispositivo ({current}). Se foi por ela que você pagou, troque para ela.',
  identity_switch_to_it: 'Trocar para ela',
  identity_keep_this: 'Manter esta',
  identity_show_key: 'Mostrar chave de recuperação',
  identity_hide_key: 'Ocultar chave de recuperação',
  identity_key_keep_private:
    'Quem tiver esta chave fica com esta identidade e o Premium dela. Mantenha-a em sigilo — um gerenciador de senhas é um bom lugar. Restaure-a em qualquer celular, tablet ou computador; funciona melhor em um dispositivo por vez, ou em dispositivos conectados a países diferentes.',
  identity_save_share: 'Salvar ou compartilhar…',
  identity_restore_open: 'Restaurar com chave de recuperação',
  identity_restore_close: 'Cancelar restauração',
  identity_key_label: 'Chave de recuperação',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Restaurar',
  identity_restoring: 'Restaurando…',
  identity_cancel: 'Cancelar',
  identity_off_title: 'Desativar o backup?',
  identity_off_body:
    'Isso apaga o backup. Se depois você apagar o app, esta identidade — e qualquer Premium nela — não poderá ser recuperada, a menos que você tenha salvado a chave de recuperação.',
  identity_off_action: 'Desativar',
  identity_restore_title: 'Restaurar esta identidade?',
  identity_restore_body: 'Este dispositivo passa para a identidade {next} e a VPN se desconecta.',
  identity_restore_body_with_current:
    'Este dispositivo passa para a identidade {next} e a VPN se desconecta. O Premium pago à identidade atual ({current}) continua com ela — salve antes a chave de recuperação dela, se ela tiver Premium.',
  identity_restored_ok: 'Restaurada. O Premium desta identidade aparece em até um minuto.',
  identity_switch_title: 'Trocar de identidade?',
  identity_switch_body:
    'Este dispositivo passa para a identidade do backup, {other}, e a VPN se desconecta.',
  identity_switch_body_with_current:
    'Este dispositivo passa para a identidade do backup, {other}, e a VPN se desconecta. Salve antes a chave de recuperação da atual ({current}), se ela tiver Premium.',
  identity_switch_action: 'Trocar',
  identity_switched_ok: 'Identidade trocada. O Premium desta identidade aparece em até um minuto.',
  identity_replace_title: 'Substituir o backup?',
  identity_replace_body:
    'A identidade {other} deixa de ter backup. Qualquer Premium nela será perdido, a menos que você tenha a chave de recuperação dela.',
  identity_replace_action: 'Substituir',
  identity_replaced_ok: 'Esta identidade agora é a do backup.',
  disclosure_title: 'Antes de conectar',
  disclosure_done: 'Pronto',
  disclosure_lede:
    'O CumulusVPN é uma VPN descentralizada. Veja aqui exatamente o que é coletado e como é usado — por completo, antes de você usar o serviço.',
  disclosure_collect_title: 'O que coletamos',
  disclosure_collect_1: 'Nenhum registro de atividade, tráfego, DNS ou conexão. Nunca.',
  disclosure_collect_2:
    'Não é preciso conta, e-mail nem número de telefone — sua identidade é só uma chave.',
  disclosure_collect_3:
    'Este app não inclui nenhum SDK de análise, publicidade ou rastreamento de terceiros.',
  disclosure_device_title: 'O que fica neste dispositivo',
  disclosure_device_1:
    'Seu par de chaves WireGuard é gerado neste dispositivo. A chave privada nunca é enviada para nós nem para nenhum gateway.',
  disclosure_device_backup_ios:
    'Uma cópia da chave fica guardada nas Chaves deste iPhone, então apagar e reinstalar o app mantém sua identidade e seu plano. Você pode desativar isso nas Configurações.',
  disclosure_device_backup_android:
    'É feito um backup da chave no Block Store do Google — com criptografia de ponta a ponta pelo seu bloqueio de tela, então nem o Google nem nós conseguimos lê-la —, assim reinstalar o app ou trocar de celular mantém sua identidade e seu plano. Você pode desativar isso nas Configurações.',
  disclosure_device_3:
    'Suas preferências, países favoritos e uma lista de gateways em cache ficam salvos só no aparelho.',
  disclosure_gateway_title: 'O que um gateway inevitavelmente vê',
  disclosure_gateway_1:
    'Seu endereço IP e pacotes criptografados — isso é inevitável, é assim que o tráfego chega até você.',
  disclosure_gateway_2:
    'Isso é usado só para manter sua sessão e não é guardado depois que ela termina.',
  disclosure_gateway_3:
    'Os gateways são operados por operadores independentes de nós Flux, não por nós.',
  disclosure_plan_title: 'Seu plano',
  disclosure_plan_1:
    'O Premium é opcional. Se você assinar pelo app, o pagamento é feito inteiramente pela sua loja de apps — nunca vemos seu cartão nem sua identidade, só a confirmação que libera o Premium.',
  disclosure_plan_2:
    'Seu plano é verificado só com sua chave pública — sem conta, sem e-mail, sem dados pessoais armazenados.',
  disclosure_privacy_link: 'Ler a política de privacidade completa',
  disclosure_continue: 'Continuar',
  disclosure_continue_label: 'Continuar para o CumulusVPN',
};

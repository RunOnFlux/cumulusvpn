/**
 * Español (Spanish).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const es: Catalog = {
  common_loading: 'Cargando…',
  boot_connecting: 'Conectando a la red descentralizada de Flux…',
  error_connect_failed: 'No se pudo conectar.',
  error_boot_failed: 'No se pudieron cargar las ubicaciones. Revisa tu conexión a internet.',
  error_disconnect_failed: 'No se pudo desconectar.',
  error_purchase_failed: 'La compra no se completó.',
  error_restore_failed: 'No se pudo restaurar tu compra.',
  error_identity_failed: 'No se pudo cambiar la identidad.',
  error_identity_replace_failed: 'No se pudo reemplazar la copia de seguridad.',
  error_split_invalid: 'No es una dirección IP ni un rango CIDR válido.',
  error_killswitch_blocked:
    'El kill switch está activado: todo el tráfico de internet está bloqueado hasta que la VPN se reconecte. Desconecta para desactivarlo.',
  error_connect_timeout: 'Se agotó el tiempo de conexión. Prueba otra ubicación.',
  error_vpn_permission: 'Se necesita el permiso de VPN para conectar.',
  error_no_gateways: 'No hay gateways accesibles',
  error_chain_none_connected: 'Se probó {chain}, pero ninguno conectó. Prueba otra ubicación.',
  error_route_balanced_mismatch:
    'El modo equilibrado mantiene ambos saltos en un mismo país, pero la entrada y la salida están en países distintos. Haz que coincidan o pon uno en Auto.',
  error_route_cross_same:
    'El modo entre jurisdicciones necesita dos países distintos, pero la entrada y la salida están en el mismo país. Cambia uno o ponlo en Auto.',
  error_route_no_city_route_diverse:
    'No hay ruta entre esas ciudades. Elige otra ciudad, selecciona el país entero o desactiva Diversidad de nodos en Ajustes.',
  error_route_no_city_route:
    'No hay ruta entre esas ciudades: puede que compartan el único nodo disponible. Elige otra ciudad o selecciona el país entero.',
  error_route_no_distinct_network:
    'No hay ninguna ruta por redes distintas. Desactiva Diversidad de nodos en Ajustes o elige otros países de entrada y salida.',
  error_multihop_no_exit: 'Multi-hop necesita un gateway de salida distinto',
  error_identity_unreadable:
    'No se pudo leer la identidad de la copia de seguridad. Inténtalo de nuevo.',
  error_key_checksum: 'Esa clave tiene un error. Revísala carácter por carácter.',
  error_key_version:
    'Esa clave es de una versión más reciente de CumulusVPN. Actualiza la app e inténtalo de nuevo.',
  error_key_invalid: 'Eso no parece una clave de recuperación de CumulusVPN.',
  error_identity_same: 'Esa ya es la identidad de este dispositivo.',
  error_purchase_unverified:
    'No se pudo verificar la compra. Se volverá a intentar automáticamente.',
  error_activation_unreachable:
    'No se pudo contactar con el servicio de activación. Tu compra está a salvo; lo volveremos a intentar.',
  error_store_unavailable: 'La tienda no está disponible ahora mismo. Inténtalo más tarde.',
  error_activation_snag:
    'La activación tuvo un problema: reintentamos automáticamente y el Premium aparecerá en breve.',
  error_no_subscription: 'No se encontró ninguna suscripción en esta cuenta de la tienda.',
  error_transfer_failed: 'No se pudo pasar la suscripción. Inténtalo más tarde.',
  error_transfer_recent: 'Esta suscripción se pasó hace poco. Podrá pasarse de nuevo el {date}.',
  common_node_count: {
    one: '{n} nodo',
    other: '{n} nodos',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Excelente',
  quality_good: 'Bueno',
  quality_fair: 'Regular',
  quality_busy: 'Saturado',
  quality_untested: 'Sin medir',
  orb_connected: 'Conectado',
  orb_connecting: 'Conectando…',
  orb_reconnecting: 'Reconectando…',
  orb_disconnecting: 'Desconectando…',
  orb_retry: 'Toca para reintentar',
  orb_tap_to_connect: 'Toca para conectar',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATIS · 100 KB/s',
  connect_tier_view_plan: 'Ver tu plan',
  connect_tier_upgrade: 'Mejorar a Premium',
  connect_route_entry: 'Entrada {city} · {ip}',
  connect_route_exit: 'Salida {city} · {ip}',
  connect_protected: 'Protegido',
  connect_protected_for: 'Protegido · {elapsed}',
  connect_split_on: 'Split tunneling activado',
  connect_finding_servers: 'Buscando los servidores más rápidos…',
  connect_not_connected: 'Desconectado',
  connect_stat_download: 'Descarga',
  connect_stat_upload: 'Subida',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Datos usados ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Actualizando servidores desde la red de Flux…',
  connect_location_auto: 'Automática',
  connect_location_choose: 'Elegir ubicación',
  connect_location_tap_to_pick: 'Toca para elegir un país',
  connect_location_nearest: 'Más cercano: {country}',
  connect_location_summary: '{head} · {ping} ms · {load}% de carga · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Desconectando…',
  connect_btn_connecting: 'Conectando…',
  connect_btn_disconnect: 'Desconectar',
  connect_btn_reconnect: 'Reconectar',
  connect_btn_connect: 'Conectar',
  connect_mode_fast: 'Rápido',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Equilibrado — mismo país',
  connect_mh_balanced_sub: 'Entrada ≠ salida, una jurisdicción · ~1,3–1,6× ping',
  connect_mh_max_title: 'Máxima privacidad — entre jurisdicciones',
  connect_mh_max_sub: 'Dos países, dos operadores · el ping más alto',
  connect_hop_entry: 'Entrada · ve tu IP',
  connect_hop_exit: 'Salida · ve tu destino',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Más lento: cuenta con aproximadamente el doble de ping y menos velocidad máxima. A cambio, ningún servidor ve a la vez quién eres y adónde vas.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Bloquea todo el tráfico si la VPN se cae',
  connect_ks_sub_on: 'Activado: bloquea todo el tráfico si la VPN se cae',
  connect_ks_sub_on_android:
    'Activado: bloquea todo el tráfico si la VPN se cae. Activa también «Bloquear conexiones sin VPN» para seguir protegido con la app cerrada',
  connect_ks_open_settings: 'Abrir ajustes de VPN ›',
  connect_blocked_title: 'Internet bloqueado por el kill switch',
  connect_blocked_sub:
    'Se perdió la conexión VPN. No se envía nada fuera de la VPN mientras CumulusVPN intenta reconectar.',
  connect_blocked_disconnect: 'Desconectar y apagar la VPN ›',
  connect_upsell: 'Gratis · 100 KB/s — <accent>Hazte Premium para ir a toda velocidad ›</accent>',
  connect_duration_hours: '{h} h {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Elegir ubicación',
  picker_done: 'Listo',
  picker_retest: '↻ Volver a medir',
  picker_search_placeholder: 'Buscar entre {n} países…',
  picker_auto_title: 'Automática',
  picker_auto_sub: 'Elegir por mí el nodo más cercano y menos ocupado',
  picker_empty: 'No hay gateways accesibles: desliza hacia abajo para actualizar.',
  picker_pin: 'Fijar',
  picker_unpin: 'Dejar de fijar',
  picker_city_count: {
    one: '{n} ciudad',
    many: '{n} ciudades',
    other: '{n} ciudades',
  },
  picker_any_city: 'Cualquier ciudad',
  picker_any_city_in: 'Cualquier ciudad de {country}',
  picker_whole_country: 'Todo el país · el mejor de {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · {load}% de carga',
  upgrade_title_plan: 'Tu plan',
  upgrade_title_upgrade: 'Mejorar a Premium',
  upgrade_done: 'Listo',
  upgrade_current_tier: 'Plan actual',
  upgrade_free_copy:
    'El plan gratuito está limitado a 100 KB/s. Premium desbloquea la velocidad completa en todos los gateways, sin necesidad de cuenta.',
  upgrade_status_active: 'Activo',
  upgrade_days_left: {
    one: 'día restante',
    many: 'días restantes',
    other: 'días restantes',
  },
  upgrade_active_until: 'Activo hasta {date}',
  upgrade_full_speed_everywhere: 'Velocidad completa en todos los servidores.',
  upgrade_perk_full_speed: '✓ Velocidad completa',
  upgrade_perk_every_server: '✓ Todos los servidores',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Pago único: añade tiempo abajo cuando quieras; se suma a tu fecha de fin.',
  upgrade_paid_once: 'Pago único: sigue activo hasta la fecha de arriba.',
  upgrade_iap_checking: 'Comprobando tu suscripción…',
  upgrade_iap_renews: 'Se renueva automáticamente',
  upgrade_iap_cancelled_until: 'Cancelada: el Premium se mantiene hasta {date}',
  upgrade_iap_cancelled_until_period_end:
    'Cancelada: el Premium se mantiene hasta el final del periodo pagado',
  upgrade_iap_manage: 'Gestionar',
  upgrade_iap_resubscribe: 'Volver a suscribirse',
  upgrade_iap_done:
    'Suscrito: este dispositivo ya tiene velocidad completa en todos los servidores. Gestiona o cancela la suscripción cuando quieras desde tu cuenta de la tienda.',
  upgrade_iap_section_renew: 'Renovación automática',
  upgrade_iap_section_subscribe: 'Suscribirse',
  upgrade_iap_renew_note:
    'Tu Premium se pagó una sola vez. Suscríbete para que continúe automáticamente: cada pago suma su tiempo a tu fecha de fin actual, así que no pierdes nada de lo que ya pagaste.',
  upgrade_iap_loading: 'Cargando planes…',
  upgrade_iap_activating:
    'Activando en la red descentralizada… este dispositivo tendrá velocidad completa en todos los servidores en menos de un minuto. Puedes salir de esta pantalla.',
  upgrade_iap_pending_store:
    'Esperando a que la tienda apruebe tu pago. Premium se activará automáticamente en cuanto se complete.',
  upgrade_iap_plan_monthly: 'Mensual',
  upgrade_iap_plan_annual: 'Anual',
  upgrade_iap_unit_month: '/ mes',
  upgrade_iap_unit_year: '/ año',
  upgrade_iap_save_badge: 'Ahorra un {pct}%',
  upgrade_iap_btn_subscribe: 'Suscribirse',
  upgrade_iap_btn_opening: 'Abriendo la tienda…',
  upgrade_iap_note:
    'Se renueva automáticamente hasta que la canceles; cancélala cuando quieras desde tu cuenta de la tienda. El pago lo gestiona la tienda: nunca vemos tu tarjeta. Tu Premium pertenece a la clave de este dispositivo, no a un solo dispositivo: guarda tu clave de recuperación (Ajustes) para restaurarlo en cualquier teléfono, tableta u ordenador. Funciona mejor en un dispositivo a la vez.',
  upgrade_iap_restore: 'Restaurar compras',
  upgrade_iap_manage_subscription: 'Gestionar suscripción',
  upgrade_iap_privacy: 'Política de privacidad',
  upgrade_iap_terms: 'Condiciones de uso',
  upgrade_iap_transfer_copy:
    'Tu cuenta de la tienda tiene una suscripción de CumulusVPN que pertenece a otra identidad: este dispositivo antes de reinstalar la app, u otro teléfono. ¿Quieres pasarla a este dispositivo?',
  upgrade_iap_transfer_note:
    'El resto del periodo actual y todas las renovaciones desbloquearán entonces este dispositivo. La otra identidad conserva el Premium hasta que termine su periodo actual. Una suscripción puede pasarse una vez cada 30 días.',
  upgrade_iap_transfer_btn: 'Pasarla aquí',
  upgrade_iap_transfer_dismiss: 'Ahora no',
  upgrade_iap_offer_ios: '¿Tienes un código de oferta de App Store?',
  upgrade_iap_offer_android: '¿Tienes un código promocional de Google Play?',
  upgrade_iap_offer_redeem: 'Canjearlo',
  upgrade_voucher_title: 'Canjear un código',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Canjear',
  upgrade_voucher_btn_checking: 'Comprobando…',
  upgrade_voucher_activating: {
    one: '{n} día de Premium se está activando en la red descentralizada: se desbloquea en todos los gateways en menos de un minuto.',
    many: '{n} días de Premium se están activando en la red descentralizada: se desbloquean en todos los gateways en menos de un minuto.',
    other:
      '{n} días de Premium se están activando en la red descentralizada: se desbloquean en todos los gateways en menos de un minuto.',
  },
  upgrade_voucher_error_discount:
    'Este es un código de descuento para pagar con tarjeta: aplícalo al pagar en cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Este código ha caducado.',
  upgrade_voucher_error_exhausted: 'Este código ya se ha usado por completo.',
  upgrade_voucher_error_already_redeemed: 'Este dispositivo ya ha canjeado este código.',
  upgrade_voucher_error_unavailable:
    'El canje no está disponible por un momento. Inténtalo de nuevo en unos minutos.',
  upgrade_voucher_error_invalid:
    'Ese código no es válido. Revisa que no haya errores de escritura e inténtalo de nuevo.',
  upgrade_web_title: 'Pagar en la web',
  upgrade_web_copy:
    'Con FLUX o tarjeta, con este dispositivo ya indicado: el Premium se desbloquea aquí automáticamente.',
  upgrade_web_btn_checkout: 'Ir al pago',
  upgrade_crypto_free_copy:
    'El plan gratuito está limitado a 100 KB/s. Premium desbloquea la velocidad completa en todos los gateways: sin cuenta y con un único pago en FLUX por 30 días.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 días</unit>',
  upgrade_crypto_title_add: 'Añadir más tiempo',
  upgrade_crypto_title_pay: 'Pagar con FLUX',
  upgrade_crypto_qr_label: 'Código QR de pago',
  upgrade_crypto_scan_caption: 'Escanea con Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Abrir en la billetera →',
  upgrade_crypto_error_no_wallet:
    'No se encontró ninguna billetera de FLUX. Instala Zelcore o SSP Wallet, o escanea el QR / copia los datos de abajo.',
  upgrade_crypto_field_amount: 'Monto',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Dirección de pago',
  upgrade_crypto_field_memo: 'Mensaje (obligatorio)',
  upgrade_crypto_how_title: 'Cómo funciona',
  upgrade_crypto_step_1:
    'Toca «Abrir en la billetera» (o escanea el QR): tu billetera de FLUX se abre con el monto, la dirección y el mensaje ya rellenados.',
  upgrade_crypto_step_2:
    'Envía la transferencia. El mensaje es lo que la vincula a este dispositivo: no lo borres.',
  upgrade_crypto_step_3_add:
    'Se suman otros 30 días a tu fecha de vencimiento actual en ~1 minuto, en todos los gateways a la vez.',
  upgrade_crypto_step_3_unlock:
    'Este dispositivo se desbloquea automáticamente en ~1 minuto, en todos los gateways a la vez.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Paga por adelantado: </lead>envía un múltiplo del monto para sumar esa cantidad de meses de una vez — p. ej. {total} FLUX = {n} mes. Los meses extra se acumulan (hasta 24), así que puedes recargar cuando quieras.',
    many: '<lead>Paga por adelantado: </lead>envía un múltiplo del monto para sumar esa cantidad de meses de una vez — p. ej. {total} FLUX = {n} meses. Los meses extra se acumulan (hasta 24), así que puedes recargar cuando quieras.',
    other:
      '<lead>Paga por adelantado: </lead>envía un múltiplo del monto para sumar esa cantidad de meses de una vez — p. ej. {total} FLUX = {n} meses. Los meses extra se acumulan (hasta 24), así que puedes recargar cuando quieras.',
  },
  upgrade_crypto_note:
    'El pago se verifica en la blockchain de Flux y queda vinculado a la clave de este dispositivo: nunca vemos quién eres y no hay que crear ninguna cuenta. Mantén pulsado cualquier campo para copiarlo.',
  transfer_notice_title: 'Guarda tu clave de recuperación',
  transfer_notice_body:
    'Tu Premium pertenece a la identidad de este dispositivo. Con su clave de recuperación puedes recuperarlo tras reinstalar la app o en un teléfono nuevo. Un gestor de contraseñas es un buen lugar para guardarla.',
  transfer_notice_show_key: 'Mostrar clave de recuperación',
  transfer_notice_dismiss: 'Ahora no',
  settings_title: 'Ajustes',
  settings_done: 'Listo',
  settings_section_plan: 'Plan',
  settings_plan_manage_label: 'Gestionar tu plan Premium',
  settings_plan_upgrade_label: 'Mejorar a Premium',
  settings_plan_limited_upgrade: 'Limitado a 100 KB/s: toca para mejorar',
  settings_plan_limited: 'Limitado a 100 KB/s',
  settings_plan_active_until: {
    one: 'Activo hasta {date} · queda {n} día',
    many: 'Activo hasta {date} · quedan {n} días',
    other: 'Activo hasta {date} · quedan {n} días',
  },
  settings_plan_full_speed: 'Velocidad completa en todos los gateways',
  settings_section_connection: 'Conexión',
  settings_autoconnect_title: 'Conectar al abrir',
  settings_autoconnect_sub: 'Conectar automáticamente al abrir la app',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Bloquear todo el tráfico si la VPN se cae',
  settings_stealth_title: 'Modo Stealth',
  settings_stealth_sub: 'Camufla el tráfico de la VPN para sortear bloqueos. Más lento.',
  settings_diversity_title: 'Diversidad de nodos',
  settings_diversity_sub:
    'Obliga a que la entrada y la salida de multi-hop estén en redes distintas',
  settings_diversity_sub_locked:
    'Obliga a que la entrada y la salida de multi-hop estén en redes distintas. Desconecta para cambiarlo',
  settings_notif_title: 'Detalles en la notificación',
  settings_notif_sub: 'Mostrar la ruta conectada en la notificación permanente de la VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Tu identidad',
  settings_section_language: 'Idioma',
  settings_language_phone: 'Idioma del teléfono',
  settings_language_ios_sub: 'Cámbialo en Ajustes',
  settings_language_restart: 'Reinicia CumulusVPN para cambiar la dirección del diseño.',
  settings_section_privacy: 'Privacidad y soporte',
  settings_privacy_data_label: 'Qué datos recopila CumulusVPN y cómo se usan',
  settings_privacy_data: 'Qué datos recopilamos',
  settings_privacy_policy: 'Política de privacidad',
  settings_terms: 'Términos del servicio',
  settings_support: 'Soporte',
  settings_section_about: 'Acerca de',
  settings_version: 'Versión',
  settings_device_code: 'Código de dispositivo',
  settings_device_code_copy_label: 'Copiar código de dispositivo',
  settings_copy: 'Copiar',
  settings_copied: 'Copiado',
  settings_directory_key: 'Clave de confianza del directorio',
  settings_footer:
    'VPN WireGuard descentralizada sobre Flux Cloud. Sin registros; tu clave se queda en este dispositivo, en su copia de seguridad cifrada mientras esté activada y en cualquier clave de recuperación que guardes.',
  flux_powered_by_label: 'Powered by Flux — abre runonflux.com',
  dns_default: 'Predeterminado',
  dns_blurb_cloudflare: 'Rápido, sin filtrado',
  dns_blurb_google: 'Sin filtrado',
  dns_blurb_quad9: 'Bloquea sitios maliciosos conocidos',
  dns_blurb_dns4eu: 'Con sede en la UE, bloquea malware y phishing',
  dns_blurb_adguard: 'Bloquea anuncios y rastreadores',
  dns_blurb_family: 'Bloquea malware y contenido para adultos',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, predeterminado. {blurb}',
  dns_privacy_note:
    'Tus consultas DNS pasan por la VPN hasta el proveedor que elijas. Este ve la dirección del servidor VPN, nunca la tuya.',
  dns_reconnect_note: 'Al cambiarlo, la VPN se reconecta.',
  split_mode_off: 'Desactivado',
  split_mode_exclude: 'Excluir la lista',
  split_mode_include: 'Solo estos',
  split_premium_upsell:
    'El split tunneling es una función Premium: mejora tu plan para enrutar solo el tráfico que elijas.',
  split_warn_exclude_device:
    'El tráfico excluido sale de este dispositivo sin protección y muestra tu dirección IP real.',
  split_warn_include:
    'Solo los destinos listados están protegidos — todo lo demás muestra tu dirección IP real.',
  split_ios_kill_switch:
    'El kill switch envía todo el tráfico por la VPN, así que estas reglas no se aplican mientras está activado. Desactiva el kill switch para usar el split tunneling.',
  split_lan_label: 'Permitir acceso a la red local (impresoras, NAS, casting)',
  split_ios_no_apps:
    'Las reglas por app no están disponibles en iPhone ni iPad: Apple limita el enrutamiento VPN por app a los dispositivos gestionados por una organización. Las reglas de IP de abajo funcionan con normalidad.',
  split_app_remove_label: 'Eliminar la regla de la app {label}',
  split_exclude_app: 'Excluir una app…',
  split_add_app: 'Añadir una app…',
  split_cidr_placeholder: 'p. ej. 192.168.0.0/16 o 203.0.113.7',
  split_cidr_aria: 'Dirección IP o rango CIDR',
  split_add: 'Añadir',
  split_rules_none: 'Aún no hay reglas de IP: añade un rango arriba.',
  split_remove_aria: 'Eliminar la regla {value}',
  split_rules_apply_next: 'Las reglas se aplican la próxima vez que te conectes.',
  split_rules_apply_now: 'Las reglas se aplican al conectarte.',
  split_picker_title: 'Elegir una app',
  split_picker_done: 'Listo',
  split_picker_search: 'Buscar apps',
  split_picker_failed: 'No se pudo cargar la lista de apps.',
  split_picker_loading: 'Cargando apps…',
  split_picker_empty: 'Ninguna app coincide con tu búsqueda.',
  identity_welcome_back:
    'Hola de nuevo: esta identidad se ha restaurado desde la copia de seguridad.',
  identity_title: 'Copia de seguridad de la identidad',
  identity_backup_off:
    'Desactivada. Si borras la app, se borra esta identidad, salvo que hayas guardado la clave de recuperación.',
  identity_backup_cloud:
    'Con copia de seguridad en Google, cifrada de extremo a extremo con tu bloqueo de pantalla. Se recupera al reinstalar o al configurar un teléfono nuevo.',
  identity_backup_keychain:
    'Guardada en el Llavero de este iPhone, así que se recupera si borras y reinstalas la app.',
  identity_backup_device_android:
    'Se conserva en este teléfono entre reinstalaciones mientras la copia de seguridad de Google esté activada. Configura un bloqueo de pantalla para guardarla también en Google, cifrada de extremo a extremo.',
  identity_backup_unavailable:
    'No disponible en este teléfono (necesita los servicios de Google Play). Guarda tu clave de recuperación en su lugar.',
  identity_backup_paused: 'En pausa: la copia de seguridad contiene otra identidad (abajo).',
  identity_backup_unconfirmed:
    'No se pudo confirmar la copia de seguridad ahora. Se reintentará en el próximo inicio.',
  identity_other_warn:
    'La copia de seguridad contiene otra identidad ({other}). Si es la que pagaste, cámbiate a ella.',
  identity_other_warn_with_current:
    'La copia de seguridad contiene una identidad ({other}) distinta de la de este dispositivo ({current}). Si es la que pagaste, cámbiate a ella.',
  identity_switch_to_it: 'Cambiar a ella',
  identity_keep_this: 'Mantener esta',
  identity_show_key: 'Mostrar clave de recuperación',
  identity_hide_key: 'Ocultar clave de recuperación',
  identity_key_keep_private:
    'Quien tenga esta clave obtiene esta identidad y su Premium. Mantenla en privado: un gestor de contraseñas es un buen lugar. Restáurala en cualquier teléfono, tableta u ordenador; funciona mejor en un dispositivo a la vez, o en dispositivos conectados a países distintos.',
  identity_save_share: 'Guardar o compartir…',
  identity_restore_open: 'Restaurar desde una clave de recuperación',
  identity_restore_close: 'Cancelar restauración',
  identity_key_label: 'Clave de recuperación',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Restaurar',
  identity_restoring: 'Restaurando…',
  identity_cancel: 'Cancelar',
  identity_off_title: '¿Desactivar la copia de seguridad?',
  identity_off_body:
    'Esto borra la copia de seguridad. Si después borras la app, esta identidad (y el Premium que tenga) no se podrá recuperar salvo que hayas guardado la clave de recuperación.',
  identity_off_action: 'Desactivar',
  identity_restore_title: '¿Restaurar esta identidad?',
  identity_restore_body: 'Este dispositivo pasa a la identidad {next} y la VPN se desconecta.',
  identity_restore_body_with_current:
    'Este dispositivo pasa a la identidad {next} y la VPN se desconecta. El Premium pagado para la identidad actual ({current}) se queda con ella: si tiene, guarda antes su clave de recuperación.',
  identity_restored_ok: 'Restaurada. El Premium de esta identidad aparecerá en menos de un minuto.',
  identity_switch_title: '¿Cambiar de identidad?',
  identity_switch_body:
    'Este dispositivo pasa a la identidad de la copia de seguridad, {other}, y la VPN se desconecta.',
  identity_switch_body_with_current:
    'Este dispositivo pasa a la identidad de la copia de seguridad, {other}, y la VPN se desconecta. Si la actual ({current}) tiene Premium, guarda antes su clave de recuperación.',
  identity_switch_action: 'Cambiar',
  identity_switched_ok: 'Hecho. El Premium de esta identidad aparecerá en menos de un minuto.',
  identity_replace_title: '¿Reemplazar la copia de seguridad?',
  identity_replace_body:
    'La identidad {other} dejará de tener copia de seguridad. El Premium que tenga se perderá, salvo que tengas su clave de recuperación.',
  identity_replace_action: 'Reemplazar',
  identity_replaced_ok: 'Esta identidad es ahora la de la copia de seguridad.',
  disclosure_title: 'Antes de conectarte',
  disclosure_done: 'Listo',
  disclosure_lede:
    'CumulusVPN es una VPN descentralizada. Aquí tienes exactamente qué se recopila y cómo se usa, de forma completa, antes de que uses el servicio.',
  disclosure_collect_title: 'Qué recopilamos',
  disclosure_collect_1: 'Ningún registro de actividad, tráfico, DNS ni conexiones. Nunca.',
  disclosure_collect_2:
    'No se necesita cuenta, correo electrónico ni número de teléfono: tu identidad es solo una clave.',
  disclosure_collect_3:
    'Esta app no incluye SDK de analítica, publicidad ni seguimiento de terceros.',
  disclosure_device_title: 'Qué se queda en este dispositivo',
  disclosure_device_1:
    'Tu par de claves WireGuard se genera en este dispositivo. La clave privada nunca se envía a nosotros ni a ningún gateway.',
  disclosure_device_backup_ios:
    'Se guarda una copia de la clave en el Llavero de este iPhone, así que si borras y reinstalas la app conservas tu identidad y tu plan. Puedes desactivarlo en Ajustes.',
  disclosure_device_backup_android:
    'Se hace una copia de seguridad de la clave en Block Store de Google, cifrada de extremo a extremo con tu bloqueo de pantalla (ni Google ni nosotros podemos leerla), así que al reinstalar o pasar a un teléfono nuevo conservas tu identidad y tu plan. Puedes desactivarlo en Ajustes.',
  disclosure_device_3:
    'Tus preferencias, países favoritos y una lista de gateways en caché se guardan solo en el dispositivo.',
  disclosure_gateway_title: 'Lo que un gateway ve necesariamente',
  disclosure_gateway_1:
    'Tu dirección IP y los paquetes cifrados: es inevitable, así es como el tráfico llega hasta ti.',
  disclosure_gateway_2: 'Solo se usa para mantener tu sesión y no se conserva cuando esta termina.',
  disclosure_gateway_3:
    'Los gateways los gestionan operadores independientes de nodos Flux, no nosotros.',
  disclosure_plan_title: 'Tu plan',
  disclosure_plan_1:
    'Premium es opcional. Si te suscribes en la app, el pago lo gestiona por completo tu tienda de apps: nunca vemos tu tarjeta ni tu identidad, solo la confirmación que desbloquea el Premium.',
  disclosure_plan_2:
    'Tu plan se comprueba solo con tu clave pública: sin cuenta, sin correo, sin guardar datos personales.',
  disclosure_privacy_link: 'Leer la política de privacidad completa',
  disclosure_continue: 'Continuar',
  disclosure_continue_label: 'Continuar a CumulusVPN',
};

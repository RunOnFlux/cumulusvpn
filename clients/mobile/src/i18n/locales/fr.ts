/**
 * Français (French).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const fr: Catalog = {
  common_loading: 'Chargement…',
  boot_connecting: 'Connexion au réseau décentralisé Flux…',
  error_connect_failed: 'Connexion impossible.',
  error_boot_failed: 'Impossible de charger les emplacements. Vérifiez votre connexion Internet.',
  error_disconnect_failed: 'Déconnexion impossible.',
  error_purchase_failed: 'L’achat n’a pas abouti.',
  error_restore_failed: 'Impossible de restaurer votre achat.',
  error_identity_failed: 'Impossible de changer d’identité.',
  error_identity_replace_failed: 'Impossible de remplacer la sauvegarde.',
  error_split_invalid: 'Adresse IP ou plage CIDR invalide.',
  error_killswitch_blocked:
    'Le kill switch est activé : tout le trafic Internet est bloqué jusqu’à la reconnexion du VPN. Déconnectez-vous pour le désactiver.',
  error_connect_timeout: 'Délai de connexion dépassé. Essayez un autre emplacement.',
  error_vpn_permission: 'L’autorisation VPN est nécessaire pour se connecter.',
  error_no_gateways: 'Aucune passerelle joignable',
  error_chain_none_connected: 'Essais : {chain} — aucune connexion. Essayez un autre emplacement.',
  error_route_balanced_mismatch:
    'Le mode équilibré garde les deux sauts dans un même pays, mais l’entrée et la sortie sont réglées sur des pays différents. Alignez-les, ou mettez l’un des deux sur Auto.',
  error_route_cross_same:
    'Le mode inter-juridictions exige deux pays différents, mais l’entrée et la sortie sont identiques. Changez-en un, ou mettez-le sur Auto.',
  error_route_no_city_route_diverse:
    'Aucune route entre ces villes. Choisissez une autre ville, sélectionnez plutôt le pays entier, ou désactivez la Diversité des nœuds dans les Réglages.',
  error_route_no_city_route:
    'Aucune route entre ces villes — elles partagent peut-être le seul nœud disponible. Choisissez une autre ville, ou sélectionnez plutôt le pays entier.',
  error_route_no_distinct_network:
    'Aucune route sur des réseaux distincts. Désactivez la Diversité des nœuds dans les Réglages, ou choisissez d’autres pays d’entrée et de sortie.',
  error_multihop_no_exit: 'Le multi-hop nécessite une passerelle de sortie distincte',
  error_identity_unreadable: 'Impossible de lire l’identité sauvegardée. Réessayez.',
  error_key_checksum:
    'Cette clé contient une faute de frappe. Vérifiez-la caractère par caractère.',
  error_key_version:
    'Cette clé provient d’une version plus récente de CumulusVPN. Mettez l’app à jour, puis réessayez.',
  error_key_invalid: 'Cela ne ressemble pas à une clé de récupération CumulusVPN.',
  error_identity_same: 'C’est déjà l’identité de cet appareil.',
  error_purchase_unverified:
    'Impossible de vérifier l’achat. Une nouvelle tentative aura lieu automatiquement.',
  error_activation_unreachable:
    'Impossible de joindre le service d’activation. Votre achat est en sécurité ; nous réessaierons.',
  error_store_unavailable: 'Store indisponible pour le moment. Veuillez réessayer plus tard.',
  error_activation_snag:
    'L’activation a rencontré un souci — nous réessayons automatiquement ; le premium apparaîtra sous peu.',
  error_no_subscription: 'Aucun abonnement trouvé sur ce compte du store.',
  error_transfer_failed: 'Impossible de transférer l’abonnement. Veuillez réessayer plus tard.',
  error_transfer_recent:
    'Cet abonnement a été transféré récemment. Il pourra l’être à nouveau le {date}.',
  common_node_count: {
    one: '{n} nœud',
    other: '{n} nœuds',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Excellent',
  quality_good: 'Bon',
  quality_fair: 'Moyen',
  quality_busy: 'Chargé',
  quality_untested: 'Non testé',
  orb_connected: 'Connecté',
  orb_connecting: 'Connexion…',
  orb_reconnecting: 'Reconnexion…',
  orb_disconnecting: 'Déconnexion…',
  orb_retry: 'Touchez pour réessayer',
  orb_tap_to_connect: 'Touchez pour vous connecter',
  tier_premium: 'PREMIUM',
  tier_free: 'GRATUIT · 100 KB/s',
  connect_tier_view_plan: 'Voir votre formule',
  connect_tier_upgrade: 'Passer en Premium',
  connect_route_entry: 'Entrée {city} · {ip}',
  connect_route_exit: 'Sortie {city} · {ip}',
  connect_protected: 'Protégé',
  connect_protected_for: 'Protégé · {elapsed}',
  connect_split_on: 'Split tunneling activé',
  connect_finding_servers: 'Recherche des serveurs les plus rapides…',
  connect_not_connected: 'Non connecté',
  connect_stat_download: 'Réception',
  connect_stat_upload: 'Envoi',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Données utilisées ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Mise à jour des serveurs depuis le réseau Flux…',
  connect_location_auto: 'Automatique',
  connect_location_choose: 'Choisir un emplacement',
  connect_location_tap_to_pick: 'Touchez pour choisir un pays',
  connect_location_nearest: 'Le plus proche : {country}',
  connect_location_summary: '{head} · {ping} ms · charge {load} % · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Déconnexion…',
  connect_btn_connecting: 'Connexion…',
  connect_btn_disconnect: 'Se déconnecter',
  connect_btn_reconnect: 'Se reconnecter',
  connect_btn_connect: 'Se connecter',
  connect_mode_fast: 'Rapide',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Équilibré — même pays',
  connect_mh_balanced_sub: 'Entrée ≠ sortie, une juridiction · ~1,3–1,6× le ping',
  connect_mh_max_title: 'Confidentialité max. — inter-juridictions',
  connect_mh_max_sub: 'Deux pays, deux opérateurs · ping le plus élevé',
  connect_hop_entry: 'Entrée · voit votre IP',
  connect_hop_exit: 'Sortie · voit votre destination',
  connect_hop_auto: 'Auto',
  connect_mh_tradeoff:
    'Plus lent — comptez environ 2× le ping et un débit de pointe plus faible. En échange, aucun serveur ne voit à la fois qui vous êtes et où vous allez.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Bloque tout le trafic si le VPN se coupe',
  connect_ks_sub_on: 'Activé — bloque tout le trafic si le VPN se coupe',
  connect_ks_sub_on_android:
    'Activé — bloque tout le trafic si le VPN se coupe. Activez aussi « Bloquer les connexions sans VPN » pour rester protégé quand l’app est fermée',
  connect_ks_open_settings: 'Ouvrir les réglages VPN ›',
  connect_blocked_title: 'Internet bloqué par le kill switch',
  connect_blocked_sub:
    'La connexion VPN a été perdue. Rien n’est envoyé hors du VPN pendant que CumulusVPN tente de se reconnecter.',
  connect_blocked_disconnect: 'Se déconnecter et couper le VPN ›',
  connect_upsell:
    'Gratuit · 100 KB/s — <accent>Passez en Premium pour la pleine vitesse ›</accent>',
  connect_duration_hours: '{h} h {m} min',
  connect_duration_minutes: '{m} min {s} s',
  connect_duration_seconds: '{s} s',
  picker_title: 'Choisir un emplacement',
  picker_done: 'Terminé',
  picker_retest: '↻ Retester',
  picker_search_placeholder: 'Rechercher parmi {n} pays…',
  picker_auto_title: 'Automatique',
  picker_auto_sub: 'Choisir pour moi le nœud le plus proche et le moins chargé',
  picker_empty: 'Aucune passerelle joignable — tirez pour actualiser.',
  picker_pin: 'Épingler',
  picker_unpin: 'Désépingler',
  picker_city_count: {
    one: '{n} ville',
    many: '{n} villes',
    other: '{n} villes',
  },
  picker_any_city: 'N’importe quelle ville',
  picker_any_city_in: 'N’importe quelle ville ({country})',
  picker_whole_country: 'Pays entier · le meilleur de {nodes}',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · charge {load} %',
  upgrade_title_plan: 'Votre formule',
  upgrade_title_upgrade: 'Passer en Premium',
  upgrade_done: 'Terminé',
  upgrade_current_tier: 'Formule actuelle',
  upgrade_free_copy:
    'La formule gratuite est limitée à 100 KB/s. Premium débloque la pleine vitesse sur toutes les passerelles — sans compte.',
  upgrade_status_active: 'Actif',
  upgrade_days_left: {
    one: 'jour restant',
    many: 'jours restants',
    other: 'jours restants',
  },
  upgrade_active_until: 'Actif jusqu’au {date}',
  upgrade_full_speed_everywhere: 'Pleine vitesse sur tous les serveurs.',
  upgrade_perk_full_speed: '✓ Pleine vitesse',
  upgrade_perk_every_server: '✓ Tous les serveurs',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Payé une fois — ajoutez du temps ci-dessous quand vous voulez ; il s’ajoute à votre date de fin.',
  upgrade_paid_once: 'Payé une fois — reste actif jusqu’à la date ci-dessus.',
  upgrade_iap_checking: 'Vérification de votre abonnement…',
  upgrade_iap_renews: 'Renouvellement automatique',
  upgrade_iap_cancelled_until: 'Résilié — le premium reste actif jusqu’au {date}',
  upgrade_iap_cancelled_until_period_end:
    'Résilié — le premium reste actif jusqu’à la fin de la période payée',
  upgrade_iap_manage: 'Gérer',
  upgrade_iap_resubscribe: 'Se réabonner',
  upgrade_iap_done:
    'Abonné — cet appareil profite désormais de la pleine vitesse sur tous les serveurs. Gérez ou résiliez à tout moment depuis votre compte du store.',
  upgrade_iap_section_renew: 'Renouveler automatiquement',
  upgrade_iap_section_subscribe: 'S’abonner',
  upgrade_iap_renew_note:
    'Votre premium a été payé une fois. Abonnez-vous pour qu’il continue automatiquement — chaque paiement ajoute sa durée à votre date de fin actuelle, vous ne perdez donc rien de ce que vous avez déjà payé.',
  upgrade_iap_loading: 'Chargement des formules…',
  upgrade_iap_activating:
    'Activation sur le réseau décentralisé… cet appareil profitera de la pleine vitesse sur tous les serveurs d’ici une minute. Vous pouvez quitter cet écran.',
  upgrade_iap_pending_store:
    'En attente de l’approbation de votre paiement par le store. Le premium s’activera automatiquement dès qu’il sera finalisé.',
  upgrade_iap_plan_monthly: 'Mensuel',
  upgrade_iap_plan_annual: 'Annuel',
  upgrade_iap_unit_month: '/ mois',
  upgrade_iap_unit_year: '/ an',
  upgrade_iap_save_badge: 'Économisez {pct} %',
  upgrade_iap_btn_subscribe: 'S’abonner',
  upgrade_iap_btn_opening: 'Ouverture du store…',
  upgrade_iap_note:
    'Renouvellement automatique jusqu’à résiliation ; résiliez à tout moment depuis votre compte du store. Le paiement est géré par le store — nous ne voyons jamais votre carte. Votre Premium appartient à la clé de cet appareil, pas à un seul appareil : enregistrez votre clé de récupération (Réglages) pour le restaurer sur n’importe quel téléphone, tablette ou ordinateur — elle fonctionne mieux sur un seul appareil à la fois.',
  upgrade_iap_restore: 'Restaurer les achats',
  upgrade_iap_manage_subscription: 'Gérer l’abonnement',
  upgrade_iap_privacy: 'Politique de confidentialité',
  upgrade_iap_terms: 'Conditions d’utilisation',
  upgrade_iap_transfer_copy:
    'Votre compte du store a un abonnement CumulusVPN qui appartient à une autre identité — cet appareil avant sa réinstallation, ou un autre téléphone. Le transférer sur cet appareil ?',
  upgrade_iap_transfer_note:
    'Le reste de la période en cours et tous les renouvellements débloqueront alors cet appareil. L’autre identité garde le premium jusqu’à la fin de sa période en cours. Un abonnement peut être transféré une fois tous les 30 jours.',
  upgrade_iap_transfer_btn: 'Le transférer ici',
  upgrade_iap_transfer_dismiss: 'Plus tard',
  upgrade_iap_offer_ios: 'Vous avez un code d’offre App Store ?',
  upgrade_iap_offer_android: 'Vous avez un code promo Google Play ?',
  upgrade_iap_offer_redeem: 'L’utiliser',
  upgrade_voucher_title: 'Utiliser un code',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Utiliser',
  upgrade_voucher_btn_checking: 'Vérification…',
  upgrade_voucher_activating: {
    one: '{n} jour de Premium est en cours d’activation sur le réseau décentralisé — il se débloque sur toutes les passerelles d’ici une minute.',
    many: '{n} jours de Premium sont en cours d’activation sur le réseau décentralisé — ils se débloquent sur toutes les passerelles d’ici une minute.',
    other:
      '{n} jours de Premium sont en cours d’activation sur le réseau décentralisé — ils se débloquent sur toutes les passerelles d’ici une minute.',
  },
  upgrade_voucher_error_discount:
    'C’est un code de réduction pour paiement par carte — appliquez-le lors du paiement sur cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Ce code a expiré.',
  upgrade_voucher_error_exhausted: 'Ce code a déjà été entièrement utilisé.',
  upgrade_voucher_error_already_redeemed: 'Cet appareil a déjà utilisé ce code.',
  upgrade_voucher_error_unavailable:
    'L’utilisation des codes est momentanément indisponible — réessayez dans quelques minutes.',
  upgrade_voucher_error_invalid:
    "Ce code n'est pas valide. Vérifiez les fautes de frappe et réessayez.",
  upgrade_web_title: 'Payer sur le site',
  upgrade_web_copy:
    'En FLUX ou par carte, avec cet appareil déjà renseigné — le premium se débloque ici automatiquement.',
  upgrade_web_btn_checkout: 'Ouvrir le paiement',
  upgrade_crypto_free_copy:
    'La formule gratuite est limitée à 100 KB/s. Premium débloque la pleine vitesse sur toutes les passerelles — sans compte, payé une fois en FLUX pour 30 jours.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 jours</unit>',
  upgrade_crypto_title_add: 'Ajouter du temps',
  upgrade_crypto_title_pay: 'Payer en FLUX',
  upgrade_crypto_qr_label: 'QR code de paiement',
  upgrade_crypto_scan_caption: 'Scannez avec Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Ouvrir dans le wallet →',
  upgrade_crypto_error_no_wallet:
    'Aucun wallet FLUX trouvé. Installez Zelcore ou SSP Wallet, ou scannez le QR / copiez les informations ci-dessous.',
  upgrade_crypto_field_amount: 'Montant',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Adresse de paiement',
  upgrade_crypto_field_memo: 'Message (obligatoire)',
  upgrade_crypto_how_title: 'Comment ça marche',
  upgrade_crypto_step_1:
    'Touchez « Ouvrir dans le wallet » (ou scannez le QR) — votre wallet FLUX s’ouvre avec le montant, l’adresse et le message préremplis.',
  upgrade_crypto_step_2:
    'Envoyez le virement. C’est le message qui le relie à cet appareil — ne le supprimez pas.',
  upgrade_crypto_step_3_add:
    '30 jours de plus s’ajoutent à votre date d’expiration actuelle en ~1 minute, sur toutes les passerelles à la fois.',
  upgrade_crypto_step_3_unlock:
    'Cet appareil se débloque automatiquement en ~1 minute, sur toutes les passerelles à la fois.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Payez à l’avance : </lead>envoyez un multiple du montant pour ajouter autant de mois d’un coup — p. ex. {total} FLUX = {n} mois. Les mois supplémentaires se cumulent (jusqu’à 24), vous pouvez donc recharger à tout moment.',
    many: '<lead>Payez à l’avance : </lead>envoyez un multiple du montant pour ajouter autant de mois d’un coup — p. ex. {total} FLUX = {n} mois. Les mois supplémentaires se cumulent (jusqu’à 24), vous pouvez donc recharger à tout moment.',
    other:
      '<lead>Payez à l’avance : </lead>envoyez un multiple du montant pour ajouter autant de mois d’un coup — p. ex. {total} FLUX = {n} mois. Les mois supplémentaires se cumulent (jusqu’à 24), vous pouvez donc recharger à tout moment.',
  },
  upgrade_crypto_note:
    'Le paiement est vérifié sur la blockchain Flux et lié à la clé de cet appareil — nous ne voyons jamais qui vous êtes, et il n’y a aucun compte à créer. Appuyez longuement sur un champ pour le copier.',
  transfer_notice_title: 'Enregistrez votre clé de récupération',
  transfer_notice_body:
    'Votre Premium appartient à l’identité de cet appareil. Grâce à sa clé de récupération, vous pouvez le retrouver après une réinstallation de l’app ou sur un nouveau téléphone. Un gestionnaire de mots de passe est un bon endroit pour la conserver.',
  transfer_notice_show_key: 'Afficher la clé de récupération',
  transfer_notice_dismiss: 'Plus tard',
  settings_title: 'Réglages',
  settings_done: 'Terminé',
  settings_section_plan: 'Formule',
  settings_plan_manage_label: 'Gérer votre formule Premium',
  settings_plan_upgrade_label: 'Passer en Premium',
  settings_plan_limited_upgrade: 'Limité à 100 KB/s — touchez pour passer en premium',
  settings_plan_limited: 'Limité à 100 KB/s',
  settings_plan_active_until: {
    one: 'Actif jusqu’au {date} · {n} jour restant',
    many: 'Actif jusqu’au {date} · {n} jours restants',
    other: 'Actif jusqu’au {date} · {n} jours restants',
  },
  settings_plan_full_speed: 'Pleine vitesse sur toutes les passerelles',
  settings_section_connection: 'Connexion',
  settings_autoconnect_title: 'Connexion au lancement',
  settings_autoconnect_sub: 'Se connecter automatiquement à l’ouverture de l’app',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Bloquer tout le trafic si le VPN se coupe',
  settings_stealth_title: 'Mode Stealth',
  settings_stealth_sub: 'Masque le trafic VPN pour passer les blocages. Plus lent.',
  settings_diversity_title: 'Diversité des nœuds',
  settings_diversity_sub: 'Placer l’entrée et la sortie multi-hop sur des réseaux différents',
  settings_diversity_sub_locked:
    'Placer l’entrée et la sortie multi-hop sur des réseaux différents — déconnectez-vous pour modifier',
  settings_notif_title: 'Détails de la notification',
  settings_notif_sub: 'Afficher la route connectée dans la notification permanente du VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Votre identité',
  settings_section_language: 'Langue',
  settings_language_phone: 'Langue du téléphone',
  settings_language_ios_sub: 'Modifiez-la dans Réglages',
  settings_language_restart: 'Redémarrez CumulusVPN pour changer le sens de l’affichage.',
  settings_section_privacy: 'Confidentialité et assistance',
  settings_privacy_data_label:
    'Quelles données CumulusVPN collecte et comment elles sont utilisées',
  settings_privacy_data: 'Données collectées',
  settings_privacy_policy: 'Politique de confidentialité',
  settings_terms: 'Conditions d’utilisation',
  settings_support: 'Assistance',
  settings_section_about: 'À propos',
  settings_version: 'Version',
  settings_device_code: 'Code d’appareil',
  settings_device_code_copy_label: 'Copier le code de l’appareil',
  settings_copy: 'Copier',
  settings_copied: 'Copié',
  settings_directory_key: 'Clé de confiance de l’annuaire',
  settings_footer:
    'VPN WireGuard décentralisé sur Flux Cloud. Sans journaux ; votre clé reste sur cet appareil, dans sa sauvegarde chiffrée tant qu’elle est activée, et dans toute clé de récupération que vous enregistrez.',
  flux_powered_by_label: 'Powered by Flux — ouvre runonflux.com',
  dns_default: 'Par défaut',
  dns_blurb_cloudflare: 'Rapide, sans filtrage',
  dns_blurb_google: 'Sans filtrage',
  dns_blurb_quad9: 'Bloque les sites malveillants connus',
  dns_blurb_dns4eu: 'Basé dans l’UE, bloque les logiciels malveillants et l’hameçonnage',
  dns_blurb_adguard: 'Bloque les publicités et les traqueurs',
  dns_blurb_family: 'Bloque les logiciels malveillants et les contenus pour adultes',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, par défaut. {blurb}',
  dns_privacy_note:
    'Vos requêtes DNS passent par le VPN jusqu’au fournisseur choisi. Il voit l’adresse du serveur VPN, jamais la vôtre.',
  dns_reconnect_note: 'Le modifier reconnecte le VPN.',
  split_mode_off: 'Désactivé',
  split_mode_exclude: 'Exclure la liste',
  split_mode_include: 'Uniquement celles-ci',
  split_premium_upsell:
    'Le split tunneling est une fonction Premium — passez en premium pour ne router que le trafic de votre choix.',
  split_warn_exclude_device:
    'Le trafic exclu quitte cet appareil sans protection et révèle votre véritable adresse IP.',
  split_warn_include:
    'Seules les destinations listées sont protégées — tout le reste révèle votre véritable adresse IP.',
  split_ios_kill_switch:
    'Le kill switch fait passer tout le trafic par le VPN, ces règles ne s’appliquent donc pas tant qu’il est activé. Désactivez le kill switch pour utiliser le split tunneling.',
  split_lan_label: 'Autoriser l’accès au réseau local (imprimantes, NAS, diffusion)',
  split_ios_no_apps:
    'Les règles par app ne sont pas disponibles sur iPhone et iPad — Apple réserve le routage VPN par app aux appareils gérés par une organisation. Les règles IP ci-dessous fonctionnent normalement.',
  split_app_remove_label: 'Supprimer la règle de l’app {label}',
  split_exclude_app: 'Exclure une app…',
  split_add_app: 'Ajouter une app…',
  split_cidr_placeholder: 'ex. 192.168.0.0/16 ou 203.0.113.7',
  split_cidr_aria: 'Adresse IP ou plage CIDR',
  split_add: 'Ajouter',
  split_rules_none: 'Aucune règle IP pour l’instant — ajoutez une plage ci-dessus.',
  split_remove_aria: 'Supprimer la règle {value}',
  split_rules_apply_next: 'Les règles s’appliqueront à votre prochaine connexion.',
  split_rules_apply_now: 'Les règles s’appliquent à la connexion.',
  split_picker_title: 'Choisir une app',
  split_picker_done: 'Terminé',
  split_picker_search: 'Rechercher des apps',
  split_picker_failed: 'Impossible de charger la liste des apps.',
  split_picker_loading: 'Chargement des apps…',
  split_picker_empty: 'Aucune app ne correspond à votre recherche.',
  identity_welcome_back: 'Bon retour — cette identité a été restaurée depuis la sauvegarde.',
  identity_title: 'Sauvegarder l’identité',
  identity_backup_off:
    'Désactivée. Supprimer l’app supprime cette identité, sauf si vous avez enregistré la clé de récupération.',
  identity_backup_cloud:
    'Sauvegardée chez Google, chiffrée de bout en bout avec votre verrouillage d’écran. Une réinstallation ou un nouveau téléphone la récupère.',
  identity_backup_keychain:
    'Conservée dans le trousseau de cet iPhone : supprimer puis réinstaller l’app la récupère.',
  identity_backup_device_android:
    'Conservée sur ce téléphone en cas de réinstallation tant que la sauvegarde Google est activée. Définissez un verrouillage d’écran pour la sauvegarder aussi chez Google, chiffrée de bout en bout.',
  identity_backup_unavailable:
    'Indisponible sur ce téléphone (les services Google Play sont nécessaires). Enregistrez plutôt votre clé de récupération.',
  identity_backup_paused: 'En pause : la sauvegarde contient une autre identité (ci-dessous).',
  identity_backup_unconfirmed:
    'Impossible de confirmer la sauvegarde pour le moment. Nouvelle tentative au prochain lancement.',
  identity_other_warn:
    'La sauvegarde contient une autre identité ({other}). Si c’est celle pour laquelle vous avez payé, passez-y.',
  identity_other_warn_with_current:
    'La sauvegarde contient une identité ({other}) différente de celle de cet appareil ({current}). Si c’est celle pour laquelle vous avez payé, passez-y.',
  identity_switch_to_it: 'Y passer',
  identity_keep_this: 'Garder celle-ci',
  identity_show_key: 'Afficher la clé de récupération',
  identity_hide_key: 'Masquer la clé de récupération',
  identity_key_keep_private:
    'Quiconque possède cette clé obtient cette identité et son Premium. Gardez-la secrète — un gestionnaire de mots de passe est un bon endroit. Restaurez-la sur n’importe quel téléphone, tablette ou ordinateur ; elle fonctionne mieux sur un seul appareil à la fois, ou sur des appareils connectés à des pays différents.',
  identity_save_share: 'Enregistrer ou partager…',
  identity_restore_open: 'Restaurer depuis une clé de récupération',
  identity_restore_close: 'Annuler la restauration',
  identity_key_label: 'Clé de récupération',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Restaurer',
  identity_restoring: 'Restauration…',
  identity_cancel: 'Annuler',
  identity_off_title: 'Désactiver la sauvegarde ?',
  identity_off_body:
    'La sauvegarde sera supprimée. Si vous supprimez ensuite l’app, cette identité — et le premium associé — ne pourra pas être récupérée, sauf si vous avez enregistré la clé de récupération.',
  identity_off_action: 'Désactiver',
  identity_restore_title: 'Restaurer cette identité ?',
  identity_restore_body: 'Cet appareil passe à l’identité {next} et le VPN se déconnecte.',
  identity_restore_body_with_current:
    'Cet appareil passe à l’identité {next} et le VPN se déconnecte. Le premium payé pour l’identité actuelle ({current}) reste avec elle — enregistrez d’abord sa clé de récupération si elle en a.',
  identity_restored_ok: 'Restaurée. Le premium de cette identité s’affiche d’ici une minute.',
  identity_switch_title: 'Changer d’identité ?',
  identity_switch_body:
    'Cet appareil passe à l’identité sauvegardée {other} et le VPN se déconnecte.',
  identity_switch_body_with_current:
    'Cet appareil passe à l’identité sauvegardée {other} et le VPN se déconnecte. Enregistrez d’abord la clé de récupération de l’identité actuelle ({current}) si elle a du premium.',
  identity_switch_action: 'Changer',
  identity_switched_ok: 'C’est fait. Le premium de cette identité s’affiche d’ici une minute.',
  identity_replace_title: 'Remplacer la sauvegarde ?',
  identity_replace_body:
    'L’identité sauvegardée {other} ne sera plus sauvegardée. Son éventuel premium sera perdu, sauf si vous avez sa clé de récupération.',
  identity_replace_action: 'Remplacer',
  identity_replaced_ok: 'Cette identité est désormais celle sauvegardée.',
  disclosure_title: 'Avant de vous connecter',
  disclosure_done: 'Terminé',
  disclosure_lede:
    'CumulusVPN est un VPN décentralisé. Voici précisément ce qui est collecté et comment c’est utilisé — en intégralité, avant que vous utilisiez le service.',
  disclosure_collect_title: 'Ce que nous collectons',
  disclosure_collect_1: 'Aucun journal d’activité, de trafic, de DNS ou de connexion. Jamais.',
  disclosure_collect_2:
    'Aucun compte, adresse e-mail ou numéro de téléphone requis — votre identité n’est qu’une clé.',
  disclosure_collect_3:
    'Aucun SDK tiers d’analyse, de publicité ou de pistage n’est intégré à cette app.',
  disclosure_device_title: 'Ce qui reste sur cet appareil',
  disclosure_device_1:
    'Votre paire de clés WireGuard est générée sur cet appareil. La clé privée n’est jamais envoyée, ni à nous ni à aucune passerelle.',
  disclosure_device_backup_ios:
    'Une copie de la clé est conservée dans le trousseau de cet iPhone : supprimer puis réinstaller l’app conserve votre identité et votre formule. Vous pouvez désactiver cela dans les Réglages.',
  disclosure_device_backup_android:
    'Une copie de la clé est sauvegardée dans Block Store de Google — chiffrée de bout en bout avec votre verrouillage d’écran, ni Google ni nous ne pouvons donc la lire — pour qu’une réinstallation ou un nouveau téléphone conserve votre identité et votre formule. Vous pouvez désactiver cela dans les Réglages.',
  disclosure_device_3:
    'Vos préférences, vos pays favoris et une liste de passerelles en cache sont stockés uniquement en local.',
  disclosure_gateway_title: 'Ce qu’une passerelle voit forcément',
  disclosure_gateway_1:
    'Votre adresse IP et des paquets chiffrés — c’est inévitable, c’est ainsi que le trafic vous parvient.',
  disclosure_gateway_2:
    'Elle ne s’en sert que pour acheminer votre session et ne les conserve pas une fois la session terminée.',
  disclosure_gateway_3:
    'Les passerelles sont gérées par des opérateurs de nœuds Flux indépendants, pas par nous.',
  disclosure_plan_title: 'Votre formule',
  disclosure_plan_1:
    'Premium est facultatif. Si vous vous abonnez dans l’app, le paiement est entièrement géré par votre store — nous ne voyons jamais votre carte ni votre identité, seulement la confirmation qui débloque le premium.',
  disclosure_plan_2:
    'Votre formule est vérifiée à partir de votre seule clé publique — sans compte, sans e-mail, sans aucune donnée personnelle stockée.',
  disclosure_privacy_link: 'Lire la politique de confidentialité complète',
  disclosure_continue: 'Continuer',
  disclosure_continue_label: 'Continuer vers CumulusVPN',
};

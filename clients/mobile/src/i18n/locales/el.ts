/**
 * Ελληνικά (Greek).
 * AI-translated 2026-12-08, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';

export const el: Catalog = {
  common_loading: 'Φόρτωση…',
  boot_connecting: 'Σύνδεση στο αποκεντρωμένο δίκτυο Flux…',
  error_connect_failed: 'Η σύνδεση απέτυχε.',
  error_boot_failed:
    'Δεν ήταν δυνατή η φόρτωση των τοποθεσιών. Έλεγξε τη σύνδεσή σου στο διαδίκτυο.',
  error_disconnect_failed: 'Η αποσύνδεση απέτυχε.',
  error_purchase_failed: 'Η αγορά δεν ολοκληρώθηκε.',
  error_restore_failed: 'Δεν ήταν δυνατή η επαναφορά της αγοράς σου.',
  error_identity_failed: 'Δεν ήταν δυνατή η αλλαγή ταυτότητας.',
  error_identity_replace_failed: 'Δεν ήταν δυνατή η αντικατάσταση του αντιγράφου ασφαλείας.',
  error_split_invalid: 'Μη έγκυρη διεύθυνση IP ή εύρος CIDR.',
  error_killswitch_blocked:
    'Το kill switch είναι ενεργό: όλη η κίνηση στο διαδίκτυο μπλοκάρεται μέχρι να επανασυνδεθεί το VPN. Αποσυνδέσου για να το απενεργοποιήσεις.',
  error_connect_timeout: 'Λήξη χρονικού ορίου σύνδεσης. Δοκίμασε άλλη τοποθεσία.',
  error_vpn_permission: 'Για τη σύνδεση απαιτείται άδεια VPN.',
  error_no_gateways: 'Καμία πύλη δεν είναι προσβάσιμη',
  error_chain_none_connected:
    'Δοκιμάστηκαν {chain} — καμία δεν συνδέθηκε. Δοκίμασε άλλη τοποθεσία.',
  error_route_balanced_mismatch:
    'Το Ισορροπημένο κρατά και τα δύο άλματα σε μία χώρα, αλλά η είσοδος και η έξοδος έχουν οριστεί σε διαφορετικές χώρες. Επίλεξε την ίδια χώρα ή όρισε μία από τις δύο σε Αυτόματο.',
  error_route_cross_same:
    'Το Μεταξύ δικαιοδοσιών χρειάζεται δύο διαφορετικές χώρες, αλλά η είσοδος και η έξοδος είναι στην ίδια χώρα. Άλλαξε τη μία ή όρισέ τη σε Αυτόματο.',
  error_route_no_city_route_diverse:
    'Δεν υπάρχει διαδρομή μεταξύ αυτών των πόλεων. Διάλεξε άλλη πόλη, επίλεξε ολόκληρη τη χώρα ή απενεργοποίησε την Ποικιλομορφία κόμβων στις Ρυθμίσεις.',
  error_route_no_city_route:
    'Δεν υπάρχει διαδρομή μεταξύ αυτών των πόλεων — ίσως μοιράζονται τον μοναδικό διαθέσιμο κόμβο. Διάλεξε άλλη πόλη ή επίλεξε ολόκληρη τη χώρα.',
  error_route_no_distinct_network:
    'Δεν υπάρχει διαδρομή μέσω διαφορετικών δικτύων. Απενεργοποίησε την Ποικιλομορφία κόμβων στις Ρυθμίσεις ή διάλεξε άλλες χώρες εισόδου/εξόδου.',
  error_multihop_no_exit: 'Το multi-hop χρειάζεται ξεχωριστή πύλη εξόδου',
  error_identity_unreadable:
    'Δεν ήταν δυνατή η ανάγνωση της ταυτότητας από το αντίγραφο ασφαλείας. Δοκίμασε ξανά.',
  error_key_checksum: 'Αυτό το κλειδί έχει τυπογραφικό λάθος. Έλεγξέ το χαρακτήρα προς χαρακτήρα.',
  error_key_version:
    'Αυτό το κλειδί προέρχεται από νεότερη έκδοση του CumulusVPN. Ενημέρωσε την εφαρμογή και δοκίμασε ξανά.',
  error_key_invalid: 'Αυτό δεν μοιάζει με κλειδί ανάκτησης του CumulusVPN.',
  error_identity_same: 'Αυτή είναι ήδη η ταυτότητα αυτής της συσκευής.',
  error_purchase_unverified:
    'Δεν ήταν δυνατή η επαλήθευση της αγοράς. Θα γίνει αυτόματα νέα προσπάθεια.',
  error_activation_unreachable:
    'Δεν ήταν δυνατή η επικοινωνία με την υπηρεσία ενεργοποίησης. Η αγορά σου είναι ασφαλής· θα ξαναδοκιμάσουμε.',
  error_store_unavailable:
    'Το κατάστημα δεν είναι διαθέσιμο αυτή τη στιγμή. Δοκίμασε ξανά αργότερα.',
  error_activation_snag:
    'Η ενεργοποίηση συνάντησε πρόβλημα — ξαναδοκιμάζουμε αυτόματα· το Premium θα εμφανιστεί σύντομα.',
  error_no_subscription: 'Δεν βρέθηκε συνδρομή σε αυτόν τον λογαριασμό καταστήματος.',
  error_transfer_failed: 'Δεν ήταν δυνατή η μεταφορά της συνδρομής. Δοκίμασε ξανά αργότερα.',
  error_transfer_recent:
    'Αυτή η συνδρομή μεταφέρθηκε πρόσφατα. Μπορεί να μεταφερθεί ξανά στις {date}.',
  common_node_count: {
    one: '{n} κόμβος',
    other: '{n} κόμβοι',
  },
  common_ping_ms: '{n} ms',
  quality_excellent: 'Άριστα',
  quality_good: 'Καλά',
  quality_fair: 'Μέτρια',
  quality_busy: 'Υψηλός φόρτος',
  quality_untested: 'Χωρίς μέτρηση',
  orb_connected: 'Συνδέθηκε',
  orb_connecting: 'Σύνδεση…',
  orb_reconnecting: 'Επανασύνδεση…',
  orb_disconnecting: 'Αποσύνδεση…',
  orb_retry: 'Πάτησε για νέα προσπάθεια',
  orb_tap_to_connect: 'Πάτησε για σύνδεση',
  tier_premium: 'PREMIUM',
  tier_free: 'ΔΩΡΕΑΝ · 100 KB/s',
  connect_tier_view_plan: 'Δες το πλάνο σου',
  connect_tier_upgrade: 'Αναβάθμιση σε Premium',
  connect_route_entry: 'Είσοδος {city} · {ip}',
  connect_route_exit: 'Έξοδος {city} · {ip}',
  connect_protected: 'Προστατεύεσαι',
  connect_protected_for: 'Προστατεύεσαι · {elapsed}',
  connect_split_on: 'Split tunneling ενεργό',
  connect_finding_servers: 'Αναζήτηση των ταχύτερων διακομιστών…',
  connect_not_connected: 'Χωρίς σύνδεση',
  connect_stat_download: 'Λήψη',
  connect_stat_upload: 'Αποστολή',
  connect_stat_ping: 'Ping',
  connect_data_used: 'Χρήση δεδομένων ↓ {down} · ↑ {up}',
  connect_updating_servers: 'Ενημέρωση διακομιστών από το δίκτυο Flux…',
  connect_location_auto: 'Αυτόματα',
  connect_location_choose: 'Επιλογή τοποθεσίας',
  connect_location_tap_to_pick: 'Πάτησε για να διαλέξεις χώρα',
  connect_location_nearest: 'Πλησιέστερη: {country}',
  connect_location_summary: '{head} · {ping} ms · φόρτος {load}% · {verdict} · {nodes}',
  connect_btn_disconnecting: 'Αποσύνδεση…',
  connect_btn_connecting: 'Σύνδεση…',
  connect_btn_disconnect: 'Αποσύνδεση',
  connect_btn_reconnect: 'Επανασύνδεση',
  connect_btn_connect: 'Συνδέσου',
  connect_mode_fast: 'Γρήγορο',
  connect_mode_multihop: 'Multi-hop',
  connect_mh_balanced_title: 'Ισορροπημένο — ίδια χώρα',
  connect_mh_balanced_sub: 'Είσοδος ≠ έξοδος, μία δικαιοδοσία · ~1,3–1,6× ping',
  connect_mh_max_title: 'Μέγιστο απόρρητο — μεταξύ δικαιοδοσιών',
  connect_mh_max_sub: 'Δύο χώρες, δύο πάροχοι · το υψηλότερο ping',
  connect_hop_entry: 'Είσοδος · βλέπει την IP σου',
  connect_hop_exit: 'Έξοδος · βλέπει τον προορισμό',
  connect_hop_auto: 'Αυτόματο',
  connect_mh_tradeoff:
    'Πιο αργό — υπολόγιζε περίπου διπλάσιο ping και χαμηλότερη μέγιστη ταχύτητα. Σε αντάλλαγμα, κανένας διακομιστής μόνος του δεν βλέπει και ποιος είσαι και πού πηγαίνεις.',
  connect_ks_title: 'Kill switch',
  connect_ks_sub_off: 'Μπλοκάρει όλη την κίνηση αν πέσει ποτέ το VPN',
  connect_ks_sub_on: 'Ενεργό — μπλοκάρει όλη την κίνηση αν πέσει το VPN',
  connect_ks_sub_on_android:
    'Ενεργό — μπλοκάρει όλη την κίνηση αν πέσει το VPN. Ενεργοποίησε και το «Αποκλεισμός συνδέσεων χωρίς VPN» για να έχεις προστασία και όταν η εφαρμογή είναι κλειστή',
  connect_ks_open_settings: 'Άνοιγμα ρυθμίσεων VPN ›',
  connect_blocked_title: 'Το διαδίκτυο μπλοκαρίστηκε από το kill switch',
  connect_blocked_sub:
    'Η σύνδεση VPN χάθηκε. Τίποτα δεν στέλνεται εκτός VPN όσο το CumulusVPN προσπαθεί να επανασυνδεθεί.',
  connect_blocked_disconnect: 'Αποσύνδεση και απενεργοποίηση του VPN ›',
  connect_upsell: 'Δωρεάν · 100 KB/s — <accent>Πάρε Premium για πλήρη ταχύτητα ›</accent>',
  connect_duration_hours: '{h} ώρ. {m} λεπ.',
  connect_duration_minutes: '{m} λεπ. {s} δευτ.',
  connect_duration_seconds: '{s} δευτ.',
  picker_title: 'Επιλογή τοποθεσίας',
  picker_done: 'Έγινε',
  picker_retest: '↻ Νέα μέτρηση',
  picker_search_placeholder: 'Αναζήτηση σε {n} χώρες…',
  picker_auto_title: 'Αυτόματα',
  picker_auto_sub: 'Διάλεξε για μένα τον πλησιέστερο κόμβο με τον μικρότερο φόρτο',
  picker_empty: 'Καμία πύλη δεν είναι προσβάσιμη — σύρε προς τα κάτω για ανανέωση.',
  picker_pin: 'Καρφίτσωμα',
  picker_unpin: 'Ξεκαρφίτσωμα',
  picker_city_count: {
    one: '{n} πόλη',
    other: '{n} πόλεις',
  },
  picker_any_city: 'Οποιαδήποτε πόλη',
  picker_any_city_in: 'Οποιαδήποτε πόλη: {country}',
  picker_whole_country: 'Όλη η χώρα · ο καλύτερος κόμβος ({nodes})',
  picker_row_multi: '{cities} · {nodes}',
  picker_row_single: '{nodes} · {city}',
  picker_quality_sub: '{ping} ms · φόρτος {load}%',
  upgrade_title_plan: 'Το πλάνο σου',
  upgrade_title_upgrade: 'Αναβάθμιση σε Premium',
  upgrade_done: 'Έγινε',
  upgrade_current_tier: 'Τρέχον επίπεδο',
  upgrade_free_copy:
    'Η δωρεάν έκδοση περιορίζεται στα 100 KB/s. Το Premium ξεκλειδώνει πλήρη ταχύτητα σε κάθε πύλη — χωρίς να χρειάζεται λογαριασμός.',
  upgrade_status_active: 'Ενεργό',
  upgrade_days_left: {
    one: 'ημέρα απομένει',
    other: 'ημέρες απομένουν',
  },
  upgrade_active_until: 'Ενεργό έως {date}',
  upgrade_full_speed_everywhere: 'Πλήρης ταχύτητα σε κάθε διακομιστή.',
  upgrade_perk_full_speed: '✓ Πλήρης ταχύτητα',
  upgrade_perk_every_server: '✓ Κάθε διακομιστής',
  upgrade_perk_split_tunnel: '✓ Split tunneling',
  upgrade_paid_once_add_time:
    'Εφάπαξ πληρωμή — μπορείς να προσθέσεις χρόνο παρακάτω οποιαδήποτε στιγμή· προστίθεται στην ημερομηνία λήξης σου.',
  upgrade_paid_once: 'Εφάπαξ πληρωμή — μένει ενεργό έως την παραπάνω ημερομηνία.',
  upgrade_iap_checking: 'Έλεγχος της συνδρομής σου…',
  upgrade_iap_renews: 'Ανανεώνεται αυτόματα',
  upgrade_iap_cancelled_until: 'Ακυρώθηκε — το Premium ισχύει έως {date}',
  upgrade_iap_cancelled_until_period_end:
    'Ακυρώθηκε — το Premium ισχύει έως το τέλος της πληρωμένης περιόδου',
  upgrade_iap_manage: 'Διαχείριση',
  upgrade_iap_resubscribe: 'Ανανέωση συνδρομής',
  upgrade_iap_done:
    'Η συνδρομή ενεργοποιήθηκε — αυτή η συσκευή έχει πλέον πλήρη ταχύτητα σε κάθε διακομιστή. Διαχειρίσου ή ακύρωσέ τη οποιαδήποτε στιγμή από τον λογαριασμό σου στο κατάστημα.',
  upgrade_iap_section_renew: 'Αυτόματη ανανέωση',
  upgrade_iap_section_subscribe: 'Συνδρομή',
  upgrade_iap_renew_note:
    'Το Premium σου πληρώθηκε εφάπαξ. Κάνε συνδρομή για να συνεχίζεται αυτόματα — κάθε πληρωμή προσθέτει τον χρόνο της μετά την τρέχουσα ημερομηνία λήξης, οπότε δεν χάνεται τίποτα από όσα έχεις ήδη πληρώσει.',
  upgrade_iap_loading: 'Φόρτωση πλάνων…',
  upgrade_iap_activating:
    'Ενεργοποίηση στο αποκεντρωμένο δίκτυο… αυτή η συσκευή ξεκλειδώνει πλήρη ταχύτητα σε κάθε διακομιστή μέσα σε ένα λεπτό. Μπορείς να φύγεις από αυτή την οθόνη.',
  upgrade_iap_pending_store:
    'Αναμονή έγκρισης της πληρωμής σου από το κατάστημα. Το Premium ενεργοποιείται αυτόματα μόλις ολοκληρωθεί.',
  upgrade_iap_plan_monthly: 'Μηνιαία',
  upgrade_iap_plan_annual: 'Ετήσια',
  upgrade_iap_unit_month: '/ μήνα',
  upgrade_iap_unit_year: '/ έτος',
  upgrade_iap_save_badge: 'Έκπτωση {pct}%',
  upgrade_iap_btn_subscribe: 'Εγγραφή',
  upgrade_iap_btn_opening: 'Άνοιγμα καταστήματος…',
  upgrade_iap_note:
    'Η συνδρομή ανανεώνεται αυτόματα μέχρι να την ακυρώσεις· ακύρωσε οποιαδήποτε στιγμή από τον λογαριασμό σου στο κατάστημα. Την πληρωμή τη διαχειρίζεται το κατάστημα — δεν βλέπουμε ποτέ την κάρτα σου. Το Premium σου συνδέεται με το κλειδί αυτής της συσκευής, όχι με μία συσκευή: αποθήκευσε το κλειδί ανάκτησης (Ρυθμίσεις) για να το επαναφέρεις σε οποιοδήποτε τηλέφωνο, tablet ή υπολογιστή — λειτουργεί καλύτερα σε μία συσκευή κάθε φορά.',
  upgrade_iap_restore: 'Επαναφορά αγορών',
  upgrade_iap_manage_subscription: 'Διαχείριση συνδρομής',
  upgrade_iap_privacy: 'Πολιτική Απορρήτου',
  upgrade_iap_terms: 'Όροι χρήσης',
  upgrade_iap_transfer_copy:
    'Ο λογαριασμός σου στο κατάστημα έχει συνδρομή CumulusVPN που ανήκει σε άλλη ταυτότητα — αυτή τη συσκευή πριν από την επανεγκατάσταση ή άλλο τηλέφωνο. Να μεταφερθεί σε αυτή τη συσκευή;',
  upgrade_iap_transfer_note:
    'Το υπόλοιπο της τρέχουσας περιόδου και όλες οι ανανεώσεις θα ξεκλειδώνουν τότε αυτή τη συσκευή. Η άλλη ταυτότητα κρατά το Premium μέχρι να λήξει η τρέχουσα περίοδός της. Μια συνδρομή μπορεί να μεταφερθεί μία φορά κάθε 30 ημέρες.',
  upgrade_iap_transfer_btn: 'Μεταφορά εδώ',
  upgrade_iap_transfer_dismiss: 'Όχι τώρα',
  upgrade_iap_offer_ios: 'Έχεις κωδικό προσφοράς του App Store;',
  upgrade_iap_offer_android: 'Έχεις κωδικό προσφοράς του Google Play;',
  upgrade_iap_offer_redeem: 'Εξαργύρωσέ τον',
  upgrade_voucher_title: 'Εξαργύρωση κωδικού',
  upgrade_voucher_placeholder: 'CVPN-XXXXX-XXXXX',
  upgrade_voucher_btn_redeem: 'Εξαργύρωση',
  upgrade_voucher_btn_checking: 'Έλεγχος…',
  upgrade_voucher_activating: {
    one: '{n} ημέρα Premium ενεργοποιείται στο αποκεντρωμένο δίκτυο — ξεκλειδώνει σε κάθε πύλη μέσα σε ένα λεπτό.',
    other:
      '{n} ημέρες Premium ενεργοποιούνται στο αποκεντρωμένο δίκτυο — ξεκλειδώνουν σε κάθε πύλη μέσα σε ένα λεπτό.',
  },
  upgrade_voucher_error_discount:
    'Αυτός είναι κωδικός έκπτωσης για πληρωμή με κάρτα — χρησιμοποίησέ τον στο ταμείο στο cumulusvpn.com.',
  upgrade_voucher_error_expired: 'Αυτός ο κωδικός έχει λήξει.',
  upgrade_voucher_error_exhausted: 'Αυτός ο κωδικός έχει ήδη χρησιμοποιηθεί πλήρως.',
  upgrade_voucher_error_already_redeemed: 'Αυτή η συσκευή έχει ήδη εξαργυρώσει αυτόν τον κωδικό.',
  upgrade_voucher_error_unavailable:
    'Η εξαργύρωση δεν είναι διαθέσιμη προσωρινά — δοκίμασε ξανά σε λίγα λεπτά.',
  upgrade_voucher_error_invalid:
    'Αυτός ο κωδικός δεν είναι έγκυρος. Έλεγξε για τυπογραφικά λάθη και δοκίμασε ξανά.',
  upgrade_web_title: 'Πλήρωσε στον ιστότοπο',
  upgrade_web_copy:
    'FLUX ή κάρτα, με αυτή τη συσκευή ήδη συμπληρωμένη — το Premium ξεκλειδώνει εδώ αυτόματα.',
  upgrade_web_btn_checkout: 'Άνοιγμα ταμείου',
  upgrade_crypto_free_copy:
    'Η δωρεάν έκδοση περιορίζεται στα 100 KB/s. Το Premium ξεκλειδώνει πλήρη ταχύτητα σε κάθε πύλη — χωρίς λογαριασμό, με εφάπαξ πληρωμή σε FLUX για 30 ημέρες.',
  upgrade_crypto_price_label: 'Premium',
  upgrade_crypto_price: '{price} FLUX <unit>/ 30 ημέρες</unit>',
  upgrade_crypto_title_add: 'Πρόσθεσε χρόνο',
  upgrade_crypto_title_pay: 'Πλήρωσε με FLUX',
  upgrade_crypto_qr_label: 'Κωδικός QR πληρωμής',
  upgrade_crypto_scan_caption: 'Σάρωσε με Zelcore / SSP Wallet',
  upgrade_crypto_btn_open_wallet: 'Άνοιγμα στο wallet →',
  upgrade_crypto_error_no_wallet:
    'Δεν βρέθηκε wallet FLUX. Εγκατάστησε το Zelcore ή το SSP Wallet, ή σάρωσε τον κωδικό QR / αντέγραψε τα παρακάτω στοιχεία.',
  upgrade_crypto_field_amount: 'Ποσό',
  upgrade_crypto_amount: '{price} FLUX',
  upgrade_crypto_field_address: 'Διεύθυνση πληρωμής',
  upgrade_crypto_field_memo: 'Μήνυμα (υποχρεωτικό)',
  upgrade_crypto_how_title: 'Πώς λειτουργεί',
  upgrade_crypto_step_1:
    'Πάτησε «Άνοιγμα στο wallet» (ή σάρωσε τον κωδικό QR) — το wallet FLUX ανοίγει με προσυμπληρωμένα το ποσό, τη διεύθυνση και το μήνυμα.',
  upgrade_crypto_step_2:
    'Στείλε τη μεταφορά. Το μήνυμα είναι αυτό που τη συνδέει με αυτή τη συσκευή — μην το αφαιρέσεις.',
  upgrade_crypto_step_3_add:
    'Άλλες 30 ημέρες προστίθενται μετά την τρέχουσα λήξη σου μέσα σε ~1 λεπτό, σε όλες τις πύλες ταυτόχρονα.',
  upgrade_crypto_step_3_unlock:
    'Αυτή η συσκευή ξεκλειδώνει αυτόματα μέσα σε ~1 λεπτό, σε όλες τις πύλες ταυτόχρονα.',
  upgrade_crypto_prepay_tip: {
    one: '<lead>Προπλήρωσε: </lead>στείλε πολλαπλάσιο του ποσού για να προσθέσεις αντίστοιχους μήνες μονομιάς — π.χ. {total} FLUX = {n} μήνας. Οι επιπλέον μήνες συσσωρεύονται (έως 24), οπότε μπορείς να ανανεώνεις όποτε θέλεις.',
    other:
      '<lead>Προπλήρωσε: </lead>στείλε πολλαπλάσιο του ποσού για να προσθέσεις αντίστοιχους μήνες μονομιάς — π.χ. {total} FLUX = {n} μήνες. Οι επιπλέον μήνες συσσωρεύονται (έως 24), οπότε μπορείς να ανανεώνεις όποτε θέλεις.',
  },
  upgrade_crypto_note:
    'Η πληρωμή επαληθεύεται στο blockchain του Flux και συνδέεται με το κλειδί αυτής της συσκευής — δεν βλέπουμε ποτέ ποιος είσαι και δεν χρειάζεται να δημιουργήσεις λογαριασμό. Πάτησε παρατεταμένα οποιοδήποτε πεδίο για να το αντιγράψεις.',
  transfer_notice_title: 'Αποθήκευσε το κλειδί ανάκτησης',
  transfer_notice_body:
    'Το Premium σου συνδέεται με την ταυτότητα αυτής της συσκευής. Με το κλειδί ανάκτησης μπορείς να το επαναφέρεις μετά από επανεγκατάσταση της εφαρμογής ή σε νέο τηλέφωνο. Ένας διαχειριστής κωδικών πρόσβασης είναι καλό μέρος για να το φυλάξεις.',
  transfer_notice_show_key: 'Εμφάνιση κλειδιού ανάκτησης',
  transfer_notice_dismiss: 'Όχι τώρα',
  settings_title: 'Ρυθμίσεις',
  settings_done: 'Έγινε',
  settings_section_plan: 'Πλάνο',
  settings_plan_manage_label: 'Διαχείριση του πλάνου Premium',
  settings_plan_upgrade_label: 'Αναβάθμιση σε Premium',
  settings_plan_limited_upgrade: 'Περιορισμός στα 100 KB/s — πάτησε για αναβάθμιση',
  settings_plan_limited: 'Περιορισμός στα 100 KB/s',
  settings_plan_active_until: {
    one: 'Ενεργό έως {date} · απομένει {n} ημέρα',
    other: 'Ενεργό έως {date} · απομένουν {n} ημέρες',
  },
  settings_plan_full_speed: 'Πλήρης ταχύτητα σε κάθε πύλη',
  settings_section_connection: 'Σύνδεση',
  settings_autoconnect_title: 'Αυτόματη σύνδεση κατά την εκκίνηση',
  settings_autoconnect_sub: 'Σύνδεση αυτόματα όταν ανοίγει η εφαρμογή',
  settings_killswitch_title: 'Kill switch',
  settings_killswitch_sub: 'Μπλοκάρισμα όλης της κίνησης αν πέσει το VPN',
  settings_stealth_title: 'Λειτουργία Stealth',
  settings_stealth_sub: 'Συγκαλύπτει την κίνηση VPN για να περνά από αποκλεισμούς. Πιο αργή.',
  settings_diversity_title: 'Ποικιλομορφία κόμβων',
  settings_diversity_sub: 'Είσοδος και έξοδος multi-hop υποχρεωτικά σε διαφορετικά δίκτυα',
  settings_diversity_sub_locked:
    'Είσοδος και έξοδος multi-hop υποχρεωτικά σε διαφορετικά δίκτυα — αποσυνδέσου για αλλαγή',
  settings_notif_title: 'Λεπτομέρειες ειδοποίησης',
  settings_notif_sub: 'Εμφάνιση της συνδεδεμένης διαδρομής στη μόνιμη ειδοποίηση VPN',
  settings_section_dns: 'DNS',
  settings_section_split: 'Split tunneling',
  settings_section_identity: 'Η ταυτότητά σου',
  settings_section_language: 'Γλώσσα',
  settings_language_phone: 'Γλώσσα τηλεφώνου',
  settings_language_ios_sub: 'Αλλαγή στις Ρυθμίσεις',
  settings_language_restart: 'Επανεκκίνησε το CumulusVPN για να αλλάξει η κατεύθυνση της διάταξης.',
  settings_section_privacy: 'Απόρρητο και υποστήριξη',
  settings_privacy_data_label: 'Ποια δεδομένα συλλέγει το CumulusVPN και πώς χρησιμοποιούνται',
  settings_privacy_data: 'Ποια δεδομένα συλλέγουμε',
  settings_privacy_policy: 'Πολιτική Απορρήτου',
  settings_terms: 'Όροι Χρήσης',
  settings_support: 'Υποστήριξη',
  settings_section_about: 'Πληροφορίες',
  settings_version: 'Έκδοση',
  settings_device_code: 'Κωδικός συσκευής',
  settings_device_code_copy_label: 'Αντιγραφή κωδικού συσκευής',
  settings_copy: 'Αντιγραφή',
  settings_copied: 'Αντιγράφηκε',
  settings_directory_key: 'Κλειδί εμπιστοσύνης καταλόγου',
  settings_footer:
    'Αποκεντρωμένο WireGuard VPN στο Flux Cloud. Χωρίς αρχεία καταγραφής· το κλειδί σου μένει σε αυτή τη συσκευή, στο κρυπτογραφημένο αντίγραφο ασφαλείας της όσο αυτό είναι ενεργό και σε κάθε κλειδί ανάκτησης που αποθηκεύεις.',
  flux_powered_by_label: 'Powered by Flux — ανοίγει το runonflux.com',
  dns_default: 'Προεπιλογή',
  dns_blurb_cloudflare: 'Γρήγορος, χωρίς φιλτράρισμα',
  dns_blurb_google: 'Χωρίς φιλτράρισμα',
  dns_blurb_quad9: 'Μπλοκάρει γνωστούς κακόβουλους ιστότοπους',
  dns_blurb_dns4eu: 'Με έδρα την ΕΕ, μπλοκάρει κακόβουλο λογισμικό και phishing',
  dns_blurb_adguard: 'Μπλοκάρει διαφημίσεις και ιχνηλάτες',
  dns_blurb_family: 'Μπλοκάρει κακόβουλο λογισμικό και περιεχόμενο για ενήλικες',
  dns_option_label: '{provider}. {blurb}',
  dns_option_label_default: '{provider}, προεπιλογή. {blurb}',
  dns_privacy_note:
    'Τα αιτήματα DNS σου περνούν μέσα από το VPN προς τον πάροχο που επιλέγεις. Αυτός βλέπει τη διεύθυνση του διακομιστή VPN, ποτέ τη δική σου.',
  dns_reconnect_note: 'Η αλλαγή επανασυνδέει το VPN.',
  split_mode_off: 'Ανενεργό',
  split_mode_exclude: 'Εξαίρεση λίστας',
  split_mode_include: 'Μόνο αυτά',
  split_premium_upsell:
    'Το split tunneling είναι λειτουργία Premium — κάνε αναβάθμιση για να δρομολογείς μόνο την κίνηση που επιλέγεις.',
  split_warn_exclude_device:
    'Η εξαιρούμενη κίνηση φεύγει από αυτή τη συσκευή χωρίς προστασία και δείχνει την πραγματική σου διεύθυνση IP.',
  split_warn_include:
    'Προστατεύονται μόνο οι προορισμοί της λίστας — όλα τα υπόλοιπα δείχνουν την πραγματική σου διεύθυνση IP.',
  split_ios_kill_switch:
    'Το kill switch δρομολογεί όλη την κίνηση μέσω του VPN, οπότε αυτοί οι κανόνες δεν εφαρμόζονται όσο είναι ενεργό. Απενεργοποίησε το kill switch για να χρησιμοποιήσεις split tunneling.',
  split_lan_label: 'Να επιτρέπεται πρόσβαση στο τοπικό δίκτυο (εκτυπωτές, NAS, casting)',
  split_ios_no_apps:
    'Οι κανόνες ανά εφαρμογή δεν είναι διαθέσιμοι σε iPhone και iPad — η Apple επιτρέπει δρομολόγηση VPN ανά εφαρμογή μόνο σε συσκευές που διαχειρίζεται κάποιος οργανισμός. Οι κανόνες IP παρακάτω λειτουργούν κανονικά.',
  split_app_remove_label: 'Αφαίρεση κανόνα εφαρμογής {label}',
  split_exclude_app: 'Εξαίρεση εφαρμογής…',
  split_add_app: 'Προσθήκη εφαρμογής…',
  split_cidr_placeholder: 'π.χ. 192.168.0.0/16 ή 203.0.113.7',
  split_cidr_aria: 'Διεύθυνση IP ή εύρος CIDR',
  split_add: 'Προσθήκη',
  split_rules_none: 'Δεν υπάρχουν ακόμα κανόνες IP — πρόσθεσε ένα εύρος παραπάνω.',
  split_remove_aria: 'Αφαίρεση του κανόνα {value}',
  split_rules_apply_next: 'Οι κανόνες ισχύουν από την επόμενη σύνδεση.',
  split_rules_apply_now: 'Οι κανόνες ισχύουν όταν συνδεθείς.',
  split_picker_title: 'Επιλογή εφαρμογής',
  split_picker_done: 'Έγινε',
  split_picker_search: 'Αναζήτηση εφαρμογών',
  split_picker_failed: 'Δεν ήταν δυνατή η φόρτωση της λίστας εφαρμογών.',
  split_picker_loading: 'Φόρτωση εφαρμογών…',
  split_picker_empty: 'Καμία εφαρμογή δεν ταιριάζει με την αναζήτησή σου.',
  identity_welcome_back:
    'Καλώς ήρθες ξανά — αυτή η ταυτότητα επαναφέρθηκε από το αντίγραφο ασφαλείας.',
  identity_title: 'Αντίγραφο ασφαλείας ταυτότητας',
  identity_backup_off:
    'Ανενεργό. Αν διαγράψεις την εφαρμογή, διαγράφεται και αυτή η ταυτότητα, εκτός αν έχεις αποθηκεύσει το κλειδί ανάκτησης.',
  identity_backup_cloud:
    'Αντίγραφο ασφαλείας στη Google, με κρυπτογράφηση από άκρο σε άκρο μέσω του κλειδώματος οθόνης σου. Επανέρχεται αν επανεγκαταστήσεις την εφαρμογή ή ρυθμίσεις νέο τηλέφωνο.',
  identity_backup_keychain:
    'Φυλάσσεται στο Keychain αυτού του iPhone, οπότε επανέρχεται αν διαγράψεις και επανεγκαταστήσεις την εφαρμογή.',
  identity_backup_device_android:
    'Παραμένει σε αυτό το τηλέφωνο μετά από επανεγκαταστάσεις όσο είναι ενεργό το αντίγραφο ασφαλείας Google. Όρισε κλείδωμα οθόνης για να αποθηκεύεται και στη Google, με κρυπτογράφηση από άκρο σε άκρο.',
  identity_backup_unavailable:
    'Δεν είναι διαθέσιμο σε αυτό το τηλέφωνο (απαιτεί Υπηρεσίες Google Play). Αντί γι’ αυτό, αποθήκευσε το κλειδί ανάκτησης.',
  identity_backup_paused: 'Σε παύση: το αντίγραφο ασφαλείας περιέχει άλλη ταυτότητα (παρακάτω).',
  identity_backup_unconfirmed:
    'Δεν ήταν δυνατή η επιβεβαίωση του αντιγράφου ασφαλείας αυτή τη στιγμή. Θα γίνει νέα προσπάθεια στην επόμενη εκκίνηση.',
  identity_other_warn:
    'Το αντίγραφο ασφαλείας περιέχει άλλη ταυτότητα ({other}). Αν είναι αυτή για την οποία πλήρωσες, άλλαξε σε αυτήν.',
  identity_other_warn_with_current:
    'Το αντίγραφο ασφαλείας περιέχει άλλη ταυτότητα ({other}) από αυτήν της συσκευής ({current}). Αν είναι αυτή για την οποία πλήρωσες, άλλαξε σε αυτήν.',
  identity_switch_to_it: 'Αλλαγή σε αυτήν',
  identity_keep_this: 'Διατήρηση αυτής',
  identity_show_key: 'Εμφάνιση κλειδιού ανάκτησης',
  identity_hide_key: 'Απόκρυψη κλειδιού ανάκτησης',
  identity_key_keep_private:
    'Όποιος έχει αυτό το κλειδί παίρνει αυτή την ταυτότητα και το Premium της. Κράτα το ιδιωτικό — ένας διαχειριστής κωδικών πρόσβασης είναι καλό μέρος. Επανάφερέ το σε οποιοδήποτε τηλέφωνο, tablet ή υπολογιστή· λειτουργεί καλύτερα σε μία συσκευή κάθε φορά ή σε συσκευές συνδεδεμένες σε διαφορετικές χώρες.',
  identity_save_share: 'Αποθήκευση ή κοινοποίηση…',
  identity_restore_open: 'Επαναφορά από κλειδί ανάκτησης',
  identity_restore_close: 'Ακύρωση επαναφοράς',
  identity_key_label: 'Κλειδί ανάκτησης',
  identity_key_placeholder: 'CVPN-…',
  identity_restore_action: 'Επαναφορά',
  identity_restoring: 'Επαναφορά…',
  identity_cancel: 'Ακύρωση',
  identity_off_title: 'Απενεργοποίηση αντιγράφου ασφαλείας;',
  identity_off_body:
    'Έτσι διαγράφεται το αντίγραφο ασφαλείας. Αν μετά διαγράψεις την εφαρμογή, αυτή η ταυτότητα — και όποιο Premium έχει — δεν μπορεί να επανέλθει, εκτός αν έχεις αποθηκεύσει το κλειδί ανάκτησης.',
  identity_off_action: 'Απενεργοποίηση',
  identity_restore_title: 'Επαναφορά αυτής της ταυτότητας;',
  identity_restore_body: 'Η συσκευή αλλάζει στην ταυτότητα {next} και το VPN αποσυνδέεται.',
  identity_restore_body_with_current:
    'Η συσκευή αλλάζει στην ταυτότητα {next} και το VPN αποσυνδέεται. Το Premium που πληρώθηκε για την τρέχουσα ταυτότητα ({current}) μένει σε αυτήν — αποθήκευσε πρώτα το κλειδί ανάκτησής της, αν έχει.',
  identity_restored_ok:
    'Η επαναφορά ολοκληρώθηκε. Το Premium αυτής της ταυτότητας εμφανίζεται μέσα σε ένα λεπτό.',
  identity_switch_title: 'Αλλαγή ταυτότητας;',
  identity_switch_body:
    'Η συσκευή αλλάζει στην ταυτότητα {other} από το αντίγραφο ασφαλείας και το VPN αποσυνδέεται.',
  identity_switch_body_with_current:
    'Η συσκευή αλλάζει στην ταυτότητα {other} από το αντίγραφο ασφαλείας και το VPN αποσυνδέεται. Αποθήκευσε πρώτα το κλειδί ανάκτησης της τρέχουσας ({current}), αν έχει Premium.',
  identity_switch_action: 'Αλλαγή',
  identity_switched_ok:
    'Η αλλαγή ολοκληρώθηκε. Το Premium αυτής της ταυτότητας εμφανίζεται μέσα σε ένα λεπτό.',
  identity_replace_title: 'Αντικατάσταση του αντιγράφου ασφαλείας;',
  identity_replace_body:
    'Η ταυτότητα {other} του αντιγράφου ασφαλείας δεν θα αποθηκεύεται πλέον. Όποιο Premium έχει χάνεται, εκτός αν έχεις το κλειδί ανάκτησής της.',
  identity_replace_action: 'Αντικατάσταση',
  identity_replaced_ok: 'Αυτή η ταυτότητα είναι πλέον το αντίγραφο ασφαλείας.',
  disclosure_title: 'Πριν συνδεθείς',
  disclosure_done: 'Έγινε',
  disclosure_lede:
    'Το CumulusVPN είναι ένα αποκεντρωμένο VPN. Εδώ θα δεις ακριβώς τι συλλέγεται και πώς χρησιμοποιείται — πλήρως, πριν χρησιμοποιήσεις την υπηρεσία.',
  disclosure_collect_title: 'Τι συλλέγουμε',
  disclosure_collect_1: 'Κανένα αρχείο καταγραφής δραστηριότητας, κίνησης, DNS ή συνδέσεων. Ποτέ.',
  disclosure_collect_2:
    'Δεν απαιτείται λογαριασμός, διεύθυνση email ή αριθμός τηλεφώνου — η ταυτότητά σου είναι απλώς ένα κλειδί.',
  disclosure_collect_3:
    'Η εφαρμογή δεν περιλαμβάνει SDK τρίτων για ανάλυση, διαφημίσεις ή παρακολούθηση.',
  disclosure_device_title: 'Τι μένει σε αυτή τη συσκευή',
  disclosure_device_1:
    'Το ζεύγος κλειδιών WireGuard δημιουργείται σε αυτή τη συσκευή. Το ιδιωτικό κλειδί δεν αποστέλλεται ποτέ σε εμάς ή σε οποιαδήποτε πύλη.',
  disclosure_device_backup_ios:
    'Ένα αντίγραφο του κλειδιού φυλάσσεται στο Keychain αυτού του iPhone, οπότε αν διαγράψεις και επανεγκαταστήσεις την εφαρμογή, κρατάς την ταυτότητα και το πλάνο σου. Μπορείς να το απενεργοποιήσεις στις Ρυθμίσεις.',
  disclosure_device_backup_android:
    'Ένα αντίγραφο του κλειδιού αποθηκεύεται στο Block Store της Google — με κρυπτογράφηση από άκρο σε άκρο μέσω του κλειδώματος οθόνης σου, ώστε ούτε η Google ούτε εμείς να μπορούμε να το διαβάσουμε — οπότε με επανεγκατάσταση ή μετάβαση σε νέο τηλέφωνο κρατάς την ταυτότητα και το πλάνο σου. Μπορείς να το απενεργοποιήσεις στις Ρυθμίσεις.',
  disclosure_device_3:
    'Οι προτιμήσεις σου, οι αγαπημένες χώρες και μια αποθηκευμένη λίστα πυλών αποθηκεύονται μόνο τοπικά.',
  disclosure_gateway_title: 'Τι βλέπει αναγκαστικά μια πύλη',
  disclosure_gateway_1:
    'Τη διεύθυνση IP σου και κρυπτογραφημένα πακέτα — αυτό είναι αναπόφευκτο, έτσι δρομολογείται η κίνηση προς εσένα.',
  disclosure_gateway_2:
    'Χρησιμοποιούνται μόνο για τη μεταφορά της συνεδρίας σου και δεν διατηρούνται μετά το τέλος της.',
  disclosure_gateway_3:
    'Οι πύλες λειτουργούν από ανεξάρτητους διαχειριστές κόμβων Flux, όχι από εμάς.',
  disclosure_plan_title: 'Το πλάνο σου',
  disclosure_plan_1:
    'Το Premium είναι προαιρετικό. Αν κάνεις συνδρομή μέσα από την εφαρμογή, την πληρωμή τη διαχειρίζεται εξ ολοκλήρου το κατάστημα εφαρμογών σου — δεν βλέπουμε ποτέ την κάρτα ή την ταυτότητά σου, μόνο την επιβεβαίωση που ξεκλειδώνει το Premium.',
  disclosure_plan_2:
    'Το πλάνο σου ελέγχεται μόνο με το δημόσιο κλειδί σου — χωρίς λογαριασμό, χωρίς email, χωρίς αποθήκευση προσωπικών στοιχείων.',
  disclosure_privacy_link: 'Διάβασε ολόκληρη την πολιτική απορρήτου',
  disclosure_continue: 'Συνέχεια',
  disclosure_continue_label: 'Συνέχεια στο CumulusVPN',
};

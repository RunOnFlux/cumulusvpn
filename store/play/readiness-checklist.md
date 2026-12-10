# Google Play Submission Readiness Checklist — CumulusVPN (Android)

> Annotated against the **actual repo state** as of 2026-07-21, not a generic template.
> Sources: current Play policies (VpnService, Payments, FGS types, target-API, 16 KB,
> Data safety, Play App Signing, new-account testing) + the repo's own `store/` package.
>
> **Legend:** ✅ done · ⚠️ present but needs a decision/fix · ❌ blocker · ❓ can't verify from
> repo — confirm before submitting · ⬜ not started

---

## 0. Blockers first

1. ✅ **In-app crypto purchase UI is OFF on Android** (blocker cleared, verified 2026-07-22).
   Live flag `inAppUpgrade.android = false` in the dashboard KV
   (`https://dashboard.cumulusvpn.com/api/flags` → `{"android":false,"ios":false}`,
   `updatedAt 2026-07-22T08:00:06Z`), so `UpgradeScreen` renders the store-compliant "manage
   on the web" copy — **no** QR / "Open in wallet" deep-link / pay-to address. The listing's
   **"In-app purchases: No"** and the `data-safety.md` "no financial info" answers were
   truthful at the time, matching `billing-stance.md`. The repo seed `flags.json` was aligned
   to `android:false` so a re-seed can't reintroduce it. ⚠️ **This is a runtime remote flag,
   not a build-time lock** — the only thing holding the store build compliant is the KV value
   staying `false` (see the guardrail below).
   **Update 2026-08-09:** `inAppUpgrade.android` stays `false` for Play builds (crypto is
   direct-APK only), but the store build now DOES sell in-app — the `premium` subscription via
   **Play Billing**, gated by the new `iapPurchase` flag. The listing/data-safety answers were
   re-flipped accordingly ("In-app purchases: Yes"; purchase history collected). See §9 and
   `billing-stance.md` (revised).
2. ⚠️ **Guardrail — do NOT flip the crypto flag on after approval.** The flag is fetched at
   launch from the dashboard KV and takes effect with no rebuild (≤60 s edge cache). Remotely
   enabling a payment path post-review is itself a policy violation (behavior change after
   review) on Play *and* Apple. Keep OFF **permanently** for store builds; use crypto only for
   direct-APK / other-store distribution. A build-time hard-off gate for store variants (so a
   store binary *cannot* be remotely flipped) was **deferred** — "for now" compliance rests on
   the KV value. Revisit that gate before scaling distribution.
3. ✅ **Phone screenshots done** (blocker cleared). 8 framed phone frames at 1080×2160
   (2:1) in `store/assets/screenshots/android/` (01-connect…08-brand), raws in `raw/android/en/`;
   captions in `store/listings/en.json`.
   Meets Play's ≥2-phone requirement. ✅ Tablet (7"/10") set added in
   `store/assets/screenshots/android/tablet/` (7 unframed frames). ⚠️ Note: frame 04 shows the tier line — with crypto
   now OFF the app won't render the pay UI; still, never add a screenshot depicting it (guardrail #2).
4. ✅ **Privacy Policy page LIVE** (blocker cleared, verified 2026-07-21).
   <https://cumulusvpn.com/privacy> serves the full policy (+ <https://cumulusvpn.com/support>).
   Play requires a live, app-specific URL in the listing **and** reachable in-app. → Paste
   `cumulusvpn.com/privacy` into the Play Console Privacy policy field at submission, and make sure
   the app links to it in-app (see note below).

---

## 1. VpnService policy & positioning

- [x] ✅ VpnService declaration text ready (`store/play/vpnservice-declaration.md`); core
  functionality = VPN; no traffic monetization.
- [x] ✅ **Demo video produced** (2026-07-22) — `store/assets/video/play-vpnservice-demo.mp4`,
  **59.7 s** (under the ~90 s guidance), 1080×2400 H.264, faststart. Recorded end-to-end from
  the **release** APK on the API 36 emulator: home-screen launch → 5.4 disclosure → gateway
  discovery → **system VpnService consent dialog** → connected with a real `tun0` (live NL exit,
  status-bar key icon, ticking stats) → server list → back. Satisfies both the VpnService and
  Foreground-service-types declaration forms. → **Upload to YouTube as Unlisted and paste the
  URL** into both declarations (the forms take a link, not a file).
- [ ] ⚠️ **"VPN not core functionality" is the top dVPN rejection.** A crypto-pay UI +
  "decentralized/Flux" framing risks Google reading this as a crypto app with a VPN feature.
  Mitigate: VPN-first listing (already good), **no wallet/exchange functionality** in-app
  (only external deep-link — another reason to ship crypto OFF, blocker #1).
- [ ] ⬜ If the decentralized network **pays node/relay rewards** or relays peer traffic,
  disclose it (VpnService bans undisclosed traffic manipulation/bandwidth resale).

## 2. Manifest / build config — current state

- [x] ✅ `applicationId com.cumulusvpn.app`; `targetSdk 36`, `minSdk 24`, `compileSdk 36` —
  **meets/exceeds** Play's requirement (≥ 35 now, 36 by Aug 31 2026). Already at 36. 👍
- [x] ✅ Permissions: INTERNET, BIND_VPN_SERVICE, FOREGROUND_SERVICE,
  FOREGROUND_SERVICE_SPECIAL_USE, POST_NOTIFICATIONS. `allowBackup=false`.
- [x] ✅ **FGS type decided: keep `specialUse`** (both services). Recommendation, 2026-07-22.
  Both `GoBackend$VpnService` and `CumulusMultihopVpnService` declare
  `foregroundServiceType="specialUse"` + a `PROPERTY_SPECIAL_USE_FGS_SUBTYPE`. `systemExempted`
  exists and CumulusVPN *technically* qualifies (its criteria include "a VPN app configured via
  Settings > Network & Internet > VPN"), **but keep `specialUse`** because: (a) CumulusVPN is a
  **user-initiated** consumer VPN, which is exactly the case `specialUse`'s "justify + demo
  video" review flow is for — and we already produced that video; (b) `systemExempted` is
  aimed at always-on / device-configured / system VPNs and invites a "do you actually qualify?"
  argument; (c) both services already declare `specialUse`, so one uniform Console
  justification covers them. **Console justification text** to paste: *"CumulusVPN maintains the
  user-initiated WireGuard VPN tunnel (single- and multi-hop) while the app is backgrounded, so
  the encrypted connection persists and traffic stays protected; an ongoing notification shows
  the VPN is active."* If a reviewer ever pushes back toward `systemExempted`, switching is a
  one-line manifest change (type + `FOREGROUND_SERVICE_SYSTEM_EXEMPTED` permission) — start with
  `specialUse`.
- [x] ✅ **Multi-hop IS a foreground service** (corrected 2026-07-22 — the earlier note here was
  wrong). `CumulusMultihopVpnService` calls `startForegroundNotification()` on start, posts an
  ongoing "Multi-hop tunnel active" notification on the `cumulusvpn.vpn` channel with
  `FOREGROUND_SERVICE_TYPE_SPECIAL_USE`, and `stopForeground`s on teardown — parity with
  single-hop (GoBackend). Landed in commit `eb0ab54` ("fix(android): IPv6 leak, foreground
  service, …"), which also added the IPv6 blackhole route. It returns `START_NOT_STICKY` **by
  design** (a VPN must not silently resurrect without its tunnel params / fresh consent); being
  foreground already protects it from routine memory-pressure kills.
- [x] ✅ `network_security_config` cleartext (needed — control API is HTTP to node IPs, ed25519
  signature-verified). Allowed by Play.
- [x] ✅ **`bundleRelease` produces a valid `.aab`** — built and verified locally 2026-07-22:
  `android/app/build/outputs/bundle/release/app-release.aab` (66 MB), packaging all four ABIs
  (arm64-v8a, armeabi-v7a, x86_64, x86). ⚠️ **Locally it falls back to debug signing** (no
  `SIGNING_*` env present) — CI must inject the release keystore, since a debug-signed AAB
  cannot be uploaded. See §7.

## 3. 16 KB page size (enforced at upload for targetSdk ≥ 35)

- [x] ✅ **All 64-bit `.so` are 16 KB-aligned — verified on the real `.aab`** (2026-07-22).
  This was a **genuine blocker, not a theoretical one**: our own `wgmobile.aar` shipped
  `libgojni.so` at `p_align=4096` (gomobile's default) on both arm64-v8a and x86_64 — Play
  would have rejected the upload. **Fixed** by adding
  `-ldflags="-extldflags=-Wl,-z,max-page-size=16384"` to `gomobile bind` in
  `clients/native/wgnest/build-android.sh`, then rebuilding the AAR.
  **Evidence:** full `app-release.aab` audit → 16/16 arm64-v8a and 16/16 x86_64 libs at
  `0x4000`; 32-bit ABIs exempt. RN 0.86, Hermes, and `com.wireguard.android:tunnel` were
  already compliant — `libgojni.so` was the sole offender. NDK r27 is fine with the flag; no
  r28 bump needed.
  → **`clients/native/wgnest/check-16k.sh`** now audits any `.aar`/`.aab`/`.apk`/`.so` and
  exits non-zero on regression. **Wire it into CI** before the release upload step.

## 4. Payments / crypto — resolved (was blocker #1; revised 2026-08-09)

- [x] ✅ Crypto upgrade is **OFF** on Play (live flag `inAppUpgrade.android = false`) — the
  FLUX/crypto UI stays web/direct-APK only, per `billing-stance.md` (revised).
- [ ] ⬜ Declare **In-app purchases: Yes ($1.99–$14.99)** in the Console to match the shipped
  build, which now sells the `premium` subscription via Play Billing (see §9; supersedes the
  old "No" declaration).
- [ ] ⚠️ Keep the **crypto** flag OFF for every store build (guardrail, blocker-list #2) —
  flipping it on post-review is a Payments-policy violation. The IAP flag `iapPurchase` is the
  opposite: it must be **ON** through review and rollout (§9), and is a kill switch only
  afterwards.

## 5. Play Console — App content

- [ ] ⬜ **VpnService declaration** submitted (text ready; demo video ✅ done — see §1, upload
  to YouTube Unlisted and paste the URL).
- [ ] ⬜ **Foreground service types** declaration (feature description + defer-impact; reuse the
  same demo video URL). ⚠️ tied to the specialUse-vs-systemExempted decision in §2.
- [x] ✅ **Data safety** answers ready (`store/play/data-safety.md`) — the transit-encryption
  claim was fixed there ("tunnel encrypted via WireGuard; control API integrity-signed, not
  TLS") and the 2026-08 purchase-history update is in. Keep consistent with the privacy policy
  + VpnService declaration when re-answering the form.
- [x] ✅ **Privacy policy** URL live (`cumulusvpn.com/privacy`, verified) — paste into the Play
  Console Privacy policy field.
- [x] ✅ **In-app privacy link added** (2026-07-22). Play wants the policy reachable from
  *within* the app, not only the listing. Settings now has a **"Privacy & support"** section:
  **What data we collect** (opens the in-app disclosure screen), **Privacy Policy**
  (→ `cumulusvpn.com/privacy`) and **Support** (→ `cumulusvpn.com/support`). A first-run
  data-disclosure gate also runs before any connect (shared with the Apple 5.4 requirement).
  Verified: `tsc` clean, `eslint` clean, 29/29 tests pass.
- [x] ✅ **Content rating (IARC)** answers ready (`vpnservice-declaration.md §2`) → Everyone.
- [ ] ⬜ **Permissions declaration** — justify sensitive perms; remove any unused. Avoid
  `QUERY_ALL_PACKAGES`.

## 6. Store listing assets

- [x] ✅ App icon 512×512 (alpha) `store/assets/icon/play-icon-512.png`.
- [x] ✅ Feature graphic 1024×500 (no alpha) `store/assets/play-feature-graphic-1024x500.png`.
- [x] ✅ Listing copy: title (22), short (77), full (<4000) — `store/listings/en.json` (`play` block).
- [x] ✅ **Phone screenshots** — 8 frames at 1080×2160 in
  `store/assets/screenshots/android/`; ✅ 7"/10" tablet set in `android/tablet/` (7 frames).
- [ ] ⬜ Promo video (optional, YouTube URL).

## 7. Signing & account

- [ ] ❓ **Play App Signing** enrolled; **release keystore/secrets present** (repo signs from
  CI env `SIGNING_*`; falls back to **debug** locally — a debug-signed AAB cannot ship).
- [ ] ⬜ Register the **Google-held app-signing SHA-256** with any backend/`assetlinks.json`
  that pins fingerprints (common launch-day breakage). Gateway ed25519 pinning is app-level,
  unaffected.
- [ ] ❓ **New-personal-account closed test: 12 testers × 14 continuous days** (post-Nov-13-2023
  personal accounts). **Organization accounts are exempt.** → Confirm account type; if
  personal, budget ~2 weeks before production.
- [ ] ⬜ (optional) **Play Integrity** to gate premium entitlement / relay access server-side.

## 8. Post-launch (not gating)

- [ ] VPN "Verified" badge later (needs Org account + MASA L2 + 10k installs + 250 reviews +
  90 days).
- [x] ✅ ~~Optional Play Billing for fiat reach.~~ **Done** (2026-08-09) — see §9.

## 9. Play Billing / IAP setup (added 2026-08-09)

The Play build sells one subscription product **`premium`** (base plans **`premium-monthly`**
$1.99/mo, **`premium-annual`** $14.99/yr) via Play Billing (react-native-iap); purchases carry
`obfuscatedExternalAccountId` = the device's pseudonymous payment code. Receipts are verified
by the payments bridge (docs/18-payments-bridge.md) at pay.cumulusvpn.com; entitlement stays
chain-only (gateways unchanged). Setup, in order:

- [ ] ⬜ **Merchant account** (payments profile) set up and verified in the Play Console —
  nothing sells without it.
- [ ] ⬜ **Subscription product `premium`** created (Monetize → Products → Subscriptions) with
  base plans **`premium-monthly`** ($1.99/month) and **`premium-annual`** ($14.99/year), both
  auto-renewing, activated.
- [ ] ⬜ **RTDN wired:** Cloud Pub/Sub topic for Real-time developer notifications, with a
  **push subscription** to `https://pay.cumulusvpn.com/v1/google/rtdn` using **OIDC auth**;
  topic set in Play Console → Monetize → Monetization setup. This is how the payments bridge
  learns about renewals/cancellations. Send a test notification and verify receipt.
- [ ] ⬜ **App content re-declarations:** Store settings → **In-app purchases: Yes**; update
  the **VpnService declaration** (digital-goods answer now Yes via Play Billing — see
  `vpnservice-declaration.md`).
- [ ] ⬜ **Data safety re-submitted** per the updated `data-safety.md` (Financial info →
  Purchase history: Collected, not shared, App functionality; payment info itself handled by
  Google Play).
- [ ] ⬜ **License testers** added (Play Console → Settings → License testing) and the full
  purchase/cancel/renewal flow exercised with test purchases before rollout.
- [ ] ⬜ **Flip `iapPurchase.android = true` in the Cloudflare KV BEFORE rollout** (the flag
  fails closed OFF; reviewers/users must be able to reach the declared subscription). After
  rollout it is an emergency kill switch only.

## 10. Promo codes & vouchers (added 2026-08-10)

- [ ] ⬜ **Play promo codes** (the store-sanctioned code path in the Play build): Play Console →
  Monetize → **Promo codes** → create a campaign for the `premium` subscription (note Google's
  per-quarter quantity limits). The app offers "Redeem a Play promo code" on the Upgrade screen
  (`openRedeemOfferCodeAndroid`); redemptions arrive as ordinary Play Billing purchases through
  the bridge — no bridge configuration needed.
- [ ] ⬜ **Our voucher codes**: the in-app redeem box is gated by the `voucherRedeem` flag —
  **must stay OFF in KV while a Play build is live** (Play Payments policy; same binary as the
  direct APK). Play users redeem our codes at vpn.cumulusvpn.com using the Device code in
  Settings → About.
- [ ] ⬜ Dashboard: `BRIDGE_ADMIN_TOKEN` secret set on the dashboard worker so the Vouchers
  admin panel works (see clients/dashboard/wrangler.jsonc setup comment).

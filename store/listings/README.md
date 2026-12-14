# Store listings (one JSON file per locale)

`store/listings/<locale>.json` is the single source for the Google Play and App Store listing text
and for the screenshot captions. `en.json` is the approved English source; the other files are
transcreations of it. `<locale>` is the app's locale code (`clients/core-ts` `SUPPORTED_LOCALES`).

Copy that is not text in these files (category, contact, privacy URL, IAP table, EULA, store
settings, rationale) stays in `store/play/listing.md` and `store/app-store/listing.md`.

## Schema

```json
{
  "locale": "de",
  "play": {
    "code": "de-DE",
    "title": "",
    "shortDescription": "",
    "fullDescription": "",
    "whatsNew": ""
  },
  "appStore": {
    "code": "de-DE",
    "name": "",
    "subtitle": "",
    "promotionalText": "",
    "keywords": "",
    "description": "",
    "whatsNew": ""
  },
  "screenshots": {
    "connect": { "label": "", "headline": "" },
    "privacy": {},
    "countries": {},
    "tier": {},
    "killswitch": {},
    "multihop": {},
    "dns": {},
    "brand": {}
  }
}
```

- `appStore` is `null` for `fa` and `sw` (no App Store localization for them).
- `label` is the caption kicker (upper case where the script has case). `headline` uses `\n` for
  the line break (at most two lines).
- `whatsNew` is the release note of the 26-language release.
- All eight screenshot keys exist in every file. Play uses all eight, in the order
  connect, privacy, countries, tier, killswitch, multihop, dns, brand. The App Store uses six
  (no `tier`, no `dns`): connect, privacy, countries, killswitch, multihop, brand.

## Language codes

- Play: ar, da-DK, de-DE, el-GR, en-US, es-419, fa, fi-FI, fr-FR, hi-IN, id, it-IT, ja-JP, ko-KR,
  no-NO, nl-NL, pl-PL, pt-BR, ru-RU, sv-SE, sw, th, tr-TR, uk, vi, zh-CN.
- App Store Connect: ar-SA, da, de-DE, el, en-US, es-MX, fi, fr-FR, hi, id, it, ja, ko, no, nl-NL,
  pl, pt-BR, ru, sv, th, tr, uk, vi, zh-Hans.

## Limits (counted in code points, `[...str].length`)

| Store | Field | Max |
|---|---|---|
| Play | title | 30 |
| Play | shortDescription | 80 |
| Play | fullDescription | 4000 |
| Play | whatsNew | 500 |
| App Store | name, subtitle | 30 |
| App Store | promotionalText | 170 |
| App Store | keywords | 100 (comma-separated, no space after a comma, no duplicate token) |
| App Store | description, whatsNew | 4000 |

## Rules the validator enforces

`clients/mobile/src/i18n/storeListings.test.ts` checks every file:

- the limits above, the language codes, the keyword format, and that `appStore` is `null` exactly
  for `fa` and `sw`;
- `CumulusVPN` in the Play title and the App Store name, and the WireGuard trademark line (the last paragraph, containing "WireGuard") closing both
  descriptions;
- no cryptocurrency, wallet, voucher or blockchain word and no FLUX ticker in any App Store field
  or iOS caption (the per-language lists are `IOS_BANNED` in `src/i18n/storeBanned.ts`, shared with
  the app-catalog guard `storeWording.test.ts`);
- no word for "free" (taken from the app catalog's `tier_free`), no price and no digit in iOS
  captions;
- every screenshot key present with a non-empty label and headline;
- labels upper-cased where the script has case (`toLocaleUpperCase(locale)` leaves them unchanged);
- headlines of at most two lines, none empty.

Run it with `cd clients/mobile && npx jest src/i18n/storeListings`.

## Writing rules

Terminology matches the app catalog of that locale (`clients/mobile/src/i18n/locales/<locale>.ts`).
Keep in Latin script and untranslated: CumulusVPN, Cumulus VPN, WireGuard, Flux, Flux Cloud, Tor,
Block Store, Keychain, VpnService, prices and URLs. A caption claims only what its screenshot
shows. No "anonymous", "untraceable", "military-grade", "fastest" or speed promise.

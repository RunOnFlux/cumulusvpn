# App Store Connect — Listing (CumulusVPN, iOS)

Primary locale: **English (U.S.)**. Bundle ID: `com.cumulusvpn.app` · Tunnel extension:
`com.cumulusvpn.app.PacketTunnel`

**The listing text is not in this file.** Name, subtitle, promotional text, keywords, description
and "What's New" for the 24 App Store languages (all but `fa` and `sw`) live in
`store/listings/<locale>.json` (English source: `store/listings/en.json`; schema, limits and
validator: `store/listings/README.md`). Paste from there. Character limits are Apple's: name 30,
subtitle 30, promotional text 170, keywords 100, description 4000, what's new 4000.

---

## Why the copy reads the way it does (English)

**Name** (`CumulusVPN`, 10 chars): unchanged; the name is the brand and stays clear of the crowded
generic names (the generic "FluxVPN" name is crowded on the stores, see docs/08). "Powered by Flux
Cloud" is described in the body rather than in the name, to keep the name clearable and distinct.

**Subtitle** (`Stay private. No sign-up.`, 25 chars): outcome first, then the thing that makes this
app different. "VPN" is already in the name and the keywords, so the subtitle does not need to
repeat it. Alternate that keeps the word visible: `Private VPN. No sign-up.` (24).

**Promotional text** (149 chars; editable anytime without review): situations the reader
recognises, then the two differentiators, then how little effort it takes. No price wording.

**Keywords** (95 chars): `cumulus` and `vpn` stay as standalone tokens. Apple indexes
name + subtitle + keywords as one token set, and it is undocumented whether it splits the compound
`CumulusVPN` into `cumulus` + `vpn`. If it does not, the very common query "cumulus vpn" matches
only the `vpn` half and we lose our own brand search; the standalone token removes that risk
(`cumulus` is not a repeat of `cumulusvpn`, it is the token that might otherwise not exist).
`private`, `sign` and `up` are covered by the subtitle, so they are not repeated. `anonymous` is
removed because the listing says the app is not anonymity software, and a keyword should not
contradict that (this costs some search volume and was the owner's call). `tunnel` is replaced by
`kill switch` and `multi hop`, which are real features people search for. No competitor names
(Apple rejects those), no price words, no coin ticker.

**Description**: same structure as the Play text, with the Keychain backup, Apple subscription
names, prices, EULA and privacy links (Guideline 3.1.2). No words from the iOS exclusion list
(cryptocurrency, wallet, voucher, blockchain, the FLUX ticker); "Flux" appears only as the brand.
Split tunneling is not mentioned on iOS (owner decision 2026-12-10). "Premium belongs to your key,
not to an account" follows the app's own wording.

---

## Support URL
```
https://cumulusvpn.com/support
```

## Marketing URL (optional)
```
https://cumulusvpn.com
```

## Privacy Policy URL (required for apps with accounts/data; we still provide it)
```
https://cumulusvpn.com/privacy
```

## In-App Purchases (shown on the product page)

Two auto-renewable subscriptions, App Store Connect subscription group **"Premium"**. Their
display names + prices appear on the product page under "In-App Purchases" once approved:

| Product ID | Display name | Price |
|---|---|---|
| `cvpn.premium.monthly` | Premium Monthly | $1.99 / month |
| `cvpn.premium.annual` | Premium Annual | $14.99 / year |

**Auto-renewable subscription metadata requirements (Guideline 3.1.2):** the app metadata must
carry a functional **Terms of Use (EULA)** link and the **Privacy Policy** link. We use Apple's
standard EULA, so no custom EULA upload — it is referenced in the description (see
`store/listings/<locale>.json`):

- Terms of Use (EULA): `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`
- Privacy Policy: `https://cumulusvpn.com/privacy`

Both links are also reachable in-app from the subscribe section (alongside Restore Purchases
and the Manage Subscription link) — keep the metadata and in-app links in sync.

## Copyright
```
2026 CumulusVPN
```

## Primary Category
```
Utilities
```
## Secondary Category (optional)
```
Productivity
```

## What's New in This Version (release notes, first release — historical)
```
First public release of CumulusVPN.
- One-tap WireGuard connection, no account required
- Free tier included
- Server picker with live latency
- Optional multi-hop for maximum privacy
- Zero activity logs, RAM-only server state
```

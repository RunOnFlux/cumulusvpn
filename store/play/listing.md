# Google Play — Store Listing (CumulusVPN, Android)

Package name: `com.cumulusvpn.app` · Default language: **English (United States)**.

**The listing text is not in this file.** Title, short description, full description and
"What's new" for all 26 languages live in `store/listings/<locale>.json` (English source:
`store/listings/en.json`; schema, limits and validator: `store/listings/README.md`). Paste from
there. Character limits are Google's: title 30, short description 80, full description 4000,
what's new 500.

---

## Why the copy reads the way it does (English)

**Title** (`CumulusVPN: Private No-Log VPN`, 30 chars): adds the searchable phrase "private vpn"
next to "no-log" and keeps the exact brand. "Free" is deliberately absent; Play's metadata policy
does not allow it in titles. Fallback if a locale cannot fit: `CumulusVPN: No-Log VPN` (22). In
other languages: the brand plus the local phrase for "no-log VPN".

**Short description** (79 chars): opens with what the user gets, keeps the spaced brand
"Cumulus VPN" as the first words for brand search, and keeps the free plan. "Decentralized",
"WireGuard" and "Flux" move to the full description, which Play also indexes. Play has no
keywords field, so title + short description + full description are the whole index, and the
spaced form "Cumulus VPN" would otherwise appear in none of them (every other mention is the
compound `CumulusVPN`). Users who type "cumulus vpn" are searching for us by name.

**Full description**: every header is an outcome for the user; the first two lines work alone as
the collapsed preview; both brand spellings stay in the first sentence; the speed cap is stated
in plain numbers so the free plan sets the right expectation. "Premium belongs to your key, not
to an account" follows the app's own wording (recovery key restores Premium on a new phone). If
the 100 KB/s cap changes, the listings change too.

**What's new** (26-language release): says what the user can now do, then the fact.

---

## Application Type & Category
- Application type: **Applications**
- Category: **Tools**
- Tags: VPN, privacy, security

## Contact Details
- Email: `info@cumulusvpn.com`
- Website: `https://cumulusvpn.com`
- Phone: optional (leave blank if none)

## Privacy Policy URL (required)
```
https://cumulusvpn.com/privacy
```

## Store Settings
- Contains ads: **No**
- In-app purchases: **Yes ($1.99–$14.99)** — one subscription product `premium`, base plans
  `premium-monthly` ($1.99/mo) / `premium-annual` ($14.99/yr) via Google Play Billing (see
  billing stance doc; FLUX remains web/direct-APK only and is never sold in the Play build)

## What's new (release notes, first release — historical)
```
First public release of CumulusVPN.
- One-tap WireGuard connection, no account required
- Free tier included; optional premium subscription for higher speeds
- Server picker with live latency
- Optional multi-hop for maximum privacy
- Zero activity logs, RAM-only server state
```

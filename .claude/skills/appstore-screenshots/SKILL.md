---
name: appstore-screenshots
description: Generate Apple App Store screenshots for CumulusVPN — iOS captures framed in the official Apple iPhone bezel on the brand sky gradient, cyan Menlo kicker + Inter headline. Exact Apple 6.9"/6.7"/6.5" sizes. Captions come from store/listings/<lc>.json; raws are per locale.
---

# App Store Screenshot Compositor (iOS)

Generates Apple App Store phone screenshots for CumulusVPN. Renders at master
resolution (1320×2868, iPhone 16 Pro Max / 6.9") and exports 6.7" (1290×2796)
and 6.5" (1242×2688). Seats captures in the **official Apple iPhone bezel**
(`assets/frames/`, Apple marketing artwork — sanctioned, rejection-safe
framing) on the app's sky gradient.

> Play Store screenshots use a **separate** skill: `playstore-screenshots`
> (Android emulator, Pixel bezel, Play sizes). Do not mix the two.

## Capture the raws (iOS)

Raws must show real UI with no dev chrome (metro banner, dev menu, inspector)
— use a Release build.

1. Build + install on the simulator:
   ```bash
   cd clients/mobile/ios
   xcodebuild -workspace CumulusVPN.xcworkspace -scheme CumulusVPN \
     -configuration Release \
     -destination 'platform=iOS Simulator,name=iPhone 16 Pro Max' \
     -derivedDataPath build/release-shots build
   xcrun simctl boot "iPhone 16 Pro Max" || true
   xcrun simctl install "iPhone 16 Pro Max" \
     build/release-shots/Build/Products/Release-iphonesimulator/CumulusVPN.app
   xcrun simctl launch "iPhone 16 Pro Max" com.cumulusvpn.app
   ```
2. **Screenshot mode — needed for `connect.png` and `countries.png`.**
   Packet-tunnel extensions do NOT run on the iOS Simulator, so the app can
   never reach `connected` there; and latency is measured live, so the country
   ratings depend on where the capture machine sits (from Asia-Pacific every
   European node reads 300–800 ms and the whole list renders "Good").

   `CVPN_SCREENSHOT=1` swaps both for fixed demo data — see
   `clients/mobile/src/lib/screenshot.ts` for the honesty rules the data has to
   satisfy (representative-not-invented latencies; throughput under the free
   tier's own 100 KB/s cap; no fabricated features).

   Xcode does **not** forward the env var to Metro's build phase, so build the
   bundle separately and drop it into the `.app`:
   ```bash
   cd clients/mobile
   CVPN_SCREENSHOT=1 npx react-native bundle --platform ios --dev false \
     --entry-file index.js --bundle-output /tmp/demo.jsbundle --reset-cache
   APP=ios/build/release-shots/Build/Products/Release-iphonesimulator/CumulusVPN.app
   cp /tmp/demo.jsbundle "$APP/main.jsbundle"
   xcrun simctl install "iPhone 16 Pro Max" "$APP"
   ```
   Then tap Connect — it enters the demo session without the native module.

   **The demo data cannot ship.** `metro.config.js` resolves `./screenshot` to
   `./screenshot.stub` unless `CVPN_SCREENSHOT=1`, so it never enters a normal
   bundle's dependency graph. Guarding the call sites alone is NOT enough (the
   branches die but the module's constants are still bundled — that leak was
   observed). Before any store upload, prove it:
   ```bash
   cd clients/mobile && yarn verify:no-demo-data
   ```

   A **physical iPhone** capture also works and needs no demo mode
   (`xcrun devicectl`, or Xcode → Devices and Simulators). Any modern ~19.5:9
   iPhone works — the compositor rescales the raw into the bezel, so the capture
   does not have to be 1320×2868. Note you cannot force the 9:41 status bar on a
   real device the way `simctl status_bar` does on a Simulator.
3. Canonical status bar before any Simulator capture:
   ```bash
   xcrun simctl status_bar "iPhone 16 Pro Max" override \
     --time 9:41 --batteryLevel 100 --batteryState charged \
     --dataNetwork wifi --wifiBars 3
   ```
4. Capture each raw to `store/assets/screenshots/raw/ios/<lc>/<key>.png`
   (`<lc>` is the app locale code, e.g. `en`, `de`) — with the app running in
   that locale. Note step 1 left the shell in `clients/mobile/ios`, so return
   to the repo root first:
   ```bash
   cd "$(git rev-parse --show-toplevel)"
   xcrun simctl io "iPhone 16 Pro Max" screenshot \
     store/assets/screenshots/raw/ios/en/countries.png
   ```

   | Raw | View + state |
   |-----|--------------|
   | `connect.png` | ConnectScreen, connected (single-hop) — physical device needed; simulator fallback is the "TAP TO CONNECT" state |
   | `privacy.png` | DisclosureScreen ("What data we collect") |
   | `countries.png` | CountryPickerScreen, sorted country list, latency dots visible |
   | `killswitch.png` | The kill-switch setting (Settings) |
   | `multihop.png` | ConnectScreen, multi-hop route-style selector open, tradeoff copy visible |

   There is no `tier` raw in the iOS set (see Screens & copy). The iPad 13"
   raws live separately in `raw/ios-ipad/<lc>/` and are uploaded unframed; the
   compositor does not process them.

   Only `raw/ios/en/` (and the other `en/` raw dirs) is tracked in git.
   Localized raws (`raw/ios/<other lc>/`) are gitignored — large and
   regenerable.

   Frame 6 (`brand`) needs no raw — it renders from `assets/brand-glyph.png`
   + copy alone.

## Capture (all locales, scripted)

`capture/capture-ios.sh` captures all five raws for every locale from the
real app, driving the Simulator only through `idb` (`~/.local/bin/idb`; never
`pip install fb-idb` into the global Python). Elements are found by label text
from the locale's own catalog (`clients/mobile/src/i18n/locales/<lc>.ts`), so
RTL layouts work, and finding those strings is the check that the UI is in the
right language.

```bash
# once: Wgnest.xcframework, pods, Release build, screenshot-mode bundle
clients/native/wgnest/build-ios.sh
(cd clients/mobile/ios && pod install)   # revert the cosmetic pbxproj churn after
(cd clients/mobile/ios && xcodebuild -workspace CumulusVPN.xcworkspace \
  -scheme CumulusVPN -configuration Release -sdk iphonesimulator \
  -destination 'generic/platform=iOS Simulator' \
  -derivedDataPath "$SCRATCH/dd" build CODE_SIGNING_ALLOWED=NO)
cp -R "$SCRATCH/dd/Build/Products/Release-iphonesimulator/CumulusVPN.app" "$SCRATCH/"
(cd clients/mobile && CVPN_SCREENSHOT=1 npx react-native bundle --platform ios \
  --dev false --entry-file index.js --bundle-output "$SCRATCH/CumulusVPN.app/main.jsbundle" \
  --reset-cache)

# per Simulator: a 12-hour system region, or the clock reads "09:41"
xcrun simctl spawn <UDID> defaults write -g AppleLocale en_US   # then reboot it

.claude/skills/appstore-screenshots/capture/capture-ios.sh --udid <UDID> \
  --app "$SCRATCH/CumulusVPN.app" --set iphone --locales all   # or "de ar ja"
```

- `--set iphone` uses an iPhone 16/17 Pro Max class Simulator (1320×2868) and
  writes `raw/ios/<lc>/`; `--set ipad` uses an iPad Pro 13" (2064×2752) and
  writes `raw/ios-ipad/<lc>/`. `--out` overrides the root.
- Each locale starts from a fresh install, launched with
  `-AppleLanguages "(<tag>)" -AppleLocale <tag>` (`pt` → `pt-BR`,
  `zh` → `zh-Hans`). Order: privacy (first-run disclosure, top), connect
  (demo session, Fast), multihop (Max privacy, disconnected), countries,
  killswitch (Settings, switch on, Connection header at the top).
- After rebooting a Simulator, run `~/.local/bin/idb kill` first: idb keeps a
  dead touch connection and drops every tap (the script stops with a message).
- It warns when a translation pushes the disclosure's "Your plan" bullet
  (purchase wording) into the privacy frame. Look at every raw before
  composing; the script checks state, not pixels.

## Generate

```bash
cd .claude/skills/appstore-screenshots
python3 compositor.py --locale en
python3 compositor.py --only connect --locale de --preview
python3 compositor.py --locale all          # every locale with an appStore listing
python3 compositor.py --locale en --dry-run
```

A missing raw is a hard error that names every missing file (nothing renders
for that locale).

| Flag | Description |
|------|-------------|
| `--locale` | Locale code (e.g. `en`, `de`) or `all` = every `store/listings/<lc>.json` whose `appStore` is non-null (all but fa, sw) |
| `--only` | Render only specific screen keys |
| `--raw-dir` | Override the raw root; raws are read from `<raw-dir>/<locale>/` (default `store/assets/screenshots/raw/ios/`) |
| `--output-dir` | Override output dir (default `output/`) |
| `--dry-run` | Show copy resolution without rendering |
| `--preview` | Open results in Preview.app (macOS) |

Pipeline check without the app: `python3 tests/smoke_test.py`

## Screens & copy

- Screens: `config/screens.yaml` — connect, privacy, countries, killswitch,
  multihop (`hero`) + brand (`brand`, the no-device closing frame). The iOS set
  has no `tier` or `dns` frame (Apple 2.3.7 history is in the file's comments).
- Copy: read from `store/listings/<lc>.json` → `screenshots.<key>.{label,
  headline}`. Label = kicker caps (1-2 words); headline = one benefit claim,
  `\n` is a hard line break. Captions are authored in the listing files (schema
  and rules in `store/listings/README.md`), not in this skill; there is no
  auto-translate. iOS captions carry no "free"/price/number/trial wording, which
  `clients/mobile/src/i18n/storeListings.test.ts` enforces.
- Locales: `--locale all` iterates listings with a non-null `appStore` block.

## Caption fonts and scripts

`lib/fonts.py` picks the caption fonts by locale (system files, not vendored):

| Locales | Headline | Kicker |
|---|---|---|
| Latin (en, es, pt, fr, de, it, nl, sv, da, nb, fi, sw, id) | Inter Bold | Menlo Bold, tracked |
| el, ru, uk, tr, pl | SF Pro Bold (the vendored Inter is a Latin subset) | Menlo Bold, tracked |
| vi | SF Pro Bold | SF Mono Bold, tracked |
| ar, fa | Tahoma Bold, right to left (covers the Latin in "VPN خاص") | same, untracked |
| hi | Kohinoor Devanagari Bold | same, untracked |
| th | Thonburi Bold | same, untracked |
| zh | Hiragino Sans GB W6 (PingFang SC is not a file on macOS) | same, untracked |
| ja | Hiragino Sans W6 | same, untracked |
| ko | Apple SD Gothic Neo Bold | same, untracked |

Untracked kickers are set 1.12x the Menlo kicker size so they read at a
similar weight. Text is shaped by raqm with the locale's language and
direction (the compositor refuses to run on a Pillow without raqm). Kicker and
headline lines auto-fit: each steps down from its master size to at most 70% of
it until it fits the text box; past that the render fails naming the line, so
shorten the copy. Before rendering, every requested locale and screen is
fitted (also on `--dry-run`) and all failures are reported in one error, so
`--locale all --dry-run` validates every caption. A missing font file, a TTC face that changed, or a caption
character the font has no glyph for is also a hard error naming the font.

## QC gate (before copying finals to `store/assets/screenshots/ios/`)

For every composed frame: (a) headline legible at **25% zoom**; (b) status bar
shows 9:41; (c) no dev/debug UI anywhere; (d) copy claims nothing the frame
doesn't show (honesty rule from `store/assets-checklist.md`); (e) identical
layout geometry across frames; (f) exports are RGB with no alpha.

## Output

```
output/apple/<lc>/iphone-6.9/NN-key.png   # 1320×2868 (master slot)
output/apple/<lc>/iphone-6.7/NN-key.png   # 1290×2796 (also fits the 6.9" slot)
output/apple/<lc>/iphone-6.5/NN-key.png   # 1242×2688 (ASC's separate 6.5" slot)
```

`output/` is gitignored. Only English finals are tracked: copy `en` finals to
`store/assets/screenshots/ios/` for the App Store Connect upload. Localized
finals are NOT committed (size); upload them from `output/`. ASC's 6.5" slot is
NOT filled by the 6.9" set — upload `iphone-6.5` there.

## Requirements

- Screenshots must be exact device pixel dimensions and accurately depict the
  app (App Store Review 2.3.3 / 2.3.10).
- Python 3.12+, Pillow built with raqm (`python3 -c "from PIL import features;
  print(features.check('raqm'))"` must print True; it shapes Arabic, Devanagari
  and Thai), numpy, PyYAML. Inter Bold is vendored in `assets/fonts/`; every
  other face is a macOS system font (see Caption fonts).

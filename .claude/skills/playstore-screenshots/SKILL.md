---
name: playstore-screenshots
description: Generate Google Play Store screenshots for CumulusVPN — Android emulator captures framed in a Pixel bezel on the brand sky gradient, cyan Menlo kicker + Inter headline. Play-compliant phone size (1080×2160, 2:1). Captions come from store/listings/<lc>.json; raws are per locale.
---

# Play Store Screenshot Compositor (Android)

Generates Google Play phone screenshots for CumulusVPN. Renders at **1080×2160**
(exactly 2:1 — the max ratio Play allows) and seats Android emulator captures
in a **Pixel bezel** (`assets/frames/`, self-rendered, no third-party rights)
on the app's sky gradient — visual parity with the App Store set.

> App Store screenshots use a **separate** skill: `appstore-screenshots`
> (iOS Simulator, official iPhone bezel, Apple sizes). Do not mix the two.

## Capture (scripted, all locales)

`capture/capture-android.sh` drives the installed release build over adb and
writes every raw for every app locale:

```bash
S=.claude/skills/playstore-screenshots/capture/capture-android.sh
$S --serial <phone serial> --set phone  --locales "de ar ja"   # spot-check first
$S --serial <phone serial> --set phone  --locales all
$S --serial emulator-5554   --set tablet --locales all
```

- Output: `raw/android/<lc>/<key>.png` (phone) or `raw/android-tablet/<lc>/<key>.png`
  (tablet); `--out` overrides the root, `--keys` limits the screens.
- Per locale it sets the per-app locale (`cmd locale set-app-locales`; `pt` →
  `pt-BR`, `zh` → `zh-Hans`), relaunches, and stops unless the Connect screen
  shows that locale's own strings. Elements are found in `uiautomator dump` by
  the catalog strings (`capture/strings.mjs` reads
  `clients/mobile/src/i18n/locales/<lc>.ts`), so RTL layouts need nothing special.
- States: `tier` Settings top; `killswitch` kill switch on, "Connection" header
  at the top; `dns` AdGuard DNS selected, "DNS" header at the top, disconnected;
  `privacy` Settings → "What data we collect"; `countries` picker; `connect`
  connected, Fast; `multihop` connected, Multi-hop → Max privacy.
- Demo-mode status bar (09:41, full wifi/battery) is set before and cleared
  after. Some phones (Pixel 6 Pro) ignore the "hide notification icons" demo
  command, so on `--set phone` `capture/maskbar.py` (needs Pillow) paints the
  strip between the clock and the wifi icon with the screen colour. On exit (also on error) it restores the app
  locale to the system default and the kill switch, DNS choice and route style
  read before the run, and disconnects. The device must be unlocked; it never
  taps a purchase button.
- The first run on a fresh install is handled (disclosure Continue, VPN consent,
  notification prompt denied). `CAPTURE_DEBUG_DIR=<dir>` keeps a screenshot of
  the screen where the script gave up.
- Needs adb, python3 (+ Pillow for the phone set) and Node 22.18+ (strips
  TypeScript types natively).
- Look at a few raws before composing: language, state, status bar, nothing
  personal on screen.

## Capture the raws (Android emulator, by hand)

`VpnService` works on the emulator, so connected-state frames CAN be captured
there (unlike the iOS Simulator). Use a release build — no dev chrome (metro
banner, dev menu).

1. Boot a Pixel AVD (Android Studio → Device Manager, or `emulator @<avd>`),
   then install + launch a release build:
   ```bash
   cd clients/mobile
   yarn android --mode release
   ```
2. Clean status bar via demo mode (before any capture):
   ```bash
   adb shell settings put global sysui_demo_allowed 1
   adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0941
   adb shell am broadcast -a com.android.systemui.demo -e command network -e wifi show -e level 4
   adb shell am broadcast -a com.android.systemui.demo -e command battery -e plugged false -e level 100
   adb shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false
   ```
   When done capturing:
   ```bash
   adb shell am broadcast -a com.android.systemui.demo -e command exit
   ```
3. Capture each raw to `store/assets/screenshots/raw/android/<lc>/<key>.png`
   (`<lc>` is the app locale code, e.g. `en`, `de`; run the app in that
   locale) — note step 1 left the shell in `clients/mobile`, so return to the repo root
   first:
   ```bash
   cd "$(git rev-parse --show-toplevel)"
   adb exec-out screencap -p > store/assets/screenshots/raw/android/en/countries.png
   ```

   | Raw | View + state |
   |-----|--------------|
   | `connect.png` | ConnectScreen, connected (single-hop), city visible |
   | `privacy.png` | DisclosureScreen ("What data we collect") |
   | `countries.png` | CountryPickerScreen, sorted country list, latency dots visible |
   | `tier.png` | SettingsScreen, free tier — "Limited to 100 KB/s — tap to upgrade" row visible |
   | `killswitch.png` | The kill-switch setting (Settings) |
   | `multihop.png` | ConnectScreen, multi-hop route-style selector open, tradeoff copy visible |
   | `dns.png` | The private-DNS / tracker-blocking setting (Settings) |

   Frame 8 (`brand`) needs no raw — it renders from `assets/brand-glyph.png`
   + copy alone.

   Tablet raws (Play 7"/10" slots) live separately in
   `raw/android-tablet/<lc>/` and are uploaded unframed; the compositor does
   not process them.

   Only `raw/android/en/` (and the other `en/` raw dirs) is tracked in git.
   Localized raws (`raw/android/<other lc>/`) are gitignored — large and
   regenerable.

## Generate

```bash
cd .claude/skills/playstore-screenshots
python3 compositor.py --locale en
python3 compositor.py --only connect --locale de --preview
python3 compositor.py --locale all          # every locale with a play listing
python3 compositor.py --locale en --dry-run
```

A missing raw is a hard error that names every missing file (nothing renders
for that locale).

| Flag | Description |
|------|-------------|
| `--locale` | Locale code (e.g. `en`, `de`) or `all` = every `store/listings/<lc>.json` with a `play` block (all 26) |
| `--only` | Render only specific screen keys |
| `--raw-dir` | Override the raw root; raws are read from `<raw-dir>/<locale>/` (default `store/assets/screenshots/raw/android/`) |
| `--output-dir` | Override output dir (default `output/`) |
| `--dry-run` | Show copy resolution without rendering |
| `--preview` | Open results in Preview.app (macOS) |

Pipeline check without the app: `python3 tests/smoke_test.py`

## Screens & copy

- Screens: `config/screens.yaml` — connect, privacy, countries, tier,
  killswitch, multihop, dns (`hero`) + brand (`brand`, the no-device closing
  frame). Play keeps the `tier` frame; the App Store set drops it.
- Copy: read from `store/listings/<lc>.json` → `screenshots.<key>.{label,
  headline}` — the same captions the App Store skill uses. Label = kicker caps
  (1-2 words); headline = one benefit claim, `\n` is a hard line break.
  Captions are authored in the listing files (schema and rules in
  `store/listings/README.md`), not in this skill; there is no auto-translate.
- Locales: `--locale all` iterates listings with a `play` block.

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

## QC gate (before copying finals to `store/assets/screenshots/android/`)

For every composed frame: (a) headline legible at **25% zoom**; (b) status bar
shows 09:41 demo mode; (c) no dev/debug UI anywhere; (d) copy claims nothing
the frame doesn't show (honesty rule from `store/assets-checklist.md`);
(e) identical layout geometry across frames; (f) exports are RGB with no alpha
(Play rejects alpha PNGs).

## Output

```
output/google/<lc>/phone/NN-key.png   # 1080×2160 (2:1)
```

`output/` is gitignored. Only English finals are tracked: copy `en` finals to
`store/assets/screenshots/android/` for the Play Console upload (2–8 phone
screenshots; ≥4 at 1080px+ for promotion eligibility). Localized finals are NOT
committed (size); upload them from `output/`.

## Requirements

- Play phone screenshots: PNG/JPEG, no alpha, each side 320–3840px, longer
  side ≤ 2× shorter. Framing is allowed; the Pixel bezel is self-rendered
  (no third-party rights).
- Python 3.12+, Pillow built with raqm (`python3 -c "from PIL import features;
  print(features.check('raqm'))"` must print True; it shapes Arabic, Devanagari
  and Thai), numpy, PyYAML. Inter Bold is vendored in `assets/fonts/`; every
  other face is a macOS system font (see Caption fonts).

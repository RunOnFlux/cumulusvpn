#!/usr/bin/env bash
# Capture the App Store raws (connect, privacy, countries, killswitch, multihop)
# from the real app on an iOS Simulator, once per app locale.
#
#   capture-ios.sh --udid <UDID> --app <path/to/CumulusVPN.app> \
#     [--locales "de ar ja" | all] [--set iphone|ipad] [--out <raw root>]
#
# --app must be a Release iphonesimulator build whose main.jsbundle was built
# with CVPN_SCREENSHOT=1 (see ../SKILL.md, "Capture"). Without it the connect
# frame cannot reach `connected` on the Simulator.
# --out defaults to store/assets/screenshots/raw/ios (iphone) or
# raw/ios-ipad (ipad); files land in <out>/<lc>/<key>.png.
#
# Every locale starts from a fresh install (uninstall + install), so the
# first-run disclosure is the privacy frame and the kill switch starts off.
# The UI is driven only through idb, finding elements by the label text from
# the locale's own catalog (clients/mobile/src/i18n/locales/<lc>.ts), never by
# fixed coordinates, so RTL locales work. Bash 3.2 compatible.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(git -C "$here" rev-parse --show-toplevel)"
IDB="${IDB:-$HOME/.local/bin/idb}"
export IDB
UI="python3 $here/ui.py"
BUNDLE=com.cumulusvpn.app
ALL_LOCALES="ar da de el en es fi fr hi id it ja ko nb nl pl pt ru sv th tr uk vi zh"

udid="" app="" locales="all" set="iphone" out=""
while [ $# -gt 0 ]; do
  case "$1" in
    --udid) udid="$2"; shift 2 ;;
    --app) app="$2"; shift 2 ;;
    --locales) locales="$2"; shift 2 ;;
    --set) set="$2"; shift 2 ;;
    --out) out="$2"; shift 2 ;;
    -h|--help) sed -n '2,18p' "$0"; exit 0 ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
done
[ -n "$udid" ] || { echo "--udid is required" >&2; exit 2; }
[ -d "$app" ] || { echo "--app must point at a built CumulusVPN.app" >&2; exit 2; }
[ -x "$IDB" ] || { echo "idb not found at $IDB" >&2; exit 2; }
case "$set" in
  iphone) : "${out:=$repo/store/assets/screenshots/raw/ios}" ;;
  ipad) : "${out:=$repo/store/assets/screenshots/raw/ios-ipad}" ;;
  *) echo "--set must be iphone or ipad" >&2; exit 2 ;;
esac
[ "$locales" = all ] && locales="$ALL_LOCALES"

# The status bar is drawn by the system, in the Simulator's own region, not the
# app's: a 24-hour region renders the override as "09:41". Apple's convention
# is "9:41", so the device itself must use a 12-hour region such as en_US.
sys_locale="$(xcrun simctl spawn "$udid" defaults read -g AppleLocale 2>/dev/null || true)"
if [ "$sys_locale" != en_US ]; then
  echo "Simulator region is '$sys_locale'; set it to en_US so the clock reads 9:41:" >&2
  echo "  xcrun simctl spawn $udid defaults write -g AppleLocale en_US" >&2
  echo "  xcrun simctl spawn $udid defaults write -g AppleLanguages -array en-US" >&2
  echo "  then shut the Simulator down and boot it again." >&2
  exit 2
fi

# App locale code -> the Apple language tag the app's .lproj folders use.
apple_tag() {
  case "$1" in
    pt) echo pt-BR ;;
    zh) echo zh-Hans ;;
    *) echo "$1" ;;
  esac
}

log() { echo "[$lc] $*" >&2; }
die() { log "ERROR: $*"; exit 1; }

# s <key>: the string for <key> in the current locale's catalog.
s() { $UI str "$catalog" "$1" || die "no catalog key $1"; }

# wait_for <text> [exact|contains] [timeout s]: block until visible.
wait_for() {
  local text="$1" mode="${2:-exact}" limit="${3:-20}" i=0
  while [ $i -lt $((limit * 2)) ]; do
    $UI find "$udid" "$text" "$mode" >/dev/null 2>&1 && return 0
    sleep 0.5; i=$((i + 1))
  done
  $UI labels "$udid" >&2 || true
  die "timed out waiting for \"$text\""
}

# tap <text> [exact|contains]: tap the centre of the element with that label.
tap() {
  local xy err
  xy="$($UI find "$udid" "$1" "${2:-exact}")" || die "not on screen: \"$1\""
  # shellcheck disable=SC2086
  err="$("$IDB" ui tap --udid "$udid" $xy 2>&1 || true)"
  # After a Simulator reboot idb keeps a dead HID connection and silently drops
  # every tap ("dtuhidd connection ... invalidated"). `idb kill` resets it.
  case "$err" in
    *invalidated*) die "idb's touch connection is stale; run '$IDB kill' and retry" ;;
  esac
}

# press <text> <mode> <expect> <expect mode>: tap, then wait for <expect>;
# one retry if the first tap landed before the control was interactive.
press() {
  tap "$1" "$2"
  local i=0
  while [ $i -lt 16 ]; do
    $UI find "$udid" "$3" "$4" >/dev/null 2>&1 && return 0
    sleep 0.5; i=$((i + 1))
  done
  log "retrying tap on \"$1\""
  tap "$1" "$2"
  wait_for "$3" "$4" 20
}

shot() {
  sleep "${2:-1}"
  xcrun simctl io "$udid" screenshot "$out/$lc/$1.png" >/dev/null 2>&1 \
    || die "screenshot $1 failed"
  log "$1.png"
}

# Scroll Settings so the Connection header sits just under the title bar,
# measuring after each slow swipe instead of trusting one fixed distance.
scroll_to_connection() {
  local header title target top delta i=0
  header="$(s settings_section_connection)"
  title="$(s settings_title)"
  target=$(( $($UI top "$udid" "$title" exact) + 42 ))
  while [ $i -lt 6 ]; do
    top="$($UI top "$udid" "$header" exact)" || die "Connection header not found"
    delta=$((top - target))
    [ $delta -ge -12 ] && [ $delta -le 12 ] && return 0
    # A swipe shorter than the touch slop (~10-20 pt) does not scroll at all,
    # so for a small correction first scroll back by 120 pt, then come in long.
    if [ $delta -gt -40 ] && [ $delta -lt 40 ]; then delta=-120; fi
    "$IDB" ui swipe --udid "$udid" --duration 1.5 --delta 5 \
      220 600 220 $((600 - delta))
    sleep 1.5; i=$((i + 1))
  done
  die "could not scroll the Connection header into place"
}

capture_locale() {
  catalog="$repo/clients/mobile/src/i18n/locales/$lc.ts"
  [ -f "$catalog" ] || die "no catalog $catalog"
  mkdir -p "$out/$lc"
  local tag; tag="$(apple_tag "$lc")"

  xcrun simctl terminate "$udid" "$BUNDLE" >/dev/null 2>&1 || true
  xcrun simctl uninstall "$udid" "$BUNDLE" >/dev/null 2>&1 || true
  xcrun simctl install "$udid" "$app"
  xcrun simctl status_bar "$udid" override --time 9:41 --batteryLevel 100 \
    --batteryState charged --dataNetwork wifi --wifiBars 3
  xcrun simctl launch "$udid" "$BUNDLE" -AppleLanguages "($tag)" \
    -AppleLocale "$tag" >/dev/null

  # privacy: first-run disclosure, top of scroll. Finding the locale's own
  # strings (not English) is the check that the UI is in the right language.
  wait_for "$(s disclosure_continue_label)" exact 40
  wait_for "$(s disclosure_title)" exact
  log "UI language confirmed ($tag)"
  shot privacy 1.5
  # The approved set wants the "Your plan" bullets (purchase wording) below the
  # fold. Long translations push them up; flag it rather than hide it.
  local plan_top btn_top
  plan_top="$($UI top "$udid" "$(s disclosure_plan_1)" exact 2>/dev/null || echo 99999)"
  btn_top="$($UI top "$udid" "$(s disclosure_continue_label)" exact)"
  if [ "$plan_top" -lt "$btn_top" ]; then
    log "WARNING: privacy.png shows the \"Your plan\" purchase bullet (plan_1 at y=$plan_top, button at y=$btn_top)"
  fi
  press "$(s disclosure_continue_label)" exact "$(s connect_btn_connect)" exact

  # connect: screenshot-mode demo session, Fast mode, connected.
  sleep 2
  press "$(s connect_btn_connect)" exact "$(s connect_btn_disconnect)" exact
  shot connect 2.5
  press "$(s connect_btn_disconnect)" exact "$(s connect_btn_connect)" exact

  # multihop: Multi-hop tab, Max privacy chosen, disconnected.
  press "$(s connect_mode_multihop)" exact "$(s connect_mh_max_title)" contains
  tap "$(s connect_mh_max_title)" contains
  shot multihop 1.5

  # countries: back to Fast, open the picker from the location row.
  press "$(s connect_mode_fast)" exact "$(s connect_location_auto)" contains
  press "$(s connect_location_auto)" contains "$(s picker_done)" exact
  shot countries 4
  press "$(s picker_done)" exact "⚙" exact

  # killswitch: Settings, kill switch on, Connection header at the top.
  press "⚙" exact "$(s settings_section_connection)" exact
  local xy
  xy="$($UI switch-near "$udid" "$(s settings_killswitch_title)")" \
    || die "kill switch toggle not found"
  # shellcheck disable=SC2086
  "$IDB" ui tap --udid "$udid" $xy
  sleep 1.5
  scroll_to_connection
  shot killswitch 1

  xcrun simctl terminate "$udid" "$BUNDLE" >/dev/null 2>&1 || true
}

failed=""
for lc in $locales; do
  if ( capture_locale ); then :; else failed="$failed $lc"; fi
done
if [ -n "$failed" ]; then
  echo "FAILED:$failed" >&2
  exit 1
fi
echo "done: $out ($locales)" >&2

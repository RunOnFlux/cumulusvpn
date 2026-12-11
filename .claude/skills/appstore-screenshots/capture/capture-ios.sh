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
# fixed coordinates, so RTL locales work. A missing or empty catalog string, an
# empty UI lookup or a failed simctl/idb call fails that locale loudly (the run
# goes on with the next locale and exits 1 at the end).
# Changes outside the app that are put back on exit (also on error/Ctrl-C): the
# Simulator status-bar override (`simctl status_bar clear`). Bash 3.2 compatible.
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
    -h|--help) sed -n '2,22p' "$0"; exit 0 ;;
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

lc=""
log() { echo "[$lc] $*" >&2; }
die() { log "ERROR: $*"; exit 1; }

# The status-bar override is global to the Simulator: clear it when we stop.
cleanup() { xcrun simctl status_bar "$udid" clear >/dev/null 2>&1 || true; }
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

# Every catalog string the script uses, read once per locale by load_strings so
# a missing or empty one fails the locale up front. (`die` inside `$(s key)`
# would only end that command substitution, never the locale.)
STR_KEYS="disclosure_continue_label disclosure_title disclosure_plan_1
connect_btn_connect connect_btn_disconnect connect_mode_multihop connect_mode_fast
connect_mh_max_title connect_location_auto picker_done
settings_section_connection settings_title settings_killswitch_title"

load_strings() {
  local k v
  for k in $STR_KEYS; do
    v="$($UI str "$catalog" "$k")" || die "no catalog key $k in $catalog"
    [ -n "$v" ] || die "catalog key $k is empty in $catalog"
    eval "S_$k=\$v"
  done
}

# s <key>: the string for <key> (one of STR_KEYS) in the current locale's catalog.
s() { eval "printf '%s\\n' \"\${S_$1}\""; }

# top_of <text> [exact|contains]: frame top (y) of the element; fails if absent.
top_of() {
  local v
  v="$($UI top "$udid" "$1" "${2:-exact}")" || return 1
  case "$v" in ''|*[!0-9-]*) return 1 ;; esac
  echo "$v"
}

# wait_for <text> [exact|contains] [timeout s]: block until visible.
wait_for() {
  local text="$1" mode="${2:-exact}" limit="${3:-20}" i=0
  [ -n "$text" ] || die "wait_for called with empty text"
  while [ $i -lt $((limit * 2)) ]; do
    $UI find "$udid" "$text" "$mode" >/dev/null 2>&1 && return 0
    sleep 0.5; i=$((i + 1))
  done
  $UI labels "$udid" >&2 || true
  die "timed out waiting for \"$text\""
}

# tap <text> [exact|contains]: tap the centre of the element with that label.
tap() {
  local xy err rc=0
  [ -n "$1" ] || die "tap called with empty text"
  xy="$($UI find "$udid" "$1" "${2:-exact}")" || die "not on screen: \"$1\""
  [ -n "$xy" ] || die "no position for \"$1\""
  # shellcheck disable=SC2086
  err="$("$IDB" ui tap --udid "$udid" $xy 2>&1)" || rc=$?
  # After a Simulator reboot idb keeps a dead HID connection and silently drops
  # every tap ("dtuhidd connection ... invalidated"). `idb kill` resets it.
  case "$err" in
    *invalidated*) die "idb's touch connection is stale; run '$IDB kill' and retry" ;;
  esac
  [ "$rc" = 0 ] || die "idb tap on \"$1\" failed ($rc): $err"
}

# press <text> <mode> <expect> <expect mode>: tap, then wait for <expect>;
# one retry if the first tap landed before the control was interactive.
press() {
  [ -n "$3" ] || die "press called with an empty expected text"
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
  [ -s "$out/$lc/$1.png" ] || die "screenshot $1 is empty"
  log "$1.png"
}

# Scroll Settings so the Connection header sits just under the title bar,
# measuring after each slow swipe instead of trusting one fixed distance.
scroll_to_connection() {
  local header title target top delta i=0
  header="$(s settings_section_connection)"
  title="$(s settings_title)"
  top="$(top_of "$title" exact)" || die "Settings title not found"
  target=$((top + 42))
  while [ $i -lt 6 ]; do
    top="$(top_of "$header" exact)" || die "Connection header not found"
    delta=$((top - target))
    [ $delta -ge -12 ] && [ $delta -le 12 ] && return 0
    # A swipe shorter than the touch slop (~10-20 pt) does not scroll at all,
    # so for a small correction first scroll back by 120 pt, then come in long.
    if [ $delta -gt -40 ] && [ $delta -lt 40 ]; then delta=-120; fi
    "$IDB" ui swipe --udid "$udid" --duration 1.5 --delta 5 \
      220 600 220 $((600 - delta)) || die "idb swipe failed"
    sleep 1.5; i=$((i + 1))
  done
  die "could not scroll the Connection header into place"
}

capture_locale() {
  catalog="$repo/clients/mobile/src/i18n/locales/$lc.ts"
  [ -f "$catalog" ] || die "no catalog $catalog"
  mkdir -p "$out/$lc"
  local tag loc; tag="$(apple_tag "$lc")"
  loc="${tag//-/_}"   # AppleLocale uses underscores (pt_BR, zh_Hans); AppleLanguages keeps the tag
  load_strings

  xcrun simctl terminate "$udid" "$BUNDLE" >/dev/null 2>&1 || true
  xcrun simctl uninstall "$udid" "$BUNDLE" >/dev/null 2>&1 || true
  xcrun simctl install "$udid" "$app" || die "simctl install failed"
  xcrun simctl status_bar "$udid" override --time 9:41 --batteryLevel 100 \
    --batteryState charged --dataNetwork wifi --wifiBars 3 || die "status_bar override failed"
  xcrun simctl launch "$udid" "$BUNDLE" -AppleLanguages "($tag)" \
    -AppleLocale "$loc" >/dev/null || die "simctl launch failed"

  # privacy: first-run disclosure, top of scroll. Finding the locale's own
  # strings (not English) is the check that the UI is in the right language.
  wait_for "$(s disclosure_continue_label)" exact 40
  wait_for "$(s disclosure_title)" exact
  log "UI language confirmed ($tag)"
  shot privacy 1.5
  # The approved set wants the "Your plan" bullets (purchase wording) below the
  # fold. Long translations push them up; flag it rather than hide it.
  local plan_top btn_top
  # plan_1 may legitimately be absent from the screen: then it is not below the fold either.
  plan_top="$(top_of "$(s disclosure_plan_1)" exact 2>/dev/null || echo 99999)"
  btn_top="$(top_of "$(s disclosure_continue_label)" exact)" || die "Continue button position unreadable"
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
  [ -n "$xy" ] || die "kill switch toggle has no position"
  # shellcheck disable=SC2086
  "$IDB" ui tap --udid "$udid" $xy || die "idb tap on the kill switch failed"
  sleep 1.5
  scroll_to_connection
  shot killswitch 1

  xcrun simctl terminate "$udid" "$BUNDLE" >/dev/null 2>&1 || true
}

failed=""
# Not `if ( capture_locale )`: errexit is switched off inside a condition, so a
# failing command would not stop the locale. Run it as a plain statement with
# errexit on inside the subshell, and read the status afterwards.
for lc in $locales; do
  set +e
  ( set -e; capture_locale )
  rc=$?
  set -e
  [ "$rc" = 0 ] || failed="$failed $lc"
done
if [ -n "$failed" ]; then
  echo "FAILED:$failed" >&2
  exit 1
fi
echo "done: $out ($locales)" >&2

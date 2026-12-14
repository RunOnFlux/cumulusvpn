#!/usr/bin/env bash
# Capture the raw Play screenshots of the real CumulusVPN app, per app locale.
#
#   capture-android.sh --serial <adb serial> --set phone|tablet \
#       [--locales "de ar ja" | all] [--out <raw root>] [--keys "connect dns ..."]
#
# Writes <out>/<lc>/<key>.png. Default out: store/assets/screenshots/raw/android
# (phone) or .../raw/android-tablet (tablet), relative to the repo root.
#
# The app must already be installed (release build, no dev UI) and have been
# opened once (disclosure accepted, VPN consent given): the script handles the
# first-run disclosure and the system VPN consent dialog if they show up.
#
# Every element is found by text / content-desc from `uiautomator dump`
# (strings read from the app's own catalogs), never by fixed coordinates, so
# RTL locales (ar, fa) work unchanged.
#
# Device state the script changes and puts back on exit (also on error/Ctrl-C):
#   per-app locale -> the value read before the first change (system default
#   when none was set), SystemUI demo mode -> off (and sysui_demo_allowed -> its
#   old value, deleted again when it was unset), kill switch / DNS choice / Fast
#   or multi-hop route style -> the values read before the first capture,
#   VPN -> disconnected. Nothing else is touched; no purchase button is tapped.
# Permission / VPN-consent dialogs are only answered when they name CumulusVPN;
# a dialog from any other app stops the run with an error.
#
# bash 3.2 compatible (macOS /bin/bash). Needs adb, python3 (+Pillow, phone set), node 22.18+.

set -u

PKG=com.cumulusvpn.app
SERIAL=""
SET=phone
LOCALES=all
OUT=""
KEYS="tier killswitch dns privacy countries connect multihop"
ALL_LOCALES="ar da de el en es fa fi fr hi id it ja ko nb nl pl pt ru sv sw th tr uk vi zh"
DNS_PROVIDERS="Cloudflare|Google Public DNS|Quad9|DNS4EU|AdGuard DNS|Cloudflare for Families"

usage() { sed -n '2,27p' "$0" | sed 's/^# \{0,1\}//'; exit "${1:-0}"; }

while [ $# -gt 0 ]; do
  case "$1" in
    --serial) SERIAL="$2"; shift 2 ;;
    --set) SET="$2"; shift 2 ;;
    --locales) LOCALES="$2"; shift 2 ;;
    --out) OUT="$2"; shift 2 ;;
    --keys) KEYS="$2"; shift 2 ;;
    -h|--help) usage 0 ;;
    *) echo "unknown arg: $1" >&2; usage 2 ;;
  esac
done

[ -n "$SERIAL" ] || { echo "--serial is required" >&2; exit 2; }
case "$SET" in phone|tablet) ;; *) echo "--set must be phone or tablet" >&2; exit 2 ;; esac
[ "$LOCALES" = all ] && LOCALES="$ALL_LOCALES"
LOCALES=$(echo "$LOCALES" | tr ',' ' ')

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(git -C "$HERE" rev-parse --show-toplevel)"
if [ -z "$OUT" ]; then
  if [ "$SET" = phone ]; then OUT="$ROOT/store/assets/screenshots/raw/android"
  else OUT="$ROOT/store/assets/screenshots/raw/android-tablet"; fi
fi
WORK="$(mktemp -d "${TMPDIR:-/tmp}/cvpn-capture.XXXXXX")"
UI="$WORK/ui.xml"
STATE="$WORK/original-state"
trap 'rm -rf "$WORK"' EXIT

log() { printf '[%s] %s\n' "$(date +%H:%M:%S)" "$*" >&2; }
die() {
  log "ERROR: $*"
  # CAPTURE_DEBUG_DIR=<dir>: keep a screenshot of the screen the script gave up on.
  [ -n "${CAPTURE_DEBUG_DIR:-}" ] && mkdir -p "$CAPTURE_DEBUG_DIR" &&
    adb -s "$SERIAL" exec-out screencap -p > "$CAPTURE_DEBUG_DIR/fail-${SERIAL}-${LC:-x}.png" 2>/dev/null
  [ -n "${CAPTURE_DEBUG_DIR:-}" ] && [ -f "$UI" ] && cp "$UI" "$CAPTURE_DEBUG_DIR/fail-${SERIAL}-${LC:-x}.xml"
  exit 1
}
adbs() { adb -s "$SERIAL" "$@"; }
uiq() { python3 "$HERE/uiq.py" "$UI" "$@"; }

# ---- strings --------------------------------------------------------------
STR_KEYS="settings_title settings_done settings_section_plan settings_section_connection
settings_killswitch_title settings_section_dns dns_blurb_adguard settings_privacy_data_label
disclosure_title disclosure_collect_title disclosure_done disclosure_continue_label
picker_title picker_done connect_mode_fast connect_mode_multihop connect_mh_max_title connect_mh_balanced_title
connect_btn_connect connect_btn_disconnect connect_protected connect_not_connected
connect_stat_download orb_connected"

STR=""
load_strings() {  # $1 = app locale code
  STR="$WORK/strings-$1.tsv"
  # shellcheck disable=SC2086
  node --no-warnings "$HERE/strings.mjs" "$ROOT" "$1" $STR_KEYS > "$STR" ||
    die "could not read strings for $1"
}
S() { awk -F'\t' -v k="$1" '$1==k { print $2; exit }' "$STR"; }

# ---- ui primitives ----------------------------------------------------------
dump() {
  # Remove the old file first: while the orb animates, uiautomator can fail with
  # "could not get idle state" and leave the previous dump behind, which would
  # then be read as the current screen.
  local i
  for i in 1 2 3 4; do
    adbs shell "rm -f /sdcard/cvpn-ui.xml; uiautomator dump /sdcard/cvpn-ui.xml" >/dev/null 2>&1
    adbs exec-out cat /sdcard/cvpn-ui.xml > "$UI" 2>/dev/null
    grep -q '<hierarchy' "$UI" && return 0
    sleep 1
  done
  : > "$UI"
  return 1
}

tap_xy() { adbs shell input tap "$1" "$2"; }

# wait_for MODE VALUE [seconds]  -> prints the node line
wait_for() {
  local mode="$1" value="$2" t="${3:-20}" end hit
  end=$(( $(date +%s) + t ))
  while [ "$(date +%s)" -le "$end" ]; do
    dump; handle_system_dialogs
    if hit=$(uiq find "$mode" "$value"); then echo "$hit"; return 0; fi
    sleep 1
  done
  return 1
}

# tap MODE VALUE [seconds]
tap() {
  local hit
  hit=$(wait_for "$1" "$2" "${3:-20}") || die "not found on screen: $1 '$2'"
  set -- $hit
  tap_xy "$1" "$2"
}

screen_size() { adbs shell wm size | awk -F'[ x]' '/size/ { w=$(NF-1); h=$NF } END { print w, h }'; }

# Swipe the scroll view by DY px (positive = content moves up), slowly so
# there is no fling.
scroll_by() {
  local dy="$1" x ys ye
  x=$((SCR_W / 2))
  ys=$((SCR_H * 3 / 4))
  [ "$dy" -lt 0 ] && ys=$((SCR_H / 4))
  ye=$((ys - dy))
  adbs shell input swipe "$x" "$ys" "$x" "$ye" 1200
  sleep 1
}

# Scroll until text VALUE is on screen (searching downwards).
scroll_until() {
  local mode="$1" value="$2" i
  for i in 1 2 3 4 5 6 7 8 9 10; do
    dump
    uiq find "$mode" "$value" >/dev/null && return 0
    scroll_by $((SCR_H / 3))
  done
  return 1
}

# Put the top of node MODE VALUE at y=TARGET (+-tolerance).
scroll_node_to() {
  local mode="$1" value="$2" target="$3" i hit y d max
  max=$((SCR_H / 2))
  scroll_until "$mode" "$value" || die "never reached $mode '$value'"
  for i in 1 2 3 4 5 6; do
    dump
    if ! hit=$(uiq find "$mode" "$value"); then
      # Scrolled past it (or a flaky dump): come back up and look again.
      log "    '$value' not on screen after a scroll; scrolling back"
      scroll_by $((-SCR_H / 3)); scroll_until "$mode" "$value" || die "lost $mode '$value' while scrolling"
      dump; hit=$(uiq find "$mode" "$value") || die "lost $mode '$value' while scrolling"
    fi
    set -- $hit; y=$4
    d=$((y - target))
    log "    scroll_node_to '$value': y=$y target=$target d=$d"
    [ "$d" -lt 0 ] && [ $((-d)) -le $((SCR_H / 80)) ] && return 0
    [ "$d" -ge 0 ] && [ "$d" -le $((SCR_H / 80)) ] && return 0
    [ "$d" -gt "$max" ] && d=$max
    [ "$d" -lt $((-max)) ] && d=$((-max))
    scroll_by "$d"
  done
  log "warn: '$value' ended at y=$y, wanted $target"
}

# System dialogs that may cover the app: VPN consent (accept: the owner's own
# app, needed to connect) and the notification-permission prompt (deny). Only
# CumulusVPN's own dialogs are answered; any other app's dialog is the owner's
# to deal with, so the run stops instead of tapping it.
dialog_is_ours() { grep -qiE 'cumulusvpn|com\.cumulusvpn\.app' "$UI"; }
handle_system_dialogs() {
  local pkg hit
  pkg=$(uiq pkg) || return 0
  case "$pkg" in
    com.android.vpndialogs|com.google.android.permissioncontroller|com.android.permissioncontroller)
      dialog_is_ours ||
        die "a system dialog ($pkg) that is not CumulusVPN's is on screen; handle it on the phone yourself, then re-run" ;;
  esac
  case "$pkg" in
    com.android.vpndialogs)
      if hit=$(uiq find any "OK") || hit=$(python3 - "$UI" <<'PY'
import re, sys, xml.etree.ElementTree as ET
for n in ET.parse(sys.argv[1]).getroot().iter('node'):
    if n.get('resource-id') == 'android:id/button1':
        x1, y1, x2, y2 = map(int, re.findall(r'-?\d+', n.get('bounds')))
        print((x1 + x2) // 2, (y1 + y2) // 2); break
else:
    sys.exit(1)
PY
); then set -- $hit; log "accepting VPN consent dialog"; tap_xy "$1" "$2"; sleep 2; dump; fi ;;
    com.google.android.permissioncontroller|com.android.permissioncontroller)
      hit=$(python3 - "$UI" <<'PY'
import re, sys, xml.etree.ElementTree as ET
for n in ET.parse(sys.argv[1]).getroot().iter('node'):
    if 'permission_deny' in n.get('resource-id', ''):  # also ..._and_dont_ask_again_button
        x1, y1, x2, y2 = map(int, re.findall(r'-?\d+', n.get('bounds')))
        print((x1 + x2) // 2, (y1 + y2) // 2); break
else:
    sys.exit(1)
PY
) && { set -- $hit; log "denying notification permission prompt"; tap_xy "$1" "$2"; sleep 1; dump; } ;;
  esac
  return 0
}

shot() {  # $1 = key
  local f="$OUT/$LC/$1.png"
  mkdir -p "$OUT/$LC"
  sleep 1
  adbs exec-out screencap -p > "$f.tmp" && mv "$f.tmp" "$f" || die "screencap failed for $1"
  # A real phone ignores the demo-mode "hide notification icons" command:
  # blank the icon strip so nobody's notifications reach the store raws.
  if [ "$SET" = phone ]; then
    if ! python3 "$HERE/maskbar.py" "$f" $((SCR_H * 45 / 1000)) >/dev/null; then
      rm -f "$f"   # unmasked: could show the owner's notification icons
      die "could not blank the status-bar icons in $1 (needs python3 Pillow); raw deleted"
    fi
  fi
  log "  saved $LC/$1.png"
}

# ---- demo mode --------------------------------------------------------------
demo() { adbs shell am broadcast -a com.android.systemui.demo -e command "$@" >/dev/null; }
demo_on() {
  adbs shell settings put global sysui_demo_allowed 1
  demo enter
  demo clock -e hhmm 0941
  demo network -e wifi show -e level 4 -e fully true -e mobile hide
  demo network -e airplane hide
  demo battery -e plugged false -e level 100 -e powersave false
  demo notifications -e visible false
  demo status -e volume hide -e bluetooth hide -e location hide -e alarm hide \
    -e zen hide -e mute hide -e speakerphone hide -e cast hide -e hotspot hide \
    -e sync hide -e eri hide -e tty hide
}
demo_off() { demo exit; }

# ---- app navigation -------------------------------------------------------
app_launch() {  # fresh process at the Connect screen, in the current locale
  adbs shell am force-stop "$PKG"
  # `monkey` silently does nothing on some images (the Pixel Tablet AVD), so
  # start the launcher activity explicitly; monkey is only the fallback.
  local act
  act=$(adbs shell cmd package resolve-activity --brief -c android.intent.category.LAUNCHER "$PKG" 2>/dev/null |
    tr -d '\r' | tail -1)
  case "$act" in */*) ;; *) act="$PKG/com.cumulusvpn.MainActivity" ;; esac
  adbs shell am start -n "$act" >/dev/null 2>&1 ||
    adbs shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1
  sleep 3
  # First run on a fresh install shows the disclosure with Continue.
  local i
  for i in 1 2 3 4 5 6 7 8; do
    dump; handle_system_dialogs
    uiq find desc "$(S disclosure_continue_label)" >/dev/null && break
    uiq find text "$(S connect_mode_multihop)" >/dev/null && break
    sleep 2
  done
  if uiq find desc "$(S disclosure_continue_label)" >/dev/null; then
    log "first run: accepting the disclosure"
    tap desc "$(S disclosure_continue_label)"
  fi
  wait_for text "$(S connect_mode_multihop)" 40 >/dev/null ||
    die "Connect screen not reached in $LC (app not in the expected language?)"
}

# Proof the UI is in the locale: Connect-screen strings from that catalog.
confirm_locale() {
  dump
  uiq has "$(S connect_mode_fast)" "$(S connect_mode_multihop)" ||
    die "UI is not in $LC (strings '$(S connect_mode_fast)'/'$(S connect_mode_multihop)' missing)"
  if [ "$LC" != en ]; then
    # Must not also be plain English (catches a silent fallback).
    # (matching ignores case, so "Multi-Hop" in de is not English.)
    uiq find text "Multi-hop" >/dev/null &&
      [ "$(S connect_mode_multihop | tr '[:upper:]' '[:lower:]')" != "multi-hop" ] &&
      die "UI still English in $LC"
  fi
  log "  UI confirmed in $LC ('$(S connect_mode_multihop)')"
}

open_settings() {
  tap text "⚙"
  wait_for text "$(S settings_section_plan)" 15 >/dev/null || die "Settings did not open"
}
close_settings() { tap text "$(S settings_done)"; wait_for text "$(S connect_mode_multihop)" 15 >/dev/null; }

# Target y for a section header pinned near the top: just under the header bar.
header_target() {
  local hit
  dump
  hit=$(uiq find text "$(S settings_title)") || die "Settings title missing"
  set -- $hit
  [ -n "${6:-}" ] || die "Settings title position unreadable"
  echo $(( $6 + SCR_H / 60 ))
}

# Connection state comes from Android itself (the VPN network is up), not from
# the screen: the pulsing orb makes uiautomator dumps fail now and then, and the
# Disconnect button is below the fold once the stats show.
is_connected() { adbs shell dumpsys connectivity 2>/dev/null | grep -q "VPN CONNECTED.*VPN:$PKG"; }

wait_connected() {  # seconds
  # System dialogs (VPN consent, notification prompt) can appear in the first
  # moments; they are looked for with a dump only until then, since a dump on a
  # live tunnel is slow and mostly fails.
  local start end
  start=$(date +%s); end=$(( start + $1 ))
  while [ "$(date +%s)" -le "$end" ]; do
    is_connected && return 0
    if [ $(( $(date +%s) - start )) -lt 30 ]; then dump; handle_system_dialogs; fi
    sleep 1
  done
  is_connected
}

scroll_top() {  # drag the content down twice: back to the top of the Connect screen
  local i
  for i in 1 2; do
    adbs shell input swipe $((SCR_W/2)) $((SCR_H/4)) $((SCR_W/2)) $((SCR_H*3/4)) 400
    sleep 1
  done
}

# Tap the Connect / Disconnect button, scrolling down to it if it is off screen.
tap_button() {  # $1 = string key
  scroll_until text "$(S "$1")" || die "button '$(S "$1")' not found"
  local hit; hit=$(uiq find text "$(S "$1")") || die "button '$(S "$1")' lost"
  set -- $hit; tap_xy "$1" "$2"
}

vpn_connect() {
  is_connected && return 0
  tap_button connect_btn_connect
  wait_connected 60 || die "VPN did not connect"
  sleep 2
  scroll_top
}
# While connected the orb animates without pause and `uiautomator dump` mostly
# fails ("could not get idle state"), so nothing needing a dump may happen on a
# live tunnel. Disconnect by stopping the app (Android then tears its VPN down)
# and reopening it; the route / DNS / kill switch settings are persisted.
vpn_disconnect() {
  is_connected || return 0
  adbs shell am force-stop "$PKG"
  sleep 3
  is_connected && log "warn: VPN still up after stopping the app"
  app_launch
}

# Current route style: single | balanced | max (read on the Connect screen).
route_style() {
  local hit
  dump
  hit=$(uiq find text "$(S connect_mh_max_title)") || { echo single; return; }
  # The radio row is the selected node on the max-privacy row's line.
  if python3 - "$UI" "$(S connect_mh_max_title)" <<'PY'
import re, sys, xml.etree.ElementTree as ET
nodes = list(ET.parse(sys.argv[1]).getroot().iter('node'))
def b(n): return list(map(int, re.findall(r'-?\d+', n.get('bounds'))))
t = next(n for n in nodes if ' '.join((n.get('text') or '').split()) == ' '.join(sys.argv[2].split()))
ty = (b(t)[1] + b(t)[3]) / 2
sel = [n for n in nodes if n.get('selected') == 'true' and b(n)[1] <= ty <= b(n)[3]]
sys.exit(0 if sel else 1)
PY
  then echo max; else echo balanced; fi
}

# ---- original state (read once, restored on exit) ---------------------------
record_state() {
  local ks dns rs
  rs=$(route_style)
  is_connected && die "VPN is connected before the run; disconnect it first"
  open_settings
  scroll_until text "$(S settings_killswitch_title)"
  ks=$(uiq switch-near "$(S settings_killswitch_title)" | awk '{ print $7 }')
  scroll_until desc~ "$(S dns_blurb_adguard)"
  dns=$(IFS='|'; set -f; set -- $DNS_PROVIDERS; uiq selected-prefix "$@")
  close_settings
  [ -n "$ks" ] && [ -n "$dns" ] || die "could not read original kill switch / DNS state"
  # Appended: app_locales and demo_allowed were saved before the first change.
  printf 'killswitch=%s\ndns=%s\nroute=%s\n' "$ks" "$dns" "$rs" >> "$STATE"
  log "original state: kill switch $ks, DNS '$dns', route $rs"
}

# Per-app locale list as Android reports it: "Locales for <pkg> for user 0 are [el,en]".
# Prints the part inside the brackets ("" when none); fails if it cannot be read.
get_app_locales() {
  local raw
  raw=$(adbs shell cmd locale get-app-locales "$PKG" 2>/dev/null | tr -d '\r' | grep '\[' | tail -1)
  case "$raw" in
    *\[*\]*) raw=${raw##*\[}; echo "${raw%%\]*}" ;;
    *) return 1 ;;
  esac
}

# Save what the first change would overwrite (app locale, demo-mode switch),
# then force the app to English so nothing depends on what it was set to.
save_original_and_set_english() {
  local al da cur
  al=$(get_app_locales) || die "could not read the app's current language (cmd locale get-app-locales needs Android 13+)"
  da=$(adbs shell settings get global sysui_demo_allowed | tr -d '\r')
  [ -n "$da" ] || die "could not read sysui_demo_allowed"
  printf 'app_locales=%s\ndemo_allowed=%s\n' "$al" "$da" > "$STATE"
  log "original state: app locale '[$al]', demo_allowed $da"
  adbs shell cmd locale set-app-locales "$PKG" --locales en >/dev/null || die "could not set the app language to en"
  cur=$(get_app_locales) || die "could not read back the app language"
  [ "$cur" = en ] || die "app language is '[$cur]' after setting en"
}
orig() { sed -n "s/^$1=//p" "$STATE" 2>/dev/null; }

set_route() {  # single | max | balanced
  local want="$1" title i hit
  case "$want" in
    single)
      # Fast is on when the multi-hop option cards are gone; retried because a
      # tap right after a relaunch can be lost while the screen is still loading.
      for i in 1 2 3 4; do
        dump
        uiq find text "$(S connect_mh_balanced_title)" >/dev/null || return 0
        tap text "$(S connect_mode_fast)"; sleep 2
      done
      die "could not switch to the Fast route" ;;
    max) title="$(S connect_mh_max_title)" ;;
    balanced) title="$(S connect_mh_balanced_title)" ;;
  esac
  # Open the multi-hop panel, then pick the option; retried because a live
  # tunnel re-renders the screen while the route is rebuilt.
  for i in 1 2 3; do
    dump
    uiq find text "$title" >/dev/null || { tap text "$(S connect_mode_multihop)"; sleep 1; }
    if wait_for text "$title" 12 >/dev/null; then
      hit=$(uiq find text "$title") && { set -- $hit; tap_xy "$1" "$2"; sleep 2; return; }
    fi
    scroll_top
  done
  die "route option '$title' not found"
}

set_killswitch() {  # true|false, Settings must be open
  local hit want="$1"
  scroll_until text "$(S settings_killswitch_title)" || die "kill switch row not found"
  hit=$(uiq switch-near "$(S settings_killswitch_title)") || die "kill switch toggle not found"
  set -- $hit
  [ "$7" = "$want" ] || { tap_xy "$1" "$2"; sleep 1; }
}

select_dns() {  # provider name, Settings must be open
  scroll_until desc~ "$1" || die "DNS option $1 not found"
  local hit; hit=$(uiq find desc~ "$1") || die "DNS option $1 not found"
  # "Cloudflare" is a prefix of "Cloudflare for Families": match the start + separator.
  hit=$(python3 - "$UI" "$1" <<'PY'
import re, sys, xml.etree.ElementTree as ET
for n in ET.parse(sys.argv[1]).getroot().iter('node'):
    d = n.get('content-desc') or ''
    if d.startswith(sys.argv[2]) and not d[len(sys.argv[2]):].startswith(' for'):
        x1, y1, x2, y2 = map(int, re.findall(r'-?\d+', n.get('bounds')))
        print((x1 + x2) // 2, (y1 + y2) // 2); break
else:
    sys.exit(1)
PY
) || die "DNS option $1 not found"
  set -- $hit
  tap_xy "$1" "$2"; sleep 1
}

RESTORED=0
restore() {
  # A second Ctrl-C (or TERM) must not cut the restore short.
  trap '' INT TERM
  [ "$RESTORED" = 1 ] && return
  RESTORED=1
  log "restoring device state"
  if [ -n "$(orig killswitch)" ]; then
    # In a subshell so a failed step cannot skip the locale / demo-mode reset below.
    (
      # Back to a known locale for the string lookups, then undo our changes.
      adbs shell cmd locale set-app-locales "$PKG" --locales en >/dev/null 2>&1
      LC=en; load_strings en
      app_launch
      vpn_disconnect
      open_settings
      set_killswitch "$(orig killswitch)"
      select_dns "$(orig dns)"
      close_settings
      set_route "$(orig route)"
      vpn_disconnect
      log "app settings restored: kill switch $(orig killswitch), DNS '$(orig dns)', route $(orig route), VPN off"
    ) || log "WARNING: app settings restore failed; check kill switch / DNS / route by hand: $(tr '\n' ' ' < "$STATE")"
    adbs shell am force-stop "$PKG"
  fi
  # "demo exit" is ignored once sysui_demo_allowed is off again: exit first.
  demo_off
  if grep -q '^app_locales=' "$STATE" 2>/dev/null; then
    local al da
    al=$(orig app_locales); da=$(orig demo_allowed)
    # adb drops an empty argument, so "no app locale" means leaving --locales out.
    if [ -n "$al" ]; then adbs shell cmd locale set-app-locales "$PKG" --locales "$al" >/dev/null 2>&1
    else adbs shell cmd locale set-app-locales "$PKG" >/dev/null 2>&1; fi
    if [ "$(get_app_locales 2>/dev/null)" = "$al" ]; then log "restored: app locale [$al]"
    else log "WARNING: app locale is not back to [$al]; check Settings > Apps > CumulusVPN > Language"; fi
    case "$da" in
      "") ;;
      null) adbs shell settings delete global sysui_demo_allowed >/dev/null 2>&1 ;;
      *) adbs shell settings put global sysui_demo_allowed "$da" >/dev/null 2>&1 ;;
    esac
  fi
  adbs shell rm -f /sdcard/cvpn-ui.xml >/dev/null 2>&1
  log "restored: demo mode off, demo_allowed back to its old value"
  rm -rf "$WORK"
}

# ---- per-screen captures ------------------------------------------------------
want() { case " $KEYS " in *" $1 "*) return 0 ;; esac; return 1; }

capture_locale() {
  local tag hit target
  case "$LC" in pt) tag=pt-BR ;; zh) tag=zh-Hans ;; *) tag="$LC" ;; esac
  load_strings "$LC"
  log "== $LC (app locale $tag)"
  adbs shell cmd locale set-app-locales "$PKG" --locales "$tag"
  app_launch
  confirm_locale
  vpn_disconnect
  set_route single

  if want tier || want killswitch || want dns || want privacy; then
    open_settings
    if want tier; then
      wait_for text "$(S settings_section_plan)" >/dev/null; shot tier
    fi
    target=$(header_target) || die "could not find the Settings header position"
    [ -n "$target" ] || die "empty Settings header position"
    if want killswitch; then
      set_killswitch true
      scroll_node_to text "$(S settings_section_connection)" "$target"
      shot killswitch
    fi
    if want dns; then
      select_dns "AdGuard DNS"
      scroll_node_to text "$(S settings_section_dns)" "$target"
      shot dns
    fi
    if want privacy; then
      scroll_until desc "$(S settings_privacy_data_label)" || die "privacy row not found"
      tap desc "$(S settings_privacy_data_label)"
      wait_for text "$(S disclosure_collect_title)" 15 >/dev/null || die "disclosure did not open"
      shot privacy
      tap text "$(S disclosure_done)"
      wait_for text "$(S settings_section_plan)" 15 >/dev/null || scroll_until text "$(S settings_title)"
    fi
    close_settings
  fi

  if want countries; then
    dump
    hit=$(uiq below "$(S connect_mode_multihop)") || die "location row not found"
    set -- $hit; tap_xy "$1" "$2"
    wait_for text "$(S picker_title)" 15 >/dev/null || die "country picker did not open"
    sleep 6   # latency probes fill in the quality badges
    shot countries
    tap text "$(S picker_done)"
    wait_for text "$(S connect_mode_multihop)" 15 >/dev/null
  fi

  # Connected shots take no UI queries (see vpn_disconnect): routes are chosen
  # while disconnected, then the tunnel is brought up for the screenshot.
  if want connect; then
    vpn_connect
    sleep 8   # let the speed / ping stats populate
    scroll_top; shot connect
    vpn_disconnect
  fi
  if want multihop; then
    set_route max
    vpn_connect
    sleep 8
    scroll_top; shot multihop
    vpn_disconnect
    set_route single
  fi
}

# ---- main -------------------------------------------------------------------
adbs get-state >/dev/null 2>&1 || die "device $SERIAL not reachable"
adbs shell pm path "$PKG" >/dev/null 2>&1 || die "$PKG is not installed on $SERIAL"
[ "$(adbs shell dumpsys window | grep -c 'isKeyguardShowing=true')" = 0 ] ||
  die "device is locked: unlock it first"
read -r SCR_W SCR_H <<EOF
$(screen_size)
EOF
log "device $SERIAL ${SCR_W}x${SCR_H}, set $SET, out $OUT"
# From here on the device gets changed: always put it back.
trap 'restore' EXIT
trap 'exit 130' INT TERM

if [ "$SET" = phone ]; then
  python3 -c 'import PIL' 2>/dev/null ||
    die "python3 Pillow is missing; the phone set needs it to blank the status-bar icons (pip install pillow)"
fi
adbs shell input keyevent KEYCODE_WAKEUP
LC=en; load_strings en
save_original_and_set_english
app_launch
record_state
demo_on
for LC in $LOCALES; do
  capture_locale
done
log "done: $(echo $LOCALES | wc -w | tr -d ' ') locale(s)"

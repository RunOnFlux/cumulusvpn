#!/usr/bin/env python3
"""idb helpers for capture-ios.sh: catalog lookup and label-based UI lookup.

Elements are found by their accessibility label as `idb ui describe-all`
reports it (what VoiceOver reads), with the expected text taken from the
app's own locale catalog — never by fixed coordinates, so RTL layouts work.

Commands (all print to stdout, exit 1 when not found; an empty search text
exits 2):
  ui.py str <catalog.ts> <key>              catalog string for key
  ui.py find <udid> <text> [exact|contains] centre "x y" of the element
  ui.py switch-near <udid> <text>           centre of the switch on the row
                                            whose title is <text>
  ui.py top <udid> <text>                   frame top (y) of the element
  ui.py labels <udid>                       dump every label (debugging)
"""
import json
import os
import re
import subprocess
import sys

IDB = os.environ.get("IDB", os.path.expanduser("~/.local/bin/idb"))


def catalog_string(path, key):
    src = open(path, encoding="utf-8").read()
    m = re.search(r"^\s*" + re.escape(key) + r"""\s*:\s*(['"`])((?:\\.|(?!\1).)*)\1""",
                  src, re.M)
    if not m:
        return None
    return re.sub(r"\\(.)", r"\1", m.group(2))


def describe(udid):
    out = subprocess.run([IDB, "ui", "describe-all", "--udid", udid, "--json"],
                         capture_output=True, text=True, check=True).stdout
    out = out.strip()
    try:
        data = json.loads(out)
    except json.JSONDecodeError:  # older idb: one JSON object per line
        data = [json.loads(l) for l in out.splitlines() if l.strip()]
    return data


def norm(s):
    # React Native joins child texts with ", "; collapse whitespace for matching.
    # Case-insensitive because section headers are drawn uppercased; Turkish
    # dotted/dotless i would otherwise not round-trip (BAĞLANTI vs Bağlantı).
    s = re.sub(r"\s+", " ", (s or "")).strip().replace("İ", "I")
    return s.casefold().replace("ı", "i")


def label(e):
    return norm(e.get("AXLabel")) or norm(e.get("AXValue"))


def centre(e):
    f = e["frame"]
    return f["x"] + f["width"] / 2, f["y"] + f["height"] / 2


def find(elems, text, mode):
    text = norm(text)
    hits = []
    for e in elems:
        lab = label(e)
        if not lab:
            continue
        if (mode == "exact" and lab == text) or (mode == "contains" and text in lab):
            hits.append(e)
    # Prefer the smallest element (the control itself, not a container).
    hits.sort(key=lambda e: e["frame"]["width"] * e["frame"]["height"])
    return hits[0] if hits else None


def main():
    cmd = sys.argv[1]
    if cmd == "str":
        s = catalog_string(sys.argv[2], sys.argv[3])
        if not s:  # missing or empty
            sys.exit(1)
        print(s)
        return
    udid = sys.argv[2]
    elems = describe(udid)
    if cmd == "labels":
        for e in elems:
            f = e["frame"]
            print("%-12s %5.0f %5.0f %5.0f %5.0f  %s" % (e.get("type"), f["x"], f["y"],
                                                         f["width"], f["height"], label(e)))
        return
    text = sys.argv[3]
    if not norm(text):
        # An empty needle would match every label ("contains") or the first
        # unlabeled element: a lookup that came back empty must fail, not tap.
        print("ui.py: empty search text", file=sys.stderr)
        sys.exit(2)
    if cmd in ("find", "top"):
        mode = sys.argv[4] if len(sys.argv) > 4 else "contains"
        e = find(elems, text, mode)
        if not e:
            sys.exit(1)
        if cmd == "top":
            print("%.0f" % e["frame"]["y"])
        else:
            print("%.0f %.0f" % centre(e))
        return
    if cmd == "switch-near":
        row = find(elems, text, "contains")
        if not row:
            sys.exit(1)
        _, ry = centre(row)
        switches = [e for e in elems
                    if (e.get("role") in ("AXSwitch", "AXCheckBox") or e.get("type") in ("Switch", "CheckBox")
                        or "switch" in (e.get("role_description") or "").lower())]
        if not switches:
            sys.exit(1)
        best = min(switches, key=lambda e: abs(centre(e)[1] - ry))
        if abs(centre(best)[1] - ry) > 60:
            sys.exit(1)
        print("%.0f %.0f" % centre(best))
        return
    sys.exit(2)


if __name__ == "__main__":
    main()

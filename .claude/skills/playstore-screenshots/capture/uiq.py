#!/usr/bin/env python3
"""Query a `uiautomator dump` XML for capture-android.sh.

Every lookup is by text / content-desc / class, never by fixed coordinates, so
the same calls work in LTR and RTL (ar, fa) layouts and on phone and tablet.

Usage (first arg is the dump file):
  uiq.py XML find  (text|desc|text~|desc~|any|any~) VALUE   -> "cx cy x1 y1 x2 y2 checked selected"
  uiq.py XML has   VALUE...           exit 0 if every VALUE is the text or content-desc of some node
  uiq.py XML switch-near VALUE        the Switch on the same row as text VALUE -> "cx cy checked"
  uiq.py XML below VALUE              first clickable node whose top is below text VALUE -> "cx cy ..."
  uiq.py XML selected-prefix P...     content-desc of the selected node that starts with one of P
                                      (longest P wins), printed as that P
  uiq.py XML pkg                      package of the top node (to spot system dialogs)

"~" modes match a substring; plain modes match exactly. Prints nothing and exits
1 when there is no match (always, for an empty VALUE).
"""
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET

B = re.compile(r"\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]")


def nodes(path):
    try:
        root = ET.parse(path).getroot()
    except (ET.ParseError, FileNotFoundError):
        return []
    out = []
    for n in root.iter("node"):
        m = B.match(n.get("bounds", ""))
        if not m:
            continue
        x1, y1, x2, y2 = map(int, m.groups())
        if x2 <= x1 or y2 <= y1:
            continue
        out.append((n, (x1, y1, x2, y2)))
    return out


def fmt(n, b):
    x1, y1, x2, y2 = b
    return "%d %d %d %d %d %d %s %s" % (
        (x1 + x2) // 2, (y1 + y2) // 2, x1, y1, x2, y2,
        n.get("checked", "false"), n.get("selected", "false"))


def norm(s):
    # RN may render line breaks or non-breaking spaces; compare on single spaces.
    # Section headers are drawn with textTransform: uppercase, and uiautomator
    # reports the transformed text ("PLAN" for the catalog's "Plan"), so compare
    # case-insensitively and without diacritics (tr: "i" -> "I-dot", de: "ss" -> "SS").
    s = unicodedata.normalize("NFKD", (s or "").replace("\u00a0", " "))
    # Drop combining marks and invisible format marks (fa labels start with U+200F).
    s = "".join(c for c in s if not unicodedata.combining(c) and unicodedata.category(c) != "Cf")
    # tr: uppercasing "i" gives "I" but casefold("I") is "i", not the dotless "\u0131" of the catalog.
    return " ".join(s.casefold().replace("\u0131", "i").split())


def match(n, mode, value):
    value = norm(value)
    if not value:
        # An empty value (a catalog lookup that came back empty) would match every
        # node with empty text; it must never find anything.
        return False
    fields = []
    if mode.startswith("text") or mode.startswith("any"):
        fields.append(norm(n.get("text")))
    if mode.startswith("desc") or mode.startswith("any"):
        fields.append(norm(n.get("content-desc")))
    if mode.endswith("~"):
        return any(value and value in f for f in fields)
    return any(f == value for f in fields)


def find(ns, mode, value):
    for n, b in ns:
        if match(n, mode, value):
            return n, b
    return None


def main(argv):
    path, cmd, args = argv[1], argv[2], argv[3:]
    ns = nodes(path)
    if cmd == "find":
        hit = find(ns, args[0], args[1])
        if not hit:
            return 1
        print(fmt(*hit))
        return 0
    if cmd == "has":
        return 0 if all(find(ns, "any", v) for v in args) else 1
    if cmd == "switch-near":
        hit = find(ns, "text", args[0])
        if not hit:
            return 1
        ty = (hit[1][1] + hit[1][3]) / 2
        best = None
        for n, b in ns:
            if n.get("class") != "android.widget.Switch":
                continue
            d = abs((b[1] + b[3]) / 2 - ty)
            if best is None or d < best[0]:
                best = (d, n, b)
        # The switch sits on the title's row; a row is well under 200 px tall.
        if best is None or best[0] > 200:
            return 1
        print(fmt(best[1], best[2]))
        return 0
    if cmd == "below":
        hit = find(ns, "text", args[0])
        if not hit:
            return 1
        y = hit[1][3]
        cands = [(b[1], n, b) for n, b in ns if n.get("clickable") == "true" and b[1] > y]
        if not cands:
            return 1
        cands.sort(key=lambda c: c[0])
        print(fmt(cands[0][1], cands[0][2]))
        return 0
    if cmd == "selected-prefix":
        prefixes = sorted(args, key=len, reverse=True)
        for n, _ in ns:
            if n.get("selected") != "true":
                continue
            d = norm(n.get("content-desc"))
            for p in prefixes:
                if d.startswith(norm(p)):
                    print(p)
                    return 0
        return 1
    if cmd == "pkg":
        if ns:
            print(ns[0][0].get("package", ""))
            return 0
        return 1
    print("unknown command: %s" % cmd, file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))

#!/usr/bin/env python3
"""Blank the status-bar icons between the demo clock and the wifi icon.

Some devices (Pixel 6 Pro, Android 16) ignore the SystemUI demo-mode commands
that hide notification icons and the do-not-disturb icon, so the owner's real
notification icons would end up in the store raws. Paint that strip with the
screen's own background colour (the most common colour in the strip).

  maskbar.py IMAGE.png STATUSBAR_HEIGHT_PX
"""
import sys
from collections import Counter
from PIL import Image

path, bar = sys.argv[1], int(sys.argv[2])
im = Image.open(path).convert("RGB")
w, _ = im.size
x1, x2 = int(w * 0.125), int(w * 0.814)
px = im.load()
strip = [px[x, y] for y in range(0, bar, 2) for x in range(x1, x2, 2)]
bg = Counter(strip).most_common(1)[0][0]
changed = 0
for y in range(bar):
    for x in range(x1, x2):
        if px[x, y] != bg and sum(abs(a - b) for a, b in zip(px[x, y], bg)) > 12:
            px[x, y] = bg
            changed += 1
im.save(path)
print(changed)

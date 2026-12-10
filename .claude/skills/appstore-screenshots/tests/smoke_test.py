#!/usr/bin/env python3
"""Synthetic-raw smoke test: renders the full storyboard without the app.

Creates solid-colour raws at capture size in a per-locale raw dir
(<raw>/en/<key>.png), runs the compositor against store/listings/en.json, and
asserts every configured export exists at exact store dimensions with no alpha.
The `brand` frame must render with no raw file present; `--dry-run` must render
nothing; a missing raw must fail naming the file.
"""

import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

SKILL_DIR = Path(__file__).resolve().parent.parent
RAW_SIZE = (1320, 2868)  # iPhone 16 Pro Max native capture
EXPECTED = [
    ("apple/en/iphone-6.9", (1320, 2868)),
    ("apple/en/iphone-6.7", (1290, 2796)),
    ("apple/en/iphone-6.5", (1242, 2688)),
]
FRAMES = ["01-connect.png", "02-privacy.png", "03-countries.png",
          "04-killswitch.png", "05-multihop.png", "06-brand.png"]
RAW_KEYS = ["connect", "privacy", "countries", "killswitch", "multihop"]


def run_compositor(*extra: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, str(SKILL_DIR / "compositor.py"), "--locale", "en", *extra],
        capture_output=True, text=True,
    )


def main() -> None:
    tmp = Path(tempfile.mkdtemp(prefix="shots-smoke-"))
    raw_root = tmp / "raw"
    raw_dir = raw_root / "en"
    out_dir = tmp / "out"
    raw_dir.mkdir(parents=True)
    # brand.png is deliberately absent — the brand layout needs no raw.
    for key in RAW_KEYS:
        Image.new("RGB", RAW_SIZE, (16, 32, 58)).save(raw_dir / f"{key}.png")

    result = run_compositor("--raw-dir", str(raw_root), "--output-dir", str(out_dir))
    sys.stdout.write(result.stdout)
    sys.stderr.write(result.stderr)
    assert result.returncode == 0, f"compositor exited {result.returncode}"

    for subdir, size in EXPECTED:
        device_dir = out_dir / subdir
        files = sorted(p.name for p in device_dir.glob("*.png"))
        assert files == FRAMES, f"{subdir}: {files}"
        for p in device_dir.glob("*.png"):
            img = Image.open(p)
            assert img.size == size, f"{p}: {img.size} != {size}"
            assert img.mode == "RGB", f"{p}: mode {img.mode}"
    assert (out_dir / "metadata.json").exists(), "metadata.json missing"

    dry = run_compositor("--raw-dir", str(raw_root),
                         "--output-dir", str(tmp / "dry"), "--dry-run")
    assert dry.returncode == 0, "dry-run failed"
    assert not (tmp / "dry").exists(), "dry-run must not render"

    # A missing raw is a hard error that names the file.
    (raw_dir / "killswitch.png").unlink()
    missing = run_compositor("--raw-dir", str(raw_root),
                             "--output-dir", str(tmp / "missing"))
    assert missing.returncode != 0, "missing raw must fail"
    assert str(raw_dir / "killswitch.png") in missing.stderr, missing.stderr
    assert not (tmp / "missing").exists(), "nothing may render on a missing raw"

    # fa has no appStore block (null in its listing): not renderable here.
    nostore = subprocess.run(
        [sys.executable, str(SKILL_DIR / "compositor.py"), "--locale", "fa",
         "--dry-run"], capture_output=True, text=True)
    assert nostore.returncode != 0, "a locale without an appStore block must fail"

    print("SMOKE TEST PASS")


if __name__ == "__main__":
    main()

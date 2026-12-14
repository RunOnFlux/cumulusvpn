#!/usr/bin/env python3
"""Synthetic-raw smoke test: renders the full storyboard without the app.

Creates solid-colour raws at capture size in a per-locale raw dir
(<raw>/en/<key>.png), runs the compositor against store/listings/en.json, and
asserts every configured export exists at exact store dimensions with no alpha.
The `brand` frame must render with no raw file present; `--dry-run` must render
nothing; a missing raw must fail naming the file.

Script coverage: renders sample captions for ar, fa, hi, th, ja, zh, ko, de,
ru, el (hero and brand layouts) at master size, asserts every kicker and
headline line fits its text box, and leaves the PNGs in <tmp>/scripts/ for a
visual check. Overlong copy and a glyph the font lacks must fail loudly.
"""

import json
import shutil
import subprocess
import sys
import tempfile
from argparse import Namespace
from pathlib import Path

from PIL import Image, ImageDraw

SKILL_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(SKILL_DIR))

import compositor  # noqa: E402
from lib import config as cfg  # noqa: E402
from lib.config import ScreenCopy, load_compositor_config  # noqa: E402
from lib.layouts import SIDE_PADDING, fit_caption, render_screenshot  # noqa: E402

# Realistic two-line captions per script (the de one has the longest word).
SAMPLES = {
    "ar": ("VPN خاص", "اتصال بنقرة\nواحدة آمنة."),
    "fa": ("DNS خصوصی", "با یک لمس\nمحافظت شوید."),
    "hi": ("कनेक्ट", "एक टैप में\nसुरक्षित।"),
    "th": ("เชื่อมต่อ", "แตะครั้งเดียว\nปลอดภัยทันที"),
    "ja": ("接続", "ワンタップで\nしっかり保護。"),
    "zh": ("连接", "一键连接\n即刻受保护。"),
    "ko": ("연결", "한 번의 탭으로\n안전하게."),
    "de": ("VERBINDUNGSSCHUTZ", "Verbindungsabbruch?\nDatenverkehr stoppt."),
    "ru": ("ПОДКЛЮЧЕНИЕ", "Одно касание —\nи вы под защитой."),
    "el": ("ΣΥΝΔΕΣΗ", "Ένα πάτημα\nκαι προστατεύεστε."),
}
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


def check_scripts(tmp: Path) -> None:
    """Sample captions in every script render, fit, and fail loudly when not."""
    master = load_compositor_config().master_device
    w, h = master.width, master.height
    max_width = w - 2 * round(w * SIDE_PADDING)
    draw = ImageDraw.Draw(Image.new("RGB", (w, h)))
    out = tmp / "scripts"
    out.mkdir()
    raw = Image.new("RGB", RAW_SIZE, (16, 32, 58))
    for locale, (label, headline) in SAMPLES.items():
        copy = ScreenCopy(label=label, headline=headline)
        fit = fit_caption(draw, copy, locale, max_width)
        assert fit.label_width <= max_width, (locale, fit.label_width, max_width)
        for line, lw in zip(fit.lines, fit.line_widths):
            assert lw <= max_width, (locale, line, lw, max_width)
        for layout in ("hero", "brand"):
            img = render_screenshot(layout, raw if layout == "hero" else None,
                                    copy, w, h, locale)
            assert img.size == (w, h), (locale, img.size)
            img.convert("RGB").save(out / f"{locale}-{layout}.png")
        print(f"  {locale}: kicker {fit.label_size}px, headline {fit.headline_size}px, "
              f"widest line {max(fit.line_widths):.0f}/{max_width}px")
    print(f"Script samples: {out}")

    def must_fail(copy: ScreenCopy, locale: str, needle: str) -> None:
        try:
            fit_caption(draw, copy, locale, max_width)
        except SystemExit as e:
            assert needle in str(e), str(e)
        else:
            raise AssertionError(f"{locale}: expected failure containing {needle!r}")

    must_fail(ScreenCopy("X", "Datenschutzgrundverordnungskonformität"), "de",
              "does not fit")
    must_fail(ScreenCopy("X", "Ünïcödé ❖"), "en", "Inter Bold")       # ❖ has no Inter glyph
    must_fail(ScreenCopy("แตะ", "แตะ 한"), "th", "Thonburi Bold")    # Hangul in a Thai font


def check_preflight(tmp: Path) -> None:
    """Listing is checked before raws; raws are checked across ALL locales."""
    listings = tmp / "listings"
    listings.mkdir()
    shutil.copy(cfg.LISTINGS_DIR / "en.json", listings / "en.json")
    xx = json.loads((listings / "en.json").read_text(encoding="utf-8"))
    xx["locale"] = "xx"
    (listings / "xx.json").write_text(json.dumps(xx), encoding="utf-8")
    # yy: a caption too wide for the box, which even --dry-run must reject.
    yy = json.loads(json.dumps(xx))
    yy["locale"] = "yy"
    yy["screenshots"]["connect"]["headline"] = "Datenschutzgrundverordnungskonformität"
    (listings / "yy.json").write_text(json.dumps(yy), encoding="utf-8")
    raw_root = tmp / "preflight-raw"
    (raw_root / "en").mkdir(parents=True)   # en has no raws, xx has no dir at all

    config = load_compositor_config()
    args = Namespace(only=None, layout=None, raw_dir=raw_root, dry_run=False)
    saved = cfg.LISTINGS_DIR
    cfg.LISTINGS_DIR = listings
    try:
        dry = Namespace(only=None, layout=None, raw_dir=raw_root, dry_run=True)
        for locales, a, needles in (
            (["en", "xx"], args, ["[en] missing raw", "[xx] missing raw", str(raw_root / "xx")]),
            (["en", "zz"], args, [f"no '{cfg.STORE_BLOCK}' listing for 'zz'"]),
            # Every caption problem and every raw, in one error.
            (["yy", "xx"], args, ["[yy/connect]", "does not fit", "[xx] missing raw"]),
            (["en", "yy"], dry, ["[yy/connect]", "does not fit"]),
        ):
            try:
                compositor.preflight(locales, config, a)
            except SystemExit as e:
                for needle in needles:
                    assert needle in str(e), (needle, str(e))
            else:
                raise AssertionError(f"preflight {locales} must fail")
    finally:
        cfg.LISTINGS_DIR = saved

    # A locale without a listing names the listing, not a raw, even with no raws.
    nolisting = run_compositor_for("xx", "--raw-dir", str(raw_root),
                                   "--output-dir", str(tmp / "nolisting"))
    assert nolisting.returncode != 0, "a locale without a listing must fail"
    assert f"no '{cfg.STORE_BLOCK}' listing for 'xx'" in nolisting.stderr, nolisting.stderr


def run_compositor_for(locale: str, *extra: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, str(SKILL_DIR / "compositor.py"), "--locale", locale, *extra],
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

    check_scripts(tmp)
    check_preflight(tmp)

    print("SMOKE TEST PASS")


if __name__ == "__main__":
    main()

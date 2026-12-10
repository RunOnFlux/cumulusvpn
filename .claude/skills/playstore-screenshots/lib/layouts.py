"""Layout renderers for the CumulusVPN store screenshot compositor.

Two layouts on the brand "sky" gradient (tokens from
clients/mobile/src/theme/tokens.ts):

Caption fonts, direction and shaping come from the locale (lib/fonts.py).

- `hero`: tracked cyan Menlo kicker + Inter Bold headline at the top, framed
  device large below, bleeding slightly off the bottom edge.
- `brand`: no device — the CumulusVPN glyph above kicker + headline. Used for
  the closing "no account / no logs" frame.
"""

import math
import unicodedata
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

from .config import ScreenCopy
from .fonts import (MASTER_SIZES, check_coverage, font_for, label_size, script_profile,
                    text_options)
from .frame import render_framed_device, paste_with_shadow

# Brand colors (clients/mobile/src/theme/tokens.ts)
INK = (234, 243, 250)   # #EAF3FA
CYAN = (52, 228, 218)   # #34E4DA
SKY_STOPS = ((16, 32, 58), (29, 58, 99), (47, 111, 158))  # #10203A → #1D3A63 → #2F6F9E

BRAND_GLYPH = Path(__file__).resolve().parent.parent / "assets" / "brand-glyph.png"

# Hero layout tuning (fractions of canvas unless noted)
LABEL_TRACKING = 8   # px between kicker glyphs at master — the eyebrow style
LABEL_GAP = 30       # px between kicker and headline at master
CAPTION_TOP = 0.060
SIDE_PADDING = 0.090
DEVICE_WIDTH = 0.85
BOTTOM_BLEED = 0.05
MIN_CAPTION_GAP = 0.05
MIN_FIT = 0.70       # auto-fit floor: captions shrink to at most 70% of master size

# Brand layout tuning (fractions of canvas)
GLYPH_TOP = 0.28
GLYPH_WIDTH = 0.42  # adaptive-icon glyph carries safe-zone padding; oversize to compensate
GLYPH_TEXT_GAP = 0.0  # the glyph's own padding provides the visual gap


def _sky_canvas(width: int, height: int) -> Image.Image:
    """Vertical gradient through the app's sky tokens, top → bottom."""
    ys = np.linspace(0.0, 1.0, height)
    pos = np.linspace(0.0, 1.0, len(SKY_STOPS))
    channels = [np.interp(ys, pos, [stop[i] for stop in SKY_STOPS]) for i in range(3)]
    grad = np.stack(channels, axis=-1).round().astype(np.uint8)   # (height, 3)
    arr = np.repeat(grad[:, np.newaxis, :], width, axis=1)        # (height, width, 3)
    return Image.fromarray(arr, "RGB").convert("RGBA")


@dataclass
class CaptionFit:
    """Fonts and sizes that make a caption fit its text box."""
    locale: str
    label: str
    lines: list[str]
    label_font: ImageFont.FreeTypeFont
    label_size: int
    headline_font: ImageFont.FreeTypeFont
    headline_size: int
    max_width: int
    label_width: float = 0.0
    line_widths: list[float] = field(default_factory=list)


def _tracked_advances(draw, text: str, font, opts: dict) -> list[float]:
    return [draw.textlength(ch, font=font, **opts) + LABEL_TRACKING for ch in text]


def _label_width(draw, text: str, font, locale: str) -> float:
    opts = text_options(locale)
    if script_profile(locale).tracked_label:
        return sum(_tracked_advances(draw, text, font, opts)) - LABEL_TRACKING
    return _centered_width(draw, text, font, opts)


def _centered_width(draw, text: str, font, opts: dict) -> float:
    """Width a line needs when centered on its advance midpoint: twice the
    larger ink overhang to either side, so the ink stays inside the box."""
    left, _, right, _ = draw.textbbox((0, 0), text, font=font, anchor="ma", **opts)
    return 2 * max(-left, right)


def _fit_size(base: int, too_wide, what: str, locale: str, max_width: int) -> int:
    """Largest size from `base` down to MIN_FIT * base at which nothing is too
    wide. Fails naming the culprit if even the minimum does not fit."""
    floor = math.ceil(base * MIN_FIT)
    size = base
    while size >= floor:
        if too_wide(size) is None:
            return size
        size -= 2
    culprit, width = too_wide(floor)
    raise SystemExit(
        f"ERROR: {what} for locale '{locale}' does not fit at {floor}px "
        f"({MIN_FIT:.0%} of {base}px): {culprit!r} is {width:.0f}px wide, "
        f"the box is {max_width}px. Shorten the copy in store/listings/{locale}.json."
    )


def caption_box_width(canvas_width: int) -> int:
    """Width of the caption text box on a canvas (both layouts)."""
    return canvas_width - 2 * round(canvas_width * SIDE_PADDING)


def fit_caption(draw, copy: ScreenCopy, locale: str, max_width: int) -> CaptionFit:
    """Pick the kicker and headline sizes for a caption.

    Newlines in the headline are hard breaks; lines are never re-wrapped
    (no orphan words). Each role steps down from its master size until every
    line fits `max_width`, to at most MIN_FIT of the master size.
    """
    label = unicodedata.normalize("NFC", copy.label)
    lines = unicodedata.normalize("NFC", copy.headline).split("\n")
    check_coverage("label", locale, label)
    check_coverage("headline", locale, "".join(lines))
    opts = text_options(locale)

    def label_too_wide(size):
        w = _label_width(draw, label, font_for("label", locale, size), locale)
        return (label, w) if w > max_width else None

    def headline_too_wide(size):
        font = font_for("headline", locale, size)
        for line in lines:
            w = _centered_width(draw, line, font, opts)
            if w > max_width:
                return line, w
        return None

    lsize = _fit_size(label_size(locale), label_too_wide, "kicker", locale, max_width)
    hsize = _fit_size(MASTER_SIZES["headline"], headline_too_wide, "headline", locale, max_width)
    lfont = font_for("label", locale, lsize)
    hfont = font_for("headline", locale, hsize)
    return CaptionFit(
        locale=locale, label=label, lines=lines,
        label_font=lfont, label_size=lsize,
        headline_font=hfont, headline_size=hsize,
        max_width=max_width,
        label_width=_label_width(draw, label, lfont, locale),
        line_widths=[_centered_width(draw, line, hfont, opts) for line in lines],
    )


def _draw_text_block(
    draw: ImageDraw.ImageDraw,
    copy: ScreenCopy,
    locale: str,
    center_x: int,
    start_y: int,
    max_width: int,
) -> int:
    """Draw the cyan kicker + ink headline, centered on center_x. Returns the
    Y below the headline's last line.

    Both layouts center the caption, so RTL needs no alignment mirroring:
    raqm orders and shapes each line right to left, and the line is centered.
    """
    fit = fit_caption(draw, copy, locale, max_width)
    opts = text_options(locale)
    box_left, box_right = center_x - max_width / 2, center_x + max_width / 2
    y = start_y

    # Kicker. Simple scripts get the tracked mono eyebrow of the landing,
    # drawn glyph by glyph; complex scripts are drawn whole so they shape.
    lfont = fit.label_font
    lbox = draw.textbbox((0, 0), fit.label, font=lfont, anchor="la", **opts)
    if script_profile(locale).tracked_label:
        x = center_x - round(fit.label_width) // 2
        for ch, a in zip(fit.label, _tracked_advances(draw, fit.label, lfont, opts)):
            draw.text((x, y), ch, fill=CYAN, font=lfont, **opts)
            x += a
        ink = (center_x - fit.label_width / 2, center_x + fit.label_width / 2)
    else:
        draw.text((center_x, y), fit.label, fill=CYAN, font=lfont, anchor="ma", **opts)
        bbox = draw.textbbox((center_x, y), fit.label, font=lfont, anchor="ma", **opts)
        ink = (bbox[0], bbox[2])
    _assert_inside(ink, box_left, box_right, fit.label, locale)
    y += lbox[3] - lbox[1] + LABEL_GAP

    # Headline.
    hfont, hsize = fit.headline_font, fit.headline_size
    line_advance = round(hsize * script_profile(locale).line_height)
    bottom = y
    for line in fit.lines:
        draw.text((center_x, y), line, fill=INK, font=hfont, anchor="ma", **opts)
        bbox = draw.textbbox((center_x, y), line, font=hfont, anchor="ma", **opts)
        _assert_inside((bbox[0], bbox[2]), box_left, box_right, line, locale)
        bottom = max(bottom, y + hsize, bbox[3])
        y += line_advance
    return bottom


def _assert_inside(ink, left: float, right: float, text: str, locale: str) -> None:
    if ink[0] < left - 1 or ink[1] > right + 1:
        raise SystemExit(
            f"ERROR: {text!r} ({locale}) spans x {ink[0]:.0f}..{ink[1]:.0f}, "
            f"outside the text box {left:.0f}..{right:.0f}"
        )


def render_hero(
    screenshot: Image.Image,
    copy: ScreenCopy,
    canvas_width: int,
    canvas_height: int,
    locale: str = "en",
) -> Image.Image:
    canvas = _sky_canvas(canvas_width, canvas_height)
    draw = ImageDraw.Draw(canvas)

    text_bottom = _draw_text_block(
        draw, copy, locale,
        center_x=canvas_width // 2,
        start_y=round(canvas_height * CAPTION_TOP),
        max_width=caption_box_width(canvas_width),
    )

    device_w = round(canvas_width * DEVICE_WIDTH)
    device = render_framed_device(screenshot, device_w)
    dw, dh = device.size
    dx = (canvas_width - dw) // 2

    bleed = round(canvas_height * BOTTOM_BLEED)
    dy = canvas_height + bleed - dh
    min_dy = text_bottom + round(canvas_height * MIN_CAPTION_GAP)
    if dy < min_dy:
        dy = min_dy

    paste_with_shadow(canvas, device, dx, dy)
    return canvas


def render_brand(
    copy: ScreenCopy,
    canvas_width: int,
    canvas_height: int,
    locale: str = "en",
) -> Image.Image:
    """No-device closing frame: glyph above kicker + headline on the sky."""
    canvas = _sky_canvas(canvas_width, canvas_height)
    draw = ImageDraw.Draw(canvas)

    glyph = Image.open(BRAND_GLYPH).convert("RGBA")
    gw = round(canvas_width * GLYPH_WIDTH)
    glyph = glyph.resize((gw, round(glyph.height * gw / glyph.width)), Image.LANCZOS)
    gx = (canvas_width - glyph.width) // 2
    gy = round(canvas_height * GLYPH_TOP)
    canvas.alpha_composite(glyph, (gx, gy))

    _draw_text_block(
        draw, copy, locale,
        center_x=canvas_width // 2,
        start_y=gy + glyph.height + round(canvas_height * GLYPH_TEXT_GAP),
        max_width=caption_box_width(canvas_width),
    )
    return canvas


def render_screenshot(
    layout: str,
    screenshot,
    copy: ScreenCopy,
    canvas_width: int,
    canvas_height: int,
    locale: str = "en",
) -> Image.Image:
    """Render a screen with its layout. `screenshot` may be None for `brand`.
    `locale` picks the caption fonts, direction and shaping language."""
    if layout == "brand":
        return render_brand(copy, canvas_width, canvas_height, locale)
    return render_hero(screenshot, copy, canvas_width, canvas_height, locale)

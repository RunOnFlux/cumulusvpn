"""Font resolution for the CumulusVPN store screenshot compositor.

Every caption is drawn in a font chosen by the caption's locale (`font_for`):

- Latin locales the vendored Inter covers: Inter Bold headline (assets/fonts/,
  converted once from clients/landing/public/fonts/inter-700.woff2, a Latin
  subset) and a tracked Menlo Bold kicker, the app's own mono face
  (clients/mobile/src/theme/tokens.ts).
- el, ru, uk, tr, pl, vi: the vendored Inter subset has no Greek, Cyrillic,
  Vietnamese or Latin Extended-A (ş ğ İ ą ł ż ...), so the headline uses SF Pro
  Bold (the iOS system face). The kicker stays Menlo Bold, which covers Greek,
  Cyrillic, Turkish and Polish; vi uses SF Mono Bold because Menlo lacks
  Vietnamese stacked accents.
- ar, fa, hi, th, zh, ja, ko: one macOS system font per script, used for the
  kicker too, with no letter tracking (tracking draws glyph by glyph, which
  breaks Arabic joining and Indic/Thai mark placement); those kickers are
  set 1.12x larger to match the visual weight of the tracked Menlo kicker.
  ar/fa use Tahoma Bold, which covers Arabic, Persian and Latin.

Fonts are macOS system files and are not vendored. A missing file, a TTC index
that no longer points at the expected face, or a caption character the font
has no glyph for is a hard error naming the font: no silent fallback to tofu.
"""

import unicodedata
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
from typing import Optional

from PIL import ImageFont, features

FONTS_DIR = Path(__file__).resolve().parent.parent / "assets" / "fonts"
SYSTEM_FONTS = Path("/System/Library/Fonts")


@dataclass(frozen=True)
class FontSpec:
    """One font face: file, face index inside a TTC, and the expected
    (family, style) Pillow reports for that face, checked on load."""
    name: str
    path: Path
    index: int
    expect: tuple[str, str]
    variation: Optional[str] = None   # named instance of a variable font


FONTS = {
    "inter-bold": FontSpec("Inter Bold", FONTS_DIR / "Inter-Bold.ttf", 0, ("Inter", "Bold")),
    # Menlo.ttc faces: 0 Regular, 1 Bold, 2 Italic, 3 Bold Italic.
    "menlo-bold": FontSpec("Menlo Bold", SYSTEM_FONTS / "Menlo.ttc", 1, ("Menlo", "Bold")),
    # SF Pro / SF Mono ship as variable fonts; "Bold" is a named instance.
    "sf-pro-bold": FontSpec("SF Pro Bold", SYSTEM_FONTS / "SFNS.ttf", 0,
                            ("System Font", "Bold"), variation="Bold"),
    "sf-mono-bold": FontSpec("SF Mono Bold", SYSTEM_FONTS / "SFNSMono.ttf", 0,
                             (".SF NS Mono", "Bold"), variation="Bold"),
    # Arabic + Persian + Latin in one face: ar/fa captions mix in Latin
    # acronyms ("VPN خاص", "DNS خصوصی"). Geeza Pro has no Latin and SF Arabic
    # lacks capitals like D N P S V, and one face keeps raqm's bidi run
    # ordering intact (no per-run font switching).
    "tahoma-bold": FontSpec("Tahoma Bold", SYSTEM_FONTS / "Supplemental" / "Tahoma Bold.ttf",
                            0, ("Tahoma", "Bold")),
    # Kohinoor.ttc: 0 Regular, 1 Medium, 2 Semibold, 3 Bold, 4 Light.
    "kohinoor-devanagari-bold": FontSpec("Kohinoor Devanagari Bold",
                                         SYSTEM_FONTS / "Kohinoor.ttc", 3,
                                         ("Kohinoor Devanagari", "Bold")),
    # Thonburi.ttc: 0 Regular, 1 Bold, 2 Light.
    "thonburi-bold": FontSpec("Thonburi Bold", SYSTEM_FONTS / "Supplemental" / "Thonburi.ttc",
                              1, ("Thonburi", "Bold")),
    # PingFang SC is not installed as a file on current macOS (it is a
    # downloadable asset), so Simplified Chinese uses Hiragino Sans GB W6.
    # Hiragino Sans GB.ttc: 0 W3, 1 W3 interface, 2 W6, 3 W6 interface.
    "hiragino-sans-gb-w6": FontSpec("Hiragino Sans GB W6",
                                    SYSTEM_FONTS / "Hiragino Sans GB.ttc", 2,
                                    ("Hiragino Sans GB", "W6")),
    # One file per weight; face 0 is Hiragino Sans W6.
    "hiragino-sans-w6": FontSpec("Hiragino Sans W6",
                                 SYSTEM_FONTS / "ヒラギノ角ゴシック W6.ttc", 0,
                                 ("Hiragino Sans", "W6")),
    # AppleSDGothicNeo.ttc: even indices are the public faces; 6 is Bold.
    "apple-sd-gothic-neo-bold": FontSpec("Apple SD Gothic Neo Bold",
                                         SYSTEM_FONTS / "AppleSDGothicNeo.ttc", 6,
                                         ("Apple SD Gothic Neo", "Bold")),
}


@dataclass(frozen=True)
class ScriptProfile:
    """How a locale's captions are set."""
    headline: str                    # FONTS key
    label: str                       # FONTS key
    tracked_label: bool = True       # letter-spaced kicker (simple scripts only)
    direction: str = "ltr"
    language: Optional[str] = None   # BCP-47 tag handed to raqm
    line_height: float = 1.08        # headline line advance, in em
    label_scale: float = 1.0         # kicker size relative to MASTER_SIZES["label"]


# Untracked complex-script kickers are scaled up so they read at a weight
# similar to the tracked Menlo kicker (design ruling, 2026-12-10).
COMPLEX_LABEL_SCALE = 1.12

LATIN = ScriptProfile("inter-bold", "menlo-bold")
LATIN_EXT = ScriptProfile("sf-pro-bold", "menlo-bold")

PROFILES = {
    "el": LATIN_EXT,
    "ru": LATIN_EXT,
    "uk": LATIN_EXT,
    "tr": LATIN_EXT,
    "pl": LATIN_EXT,
    "vi": ScriptProfile("sf-pro-bold", "sf-mono-bold", line_height=1.15),
    "ar": ScriptProfile("tahoma-bold", "tahoma-bold", tracked_label=False, label_scale=COMPLEX_LABEL_SCALE,
                        direction="rtl", language="ar", line_height=1.3),
    "fa": ScriptProfile("tahoma-bold", "tahoma-bold", tracked_label=False, label_scale=COMPLEX_LABEL_SCALE,
                        direction="rtl", language="fa", line_height=1.3),
    "hi": ScriptProfile("kohinoor-devanagari-bold", "kohinoor-devanagari-bold",
                        tracked_label=False, label_scale=COMPLEX_LABEL_SCALE, language="hi", line_height=1.3),
    "th": ScriptProfile("thonburi-bold", "thonburi-bold", tracked_label=False, label_scale=COMPLEX_LABEL_SCALE,
                        language="th", line_height=1.35),
    "zh": ScriptProfile("hiragino-sans-gb-w6", "hiragino-sans-gb-w6", tracked_label=False, label_scale=COMPLEX_LABEL_SCALE,
                        language="zh-Hans", line_height=1.2),
    "ja": ScriptProfile("hiragino-sans-w6", "hiragino-sans-w6", tracked_label=False, label_scale=COMPLEX_LABEL_SCALE,
                        language="ja", line_height=1.2),
    "ko": ScriptProfile("apple-sd-gothic-neo-bold", "apple-sd-gothic-neo-bold",
                        tracked_label=False, label_scale=COMPLEX_LABEL_SCALE, language="ko", line_height=1.2),
}

# Default sizes at the skill's master resolution.
MASTER_SIZES = {
    "headline": 96,
    "label": 40,
}

# Characters that legitimately have no glyph of their own.
_INVISIBLE = {"‌", "‍", "‎", "‏", "­"}


class FontError(SystemExit):
    """A required font is missing, mis-indexed, or lacks a caption glyph."""


@lru_cache(maxsize=None)
def require_raqm() -> None:
    """Complex scripts need Pillow's raqm layout (HarfBuzz + FriBiDi)."""
    if not features.check("raqm"):
        raise FontError(
            "ERROR: this Pillow has no raqm support, so Arabic, Persian, Devanagari "
            "and Thai cannot be shaped. Use a Pillow built with libraqm (the "
            "Homebrew/pyenv Python in SKILL.md: `brew install libraqm`, then "
            "reinstall Pillow)."
        )


def label_size(locale: str) -> int:
    """Master kicker size for a locale, before auto-fit."""
    return round(MASTER_SIZES["label"] * script_profile(locale).label_scale)


def script_profile(locale: str) -> ScriptProfile:
    return PROFILES.get(locale.split("-")[0], LATIN)


def text_options(locale: str) -> dict:
    """Keyword arguments for ImageDraw text calls: direction and language."""
    p = script_profile(locale)
    opts = {"direction": p.direction}
    if p.language:
        opts["language"] = p.language
    return opts


def _font_key(role: str, locale: str) -> str:
    p = script_profile(locale)
    return p.label if role == "label" else p.headline


@lru_cache(maxsize=None)
def _load(key: str, size: int, basic: bool = False) -> ImageFont.FreeTypeFont:
    spec = FONTS[key]
    if not basic:
        require_raqm()
    if not spec.path.exists():
        raise FontError(f"ERROR: required font {spec.name} not found at {spec.path}")
    engine = ImageFont.Layout.BASIC if basic else None
    font = ImageFont.truetype(str(spec.path), size, index=spec.index, layout_engine=engine)
    if spec.variation:
        font.set_variation_by_name(spec.variation)
    got = font.getname()
    if got != spec.expect:
        raise FontError(
            f"ERROR: {spec.path} face {spec.index} is {got}, expected {spec.expect} "
            f"({spec.name}); the system font file changed, update lib/fonts.py"
        )
    return font


def font_for(role: str, locale: str, size: Optional[int] = None) -> ImageFont.FreeTypeFont:
    """The font for a caption role ('headline' or 'label') in a locale."""
    return _load(_font_key(role, locale), size or MASTER_SIZES.get(role, 36))


def font_name(role: str, locale: str) -> str:
    return FONTS[_font_key(role, locale)].name


def check_coverage(role: str, locale: str, text: str) -> None:
    """Fail naming the font if any character of `text` would render as tofu.

    Uses Pillow's basic layout (a direct cmap lookup): a character the font
    lacks renders exactly like the font's .notdef glyph.
    """
    font = _load(_font_key(role, locale), 64, basic=True)
    notdef = _glyph_signature(font, "\U0010fffd")
    missing = []
    for ch in dict.fromkeys(unicodedata.normalize("NFC", text)):
        if ch.isspace() or ch in _INVISIBLE:
            continue
        if _glyph_signature(font, ch) == notdef:
            missing.append(ch)
    if missing:
        listed = " ".join(f"{c!r} U+{ord(c):04X}" for c in missing)
        raise FontError(
            f"ERROR: font {font_name(role, locale)} has no glyph for {listed} "
            f"in the {role} for locale '{locale}'"
        )


def _glyph_signature(font: ImageFont.FreeTypeFont, ch: str) -> tuple:
    mask = font.getmask(ch)
    return mask.size, bytes(mask), font.getlength(ch)


def load_font(role: str, size: Optional[int] = None) -> ImageFont.FreeTypeFont:
    """English fonts by role. Kept for store/assets/video/ios-promo-src/render.py."""
    return font_for(role, "en", size)

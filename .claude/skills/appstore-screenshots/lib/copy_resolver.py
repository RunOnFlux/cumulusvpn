"""Copy resolution from the per-locale store listings.

Captions live in store/listings/<locale>.json under "screenshots". There is no
auto-translate and no fallback copy: a locale renders only if its listing has a
store block for this skill's store and covers the screen key. Anything else is
a hard, named error.
"""

from pathlib import Path
from typing import Optional

from .config import STORE_BLOCK, LocaleConfig, ScreenCopy, load_locale


def require_listing(locale: str) -> LocaleConfig:
    """The locale's captions, or a hard error if it has no listing for this store."""
    locale_config = load_locale(locale)
    if locale_config is None:
        raise SystemExit(
            f"ERROR: no '{STORE_BLOCK}' listing for '{locale}' — "
            f"expected store/listings/{locale}.json with a non-null "
            f"'{STORE_BLOCK}' block"
        )
    return locale_config


def resolve_copy(
    screen_key: str,
    locale: str,
    screenshot_path: Optional[Path] = None,
) -> ScreenCopy:
    """Resolve copy for a screen from the locale's store listing."""
    locale_config = require_listing(locale)
    if screen_key not in locale_config.screens:
        raise SystemExit(
            f"ERROR: screen '{screen_key}' missing from "
            f"store/listings/{locale}.json (screenshots block)"
        )
    return locale_config.screens[screen_key]

"""Config loading for the store screenshot compositor."""

from dataclasses import dataclass, field
from pathlib import Path
from typing import Optional

import json

import yaml

CONFIG_DIR = Path(__file__).resolve().parent.parent / "config"
REPO_ROOT = Path(__file__).resolve().parents[4]
# Captions live in the per-locale store listings (store/listings/<lc>.json,
# "screenshots" block). A locale belongs to this skill's store when its listing
# has a non-null "appStore" block.
LISTINGS_DIR = REPO_ROOT / "store" / "listings"
STORE_BLOCK = "appStore"
VALID_LAYOUTS = {"hero", "brand"}
VALID_STORES = {"apple", "google", "both"}


@dataclass
class ScreenDef:
    key: str
    raw_filename: str
    layout: str
    order: int
    breakout_prompt: Optional[str] = None


@dataclass
class DeviceSpec:
    name: str
    width: int
    height: int
    master: bool = False


@dataclass
class ScreenCopy:
    label: str
    headline: str


@dataclass
class LocaleConfig:
    locale: str
    screens: dict[str, ScreenCopy] = field(default_factory=dict)


@dataclass
class CompositorConfig:
    screens: list[ScreenDef]
    stores: dict[str, list[DeviceSpec]]
    master_device: DeviceSpec

    def get_screen(self, key: str) -> Optional[ScreenDef]:
        return next((s for s in self.screens if s.key == key), None)

    def get_devices(self, store: str) -> list[DeviceSpec]:
        if store == "both":
            devices = []
            for store_devices in self.stores.values():
                devices.extend(store_devices)
            return devices
        return self.stores.get(store, [])


def load_screens(path: Optional[Path] = None) -> list[ScreenDef]:
    path = path or CONFIG_DIR / "screens.yaml"
    with open(path) as f:
        data = yaml.safe_load(f)
    screens = []
    for entry in data["screens"]:
        if entry["layout"] not in VALID_LAYOUTS:
            raise ValueError(f"Invalid layout '{entry['layout']}' for screen '{entry['key']}'")
        screens.append(ScreenDef(
            key=entry["key"],
            raw_filename=entry["raw_filename"],
            layout=entry["layout"],
            order=entry["order"],
            breakout_prompt=entry.get("breakout_prompt"),
        ))
    return sorted(screens, key=lambda s: s.order)


def load_devices(path: Optional[Path] = None) -> tuple[dict[str, list[DeviceSpec]], DeviceSpec]:
    path = path or CONFIG_DIR / "devices.yaml"
    with open(path) as f:
        data = yaml.safe_load(f)
    stores: dict[str, list[DeviceSpec]] = {}
    master = None
    for store_name, devices in data["stores"].items():
        specs = []
        for d in devices:
            spec = DeviceSpec(
                name=d["name"],
                width=d["width"],
                height=d["height"],
                master=d.get("master", False),
            )
            specs.append(spec)
            if spec.master:
                master = spec
        stores[store_name] = specs
    if master is None:
        first_store = next(iter(stores.values()))
        master = first_store[0]
    return stores, master


def _read_listing(locale: str, listings_dir: Path) -> Optional[dict]:
    path = listings_dir / f"{locale}.json"
    if not path.exists():
        return None
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def load_locale(locale: str, listings_dir: Optional[Path] = None) -> Optional[LocaleConfig]:
    """Load a locale's screenshot captions from store/listings/<locale>.json.

    Returns None when the listing file does not exist or has no store block
    for this skill's store (e.g. appStore is null for fa and sw).
    """
    listings_dir = listings_dir or LISTINGS_DIR
    data = _read_listing(locale, listings_dir)
    if data is None or not data.get(STORE_BLOCK):
        return None
    screens = {}
    for key, copy_data in data.get("screenshots", {}).items():
        screens[key] = ScreenCopy(
            label=copy_data["label"],
            headline=copy_data["headline"],
        )
    return LocaleConfig(locale=data["locale"], screens=screens)


def list_curated_locales(listings_dir: Optional[Path] = None) -> list[str]:
    """Locales whose listing carries a store block for this skill's store."""
    listings_dir = listings_dir or LISTINGS_DIR
    if not listings_dir.exists():
        return []
    locales = []
    for f in sorted(listings_dir.glob("*.json")):
        data = _read_listing(f.stem, listings_dir)
        if data and data.get(STORE_BLOCK):
            locales.append(f.stem)
    return locales


def load_compositor_config() -> CompositorConfig:
    screens = load_screens()
    stores, master = load_devices()
    return CompositorConfig(screens=screens, stores=stores, master_device=master)

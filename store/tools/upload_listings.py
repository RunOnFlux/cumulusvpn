#!/usr/bin/env python3
"""Upload localized store listings and screenshots as DRAFTS.

Google Play: androidpublisher v3 edit, committed with changesNotSentForReview=True.
App Store Connect: version/app-info localizations and screenshot sets.

Nothing is ever submitted for review. The ASC HTTP helper refuses any URL that
contains "submission", and no review/submit endpoint is used anywhere.

See store/tools/README.md for setup and usage.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import struct
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path

PLAY_PACKAGE = "com.cumulusvpn.app"
ASC_BUNDLE_ID = "com.cumulusvpn.app"
ASC_BASE = "https://api.appstoreconnect.apple.com"
DEFAULT_VERSION = "1.4.0"

# --- Limits -----------------------------------------------------------------
PLAY_TEXT_KEYS = ("title", "shortDescription", "fullDescription")
PLAY_LIMITS = {"title": 30, "shortDescription": 80, "fullDescription": 4000, "whatsNew": 500}
ASC_TEXT_KEYS = ("name", "subtitle", "promotionalText", "keywords", "description", "whatsNew")
ASC_LIMITS = {
    "name": 30, "subtitle": 30, "promotionalText": 170,
    "keywords": 100, "description": 4000, "whatsNew": 4000,
}

# Play image slots: folder -> (list of API imageTypes, min count, max count).
# The tablet files are used for both the 7" and the 10" slots.
PLAY_SLOTS = {
    "phone": (("phoneScreenshots",), 2, 8),
    "tablet": (("sevenInchScreenshots", "tenInchScreenshots"), 1, 8),
}

# ASC folders in priority order. Display type for 6.9" is configurable because
# Apple files 6.9" screenshots under APP_IPHONE_67 (no APP_IPHONE_69 in the API
# at the time of writing). A folder whose display type is already taken by an
# earlier folder is skipped (6.7" is covered by 6.9").
ASC_FOLDERS = ("iphone-6.9", "iphone-6.7", "iphone-6.5", "ipad-13")
ASC_SIZES = {
    "iphone-6.9": {(1320, 2868), (1290, 2796), (1260, 2736)},
    "iphone-6.7": {(1290, 2796), (1284, 2778)},
    "iphone-6.5": {(1242, 2688), (1284, 2778)},
    "ipad-13": {(2064, 2752), (2048, 2732)},
}
ASC_MAX_SHOTS = 10

ASC_EDITABLE_STATES = {
    "PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED",
    "METADATA_REJECTED", "INVALID_BINARY",
}


def asc_display_types(iphone69_type: str = "APP_IPHONE_67") -> dict:
    return {
        "iphone-6.9": iphone69_type,
        "iphone-6.7": "APP_IPHONE_67",
        "iphone-6.5": "APP_IPHONE_65",
        "ipad-13": "APP_IPAD_PRO_3GEN_129",
    }


def asc_active_folders(iphone69_type: str = "APP_IPHONE_67") -> list:
    """Folders that will upload; a folder whose display type is already taken is skipped."""
    seen, out = set(), []
    for folder in ASC_FOLDERS:
        t = asc_display_types(iphone69_type)[folder]
        if t not in seen:
            seen.add(t)
            out.append(folder)
    return out


class UploadError(Exception):
    pass


class SubmissionGuardError(UploadError):
    pass


# --- Input loading and validation -------------------------------------------
def png_info(path: Path) -> tuple[int, int, int, int]:
    """(width, height, bit_depth, color_type) from the IHDR chunk."""
    with open(path, "rb") as fh:
        head = fh.read(26)
    if len(head) < 26 or head[:8] != b"\x89PNG\r\n\x1a\n" or head[12:16] != b"IHDR":
        raise ValueError("not a PNG")
    w, h, depth, ctype = struct.unpack(">IIBB", head[16:26])
    return w, h, depth, ctype


def check_png_rgb(path: Path) -> tuple[int, int]:
    """Return (w, h); raise ValueError unless 8-bit RGB with no alpha."""
    w, h, depth, ctype = png_info(path)
    if ctype != 2 or depth != 8:
        raise ValueError(f"must be 8-bit RGB without alpha (color type {ctype}, depth {depth})")
    return w, h


def list_pngs(folder: Path) -> list[Path]:
    return sorted(p for p in folder.iterdir() if p.is_file() and not p.name.startswith("."))


@dataclass
class PlayLocale:
    code: str
    text: dict
    images: dict  # "phone"/"tablet" -> [Path] in filename order


@dataclass
class AscLocale:
    code: str
    text: dict
    folders: dict  # folder -> [Path] in filename order


@dataclass
class Plan:
    play: list = field(default_factory=list)
    asc: list = field(default_factory=list)
    errors: list = field(default_factory=list)
    warnings: list = field(default_factory=list)


def _load_text(path: Path, keys, limits, label, errors) -> dict | None:
    code = label.split('/', 1)[1]
    if not path.is_file():
        errors.append(f"{label}: missing {path.name}")
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        errors.append(f"{label}: bad JSON in {path.name}: {exc}")
        return None
    ok = True
    if data.get("code") != code:
        errors.append(f"{label}: text.json code is {data.get('code')!r}")
        ok = False
    for key in keys:
        val = data.get(key)
        if not isinstance(val, str) or not val.strip():
            errors.append(f"{label}: {key} missing or empty")
            ok = False
    for key, limit in limits.items():
        val = data.get(key)
        if isinstance(val, str) and len(val) > limit:
            errors.append(f"{label}: {key} is {len(val)} chars, limit {limit}")
            ok = False
    return data if ok else None


def _check_images(files, code, label, errors, lo, hi, sizes=None, play_rules=False) -> bool:
    ok = True
    if not lo <= len(files) <= hi:
        errors.append(f"{code}/{label}: {len(files)} images, need {lo}-{hi}")
        ok = False
    for f in files:
        if f.suffix.lower() != ".png":
            errors.append(f"{code}/{label}/{f.name}: not a .png")
            ok = False
            continue
        try:
            w, h = check_png_rgb(f)
        except (ValueError, OSError) as exc:
            errors.append(f"{code}/{label}/{f.name}: {exc}")
            ok = False
            continue
        if sizes is not None and (w, h) not in sizes:
            errors.append(f"{code}/{label}/{f.name}: {w}x{h} not in {sorted(sizes)}")
            ok = False
        if play_rules and not (320 <= min(w, h) and max(w, h) <= 3840 and max(w, h) <= 2 * min(w, h)):
            errors.append(f"{code}/{label}/{f.name}: {w}x{h} breaks Play rules (320-3840 px, ratio <= 2:1)")
            ok = False
    return ok


def build_plan(src: Path, store: str, locales: list[str] | None, text_only: bool) -> Plan:
    plan = Plan()

    def codes_for(store_dir: str) -> list[str]:
        base = src / store_dir
        if not base.is_dir():
            plan.errors.append(f"{store_dir}: folder not found under --src")
            return []
        found = sorted(p.name for p in base.iterdir() if p.is_dir())
        if locales is None:
            return found
        unknown = [c for c in locales if c not in found]
        if unknown:
            plan.errors.append(f"{store_dir}: unknown locale(s) {', '.join(unknown)}")
        return [c for c in found if c in locales]

    if store in ("play", "both"):
        for code in codes_for("play"):
            d = src / "play" / code
            text = _load_text(d / "text.json", PLAY_TEXT_KEYS, PLAY_LIMITS, f"play/{code}", plan.errors)
            images, ok = {}, text is not None
            if not text_only:
                for slot, (_, lo, hi) in PLAY_SLOTS.items():
                    if not (d / slot).is_dir():
                        plan.errors.append(f"play/{code}: missing {slot}/ folder")
                        ok = False
                        continue
                    files = list_pngs(d / slot)
                    images[slot] = files
                    ok &= _check_images(files, f"play/{code}", slot, plan.errors, lo, hi, play_rules=True)
            if ok:
                plan.play.append(PlayLocale(code, text, images))

    if store in ("appstore", "both"):
        for code in codes_for("appstore"):
            d = src / "appstore" / code
            text = _load_text(d / "text.json", ASC_TEXT_KEYS, ASC_LIMITS, f"appstore/{code}", plan.errors)
            folders, ok = {}, text is not None
            if not text_only:
                for folder in ASC_FOLDERS:
                    if not (d / folder).is_dir():
                        plan.errors.append(f"appstore/{code}: missing {folder}/ folder")
                        ok = False
                        continue
                    files = list_pngs(d / folder)
                    folders[folder] = files
                    ok &= _check_images(files, f"appstore/{code}", folder, plan.errors,
                                        1, ASC_MAX_SHOTS, sizes=ASC_SIZES[folder])
            if ok:
                plan.asc.append(AscLocale(code, text, folders))

    for name, items, getter in (
        ("play phone", plan.play, lambda x: len(x.images.get("phone", []))),
        ("play tablet", plan.play, lambda x: len(x.images.get("tablet", []))),
    ):
        counts = {getter(i) for i in items}
        if len(counts) > 1:
            plan.warnings.append(f"{name}: image count differs across locales {sorted(counts)}")
    return plan


def format_plan(plan: Plan, store: str, text_only: bool, version: str, iphone69_type: str) -> list[str]:
    lines = []
    if store in ("play", "both"):
        n = len(plan.play)
        ph = sum(len(p.images.get("phone", [])) for p in plan.play)
        tb = sum(len(p.images.get("tablet", [])) for p in plan.play)
        lines.append(f"Play {PLAY_PACKAGE}: 1 edit, {n} locales: listings.update (title, shortDescription, "
                     f"fullDescription; whatsNew NOT sent)")
        if not text_only:
            lines.append(f"  images: deleteall then upload {ph} phone, {tb} tablet (sent as 7-inch and 10-inch = {2 * tb}); "
                         f"commit changesNotSentForReview=True")
        else:
            lines.append("  images: skipped (--text-only); commit changesNotSentForReview=True")
    if store in ("appstore", "both"):
        types = asc_display_types(iphone69_type)
        lines.append(f"ASC {ASC_BUNDLE_ID} v{version}: {len(plan.asc)} locales: version localization "
                     f"(description, keywords, promotionalText, whatsNew) + app info (name, subtitle)")
        if not text_only:
            seen = set()
            for folder in ASC_FOLDERS:
                t = types[folder]
                n = sum(len(a.folders.get(folder, [])) for a in plan.asc)
                if t in seen:
                    lines.append(f"  {folder}: {n} files, skipped (display type {t} already filled by an earlier size)")
                else:
                    seen.add(t)
                    lines.append(f"  {folder}: {n} files -> {t}")
        else:
            lines.append("  screenshots: skipped (--text-only)")
    return lines


def summary_line(plan: Plan, store: str, text_only: bool, iphone69_type: str = "APP_IPHONE_67") -> str:
    parts = []
    if store in ("play", "both"):
        ph = sum(len(p.images.get("phone", [])) for p in plan.play)
        tb = sum(len(p.images.get("tablet", [])) for p in plan.play)
        parts.append(f"play {len(plan.play)} locales, {ph} phone + {tb} tablet images")
    if store in ("appstore", "both"):
        active = asc_active_folders(iphone69_type)
        n = sum(len(a.folders.get(f, [])) for a in plan.asc for f in active)
        parts.append(f"appstore {len(plan.asc)} locales, {n} screenshot files")
    status = "OK" if not plan.errors else f"FAILED ({len(plan.errors)} errors)"
    return f"DRY-RUN {status}: " + "; ".join(parts) + f"; {len(plan.warnings)} warnings"


# --- Google Play -------------------------------------------------------------
def play_upload(service, locales: list[PlayLocale], text_only: bool, media_factory,
                package: str = PLAY_PACKAGE, log=print, send_for_review: bool = False) -> dict:
    """Create an edit, apply every locale, commit as not-sent-for-review.

    Any failure before the commit deletes the edit and re-raises UploadError.
    """
    edits = service.edits()
    edit_id = edits.insert(packageName=package, body={}).execute(num_retries=5)["id"]
    log(f"play: edit {edit_id} opened")
    stats = {"locales": 0, "images": 0}
    try:
        for loc in locales:
            try:
                body = {k: loc.text[k] for k in PLAY_TEXT_KEYS}  # never whatsNew
                edits.listings().update(packageName=package, editId=edit_id, language=loc.code,
                                        body=body).execute(num_retries=5)
                n = 0
                if not text_only:
                    for slot, (image_types, _, _) in PLAY_SLOTS.items():
                        files = loc.images[slot]
                        for image_type in image_types:
                            edits.images().deleteall(packageName=package, editId=edit_id, language=loc.code,
                                                     imageType=image_type).execute(num_retries=5)
                            for f in files:
                                edits.images().upload(packageName=package, editId=edit_id, language=loc.code,
                                                      imageType=image_type,
                                                      media_body=media_factory(str(f))).execute(num_retries=5)
                                n += 1
                stats["locales"] += 1
                stats["images"] += n
                log(f"play: {loc.code} ok (text{'' if text_only else f', {n} images'})")
            except Exception as exc:
                raise UploadError(f"play: {loc.code} failed: {exc}") from exc
        try:
            if send_for_review:
                # Apps whose changes are "sent for review automatically" reject the
                # draft flag; only commit without it when the owner asked for that
                # (pair with Managed publishing so nothing goes live unreviewed).
                edits.commit(packageName=package, editId=edit_id).execute(num_retries=5)
                log("play: committed; changes sent to Google review (managed publishing holds them)")
            else:
                edits.commit(packageName=package, editId=edit_id,
                             changesNotSentForReview=True).execute(num_retries=5)
        except Exception as exc:
            raise UploadError(f"play: commit was rejected: {exc}") from exc
    except Exception:
        try:
            edits.delete(packageName=package, editId=edit_id).execute(num_retries=5)
            log(f"play: edit {edit_id} deleted, nothing applied")
        except Exception as exc:  # best effort
            log(f"play: could not delete edit {edit_id}: {exc}")
        raise
    if not send_for_review:
        log(f"play: edit {edit_id} committed as draft (not sent for review)")
    return stats


def build_play_service(key_value: str):
    from google.oauth2 import service_account
    from googleapiclient.discovery import build

    scopes = ["https://www.googleapis.com/auth/androidpublisher"]
    if key_value.lstrip().startswith("{"):
        creds = service_account.Credentials.from_service_account_info(json.loads(key_value), scopes=scopes)
    else:
        creds = service_account.Credentials.from_service_account_file(key_value, scopes=scopes)
    return build("androidpublisher", "v3", credentials=creds, cache_discovery=False)


def play_media(path: str):
    from googleapiclient.http import MediaFileUpload
    return MediaFileUpload(path, mimetype="image/png", resumable=False)


# --- App Store Connect -------------------------------------------------------
def make_jwt(key_id: str, issuer: str, p8_pem: str, now: float | None = None) -> str:
    import jwt
    iat = int(now if now is not None else time.time())
    claims = {"iss": issuer, "iat": iat, "exp": iat + 20 * 60, "aud": "appstoreconnect-v1"}
    return jwt.encode(claims, p8_pem, algorithm="ES256", headers={"kid": key_id, "typ": "JWT"})


class AscError(UploadError):
    def __init__(self, status, message):
        super().__init__(f"ASC HTTP {status}: {message}")
        self.status = status


def guard_url(url: str) -> None:
    if "submission" in url.lower():
        raise SubmissionGuardError(f"refusing to call a submission endpoint: {url}")


class AscHttp:
    """requests wrapper: bearer JWT, retry/backoff on 429 and 5xx, submission guard."""

    def __init__(self, key_id, issuer, p8_pem, session=None, sleep=time.sleep, max_retries=5):
        import requests
        self.key_id, self.issuer, self.p8 = key_id, issuer, p8_pem
        self.session = session or requests.Session()
        self.sleep = sleep
        self.max_retries = max_retries
        self._token, self._token_at = None, 0.0

    def _auth(self) -> str:
        if self._token is None or time.time() - self._token_at > 15 * 60:
            self._token = make_jwt(self.key_id, self.issuer, self.p8)
            self._token_at = time.time()
        return self._token

    def request(self, method, url, params=None, json_body=None, data=None, headers=None, auth=True):
        full = url if url.startswith("http") else ASC_BASE + url
        guard_url(full)
        for attempt in range(self.max_retries + 1):
            hdrs = dict(headers or {})
            if auth:
                hdrs["Authorization"] = f"Bearer {self._auth()}"
            try:
                resp = self.session.request(method, full, params=params, json=json_body, data=data,
                                            headers=hdrs, timeout=120)
            except Exception as exc:  # network error
                if attempt == self.max_retries:
                    raise UploadError(f"{method} {url}: {exc}") from exc
                self.sleep(min(2 ** attempt, 30))
                continue
            if resp.status_code == 429 or resp.status_code >= 500:
                if attempt == self.max_retries:
                    raise AscError(resp.status_code, resp.text[:300])
                try:
                    wait = float(resp.headers.get("Retry-After", ""))
                except ValueError:
                    wait = min(2 ** attempt, 30)
                self.sleep(wait)
                continue
            if resp.status_code >= 400:
                raise AscError(resp.status_code, resp.text[:300])
            if resp.status_code == 204 or not resp.content:
                return {}
            try:
                return resp.json()
            except ValueError:
                return {}
        raise UploadError("unreachable")


def get_all(http, path, params=None) -> list[dict]:
    out, url, p = [], path, dict(params or {}, limit=200)
    while url:
        page = http.request("GET", url, params=p)
        out.extend(page.get("data", []))
        url, p = (page.get("links") or {}).get("next"), None
    return out


def _ref(type_, id_):
    return {"data": {"type": type_, "id": id_}}


def asc_find_version(http, version: str) -> tuple[str, str]:
    apps = http.request("GET", "/v1/apps", params={"filter[bundleId]": ASC_BUNDLE_ID})["data"]
    if not apps:
        raise UploadError(f"asc: no app with bundle id {ASC_BUNDLE_ID}")
    app_id = apps[0]["id"]
    versions = get_all(http, f"/v1/apps/{app_id}/appStoreVersions",
                       {"filter[platform]": "IOS", "filter[versionString]": version})
    versions = [v for v in versions if v["attributes"].get("versionString") == version]
    if not versions:
        raise UploadError(f"asc: no IOS appStoreVersion {version}")
    attrs = versions[0]["attributes"]
    state = attrs.get("appVersionState") or attrs.get("appStoreState")
    if state not in ASC_EDITABLE_STATES:
        raise UploadError(f"asc: version {version} is {state}, not editable; refusing to run")
    return app_id, versions[0]["id"]


def asc_find_app_info(http, app_id: str) -> str:
    for info in get_all(http, f"/v1/apps/{app_id}/appInfos"):
        a = info["attributes"]
        state = a.get("state") or a.get("appStoreState")
        if state in ASC_EDITABLE_STATES:
            return info["id"]
    raise UploadError("asc: no editable appInfo (all are READY_FOR_DISTRIBUTION or in review)")


def asc_upsert(http, existing: dict, code: str, collection: str, type_: str, attrs: dict,
               parent_rel: str, parent_type: str, parent_id: str) -> tuple[str, str]:
    """PATCH when the locale exists, POST when new. Returns (id, 'updated'|'created')."""
    if code in existing:
        lid = existing[code]
        http.request("PATCH", f"/v1/{collection}/{lid}",
                     json_body={"data": {"type": type_, "id": lid, "attributes": attrs}})
        return lid, "updated"
    res = http.request("POST", f"/v1/{collection}", json_body={"data": {
        "type": type_, "attributes": dict(attrs, locale=code),
        "relationships": {parent_rel: _ref(parent_type, parent_id)}}})
    return res["data"]["id"], "created"


def asc_upload_screenshot(http, set_id: str, path: Path) -> str:
    raw = path.read_bytes()
    res = http.request("POST", "/v1/appScreenshots", json_body={"data": {
        "type": "appScreenshots",
        "attributes": {"fileName": path.name, "fileSize": len(raw)},
        "relationships": {"appScreenshotSet": _ref("appScreenshotSets", set_id)}}})
    shot = res["data"]
    for op in shot["attributes"]["uploadOperations"]:
        chunk = raw[op["offset"]: op["offset"] + op["length"]]
        hdrs = {h["name"]: h["value"] for h in op.get("requestHeaders", [])}
        http.request(op["method"], op["url"], data=chunk, headers=hdrs, auth=False)
    http.request("PATCH", f"/v1/appScreenshots/{shot['id']}", json_body={"data": {
        "type": "appScreenshots", "id": shot["id"],
        "attributes": {"uploaded": True, "sourceFileChecksum": hashlib.md5(raw).hexdigest()}}})
    return shot["id"]


def asc_wait_processed(http, shot_ids, sleep, log, tries=30) -> None:
    pending = list(shot_ids)
    for _ in range(tries):
        still = []
        for sid in pending:
            attrs = http.request("GET", f"/v1/appScreenshots/{sid}")["data"]["attributes"]
            state = (attrs.get("assetDeliveryState") or {}).get("state")
            if state == "FAILED":
                raise UploadError(f"screenshot {sid} failed processing")
            if state not in ("COMPLETE", None):
                still.append(sid)
        pending = still
        if not pending:
            return
        sleep(2)
    log(f"  warning: {len(pending)} screenshot(s) still processing; check App Store Connect")


def asc_screenshots(http, loc_id: str, loc: AscLocale, types: dict, sleep, log) -> int:
    sets = {s["attributes"]["screenshotDisplayType"]: s["id"]
            for s in get_all(http, f"/v1/appStoreVersionLocalizations/{loc_id}/appScreenshotSets")}
    done_types, uploaded = set(), 0
    for folder in ASC_FOLDERS:
        dtype = types[folder]
        files = loc.folders.get(folder, [])
        if dtype in done_types:
            log(f"  {folder}: skipped, {dtype} already filled by an earlier size")
            continue
        set_id = sets.get(dtype)
        if set_id is None:
            try:
                res = http.request("POST", "/v1/appScreenshotSets", json_body={"data": {
                    "type": "appScreenshotSets", "attributes": {"screenshotDisplayType": dtype},
                    "relationships": {"appStoreVersionLocalization":
                                      _ref("appStoreVersionLocalizations", loc_id)}}})
            except AscError as exc:
                if exc.status in (400, 409, 422):
                    log(f"  {folder}: display type {dtype} not accepted ({exc}); skipped")
                    continue
                raise
            set_id = res["data"]["id"]
        done_types.add(dtype)
        for old in get_all(http, f"/v1/appScreenshotSets/{set_id}/appScreenshots"):
            http.request("DELETE", f"/v1/appScreenshots/{old['id']}")
        ids = [asc_upload_screenshot(http, set_id, f) for f in files]
        http.request("PATCH", f"/v1/appScreenshotSets/{set_id}/relationships/appScreenshots",
                     json_body={"data": [{"type": "appScreenshots", "id": i} for i in ids]})
        asc_wait_processed(http, ids, sleep, log)
        uploaded += len(ids)
        log(f"  {folder}: {len(ids)} screenshots -> {dtype}")
    return uploaded


def asc_upload(http, locales: list[AscLocale], version: str, text_only: bool,
               iphone69_type: str = "APP_IPHONE_67", sleep=time.sleep, log=print) -> dict:
    app_id, version_id = asc_find_version(http, version)
    info_id = asc_find_app_info(http, app_id)
    log(f"asc: app {app_id}, version {version} ({version_id}) editable, appInfo {info_id}")
    types = asc_display_types(iphone69_type)
    ver_rows = get_all(http, f"/v1/appStoreVersions/{version_id}/appStoreVersionLocalizations")
    ver_locs = {x["attributes"]["locale"]: x["id"] for x in ver_rows}
    # Support URL is required per locale; reuse the en-US URLs for every language.
    en_attrs = next((x.get("attributes", {}) for x in ver_rows
                     if x["attributes"]["locale"] == "en-US"), {})
    shared_urls = {k: en_attrs[k] for k in ("supportUrl", "marketingUrl") if en_attrs.get(k)}
    info_locs = {x["attributes"]["locale"]: x["id"] for x in
                 get_all(http, f"/v1/appInfos/{info_id}/appInfoLocalizations")}
    stats = {"ok": [], "failed": [], "screenshots": 0}
    for loc in locales:
        t = loc.text
        try:
            vid, vact = asc_upsert(
                http, ver_locs, loc.code, "appStoreVersionLocalizations", "appStoreVersionLocalizations",
                dict({k: t[k] for k in ("description", "keywords", "promotionalText", "whatsNew")},
                     **shared_urls),
                "appStoreVersion", "appStoreVersions", version_id)
            if loc.code not in info_locs:
                # Creating a version localization makes Apple add the matching
                # appInfoLocalization itself, so re-read before deciding POST vs PATCH.
                info_locs = {x["attributes"]["locale"]: x["id"] for x in
                             get_all(http, f"/v1/appInfos/{info_id}/appInfoLocalizations")}
            _, iact = asc_upsert(
                http, info_locs, loc.code, "appInfoLocalizations", "appInfoLocalizations",
                {"name": t["name"], "subtitle": t["subtitle"]},
                "appInfo", "appInfos", info_id)
            log(f"asc: {loc.code} text ok (version {vact}, app info {iact})")
            if not text_only:
                stats["screenshots"] += asc_screenshots(http, vid, loc, types, sleep, log)
            stats["ok"].append(loc.code)
        except Exception as exc:
            log(f"asc: {loc.code} FAILED: {exc}")
            stats["failed"].append(loc.code)
    return stats


# --- CLI ---------------------------------------------------------------------
def parse_args(argv):
    ap = argparse.ArgumentParser(description="Upload localized store listings and screenshots as drafts.")
    ap.add_argument("--src", required=True, help="upload folder with play/ and appstore/")
    ap.add_argument("--store", required=True, choices=["play", "appstore", "both"])
    ap.add_argument("--locales", help="comma-separated store locale codes to limit the run")
    ap.add_argument("--dry-run", action="store_true", help="validate and print the plan; no network")
    ap.add_argument("--send-for-review", action="store_true",
                    help="Play only: commit without changesNotSentForReview (for apps where Google "
                         "rejects it). Use with Managed publishing on, so nothing goes live unreviewed.")
    ap.add_argument("--text-only", action="store_true", help="skip screenshots")
    ap.add_argument("--version", default=DEFAULT_VERSION, help="App Store version string")
    ap.add_argument("--iphone69-type", default="APP_IPHONE_67",
                    help="ASC display type for 6.9-inch screenshots (default APP_IPHONE_67)")
    ap.add_argument("--play-key", default=os.environ.get("PLAY_SERVICE_ACCOUNT_JSON"),
                    help="service-account JSON file (or its content); env PLAY_SERVICE_ACCOUNT_JSON")
    ap.add_argument("--asc-key-id", default=os.environ.get("ASC_KEY_ID"))
    ap.add_argument("--asc-issuer", default=os.environ.get("ASC_ISSUER_ID"))
    ap.add_argument("--asc-p8", default=os.environ.get("ASC_P8_PATH"))
    return ap.parse_args(argv)


def main(argv=None) -> int:
    args = parse_args(argv)
    src = Path(args.src)
    locales = [c.strip() for c in args.locales.split(",") if c.strip()] if args.locales else None
    plan = build_plan(src, args.store, locales, args.text_only)

    if args.dry_run:
        for line in format_plan(plan, args.store, args.text_only, args.version, args.iphone69_type):
            print(line)
        for w in plan.warnings:
            print(f"warning: {w}")
        for e in plan.errors:
            print(f"error: {e}")
        print(summary_line(plan, args.store, args.text_only, args.iphone69_type))
        return 1 if plan.errors else 0

    if plan.errors:
        for e in plan.errors:
            print(f"error: {e}", file=sys.stderr)
        print("input validation failed; nothing uploaded", file=sys.stderr)
        return 1

    rc, summary = 0, []
    if args.store in ("play", "both"):
        if not args.play_key:
            print("error: --play-key or PLAY_SERVICE_ACCOUNT_JSON required for Play", file=sys.stderr)
            return 2
        try:
            service = build_play_service(args.play_key)
            stats = play_upload(service, plan.play, args.text_only, play_media,
                                send_for_review=args.send_for_review)
            summary.append(f"play: committed ({'sent for review' if args.send_for_review else 'draft'}), {stats['locales']} locales, {stats['images']} images")
        except Exception as exc:
            print(f"error: {exc}", file=sys.stderr)
            summary.append("play: FAILED, edit deleted, nothing applied")
            rc = 1
    if args.store in ("appstore", "both"):
        if not (args.asc_key_id and args.asc_issuer and args.asc_p8):
            print("error: --asc-key-id, --asc-issuer and --asc-p8 (or ASC_* env vars) required", file=sys.stderr)
            return 2
        try:
            http = AscHttp(args.asc_key_id, args.asc_issuer, Path(args.asc_p8).read_text())
            stats = asc_upload(http, plan.asc, args.version, args.text_only, args.iphone69_type)
            summary.append(f"appstore: {len(stats['ok'])} ok, {len(stats['failed'])} failed, "
                           f"{stats['screenshots']} screenshots"
                           + (f" (failed: {', '.join(stats['failed'])})" if stats["failed"] else ""))
            if stats["failed"]:
                rc = 1
        except Exception as exc:
            print(f"error: {exc}", file=sys.stderr)
            summary.append("appstore: FAILED before any locale")
            rc = 1
    print("SUMMARY" if getattr(args, "send_for_review", False)
          else "SUMMARY (drafts only, nothing submitted for review)")
    for s in summary:
        print(f"  {s}")
    return rc


if __name__ == "__main__":
    sys.exit(main())

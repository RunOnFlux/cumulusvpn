"""Tests for upload_listings.py. Run with the venv python: python -m pytest store/tools -q"""
import hashlib
import json
import struct
import sys
import zlib
from pathlib import Path
from unittest.mock import MagicMock

import pytest

sys.path.insert(0, str(Path(__file__).parent))
import upload_listings as ul  # noqa: E402


# --- fake input folder ---------------------------------------------------------
def write_png(path: Path, w: int, h: int, color_type: int = 2, payload: bytes = b"x"):
    """Header-valid PNG with the claimed size; pixel data is not real (not needed)."""
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))
    ihdr = struct.pack(">IIBBBBB", w, h, 8, color_type, 0, 0, 0)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr)
                     + chunk(b"IDAT", zlib.compress(payload)) + chunk(b"IEND", b""))


PLAY_TEXT = {"title": "CumulusVPN", "shortDescription": "Short", "fullDescription": "Full text",
             "whatsNew": "SECRET-WHATS-NEW"}
ASC_TEXT = {"name": "CumulusVPN", "subtitle": "Sub", "promotionalText": "Promo", "keywords": "vpn,privacy",
            "description": "Desc", "whatsNew": "What is new"}
ASC_SIZES_USED = {"iphone-6.9": (1320, 2868), "iphone-6.7": (1290, 2796),
                  "iphone-6.5": (1242, 2688), "ipad-13": (2064, 2752)}


def make_src(root: Path, play=("de-DE", "ar"), asc=("de-DE", "ar-SA")) -> Path:
    for code in play:
        d = root / "play" / code
        d.mkdir(parents=True)
        (d / "text.json").write_text(json.dumps(dict(PLAY_TEXT, code=code)))
        for i, name in enumerate(["03-c.png", "01-a.png", "02-b.png"]):  # not created in order
            write_png(d / "phone" / name, 1080, 2160, payload=bytes([i]))
        for name in ["02-y.png", "01-x.png"]:
            write_png(d / "tablet" / name, 2560, 1600)
    for code in asc:
        d = root / "appstore" / code
        d.mkdir(parents=True)
        (d / "text.json").write_text(json.dumps(dict(ASC_TEXT, code=code)))
        for folder, (w, h) in ASC_SIZES_USED.items():
            for name in ["02-b.png", "01-a.png"]:
                write_png(d / folder / name, w, h, payload=name.encode())
    return root


@pytest.fixture
def src(tmp_path):
    return make_src(tmp_path / "upload")


# --- dry-run -------------------------------------------------------------------
def test_dry_run_ok_without_network_or_credentials(src, capsys, monkeypatch):
    import socket

    def no_net(*a, **k):
        raise AssertionError("network used during dry run")
    monkeypatch.setattr(socket.socket, "connect", no_net)
    for var in ("PLAY_SERVICE_ACCOUNT_JSON", "ASC_KEY_ID", "ASC_ISSUER_ID", "ASC_P8_PATH"):
        monkeypatch.delenv(var, raising=False)
    rc = ul.main(["--src", str(src), "--store", "both", "--dry-run"])
    out = capsys.readouterr().out
    assert rc == 0
    assert "DRY-RUN OK: play 2 locales, 6 phone + 4 tablet images; appstore 2 locales, 12 screenshot files" in out
    assert "iphone-6.7: 4 files, skipped" in out
    assert "whatsNew NOT sent" in out


def test_dry_run_locale_filter_and_unknown_locale(src, capsys):
    assert ul.main(["--src", str(src), "--store", "play", "--locales", "ar", "--dry-run"]) == 0
    assert "play 1 locales" in capsys.readouterr().out
    assert ul.main(["--src", str(src), "--store", "play", "--locales", "zz", "--dry-run"]) == 1
    assert "unknown locale" in capsys.readouterr().out


def test_dry_run_reports_bad_inputs(src, capsys):
    write_png(src / "play/ar/phone/01-a.png", 1080, 2160, color_type=6)  # RGBA
    write_png(src / "appstore/de-DE/ipad-13/01-a.png", 1000, 1000)  # wrong size
    (src / "play/de-DE/text.json").write_text(json.dumps(dict(PLAY_TEXT, code="de-DE", title="x" * 31)))
    (src / "appstore/ar-SA/ipad-13/02-b.png").unlink()
    (src / "appstore/ar-SA/ipad-13/01-a.png").unlink()
    rc = ul.main(["--src", str(src), "--store", "both", "--dry-run"])
    out = capsys.readouterr().out
    assert rc == 1
    assert "without alpha" in out
    assert "1000x1000" in out
    assert "title is 31 chars, limit 30" in out
    assert "0 images" in out
    assert "DRY-RUN FAILED" in out


def test_dry_run_text_only_ignores_images(src, capsys):
    import shutil
    shutil.rmtree(src / "play/ar/phone")
    assert ul.main(["--src", str(src), "--store", "play", "--dry-run"]) == 1
    capsys.readouterr()
    assert ul.main(["--src", str(src), "--store", "play", "--dry-run", "--text-only"]) == 0


# --- submission guard ------------------------------------------------------------
@pytest.mark.parametrize("path", ["/v1/reviewSubmissions", "/v1/appStoreVersionSubmissions",
                                  "https://api.appstoreconnect.apple.com/v1/ReviewSubmissionItems"])
def test_submission_guard_blocks_before_any_network(path):
    session = MagicMock()
    http = ul.AscHttp("KID", "ISS", "pem", session=session)
    with pytest.raises(ul.SubmissionGuardError):
        http.request("POST", path, json_body={})
    session.request.assert_not_called()


# --- JWT -------------------------------------------------------------------------
def test_jwt_claims_shape():
    import jwt
    from cryptography.hazmat.primitives import serialization
    from cryptography.hazmat.primitives.asymmetric import ec
    key = ec.generate_private_key(ec.SECP256R1())
    pem = key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8,
                            serialization.NoEncryption()).decode()
    pub = key.public_key().public_bytes(serialization.Encoding.PEM,
                                        serialization.PublicFormat.SubjectPublicKeyInfo)
    token = ul.make_jwt("KEY123", "issuer-uuid", pem, now=1_800_000_000)
    header = jwt.get_unverified_header(token)
    assert header == {"alg": "ES256", "kid": "KEY123", "typ": "JWT"}
    claims = jwt.decode(token, pub, algorithms=["ES256"], audience="appstoreconnect-v1",
                        options={"verify_exp": False, "verify_iat": False})
    assert claims == {"iss": "issuer-uuid", "iat": 1_800_000_000, "exp": 1_800_001_200,
                      "aud": "appstoreconnect-v1"}


# --- ASC HTTP retry ----------------------------------------------------------------
def test_asc_http_retries_429_and_5xx_then_succeeds(monkeypatch):
    monkeypatch.setattr(ul, "make_jwt", lambda *a, **k: "tok")
    responses = []
    for status in (429, 503, 200):
        r = MagicMock(status_code=status, content=b"{}", text="")
        r.headers = {}
        r.json.return_value = {"data": []}
        responses.append(r)
    session = MagicMock()
    session.request.side_effect = responses
    sleeps = []
    http = ul.AscHttp("K", "I", "pem", session=session, sleep=sleeps.append)
    assert http.request("GET", "/v1/apps") == {"data": []}
    assert session.request.call_count == 3
    assert sleeps == [1, 2]


def test_asc_http_upload_does_not_send_bearer(monkeypatch):
    monkeypatch.setattr(ul, "make_jwt", lambda *a, **k: "tok")
    r = MagicMock(status_code=200, content=b"", text="")
    session = MagicMock()
    session.request.return_value = r
    http = ul.AscHttp("K", "I", "pem", session=session)
    http.request("PUT", "https://uploads.example/blob", data=b"abc", headers={"X": "1"}, auth=False)
    assert "Authorization" not in session.request.call_args.kwargs["headers"]


# --- Play flow -----------------------------------------------------------------------
def play_locales(src):
    return ul.build_plan(src, "play", None, False).play


def fake_service():
    service = MagicMock()
    service.edits.return_value.insert.return_value.execute.return_value = {"id": "EDIT1"}
    return service


def test_play_flow_commit_flag_order_and_no_whats_new(src):
    service = fake_service()
    edits = service.edits.return_value
    ul.play_upload(service, play_locales(src), False, media_factory=lambda p: p, log=lambda *_: None)

    edits.commit.assert_called_once_with(packageName="com.cumulusvpn.app", editId="EDIT1",
                                         changesNotSentForReview=True)
    edits.delete.assert_not_called()

    for call in edits.listings.return_value.update.call_args_list:
        assert set(call.kwargs["body"]) == {"title", "shortDescription", "fullDescription"}
    assert "SECRET-WHATS-NEW" not in str(edits.mock_calls)
    assert "whatsNew" not in str(edits.mock_calls)

    # Per locale and image type: deleteall first, then uploads in filename order.
    images = edits.images.return_value
    seq = [(c[0], c[2]) for c in images.mock_calls if c[0] in ("deleteall", "upload")]
    de = [(n, kw) for n, kw in seq if kw["language"] == "de-DE"]
    expected = [("deleteall", "phoneScreenshots"),
                ("upload", "phoneScreenshots", "01-a.png"), ("upload", "phoneScreenshots", "02-b.png"),
                ("upload", "phoneScreenshots", "03-c.png"),
                ("deleteall", "sevenInchScreenshots"),
                ("upload", "sevenInchScreenshots", "01-x.png"), ("upload", "sevenInchScreenshots", "02-y.png"),
                ("deleteall", "tenInchScreenshots"),
                ("upload", "tenInchScreenshots", "01-x.png"), ("upload", "tenInchScreenshots", "02-y.png")]
    got = [(n, kw["imageType"]) + ((Path(kw["media_body"]).name,) if n == "upload" else ()) for n, kw in de]
    assert got == expected


def test_play_locale_failure_deletes_edit_and_never_commits(src):
    service = fake_service()
    edits = service.edits.return_value
    ok = MagicMock()

    def update(**kw):
        if kw["language"] == "de-DE":
            raise RuntimeError("boom")
        return ok
    edits.listings.return_value.update.side_effect = update
    locales = sorted(play_locales(src), key=lambda x: x.code)  # ar first, then de-DE
    with pytest.raises(ul.UploadError, match="de-DE"):
        ul.play_upload(service, locales, True, media_factory=lambda p: p, log=lambda *_: None)
    edits.commit.assert_not_called()
    edits.delete.assert_called_once_with(packageName="com.cumulusvpn.app", editId="EDIT1")


def test_play_commit_rejection_aborts_and_deletes_edit(src):
    service = fake_service()
    edits = service.edits.return_value
    edits.commit.return_value.execute.side_effect = RuntimeError("changesNotSentForReview not allowed")
    with pytest.raises(ul.UploadError, match="changesNotSentForReview"):
        ul.play_upload(service, play_locales(src), True, media_factory=lambda p: p, log=lambda *_: None)
    assert edits.commit.call_count == 1
    assert edits.commit.call_args.kwargs["changesNotSentForReview"] is True
    edits.delete.assert_called_once()


def test_play_text_only_skips_images(src):
    service = fake_service()
    ul.play_upload(service, play_locales(src), True, media_factory=lambda p: p, log=lambda *_: None)
    service.edits.return_value.images.assert_not_called()


# --- ASC flow ---------------------------------------------------------------------------
class FakeAsc:
    """In-memory stand-in for AscHttp.request."""

    def __init__(self, version_state="PREPARE_FOR_SUBMISSION", existing_ver=("de-DE",),
                 existing_info=("de-DE",), existing_sets=None, reject_types=()):
        self.calls = []
        self.n = 0
        self.version_state = version_state
        self.ver_locs = {c: f"vl-{c}" for c in existing_ver}
        self.info_locs = {c: f"il-{c}" for c in existing_info}
        self.sets = existing_sets or {}  # (loc_id, displayType) -> set id
        self.shots = {}  # set id -> [ids]
        self.reject_types = reject_types
        self.uploaded = {}  # shot id -> bytes

    def nid(self, p):
        self.n += 1
        return f"{p}{self.n}"

    def request(self, method, url, params=None, json_body=None, data=None, headers=None, auth=True):
        ul.guard_url(url)
        self.calls.append((method, url, json_body))
        d = (json_body or {}).get("data")
        if method == "GET" and url == "/v1/apps":
            return {"data": [{"id": "APP"}]}
        if method == "GET" and url == "/v1/apps/APP/appStoreVersions":
            return {"data": [{"id": "VER", "attributes": {"versionString": "1.4.0",
                                                          "appStoreState": self.version_state}}]}
        if method == "GET" and url == "/v1/apps/APP/appInfos":
            return {"data": [{"id": "INFO-OLD", "attributes": {"state": "READY_FOR_DISTRIBUTION"}},
                             {"id": "INFO", "attributes": {"state": "PREPARE_FOR_SUBMISSION"}}]}
        if method == "GET" and url == "/v1/appStoreVersions/VER/appStoreVersionLocalizations":
            return {"data": [{"id": i, "attributes": {"locale": c}} for c, i in self.ver_locs.items()]}
        if method == "GET" and url == "/v1/appInfos/INFO/appInfoLocalizations":
            return {"data": [{"id": i, "attributes": {"locale": c}} for c, i in self.info_locs.items()]}
        if method == "POST" and url == "/v1/appStoreVersionLocalizations":
            return {"data": {"id": f"vl-{d['attributes']['locale']}"}}
        if method == "POST" and url == "/v1/appInfoLocalizations":
            return {"data": {"id": f"il-{d['attributes']['locale']}"}}
        if method == "PATCH" and url.startswith(("/v1/appStoreVersionLocalizations/", "/v1/appInfoLocalizations/")):
            return {"data": d}
        if method == "GET" and url.endswith("/appScreenshotSets"):
            loc = url.split("/")[3]
            return {"data": [{"id": sid, "attributes": {"screenshotDisplayType": t}}
                             for (l, t), sid in self.sets.items() if l == loc]}
        if method == "POST" and url == "/v1/appScreenshotSets":
            t = d["attributes"]["screenshotDisplayType"]
            if t in self.reject_types:
                raise ul.AscError(409, "display type not accepted")
            loc = d["relationships"]["appStoreVersionLocalization"]["data"]["id"]
            self.sets[(loc, t)] = self.nid("set")
            self.shots[self.sets[(loc, t)]] = []
            return {"data": {"id": self.sets[(loc, t)]}}
        if method == "GET" and url.endswith("/appScreenshots") and url.startswith("/v1/appScreenshotSets/"):
            sid = url.split("/")[3]
            return {"data": [{"id": i} for i in self.shots.get(sid, [])]}
        if method == "DELETE":
            for lst in self.shots.values():
                if url.split("/")[3] in lst:
                    lst.remove(url.split("/")[3])
            return {}
        if method == "POST" and url == "/v1/appScreenshots":
            a = d["attributes"]
            sid = self.nid("shot")
            set_id = d["relationships"]["appScreenshotSet"]["data"]["id"]
            self.shots.setdefault(set_id, []).append(sid)
            half = a["fileSize"] // 2
            ops = [{"method": "PUT", "url": f"https://up.example/{sid}/1", "offset": 0, "length": half,
                    "requestHeaders": [{"name": "Content-Type", "value": "image/png"}]},
                   {"method": "PUT", "url": f"https://up.example/{sid}/2", "offset": half,
                    "length": a["fileSize"] - half, "requestHeaders": []}]
            return {"data": {"id": sid, "attributes": {"uploadOperations": ops}}}
        if method == "PUT":
            assert auth is False
            self.uploaded.setdefault(url.split("/")[3], b"")
            self.uploaded[url.split("/")[3]] += data
            return {}
        if method == "PATCH" and url.startswith("/v1/appScreenshots/"):
            return {"data": d}
        if method == "GET" and url.startswith("/v1/appScreenshots/"):
            return {"data": {"attributes": {"assetDeliveryState": {"state": "COMPLETE"}}}}
        if method == "PATCH" and url.endswith("/relationships/appScreenshots"):
            return {}
        raise AssertionError(f"unexpected call {method} {url}")


def asc_locales(src):
    return ul.build_plan(src, "appstore", None, False).asc


def run_asc(fake, src, **kw):
    return ul.asc_upload(fake, asc_locales(src), "1.4.0", False, sleep=lambda s: None,
                         log=lambda *_: None, **kw)


def test_asc_patch_for_existing_post_for_new(src):
    fake = FakeAsc(existing_ver=("de-DE",), existing_info=("de-DE", "ar-SA"))
    stats = run_asc(fake, src)
    assert stats["failed"] == [] and sorted(stats["ok"]) == ["ar-SA", "de-DE"]
    methods = {(m, u) for m, u, _ in fake.calls}
    assert ("PATCH", "/v1/appStoreVersionLocalizations/vl-de-DE") in methods
    assert ("POST", "/v1/appStoreVersionLocalizations") in methods  # ar-SA is new
    assert ("PATCH", "/v1/appStoreVersionLocalizations/vl-ar-SA") not in methods
    assert ("PATCH", "/v1/appInfoLocalizations/il-de-DE") in methods
    assert ("PATCH", "/v1/appInfoLocalizations/il-ar-SA") in methods
    assert ("POST", "/v1/appInfoLocalizations") not in methods
    post = next(b for m, u, b in fake.calls if (m, u) == ("POST", "/v1/appStoreVersionLocalizations"))
    assert post["data"]["attributes"]["locale"] == "ar-SA"
    assert set(post["data"]["attributes"]) == {"locale", "description", "keywords", "promotionalText", "whatsNew"}
    info = next(b for m, u, b in fake.calls if u == "/v1/appInfoLocalizations/il-de-DE")
    assert info["data"]["attributes"] == {"name": "CumulusVPN", "subtitle": "Sub"}
    assert not any("submission" in u.lower() for _, u, _ in fake.calls)


def test_asc_screenshots_reorder_checksum_and_display_types(src):
    fake = FakeAsc()
    run_asc(fake, src)
    created = [(u, b) for m, u, b in fake.calls if m == "POST" and u == "/v1/appScreenshots"]
    # 2 locales x 3 active display types x 2 files; 6.7 folder is skipped (same type as 6.9)
    assert len(created) == 12
    types = {b["data"]["attributes"]["screenshotDisplayType"] for m, u, b in fake.calls if u == "/v1/appScreenshotSets"
             and m == "POST"}
    assert types == {"APP_IPHONE_67", "APP_IPHONE_65", "APP_IPAD_PRO_3GEN_129"}
    # reorder call carries ids in filename order (01-a created before 02-b)
    for m, u, b in fake.calls:
        if m == "PATCH" and u.endswith("/relationships/appScreenshots"):
            set_id = u.split("/")[3]
            assert [x["id"] for x in b["data"]] == fake.shots[set_id]
    names = [b["data"]["attributes"]["fileName"] for _, b in created]
    assert names == ["01-a.png", "02-b.png"] * 6
    # the uploaded bytes were reassembled and the md5 matches
    done = {b["data"]["id"]: b["data"]["attributes"] for m, u, b in fake.calls
            if m == "PATCH" and u.startswith("/v1/appScreenshots/")}
    for sid, attrs in done.items():
        assert attrs["uploaded"] is True
        assert attrs["sourceFileChecksum"] == hashlib.md5(fake.uploaded[sid]).hexdigest()


def test_asc_reuploads_idempotently_by_deleting_existing_shots(src):
    fake = FakeAsc(existing_sets={("vl-de-DE", "APP_IPHONE_67"): "setX"})
    fake.shots["setX"] = ["old1", "old2"]
    run_asc(fake, src)
    deletes = [u for m, u, _ in fake.calls if m == "DELETE"]
    assert deletes == ["/v1/appScreenshots/old1", "/v1/appScreenshots/old2"]
    assert "old1" not in fake.shots["setX"]
    assert len(fake.shots["setX"]) == 2
    # existing set reused, not recreated
    assert not any(m == "POST" and u == "/v1/appScreenshotSets" and
                   b["data"]["relationships"]["appStoreVersionLocalization"]["data"]["id"] == "vl-de-DE" and
                   b["data"]["attributes"]["screenshotDisplayType"] == "APP_IPHONE_67" for m, u, b in fake.calls)


def test_asc_rejected_display_type_is_skipped_not_fatal(src):
    fake = FakeAsc(reject_types=("APP_IPAD_PRO_3GEN_129",))
    stats = run_asc(fake, src)
    assert stats["failed"] == []
    assert stats["screenshots"] == 2 * 2 * 2  # two locales, 6.9 + 6.5, two files each


def test_asc_text_only_makes_no_screenshot_calls(src):
    fake = FakeAsc()
    ul.asc_upload(fake, asc_locales(src), "1.4.0", True, sleep=lambda s: None, log=lambda *_: None)
    assert not any("Screenshot" in u for _, u, _ in fake.calls)


@pytest.mark.parametrize("state", ["READY_FOR_SALE", "WAITING_FOR_REVIEW", "IN_REVIEW"])
def test_asc_refuses_non_editable_version(src, state):
    fake = FakeAsc(version_state=state)
    with pytest.raises(ul.UploadError, match="not editable"):
        run_asc(fake, src)
    assert all(m == "GET" for m, _, _ in fake.calls)


def test_asc_one_locale_failure_does_not_stop_others(src):
    fake = FakeAsc()
    orig = fake.request

    def flaky(method, url, **kw):
        if method == "PATCH" and url == "/v1/appStoreVersionLocalizations/vl-de-DE":
            raise ul.AscError(500, "boom")
        return orig(method, url, **kw)
    fake.request = flaky
    stats = run_asc(fake, src)
    assert stats["failed"] == ["de-DE"]
    assert stats["ok"] == ["ar-SA"]


def test_play_send_for_review_commits_without_draft_flag():
    from unittest import mock
    import upload_listings as ul
    svc = mock.MagicMock()
    svc.edits.return_value.insert.return_value.execute.return_value = {"id": "E1"}
    ul.play_upload(svc, [], True, lambda p: p, log=lambda *_: None, send_for_review=True)
    kwargs = svc.edits.return_value.commit.call_args.kwargs
    assert "changesNotSentForReview" not in kwargs
    ul.play_upload(svc, [], True, lambda p: p, log=lambda *_: None)
    assert svc.edits.return_value.commit.call_args.kwargs["changesNotSentForReview"] is True


def test_asc_copies_en_us_urls_to_new_locales():
    import upload_listings as ul
    calls = []
    class H:
        def request(self, m, url, params=None, json_body=None):
            calls.append((m, url, json_body))
            if url.startswith("/v1/apps") and m == "GET" and "appStoreVersions" not in url and "appInfos" not in url:
                return {"data": [{"id": "A"}]}
            if url == "/v1/apps/A/appStoreVersions":
                return {"data": [{"id": "V", "attributes": {"versionString": "1.4.0", "appStoreState": "PREPARE_FOR_SUBMISSION"}}]}
            if url == "/v1/apps/A/appInfos":
                return {"data": [{"id": "I", "attributes": {"appStoreState": "PREPARE_FOR_SUBMISSION", "state": "PREPARE_FOR_SUBMISSION"}}]}
            if url.endswith("appStoreVersionLocalizations") and m == "GET":
                return {"data": [{"id": "E", "attributes": {"locale": "en-US", "supportUrl": "https://x/s", "marketingUrl": None}}]}
            if url.endswith("appInfoLocalizations") and m == "GET":
                return {"data": [{"id": "IE", "attributes": {"locale": "de-DE"}}]}
            return {"data": {"id": "N"}}
    loc = ul.AscLocale(code="de-DE", text={"description": "d", "keywords": "k", "promotionalText": "p",
                                           "whatsNew": "w", "name": "n", "subtitle": "s"}, folders={})
    ul.asc_upload(H(), [loc], "1.4.0", True, log=lambda *_: None)
    post = [b for m, u, b in calls if m == "POST" and u == "/v1/appStoreVersionLocalizations"][0]
    assert post["data"]["attributes"]["supportUrl"] == "https://x/s"
    assert "marketingUrl" not in post["data"]["attributes"]

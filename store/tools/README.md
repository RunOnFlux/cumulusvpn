# Store tools

## upload_listings.py

Uploads localized store listings and screenshots to Google Play and App Store
Connect through their official APIs. It saves **drafts only** and never submits
anything for review:

- Play: the edit is committed with `changesNotSentForReview=True`. If the API
  rejects that flag the script deletes the edit and exits non-zero. It commits
  without it only when `--send-for-review` is passed. CumulusVPN needs that flag,
  because Google sends its listing changes for review automatically. Turn on
  Managed publishing first, so approved changes wait for a manual Publish. Any locale failing before the commit also deletes the edit,
  so nothing is half-applied. `whatsNew` is never sent to Play.
- App Store Connect: the HTTP helper raises on any URL containing `submission`;
  no review or submit endpoint is used. The target version must be editable
  (`PREPARE_FOR_SUBMISSION` and similar) or the script refuses to run.

Runs are idempotent: Play images are deleted and re-uploaded per locale, ASC
localizations are patched when they exist and created when they do not, and ASC
screenshot sets are cleared before upload.

### Setup (virtualenv, never the global Python)

```sh
python3 -m venv <venv dir>            # for example on the external disk
<venv dir>/bin/pip install google-api-python-client google-auth PyJWT cryptography requests pytest
```

### Input folder (`--src`)

```
play/<code>/text.json            title, shortDescription, fullDescription, whatsNew, code
play/<code>/phone/*.png          2-8 files, uploaded in filename order
play/<code>/tablet/*.png         1-8 files, used for both 7-inch and 10-inch slots
appstore/<code>/text.json        name, subtitle, promotionalText, keywords, description, whatsNew, code
appstore/<code>/{iphone-6.9,iphone-6.7,iphone-6.5}/*.png, ipad-13/*.png
```

PNGs must be 8-bit RGB without alpha. Keep the folder outside the repo.

### Run

```sh
# validate only: no network, no credentials
<venv dir>/bin/python store/tools/upload_listings.py --src <upload dir> --store both --dry-run

# real run
<venv dir>/bin/python store/tools/upload_listings.py --src <upload dir> --store play|appstore|both \
    [--locales de-DE,ar] [--text-only] [--version 1.4.0]
```

Credentials come from flags or env vars and must stay outside the repo:

| Flag | Env var | Meaning |
| --- | --- | --- |
| `--play-key` | `PLAY_SERVICE_ACCOUNT_JSON` | service-account JSON (file path or content) |
| `--asc-key-id` | `ASC_KEY_ID` | App Store Connect API key id |
| `--asc-issuer` | `ASC_ISSUER_ID` | issuer id |
| `--asc-p8` | `ASC_P8_PATH` | path to the `.p8` private key |

### App Store display types

6.9-inch screenshots (1320x2868) go to `APP_IPHONE_67`: the API has no separate
6.9-inch type, and that set accepts both 6.9 and 6.7-inch sizes. The `iphone-6.7`
folder therefore maps to the same set and is skipped (logged). If Apple adds
`APP_IPHONE_69`, pass `--iphone69-type APP_IPHONE_69`. The 6.5-inch folder goes
to `APP_IPHONE_65` and `ipad-13` to `APP_IPAD_PRO_3GEN_129`. If ASC rejects a
display type when creating its set, that size is skipped and logged.

### Tests

```sh
<venv dir>/bin/python -m pytest store/tools -q
```

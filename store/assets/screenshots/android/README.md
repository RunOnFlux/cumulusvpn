# Android store screenshots

Composed by `.claude/skills/playstore-screenshots` from real device captures (Pixel 6 Pro,
release build). Raws live in `../raw/android/<locale>/`. Output is 1080x2160 RGB (Play-compliant,
no alpha).

## Frames (8)

| File | Screen |
|------|--------|
| `01-connect.png`    | Connect: tap-to-connect hero |
| `02-privacy.png`    | Privacy disclosure |
| `03-countries.png`  | Choose location: country list |
| `04-tier.png`       | Settings: plan status |
| `05-killswitch.png` | Kill switch |
| `06-multihop.png`   | Multi-hop routing |
| `07-dns.png`        | Private DNS (Play only) |
| `08-brand.png`      | Brand frame |

The kicker and headline on each frame come from the `screenshots` block of
`store/listings/en.json`. This folder is not the source for the text.

## Localized sets

The files here are the English set only. Localized sets are generated per locale by
`.claude/skills/playstore-screenshots` and are not committed:

```
cd .claude/skills/playstore-screenshots && python3 compositor.py --locale all
```

Output goes to `.claude/skills/playstore-screenshots/output/google/<locale>/phone/`. After
changing English captions or raws, regenerate and copy the `en` output over these files.

Tablet shots are in `tablet/` (unframed, see its README).

Known blemish: a few status-bar notification icons remained visible despite demo mode (clock
9:41 / wifi / battery were overridden). Re-capture on a cleaner profile if pixel-perfect status
bars are wanted.

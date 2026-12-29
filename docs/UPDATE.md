# Update process (and how to roll back)

The station's CSS/JS live in the AzuraCast database (per-station *branding*), not in files.
This repo holds the source of truth: `css/main.css` + `js/main.js`.
Every change follows the same loop: **backup -> edit -> push -> verify -> (rollback if needed)**.

---

## 0. Prerequisites

- AzuraCast URL and a **super-admin API key** in the environment:

```bash
export AZURACAST_URL=https://dublincalling.duckdns.org
export AZURACAST_API_KEY=<key from your password manager>
```

- The station shortcode (`dublincalling`). The numeric id is resolved at runtime via
  `GET /api/admin/stations` (never hardcode it).
- Python 3 (stdlib only, no dependencies).

Sanity check:

```bash
python3 scripts/radio_branding.py diff dublincalling
```

Expected: `css equal: True js equal: True ...` (or `False` if the remote differs from the
repo — that means someone edited it in the UI).

---

## 1. Backup (always, before any edit)

```bash
python3 scripts/radio_branding.py backup dublincalling
```

Writes `backups/<date>-station-dublincalling.{json,css,js}`:
- `.json` = the exact `branding_config` object the UI saves (deepest restore point),
- `.css` / `.js` = extracted text for easy diffing.

`push` also creates a backup automatically **before** applying, so even a forgotten
manual backup leaves a restore point.

Optional second belt (revert the whole station row + settings if the DB is at fault):

```bash
ssh <user>@<host> 'docker exec azuracast sh -c "mariadb-dump \
  -h\"\$MYSQL_HOST\" -u\"\$MYSQL_USER\" -p\"\$MYSQL_PASSWORD\" --single-transaction \
  --no-tablespaces azuracast station settings"' > backups/$(date +%F)-station-settings.sql
```

And the platform-level safety net: a daily VM backup (e.g. Proxmox `vzdump`/`daily-vms`)
covers the whole VM including the database and uploads.

---

## 2. Edit

Work on the tracked files:

- `css/main.css` — all styling (design tokens, backdrop, hero player, sidebar, PIX card,
  ticker, mobile).
- `js/main.js` — all behaviour (`CONFIG`, backdrop, donation card, news ticker,
  now-playing listener, weather, FAB).

Rules that are easy to break:

| Rule | Why |
|------|-----|
| Never put the literal `</script` in the JS | It is injected inside an inline `<script>` and would break the page. `push` refuses it. |
| Keep the CSS selectors scoped (`.public-page`, `.now-playing-*`, `body.page-minimal`) | AzuraCast's theme shares class names like `.card` / `.progress`. |
| Don't rely on `background` on `body` | The server appends its own background rule after the custom CSS (v5 neutralises it with `background-image: none !important`). |
| Keep the QR data URIs valid | `CONFIG.qr_pix` / `CONFIG.qr_rev` are the base64 PNGs stored in `assets/qr_*.png`. Regenerate both together. |
| No `alert()` / no polling loops | Toast + the player's `now-playing` event are used instead. |

Syntax check before pushing (no build step needed):

```bash
node --check js/main.js
python3 -c "s=open('css/main.css').read(); assert s.count('{')==s.count('}')"
```

---

## 3. Push

```bash
python3 scripts/radio_branding.py push dublincalling
```

What it does: backs up the current remote config -> `PUT /api/station/{id}/profile/edit`
with `{branding_config: {...}}` -> re-reads the station and asserts the new CSS/JS are what
was sent (`pushed+verified`).

UI equivalent: `/station/<id>/branding` -> paste both files -> **Save Changes**.

Keep a copy of `css/main.css` and `js/main.js` as `css/vN.css` / `js/vN.js` when cutting a
release, bump `versions.md` and the version note in `README.md`.

---

## 4. Verify

The page renders the branding **inline** (no cache), so a hard reload is enough:

```bash
curl -s "$AZURACAST_URL/public/dublincalling" | grep -c 'data-tod\|pix-qr-wrap\|dc-topbar'
```

In the browser (desktop + 390px mobile):

1. Player loads, plays, title/artist/progress update, cover art is big.
2. Backdrop shows the blurred cover (devtools: `#bg-a`/`#bg-b` has `background-image`);
   force a time-of-day phase with `document.body.dataset.tod = 'dusk'`.
3. PIX card: QR visible, PIX badge centred, tabs switch QR + badge + button, copy works
   (mobile: FAB -> PIX opens the sheet).
4. Console has no errors; no horizontal scroll at 390px.
5. Sidebar/hero/topbar/ticker don't overlap at 1280px and 1440px.

---

## 5. Rollback

Any of these, fastest first:

```bash
# current state -> previous snapshot from backups/
python3 scripts/radio_branding.py restore backups/2026-12-29-station-dublincalling.json

# or by name (picks the newest file for that station)
python3 scripts/radio_branding.py restore dublincalling
```

`restore` snapshots the current remote state before PUTting the file back, so a rollback is
itself reversible. To roll back to a previous *version of the code*, replace `css/main.css`
/ `js/main.js` with `css/v3.css` / `js/v3.js` and `push`.

SQL-level rollback (only if `settings` also changed):

```bash
ssh <user>@<host> 'docker exec -i azuracast sh -c "mariadb -h\"\$MYSQL_HOST\" -u\"\$MYSQL_USER\" -p\"\$MYSQL_PASSWORD\" azuracast"' \
  < backups/2026-12-29-station-settings.sql
```

Last resort: restore the VM from the daily VM backup.

---

## 6. Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| `405 Method Not Allowed` on `/api/station` | GET collection doesn't exist in this version | script uses `/api/admin/stations` |
| `PUT did not confirm public_custom_css` | trailing newline mismatch | already normalised in the script |
| Page blank / player gone | `</script` inside the JS, or a `}` missing in CSS | `node --check`, rollback |
| Custom CSS ignored | specificity: theme rules win | add `!important` or a more specific selector; `#page-wrapper`/`#main` need `!important` |
| Album art tiny (40px) | inline scoped CSS var on `.album-art` | size `.album-art` + `.album_art` with `!important` |
| Accent color never changes | cover URL cross-origin or grey cover | script rewrites `/api/...` to `location.origin`; grey buckets are skipped |
| Album art can't be read (canvas CORS) | absolute URL on another host | rewritten to same origin by `sameOrigin()` |
| PIX QR wrong | `CONFIG.qr_pix` edited by hand | regenerate from `assets/qr_pix.png` (qrcode + PIL) |
| Tick shows nothing | `api.rss2json.com` down/rate-limited | cached 10 min; fallback text renders |
| Hours/weather wrong | geolocation denied | falls back to Dublin (53.3498, -6.2603) |

---

## 7. What never to do

- Do not edit `/var/azuracast/www/**` inside the container (image `:latest`, updater replaces it).
- Do not `UPDATE station SET branding_config = ...` by hand — the admin endpoint validates
  the 4 allowed fields (`public_custom_css`, `public_custom_js`, `default_album_art_url`,
  `offline_text`).
- Do not commit API keys or credentials. (PIX key / Revolut handle are public by design —
  they appear on the public page.)

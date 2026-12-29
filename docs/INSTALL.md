# Install on a station

Per-station customization uses two fields of `station.branding_config` (validated by
AzuraCast, stored in MariaDB, injected inline on the public page):

- `public_custom_css`  <- `css/main.css`
- `public_custom_js`   <- `js/main.js`

Tested on AzuraCast `latest` (PHP 8.5, Vue `PublicFullPlayer` public page).

---

## Option A — UI (quickest)

1. Log in as station admin (or super admin).
2. Open **Station -> Branding** (`/station/<id>/branding`).
3. Paste `css/main.css` into *Custom CSS for Public Pages* and `js/main.js` into
   *Custom JS for Public Pages*.
4. **Save Changes** and open `/public/<shortcode>` (hard reload).

## Option B — API script (repeatable)

```bash
export AZURACAST_URL=https://your-station.example
export AZURACAST_API_KEY=<super-admin API key>

# align the repo with what the station currently serves (first time only, optional)
python3 scripts/radio_branding.py pull <shortcode>

# back up the remote state, then push css/main.css + js/main.js
python3 scripts/radio_branding.py backup <shortcode>
python3 scripts/radio_branding.py push <shortcode>
python3 scripts/radio_branding.py diff <shortcode>
```

`push` prints `pushed+verified <id> <css bytes> <js bytes>` on success.

---

## After install — checklist

- [ ] Public page shows the new layout (topbar, big hero, PIX card in sidebar).
- [ ] Cover art changes the blurred backdrop when the song changes.
- [ ] Time-of-day phase set on `<body>` (`data-tod` = dawn/day/dusk/night).
- [ ] PIX tab shows the QR with the PIX badge; Revolut tab swaps QR + badge + button.
- [ ] Mobile (390px): sidebar hidden, FAB visible, FAB -> PIX opens the sheet.
- [ ] DevTools console clean.
- [ ] `footer#footer` (AzuraCast product footer) hidden.

---

## Station settings this layout expects

| Setting | Expected value | Why |
|---------|----------------|-----|
| `settings.public_theme` | `dark` | Avoids "prefer system default"; the palette is tuned for the dark theme |
| Station `enable_public_page` | enabled | The custom page is the public page |
| Background asset | not needed | v5 uses the cover art as backdrop and neutralises the asset rule |

---

## Keeping the repo and the station in sync

- Source of truth for edits: `css/main.css` + `js/main.js` ([dir](UPDATE.md)).
- Every push stores a snapshot of what was live before in `backups/` (gitignored).
- Cut a release by copying to `css/vN.css` / `js/vN.js`, updating `versions.md` and the
  version block in `README.md`.

---

## Updating

See [UPDATE.md](UPDATE.md) — backup, edit, push, verify, rollback.

# AzuraCast Customizations

Public-page customization for an **AzuraCast** station — built for **Dublin Calling**
(VM400, Proxmox / Docker, AzuraCast `latest`).

> Live: https://dublincalling.duckdns.org/public/dublincalling
> Public repo: https://github.com/robcarv/azura-cast-customizations

Everything here is **per-station branding**: two text fields stored in
`station.branding_config` (`public_custom_css` + `public_custom_js`) and rendered inline on
the public player page. No file inside the container is touched, so image upgrades keep the
customization.

---

## Current version — v5.2 (Dec 2026)

### Layout
- Fixed **topbar**: station mark + ON AIR dot, listener count, weather, Dublin clock.
- **Hero player**: big blurred-glass card, 264px cover art, large title/artist, thin
  gradient progress bar, circular gradient play button, ghost pill links (Song History,
  Request). Built by restyling the Vue `PublicFullPlayer` DOM — the player keeps working.
- **Right sidebar** (desktop >=1180px): weather (wind/humidity), Playing Next, Request via
  Telegram, social actions, redesigned **PIX/Revolut card**, Recently Played.
- **Bottom ticker**: music news (Pitchfork / Billboard / NME) in a pill bar with an
  animated equalizer.
- **Mobile**: sidebar becomes a FAB with a PIX/Revolut bottom sheet (QR + copy button).

### Artist card (left side)
- Floating panel on the left (desktop >=1280px) with the artist now playing: photo, one-line
  description, bio (up to 10 lines), fact chips (type, since, country, genres, record label,
  members) and a 24h radio play count from the portfolio `radio_artists.json`; thin links row
  to **Last.fm ↗** and **Wikipedia ↗**. Data comes from **Wikipedia** + **Wikidata** (CORS, no
  key), cached 24h per artist; non-music pages are rejected (title must match the artist and
  the description/extract must mention music). The Last.fm API itself returns 403 without a
  Pro subscription, so it is used as an outbound link only.

### Dynamic background
- The current song's cover art is used as a blurred wallpaper (`#bg-a` / `#bg-b`,
  `filter: blur(58px)`, crossfade when the track changes).
- A color layer follows the **time of day** (`dawn` / `day` / `dusk` / `night`), computed
  from real sunrise/sunset (Open-Meteo) with a fixed-hours fallback.
- A scrim keeps text contrast; `prefers-reduced-motion` disables the animations.
- UI accent color is sampled from the cover art (24x24 canvas; grey/white covers are
  ignored) and falls back to the time-of-day accent.

### PIX & Revolut
- White card with segmented tabs, 188px QR box and a round **PIX badge** in the centre.
- QRs are **base64 PNGs embedded in the JS** (`CONFIG.qr_pix` / `CONFIG.qr_rev`) — no
  third-party QR service. The same images live in `assets/qr_pix.png` and
  `assets/qr_revolut.png`.
- "Copy PIX key" / "Copy Revolut link" button + toast feedback.

### Under the hood
- `now-playing` data comes from the player's own `CustomEvent("now-playing")` (no polling);
  a 60s watchdog only fetches `/api/nowplaying/<shortcode>` if no event arrives in 45s.
- News ticker with 10 min `sessionStorage` cache, 6s timeout and fallback text.
- Weather from Open-Meteo (geolocation with Dublin fallback), refreshed every 5 min.

---

## Repository layout

```
css/main.css           current CSS (same as css/v5.css)
css/v5.css             v5 redesign (active)
css/v3.css, css/v2.css previous versions (kept as history)
js/main.js             current JS (same as js/v5.js)
js/v5.js               v5 redesign (active)
js/v3.js, js/v2.js     previous versions
assets/                qr_pix.png, qr_revolut.png, onair_fallback.png
scripts/radio_branding.py   pull / push / diff / backup / restore via AzuraCast API
docs/UPDATE.md         the update + backup/restore process (read this before editing)
docs/INSTALL.md        first-time install on a station
docs/MODULES.md        JS module map of js/main.js
docs/telegram-v2.md    companion Telegram bot (separate feature, legacy docs)
versions.md            version history
index.html             static preview harness (not used in production)
```

---

## Quick start

1. Get an AzuraCast **API key** (Profile -> API Keys, super admin).
2. Read [docs/UPDATE.md](docs/UPDATE.md) — it is the step-by-step process:
   backup -> edit `css/main.css` / `js/main.js` -> `push` -> verify -> rollback if needed.

```bash
export AZURACAST_URL=https://dublincalling.duckdns.org
export AZURACAST_API_KEY=<your key>
python3 scripts/radio_branding.py backup dublincalling   # snapshot before anything
python3 scripts/radio_branding.py pull   dublincalling   # remote -> css/main.css + js/main.js
python3 scripts/radio_branding.py push   dublincalling   # local -> remote (backs up first)
python3 scripts/radio_branding.py diff   dublincalling   # compare local vs remote
python3 scripts/radio_branding.py restore 2026-12-29-station-dublincalling.json
```

Prefer the UI? `/station/<id>/branding` -> paste `css/main.css` and `js/main.js` -> Save.

---

## Notes

- Never edit files inside the container (`/var/azuracast/www`): the image is `:latest` and
  gets replaced by the updater.
- The public PIX key / Revolut handle are public by nature (they are printed on the radio
  page). No API keys or credentials live in this repo.
- Works against AzuraCast `latest` (PHP 8.5, Vue `PublicFullPlayer`). Selectors were
  measured on the rendered DOM — if an upgrade renames classes, only CSS selectors need
  updating.

## Related Projects

- [dashy-homelab](https://github.com/robcarv/dashy-homelab) - Dashboard with all homelab services

## License

MIT

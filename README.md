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

## Current version — v5.4 (Dec 2026)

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

### Artist banner (above the player)
- "Now playing" banner with the same width as the player card: photo, one-line description,
  3-line bio, fact chips (type, since, country, genres, record label, members from Wikidata),
  links (Last.fm, Wikipedia, official website) and a stats column: plays in the last 24h on
  the station (portfolio `radio_artists.json`) and Wikipedia pageviews in the last 30 days
  (Wikimedia metrics API). Data: Wikipedia + Wikidata (CORS, no key), 24h cached per artist;
  non-music pages are rejected. Last.fm API returns 403 without Pro, so it is a link only.

### Dynamic background
- The current song's cover art is used as a blurred wallpaper (`#bg-a` / `#bg-b`,
  `filter: blur(58px)`, crossfade when the track changes).
- A color layer follows the **time of day** (`dawn` / `day` / `dusk` / `night`), computed
  from real sunrise/sunset (Open-Meteo) with a fixed-hours fallback.
- A scrim keeps text contrast; `prefers-reduced-motion` disables the animations.
- UI accent color is sampled from the cover art (24x24 canvas; grey/white covers are
  ignored) and falls back to the time-of-day accent.

### PIX & Revolut
- White card with segmented tabs (official Pix / Revolut icons), 188px QR box and a round
  PIX badge in the centre.
- QRs are **base64 PNGs embedded in the JS** (`CONFIG.qr_pix` / `CONFIG.qr_rev`) — no
  third-party QR service. The same images live in `assets/qr_pix.png` and
  `assets/qr_revolut.png`.
- "Copy PIX key" / "Copy Revolut link" button + toast feedback.
- "How to pay? See the 3 steps" opens a modal with PIX/Revolut tabs, numbered steps and a
  direct action (copy key or open Revolut).
- Idle nudge: when the player is not playing and there is no interaction for 30s, the card
  gently pulses and shows "Support us · PIX or Revolut" (the FAB pulses on mobile); it
  clears on any interaction or play.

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

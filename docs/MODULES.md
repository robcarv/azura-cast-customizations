# JS module map — `js/main.js`

Everything runs inside one `DOMContentLoaded` listener. Configure at the top:

```js
const CONFIG = {
  api_url: 'https://<host>/api/nowplaying/<shortcode>',  // used by the watchdog only
  telegram_bot, pix_key, revolut_user, whatsapp, instagram,
  stationName, timezone: 'Europe/Dublin',
  qr_pix, qr_rev                                         // base64 PNG data URIs
};
```

| # | Module | What it does |
|---|--------|--------------|
| 1 | `ICONS` | Inline SVG/base64 icons (PIX, Revolut) + Font Awesome classes for social buttons. |
| 2 | `showToast` | Small toast (`role=status`) used by copy actions; replaces `alert()`. |
| 2b | `sameOrigin()` + `setBackdrop()` | Creates `#bg-a/#bg-b` layers and crossfades the current cover art (URL rewritten to the page origin so it is same-origin). `resolveArt()` follows the `/art/<hash>` redirect to detect the generic placeholder (`generic_song`/`generic_album`); when the track has no art, `genGradient(seed)` paints a vivid HSL gradient hashed from `artist|title` and `accentFromArt()` takes `--accent` from that hue. |
| 3 | Topbar | Builds `.dc-topbar`: brand, ON AIR dot, `#listener-count`, `#weather-text`, `#dc-clock` (Dublin time, `Intl`). |
| 4 | Guide overlay + coach mark | "Support us!" hint and a small guide card (`#guide-overlay`). `openGuide` is kept as an alias of `openPixSheet`. |
| 5 | Reactions / share | `sendReaction()` floating emoji, `shareStation()` (Web Share API with WhatsApp fallback). |
| 6 | Sidebar `#right-dashboard` | Desktop panel: wind/humidity, Playing Next, Telegram request card, social grid, PIX card, Recently Played. |
| 7 | Donation | `renderDonation()` keeps the sidebar card and the mobile sheet in sync; `switchDonation('pix'\|'revolut')` swaps QR, badge, label and button; `copyDonation()` copies and toasts. `#pix-sheet` is the mobile bottom sheet (FAB entry point). |
| 7b | Time of day | `todPhase()` (sunrise/sunset from Open-Meteo with fixed-hours fallback) sets `body.dataset.tod` every 60s; CSS owns the palettes. |
| 8 | News ticker | Builds the footer pill, equalizer bars, and `loadNews()` with `sessionStorage` cache (10 min), 6s per-feed timeout and fallback. Feeds: Pitchfork, Billboard, NME via `rss2json.com`. |
| 9 | Now playing / weather | `renderNp(data)` renders listeners, Playing Next, history, sets backdrop + accent. Listens to `document`'s `now-playing` event (`event.detail` = the now-playing object); `fetchNp()` is a 60s watchdog used only after 45s without events. `accentFromArt(url)` samples the cover on a 24x24 canvas, skipping grey/white buckets. `getFullWeather()` adds `daily=sunrise,sunset`, reverse-geocodes the city, updates topbar + sidebar, every 5 min. |
| 10 | FAB mobile | Floating "+" menu with like/share/WhatsApp/Instagram/PIX/Revolut; PIX/Revolut open the sheet. |

| 11 | Artist banner (`#dc-artist`) | `Now playing` banner prepended into `main#main`, above the player and same width as the player card (860px). Shows photo (Wikipedia thumbnail, initial fallback), name, one-line description, bio (3 lines, 560 chars), fact chips (Wikidata `P31`/`P571`/`P495`/`P136`/`P264`/`P527`, labels via `wbgetentities`, member names), links (Last.fm, Wikipedia, official site `P856`) and a stats column (`Xx in 24h` from the portfolio `radio_artists.json`, `Yk views 30d` from the Wikimedia pageviews API). Cached 24h per artist in `localStorage` (`dc_wiki_v5_*`); non-music pages rejected; remote strings escaped and URLs limited to http(s). |
| 12 | Support nudge + how-to | `#guide-overlay` is the "How to pay" modal with PIX/Revolut tabs (`guideTab`, `openHowTo`, `closeGuide`, `guideCopy`); the two cards have a `.pix-howto` button. Idle logic: every 5s, if the player is not playing (`aria-label` of `.radio-control-play-button` is not `Stop`) and there was no interaction for 30s, `.pix-card` and `#fab-container` get the `nudge` class (CSS pulse + `Support us · PIX or Revolut` chip); any pointer/key/scroll clears it. |

## Hooks other code relies on

- `document.addEventListener('now-playing', e => ...)` — fed by the AzuraCast Vue player.
- `document.body.dataset.tod` — CSS phases (`dawn|day|dusk|night`).
- CSS custom properties: `--accent`, `--accent-2`, `--glow`, `--tod-a`, `--tod-b`, `--bg-base`.
- DOM ids used by tests/automation: `#listener-count`, `#weather-text`, `#dc-clock`,
  `#donation-qr`, `#donation-badge`, `#donation-label`, `#donation-copy-btn`, `#pix-sheet`,
  `#sheet-qr`, `#sheet-badge`, `#sheet-label`, `#sheet-copy-btn`, `#history-container`,
  `#next-song-container`, `#next-song-text`, `#ticker-content`, `#fab-container`,
  `#guide-overlay`, `#guide-steps`, `#guide-actions`, `#dc-artist` (banner), `#dc-artist-name`, `#dc-artist-desc`, `#dc-artist-bio`,
  `#dc-artist-facts`, `#dc-artist-links`, `#dc-artist-stats`, `#dc-stat-plays`, `#dc-stat-views`.

## Regenerating the embedded QRs

```bash
python3 - <<'EOF'
import qrcode, base64, io
pix = "<PIX copy&paste key>"
rev = "https://revolut.me/<handle>"
for name, data in (("pix", pix), ("rev", rev)):
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=10, border=1)
    q.add_data(data); q.make(fit=True)
    img = q.make_image(fill_color="#0b0b0f", back_color="white")
    buf = io.BytesIO(); img.save(buf, format="PNG")
    open("assets/qr_%s.png" % name, "wb").write(buf.getvalue())
    print(name, base64.b64encode(buf.getvalue()).decode()[:40] + "...")
EOF
```

Paste the full base64 into `CONFIG.qr_pix` / `CONFIG.qr_rev` (prefix `data:image/png;base64,`).

| 13 | `DC_LYRIC` + `dcUpdateLyrics` + `#dc-extras` | Card de abas abaixo do player: Lyrics (LRCLIB/get+search, parse LRC, linha atual via elapsed, cache `dc_lyrics_v1`), Agenda (fetch `radio_gigs.json`, cache 1h) e Cultura (fetch `radio_culture.json`, cache por data). |

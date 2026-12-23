# Castle Ravenloft Map

A gothic, GitHub-Pages-ready table aid for running *Curse of Strahd* inside Castle Ravenloft. The DM laptop reveals rooms, tracks the party, and drives a spoiler-free iPad player map.

Live site (after Pages is enabled): [https://hsteeley91.github.io/CastleRavenloftMap/](https://hsteeley91.github.io/CastleRavenloftMap/)

## What you get

- Static frontend at the repo root: `index.html`, `styles.css`, `app.js`, and `js/` data files. No build step.
- **DM View** (default): all 9 floors, rooms `K1`–`K88`, fog states, room drawer, party pins, Strahd pin, encounter roller.
- **Player View**: `?mode=player` or the one-tap Player View button. Touch pan/pinch zoom, Follow DM, no DM secrets.
- Same-browser live preview through `BroadcastChannel` (two tabs, no server).
- Optional LAN/tunnel sync through `server/sync-server.js`.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080` for the DM view. Open a second tab with `?mode=player` to watch fog updates live.

### iPad sync over LAN or a tunnel

```bash
cd server
npm install
npm start
```

On the DM laptop, click **Host Session**. The app shows a 4-letter room code, a QR code, and a player URL such as:

`?mode=player&sync=ws://192.168.1.10:8787&room=ABCD`

For a public tunnel, expose port 8787 and put the `wss://` URL in the Sync URL field before hosting.

## DM controls

- Click a room to cycle **Hidden → Explored → Current**. A third click re-fogs it.
- The room drawer can Set Current & Reveal, Toggle Explored, Hide, and reveal secret doors or traps independently.
- Stair pills jump to the destination floor and room, and the player map follows when Follow DM is on.
- Party pin plus optional pins for Ismark, Dina, Justinia, Topsy, Cliagh, Vito, and Ireena.
- Strahd pin is DM-only and is stripped from player sync payloads.
- Session state autosaves to `localStorage`. **Save Code** copies a `RAVENMAP1:` blob. **Reset Fog** clears exploration after confirmation and keeps room notes.

## GitHub Pages

This repo is static. In GitHub: **Settings → Pages → Deploy from branch `main` / root**. After the first deploy, the map is at:

`https://hsteeley91.github.io/CastleRavenloftMap/`

## Tests

```bash
npm install
npx playwright install chromium
npm test
```

Playwright covers DM/player BroadcastChannel sync, spoiler hiding, stair jumps, and save/restore.

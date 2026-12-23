# Castle Ravenloft Map

A gothic, GitHub-Pages-ready table aid for running *Curse of Strahd* inside Castle Ravenloft. The DM laptop reveals rooms, tracks the party, and drives a spoiler-free iPad player map.

Live site (after Pages is enabled): [https://hsteeley91.github.io/CastleRavenloftMap/](https://hsteeley91.github.io/CastleRavenloftMap/)

## What you get

- Static frontend at the repo root: `index.html`, `styles.css`, `app.js`, `js/` data files, and `src/` battle-map modules. No build step.
- **DM View** (default): all 9 floors, rooms `K1`–`K88`, fog states, room drawer, party pins, Strahd pin, encounter roller, tooltips, local reference images, and a session tracker.
- **Player View**: `?mode=player` or the one-tap Player View button. Touch pan/pinch zoom, Follow DM, player-safe tooltips, no DM secrets. Unexplored rooms are omitted entirely. Explored rooms show player-safe top-down battle maps in their floor-map footprints. Players only see connectors the DM has discovered when both rooms are explored. When combat is running, a spoiler-free initiative strip shows round, turn order, conditions, and enemy health bands (`Healthy` / `Wounded` / `Bloodied` / `Defeated`) without exact enemy HP or AC.
- Same-browser live preview through `BroadcastChannel` (two tabs, no server).
- Optional LAN/tunnel sync through `server/sync-server.js`, including session export to `sessions/`.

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
- Floor maps draw room-to-room connectors. Gold lines are ordinary passages; magenta lines marked **S** are secret doors or hidden trapdoors. Click a connector, or use the room drawer **Connections** list, to reveal or hide it for players.
- When both ends of a normal passage are revealed, that connector is discovered automatically. Secret connectors stay hidden until the DM reveals that specific passage.
- Hover, focus, or long-press a room, stair badge, pin, or connector for a tooltip. Player View tooltips appear only on revealed rooms and player-visible pins.
- The room drawer can Set Current & Reveal, Toggle Explored, Hide, and reveal secret doors or traps independently.
- Stair pills jump to the destination floor and room, and the player map follows when Follow DM is on.
- Party pin plus optional split pins for Ismark, Dina, Justinia, Topsy, Cliagh, Vito, and Ireena. Recall a split pin with the × / **Recall to Party** control on the pin list, in the room drawer, or on the map (right-click, Shift-click, or the × chip). **Reunite All** sends every split player back to the party pin.
- Strahd pin is DM-only and is stripped from player sync payloads.
- **Overlay** uploads a per-floor reference map into IndexedDB. Adjust visibility, opacity, scale, and X/Y offset. Images stay in the browser and are never committed to GitHub.
- Room drawer **Reference Images** accepts file picker, drag-and-drop, or clipboard paste. Thumbnails open a lightbox. **Show to Players** is off until clicked and then sends a compressed handout.
- **Encounter** rolls the castle check (`d20`, then `d12+d8` on 18+). Creature-count formulas such as `1d4+1` are rolled automatically, and the modal shows the exact enemy total plus the dice breakdown. **Start Combat with These Enemies →** drops that rolled group into Combat Mode with official stats and optional auto-rolled initiative.
- **Start Combat** in the DM toolbar opens the Combat Mode tracker. Once a fight is running, that button shows the current round and turn. Add the party roster, Castle Ravenloft presets from `src/data/combat-monsters.js` (with quantity numbering), or a custom NPC. Hidden enemies stay off the Player View. Ending combat writes a summary into the Session Tracker.
- **Session Tracker** logs rooms marked Current or newly Explored, DM notes, and encounter rolls, including resolved enemy counts. Recap can save to the sync server, copy Markdown for Google Docs, or download JSON/Markdown.
- **Room battle maps** for Segment 1 (`K1`–`K6`), Segment 2 (`K7`–`K24`), Segment 3 (`K25`–`K34`), Segment 4 (`K35`–`K46`), Segment 5 (`K47`–`K60` + `K60a`), Segment 6 (`K61`–`K72`), and Segment 7 (`K73`–`K88`) render as original top-down SVG with a 5 ft grid. That completes all 89 Castle Ravenloft battle maps. The room drawer shows a preview; the full-screen viewer supports zoom/pan, DM vs Player-Safe layers, grid toggle, SVG download, and **Show to Players**. Player View embeds those player-safe maps inside explored rooms. **5 ft Grid: On / Off** on the map toolbar syncs between DM and player displays. DM View can turn **Room Maps** on when you want the same table preview.
- Session state autosaves to `localStorage`. **Save Code** copies a `RAVENMAP1:` blob. **Reset Fog** clears exploration after confirmation and keeps room notes.

## GitHub Pages

This repo is static. In GitHub: **Settings → Pages → Deploy from branch `main` / root**. After the first deploy, the map is at:

`https://hsteeley91.github.io/CastleRavenloftMap/`

Reference images live only in the visitor's browser IndexedDB. Session logs written by the optional sync server go to `sessions/`, which is gitignored.

## Tests

```bash
npm install
npx playwright install chromium
npm test
```

Playwright covers DM/player BroadcastChannel sync, spoiler hiding, stair jumps, save/restore, tooltips, IndexedDB references, session export, resolved encounter creature counts, Segment 1–7 battle maps, split-pin recall, room-to-room connector discovery, player fog hiding, embedded table maps, the 5 ft grid toggle, and Combat Mode initiative tracking.

# Castle Ravenloft sync server

Lightweight WebSocket relay so a DM laptop can drive a player iPad.

## Run

```bash
cd server
npm install
npm start
```

The relay listens on `0.0.0.0:8787`. Health check: `http://127.0.0.1:8787`.

## Table setup

1. Serve the static app (`python3 -m http.server 8080` from the repo root).
2. Start this relay.
3. On the DM laptop, open the map, click **Host Session**, and note the 4-letter room code.
4. On the iPad, scan the QR code or open the player URL:
   `?mode=player&sync=ws://<laptop-lan-ip>:8787&room=ABCD`

For a tunnel (Cloudflare Tunnel, ngrok, etc.), expose port 8787 and use the `wss://` URL in the sync field.

Same-browser tabs also sync through `BroadcastChannel` with no server required.

/* Live DM → player sync: BroadcastChannel for same-browser tabs, WebSocket for LAN/tunnel. */
(function (global) {
  const CHANNEL = 'ravenloft-map-sync';

  function createSync(options) {
    const role = options.role || 'dm';
    const onState = options.onState || function () {};
    const onHandout = options.onHandout || function () {};
    const onBattleMap = options.onBattleMap || function () {};
    const onGrid = options.onGrid || function () {};
    const onStatus = options.onStatus || function () {};
    let bc = null;
    let ws = null;
    let room = options.room || '';
    let wsUrl = options.wsUrl || '';

    function handleIncoming(msg) {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'state' && role === 'player') onState(msg.payload);
      if ((msg.type === 'handout' || msg.type === 'handout-clear') && role === 'player') onHandout(msg);
      if ((msg.type === 'battle-map' || msg.type === 'battle-map-clear') && role === 'player') onBattleMap(msg);
      if (msg.type === 'grid') onGrid(msg.payload || {});
      if (msg.type === 'hello' && role === 'dm' && options.getState) {
        publish(options.getState());
      }
    }

    try {
      bc = new BroadcastChannel(CHANNEL);
      bc.onmessage = (ev) => handleIncoming(ev.data || {});
    } catch (err) {
      bc = null;
    }

    function connectWs() {
      if (!wsUrl || !room) return;
      try {
        ws = new WebSocket(wsUrl);
      } catch (err) {
        onStatus('WebSocket unavailable');
        return;
      }
      ws.addEventListener('open', () => {
        onStatus('Linked · ' + room);
        ws.send(JSON.stringify({ type: role === 'dm' ? 'host' : 'join', room }));
        if (role === 'dm' && options.getState) {
          ws.send(JSON.stringify({ type: 'state', room, payload: options.getState() }));
        }
      });
      ws.addEventListener('message', (ev) => {
        let msg;
        try { msg = JSON.parse(ev.data); } catch (e) { return; }
        if (msg.type === 'state' && role === 'player') onState(msg.payload);
        if ((msg.type === 'handout' || msg.type === 'handout-clear') && role === 'player') onHandout(msg);
        if ((msg.type === 'battle-map' || msg.type === 'battle-map-clear') && role === 'player') onBattleMap(msg);
        if (msg.type === 'grid') onGrid(msg.payload || {});
        if (msg.type === 'need-state' && role === 'dm' && options.getState) {
          ws.send(JSON.stringify({ type: 'state', room, payload: options.getState() }));
        }
        if (msg.type === 'error') onStatus(msg.message || 'Sync error');
      });
      ws.addEventListener('close', () => onStatus('Sync disconnected'));
      ws.addEventListener('error', () => onStatus('Sync error'));
    }

    function publish(payload) {
      if (bc) bc.postMessage({ type: 'state', payload });
      if (ws && ws.readyState === 1) {
        ws.send(JSON.stringify({ type: 'state', room, payload }));
      }
    }

    function publishMessage(msg) {
      if (bc) bc.postMessage(msg);
      if (ws && ws.readyState === 1) {
        ws.send(JSON.stringify(Object.assign({ room }, msg)));
      }
    }

    if (role === 'player') {
      if (bc) bc.postMessage({ type: 'hello' });
      connectWs();
    }

    return {
      publish,
      publishMessage,
      host(nextUrl, nextRoom) {
        wsUrl = nextUrl;
        room = nextRoom;
        if (ws) try { ws.close(); } catch (e) {}
        connectWs();
      },
      status() {
        return { room, wsUrl, broadcast: !!bc };
      },
    };
  }

  global.RavenSync = { createSync, CHANNEL };
})(window);

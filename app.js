(function () {
  const DATA = window.CASTLE_DATA;
  const MAPS = window.CASTLE_MAPS;
  const CONNECTORS = window.CASTLE_CONNECTORS;
  const STORAGE_KEY = 'ravenloft-map-v1';
  const SAVE_PREFIX = 'RAVENMAP1:';

  const params = new URLSearchParams(location.search);
  const isPlayer = params.get('mode') === 'player';

  const els = {
    app: document.getElementById('app'),
    floorNav: document.getElementById('floorNav'),
    map: document.getElementById('castleMap'),
    viewport: document.getElementById('mapViewport'),
    floorTitle: document.getElementById('floorTitle'),
    drawer: document.getElementById('roomDrawer'),
    subtitle: document.getElementById('subtitle'),
    playerHeader: document.getElementById('playerHeader'),
    playerFloorName: document.getElementById('playerFloorName'),
    playerRoomName: document.getElementById('playerRoomName'),
    followDm: document.getElementById('followDm'),
    pinList: document.getElementById('pinList'),
    pinListModal: document.getElementById('pinListModal'),
    pinsModal: document.getElementById('pinsModal'),
    drawerSplitPins: document.getElementById('drawerSplitPins'),
    drawerSplitPinList: document.getElementById('drawerSplitPinList'),
    btnReuniteAllMap: document.getElementById('btnReuniteAllMap'),
    syncStatus: document.getElementById('syncStatus'),
    hostModal: document.getElementById('hostModal'),
    encounterModal: document.getElementById('encounterModal'),
    overlayModal: document.getElementById('overlayModal'),
    sessionModal: document.getElementById('sessionModal'),
    recapModal: document.getElementById('recapModal'),
    lightbox: document.getElementById('lightbox'),
    handoutModal: document.getElementById('handoutModal'),
  };

  const view = { x: 0, y: 0, scale: 1 };
  let mapDragged = false;
  let selectedRoom = null;
  let placingPin = 'party';
  let selectedSplitPin = null;
  let state = loadState();
  let session = window.RavenSession.load();
  let sync = null;
  let roomsWithImages = new Set();
  let overlayCache = {};
  let lightboxItems = [];
  let lightboxIndex = 0;
  let tooltip = null;
  let battleUi = null;
  let combatUi = null;
  let lastEncounterResult = null;

  function defaultState() {
    const rooms = {};
    DATA.ROOMS.forEach((room) => {
      rooms[room.id] = { status: 'hidden', notes: '' };
    });
    const secrets = {};
    DATA.ROOMS.forEach((room) => {
      room.secretDoors.forEach((sd) => { secrets[sd.id] = { revealed: false, kind: 'secret' }; });
      room.traps.forEach((tr) => { secrets[tr.id] = { revealed: false, kind: 'trap' }; });
    });
    const pins = { party: { roomId: null }, strahd: { roomId: null } };
    DATA.PARTY_MEMBERS.forEach((name) => { pins[name] = { roomId: null, enabled: false }; });
    return {
      currentRoom: null,
      currentFloor: 'main',
      playerFloor: 'main',
      followDm: true,
      rooms,
      secrets,
      pins,
      connectors: CONNECTORS.defaultConnectorState(),
      gridOn: true,
      showRoomMaps: false,
      combat: window.RavenCombat.emptyCombat(),
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return mergeState(JSON.parse(raw));
    } catch (err) {
      return defaultState();
    }
  }

  function mergeState(incoming) {
    const base = defaultState();
    if (!incoming || typeof incoming !== 'object') return base;
    base.currentRoom = incoming.currentRoom || null;
    base.currentFloor = incoming.currentFloor || 'main';
    base.playerFloor = incoming.playerFloor || base.currentFloor;
    base.followDm = incoming.followDm !== false;
    base.gridOn = incoming.gridOn !== false;
    base.showRoomMaps = !!incoming.showRoomMaps;
    Object.keys(base.rooms).forEach((id) => {
      if (incoming.rooms && incoming.rooms[id]) {
        base.rooms[id].status = incoming.rooms[id].status || 'hidden';
        base.rooms[id].notes = incoming.rooms[id].notes || '';
      }
    });
    Object.keys(base.secrets).forEach((id) => {
      if (incoming.secrets && incoming.secrets[id]) {
        base.secrets[id].revealed = !!incoming.secrets[id].revealed;
      }
    });
    Object.keys(base.pins).forEach((id) => {
      if (incoming.pins && incoming.pins[id]) {
        base.pins[id] = Object.assign({}, base.pins[id], incoming.pins[id]);
      }
    });
    Object.keys(base.connectors).forEach((id) => {
      if (incoming.connectors && incoming.connectors[id]) {
        base.connectors[id].discovered = !!incoming.connectors[id].discovered;
        base.connectors[id].locked = !!incoming.connectors[id].locked;
        base.connectors[id].explicit = !!incoming.connectors[id].explicit;
      }
    });
    base.combat = isPlayer
      ? window.RavenCombat.playerCombatPayload(incoming.combat)
      : window.RavenCombat.mergeCombat(incoming.combat);
    return base;
  }

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function playerPayload() {
    const rooms = {};
    Object.keys(state.rooms).forEach((id) => {
      const status = state.rooms[id].status;
      rooms[id] = { status: status === 'hidden' ? 'hidden' : status };
    });
    const secrets = {};
    Object.keys(state.secrets).forEach((id) => {
      if (state.secrets[id].revealed) secrets[id] = { revealed: true, kind: state.secrets[id].kind };
    });
    const pins = { party: { roomId: state.pins.party.roomId } };
    DATA.PARTY_MEMBERS.forEach((name) => {
      pins[name] = { roomId: state.pins[name].roomId, enabled: !!state.pins[name].enabled };
    });
    const connectors = {};
    Object.keys(state.connectors).forEach((id) => {
      if (state.connectors[id] && state.connectors[id].discovered) {
        connectors[id] = { discovered: true, explicit: !!state.connectors[id].explicit };
      }
    });
    return {
      currentRoom: state.currentRoom,
      currentFloor: state.currentFloor,
      playerFloor: state.followDm ? state.currentFloor : state.playerFloor,
      followDm: state.followDm,
      rooms,
      secrets,
      pins,
      connectors,
      gridOn: state.gridOn !== false,
      combat: window.RavenCombat.playerCombatPayload(state.combat),
    };
  }

  function applyRemote(payload) {
    if (!payload) return;
    state.currentRoom = payload.currentRoom || null;
    state.currentFloor = payload.currentFloor || state.currentFloor;
    if (payload.followDm !== false) state.currentFloor = payload.currentFloor || state.currentFloor;
    if (els.followDm && els.followDm.checked) {
      state.currentFloor = payload.currentFloor || state.currentFloor;
    } else if (payload.playerFloor) {
      state.currentFloor = payload.playerFloor;
    }
    Object.keys(state.rooms).forEach((id) => {
      if (payload.rooms && payload.rooms[id]) state.rooms[id].status = payload.rooms[id].status;
    });
    Object.keys(state.secrets).forEach((id) => {
      state.secrets[id].revealed = !!(payload.secrets && payload.secrets[id] && payload.secrets[id].revealed);
    });
    if (payload.pins) {
      state.pins.party.roomId = payload.pins.party ? payload.pins.party.roomId : null;
      DATA.PARTY_MEMBERS.forEach((name) => {
        if (payload.pins[name]) state.pins[name] = Object.assign({}, state.pins[name], payload.pins[name]);
      });
      state.pins.strahd.roomId = null;
    }
    Object.keys(state.connectors).forEach((id) => {
      const remote = payload.connectors && payload.connectors[id];
      state.connectors[id].discovered = !!(remote && remote.discovered);
      state.connectors[id].explicit = !!(remote && remote.explicit);
    });
    if (payload.gridOn !== undefined) state.gridOn = payload.gridOn !== false;
    state.combat = payload.combat || window.RavenCombat.playerCombatPayload(null);
    persist();
    render();
    applyGridUi();
    if (els.followDm && els.followDm.checked && state.currentRoom) panToRoom(state.currentRoom);
  }

  function applyHandout(msg) {
    if (!isPlayer) return;
    if (!msg || msg.type === 'handout-clear') {
      els.handoutModal.classList.add('hidden');
      return;
    }
    const payload = msg.payload || {};
    if (!payload.dataUrl) return;
    document.getElementById('handoutImage').src = payload.dataUrl;
    document.getElementById('handoutCaption').textContent = payload.caption || '';
    els.handoutModal.classList.remove('hidden');
  }

  function publish() {
    persist();
    if (!isPlayer && sync) sync.publish(playerPayload());
    render();
  }

  function floorById(id) {
    return DATA.FLOORS.find((f) => f.id === id) || DATA.FLOORS[1];
  }

  function roomStatus(id) {
    return (state.rooms[id] && state.rooms[id].status) || 'hidden';
  }

  function fogLabel(status) {
    if (status === 'current') return 'Current';
    if (status === 'explored') return 'Explored';
    return 'Hidden';
  }

  function roomRevealed(id) {
    const status = roomStatus(id);
    return status === 'explored' || status === 'current';
  }

  function connectorState(id) {
    if (!state.connectors[id]) state.connectors[id] = { discovered: false, locked: false, explicit: false };
    return state.connectors[id];
  }

  function connectorDiscovered(id) {
    return !!(state.connectors[id] && state.connectors[id].discovered);
  }

  function siblingNormal(connector) {
    if (!connector || connector.kind !== 'secret') return false;
    const normalId = CONNECTORS.connectorId(connector.a, connector.b, 'normal');
    return !!CONNECTORS.BY_ID[normalId];
  }

  function playerCanSeeConnector(connector) {
    if (!connectorDiscovered(connector.id)) return false;
    if (connector.crossFloor) {
      const localId = DATA.ROOM_BY_ID[connector.a] && DATA.ROOM_BY_ID[connector.a].floor === state.currentFloor
        ? connector.a
        : connector.b;
      return roomRevealed(localId);
    }
    return roomRevealed(connector.a) && roomRevealed(connector.b);
  }

  function syncSecretMarksFromConnector(connector, discovered) {
    (connector.secretIds || []).forEach((secretId) => {
      if (state.secrets[secretId]) state.secrets[secretId].revealed = !!discovered;
    });
  }

  function setConnectorDiscovered(id, discovered, options) {
    const connector = CONNECTORS.BY_ID[id];
    if (!connector) return;
    const st = connectorState(id);
    st.discovered = !!discovered;
    if (options && options.explicit) {
      st.explicit = !!discovered;
      st.locked = true;
    }
    if (connector.kind === 'secret') syncSecretMarksFromConnector(connector, st.discovered);
  }

  function toggleConnector(id) {
    if (isPlayer) return;
    const next = !connectorDiscovered(id);
    setConnectorDiscovered(id, next, { explicit: true });
    publish();
    if (selectedRoom && !els.drawer.classList.contains('hidden')) openDrawer(selectedRoom);
  }

  function maybeAutoDiscoverForRoom(id) {
    CONNECTORS.forRoom(id).forEach((connector) => {
      if (connector.kind !== 'normal') return;
      const st = connectorState(connector.id);
      if (st.locked) return;
      if (roomRevealed(connector.a) && roomRevealed(connector.b)) {
        st.discovered = true;
      }
    });
  }

  function connectorTooltip(connector) {
    const secret = connector.kind === 'secret';
    const discovered = connectorDiscovered(connector.id);
    const pair = connector.a + ' ↔ ' + connector.b;
    if (isPlayer) {
      return {
        title: pair,
        kicker: secret ? 'Discovered secret passage' : 'Passage',
        lines: [],
      };
    }
    const vis = discovered ? 'Visible to players' : 'Hidden from players';
    const action = discovered ? 'Click to hide' : 'Click to reveal';
    return {
      title: pair + (secret ? ' (Secret)' : ''),
      kicker: vis + ' — ' + action,
      lines: [secret ? 'Secret door / passage' : 'Normal passage'],
    };
  }

  function logVisit(id, action) {
    if (isPlayer) return;
    const room = DATA.ROOM_BY_ID[id];
    if (!room) return;
    const floor = floorById(room.floor);
    session = window.RavenSession.logVisit(session, state.rooms, {
      roomId: room.id,
      roomName: room.name,
      floorId: room.floor,
      floorName: floor.name,
      action,
    });
    updateSessionUi();
  }

  function setCurrent(id) {
    const room = DATA.ROOM_BY_ID[id];
    if (!room) return;
    if (state.currentRoom && state.rooms[state.currentRoom] && state.rooms[state.currentRoom].status === 'current') {
      state.rooms[state.currentRoom].status = 'explored';
    }
    state.rooms[id].status = 'current';
    state.currentRoom = id;
    state.currentFloor = room.floor;
    state.pins.party.roomId = id;
    selectedRoom = id;
    logVisit(id, 'current');
    maybeAutoDiscoverForRoom(id);
    publish();
  }

  function setExplored(id) {
    const wasHidden = roomStatus(id) === 'hidden';
    if (state.currentRoom === id) state.currentRoom = null;
    state.rooms[id].status = 'explored';
    if (wasHidden) logVisit(id, 'explored');
    maybeAutoDiscoverForRoom(id);
    publish();
  }

  function hideRoom(id) {
    if (state.currentRoom === id) state.currentRoom = null;
    if (state.pins.party.roomId === id) state.pins.party.roomId = null;
    state.rooms[id].status = 'hidden';
    publish();
  }

  function cycleRoom(id) {
    const status = roomStatus(id);
    if (status === 'hidden') setExplored(id);
    else if (status === 'explored') setCurrent(id);
    else hideRoom(id);
    selectedRoom = id;
    openDrawer(id);
  }

  function jumpStair(stair) {
    const dest = DATA.ROOM_BY_ID[stair.destRoom];
    if (!dest) return;
    state.currentFloor = stair.destFloor || dest.floor;
    resetView();
    selectedRoom = dest.id;
    const afterFloor = () => {
      if (!isPlayer) {
        if (roomStatus(dest.id) === 'hidden') state.rooms[dest.id].status = 'explored';
        setCurrent(dest.id);
        openDrawer(dest.id);
      } else {
        render();
        panToRoom(dest.id);
      }
    };
    if (!isPlayer) loadOverlay(state.currentFloor).then(afterFloor);
    else afterFloor();
  }

  function renderFloors() {
    els.floorNav.innerHTML = '';
    DATA.FLOORS.forEach((floor) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = floor.short;
      btn.dataset.floor = floor.id;
      btn.dataset.testid = 'floor-' + floor.id;
      btn.title = floor.name;
      if (floor.id === state.currentFloor) btn.classList.add('active');
      btn.addEventListener('click', () => {
        state.currentFloor = floor.id;
        resetView();
        const done = () => {
          if (!isPlayer) publish();
          else render();
        };
        if (!isPlayer) loadOverlay(floor.id).then(done);
        else done();
      });
      els.floorNav.appendChild(btn);
    });
    const floor = floorById(state.currentFloor);
    els.floorTitle.textContent = floor.name;
    if (isPlayer) {
      els.playerFloorName.textContent = floor.name;
      const current = state.currentRoom && DATA.ROOM_BY_ID[state.currentRoom];
      const currentVisible = current && roomStatus(current.id) !== 'hidden';
      els.playerRoomName.textContent = currentVisible ? current.name : 'The mists conceal the halls';
    }
  }

  function svgEl(name, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  }

  function drawOverlay(svg) {
    if (isPlayer) return;
    const overlay = overlayCache[state.currentFloor];
    if (!overlay || !overlay.url || overlay.visible === false) return;
    const image = svgEl('image', {
      href: overlay.url,
      x: Number(overlay.offsetX) || 0,
      y: Number(overlay.offsetY) || 0,
      width: 1100 * (Number(overlay.scale) || 1),
      height: 740 * (Number(overlay.scale) || 1),
      opacity: String((Number(overlay.opacity) || 0) / 100),
      class: 'floor-overlay-image',
      'data-testid': 'floor-overlay',
      preserveAspectRatio: 'none',
    });
    image.setAttributeNS('http://www.w3.org/1999/xlink', 'href', overlay.url);
    svg.appendChild(image);
  }

  function markInteractive(node, kind) {
    node.setAttribute('data-tooltip-kind', kind);
    node.setAttribute('tabindex', '0');
  }

  function renderMap() {
    const layout = MAPS.LAYOUTS[state.currentFloor];
    const svg = els.map;
    svg.innerHTML = '';
    applyViewTransform();

    const bg = svgEl('rect', { x: 0, y: 0, width: 1100, height: 740, fill: '#1a1410' });
    svg.appendChild(bg);
    drawOverlay(svg);
    if (layout.walls) {
      svg.appendChild(svgEl('path', {
        d: layout.walls, fill: 'none', stroke: '#6a5640', 'stroke-width': 10, 'stroke-linejoin': 'round',
      }));
    }

    const defs = svgEl('defs');
    svg.appendChild(defs);

    layout.rooms.forEach((shape, shapeIndex) => {
      const room = DATA.ROOM_BY_ID[shape.id];
      if (!room) return;
      const status = roomStatus(room.id);
      const revealed = status !== 'hidden';
      if (isPlayer && !revealed) return;
      drawRoom(svg, shape, room, status, true, shapeIndex);
    });

    drawConnectors(svg, layout);

    if (!svg.dataset.bound) {
      svg.dataset.bound = '1';
      svg.addEventListener('click', (ev) => {
        if (mapDragged) return;
        if (isPlayer) {
          const target = ev.target.closest('[data-room-id]');
          if (!target) return;
          const id = target.getAttribute('data-room-id');
          if (roomStatus(id) === 'hidden') return;
          if (battleUi && battleUi.hasMap(id)) battleUi.openPlayerViewer(id);
          return;
        }
        const recallChip = ev.target.closest('[data-recall-pin]');
        if (recallChip) {
          ev.preventDefault();
          ev.stopPropagation();
          recallSplitPin(recallChip.getAttribute('data-recall-pin'));
          return;
        }
        const pin = ev.target.closest('[data-pin-type]');
        if (pin) {
          ev.preventDefault();
          ev.stopPropagation();
          handlePinClick(pin, ev);
          return;
        }
        const connectorNode = ev.target.closest('[data-connector-id]');
        if (connectorNode) {
          ev.preventDefault();
          ev.stopPropagation();
          toggleConnector(connectorNode.getAttribute('data-connector-id'));
          return;
        }
        const target = ev.target.closest('[data-room-id]');
        if (!target) {
          selectedSplitPin = null;
          return;
        }
        const id = target.getAttribute('data-room-id');
        if (placingPin && placingPin !== 'party') {
          placeNamedPin(placingPin, id);
          return;
        }
        selectedSplitPin = null;
        cycleRoom(id);
      });
      svg.addEventListener('contextmenu', (ev) => {
        if (isPlayer) return;
        const pin = ev.target.closest('[data-pin-type="member"]');
        if (!pin) return;
        ev.preventDefault();
        ev.stopPropagation();
        recallSplitPin(pin.getAttribute('data-pin-name'));
      });
    }

    layout.rooms.forEach((shape) => {
      const room = DATA.ROOM_BY_ID[shape.id];
      if (!room) return;
      const c = MAPS.centerOf(shape);
      room.secretDoors.forEach((sd, idx) => {
        const revealed = state.secrets[sd.id] && state.secrets[sd.id].revealed;
        if (isPlayer && !revealed) return;
        if (isPlayer && roomStatus(room.id) === 'hidden') return;
        const mark = svgEl('rect', {
          x: c.x + 16 + idx * 10, y: c.y - 22, width: 10, height: 14,
          fill: revealed ? '#c9a15b' : '#6b3a3a',
          class: 'secret-mark',
          'data-secret-id': sd.id,
          'data-testid': 'secret-' + sd.id,
        });
        svg.appendChild(mark);
      });
      room.traps.forEach((tr, idx) => {
        const revealed = state.secrets[tr.id] && state.secrets[tr.id].revealed;
        if (isPlayer && !revealed) return;
        if (isPlayer && roomStatus(room.id) === 'hidden') return;
        const mark = svgEl('polygon', {
          points: `${c.x - 18},${c.y + 18} ${c.x - 10},${c.y + 6} ${c.x - 2},${c.y + 18}`,
          fill: revealed ? '#c43b4a' : '#7a3030',
          class: 'trap-mark',
          'data-trap-id': tr.id,
          'data-testid': 'trap-' + tr.id,
        });
        svg.appendChild(mark);
      });
      if (room.stairs.length && (!isPlayer || roomStatus(room.id) !== 'hidden')) {
        const badge = svgEl('circle', {
          cx: c.x + 22, cy: c.y + 16, r: 8, fill: '#3d5a40', stroke: '#d7e8c8',
          class: 'stair-badge',
          'data-room-id': room.id,
          'data-stair-room': room.id,
          'data-testid': 'stair-badge-' + room.id,
        });
        markInteractive(badge, 'stair');
        svg.appendChild(badge);
      }
    });

    drawPins(svg, layout);
    applyViewTransform();
  }

  function drawConnectors(svg, layout) {
    const floorConnectors = CONNECTORS.forFloor(state.currentFloor).slice().sort((a, b) => {
      if (a.kind === b.kind) return 0;
      return a.kind === 'secret' ? 1 : -1;
    });
    floorConnectors.forEach((connector) => {
      const discovered = connectorDiscovered(connector.id);
      if (isPlayer && !playerCanSeeConnector(connector)) return;
      const geos = CONNECTORS.geometriesFor(connector, layout, siblingNormal(connector));
      geos.forEach((geo, idx) => {
        const group = svgEl('g', {
          class: 'connector ' + connector.kind + (discovered ? ' discovered' : ' hidden-connector'),
          'data-connector-id': connector.id,
          'data-connector-kind': connector.kind,
          'data-discovered': discovered ? '1' : '0',
          'data-testid': idx === 0 ? 'connector-' + connector.id : 'connector-' + connector.id + '-' + idx,
        });
        const hit = svgEl('path', {
          d: geo.d,
          class: 'connector-hit',
          fill: 'none',
        });
        const line = svgEl('path', {
          d: geo.d,
          class: 'connector-line',
          fill: 'none',
        });
        group.appendChild(hit);
        group.appendChild(line);
        const tickA = svgEl('circle', { cx: geo.start.x, cy: geo.start.y, r: 3.2, class: 'connector-node' });
        const tickB = svgEl('circle', { cx: geo.end.x, cy: geo.end.y, r: 3.2, class: 'connector-node' });
        group.appendChild(tickA);
        group.appendChild(tickB);
        const handle = svgEl('circle', {
          cx: geo.mid.x,
          cy: geo.mid.y,
          r: connector.kind === 'secret' ? 9 : 7,
          class: 'connector-handle',
          'data-testid': idx === 0 ? 'connector-handle-' + connector.id : 'connector-handle-' + connector.id + '-' + idx,
        });
        group.appendChild(handle);
        if (connector.kind === 'secret') {
          const badge = svgEl('g', { class: 'connector-secret-badge' });
          badge.appendChild(svgEl('circle', { cx: geo.mid.x, cy: geo.mid.y, r: 8, class: 'connector-secret-badge-bg' }));
          const label = svgEl('text', {
            x: geo.mid.x, y: geo.mid.y + 3.5, class: 'connector-secret-badge-text',
            'data-testid': idx === 0 ? 'connector-badge-' + connector.id : 'connector-badge-' + connector.id + '-' + idx,
          });
          label.textContent = 'S';
          badge.appendChild(label);
          group.appendChild(badge);
        } else if (discovered) {
          group.appendChild(svgEl('circle', {
            cx: geo.mid.x, cy: geo.mid.y, r: 3.4, class: 'connector-discovered-dot',
          }));
        }
        if (!isPlayer) {
          markInteractive(group, 'connector');
          group.style.cursor = 'pointer';
        } else {
          markInteractive(group, 'connector');
        }
        svg.appendChild(group);
      });
    });
  }

  function shouldEmbedRoomMaps() {
    return isPlayer || !!state.showRoomMaps;
  }

  function embedRoomBattleMap(svg, shape, room, shapeIndex) {
    if (!shouldEmbedRoomMaps()) return;
    if (!battleUi || !battleUi.hasMap(room.id)) return;
    const renderer = window.RavenBattleMapRenderer;
    const registry = window.RAVENLOFT_BATTLE_MAPS || window.RAVEN_BATTLE_MAPS;
    if (!renderer || !registry || !renderer.renderEmbeddedBattleMap) return;
    const spec = registry.get(room.id);
    if (!spec) return;
    const prefix = 'bm-' + room.id + '-' + shapeIndex;
    const clipId = prefix + '-clip';
    const defs = svg.querySelector('defs') || svg;
    const clip = svgEl('clipPath', { id: clipId });
    if (shape.shape === 'tower') {
      clip.appendChild(svgEl('circle', { cx: shape.cx, cy: shape.cy, r: Math.max(1, shape.r - 1) }));
    } else {
      clip.appendChild(svgEl('rect', {
        x: shape.x + 1, y: shape.y + 1, width: Math.max(1, shape.w - 2), height: Math.max(1, shape.h - 2), rx: 5,
      }));
    }
    defs.appendChild(clip);

    const x = shape.shape === 'tower' ? shape.cx - shape.r : shape.x;
    const y = shape.shape === 'tower' ? shape.cy - shape.r : shape.y;
    const w = shape.shape === 'tower' ? shape.r * 2 : shape.w;
    const h = shape.shape === 'tower' ? shape.r * 2 : shape.h;
    const group = svgEl('g', {
      class: 'embedded-battle-map',
      'clip-path': 'url(#' + clipId + ')',
      'pointer-events': 'none',
      'data-testid': 'embedded-battle-map-' + room.id,
      'data-room-id': room.id,
      'data-grid': state.gridOn === false ? 'off' : 'on',
    });
    const tile = renderer.renderEmbeddedBattleMap(spec, {
      grid: state.gridOn !== false,
      idPrefix: prefix,
    });
    tile.setAttribute('x', x);
    tile.setAttribute('y', y);
    tile.setAttribute('width', w);
    tile.setAttribute('height', h);
    tile.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    tile.setAttribute('data-testid', 'embedded-battle-map-svg-' + room.id);
    group.appendChild(tile);
    svg.appendChild(group);

    let outline;
    if (shape.shape === 'tower') {
      outline = svgEl('circle', { cx: shape.cx, cy: shape.cy, r: shape.r, class: 'room-outline ' + roomStatus(room.id) });
    } else {
      outline = svgEl('rect', {
        x: shape.x, y: shape.y, width: shape.w, height: shape.h, rx: 6, class: 'room-outline ' + roomStatus(room.id),
      });
    }
    svg.appendChild(outline);
  }

  function drawRoom(svg, shape, room, status, interactive, shapeIndex) {
    const cls = 'room-shape ' + (status === 'fogged' ? 'fogged' : status === 'hidden' ? 'hidden-room' : status);
    let node;
    if (shape.shape === 'tower') {
      node = svgEl('circle', { cx: shape.cx, cy: shape.cy, r: shape.r, class: cls });
    } else {
      node = svgEl('rect', { x: shape.x, y: shape.y, width: shape.w, height: shape.h, rx: 6, class: cls });
    }
    node.setAttribute('data-room-id', room.id);
    node.setAttribute('data-testid', 'room-' + room.id);
    node.setAttribute('data-status', status === 'fogged' ? 'hidden' : status);
    if (interactive) {
      markInteractive(node, 'room');
      node.setAttribute('aria-label', room.id + ' ' + room.name);
    }
    const embedMaps = shouldEmbedRoomMaps() && battleUi && battleUi.hasMap(room.id) && status !== 'hidden';
    if (battleUi && battleUi.hasMap(room.id) && (!isPlayer || status !== 'hidden')) {
      battleUi.decorateRoomNode(node, room.id);
      if (!embedMaps) {
        const badge = svgEl('rect', {
          x: (shape.shape === 'tower' ? shape.cx - shape.r + 4 : shape.x + 4),
          y: (shape.shape === 'tower' ? shape.cy - shape.r + 4 : shape.y + 4),
          width: 8, height: 8, rx: 1,
          class: 'battle-map-badge',
          'data-testid': 'battle-map-badge-' + room.id,
        });
        svg.appendChild(badge);
      }
    }
    if (interactive) {
      node.style.cursor = 'pointer';
    }
    if (embedMaps) node.classList.add('has-embedded-map');
    svg.appendChild(node);
    if (embedMaps) embedRoomBattleMap(svg, shape, room, shapeIndex || 0);

    if (status === 'fogged' || (isPlayer && status === 'hidden')) return;
    const c = MAPS.centerOf(shape);
    const label = svgEl('text', {
      x: c.x, y: c.y - 2, class: 'room-label' + (status === 'hidden' || embedMaps ? ' light' : ''),
    });
    label.textContent = room.id;
    svg.appendChild(label);
    if (shape.w > 90 || shape.shape === 'tower') {
      const name = svgEl('text', { x: c.x, y: c.y + 14, class: 'room-name' });
      name.textContent = room.name.length > 22 ? room.name.slice(0, 20) + '…' : room.name;
      if (status === 'hidden') name.setAttribute('fill', '#cbb89a');
      svg.appendChild(name);
    }
  }

  function pinsInRoom(roomId) {
    const names = [];
    if (state.pins.party.roomId === roomId) names.push('Party');
    DATA.PARTY_MEMBERS.forEach((name) => {
      if (state.pins[name].enabled && state.pins[name].roomId === roomId) names.push(name);
    });
    if (!isPlayer && state.pins.strahd.roomId === roomId) names.push('Strahd');
    return names;
  }

  function pinOffsetX(roomId, pinName) {
    const names = pinsInRoom(roomId);
    const idx = Math.max(0, names.indexOf(pinName));
    return (idx - (names.length - 1) / 2) * 16;
  }

  function drawPins(svg, layout) {
    const place = (roomId, cls, testid, label, pinType, pinName) => {
      if (!roomId) return;
      const room = DATA.ROOM_BY_ID[roomId];
      if (!room || room.floor !== state.currentFloor) return;
      if (isPlayer && roomStatus(roomId) === 'hidden') return;
      const shape = layout.rooms.find((r) => r.id === roomId);
      if (!shape) return;
      const c = MAPS.centerOf(shape);
      const ox = pinOffsetX(roomId, pinName);
      const pinClass = cls + (pinType === 'member' && selectedSplitPin === pinName ? ' selected' : '');
      const pin = svgEl('circle', {
        cx: c.x + ox, cy: c.y + 26, r: 7, class: pinClass,
        'data-testid': testid,
        'data-pin-type': pinType,
        'data-pin-name': pinName,
        'data-room-id': roomId,
      });
      markInteractive(pin, 'pin');
      svg.appendChild(pin);
      if (label) {
        const t = svgEl('text', { x: c.x + ox + 12, y: c.y + 30, fill: '#f4ead7', 'font-size': 10 });
        t.textContent = label;
        svg.appendChild(t);
      }
      if (!isPlayer && pinType === 'member' && selectedSplitPin === pinName) {
        const chip = svgEl('g', {
          class: 'pin-recall-chip',
          'data-recall-pin': pinName,
          'data-testid': 'recall-chip-' + pinName,
          role: 'button',
          tabindex: '0',
          'aria-label': 'Recall ' + pinName + ' to Party',
        });
        chip.appendChild(svgEl('circle', { cx: c.x + ox + 16, cy: c.y + 14, r: 9 }));
        const xMark = svgEl('text', { x: c.x + ox + 16, y: c.y + 18 });
        xMark.textContent = '×';
        chip.appendChild(xMark);
        svg.appendChild(chip);
      }
    };
    place(state.pins.party.roomId, 'pin-party', 'party-pin', 'Party', 'party', 'Party');
    DATA.PARTY_MEMBERS.forEach((name) => {
      if (state.pins[name].enabled) place(state.pins[name].roomId, 'pin-member', 'pin-' + name, name, 'member', name);
    });
    if (!isPlayer) place(state.pins.strahd.roomId, 'pin-strahd', 'strahd-pin', 'Strahd', 'strahd', 'Strahd');
  }

  function publicStairLine(stair) {
    const dest = DATA.ROOM_BY_ID[stair.destRoom];
    const floor = dest ? floorById(dest.floor) : floorById(stair.destFloor);
    if (!dest) return stair.label;
    if (isPlayer && roomStatus(dest.id) === 'hidden') {
      return (floor ? floor.name : stair.destFloor) + ' stair';
    }
    return stair.label + ' → ' + dest.id + ' ' + dest.name;
  }

  function tooltipPayload(el) {
    const kind = el.getAttribute('data-tooltip-kind');
    if (kind === 'room') {
      const id = el.getAttribute('data-room-id');
      const room = DATA.ROOM_BY_ID[id];
      if (!room) return null;
      const status = roomStatus(id);
      if (isPlayer && status === 'hidden') return null;
      if (isPlayer) {
        const lines = room.stairs
          .filter(() => status !== 'hidden')
          .map(publicStairLine);
        const badges = [];
        if (battleUi && battleUi.hasMap(id) && status !== 'hidden') badges.push('Battle Map');
        return {
          title: room.id + ' · ' + room.name,
          kicker: fogLabel(status),
          badges,
          lines,
        };
      }
      const badges = [];
      const notes = (state.rooms[id] && state.rooms[id].notes) || '';
      if (notes.trim()) badges.push('Notes');
      if (room.secretDoors.length || room.traps.length) badges.push('Secrets/Traps');
      if (roomsWithImages.has(id)) badges.push('Images');
      if (battleUi && battleUi.hasMap(id)) badges.push('Battle Map');
      const previewSource = notes.trim() || room.readAloud || '';
      const preview = previewSource.length > 140 ? previewSource.slice(0, 137) + '…' : previewSource;
      return {
        title: room.id + ' · ' + room.name,
        kicker: fogLabel(status),
        badges,
        preview,
      };
    }
    if (kind === 'stair') {
      const id = el.getAttribute('data-stair-room') || el.getAttribute('data-room-id');
      const room = DATA.ROOM_BY_ID[id];
      if (!room) return null;
      if (isPlayer && roomStatus(id) === 'hidden') return null;
      return {
        title: room.id + ' stairs',
        kicker: isPlayer ? room.name : fogLabel(roomStatus(id)),
        lines: room.stairs.map(publicStairLine),
      };
    }
    if (kind === 'connector') {
      const id = el.getAttribute('data-connector-id');
      const connector = CONNECTORS.BY_ID[id];
      if (!connector) return null;
      if (isPlayer && !playerCanSeeConnector(connector)) return null;
      return connectorTooltip(connector);
    }
    if (kind === 'pin') {
      const pinType = el.getAttribute('data-pin-type');
      const pinName = el.getAttribute('data-pin-name') || 'Pin';
      const roomId = el.getAttribute('data-room-id');
      if (isPlayer && pinType === 'strahd') return null;
      if (isPlayer && roomStatus(roomId) === 'hidden') return null;
      const room = DATA.ROOM_BY_ID[roomId];
      const typeLabel = pinType === 'strahd' ? 'DM-only Strahd pin' : pinType === 'party' ? 'Party pin' : 'Split player pin';
      const lines = room ? [room.id + ' · ' + room.name] : [];
      if (!isPlayer && pinType === 'member') {
        lines.push('Right-click, Shift-click, or tap × to Recall to Party');
      }
      return {
        title: pinName,
        kicker: typeLabel,
        lines,
      };
    }
    return null;
  }

  function currentViewBox() {
    const layout = MAPS.LAYOUTS[state.currentFloor];
    const parts = layout.viewBox.split(' ').map(Number);
    const w = parts[2] / view.scale;
    const h = parts[3] / view.scale;
    return { x: view.x, y: view.y, w, h, baseW: parts[2], baseH: parts[3] };
  }

  function applyViewTransform() {
    const vb = currentViewBox();
    els.map.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    els.map.style.transform = '';
  }

  function panToRoom(id) {
    const layout = MAPS.LAYOUTS[state.currentFloor];
    const shape = layout.rooms.find((r) => r.id === id);
    if (!shape) return;
    const c = MAPS.centerOf(shape);
    const vb = currentViewBox();
    view.x = Math.max(0, Math.min(vb.baseW - vb.w, c.x - vb.w / 2));
    view.y = Math.max(0, Math.min(vb.baseH - vb.h, c.y - vb.h / 2));
    applyViewTransform();
  }

  function resetView() {
    view.x = 0;
    view.y = 0;
    view.scale = 1;
    applyViewTransform();
  }

  function openDrawer(id) {
    if (isPlayer) return;
    const room = DATA.ROOM_BY_ID[id];
    if (!room) return;
    selectedRoom = id;
    els.drawer.classList.remove('hidden');
    document.getElementById('drawerId').textContent = room.id;
    document.getElementById('drawerName').textContent = room.name;
    document.getElementById('drawerStatus').textContent = roomStatus(id);
    document.getElementById('readAloud').textContent = room.readAloud;
    document.getElementById('dmSecrets').textContent = room.dmSecrets;
    document.getElementById('roomNotes').value = state.rooms[id].notes || '';

    renderConnectionList(id);

    const exits = document.getElementById('exitPills');
    exits.innerHTML = '';
    room.exits.forEach((exitId) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = exitId + ' ' + (DATA.ROOM_BY_ID[exitId] ? DATA.ROOM_BY_ID[exitId].name : '');
      btn.addEventListener('click', () => {
        const dest = DATA.ROOM_BY_ID[exitId];
        if (!dest) return;
        state.currentFloor = dest.floor;
        selectedRoom = dest.id;
        loadOverlay(dest.floor).then(() => {
          publish();
          openDrawer(dest.id);
          panToRoom(dest.id);
        });
      });
      exits.appendChild(btn);
    });

    const stairs = document.getElementById('stairPills');
    stairs.innerHTML = '';
    room.stairs.forEach((stair) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = stair.label;
      btn.dataset.testid = 'stair-' + stair.id;
      btn.dataset.destRoom = stair.destRoom;
      btn.dataset.destFloor = stair.destFloor;
      btn.addEventListener('click', () => jumpStair(stair));
      stairs.appendChild(btn);
    });

    fillToggles('secretList', room.secretDoors, 'Reveal secret door');
    fillToggles('trapList', room.traps, 'Reveal trap');
    if (battleUi) battleUi.fillPreview(id);
    renderDrawerSplitPins(id);
    renderRoomImages(id);
  }

  function fillToggles(elId, items, verb) {
    const wrap = document.getElementById(elId);
    wrap.innerHTML = '';
    if (!items.length) {
      wrap.textContent = 'None noted.';
      return;
    }
    items.forEach((item) => {
      const btn = document.createElement('button');
      const revealed = state.secrets[item.id] && state.secrets[item.id].revealed;
      btn.type = 'button';
      btn.dataset.testid = 'toggle-' + item.id;
      btn.textContent = (revealed ? 'Hide' : verb) + ': ' + item.name;
      btn.addEventListener('click', () => {
        const next = !state.secrets[item.id].revealed;
        state.secrets[item.id].revealed = next;
        CONNECTORS.bySecretId(item.id).forEach((connector) => {
          setConnectorDiscovered(connector.id, next, { explicit: true });
        });
        publish();
        openDrawer(selectedRoom);
      });
      wrap.appendChild(btn);
    });
  }

  async function refreshImageIndex() {
    try {
      roomsWithImages = await window.RavenReferences.listRoomsWithImages();
    } catch (err) {
      roomsWithImages = new Set();
    }
  }

  async function renderRoomImages(roomId) {
    const wrap = document.getElementById('roomImageThumbs');
    if (!wrap) return;
    wrap.innerHTML = '';
    let images = [];
    try {
      images = await window.RavenReferences.listRoomImages(roomId);
    } catch (err) {
      wrap.textContent = 'IndexedDB unavailable.';
      return;
    }
    lightboxItems = images;
    images.forEach((image, idx) => {
      const card = document.createElement('div');
      card.className = 'ref-thumb';
      card.dataset.testid = 'room-thumb-' + image.id;
      const img = document.createElement('img');
      img.src = image.url;
      img.alt = image.caption || ('Reference for ' + roomId);
      img.addEventListener('click', () => openLightbox(idx));
      const caption = document.createElement('input');
      caption.type = 'text';
      caption.placeholder = 'Caption';
      caption.value = image.caption || '';
      caption.dataset.testid = 'caption-' + image.id;
      caption.addEventListener('change', async () => {
        await window.RavenReferences.updateRoomImage(image.id, { caption: caption.value });
      });
      const actions = document.createElement('div');
      actions.className = 'thumb-actions';
      const showBtn = document.createElement('button');
      showBtn.type = 'button';
      showBtn.textContent = 'Show to Players';
      showBtn.dataset.testid = 'show-handout-' + image.id;
      showBtn.addEventListener('click', () => showHandout(image));
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.textContent = 'Delete';
      delBtn.dataset.testid = 'delete-image-' + image.id;
      delBtn.addEventListener('click', async () => {
        await window.RavenReferences.deleteRoomImage(image.id);
        await refreshImageIndex();
        renderRoomImages(roomId);
      });
      actions.appendChild(showBtn);
      actions.appendChild(delBtn);
      card.appendChild(img);
      card.appendChild(caption);
      card.appendChild(actions);
      wrap.appendChild(card);
    });
  }

  async function addRoomFiles(fileList) {
    if (!selectedRoom || !fileList || !fileList.length) return;
    const files = Array.from(fileList).filter((file) => file && file.type && file.type.startsWith('image/'));
    for (const file of files) {
      await window.RavenReferences.addRoomImage(selectedRoom, file, '');
    }
    await refreshImageIndex();
    await renderRoomImages(selectedRoom);
  }

  function openLightbox(index) {
    if (!lightboxItems.length) return;
    lightboxIndex = index;
    const item = lightboxItems[lightboxIndex];
    document.getElementById('lightboxImage').src = item.url;
    document.getElementById('lightboxCaption').textContent = item.caption || '';
    els.lightbox.classList.remove('hidden');
  }

  async function showHandout(image) {
    try {
      const dataUrl = await window.RavenReferences.compressForHandout(image.blob);
      if (sync) {
        sync.publishMessage({
          type: 'handout',
          payload: {
            roomId: image.roomId,
            caption: image.caption || '',
            dataUrl,
            shownAt: new Date().toISOString(),
          },
        });
      }
      els.syncStatus.textContent = 'Handout sent to player view';
    } catch (err) {
      els.syncStatus.textContent = 'Could not send handout';
    }
  }

  async function loadOverlay(floorId) {
    try {
      overlayCache[floorId] = await window.RavenReferences.getOverlay(floorId);
    } catch (err) {
      overlayCache[floorId] = window.RavenReferences.defaultOverlay(floorId);
    }
    return overlayCache[floorId];
  }

  function fillOverlayControls(overlay) {
    document.getElementById('overlayVisible').checked = overlay.visible !== false;
    document.getElementById('overlayOpacity').value = String(overlay.opacity == null ? 45 : overlay.opacity);
    document.getElementById('overlayScale').value = String(Math.round((overlay.scale || 1) * 100));
    document.getElementById('overlayX').value = String(overlay.offsetX || 0);
    document.getElementById('overlayY').value = String(overlay.offsetY || 0);
    document.getElementById('overlayOpacityVal').textContent = (overlay.opacity == null ? 45 : overlay.opacity) + '%';
    document.getElementById('overlayScaleVal').textContent = Number(overlay.scale || 1).toFixed(2);
    document.getElementById('overlayXVal').textContent = String(overlay.offsetX || 0);
    document.getElementById('overlayYVal').textContent = String(overlay.offsetY || 0);
  }

  async function openOverlayModal() {
    const overlay = await loadOverlay(state.currentFloor);
    fillOverlayControls(overlay);
    els.overlayModal.classList.remove('hidden');
  }

  async function persistOverlayPatch(patch) {
    overlayCache[state.currentFloor] = await window.RavenReferences.saveOverlay(state.currentFloor, patch);
    fillOverlayControls(overlayCache[state.currentFloor]);
    renderMap();
  }

  function isSplitPinActive(name) {
    const pin = state.pins[name];
    return !!(pin && pin.enabled && pin.roomId);
  }

  function activeSplitPins() {
    return DATA.PARTY_MEMBERS.filter(isSplitPinActive);
  }

  function splitPinsInRoom(roomId) {
    return DATA.PARTY_MEMBERS.filter((name) => isSplitPinActive(name) && state.pins[name].roomId === roomId);
  }

  function refreshOpenDrawer() {
    if (!isPlayer && selectedRoom && els.drawer && !els.drawer.classList.contains('hidden')) {
      renderDrawerSplitPins(selectedRoom);
    }
  }

  function recallSplitPin(name) {
    if (isPlayer || !name || name === 'party' || name === 'strahd') return;
    if (!state.pins[name] || DATA.PARTY_MEMBERS.indexOf(name) === -1) return;
    state.pins[name].enabled = false;
    state.pins[name].roomId = null;
    if (placingPin === name) placingPin = 'party';
    if (selectedSplitPin === name) selectedSplitPin = null;
    if (els.syncStatus) els.syncStatus.textContent = name + ' recalled to the party pin';
    publish();
    refreshOpenDrawer();
  }

  function reuniteAllPins() {
    if (isPlayer) return;
    const names = activeSplitPins();
    if (!names.length) return;
    names.forEach((name) => {
      state.pins[name].enabled = false;
      state.pins[name].roomId = null;
    });
    placingPin = 'party';
    selectedSplitPin = null;
    if (els.syncStatus) els.syncStatus.textContent = 'All split players reunited with the party pin';
    publish();
    refreshOpenDrawer();
  }

  function handlePinClick(pin, ev) {
    const pinType = pin.getAttribute('data-pin-type');
    const pinName = pin.getAttribute('data-pin-name');
    const roomId = pin.getAttribute('data-room-id');
    if (pinType === 'member' && ev.shiftKey) {
      recallSplitPin(pinName);
      return;
    }
    if (placingPin && placingPin !== 'party' && roomId) {
      placeNamedPin(placingPin, roomId);
      return;
    }
    if (pinType === 'member') {
      selectedSplitPin = pinName;
      selectedRoom = roomId;
      renderMap();
      if (roomId) openDrawer(roomId);
      return;
    }
    selectedSplitPin = null;
    if (roomId) {
      selectedRoom = roomId;
      openDrawer(roomId);
      renderMap();
    }
  }

  function makeRecallButton(name, testid) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pin-recall';
    btn.dataset.testid = testid;
    btn.setAttribute('aria-label', 'Recall ' + name + ' to Party');
    btn.title = 'Recall ' + name + ' to Party';
    btn.textContent = '×';
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      recallSplitPin(name);
    });
    return btn;
  }

  function fillPinList(container, testPrefix) {
    if (!container) return;
    container.innerHTML = '';
    const prefix = testPrefix || '';

    const partyBtn = document.createElement('button');
    partyBtn.type = 'button';
    partyBtn.className = 'pin-place' + (placingPin === 'party' ? ' active' : '');
    partyBtn.textContent = 'Party' + (state.pins.party.roomId ? ' · ' + state.pins.party.roomId : '');
    partyBtn.dataset.testid = prefix + 'pinbtn-party';
    partyBtn.addEventListener('click', () => {
      placingPin = 'party';
      els.syncStatus.textContent = 'Party pin follows the current room';
      renderPins();
    });
    container.appendChild(partyBtn);

    DATA.PARTY_MEMBERS.forEach((name) => {
      const row = document.createElement('div');
      row.className = 'pin-row';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pin-place' + (placingPin === name ? ' active' : '');
      btn.textContent = name + (state.pins[name].roomId ? ' · ' + state.pins[name].roomId : '');
      btn.dataset.testid = prefix + 'pinbtn-' + name;
      btn.addEventListener('click', () => {
        state.pins[name].enabled = true;
        placingPin = name;
        els.syncStatus.textContent = 'Click a room to place ' + name;
        if (els.pinsModal) els.pinsModal.classList.add('hidden');
        renderPins();
      });
      row.appendChild(btn);
      if (isSplitPinActive(name)) {
        row.appendChild(makeRecallButton(name, prefix + 'recall-' + name));
      }
      container.appendChild(row);
    });

    if (activeSplitPins().length) {
      const reunite = document.createElement('button');
      reunite.type = 'button';
      reunite.className = 'pin-reunite';
      reunite.dataset.testid = prefix + 'btn-reunite-all';
      reunite.textContent = 'Reunite All';
      reunite.addEventListener('click', () => reuniteAllPins());
      container.appendChild(reunite);
    }
  }

  function renderPins() {
    if (isPlayer) return;
    fillPinList(els.pinList, '');
    fillPinList(els.pinListModal, 'modal-');
    const hasSplits = activeSplitPins().length > 0;
    if (els.btnReuniteAllMap) els.btnReuniteAllMap.classList.toggle('hidden', !hasSplits);
  }

  function renderDrawerSplitPins(roomId) {
    if (!els.drawerSplitPins || !els.drawerSplitPinList) return;
    const names = splitPinsInRoom(roomId);
    els.drawerSplitPinList.innerHTML = '';
    if (!names.length) {
      els.drawerSplitPins.classList.add('hidden');
      return;
    }
    els.drawerSplitPins.classList.remove('hidden');
    names.forEach((name) => {
      const row = document.createElement('div');
      row.className = 'drawer-split-row';
      row.dataset.testid = 'drawer-split-' + name;
      const label = document.createElement('span');
      label.textContent = name;
      row.appendChild(label);
      const recall = makeRecallButton(name, 'drawer-recall-' + name);
      recall.textContent = '× Recall to Party';
      row.appendChild(recall);
      els.drawerSplitPinList.appendChild(row);
    });
  }

  function placeNamedPin(key, roomId) {
    if (key === 'strahd') state.pins.strahd.roomId = roomId;
    else if (state.pins[key]) {
      state.pins[key].roomId = roomId;
      state.pins[key].enabled = true;
    }
    placingPin = 'party';
    selectedSplitPin = key !== 'strahd' && key !== 'party' ? key : null;
    publish();
    if (selectedRoom && !els.drawer.classList.contains('hidden')) renderDrawerSplitPins(selectedRoom);
  }

  function updateSessionUi() {
    if (isPlayer) return;
    const count = window.RavenSession.visitedRoomIds(session).length;
    const meta = session.active
      ? ((session.autoStarted ? 'Auto-started · ' : 'Active · ') + (session.title || window.RavenSession.defaultTitle()))
      : (session.endedAt ? 'Ended · ' + (session.title || '') : 'No active session');
    const titleValue = session.title || window.RavenSession.defaultTitle();
    const titleEl = document.getElementById('sessionTitle');
    const titleMobile = document.getElementById('sessionTitleMobile');
    if (titleEl && document.activeElement !== titleEl) titleEl.value = titleValue;
    if (titleMobile && document.activeElement !== titleMobile) titleMobile.value = titleValue;
    const setText = (id, text) => {
      const node = document.getElementById(id);
      if (node) node.textContent = text;
    };
    setText('sessionMeta', meta);
    setText('sessionMetaMobile', meta);
    setText('sessionCount', 'Rooms visited: ' + count);
    setText('sessionCountMobile', 'Rooms visited: ' + count);
  }

  function currentRecap() {
    return window.RavenSession.buildRecap(session, state.rooms, DATA.ROOM_BY_ID, DATA.FLOORS);
  }

  function renderRecap() {
    const recap = currentRecap();
    const body = document.getElementById('recapBody');
    body.innerHTML = '';
    const heading = document.createElement('p');
    heading.textContent = recap.title + ' · ' + recap.date + ' · ' + recap.roomsVisitedCount + ' rooms';
    body.appendChild(heading);

    const visitHead = document.createElement('h3');
    visitHead.textContent = 'Chronological Rooms Visited';
    body.appendChild(visitHead);
    const visitList = document.createElement('ol');
    visitList.dataset.testid = 'recap-visits';
    recap.visits.forEach((visit) => {
      const li = document.createElement('li');
      li.textContent = window.RavenSession.formatTime(visit.timestamp) + ' · ' + visit.roomId + ' ' +
        visit.roomName + ' (' + visit.floorName + ') — ' + visit.action;
      visitList.appendChild(li);
    });
    if (!recap.visits.length) {
      const li = document.createElement('li');
      li.textContent = 'No rooms logged.';
      visitList.appendChild(li);
    }
    body.appendChild(visitList);

    const notesHead = document.createElement('h3');
    notesHead.textContent = 'Room-by-Room DM Notes';
    body.appendChild(notesHead);
    recap.roomNotes.forEach((row) => {
      const block = document.createElement('div');
      block.className = 'recap-note' + (row.editedDuringSession ? ' edited' : '');
      block.dataset.testid = 'recap-note-' + row.roomId;
      const title = document.createElement('strong');
      title.textContent = row.roomId + ' ' + row.roomName + (row.editedDuringSession ? ' (edited this session)' : '');
      const notes = document.createElement('p');
      notes.textContent = row.notes || 'No notes.';
      block.appendChild(title);
      block.appendChild(notes);
      body.appendChild(block);
    });

    const combatHead = document.createElement('h3');
    combatHead.textContent = 'Combat';
    body.appendChild(combatHead);
    const combatList = document.createElement('ul');
    combatList.dataset.testid = 'recap-combats';
    (recap.combats || []).forEach((fight) => {
      const li = document.createElement('li');
      li.textContent = window.RavenSession.formatTime(fight.timestamp) + ' · ' + (fight.text || 'Combat ended.');
      combatList.appendChild(li);
    });
    if (!recap.combats || !recap.combats.length) {
      const li = document.createElement('li');
      li.textContent = 'No combat logged.';
      combatList.appendChild(li);
    }
    body.appendChild(combatList);

    const encHead = document.createElement('h3');
    encHead.textContent = 'Encounters Rolled';
    body.appendChild(encHead);
    const encList = document.createElement('ul');
    encList.dataset.testid = 'recap-encounters';
    recap.encounters.forEach((enc) => {
      const li = document.createElement('li');
      const summary = window.RavenSession.encounterSummary
        ? window.RavenSession.encounterSummary(enc)
        : enc.text;
      li.textContent = window.RavenSession.formatTime(enc.timestamp) + ' · ' + summary;
      encList.appendChild(li);
    });
    if (!recap.encounters.length) {
      const li = document.createElement('li');
      li.textContent = 'No encounter rolls logged.';
      encList.appendChild(li);
    }
    body.appendChild(encList);
  }

  function openRecap() {
    if (tooltip) tooltip.hide();
    renderRecap();
    document.getElementById('exportStatus').textContent = '';
    els.recapModal.classList.remove('hidden');
    els.sessionModal.classList.add('hidden');
  }

  function startSessionFromUi() {
    const title = (document.getElementById('sessionTitle').value || document.getElementById('sessionTitleMobile').value || '').trim();
    session = window.RavenSession.start(session, title, state.rooms);
    updateSessionUi();
  }

  function endSessionFromUi() {
    session = window.RavenSession.end(session);
    updateSessionUi();
    openRecap();
  }

  async function exportToServer() {
    const recap = currentRecap();
    const markdown = window.RavenSession.toMarkdown(recap);
    const base = window.RavenSession.exportBaseUrl(document.getElementById('syncUrl').value);
    const status = document.getElementById('exportStatus');
    try {
      const res = await fetch(base + '/api/session-export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recap, markdown }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error((data && data.error) || 'Export failed');
      status.textContent = 'Saved ' + data.files.latestJson + ' and ' + data.files.latestMarkdown;
    } catch (err) {
      status.textContent = 'Sync server unavailable. Use Download JSON or Markdown instead.';
    }
  }

  function renderConnectorLegend() {
    const legend = document.getElementById('connectorLegend');
    if (!legend) return;
    legend.innerHTML = '';
    const add = (kind, label) => {
      const item = document.createElement('span');
      item.className = 'legend-item ' + kind;
      item.dataset.testid = 'legend-' + kind;
      const swatch = document.createElement('span');
      swatch.className = 'legend-swatch';
      item.appendChild(swatch);
      item.appendChild(document.createTextNode(label));
      legend.appendChild(item);
    };
    add('normal', 'Passage');
    const secretVisible = !isPlayer || CONNECTORS.ALL.some((c) => c.kind === 'secret' && playerCanSeeConnector(c));
    if (secretVisible) add('secret', 'Secret');
  }

  function renderConnectionList(roomId) {
    const wrap = document.getElementById('connectionList');
    if (!wrap) return;
    wrap.innerHTML = '';
    const links = CONNECTORS.forRoom(roomId);
    if (!links.length) {
      wrap.textContent = 'None noted.';
      return;
    }
    links.forEach((connector) => {
      const otherId = connector.a === roomId ? connector.b : connector.a;
      const other = DATA.ROOM_BY_ID[otherId];
      const discovered = connectorDiscovered(connector.id);
      const row = document.createElement('div');
      row.className = 'connection-row ' + connector.kind + (discovered ? ' discovered' : '');
      row.dataset.testid = 'connection-' + connector.id;
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'connection-pill ' + connector.kind;
      pill.textContent = otherId + (other ? ' ' + other.name : '') + (connector.kind === 'secret' ? ' · Secret' : '') +
        (connector.crossFloor ? ' · Other floor' : '');
      pill.addEventListener('click', () => {
        if (!other) return;
        state.currentFloor = other.floor;
        selectedRoom = other.id;
        loadOverlay(other.floor).then(() => {
          publish();
          openDrawer(other.id);
          panToRoom(other.id);
        });
      });
      const eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'connection-eye';
      eye.dataset.testid = 'toggle-connector-' + connector.id;
      eye.title = discovered ? 'Hide connector from players' : 'Reveal connector to players';
      eye.textContent = discovered ? 'Hide' : 'Reveal';
      eye.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        toggleConnector(connector.id);
      });
      row.appendChild(pill);
      row.appendChild(eye);
      wrap.appendChild(row);
    });
  }

  function gridIsOn() {
    return state.gridOn !== false;
  }

  function applyGridUi() {
    const on = gridIsOn();
    const btn = document.getElementById('btnGridToggle');
    if (btn) {
      btn.classList.toggle('active', on);
      btn.textContent = on ? '5 ft Grid: On' : '5 ft Grid: Off';
    }
    const roomMapsBtn = document.getElementById('btnRoomMaps');
    if (roomMapsBtn) {
      roomMapsBtn.classList.toggle('hidden', isPlayer);
      roomMapsBtn.classList.toggle('active', !!state.showRoomMaps);
      roomMapsBtn.textContent = state.showRoomMaps ? 'Room Maps: On' : 'Room Maps: Off';
    }
    if (els.app) els.app.classList.toggle('room-maps-on', shouldEmbedRoomMaps());
    if (battleUi && battleUi.applyGrid) battleUi.applyGrid(on);
  }

  function setGridOn(on, options) {
    state.gridOn = !!on;
    persist();
    applyGridUi();
    renderMap();
    if (!isPlayer && selectedRoom && battleUi) battleUi.fillPreview(selectedRoom);
    if (!(options && options.remote) && sync) {
      if (!isPlayer) sync.publish(playerPayload());
      else sync.publishMessage({ type: 'grid', payload: { gridOn: state.gridOn } });
    }
  }

  function applyRemoteGrid(payload) {
    if (!payload) return;
    state.gridOn = payload.gridOn !== false;
    persist();
    applyGridUi();
    renderMap();
    if (!isPlayer && sync) sync.publish(playerPayload());
  }

  function toggleRoomMaps() {
    if (isPlayer) return;
    state.showRoomMaps = !state.showRoomMaps;
    persist();
    applyGridUi();
    renderMap();
  }

  function render() {
    renderFloors();
    renderMap();
    renderConnectorLegend();
    renderPins();
    updateSessionUi();
    applyGridUi();
    if (combatUi) combatUi.render();
    if (!isPlayer && selectedRoom && !els.drawer.classList.contains('hidden')) {
      document.getElementById('drawerStatus').textContent = roomStatus(selectedRoom);
      renderDrawerSplitPins(selectedRoom);
    }
  }

  function setupPanZoom() {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pinchStart = 0;
    let startScale = 1;

    els.viewport.addEventListener('pointerdown', (ev) => {
      dragging = true;
      mapDragged = false;
      lastX = ev.clientX;
      lastY = ev.clientY;
    });
    els.viewport.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      const dx = ev.clientX - lastX;
      const dy = ev.clientY - lastY;
      if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
      mapDragged = true;
      const rect = els.viewport.getBoundingClientRect();
      const vb = currentViewBox();
      view.x -= dx * (vb.w / rect.width);
      view.y -= dy * (vb.h / rect.height);
      lastX = ev.clientX;
      lastY = ev.clientY;
      applyViewTransform();
      if (tooltip) tooltip.hide();
    });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointercancel', () => { dragging = false; });
    els.viewport.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      const next = Math.min(3.5, Math.max(0.5, view.scale * (ev.deltaY < 0 ? 1.08 : 0.92)));
      view.scale = next;
      applyViewTransform();
    }, { passive: false });

    els.viewport.addEventListener('touchstart', (ev) => {
      if (ev.touches.length === 2) {
        pinchStart = Math.hypot(
          ev.touches[0].clientX - ev.touches[1].clientX,
          ev.touches[0].clientY - ev.touches[1].clientY
        );
        startScale = view.scale;
      }
    }, { passive: true });
    els.viewport.addEventListener('touchmove', (ev) => {
      if (ev.touches.length === 2 && pinchStart) {
        const dist = Math.hypot(
          ev.touches[0].clientX - ev.touches[1].clientX,
          ev.touches[0].clientY - ev.touches[1].clientY
        );
        view.scale = Math.min(3.5, Math.max(0.5, startScale * (dist / pinchStart)));
        applyViewTransform();
      }
    }, { passive: true });

    document.getElementById('zoomIn').addEventListener('click', () => { view.scale = Math.min(3.5, view.scale * 1.15); applyViewTransform(); });
    document.getElementById('zoomOut').addEventListener('click', () => { view.scale = Math.max(0.5, view.scale / 1.15); applyViewTransform(); });
    document.getElementById('zoomReset').addEventListener('click', resetView);
  }

  function encodeSave() {
    return SAVE_PREFIX + btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  }

  function decodeSave(code) {
    const trimmed = String(code || '').trim();
    if (!trimmed.startsWith(SAVE_PREFIX)) throw new Error('Save code must start with RAVENMAP1:');
    return mergeState(JSON.parse(decodeURIComponent(escape(atob(trimmed.slice(SAVE_PREFIX.length))))));
  }

  function randomCode() {
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    let out = '';
    for (let i = 0; i < 4; i++) out += letters[Math.floor(Math.random() * letters.length)];
    return out;
  }

  function hostSession() {
    const code = randomCode();
    const syncUrl = document.getElementById('syncUrl').value.trim() || ('ws://' + location.hostname + ':8787');
    document.getElementById('syncUrl').value = syncUrl;
    const playerUrl = location.origin + location.pathname + '?mode=player&sync=' + encodeURIComponent(syncUrl) + '&room=' + code;
    document.getElementById('roomCode').textContent = code;
    document.getElementById('playerUrl').textContent = playerUrl;
    try {
      window.RavenQR.draw(document.getElementById('qrCanvas'), playerUrl, 4);
    } catch (err) {
      els.syncStatus.textContent = 'QR unavailable; use the player URL.';
    }
    els.hostModal.classList.remove('hidden');
    if (sync) sync.host(syncUrl, code);
    els.syncStatus.textContent = 'Hosting room ' + code;
  }

  function bindReferenceUi() {
    document.getElementById('btnOverlay').addEventListener('click', openOverlayModal);
    document.getElementById('btnCloseOverlay').addEventListener('click', () => els.overlayModal.classList.add('hidden'));
    document.getElementById('overlayInput').addEventListener('change', async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      overlayCache[state.currentFloor] = await window.RavenReferences.setOverlayImage(state.currentFloor, file);
      fillOverlayControls(overlayCache[state.currentFloor]);
      renderMap();
    });
    document.getElementById('overlayVisible').addEventListener('change', (ev) => {
      persistOverlayPatch({ visible: ev.target.checked });
    });
    document.getElementById('overlayOpacity').addEventListener('input', (ev) => {
      persistOverlayPatch({ opacity: Number(ev.target.value) });
    });
    document.getElementById('overlayScale').addEventListener('input', (ev) => {
      persistOverlayPatch({ scale: Number(ev.target.value) / 100 });
    });
    document.getElementById('overlayX').addEventListener('input', (ev) => {
      persistOverlayPatch({ offsetX: Number(ev.target.value) });
    });
    document.getElementById('overlayY').addEventListener('input', (ev) => {
      persistOverlayPatch({ offsetY: Number(ev.target.value) });
    });
    document.getElementById('btnOverlayReset').addEventListener('click', () => {
      persistOverlayPatch({ visible: true, opacity: 45, scale: 1, offsetX: 0, offsetY: 0 });
    });
    document.getElementById('btnOverlayRemove').addEventListener('click', async () => {
      overlayCache[state.currentFloor] = await window.RavenReferences.removeOverlay(state.currentFloor);
      fillOverlayControls(overlayCache[state.currentFloor]);
      document.getElementById('overlayInput').value = '';
      renderMap();
    });

    const drop = document.getElementById('roomImageDrop');
    const input = document.getElementById('roomImageInput');
    input.addEventListener('change', () => addRoomFiles(input.files));
    drop.addEventListener('dragover', (ev) => { ev.preventDefault(); });
    drop.addEventListener('drop', (ev) => {
      ev.preventDefault();
      addRoomFiles(ev.dataTransfer && ev.dataTransfer.files);
    });
    document.addEventListener('paste', (ev) => {
      if (isPlayer || els.drawer.classList.contains('hidden')) return;
      const items = ev.clipboardData && ev.clipboardData.items;
      if (!items) return;
      const files = [];
      Array.from(items).forEach((item) => {
        if (item.type && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) files.push(file);
        }
      });
      if (files.length) addRoomFiles(files);
    });
    document.getElementById('lightboxClose').addEventListener('click', () => els.lightbox.classList.add('hidden'));
    els.lightbox.addEventListener('click', (ev) => {
      if (ev.target === els.lightbox) els.lightbox.classList.add('hidden');
    });
  }

  function bindSessionUi() {
    document.getElementById('btnSession').addEventListener('click', () => {
      updateSessionUi();
      els.sessionModal.classList.remove('hidden');
    });
    document.getElementById('btnCloseSession').addEventListener('click', () => els.sessionModal.classList.add('hidden'));
    document.getElementById('btnStartSession').addEventListener('click', startSessionFromUi);
    document.getElementById('btnEndSession').addEventListener('click', endSessionFromUi);
    document.getElementById('btnOpenRecap').addEventListener('click', openRecap);
    document.getElementById('btnStartSessionMobile').addEventListener('click', startSessionFromUi);
    document.getElementById('btnEndSessionMobile').addEventListener('click', endSessionFromUi);
    document.getElementById('btnOpenRecapMobile').addEventListener('click', openRecap);
    document.getElementById('sessionTitle').addEventListener('change', (ev) => {
      session.title = ev.target.value.trim() || window.RavenSession.defaultTitle();
      window.RavenSession.save(session);
      updateSessionUi();
    });
    document.getElementById('sessionTitleMobile').addEventListener('change', (ev) => {
      session.title = ev.target.value.trim() || window.RavenSession.defaultTitle();
      window.RavenSession.save(session);
      updateSessionUi();
    });
    document.getElementById('btnCloseRecap').addEventListener('click', () => els.recapModal.classList.add('hidden'));
    document.getElementById('btnExportServer').addEventListener('click', exportToServer);
    document.getElementById('btnCopyMarkdown').addEventListener('click', async () => {
      const markdown = window.RavenSession.toMarkdown(currentRecap());
      try {
        await navigator.clipboard.writeText(markdown);
        document.getElementById('exportStatus').textContent = 'Markdown copied for Google Docs.';
      } catch (err) {
        document.getElementById('exportStatus').textContent = 'Clipboard unavailable. Download Markdown instead.';
      }
    });
    document.getElementById('btnDownloadJson').addEventListener('click', () => {
      const recap = currentRecap();
      window.RavenSession.download(
        'session-' + recap.date + '.json',
        JSON.stringify(recap, null, 2),
        'application/json'
      );
    });
    document.getElementById('btnDownloadMd').addEventListener('click', () => {
      const recap = currentRecap();
      window.RavenSession.download(
        'session-' + recap.date + '.md',
        window.RavenSession.toMarkdown(recap),
        'text/markdown'
      );
    });
  }

  function bindDm() {
    document.getElementById('btnSetCurrent').addEventListener('click', () => selectedRoom && setCurrent(selectedRoom));
    document.getElementById('btnToggleExplored').addEventListener('click', () => {
      if (!selectedRoom) return;
      if (roomStatus(selectedRoom) === 'explored') hideRoom(selectedRoom);
      else setExplored(selectedRoom);
      openDrawer(selectedRoom);
    });
    document.getElementById('btnHideRoom').addEventListener('click', () => selectedRoom && hideRoom(selectedRoom));
    document.getElementById('drawerClose').addEventListener('click', () => els.drawer.classList.add('hidden'));
    document.getElementById('roomNotes').addEventListener('input', (ev) => {
      if (!selectedRoom) return;
      state.rooms[selectedRoom].notes = ev.target.value;
      persist();
      session = window.RavenSession.logNoteEdit(session, state.rooms, selectedRoom, ev.target.value);
      updateSessionUi();
    });
    document.getElementById('btnPlaceStrahd').addEventListener('click', () => {
      if (!selectedRoom) return;
      state.pins.strahd.roomId = selectedRoom;
      publish();
    });
    document.getElementById('btnClearStrahd').addEventListener('click', () => {
      state.pins.strahd.roomId = null;
      publish();
    });
    document.getElementById('btnPins').addEventListener('click', () => {
      renderPins();
      els.pinsModal.classList.remove('hidden');
    });
    document.getElementById('btnClosePins').addEventListener('click', () => {
      els.pinsModal.classList.add('hidden');
    });
    if (els.btnReuniteAllMap) {
      els.btnReuniteAllMap.addEventListener('click', () => reuniteAllPins());
    }
    els.map.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const chip = ev.target.closest && ev.target.closest('[data-recall-pin]');
      if (!chip) return;
      ev.preventDefault();
      recallSplitPin(chip.getAttribute('data-recall-pin'));
    });
    document.getElementById('btnHost').addEventListener('click', hostSession);
    document.getElementById('btnCloseHost').addEventListener('click', () => els.hostModal.classList.add('hidden'));
    document.getElementById('btnCopyUrl').addEventListener('click', async () => {
      const url = document.getElementById('playerUrl').textContent;
      try { await navigator.clipboard.writeText(url); } catch (e) {}
    });
    document.getElementById('btnPlayerPreview').addEventListener('click', () => {
      window.open(location.pathname + '?mode=player', 'ravenloft-player');
    });
    document.getElementById('btnSave').addEventListener('click', () => {
      document.getElementById('saveCode').value = encodeSave();
    });
    document.getElementById('btnRestore').addEventListener('click', () => {
      try {
        state = decodeSave(document.getElementById('saveCode').value);
        persist();
        publish();
      } catch (err) {
        els.syncStatus.textContent = err.message;
      }
    });
    document.getElementById('btnReset').addEventListener('click', () => {
      if (!confirm('Reset Castle fog, pins, and revealed secrets? Room notes are kept.')) return;
      const notes = {};
      Object.keys(state.rooms).forEach((id) => { notes[id] = state.rooms[id].notes; });
      const gridOn = state.gridOn !== false;
      const showRoomMaps = !!state.showRoomMaps;
      state = defaultState();
      state.gridOn = gridOn;
      state.showRoomMaps = showRoomMaps;
      Object.keys(notes).forEach((id) => { state.rooms[id].notes = notes[id]; });
      selectedRoom = null;
      els.drawer.classList.add('hidden');
      publish();
    });
    document.getElementById('btnEncounter').addEventListener('click', () => {
      if (tooltip) tooltip.hide();
      els.encounterModal.classList.remove('hidden');
    });
    document.getElementById('btnCloseEncounter').addEventListener('click', () => els.encounterModal.classList.add('hidden'));
    document.getElementById('btnRollEncounter').addEventListener('click', rollEncounter);
    bindReferenceUi();
    bindSessionUi();
  }

  function commitCombat(next) {
    state.combat = window.RavenCombat.mergeCombat(next);
    publish();
  }

  function renderEncounterResult(result) {
    const box = document.getElementById('encounterResult');
    box.replaceChildren();
    const rolls = document.createElement('p');
    rolls.className = 'encounter-rolls';
    rolls.dataset.testid = 'encounter-rolls';
    if (!result.triggered) {
      rolls.textContent = 'd20 = ' + result.d20;
      const none = document.createElement('p');
      none.className = 'encounter-none';
      none.dataset.testid = 'encounter-count';
      none.textContent = 'No random encounter.';
      box.appendChild(rolls);
      box.appendChild(none);
      if (combatUi) combatUi.setLastEncounter(result);
      return;
    }
    rolls.textContent = 'd20 = ' + result.d20 + ' · d12+d8 = ' + result.d12 + '+' + result.d8 + ' = ' + result.total;
    const count = document.createElement('p');
    count.className = 'encounter-count';
    count.dataset.testid = 'encounter-count';
    count.textContent = result.resolved || result.formula || 'Unknown';
    box.appendChild(rolls);
    box.appendChild(count);
    if (result.breakdown) {
      const breakdown = document.createElement('p');
      breakdown.className = 'encounter-breakdown';
      breakdown.dataset.testid = 'encounter-breakdown';
      breakdown.textContent = result.breakdown;
      box.appendChild(breakdown);
    }
    if (combatUi) combatUi.setLastEncounter(result);
  }

  function rollEncounter() {
    const dice = window.RavenDice;
    const d20 = dice.rollDie(20);
    if (d20 < 18) {
      const text = dice.formatEncounterText({ d20, triggered: false });
      lastEncounterResult = { d20, triggered: false };
      renderEncounterResult(lastEncounterResult);
      session = window.RavenSession.logEncounter(session, state.rooms, { d20, text, triggered: false });
      updateSessionUi();
      return;
    }
    const d12 = dice.rollDie(12);
    const d8 = dice.rollDie(8);
    const total = d12 + d8;
    const row = DATA.ENCOUNTER_TABLE.find((r) => total >= r.min && total <= r.max);
    const resolved = dice.resolveEncounter(row ? row.text : 'Unknown');
    const text = dice.formatEncounterText({
      d20, d12, d8, total, triggered: true,
      resolved: resolved.resolved,
      breakdown: resolved.breakdown,
    });
    lastEncounterResult = {
      d20, d12, d8, total, triggered: true,
      formula: resolved.formula,
      resolved: resolved.resolved,
      breakdown: resolved.breakdown,
      enemyCount: resolved.enemyCount,
    };
    renderEncounterResult(lastEncounterResult);
    session = window.RavenSession.logEncounter(session, state.rooms, {
      d20, d12, d8, total, text, triggered: true,
      formula: resolved.formula,
      resolved: resolved.resolved,
      enemyCount: resolved.enemyCount,
      breakdown: resolved.breakdown,
      countRolls: resolved.rolls,
    });
    updateSessionUi();
  }

  async function init() {
    if (isPlayer) {
      els.app.classList.remove('dm-mode');
      els.app.classList.add('player-mode');
      els.playerHeader.classList.remove('hidden');
      els.subtitle.textContent = 'Player Display';
      document.title = 'Castle Ravenloft · Player Map';
    }

    tooltip = window.RavenTooltips.createTooltip({
      isPlayer,
      getPayload: tooltipPayload,
    });
    tooltip.bind(els.viewport);

    battleUi = window.RavenBattleMapUi.createUi({
      isPlayer,
      getSync: () => sync,
      getGridOn: gridIsOn,
      onGridToggle: (on) => setGridOn(on),
      onStatus: (msg) => { if (els.syncStatus) els.syncStatus.textContent = msg; },
    });

    combatUi = window.RavenCombatUi.createUi({
      isPlayer,
      getCombat: () => state.combat,
      commit: commitCombat,
      getPartyNames: () => DATA.PARTY_MEMBERS.slice(),
      onEndCombat: (summary) => {
        session = window.RavenSession.logCombat(session, state.rooms, summary);
        updateSessionUi();
      },
    });

    setupPanZoom();
    if (!isPlayer) bindDm();

    const gridToggle = document.getElementById('btnGridToggle');
    if (gridToggle) {
      gridToggle.addEventListener('click', () => setGridOn(!gridIsOn()));
    }
    const roomMapsBtn = document.getElementById('btnRoomMaps');
    if (roomMapsBtn) {
      roomMapsBtn.addEventListener('click', toggleRoomMaps);
    }

    document.getElementById('btnCloseHandout').addEventListener('click', () => {
      els.handoutModal.classList.add('hidden');
    });

    sync = window.RavenSync.createSync({
      role: isPlayer ? 'player' : 'dm',
      room: params.get('room') || '',
      wsUrl: params.get('sync') || '',
      getState: playerPayload,
      onState: applyRemote,
      onHandout: applyHandout,
      onBattleMap: (msg) => { if (battleUi) battleUi.applyPlayerBattleMap(msg); },
      onGrid: applyRemoteGrid,
      onStatus: (msg) => { if (els.syncStatus) els.syncStatus.textContent = msg; },
    });

    if (isPlayer && els.followDm) {
      els.followDm.addEventListener('change', () => {
        state.followDm = els.followDm.checked;
      });
    }

    if (!isPlayer) {
      await refreshImageIndex();
      await loadOverlay(state.currentFloor);
      if (!document.getElementById('sessionTitle').value) {
        document.getElementById('sessionTitle').value = session.title || window.RavenSession.defaultTitle();
      }
    }

    render();
    if (!isPlayer) sync.publish(playerPayload());
  }

  window.RAVEN_APP = {
    getState: () => state,
    getSession: () => session,
    cycleRoom,
    setCurrent,
    jumpStair,
    playerPayload,
    tooltipPayload,
    toggleConnector,
    setConnectorDiscovered,
    battleUi: () => battleUi,
    recallSplitPin,
    reuniteAllPins,
    commitCombat,
  };

  init();
})();

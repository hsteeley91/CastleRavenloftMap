/* Drawer preview, full-screen viewer, and player-safe battle-map display. */
(function (global) {
  const ZOOM_MIN = 0.5;
  const ZOOM_MAX = 2.5;

  function createUi(options) {
    const isPlayer = !!options.isPlayer;
    const getSync = options.getSync || function () { return null; };
    const onStatus = options.onStatus || function () {};
    const getGridOn = options.getGridOn || function () { return true; };
    const onGridToggle = options.onGridToggle || function () {};
    const registry = global.RAVENLOFT_BATTLE_MAPS || global.RAVEN_BATTLE_MAPS;
    const renderer = global.RavenBattleMapRenderer;

    const previewCard = document.getElementById('battleMapCard');
    const previewHost = document.getElementById('battleMapPreview');
    const modal = document.getElementById('battleMapModal');
    const stage = document.getElementById('battleMapStage');
    const canvas = document.getElementById('battleMapCanvas');
    const playerModal = document.getElementById('playerBattleMapModal');
    const playerHost = document.getElementById('playerBattleMapHost');
    const layerDmBtn = document.getElementById('btnBattleLayerDm');
    const layerPlayerBtn = document.getElementById('btnBattleLayerPlayer');
    const gridBtn = document.getElementById('btnBattleGrid');
    const playerGridBtn = document.getElementById('btnPlayerBattleGrid');
    const zoomLabel = document.getElementById('battleZoomLabel');

    let currentRoomId = null;
    let currentSvg = null;
    let playerRoomId = null;
    let layer = 'dm';
    let gridOn = getGridOn();
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    function hasMap(roomId) {
      return !!(registry && registry.has(roomId));
    }

    function renderInto(host, roomId, renderLayer, showGrid) {
      if (!host || !registry || !renderer) return null;
      const spec = registry.get(roomId);
      host.innerHTML = '';
      if (!spec) return null;
      const svg = renderer.render(spec, { layer: renderLayer, grid: showGrid });
      svg.setAttribute('data-testid', host === previewHost ? 'battle-map-preview-svg' : 'battle-map-svg');
      host.appendChild(svg);
      return svg;
    }

    function applyTransform() {
      if (!canvas) return;
      canvas.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')';
      if (zoomLabel) zoomLabel.textContent = Math.round(zoom * 100) + '%';
    }

    function resetView() {
      zoom = 1;
      panX = 0;
      panY = 0;
      applyTransform();
    }

    function fitView() {
      if (!stage || !currentSvg) {
        resetView();
        return;
      }
      const stageRect = stage.getBoundingClientRect();
      const svgW = Number(currentSvg.getAttribute('width')) || 800;
      const svgH = Number(currentSvg.getAttribute('height')) || 800;
      const pad = 28;
      const scale = Math.min((stageRect.width - pad) / svgW, (stageRect.height - pad) / svgH);
      zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, scale));
      panX = Math.max(8, (stageRect.width - svgW * zoom) / 2);
      panY = Math.max(8, (stageRect.height - svgH * zoom) / 2);
      applyTransform();
    }

    function refreshViewer() {
      if (!currentRoomId) return;
      currentSvg = renderInto(canvas, currentRoomId, layer, gridOn);
      if (currentSvg) currentSvg.setAttribute('data-testid', 'battle-map-svg');
    }

    function setLayer(next) {
      layer = next === 'player' ? 'player' : 'dm';
      refreshViewer();
      if (layerDmBtn) layerDmBtn.classList.toggle('active', layer === 'dm');
      if (layerPlayerBtn) layerPlayerBtn.classList.toggle('active', layer === 'player');
      if (modal) modal.setAttribute('data-layer', layer);
    }

    function gridLabel(on) {
      return on ? '5 ft Grid: On' : '5 ft Grid: Off';
    }

    function syncGridButtons() {
      if (gridBtn) {
        gridBtn.classList.toggle('active', gridOn);
        gridBtn.textContent = gridLabel(gridOn);
      }
      if (playerGridBtn) {
        playerGridBtn.classList.toggle('active', gridOn);
        playerGridBtn.textContent = gridLabel(gridOn);
      }
    }

    function applyGridToSvg(svg) {
      if (!svg || !renderer) return;
      renderer.setGrid(svg, gridOn);
    }

    function setGrid(on, fromRemote) {
      gridOn = !!on;
      if (!isPlayer) refreshViewer();
      else if (playerHost) {
        const svg = playerHost.querySelector('svg');
        applyGridToSvg(svg);
      }
      syncGridButtons();
      if (!fromRemote) onGridToggle(gridOn);
    }

    function applyGrid(on) {
      setGrid(on, true);
    }

    function fillPreview(roomId) {
      if (!previewCard || !previewHost) return;
      if (isPlayer || !hasMap(roomId)) {
        previewCard.classList.add('hidden');
        previewHost.innerHTML = '';
        return;
      }
      previewCard.classList.remove('hidden');
      renderInto(previewHost, roomId, 'dm', getGridOn());
    }

    function openViewer(roomId) {
      if (isPlayer || !hasMap(roomId) || !modal) return;
      currentRoomId = roomId;
      gridOn = getGridOn();
      const spec = registry.get(roomId);
      document.getElementById('battleMapModalTitle').textContent = spec.id + ' · ' + spec.name;
      refreshViewer();
      if (layerDmBtn) layerDmBtn.classList.toggle('active', layer === 'dm');
      if (layerPlayerBtn) layerPlayerBtn.classList.toggle('active', layer === 'player');
      if (modal) modal.setAttribute('data-layer', layer);
      syncGridButtons();
      modal.classList.remove('hidden');
      modal.setAttribute('data-room-id', roomId);
      fitView();
    }

    function closeViewer() {
      if (modal) modal.classList.add('hidden');
    }

    function downloadSvg() {
      if (!currentRoomId || !renderer || !registry) return;
      const spec = registry.get(currentRoomId);
      const svg = renderer.render(spec, { layer, grid: gridOn });
      const blob = new Blob([renderer.serialize(svg)], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = spec.id + '-' + spec.name.replace(/[^\w]+/g, '-').toLowerCase() + '-battle-map.svg';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    function showToPlayers() {
      if (!currentRoomId || !registry || !renderer) return;
      const spec = registry.get(currentRoomId);
      const svg = renderer.render(spec, { layer: 'player', grid: getGridOn() });
      renderer.setLayer(svg, 'player');
      const payload = {
        roomId: spec.id,
        name: spec.name,
        svg: renderer.serialize(svg),
        shownAt: new Date().toISOString(),
      };
      const sync = getSync();
      if (sync) sync.publishMessage({ type: 'battle-map', payload });
      onStatus('Player-safe battle map sent');
    }

    function showPlayerSvg(roomId, name, svgMarkup) {
      if (!playerModal || !playerHost) return;
      playerRoomId = roomId || null;
      gridOn = getGridOn();
      playerHost.innerHTML = String(svgMarkup || '').replace(/^<\?xml[^>]*>\s*/i, '');
      const svg = playerHost.querySelector('svg');
      if (svg) {
        svg.setAttribute('data-testid', 'player-battle-map-svg');
        svg.removeAttribute('width');
        svg.removeAttribute('height');
        const dm = svg.querySelector('.bm-dm-layer');
        if (dm) dm.setAttribute('visibility', 'hidden');
        applyGridToSvg(svg);
      }
      const title = document.getElementById('playerBattleMapTitle');
      if (title) title.textContent = (roomId || '') + ' · ' + (name || 'Battle Map');
      syncGridButtons();
      playerModal.classList.remove('hidden');
    }

    function openPlayerViewer(roomId) {
      if (!isPlayer || !hasMap(roomId) || !registry || !renderer) return;
      const spec = registry.get(roomId);
      const svg = renderer.render(spec, { layer: 'player', grid: getGridOn() });
      renderer.setLayer(svg, 'player');
      showPlayerSvg(spec.id, spec.name, renderer.serialize(svg));
    }

    function applyPlayerBattleMap(msg) {
      if (!isPlayer || !playerModal || !playerHost) return;
      if (!msg || msg.type === 'battle-map-clear') {
        playerModal.classList.add('hidden');
        playerHost.innerHTML = '';
        playerRoomId = null;
        return;
      }
      const payload = msg.payload || {};
      if (!payload.svg) return;
      showPlayerSvg(payload.roomId, payload.name, payload.svg);
    }

    function bindViewerControls() {
      if (!modal) return;
      document.getElementById('btnCloseBattleMap').addEventListener('click', closeViewer);
      document.getElementById('btnBattleZoomIn').addEventListener('click', () => {
        zoom = Math.min(ZOOM_MAX, zoom * 1.15);
        applyTransform();
      });
      document.getElementById('btnBattleZoomOut').addEventListener('click', () => {
        zoom = Math.max(ZOOM_MIN, zoom / 1.15);
        applyTransform();
      });
      document.getElementById('btnBattleZoomReset').addEventListener('click', fitView);
      layerDmBtn.addEventListener('click', () => setLayer('dm'));
      layerPlayerBtn.addEventListener('click', () => setLayer('player'));
      gridBtn.addEventListener('click', () => setGrid(!gridOn));
      document.getElementById('btnShowBattleMap').addEventListener('click', showToPlayers);
      document.getElementById('btnDownloadBattleSvg').addEventListener('click', downloadSvg);

      stage.addEventListener('pointerdown', (ev) => {
        dragging = true;
        lastX = ev.clientX;
        lastY = ev.clientY;
        stage.setPointerCapture(ev.pointerId);
      });
      stage.addEventListener('pointermove', (ev) => {
        if (!dragging) return;
        panX += ev.clientX - lastX;
        panY += ev.clientY - lastY;
        lastX = ev.clientX;
        lastY = ev.clientY;
        applyTransform();
      });
      const endDrag = () => { dragging = false; };
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);
      stage.addEventListener('wheel', (ev) => {
        ev.preventDefault();
        const next = ev.deltaY < 0 ? zoom * 1.08 : zoom / 1.08;
        zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
        applyTransform();
      }, { passive: false });

      if (previewHost) {
        previewHost.addEventListener('click', () => {
          const roomId = previewCard && previewCard.getAttribute('data-room-id');
          if (roomId) openViewer(roomId);
        });
      }
      const openBtn = document.getElementById('btnOpenBattleMap');
      if (openBtn) {
        openBtn.addEventListener('click', () => {
          const roomId = previewCard && previewCard.getAttribute('data-room-id');
          if (roomId) openViewer(roomId);
        });
      }
    }

    function bindPlayer() {
      const close = document.getElementById('btnClosePlayerBattleMap');
      if (close) {
        close.addEventListener('click', () => {
          playerModal.classList.add('hidden');
        });
      }
      if (playerGridBtn) {
        playerGridBtn.addEventListener('click', () => setGrid(!gridOn));
      }
    }

    if (!isPlayer) bindViewerControls();
    else bindPlayer();

    return {
      hasMap,
      fillPreview(roomId) {
        if (previewCard) previewCard.setAttribute('data-room-id', roomId || '');
        fillPreview(roomId);
      },
      openViewer,
      openPlayerViewer,
      closeViewer,
      applyPlayerBattleMap,
      applyGrid,
      getGridOn() { return gridOn; },
      decorateRoomNode(node, roomId) {
        if (!node || !hasMap(roomId)) return;
        node.setAttribute('data-has-battle-map', '1');
      },
    };
  }

  global.RavenBattleMapUi = { createUi };
})(window);

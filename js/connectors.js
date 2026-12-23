/* Room-to-room connector graph and clean edge routing for the castle floor plans. */
(function (global) {
  const DATA = global.CASTLE_DATA;
  const MAPS = global.CASTLE_MAPS;

  const EXPLICIT = [
    { a: 'K81', b: 'K82', kind: 'secret', via: 'trapdoor', secretIds: [] },
  ];

  function roomNum(id) {
    return Number(String(id).replace(/\D/g, '')) || 0;
  }

  function orderedPair(a, b) {
    const na = roomNum(a);
    const nb = roomNum(b);
    if (na !== nb) return na < nb ? [a, b] : [b, a];
    return a < b ? [a, b] : [b, a];
  }

  function connectorId(a, b, kind) {
    const pair = orderedPair(a, b);
    return kind === 'secret'
      ? 'conn-' + pair[0] + '-' + pair[1] + '-secret'
      : 'conn-' + pair[0] + '-' + pair[1];
  }

  function sameFloor(a, b) {
    const ra = DATA.ROOM_BY_ID[a];
    const rb = DATA.ROOM_BY_ID[b];
    return !!(ra && rb && ra.floor === rb.floor);
  }

  function addLink(bucket, a, b, kind, extra) {
    if (!a || !b || a === b) return;
    if (!DATA.ROOM_BY_ID[a] || !DATA.ROOM_BY_ID[b]) return;
    const id = connectorId(a, b, kind);
    if (!bucket[id]) {
      const pair = orderedPair(a, b);
      bucket[id] = {
        id,
        a: pair[0],
        b: pair[1],
        kind,
        floor: sameFloor(a, b) ? DATA.ROOM_BY_ID[a].floor : null,
        crossFloor: !sameFloor(a, b),
        via: (extra && extra.via) || (kind === 'secret' ? 'secret' : 'passage'),
        secretIds: [],
      };
    }
    if (extra && extra.via && bucket[id].via === 'passage') bucket[id].via = extra.via;
    if (extra && extra.secretId && bucket[id].secretIds.indexOf(extra.secretId) === -1) {
      bucket[id].secretIds.push(extra.secretId);
    }
  }

  function buildGraph() {
    const bucket = {};
    DATA.ROOMS.forEach((room) => {
      (room.exits || []).forEach((dest) => addLink(bucket, room.id, dest, 'normal', { via: 'passage' }));
      (room.stairs || []).forEach((stair) => {
        if (stair.destRoom && sameFloor(room.id, stair.destRoom)) {
          addLink(bucket, room.id, stair.destRoom, 'normal', { via: 'stair' });
        }
      });
      (room.secretDoors || []).forEach((sd) => {
        if (sd.to) addLink(bucket, room.id, sd.to, 'secret', { via: 'secret', secretId: sd.id });
      });
    });
    EXPLICIT.forEach((row) => addLink(bucket, row.a, row.b, row.kind, row));
    return Object.keys(bucket).sort().map((id) => bucket[id]);
  }

  const ALL = buildGraph();
  const BY_ID = Object.fromEntries(ALL.map((c) => [c.id, c]));

  function forFloor(floorId) {
    return ALL.filter((c) => !c.crossFloor && c.floor === floorId);
  }

  function forRoom(roomId) {
    return ALL.filter((c) => c.a === roomId || c.b === roomId);
  }

  function bySecretId(secretId) {
    return ALL.filter((c) => c.secretIds.indexOf(secretId) !== -1);
  }

  function shapesFor(layout, roomId) {
    return (layout.rooms || []).filter((shape) => shape.id === roomId);
  }

  function centerOf(shape) {
    return MAPS.centerOf(shape);
  }

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function closestOnShape(shape, px, py) {
    if (shape.shape === 'tower') {
      const dx = px - shape.cx;
      const dy = py - shape.cy;
      const len = Math.hypot(dx, dy) || 1;
      return { x: shape.cx + (dx / len) * shape.r, y: shape.cy + (dy / len) * shape.r };
    }
    const insideX = px >= shape.x && px <= shape.x + shape.w;
    const insideY = py >= shape.y && py <= shape.y + shape.h;
    if (insideX && insideY) {
      const left = px - shape.x;
      const right = shape.x + shape.w - px;
      const top = py - shape.y;
      const bottom = shape.y + shape.h - py;
      const m = Math.min(left, right, top, bottom);
      if (m === left) return { x: shape.x, y: py };
      if (m === right) return { x: shape.x + shape.w, y: py };
      if (m === top) return { x: px, y: shape.y };
      return { x: px, y: shape.y + shape.h };
    }
    return {
      x: clamp(px, shape.x, shape.x + shape.w),
      y: clamp(py, shape.y, shape.y + shape.h),
    };
  }

  function closestEdgePoints(shapeA, shapeB) {
    const ca = centerOf(shapeA);
    const cb = centerOf(shapeB);
    let pa = closestOnShape(shapeA, cb.x, cb.y);
    let pb = closestOnShape(shapeB, ca.x, ca.y);
    pa = closestOnShape(shapeA, pb.x, pb.y);
    pb = closestOnShape(shapeB, pa.x, pa.y);
    pa = closestOnShape(shapeA, pb.x, pb.y);
    pb = closestOnShape(shapeB, pa.x, pa.y);
    return { a: pa, b: pb, dist: Math.hypot(pb.x - pa.x, pb.y - pa.y) };
  }

  function inflate(shape, pad) {
    if (shape.shape === 'tower') {
      return { shape: 'tower', cx: shape.cx, cy: shape.cy, r: shape.r + pad, id: shape.id };
    }
    return {
      shape: 'rect',
      id: shape.id,
      x: shape.x - pad,
      y: shape.y - pad,
      w: shape.w + pad * 2,
      h: shape.h + pad * 2,
    };
  }

  function pointInShape(shape, x, y) {
    if (shape.shape === 'tower') {
      return Math.hypot(x - shape.cx, y - shape.cy) <= shape.r;
    }
    return x >= shape.x && x <= shape.x + shape.w && y >= shape.y && y <= shape.y + shape.h;
  }

  function segmentHitsShape(x1, y1, x2, y2, shape) {
    const steps = Math.max(8, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 6));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = x1 + (x2 - x1) * t;
      const y = y1 + (y2 - y1) * t;
      if (pointInShape(shape, x, y)) return true;
    }
    return false;
  }

  function lineBlocked(x1, y1, x2, y2, obstacles) {
    return obstacles.some((shape) => segmentHitsShape(x1, y1, x2, y2, shape));
  }

  function pathLength(points) {
    let total = 0;
    for (let i = 1; i < points.length; i++) total += distPoint(points[i - 1], points[i]);
    return total;
  }

  function pathBlocked(points, obstacles) {
    for (let i = 1; i < points.length; i++) {
      if (lineBlocked(points[i - 1].x, points[i - 1].y, points[i].x, points[i].y, obstacles)) return true;
    }
    return false;
  }

  function channelRoute(start, end, obstacles) {
    const candidates = [
      [start, end],
      [start, { x: end.x, y: start.y }, end],
      [start, { x: start.x, y: end.y }, end],
    ];
    const xs = [start.x, end.x, (start.x + end.x) / 2];
    const ys = [start.y, end.y, (start.y + end.y) / 2];
    obstacles.forEach((shape) => {
      if (shape.shape === 'tower') {
        xs.push(shape.cx - shape.r - 10, shape.cx + shape.r + 10);
        ys.push(shape.cy - shape.r - 10, shape.cy + shape.r + 10);
      } else {
        xs.push(shape.x - 10, shape.x + shape.w + 10);
        ys.push(shape.y - 10, shape.y + shape.h + 10);
      }
    });
    xs.forEach((x) => {
      candidates.push([start, { x, y: start.y }, { x, y: end.y }, end]);
    });
    ys.forEach((y) => {
      candidates.push([start, { x: start.x, y }, { x: end.x, y }, end]);
    });
    xs.forEach((x) => {
      ys.forEach((y) => {
        candidates.push([start, { x: start.x, y }, { x, y }, { x: end.x, y }, end]);
        candidates.push([start, { x, y: start.y }, { x, y }, { x, y: end.y }, end]);
      });
    });
    let best = null;
    candidates.forEach((raw) => {
      const points = simplify(raw);
      if (pathBlocked(points, obstacles)) return;
      const len = pathLength(points);
      if (!best || len < best.len) best = { points, len };
    });
    return best ? best.points : null;
  }

  function distPoint(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function simplify(points) {
    if (points.length <= 2) return points.slice();
    const out = [points[0]];
    for (let i = 1; i < points.length - 1; i++) {
      const a = out[out.length - 1];
      const b = points[i];
      const c = points[i + 1];
      const abx = b.x - a.x;
      const aby = b.y - a.y;
      const bcx = c.x - b.x;
      const bcy = c.y - b.y;
      if (Math.abs(abx * bcy - aby * bcx) > 0.8) out.push(b);
    }
    out.push(points[points.length - 1]);
    return out;
  }

  function astar(start, end, obstacles) {
    const cell = 10;
    const cols = 110;
    const rows = 74;
    const key = (x, y) => x + ',' + y;
    const walkable = (gx, gy) => {
      if (gx < 1 || gy < 1 || gx >= cols - 1 || gy >= rows - 1) return false;
      const x = gx * cell + cell / 2;
      const y = gy * cell + cell / 2;
      return !obstacles.some((shape) => pointInShape(shape, x, y));
    };
    const nearest = (pt) => {
      const sx = clamp(Math.round(pt.x / cell), 1, cols - 2);
      const sy = clamp(Math.round(pt.y / cell), 1, rows - 2);
      if (walkable(sx, sy)) return { x: sx, y: sy };
      for (let r = 1; r <= 12; r++) {
        for (let dx = -r; dx <= r; dx++) {
          for (let dy = -r; dy <= r; dy++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            if (walkable(sx + dx, sy + dy)) return { x: sx + dx, y: sy + dy };
          }
        }
      }
      return { x: sx, y: sy };
    };
    const s = nearest(start);
    const g = nearest(end);
    const open = [{ x: s.x, y: s.y, g: 0, f: 0 }];
    const came = {};
    const gScore = { [key(s.x, s.y)]: 0 };
    const seen = {};
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    let guard = 0;
    while (open.length && guard++ < 8000) {
      open.sort((a, b) => a.f - b.f);
      const cur = open.shift();
      const ck = key(cur.x, cur.y);
      if (seen[ck]) continue;
      seen[ck] = true;
      if (cur.x === g.x && cur.y === g.y) {
        const path = [{ x: end.x, y: end.y }];
        let k = ck;
        let node = g;
        while (k) {
          path.push({ x: node.x * cell + cell / 2, y: node.y * cell + cell / 2 });
          const prev = came[k];
          if (!prev) break;
          node = prev;
          k = key(prev.x, prev.y);
        }
        path.push({ x: start.x, y: start.y });
        path.reverse();
        return simplify(path);
      }
      dirs.forEach((d) => {
        const nx = cur.x + d[0];
        const ny = cur.y + d[1];
        if (!walkable(nx, ny)) return;
        if (d[0] && d[1] && (!walkable(cur.x + d[0], cur.y) || !walkable(cur.x, cur.y + d[1]))) return;
        const step = d[0] && d[1] ? 1.41 : 1;
        const nk = key(nx, ny);
        const tentative = cur.g + step;
        if (gScore[nk] != null && tentative >= gScore[nk]) return;
        came[nk] = { x: cur.x, y: cur.y };
        gScore[nk] = tentative;
        open.push({
          x: nx,
          y: ny,
          g: tentative,
          f: tentative + Math.hypot(g.x - nx, g.y - ny),
        });
      });
    }
    return [start, end];
  }

  function offsetPath(points, amount) {
    if (!amount || points.length < 2) return points;
    const out = [];
    for (let i = 0; i < points.length; i++) {
      const prev = points[Math.max(0, i - 1)];
      const next = points[Math.min(points.length - 1, i + 1)];
      const dx = next.x - prev.x;
      const dy = next.y - prev.y;
      const len = Math.hypot(dx, dy) || 1;
      out.push({ x: points[i].x + (-dy / len) * amount, y: points[i].y + (dx / len) * amount });
    }
    return out;
  }

  function pathD(points) {
    return points.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');
  }

  function midpoint(points) {
    if (!points.length) return { x: 0, y: 0 };
    if (points.length === 1) return points[0];
    let total = 0;
    const segs = [];
    for (let i = 1; i < points.length; i++) {
      const len = distPoint(points[i - 1], points[i]);
      segs.push(len);
      total += len;
    }
    let remain = total / 2;
    for (let i = 1; i < points.length; i++) {
      if (remain <= segs[i - 1] || i === points.length - 1) {
        const t = segs[i - 1] ? remain / segs[i - 1] : 0;
        return {
          x: points[i - 1].x + (points[i].x - points[i - 1].x) * t,
          y: points[i - 1].y + (points[i].y - points[i - 1].y) * t,
        };
      }
      remain -= segs[i - 1];
    }
    return points[Math.floor(points.length / 2)];
  }

  function pickShapePairs(layout, roomA, roomB) {
    const shapesA = shapesFor(layout, roomA);
    const shapesB = shapesFor(layout, roomB);
    if (!shapesA.length || !shapesB.length) return [];
    const pairs = [];
    shapesA.forEach((sa, ia) => {
      shapesB.forEach((sb, ib) => {
        if (sa === sb) return;
        pairs.push({ sa, sb, ia, ib, edge: closestEdgePoints(sa, sb) });
      });
    });
    if (!pairs.length) return [];
    pairs.sort((a, b) => a.edge.dist - b.edge.dist);
    const min = pairs[0].edge.dist;
    const kept = pairs.filter((p) => p.edge.dist <= min + 70 && p.edge.dist <= min * 1.55 + 24);
    const unique = [];
    kept.forEach((pair) => {
      if (!unique.some((u) => u.sa === pair.sa && u.sb === pair.sb)) unique.push(pair);
    });
    return unique.length ? unique : [pairs[0]];
  }

  function outwardPoint(shape, pt, other) {
    const c = centerOf(shape);
    const dx = pt.x - c.x;
    const dy = pt.y - c.y;
    const len = Math.hypot(dx, dy) || 1;
    const towardOther = Math.hypot(other.x - pt.x, other.y - pt.y) || 1;
    const ox = (other.x - pt.x) / towardOther;
    const oy = (other.y - pt.y) / towardOther;
    return { x: pt.x + ox * 5 + (dx / len) * 1.5, y: pt.y + oy * 5 + (dy / len) * 1.5 };
  }

  function routePair(layout, shapeA, shapeB, offset) {
    const edge = closestEdgePoints(shapeA, shapeB);
    const start = outwardPoint(shapeA, edge.a, edge.b);
    const end = outwardPoint(shapeB, edge.b, edge.a);
    const obstacles = (layout.rooms || [])
      .filter((shape) => shape !== shapeA && shape !== shapeB)
      .map((shape) => inflate(shape, 4));
    let points;
    if (edge.dist < 2) {
      const ca = centerOf(shapeA);
      const cb = centerOf(shapeB);
      points = [edge.a, { x: (ca.x + cb.x) / 2, y: (ca.y + cb.y) / 2 }, edge.b];
    } else if (!lineBlocked(start.x, start.y, end.x, end.y, obstacles)) {
      points = [edge.a, edge.b];
    } else {
      const routed = channelRoute(start, end, obstacles) || astar(start, end, obstacles);
      points = [edge.a].concat(routed, [edge.b]);
    }
    points = offsetPath(simplify(points), offset || 0);
    return {
      points,
      d: pathD(points),
      mid: midpoint(points),
      start: points[0],
      end: points[points.length - 1],
    };
  }

  function geometriesFor(connector, layout, hasSiblingNormal) {
    if (connector.crossFloor) return [];
    const pairs = pickShapePairs(layout, connector.a, connector.b);
    const offset = connector.kind === 'secret' && hasSiblingNormal ? 7 : 0;
    return pairs.map((pair, idx) => {
      const route = routePair(layout, pair.sa, pair.sb, offset);
      return Object.assign({ index: idx }, route);
    });
  }

  function defaultConnectorState() {
    const connectors = {};
    ALL.forEach((c) => {
      connectors[c.id] = { discovered: false, locked: false, explicit: false };
    });
    return connectors;
  }

  global.CASTLE_CONNECTORS = {
    ALL,
    BY_ID,
    forFloor,
    forRoom,
    bySecretId,
    connectorId,
    geometriesFor,
    defaultConnectorState,
    pathD,
  };
})(window);

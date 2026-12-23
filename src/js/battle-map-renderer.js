/* Programmatic top-down 5-ft battle-map renderer.
   Strict 90° orthographic SVG. No raster images. */
(function (global) {
  const SQ = 22;
  const PAD_L = 56;
  const PAD_T = 64;
  const PAD_R = 56;
  const PAD_B = 72;
  const NS = 'http://www.w3.org/2000/svg';

  function svgEl(name, attrs) {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v == null) return;
      node.setAttribute(k, String(v));
    });
    return node;
  }

  function uid(prefix) {
    return prefix + '-' + Math.random().toString(36).slice(2, 9);
  }

  function gx(n) { return PAD_L + n * SQ; }
  function gy(n) { return PAD_T + n * SQ; }

  function addPattern(defs, id, size, draw) {
    const pattern = svgEl('pattern', {
      id, patternUnits: 'userSpaceOnUse', width: size, height: size,
    });
    draw(pattern);
    defs.appendChild(pattern);
    return 'url(#' + id + ')';
  }

  function buildDefs(svg, key) {
    const defs = svgEl('defs');
    svg.appendChild(defs);

    const ids = {
      cobble: key + '-cobble',
      flag: key + '-flag',
      stone: key + '-stone',
      earth: key + '-earth',
      wood: key + '-wood',
      cliff: key + '-cliff',
      rain: key + '-rain',
      wallShadow: key + '-wall-shadow',
      torch: key + '-torch',
      mist: key + '-mist',
      wet: key + '-wet',
    };

    addPattern(defs, ids.cobble, 14, (p) => {
      p.appendChild(svgEl('rect', { width: 14, height: 14, fill: '#3a342c' }));
      p.appendChild(svgEl('ellipse', { cx: 4, cy: 4, rx: 3.2, ry: 2.4, fill: '#4a4338' }));
      p.appendChild(svgEl('ellipse', { cx: 10.5, cy: 5, rx: 2.8, ry: 2.2, fill: '#2f2a24' }));
      p.appendChild(svgEl('ellipse', { cx: 6, cy: 10.5, rx: 3.4, ry: 2.3, fill: '#453e34' }));
      p.appendChild(svgEl('ellipse', { cx: 12, cy: 11, rx: 2.2, ry: 1.8, fill: '#52493c' }));
      p.appendChild(svgEl('path', { d: 'M0 7 H14 M7 0 V14', stroke: '#241f1a', 'stroke-width': 0.4, opacity: 0.45 }));
    });

    addPattern(defs, ids.flag, 28, (p) => {
      p.appendChild(svgEl('rect', { width: 28, height: 28, fill: '#3d3830' }));
      p.appendChild(svgEl('rect', { x: 0.6, y: 0.6, width: 12.8, height: 12.8, fill: '#4a443a', stroke: '#2a261f', 'stroke-width': 0.7 }));
      p.appendChild(svgEl('rect', { x: 14.4, y: 0.6, width: 12.8, height: 12.8, fill: '#353028', stroke: '#2a261f', 'stroke-width': 0.7 }));
      p.appendChild(svgEl('rect', { x: 0.6, y: 14.4, width: 12.8, height: 12.8, fill: '#403a32', stroke: '#2a261f', 'stroke-width': 0.7 }));
      p.appendChild(svgEl('rect', { x: 14.4, y: 14.4, width: 12.8, height: 12.8, fill: '#4d463c', stroke: '#2a261f', 'stroke-width': 0.7 }));
      p.appendChild(svgEl('path', { d: 'M3 4 L8 6', stroke: '#5a5348', 'stroke-width': 0.5, opacity: 0.5 }));
    });

    addPattern(defs, ids.stone, 18, (p) => {
      p.appendChild(svgEl('rect', { width: 18, height: 18, fill: '#4a4338' }));
      p.appendChild(svgEl('rect', { x: 0, y: 0, width: 18, height: 8, fill: '#534b40', stroke: '#2c2721', 'stroke-width': 0.8 }));
      p.appendChild(svgEl('rect', { x: 0, y: 9, width: 9, height: 9, fill: '#433c33', stroke: '#2c2721', 'stroke-width': 0.8 }));
      p.appendChild(svgEl('rect', { x: 9, y: 9, width: 9, height: 9, fill: '#5a5144', stroke: '#2c2721', 'stroke-width': 0.8 }));
    });

    addPattern(defs, ids.earth, 16, (p) => {
      p.appendChild(svgEl('rect', { width: 16, height: 16, fill: '#2a2418' }));
      p.appendChild(svgEl('circle', { cx: 3, cy: 5, r: 1.1, fill: '#3a3120' }));
      p.appendChild(svgEl('circle', { cx: 11, cy: 4, r: 0.8, fill: '#1e1a12' }));
      p.appendChild(svgEl('circle', { cx: 8, cy: 12, r: 1.3, fill: '#342c1c' }));
      p.appendChild(svgEl('path', { d: 'M1 14 Q6 10 14 13', stroke: '#241e14', fill: 'none', 'stroke-width': 0.6 }));
    });

    addPattern(defs, ids.wood, 12, (p) => {
      p.appendChild(svgEl('rect', { width: 12, height: 12, fill: '#3a2718' }));
      p.appendChild(svgEl('path', { d: 'M0 3 H12 M0 7 H12 M0 11 H12', stroke: '#2a1b10', 'stroke-width': 0.7 }));
      p.appendChild(svgEl('path', { d: 'M2 0 V12', stroke: '#4a3320', 'stroke-width': 0.5, opacity: 0.6 }));
    });

    addPattern(defs, ids.cliff, 20, (p) => {
      p.appendChild(svgEl('rect', { width: 20, height: 20, fill: '#0c0b10' }));
      p.appendChild(svgEl('path', { d: 'M0 6 Q6 2 12 7 T20 5', stroke: '#2a2430', fill: 'none', 'stroke-width': 1.1 }));
      p.appendChild(svgEl('path', { d: 'M0 13 Q8 10 14 15 T20 12', stroke: '#1c1822', fill: 'none', 'stroke-width': 1 }));
    });

    addPattern(defs, ids.rain, 18, (p) => {
      p.appendChild(svgEl('path', {
        d: 'M3 1 L1 8 M10 0 L8 7 M16 3 L14 10 M6 10 L4 17',
        stroke: '#9eb0c4', 'stroke-width': 0.7, opacity: 0.28,
      }));
    });

    const shadow = svgEl('filter', { id: ids.wallShadow, x: '-20%', y: '-20%', width: '150%', height: '150%' });
    shadow.appendChild(svgEl('feDropShadow', { dx: 1.4, dy: 2.2, stdDeviation: 1.4, 'flood-color': '#000', 'flood-opacity': 0.55 }));
    defs.appendChild(shadow);

    const torch = svgEl('radialGradient', { id: ids.torch, cx: '50%', cy: '50%', r: '50%' });
    torch.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#f0b45a', 'stop-opacity': 0.55 }));
    torch.appendChild(svgEl('stop', { offset: '45%', 'stop-color': '#c46a22', 'stop-opacity': 0.22 }));
    torch.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#c46a22', 'stop-opacity': 0 }));
    defs.appendChild(torch);

    const mist = svgEl('radialGradient', { id: ids.mist, cx: '50%', cy: '50%', r: '50%' });
    mist.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#c9d4dc', 'stop-opacity': 0.28 }));
    mist.appendChild(svgEl('stop', { offset: '70%', 'stop-color': '#8a97a4', 'stop-opacity': 0.1 }));
    mist.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#8a97a4', 'stop-opacity': 0 }));
    defs.appendChild(mist);

    const wet = svgEl('linearGradient', { id: ids.wet, x1: '0', y1: '0', x2: '1', y2: '1' });
    wet.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#8aa0b4', 'stop-opacity': 0.08 }));
    wet.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#d8e4ee', 'stop-opacity': 0.16 }));
    defs.appendChild(wet);

    return {
      cobble: 'url(#' + ids.cobble + ')',
      flag: 'url(#' + ids.flag + ')',
      stone: 'url(#' + ids.stone + ')',
      earth: 'url(#' + ids.earth + ')',
      wood: 'url(#' + ids.wood + ')',
      cliff: 'url(#' + ids.cliff + ')',
      rain: 'url(#' + ids.rain + ')',
      wallShadow: 'url(#' + ids.wallShadow + ')',
      torch: 'url(#' + ids.torch + ')',
      mist: 'url(#' + ids.mist + ')',
      wet: 'url(#' + ids.wet + ')',
    };
  }

  function floorFill(paints, kind) {
    if (kind === 'flagstone' || kind === 'flag') return paints.flag;
    if (kind === 'stone') return paints.stone;
    if (kind === 'earth') return paints.earth;
    if (kind === 'wood') return paints.wood;
    if (kind === 'cliff') return paints.cliff;
    return paints.cobble;
  }

  function drawRectFeature(group, feat, paints) {
    const x = gx(feat.x);
    const y = gy(feat.y);
    const w = feat.w * SQ;
    const h = feat.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h,
      fill: floorFill(paints, feat.floor || feat.kind),
      stroke: feat.stroke || 'none',
      'stroke-width': feat.strokeWidth || 0,
      opacity: feat.opacity == null ? 1 : feat.opacity,
      rx: feat.rx || 0,
    }));
  }

  function drawWall(group, wall, paints) {
    const x = gx(wall.x);
    const y = gy(wall.y);
    const w = wall.w * SQ;
    const h = wall.h * SQ;
    const ruined = !!wall.ruined;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h,
      fill: paints.stone,
      stroke: ruined ? '#6a5a48' : '#1a1612',
      'stroke-width': ruined ? 1.4 : 2.2,
      filter: paints.wallShadow,
      opacity: ruined ? 0.82 : 1,
      'stroke-dasharray': ruined ? '5 3' : null,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 2, y: y + 2, width: Math.max(0, w - 4), height: Math.max(0, h - 4),
      fill: 'none', stroke: '#6d6254', 'stroke-width': 0.8, opacity: 0.55,
    }));
    if (wall.crenel) {
      const alongX = w >= h;
      const count = Math.max(2, Math.floor((alongX ? w : h) / 10));
      for (let i = 0; i < count; i++) {
        if (alongX) {
          group.appendChild(svgEl('rect', {
            x: x + 3 + i * (w / count), y: y + 1, width: 5, height: 4, fill: '#2a241e',
          }));
        } else {
          group.appendChild(svgEl('rect', {
            x: x + 1, y: y + 3 + i * (h / count), width: 4, height: 5, fill: '#2a241e',
          }));
        }
      }
    }
  }

  function drawDoor(group, door, paints) {
    const x = gx(door.x);
    const y = gy(door.y);
    const w = (door.w || 1) * SQ;
    const h = (door.h || 0.28) * SQ;
    const facing = door.facing || 'south';
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: Math.max(h, 6),
      fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1.4,
    }));
    group.appendChild(svgEl('circle', {
      cx: facing === 'west' || facing === 'east' ? x + w / 2 : x + w - 5,
      cy: facing === 'north' || facing === 'south' ? y + h / 2 : y + h - 5,
      r: 1.6, fill: '#c9a15b',
    }));
    const swing = door.swing !== false;
    if (swing) {
      const r = Math.max(w, h) * 0.95;
      let d = '';
      if (facing === 'south') d = `M${x},${y + h} A${r},${r} 0 0 1 ${x + r},${y + h + r}`;
      else if (facing === 'north') d = `M${x},${y} A${r},${r} 0 0 0 ${x + r},${y - r}`;
      else if (facing === 'east') d = `M${x + w},${y} A${r},${r} 0 0 1 ${x + w + r},${y + r}`;
      else d = `M${x},${y} A${r},${r} 0 0 0 ${x - r},${y + r}`;
      group.appendChild(svgEl('path', {
        d, fill: 'none', stroke: '#c9a15b', 'stroke-width': 1, 'stroke-dasharray': '3 2', opacity: 0.7,
      }));
    }
    if (door.iron) {
      group.appendChild(svgEl('path', {
        d: `M${x + 3},${y + 2} H${x + w - 3} M${x + 3},${y + Math.max(h, 6) - 2} H${x + w - 3}`,
        stroke: '#8a8478', 'stroke-width': 1.2,
      }));
    }
  }

  function drawPortcullis(group, gate) {
    const x = gx(gate.x);
    const y = gy(gate.y);
    const w = gate.w * SQ;
    const h = gate.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#1a1410', opacity: 0.35,
    }));
    const bars = Math.max(4, Math.round(gate.w * 3));
    for (let i = 0; i <= bars; i++) {
      const bx = x + (i * w) / bars;
      group.appendChild(svgEl('line', {
        x1: bx, y1: y, x2: bx, y2: y + h, stroke: '#8a3a28', 'stroke-width': 1.8,
      }));
    }
    const rows = Math.max(2, Math.round(gate.h * 2));
    for (let i = 0; i <= rows; i++) {
      const by = y + (i * h) / rows;
      group.appendChild(svgEl('line', {
        x1: x, y1: by, x2: x + w, y2: by, stroke: '#6a2e22', 'stroke-width': 1.3,
      }));
    }
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: 'none', stroke: '#c46a3a', 'stroke-width': 1.4,
    }));
  }

  function drawTorch(group, torch, paints) {
    const cx = gx(torch.x);
    const cy = gy(torch.y);
    const r = (torch.r || 2.4) * SQ;
    group.appendChild(svgEl('circle', { cx, cy, r, fill: paints.torch }));
    group.appendChild(svgEl('circle', { cx, cy, r: 3.2, fill: '#f0d59a', stroke: '#8a4a18', 'stroke-width': 1 }));
    group.appendChild(svgEl('circle', { cx, cy, r: 1.5, fill: '#fff4c8' }));
  }

  function drawMist(group, mist, paints) {
    group.appendChild(svgEl('ellipse', {
      cx: gx(mist.x), cy: gy(mist.y),
      rx: (mist.rx || 3) * SQ, ry: (mist.ry || 1.6) * SQ,
      fill: paints.mist, opacity: mist.opacity == null ? 1 : mist.opacity,
    }));
  }

  function drawWinch(group, winch) {
    const cx = gx(winch.x);
    const cy = gy(winch.y);
    group.appendChild(svgEl('circle', { cx, cy, r: 9, fill: '#3a3028', stroke: '#c9a15b', 'stroke-width': 1.3 }));
    group.appendChild(svgEl('circle', { cx, cy, r: 3, fill: '#1a1410' }));
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      group.appendChild(svgEl('line', {
        x1: cx, y1: cy, x2: cx + Math.cos(a) * 8, y2: cy + Math.sin(a) * 8,
        stroke: '#8a7a58', 'stroke-width': 1.2,
      }));
    }
  }

  function drawCrate(group, crate, paints) {
    const x = gx(crate.x);
    const y = gy(crate.y);
    const s = (crate.s || 0.8) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: s, height: s, fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('path', {
      d: `M${x},${y} L${x + s},${y + s} M${x + s},${y} L${x},${y + s}`,
      stroke: '#2a1b10', 'stroke-width': 0.8,
    }));
  }

  function drawGrate(group, grate) {
    const x = gx(grate.x);
    const y = gy(grate.y);
    const w = (grate.w || 0.7) * SQ;
    const h = (grate.h || 0.7) * SQ;
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: '#1a1814', stroke: '#6a6258', 'stroke-width': 1 }));
    for (let i = 1; i < 4; i++) {
      group.appendChild(svgEl('line', { x1: x + (i * w) / 4, y1: y, x2: x + (i * w) / 4, y2: y + h, stroke: '#4a443c', 'stroke-width': 0.8 }));
      group.appendChild(svgEl('line', { x1: x, y1: y + (i * h) / 4, x2: x + w, y2: y + (i * h) / 4, stroke: '#4a443c', 'stroke-width': 0.8 }));
    }
  }

  function drawLantern(group, lantern, paints) {
    const cx = gx(lantern.x);
    const cy = gy(lantern.y);
    group.appendChild(svgEl('circle', { cx, cy, r: 1.5 * SQ, fill: paints.torch, opacity: 0.7 }));
    group.appendChild(svgEl('rect', {
      x: cx - 3, y: cy - 5, width: 6, height: 9, fill: '#c9a15b', stroke: '#3a2a14', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', { cx, cy: cy - 1, r: 1.6, fill: '#fff1c2' }));
  }

  function drawFlowerbed(group, bed, paints) {
    const x = gx(bed.x);
    const y = gy(bed.y);
    const w = bed.w * SQ;
    const h = bed.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.earth, stroke: '#6a5a48', 'stroke-width': 1.6, rx: 2,
    }));
    const blooms = bed.blooms || 7;
    for (let i = 0; i < blooms; i++) {
      const bx = x + 6 + ((i * 17) % Math.max(8, w - 12));
      const by = y + 6 + ((i * 11) % Math.max(8, h - 12));
      group.appendChild(svgEl('circle', { cx: bx, cy: by, r: 2.1, fill: i % 2 ? '#c9b8c4' : '#8a9a78' }));
      group.appendChild(svgEl('circle', { cx: bx, cy: by, r: 0.8, fill: '#efe6d2' }));
    }
  }

  function drawButtress(group, b, paints) {
    group.appendChild(svgEl('polygon', {
      points: `${gx(b.x)},${gy(b.y)} ${gx(b.x + b.w)},${gy(b.y + 0.35)} ${gx(b.x + b.w)},${gy(b.y + b.h - 0.35)} ${gx(b.x)},${gy(b.y + b.h)}`,
      fill: paints.stone, stroke: '#1a1612', 'stroke-width': 1.4, filter: paints.wallShadow,
    }));
  }

  function drawWindow(group, win) {
    const x = gx(win.x);
    const y = gy(win.y);
    const w = (win.w || 1.4) * SQ;
    const h = (win.h || 0.28) * SQ;
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: '#1a2230', stroke: '#6a5a38', 'stroke-width': 1.2 }));
    group.appendChild(svgEl('path', {
      d: `M${x + 2},${y + 2} L${x + w - 2},${y + h - 2} M${x + w - 3},${y + 1} L${x + 4},${y + h}`,
      stroke: '#8a7040', 'stroke-width': 1.4,
    }));
  }

  function drawCarriage(group, car) {
    const x = gx(car.x);
    const y = gy(car.y);
    const w = car.w * SQ;
    const h = car.h * SQ;
    const vertical = h >= w;
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: w - 6, height: h - 6, rx: 4,
      fill: '#0c0b10', stroke: '#c9a15b', 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 6, y: y + 6, width: Math.max(4, w - 12), height: Math.max(4, h - 12), rx: 2, fill: '#1a1822',
    }));
    group.appendChild(svgEl('rect', {
      x: x + w * 0.38, y: y + 8, width: Math.max(2, w * 0.24), height: Math.max(4, h - 16),
      fill: '#2a2834', opacity: 0.9,
    }));
    if (vertical) {
      group.appendChild(svgEl('rect', {
        x: x + 8, y: y + h * 0.28, width: w - 16, height: h * 0.16, fill: '#6a8498', opacity: 0.55, stroke: '#c9d4dc', 'stroke-width': 0.6,
      }));
      group.appendChild(svgEl('rect', {
        x: x + 8, y: y + h * 0.54, width: w - 16, height: h * 0.16, fill: '#6a8498', opacity: 0.55, stroke: '#c9d4dc', 'stroke-width': 0.6,
      }));
    } else {
      group.appendChild(svgEl('rect', {
        x: x + w * 0.28, y: y + 7, width: w * 0.18, height: h - 14, fill: '#6a8498', opacity: 0.55, stroke: '#c9d4dc', 'stroke-width': 0.6,
      }));
      group.appendChild(svgEl('rect', {
        x: x + w * 0.54, y: y + 7, width: w * 0.18, height: h - 14, fill: '#6a8498', opacity: 0.55, stroke: '#c9d4dc', 'stroke-width': 0.6,
      }));
    }
    const wheels = vertical
      ? [[x + 1, y + 10], [x + w - 1, y + 10], [x + 1, y + h - 10], [x + w - 1, y + h - 10]]
      : [[x + 8, y + 1], [x + w - 8, y + 1], [x + 8, y + h - 1], [x + w - 8, y + h - 1]];
    wheels.forEach(([cx, cy]) => {
      group.appendChild(svgEl('circle', { cx, cy, r: 5.2, fill: '#2a241c', stroke: '#c9a15b', 'stroke-width': 1.1 }));
      group.appendChild(svgEl('circle', { cx, cy, r: 1.6, fill: '#8a7a58' }));
      group.appendChild(svgEl('line', { x1: cx - 4, y1: cy, x2: cx + 4, y2: cy, stroke: '#8a7a58', 'stroke-width': 0.7 }));
      group.appendChild(svgEl('line', { x1: cx, y1: cy - 4, x2: cx, y2: cy + 4, stroke: '#8a7a58', 'stroke-width': 0.7 }));
    });
    if (vertical) {
      group.appendChild(svgEl('line', {
        x1: x + w / 2, y1: y + h - 2, x2: x + w / 2, y2: y + h + 10, stroke: '#4a3a28', 'stroke-width': 2,
      }));
      group.appendChild(svgEl('circle', { cx: x + 5, cy: y + h / 2, r: 2.4, fill: '#f0d59a', stroke: '#8a6a28' }));
      group.appendChild(svgEl('circle', { cx: x + w - 5, cy: y + h / 2, r: 2.4, fill: '#f0d59a', stroke: '#8a6a28' }));
    } else {
      group.appendChild(svgEl('line', {
        x1: x + w - 2, y1: y + h / 2, x2: x + w + 10, y2: y + h / 2, stroke: '#4a3a28', 'stroke-width': 2,
      }));
      group.appendChild(svgEl('circle', { cx: x + w / 2, cy: y + 5, r: 2.4, fill: '#f0d59a', stroke: '#8a6a28' }));
      group.appendChild(svgEl('circle', { cx: x + w / 2, cy: y + h - 5, r: 2.4, fill: '#f0d59a', stroke: '#8a6a28' }));
    }
  }

  function drawGargoyle(group, g) {
    const cx = gx(g.x);
    const cy = gy(g.y);
    group.appendChild(svgEl('rect', {
      x: cx - 6, y: cy - 6, width: 12, height: 12, fill: '#4a4338', stroke: '#1a1612', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('polygon', {
      points: `${cx},${cy - 8} ${cx + 7},${cy + 2} ${cx - 7},${cy + 2}`,
      fill: '#5a5144', stroke: '#2a241e', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', { cx: cx - 2, cy: cy - 1, r: 0.9, fill: '#c9a15b' }));
    group.appendChild(svgEl('circle', { cx: cx + 2, cy: cy - 1, r: 0.9, fill: '#c9a15b' }));
  }

  function drawParapet(group, p, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(p.x), y: gy(p.y), width: p.w * SQ, height: p.h * SQ,
      fill: paints.stone, stroke: '#d8c8a0', 'stroke-width': 1.2, opacity: 0.95,
    }));
  }

  function drawCliff(group, cliff, paints) {
    const x = gx(cliff.x);
    const y = gy(cliff.y);
    const w = cliff.w * SQ;
    const h = cliff.h * SQ;
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: paints.cliff }));
    const lines = cliff.contours || 5;
    for (let i = 1; i <= lines; i++) {
      const t = i / (lines + 1);
      group.appendChild(svgEl('path', {
        d: `M${x + 4},${y + h * t} Q${x + w * 0.35},${y + h * t - 8} ${x + w * 0.7},${y + h * t + 4} T${x + w - 4},${y + h * t}`,
        fill: 'none', stroke: i % 2 ? '#3a3344' : '#241e2c', 'stroke-width': 1.2, opacity: 0.85,
      }));
    }
  }

  function drawHookRack(group, rack) {
    const x = gx(rack.x);
    const y = gy(rack.y);
    const w = rack.w * SQ;
    group.appendChild(svgEl('rect', { x, y, width: w, height: 5, fill: '#3a2a1c', stroke: '#1a120c' }));
    for (let i = 0; i < 5; i++) {
      const hx = x + 6 + i * ((w - 12) / 4);
      group.appendChild(svgEl('path', {
        d: `M${hx},${y + 5} v6 q0 4 3 4`, fill: 'none', stroke: '#8a8478', 'stroke-width': 1.2,
      }));
    }
  }

  function drawIronGate(group, gate) {
    const x = gx(gate.x);
    const y = gy(gate.y);
    const w = gate.w * SQ;
    const h = gate.h * SQ;
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: '#1a1410', opacity: 0.25 }));
    const bars = Math.max(5, Math.round((gate.w >= gate.h ? gate.w : gate.h) * 3));
    if (gate.w >= gate.h) {
      for (let i = 0; i <= bars; i++) {
        const bx = x + (i * w) / bars;
        group.appendChild(svgEl('line', { x1: bx, y1: y, x2: bx, y2: y + h, stroke: '#7a4a32', 'stroke-width': 1.6 }));
      }
    } else {
      for (let i = 0; i <= bars; i++) {
        const by = y + (i * h) / bars;
        group.appendChild(svgEl('line', { x1: x, y1: by, x2: x + w, y2: by, stroke: '#7a4a32', 'stroke-width': 1.6 }));
      }
    }
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: 'none', stroke: '#c46a3a', 'stroke-width': 1.5 }));
  }

  function drawTunnel(group, tunnel, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(tunnel.x), y: gy(tunnel.y), width: tunnel.w * SQ, height: tunnel.h * SQ,
      fill: '#161310', stroke: '#6a5640', 'stroke-width': 1.4,
    }));
    const planks = Math.max(3, Math.round(tunnel.w * 2));
    for (let i = 0; i < planks; i++) {
      group.appendChild(svgEl('rect', {
        x: gx(tunnel.x) + 2, y: gy(tunnel.y) + 3 + i * ((tunnel.h * SQ - 6) / planks),
        width: tunnel.w * SQ - 4, height: 3, fill: paints.wood, opacity: 0.85,
      }));
    }
  }

  function drawLabel(group, item, dm) {
    const x = gx(item.x);
    const y = gy(item.y);
    if (dm) {
      const text = item.text || '';
      const padX = 5;
      const width = Math.max(36, text.length * 5.4 + padX * 2);
      group.appendChild(svgEl('rect', {
        x: x - width / 2, y: y - 9, width, height: 16, rx: 3,
        fill: item.kind === 'exit' ? '#2a2118' : '#3a1518',
        stroke: item.kind === 'exit' ? '#c9a15b' : '#c43b4a',
        'stroke-width': 0.9, opacity: 0.92,
      }));
      const t = svgEl('text', {
        x, y: y + 3, fill: item.kind === 'exit' ? '#f0d59a' : '#f0c9b0',
        'font-size': 9, 'font-family': 'Palatino, Georgia, serif',
        'text-anchor': 'middle', 'font-weight': 700,
      });
      t.textContent = text;
      group.appendChild(t);
    } else if (item.text) {
      const t = svgEl('text', {
        x, y, fill: '#d8c8a0', 'font-size': 10,
        'font-family': 'Palatino, Georgia, serif', 'text-anchor': 'middle',
      });
      t.textContent = item.text;
      group.appendChild(t);
    }
  }

  function drawGrid(group, spec) {
    const cols = spec.cols;
    const rows = spec.rows;
    for (let c = 0; c <= cols; c++) {
      const major25 = c % 5 === 0;
      const major10 = c % 2 === 0;
      group.appendChild(svgEl('line', {
        x1: gx(c), y1: gy(0), x2: gx(c), y2: gy(rows),
        stroke: major25 ? '#d8c48a' : major10 ? '#8a7a58' : '#5a5044',
        'stroke-width': major25 ? 1.35 : major10 ? 0.85 : 0.45,
        opacity: major25 ? 0.72 : major10 ? 0.5 : 0.38,
      }));
    }
    for (let r = 0; r <= rows; r++) {
      const major25 = r % 5 === 0;
      const major10 = r % 2 === 0;
      group.appendChild(svgEl('line', {
        x1: gx(0), y1: gy(r), x2: gx(cols), y2: gy(r),
        stroke: major25 ? '#d8c48a' : major10 ? '#8a7a58' : '#5a5044',
        'stroke-width': major25 ? 1.35 : major10 ? 0.85 : 0.45,
        opacity: major25 ? 0.72 : major10 ? 0.5 : 0.38,
      }));
    }
  }

  function drawCompass(svg, spec) {
    const cx = PAD_L + spec.cols * SQ + 26;
    const cy = PAD_T + 18;
    const g = svgEl('g', { class: 'bm-compass', 'data-testid': 'battle-compass' });
    g.appendChild(svgEl('circle', { cx, cy, r: 16, fill: '#1a1410', stroke: '#c9a15b', 'stroke-width': 1.2 }));
    g.appendChild(svgEl('polygon', {
      points: `${cx},${cy - 12} ${cx + 4},${cy + 2} ${cx - 4},${cy + 2}`, fill: '#c43b4a',
    }));
    g.appendChild(svgEl('polygon', {
      points: `${cx},${cy + 12} ${cx + 4},${cy - 2} ${cx - 4},${cy - 2}`, fill: '#8a7a58',
    }));
    const n = svgEl('text', {
      x: cx, y: cy - 18, fill: '#f0d59a', 'font-size': 10, 'text-anchor': 'middle',
      'font-family': 'Palatino, Georgia, serif', 'font-weight': 700,
    });
    n.textContent = 'N';
    g.appendChild(n);
    svg.appendChild(g);
  }

  function drawScaleBar(svg, spec) {
    const squares = 5;
    const x = PAD_L;
    const y = PAD_T + spec.rows * SQ + 28;
    const g = svgEl('g', { class: 'bm-scale', 'data-testid': 'battle-scale' });
    g.appendChild(svgEl('rect', { x, y, width: squares * SQ, height: 8, fill: '#1a1410', stroke: '#c9a15b' }));
    g.appendChild(svgEl('rect', { x, y, width: (squares * SQ) / 2, height: 8, fill: '#c9a15b' }));
    const label = svgEl('text', {
      x: x + squares * SQ + 8, y: y + 8, fill: '#f0d59a', 'font-size': 11,
      'font-family': 'Palatino, Georgia, serif',
    });
    label.textContent = '25 ft  ·  1 sq = 5 ft';
    g.appendChild(label);
    svg.appendChild(g);
  }

  function drawTitle(svg, spec) {
    const t = svgEl('text', {
      x: PAD_L, y: 28, fill: '#f0d59a', 'font-size': 16,
      'font-family': 'Palatino, Georgia, serif', 'font-weight': 700,
      'data-testid': 'battle-map-title',
    });
    t.textContent = spec.id + ' · ' + spec.name;
    svg.appendChild(t);
    const sub = svgEl('text', {
      x: PAD_L, y: 46, fill: '#b7a48a', 'font-size': 11,
      'font-family': 'Palatino, Georgia, serif',
    });
    sub.textContent = spec.cols + '×' + spec.rows + ' squares  ·  ' + (spec.cols * 5) + '×' + (spec.rows * 5) + ' ft  ·  top-down 5 ft grid';
    svg.appendChild(sub);
  }

  function render(spec, options) {
    const opts = options || {};
    const layer = opts.layer === 'player' ? 'player' : 'dm';
    const showGrid = opts.grid !== false;
    const key = uid(spec.id || 'bm');
    const width = PAD_L + spec.cols * SQ + PAD_R;
    const height = PAD_T + spec.rows * SQ + PAD_B;
    const svg = svgEl('svg', {
      xmlns: NS,
      viewBox: '0 0 ' + width + ' ' + height,
      width, height,
      role: 'img',
      class: 'battle-map-svg',
      'data-room-id': spec.id,
      'data-layer': layer,
      'data-grid': showGrid ? 'on' : 'off',
      'data-cols': spec.cols,
      'data-rows': spec.rows,
      'aria-label': spec.id + ' ' + spec.name + ' battle map',
    });

    const paints = buildDefs(svg, key);
    svg.appendChild(svgEl('rect', { x: 0, y: 0, width, height, fill: '#120e0c' }));
    drawTitle(svg, spec);

    const terrain = svgEl('g', { class: 'bm-terrain' });
    svg.appendChild(terrain);
    terrain.appendChild(svgEl('rect', {
      x: gx(0), y: gy(0), width: spec.cols * SQ, height: spec.rows * SQ,
      fill: floorFill(paints, spec.floor || 'cobble'),
    }));
    (spec.regions || []).forEach((region) => drawRectFeature(terrain, region, paints));
    if (spec.wet) {
      terrain.appendChild(svgEl('rect', {
        x: gx(0), y: gy(0), width: spec.cols * SQ, height: spec.rows * SQ, fill: paints.wet,
      }));
    }

    const structures = svgEl('g', { class: 'bm-structures' });
    svg.appendChild(structures);
    (spec.walls || []).forEach((wall) => drawWall(structures, wall, paints));
    (spec.parapets || []).forEach((p) => drawParapet(structures, p, paints));
    (spec.buttresses || []).forEach((b) => drawButtress(structures, b, paints));
    (spec.cliffs || []).forEach((c) => drawCliff(structures, c, paints));
    (spec.tunnels || []).forEach((t) => drawTunnel(structures, t, paints));
    (spec.doors || []).forEach((d) => drawDoor(structures, d, paints));
    (spec.portcullises || []).forEach((g) => drawPortcullis(structures, g));
    (spec.ironGates || []).forEach((g) => drawIronGate(structures, g));
    (spec.windows || []).forEach((w) => drawWindow(structures, w));

    const props = svgEl('g', { class: 'bm-props' });
    svg.appendChild(props);
    (spec.flowerbeds || []).forEach((b) => drawFlowerbed(props, b, paints));
    (spec.crates || []).forEach((c) => drawCrate(props, c, paints));
    (spec.grates || []).forEach((g) => drawGrate(props, g));
    (spec.winches || []).forEach((w) => drawWinch(props, w));
    (spec.hooks || []).forEach((h) => drawHookRack(props, h));
    (spec.carriages || []).forEach((c) => drawCarriage(props, c));
    (spec.gargoyles || []).forEach((g) => drawGargoyle(props, g));
    (spec.lanterns || []).forEach((l) => drawLantern(props, l, paints));

    const atmosphere = svgEl('g', { class: 'bm-atmosphere' });
    svg.appendChild(atmosphere);
    (spec.torches || []).forEach((t) => drawTorch(atmosphere, t, paints));
    (spec.mists || []).forEach((m) => drawMist(atmosphere, m, paints));
    if (spec.rain) {
      atmosphere.appendChild(svgEl('rect', {
        x: gx(0), y: gy(0), width: spec.cols * SQ, height: spec.rows * SQ,
        fill: paints.rain, opacity: 0.85, 'pointer-events': 'none',
      }));
    }

    const grid = svgEl('g', {
      class: 'bm-grid',
      'data-testid': 'battle-grid',
      visibility: showGrid ? 'visible' : 'hidden',
    });
    drawGrid(grid, spec);
    svg.appendChild(grid);

    const playerNotes = svgEl('g', { class: 'bm-player-notes' });
    (spec.playerNotes || []).forEach((note) => drawLabel(playerNotes, note, false));
    svg.appendChild(playerNotes);

    const dm = svgEl('g', {
      class: 'bm-dm-layer',
      'data-testid': 'battle-dm-layer',
      visibility: layer === 'dm' ? 'visible' : 'hidden',
    });
    if (layer === 'dm') {
      (spec.exits || []).forEach((ex) => drawLabel(dm, Object.assign({ kind: 'exit' }, ex), true));
      (spec.dmBadges || []).forEach((badge) => drawLabel(dm, Object.assign({ kind: 'badge' }, badge), true));
    }
    svg.appendChild(dm);

    drawCompass(svg, spec);
    drawScaleBar(svg, spec);
    return svg;
  }

  function serialize(svg) {
    const clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', NS);
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
  }

  function setLayer(svg, layer) {
    const dm = svg.querySelector('.bm-dm-layer');
    if (dm) dm.setAttribute('visibility', layer === 'dm' ? 'visible' : 'hidden');
    svg.setAttribute('data-layer', layer === 'dm' ? 'dm' : 'player');
  }

  function setGrid(svg, on) {
    const grid = svg.querySelector('.bm-grid');
    if (grid) grid.setAttribute('visibility', on ? 'visible' : 'hidden');
    svg.setAttribute('data-grid', on ? 'on' : 'off');
  }

  global.RavenBattleMapRenderer = {
    SQ, PAD_L, PAD_T, render, serialize, setLayer, setGrid,
  };
})(window);

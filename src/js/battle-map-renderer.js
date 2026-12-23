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
      marble: key + '-marble',
      carpet: key + '-carpet',
      masonry: key + '-masonry',
      plank: key + '-plank',
      mosaic: key + '-mosaic',
      oak: key + '-oak',
      lace: key + '-lace',
      shaft: key + '-shaft',
      drop: key + '-drop',
      wallShadow: key + '-wall-shadow',
      torch: key + '-torch',
      mist: key + '-mist',
      wet: key + '-wet',
      heart: key + '-heart',
      silver: key + '-silver',
      glassR: key + '-glass-r',
      glassB: key + '-glass-b',
      glassG: key + '-glass-g',
      glassY: key + '-glass-y',
      fire: key + '-fire',
      blood: key + '-blood',
      smoke: key + '-smoke',
      star: key + '-star',
      silk: key + '-silk',
      slate: key + '-slate',
      witch: key + '-witch',
      bone: key + '-bone',
      lichen: key + '-lichen',
      water: key + '-water',
      blackMarble: key + '-black-marble',
      whiteMarble: key + '-white-marble',
      dirt: key + '-dirt',
      crypt: key + '-crypt',
      coldFlame: key + '-cold-flame',
      blueGlow: key + '-blue-glow',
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

    addPattern(defs, ids.marble, 24, (p) => {
      p.appendChild(svgEl('rect', { width: 24, height: 24, fill: '#c8c2b6' }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 0.5, width: 11, height: 11, fill: '#d4cfc4', stroke: '#9a9286', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 12.5, y: 0.5, width: 11, height: 11, fill: '#bbb4a8', stroke: '#9a9286', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 12.5, width: 11, height: 11, fill: '#c2bbb0', stroke: '#9a9286', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 12.5, y: 12.5, width: 11, height: 11, fill: '#d8d2c8', stroke: '#9a9286', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('path', { d: 'M3 6 Q8 4 11 9 M14 16 Q18 14 22 18', stroke: '#a8a094', 'stroke-width': 0.45, fill: 'none', opacity: 0.55 }));
    });

    addPattern(defs, ids.carpet, 16, (p) => {
      p.appendChild(svgEl('rect', { width: 16, height: 16, fill: '#6a1c22' }));
      p.appendChild(svgEl('rect', { x: 1, y: 1, width: 14, height: 14, fill: 'none', stroke: '#c9a15b', 'stroke-width': 0.7, opacity: 0.7 }));
      p.appendChild(svgEl('path', { d: 'M8 2 L10 8 L8 14 L6 8 Z', fill: '#8a2830', opacity: 0.7 }));
      p.appendChild(svgEl('circle', { cx: 8, cy: 8, r: 1.4, fill: '#c9a15b', opacity: 0.55 }));
    });

    addPattern(defs, ids.masonry, 20, (p) => {
      p.appendChild(svgEl('rect', { width: 20, height: 20, fill: '#3a342c' }));
      p.appendChild(svgEl('rect', { x: 0, y: 0, width: 20, height: 9, fill: '#4a4338', stroke: '#241f1a', 'stroke-width': 0.8 }));
      p.appendChild(svgEl('rect', { x: 0, y: 10, width: 10, height: 10, fill: '#433c33', stroke: '#241f1a', 'stroke-width': 0.8 }));
      p.appendChild(svgEl('rect', { x: 10, y: 10, width: 10, height: 10, fill: '#52493c', stroke: '#241f1a', 'stroke-width': 0.8 }));
    });

    addPattern(defs, ids.plank, 14, (p) => {
      p.appendChild(svgEl('rect', { width: 14, height: 14, fill: '#3d2a1a' }));
      p.appendChild(svgEl('path', { d: 'M0 3.5 H14 M0 7 H14 M0 10.5 H14', stroke: '#2a1b10', 'stroke-width': 0.8 }));
      p.appendChild(svgEl('path', { d: 'M4 0 V14 M10 0 V14', stroke: '#5a3c24', 'stroke-width': 0.45, opacity: 0.55 }));
    });

    addPattern(defs, ids.mosaic, 18, (p) => {
      p.appendChild(svgEl('rect', { width: 18, height: 18, fill: '#3a2a28' }));
      p.appendChild(svgEl('polygon', { points: '9,1 17,9 9,17 1,9', fill: '#6a2428', stroke: '#c9a15b', 'stroke-width': 0.5 }));
      p.appendChild(svgEl('circle', { cx: 9, cy: 9, r: 2.2, fill: '#c9a15b', opacity: 0.7 }));
    });

    addPattern(defs, ids.oak, 16, (p) => {
      p.appendChild(svgEl('rect', { width: 16, height: 16, fill: '#3a2416' }));
      p.appendChild(svgEl('rect', { x: 0.6, y: 0.6, width: 14.8, height: 6.6, fill: '#4a2e1c', stroke: '#24140c', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 0.6, y: 8.2, width: 14.8, height: 7.2, fill: '#432818', stroke: '#24140c', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('path', { d: 'M2 3.2 H14 M2 11.4 H13', stroke: '#5a3a22', 'stroke-width': 0.45, opacity: 0.55 }));
    });

    addPattern(defs, ids.lace, 12, (p) => {
      p.appendChild(svgEl('rect', { width: 12, height: 12, fill: '#d8c89a' }));
      p.appendChild(svgEl('path', { d: 'M0 6 H12 M6 0 V12', stroke: '#c4b07a', 'stroke-width': 0.5, opacity: 0.7 }));
      p.appendChild(svgEl('circle', { cx: 6, cy: 6, r: 1.4, fill: 'none', stroke: '#efe4c0', 'stroke-width': 0.5 }));
    });

    addPattern(defs, ids.shaft, 16, (p) => {
      p.appendChild(svgEl('rect', { width: 16, height: 16, fill: '#121014' }));
      p.appendChild(svgEl('path', { d: 'M0 4 H16 M0 12 H16', stroke: '#2a2430', 'stroke-width': 0.7 }));
      p.appendChild(svgEl('path', { d: 'M3 0 V16 M11 0 V16', stroke: '#1c1822', 'stroke-width': 0.6 }));
    });

    addPattern(defs, ids.drop, 18, (p) => {
      p.appendChild(svgEl('rect', { width: 18, height: 18, fill: '#0c1018' }));
      p.appendChild(svgEl('path', { d: 'M0 5 Q6 2 12 6 T18 4', stroke: '#243044', fill: 'none', 'stroke-width': 1 }));
      p.appendChild(svgEl('path', { d: 'M0 13 Q7 10 13 14 T18 12', stroke: '#1a2434', fill: 'none', 'stroke-width': 0.9 }));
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

    const heart = svgEl('radialGradient', { id: ids.heart, cx: '50%', cy: '50%', r: '50%' });
    heart.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#ff6a72', 'stop-opacity': 0.95 }));
    heart.appendChild(svgEl('stop', { offset: '40%', 'stop-color': '#c41828', 'stop-opacity': 0.7 }));
    heart.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#6a0810', 'stop-opacity': 0 }));
    defs.appendChild(heart);

    const silver = svgEl('radialGradient', { id: ids.silver, cx: '50%', cy: '50%', r: '50%' });
    silver.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#d8e4f0', 'stop-opacity': 0.42 }));
    silver.appendChild(svgEl('stop', { offset: '55%', 'stop-color': '#8aa0b8', 'stop-opacity': 0.16 }));
    silver.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#8aa0b8', 'stop-opacity': 0 }));
    defs.appendChild(silver);

    function glassGrad(id, color) {
      const g = svgEl('linearGradient', { id, x1: '0', y1: '0', x2: '1', y2: '1' });
      g.appendChild(svgEl('stop', { offset: '0%', 'stop-color': color, 'stop-opacity': 0.42 }));
      g.appendChild(svgEl('stop', { offset: '100%', 'stop-color': color, 'stop-opacity': 0.04 }));
      defs.appendChild(g);
    }
    glassGrad(ids.glassR, '#c43b4a');
    glassGrad(ids.glassB, '#4a78b4');
    glassGrad(ids.glassG, '#3a8a58');
    glassGrad(ids.glassY, '#d4b45a');

    const fire = svgEl('radialGradient', { id: ids.fire, cx: '50%', cy: '50%', r: '50%' });
    fire.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#ffb45a', 'stop-opacity': 0.72 }));
    fire.appendChild(svgEl('stop', { offset: '40%', 'stop-color': '#d45a22', 'stop-opacity': 0.32 }));
    fire.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#8a2010', 'stop-opacity': 0 }));
    defs.appendChild(fire);

    const blood = svgEl('radialGradient', { id: ids.blood, cx: '50%', cy: '45%', r: '55%' });
    blood.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#8a1420', 'stop-opacity': 0.95 }));
    blood.appendChild(svgEl('stop', { offset: '70%', 'stop-color': '#5a0c14', 'stop-opacity': 0.9 }));
    blood.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#2a060a', 'stop-opacity': 0.85 }));
    defs.appendChild(blood);

    const smoke = svgEl('radialGradient', { id: ids.smoke, cx: '50%', cy: '50%', r: '50%' });
    smoke.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#8a8478', 'stop-opacity': 0.38 }));
    smoke.appendChild(svgEl('stop', { offset: '70%', 'stop-color': '#4a463e', 'stop-opacity': 0.16 }));
    smoke.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#2a2824', 'stop-opacity': 0 }));
    defs.appendChild(smoke);

    const star = svgEl('radialGradient', { id: ids.star, cx: '50%', cy: '50%', r: '50%' });
    star.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#f4f0d8', 'stop-opacity': 0.95 }));
    star.appendChild(svgEl('stop', { offset: '45%', 'stop-color': '#c9d4ee', 'stop-opacity': 0.35 }));
    star.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#8aa0c8', 'stop-opacity': 0 }));
    defs.appendChild(star);

    addPattern(defs, ids.silk, 14, (p) => {
      p.appendChild(svgEl('rect', { width: 14, height: 14, fill: '#6a1c28' }));
      p.appendChild(svgEl('path', { d: 'M0 4 Q7 1 14 4 M0 10 Q7 7 14 10', stroke: '#c9a15b', 'stroke-width': 0.55, fill: 'none', opacity: 0.55 }));
      p.appendChild(svgEl('path', { d: 'M3 0 V14 M10 0 V14', stroke: '#8a2834', 'stroke-width': 0.45, opacity: 0.5 }));
    });

    addPattern(defs, ids.slate, 16, (p) => {
      p.appendChild(svgEl('rect', { width: 16, height: 16, fill: '#2a3038' }));
      p.appendChild(svgEl('polygon', { points: '0,2 8,0 16,2 16,8 8,10 0,8', fill: '#3a4450', stroke: '#1a2028', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('polygon', { points: '0,9 8,7 16,9 16,15 8,16 0,15', fill: '#323a44', stroke: '#1a2028', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('path', { d: 'M2 4 L7 3 M9 12 L14 11', stroke: '#6a7a88', 'stroke-width': 0.45, opacity: 0.45 }));
    });

    const witch = svgEl('radialGradient', { id: ids.witch, cx: '50%', cy: '50%', r: '50%' });
    witch.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#7dff9a', 'stop-opacity': 0.72 }));
    witch.appendChild(svgEl('stop', { offset: '40%', 'stop-color': '#2aaa58', 'stop-opacity': 0.32 }));
    witch.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#146030', 'stop-opacity': 0 }));
    defs.appendChild(witch);

    addPattern(defs, ids.bone, 18, (p) => {
      p.appendChild(svgEl('rect', { width: 18, height: 18, fill: '#c8c0a8' }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 0.5, width: 8, height: 8, fill: '#d4ccb4', stroke: '#8a8270', 'stroke-width': 0.5 }));
      p.appendChild(svgEl('rect', { x: 9.5, y: 0.5, width: 8, height: 8, fill: '#bbb49c', stroke: '#8a8270', 'stroke-width': 0.5 }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 9.5, width: 8, height: 8, fill: '#cfc6ae', stroke: '#8a8270', 'stroke-width': 0.5 }));
      p.appendChild(svgEl('rect', { x: 9.5, y: 9.5, width: 8, height: 8, fill: '#d8d0b8', stroke: '#8a8270', 'stroke-width': 0.5 }));
      p.appendChild(svgEl('circle', { cx: 4.2, cy: 4.4, r: 1.1, fill: '#efe6d2', opacity: 0.55 }));
      p.appendChild(svgEl('path', { d: 'M11 12 H16 M12 14 H15', stroke: '#9a9280', 'stroke-width': 0.45, opacity: 0.6 }));
    });

    addPattern(defs, ids.lichen, 16, (p) => {
      p.appendChild(svgEl('rect', { width: 16, height: 16, fill: '#3a3a22', opacity: 0 }));
      p.appendChild(svgEl('ellipse', { cx: 4, cy: 5, rx: 3.2, ry: 2.2, fill: '#c4b43a', opacity: 0.38 }));
      p.appendChild(svgEl('ellipse', { cx: 11, cy: 4, rx: 2.6, ry: 1.8, fill: '#d4c44a', opacity: 0.32 }));
      p.appendChild(svgEl('ellipse', { cx: 8, cy: 12, rx: 3.4, ry: 2.1, fill: '#b8a832', opacity: 0.34 }));
      p.appendChild(svgEl('circle', { cx: 13, cy: 11, r: 1.4, fill: '#e0d060', opacity: 0.28 }));
    });

    addPattern(defs, ids.water, 20, (p) => {
      p.appendChild(svgEl('rect', { width: 20, height: 20, fill: '#0c1418' }));
      p.appendChild(svgEl('path', { d: 'M0 5 Q5 2 10 5 T20 4', stroke: '#1a3038', fill: 'none', 'stroke-width': 1.1 }));
      p.appendChild(svgEl('path', { d: 'M0 12 Q6 9 12 13 T20 11', stroke: '#163038', fill: 'none', 'stroke-width': 0.9 }));
      p.appendChild(svgEl('ellipse', { cx: 6, cy: 8, rx: 2.4, ry: 0.7, fill: '#1c3a42', opacity: 0.45 }));
      p.appendChild(svgEl('ellipse', { cx: 15, cy: 16, rx: 2.1, ry: 0.6, fill: '#142830', opacity: 0.4 }));
    });

    addPattern(defs, ids.blackMarble, 24, (p) => {
      p.appendChild(svgEl('rect', { width: 24, height: 24, fill: '#16141a' }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 0.5, width: 11, height: 11, fill: '#1c1a22', stroke: '#3a3444', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 12.5, y: 0.5, width: 11, height: 11, fill: '#121016', stroke: '#3a3444', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 12.5, width: 11, height: 11, fill: '#1a1820', stroke: '#3a3444', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 12.5, y: 12.5, width: 11, height: 11, fill: '#201e28', stroke: '#3a3444', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('path', { d: 'M3 7 Q8 4 11 10 M14 16 Q18 13 22 18', stroke: '#8a8498', 'stroke-width': 0.4, fill: 'none', opacity: 0.35 }));
    });

    addPattern(defs, ids.whiteMarble, 24, (p) => {
      p.appendChild(svgEl('rect', { width: 24, height: 24, fill: '#d8d4cc' }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 0.5, width: 11, height: 11, fill: '#ece8e0', stroke: '#b0aaa0', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 12.5, y: 0.5, width: 11, height: 11, fill: '#cfcac0', stroke: '#b0aaa0', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 0.5, y: 12.5, width: 11, height: 11, fill: '#d4cfc6', stroke: '#b0aaa0', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('rect', { x: 12.5, y: 12.5, width: 11, height: 11, fill: '#e4e0d8', stroke: '#b0aaa0', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('path', { d: 'M4 8 Q9 5 12 11 M15 15 Q19 13 22 17', stroke: '#c4beb4', 'stroke-width': 0.45, fill: 'none', opacity: 0.6 }));
    });

    addPattern(defs, ids.dirt, 16, (p) => {
      p.appendChild(svgEl('rect', { width: 16, height: 16, fill: '#2a2016' }));
      p.appendChild(svgEl('circle', { cx: 4, cy: 5, r: 1.2, fill: '#3a2c1c' }));
      p.appendChild(svgEl('circle', { cx: 11, cy: 4, r: 0.9, fill: '#1e1810' }));
      p.appendChild(svgEl('circle', { cx: 8, cy: 12, r: 1.4, fill: '#342818' }));
      p.appendChild(svgEl('path', { d: 'M1 13 Q7 9 15 14', stroke: '#241c12', fill: 'none', 'stroke-width': 0.7 }));
    });

    addPattern(defs, ids.crypt, 18, (p) => {
      p.appendChild(svgEl('rect', { width: 18, height: 18, fill: '#2c2824' }));
      p.appendChild(svgEl('rect', { x: 0.6, y: 0.6, width: 16.8, height: 16.8, fill: '#3a342e', stroke: '#1a1612', 'stroke-width': 0.7 }));
      p.appendChild(svgEl('rect', { x: 3, y: 3, width: 12, height: 12, fill: '#4a4338', stroke: '#2a241e', 'stroke-width': 0.6 }));
      p.appendChild(svgEl('path', { d: 'M5 9 H13 M9 5 V13', stroke: '#6d6254', 'stroke-width': 0.5, opacity: 0.55 }));
    });

    const coldFlame = svgEl('radialGradient', { id: ids.coldFlame, cx: '50%', cy: '50%', r: '50%' });
    coldFlame.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#f4fbff', 'stop-opacity': 0.95 }));
    coldFlame.appendChild(svgEl('stop', { offset: '40%', 'stop-color': '#c8e4f4', 'stop-opacity': 0.45 }));
    coldFlame.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#6a90b0', 'stop-opacity': 0 }));
    defs.appendChild(coldFlame);

    const blueGlow = svgEl('linearGradient', { id: ids.blueGlow, x1: '0', y1: '0', x2: '1', y2: '0' });
    blueGlow.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#4aa0e8', 'stop-opacity': 0.08 }));
    blueGlow.appendChild(svgEl('stop', { offset: '50%', 'stop-color': '#8ad4ff', 'stop-opacity': 0.55 }));
    blueGlow.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#4aa0e8', 'stop-opacity': 0.08 }));
    defs.appendChild(blueGlow);

    return {
      cobble: 'url(#' + ids.cobble + ')',
      flag: 'url(#' + ids.flag + ')',
      stone: 'url(#' + ids.stone + ')',
      earth: 'url(#' + ids.earth + ')',
      wood: 'url(#' + ids.wood + ')',
      cliff: 'url(#' + ids.cliff + ')',
      rain: 'url(#' + ids.rain + ')',
      marble: 'url(#' + ids.marble + ')',
      carpet: 'url(#' + ids.carpet + ')',
      masonry: 'url(#' + ids.masonry + ')',
      plank: 'url(#' + ids.plank + ')',
      mosaic: 'url(#' + ids.mosaic + ')',
      oak: 'url(#' + ids.oak + ')',
      lace: 'url(#' + ids.lace + ')',
      shaft: 'url(#' + ids.shaft + ')',
      drop: 'url(#' + ids.drop + ')',
      wallShadow: 'url(#' + ids.wallShadow + ')',
      torch: 'url(#' + ids.torch + ')',
      mist: 'url(#' + ids.mist + ')',
      wet: 'url(#' + ids.wet + ')',
      heart: 'url(#' + ids.heart + ')',
      silver: 'url(#' + ids.silver + ')',
      glassR: 'url(#' + ids.glassR + ')',
      glassB: 'url(#' + ids.glassB + ')',
      glassG: 'url(#' + ids.glassG + ')',
      glassY: 'url(#' + ids.glassY + ')',
      fire: 'url(#' + ids.fire + ')',
      blood: 'url(#' + ids.blood + ')',
      smoke: 'url(#' + ids.smoke + ')',
      star: 'url(#' + ids.star + ')',
      silk: 'url(#' + ids.silk + ')',
      slate: 'url(#' + ids.slate + ')',
      witch: 'url(#' + ids.witch + ')',
      bone: 'url(#' + ids.bone + ')',
      lichen: 'url(#' + ids.lichen + ')',
      water: 'url(#' + ids.water + ')',
      blackMarble: 'url(#' + ids.blackMarble + ')',
      whiteMarble: 'url(#' + ids.whiteMarble + ')',
      dirt: 'url(#' + ids.dirt + ')',
      crypt: 'url(#' + ids.crypt + ')',
      coldFlame: 'url(#' + ids.coldFlame + ')',
      blueGlow: 'url(#' + ids.blueGlow + ')',
    };
  }

  function floorFill(paints, kind) {
    if (kind === 'flagstone' || kind === 'flag') return paints.flag;
    if (kind === 'stone') return paints.stone;
    if (kind === 'earth') return paints.earth;
    if (kind === 'wood') return paints.wood;
    if (kind === 'cliff') return paints.cliff;
    if (kind === 'marble') return paints.marble;
    if (kind === 'carpet') return paints.carpet;
    if (kind === 'masonry') return paints.masonry;
    if (kind === 'plank' || kind === 'planks') return paints.plank;
    if (kind === 'mosaic') return paints.mosaic;
    if (kind === 'oak' || kind === 'panel') return paints.oak;
    if (kind === 'lace') return paints.lace;
    if (kind === 'shaft') return paints.shaft;
    if (kind === 'drop') return paints.drop;
    if (kind === 'slate' || kind === 'roof') return paints.slate;
    if (kind === 'bone') return paints.bone;
    if (kind === 'water' || kind === 'brackish') return paints.water;
    if (kind === 'blackmarble' || kind === 'black-marble') return paints.blackMarble;
    if (kind === 'whitemarble' || kind === 'white-marble') return paints.whiteMarble;
    if (kind === 'dirt') return paints.dirt;
    if (kind === 'crypt') return paints.crypt;
    return paints.cobble;
  }

  function octagonPoints(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      pts.push((cx + Math.cos(a) * r).toFixed(2) + ',' + (cy + Math.sin(a) * r).toFixed(2));
    }
    return pts.join(' ');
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
      fill: wall.bone ? paints.bone : wall.oak ? paints.oak : paints.stone,
      stroke: ruined ? '#6a5a48' : wall.bone ? '#6a6250' : '#1a1612',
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
      fill: door.steel ? '#8a9098' : door.bronze ? '#8a6230' : door.broken ? '#3a2a1c' : paints.wood,
      stroke: door.steel ? '#d8e4ee' : door.bronze ? '#c9a15b' : '#1a120c',
      'stroke-width': 1.4,
      opacity: door.broken ? 0.75 : 1,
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
    if (door.iron || door.steel) {
      group.appendChild(svgEl('path', {
        d: `M${x + 3},${y + 2} H${x + w - 3} M${x + 3},${y + Math.max(h, 6) - 2} H${x + w - 3}`,
        stroke: door.steel ? '#e8eef4' : '#8a8478', 'stroke-width': 1.2,
      }));
    }
    if (door.glow) {
      group.appendChild(svgEl('rect', {
        x: x - 2, y: y - 2, width: w + 4, height: Math.max(h, 6) + 4,
        fill: 'none', stroke: '#d8e8f4', 'stroke-width': 1.1, opacity: 0.55,
      }));
    }
  }

  function drawPortcullis(group, gate) {
    const x = gx(gate.x);
    const y = gy(gate.y);
    const w = gate.w * SQ;
    const h = gate.h * SQ;
    const iron = !!gate.iron;
    const bar = iron ? '#c8d0d8' : '#8a3a28';
    const cross = iron ? '#8a9098' : '#6a2e22';
    const frame = iron ? '#e8eef4' : '#c46a3a';
    group.appendChild(svgEl('rect', {
      x, y, width: Math.max(w, 8), height: Math.max(h, 8), fill: '#121014', opacity: 0.72,
    }));
    const vertical = h >= w;
    if (vertical) {
      const bars = Math.max(4, Math.round(gate.h * 3));
      for (let i = 0; i <= bars; i++) {
        const by = y + (i * h) / bars;
        group.appendChild(svgEl('line', {
          x1: x, y1: by, x2: x + w, y2: by, stroke: bar, 'stroke-width': 1.8,
        }));
      }
      const cols = Math.max(2, Math.round(gate.w * 2));
      for (let i = 0; i <= cols; i++) {
        const bx = x + (i * w) / cols;
        group.appendChild(svgEl('line', {
          x1: bx, y1: y, x2: bx, y2: y + h, stroke: cross, 'stroke-width': 1.3,
        }));
      }
    } else {
      const bars = Math.max(4, Math.round(gate.w * 3));
      for (let i = 0; i <= bars; i++) {
        const bx = x + (i * w) / bars;
        group.appendChild(svgEl('line', {
          x1: bx, y1: y, x2: bx, y2: y + h, stroke: bar, 'stroke-width': 1.8,
        }));
      }
      const rows = Math.max(2, Math.round(gate.h * 2));
      for (let i = 0; i <= rows; i++) {
        const by = y + (i * h) / rows;
        group.appendChild(svgEl('line', {
          x1: x, y1: by, x2: x + w, y2: by, stroke: cross, 'stroke-width': 1.3,
        }));
      }
    }
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: 'none', stroke: frame, 'stroke-width': 1.4,
    }));
  }

  function drawTorch(group, torch, paints) {
    const cx = gx(torch.x);
    const cy = gy(torch.y);
    const r = (torch.r || 2.4) * SQ;
    const glow = svgEl('circle', { cx, cy, r, fill: paints.torch });
    glow.appendChild(svgEl('animate', {
      attributeName: 'opacity',
      values: '0.7;1;0.78;1;0.7',
      dur: (2.2 + ((torch.x * 7 + torch.y * 3) % 1.4)).toFixed(2) + 's',
      repeatCount: 'indefinite',
    }));
    group.appendChild(glow);
    group.appendChild(svgEl('rect', {
      x: cx - 1.4, y: cy + 2.4, width: 2.8, height: 4.2, fill: '#4a4034', stroke: '#1a1612', 'stroke-width': 0.6,
    }));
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

  function drawCircleFloor(group, item, paints) {
    group.appendChild(svgEl('circle', {
      cx: gx(item.cx), cy: gy(item.cy), r: item.r * SQ,
      fill: floorFill(paints, item.floor || 'flagstone'),
      stroke: item.stroke || '#1a1612',
      'stroke-width': item.strokeWidth == null ? 1.6 : item.strokeWidth,
    }));
  }

  function drawOctagonFloor(group, item, paints) {
    group.appendChild(svgEl('polygon', {
      points: octagonPoints(gx(item.cx), gy(item.cy), item.r * SQ),
      fill: floorFill(paints, item.floor || 'flagstone'),
      stroke: item.stroke || '#1a1612',
      'stroke-width': item.strokeWidth == null ? 1.8 : item.strokeWidth,
    }));
  }

  function drawRing(group, ring, paints) {
    const cx = gx(ring.cx);
    const cy = gy(ring.cy);
    const ro = ring.rOuter * SQ;
    const ri = ring.rInner * SQ;
    const d = 'M' + (cx + ro) + ',' + cy
      + ' A' + ro + ',' + ro + ' 0 1 0 ' + (cx - ro) + ',' + cy
      + ' A' + ro + ',' + ro + ' 0 1 0 ' + (cx + ro) + ',' + cy
      + ' M' + (cx + ri) + ',' + cy
      + ' A' + ri + ',' + ri + ' 0 1 1 ' + (cx - ri) + ',' + cy
      + ' A' + ri + ',' + ri + ' 0 1 1 ' + (cx + ri) + ',' + cy;
    group.appendChild(svgEl('path', {
      d, fill: paints.stone, 'fill-rule': 'evenodd',
      stroke: '#1a1612', 'stroke-width': 2, filter: paints.wallShadow,
    }));
  }

  function drawOctagonWall(group, wall, paints) {
    const cx = gx(wall.cx);
    const cy = gy(wall.cy);
    group.appendChild(svgEl('polygon', {
      points: octagonPoints(cx, cy, wall.rOuter * SQ),
      fill: paints.stone, stroke: '#1a1612', 'stroke-width': 2, filter: paints.wallShadow,
    }));
    group.appendChild(svgEl('polygon', {
      points: octagonPoints(cx, cy, wall.rInner * SQ),
      fill: floorFill(paints, wall.floor || 'flagstone'),
      stroke: '#6d6254', 'stroke-width': 1,
    }));
  }

  function drawDome(group, dome) {
    group.appendChild(svgEl('circle', {
      cx: gx(dome.cx), cy: gy(dome.cy), r: dome.r * SQ,
      fill: 'none', stroke: dome.stroke || '#8a7a58',
      'stroke-width': 1.3, 'stroke-dasharray': '5 3', opacity: 0.7,
    }));
    group.appendChild(svgEl('circle', {
      cx: gx(dome.cx), cy: gy(dome.cy), r: dome.r * SQ * 0.55,
      fill: 'none', stroke: '#6a5a40', 'stroke-width': 0.8, 'stroke-dasharray': '3 3', opacity: 0.5,
    }));
  }

  function drawColumn(group, col, paints) {
    const cx = gx(col.x);
    const cy = gy(col.y);
    const r = (col.r || 0.38) * SQ;
    group.appendChild(svgEl('circle', {
      cx, cy, r, fill: paints.stone, stroke: '#1a1612', 'stroke-width': 1.3, filter: paints.wallShadow,
    }));
    group.appendChild(svgEl('circle', { cx, cy, r: r * 0.55, fill: 'none', stroke: '#6d6254', 'stroke-width': 0.8 }));
  }

  function drawStairs(group, stair, paints) {
    const x = gx(stair.x);
    const y = gy(stair.y);
    const w = stair.w * SQ;
    const h = stair.h * SQ;
    const vertical = stair.dir === 'north' || stair.dir === 'south' || h >= w;
    const steps = stair.steps || Math.max(4, Math.round((vertical ? stair.h : stair.w) * 2));
    const wood = !!stair.wood;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: wood ? paints.wood : paints.stone, stroke: '#1a1612', 'stroke-width': 1.2,
    }));
    for (let i = 1; i < steps; i++) {
      if (vertical) {
        const sy = y + (i * h) / steps;
        group.appendChild(svgEl('line', { x1: x, y1: sy, x2: x + w, y2: sy, stroke: wood ? '#2a1b10' : '#2a241e', 'stroke-width': 1 }));
      } else {
        const sx = x + (i * w) / steps;
        group.appendChild(svgEl('line', { x1: sx, y1: y, x2: sx, y2: y + h, stroke: wood ? '#2a1b10' : '#2a241e', 'stroke-width': 1 }));
      }
    }
    if (wood) {
      group.appendChild(svgEl('rect', {
        x: x + 1.5, y: y + 1.5, width: Math.max(0, w - 3), height: Math.max(0, h - 3),
        fill: 'none', stroke: '#6a4a2c', 'stroke-width': 0.7, opacity: 0.7,
      }));
    }
    const arrow = svgEl('text', {
      x: x + w / 2, y: y + h / 2 + 3, fill: '#f0d59a', 'font-size': 9,
      'font-family': 'Palatino, Georgia, serif', 'text-anchor': 'middle', 'font-weight': 700,
    });
    arrow.textContent = stair.dir === 'south' || stair.dir === 'down' ? '▼' : stair.dir === 'west' ? '◀' : stair.dir === 'east' ? '▶' : '▲';
    group.appendChild(arrow);
  }

  function drawSpiral(group, spiral, paints) {
    const cx = gx(spiral.cx);
    const cy = gy(spiral.cy);
    const rOuter = spiral.rOuter * SQ;
    const rInner = (spiral.rInner || 0.8) * SQ;
    const steps = spiral.steps || 18;
    const rot = spiral.rot || 0;
    group.appendChild(svgEl('circle', {
      cx, cy, r: rOuter, fill: '#2a241e', stroke: '#1a1612', 'stroke-width': 1.2,
    }));
    for (let i = 0; i < steps; i++) {
      const a0 = rot + (i / steps) * Math.PI * 2;
      const a1 = rot + ((i + 0.88) / steps) * Math.PI * 2;
      const pts = [
        [cx + Math.cos(a0) * rInner, cy + Math.sin(a0) * rInner],
        [cx + Math.cos(a0) * rOuter, cy + Math.sin(a0) * rOuter],
        [cx + Math.cos(a1) * rOuter, cy + Math.sin(a1) * rOuter],
        [cx + Math.cos(a1) * rInner, cy + Math.sin(a1) * rInner],
      ].map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
      group.appendChild(svgEl('polygon', {
        points: pts,
        fill: i % 2 ? '#5a5144' : '#4a4338',
        stroke: '#2a241e', 'stroke-width': 0.6,
      }));
    }
    group.appendChild(svgEl('circle', {
      cx, cy, r: rInner, fill: spiral.shaft ? '#0a090c' : paints.stone,
      stroke: '#1a1612', 'stroke-width': 1.4,
    }));
    if (spiral.shaft) {
      group.appendChild(svgEl('circle', {
        cx, cy, r: rInner * 0.55, fill: '#050406', stroke: '#3a3344', 'stroke-width': 0.8,
      }));
    }
  }

  function drawStatue(group, statue) {
    const cx = gx(statue.x);
    const cy = gy(statue.y);
    const kind = statue.kind || 'knight';
    if (kind === 'dragon') {
      group.appendChild(svgEl('ellipse', {
        cx, cy, rx: 8, ry: 6, fill: '#5a5144', stroke: '#1a1612', 'stroke-width': 1.1,
      }));
      group.appendChild(svgEl('polygon', {
        points: (cx + 8) + ',' + cy + ' ' + (cx + 13) + ',' + (cy - 3) + ' ' + (cx + 13) + ',' + (cy + 3),
        fill: '#4a4338', stroke: '#1a1612', 'stroke-width': 0.8,
      }));
      const eyeL = svgEl('circle', { cx: cx + 3, cy: cy - 1.6, r: 1.3, fill: '#f0a040' });
      const eyeR = svgEl('circle', { cx: cx + 3, cy: cy + 1.6, r: 1.3, fill: '#f0a040' });
      eyeL.appendChild(svgEl('animate', { attributeName: 'opacity', values: '0.45;1;0.55;1;0.45', dur: '1.8s', repeatCount: 'indefinite' }));
      eyeR.appendChild(svgEl('animate', { attributeName: 'opacity', values: '0.5;1;0.6;1;0.5', dur: '2.1s', repeatCount: 'indefinite' }));
      group.appendChild(eyeL);
      group.appendChild(eyeR);
    } else if (kind === 'armor') {
      group.appendChild(svgEl('rect', {
        x: cx - 5, y: cy - 7, width: 10, height: 14, rx: 2,
        fill: statue.blood ? '#6a3030' : '#7a7468', stroke: '#1a1612', 'stroke-width': 1,
      }));
      group.appendChild(svgEl('circle', { cx, cy: cy - 8, r: 3.2, fill: '#8a8478', stroke: '#1a1612', 'stroke-width': 0.8 }));
      group.appendChild(svgEl('rect', { x: cx - 1.2, y: cy - 2, width: 2.4, height: 8, fill: '#c9a15b' }));
    } else {
      group.appendChild(svgEl('rect', {
        x: cx - 4.5, y: cy - 6, width: 9, height: 13, fill: '#5a5144', stroke: '#1a1612', 'stroke-width': 1,
      }));
      group.appendChild(svgEl('circle', { cx, cy: cy - 7.5, r: 3, fill: '#6a6258', stroke: '#1a1612', 'stroke-width': 0.8 }));
      group.appendChild(svgEl('rect', {
        x: cx + 4, y: cy - 8, width: 1.6, height: 12, fill: statue.blade ? '#d8e4ee' : '#8a8478',
      }));
    }
  }

  function drawArrowSlit(group, slit) {
    const x = gx(slit.x);
    const y = gy(slit.y);
    const vertical = slit.facing === 'east' || slit.facing === 'west';
    const w = vertical ? 0.18 * SQ : 0.5 * SQ;
    const h = vertical ? 0.5 * SQ : 0.18 * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#0c1018', stroke: '#8a7a58', 'stroke-width': 0.8,
    }));
  }

  function drawCobweb(group, web) {
    const cx = gx(web.x);
    const cy = gy(web.y);
    const r = (web.r || 1.4) * SQ;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + (web.rot || 0);
      group.appendChild(svgEl('line', {
        x1: cx, y1: cy, x2: cx + Math.cos(a) * r, y2: cy + Math.sin(a) * r,
        stroke: '#c8c0b4', 'stroke-width': 0.55, opacity: 0.45,
      }));
    }
    [0.35, 0.62, 0.88].forEach((t) => {
      group.appendChild(svgEl('circle', {
        cx, cy, r: r * t, fill: 'none', stroke: '#d8d0c4', 'stroke-width': 0.5, opacity: 0.38,
      }));
    });
  }

  function drawChandelier(group, light, paints) {
    const cx = gx(light.x);
    const cy = gy(light.y);
    group.appendChild(svgEl('circle', { cx, cy, r: (light.r || 2.6) * SQ, fill: paints.torch }));
    group.appendChild(svgEl('circle', { cx, cy, r: 7, fill: 'none', stroke: '#c9a15b', 'stroke-width': 1.2 }));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      group.appendChild(svgEl('circle', {
        cx: cx + Math.cos(a) * 7, cy: cy + Math.sin(a) * 7, r: 1.5, fill: '#e8f0f8', stroke: '#8ab0c8', 'stroke-width': 0.5,
      }));
    }
    group.appendChild(svgEl('circle', { cx, cy, r: 2.2, fill: '#fff4c8' }));
  }

  function drawOrgan(group, organ, paints) {
    const x = gx(organ.x);
    const y = gy(organ.y);
    const w = organ.w * SQ;
    const h = organ.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#2a1c12', stroke: '#c9a15b', 'stroke-width': 1.3,
    }));
    const pipes = organ.pipes || 9;
    for (let i = 0; i < pipes; i++) {
      const px = x + 3 + i * ((w - 6) / pipes);
      const ph = h * (0.35 + ((i * 3) % 5) * 0.1);
      group.appendChild(svgEl('rect', {
        x: px, y: y + h - ph - 2, width: Math.max(2, (w - 8) / pipes - 1), height: ph,
        fill: i % 2 ? '#c9a15b' : '#8a8478', stroke: '#3a2a14', 'stroke-width': 0.5,
      }));
    }
    group.appendChild(svgEl('rect', {
      x: x + 2, y: y + h - 5, width: w - 4, height: 3.5, fill: paints.wood,
    }));
  }

  function drawTable(group, table, paints) {
    const x = gx(table.x);
    const y = gy(table.y);
    const w = table.w * SQ;
    const h = table.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 2,
      fill: table.oak ? '#4a2e1c' : '#5a1c22', stroke: table.oak ? '#2a1b10' : '#c9a15b', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: w - 6, height: h - 6, fill: table.oak ? '#5a3a22' : paints.wood, opacity: table.oak ? 0.55 : 0.35,
    }));
    if (table.china) {
      const n = Math.max(4, Math.round((h >= w ? table.h : table.w) * 2));
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        const px = h >= w ? x + w * 0.5 : x + t * w;
        const py = h >= w ? y + t * h : y + h * 0.5;
        group.appendChild(svgEl('circle', { cx: px - 3, cy: py, r: 1.6, fill: '#d8d0c4', opacity: 0.8 }));
        group.appendChild(svgEl('rect', { x: px + 2, y: py - 0.6, width: 4.2, height: 1.1, fill: '#c8c0b0', opacity: 0.75 }));
      }
    }
    const seats = table.seats || 8;
    const vertical = h >= w;
    for (let i = 0; i < seats; i++) {
      const t = (i + 0.5) / seats;
      if (vertical) {
        group.appendChild(svgEl('rect', { x: x - 5, y: y + t * h - 3, width: 4, height: 6, fill: '#3a2718', stroke: '#1a120c' }));
        group.appendChild(svgEl('rect', { x: x + w + 1, y: y + t * h - 3, width: 4, height: 6, fill: '#3a2718', stroke: '#1a120c' }));
        group.appendChild(svgEl('circle', { cx: x + w * 0.35, cy: y + t * h, r: 1.5, fill: '#d8e4ee', opacity: 0.8 }));
        group.appendChild(svgEl('circle', { cx: x + w * 0.65, cy: y + t * h, r: 1.3, fill: '#c9a15b' }));
      } else {
        group.appendChild(svgEl('rect', { x: x + t * w - 3, y: y - 5, width: 6, height: 4, fill: '#3a2718', stroke: '#1a120c' }));
        group.appendChild(svgEl('rect', { x: x + t * w - 3, y: y + h + 1, width: 6, height: 4, fill: '#3a2718', stroke: '#1a120c' }));
      }
    }
  }

  function drawMirror(group, mirror) {
    const x = gx(mirror.x);
    const y = gy(mirror.y);
    const w = (mirror.w || 0.7) * SQ;
    const h = (mirror.h || 0.28) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#8aa0b4', stroke: '#c9a15b', 'stroke-width': 0.9, opacity: 0.85,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 2) + ',' + (y + 2) + ' L' + (x + w - 3) + ',' + (y + h - 2),
      stroke: '#e8f0f8', 'stroke-width': 0.7, opacity: 0.7,
    }));
    if (mirror.cracked) {
      group.appendChild(svgEl('path', {
        d: 'M' + (x + w * 0.35) + ',' + (y + 1) + ' L' + (x + w * 0.55) + ',' + (y + h * 0.45)
          + ' L' + (x + w * 0.28) + ',' + (y + h - 1) + ' M' + (x + w * 0.55) + ',' + (y + h * 0.45)
          + ' L' + (x + w - 2) + ',' + (y + h * 0.7),
        fill: 'none', stroke: '#d8e4ee', 'stroke-width': 0.8, opacity: 0.9,
      }));
    }
  }

  function drawPew(group, pew, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(pew.x), y: gy(pew.y), width: pew.w * SQ, height: pew.h * SQ,
      fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1, opacity: pew.broken ? 0.7 : 1,
      transform: pew.shift ? 'translate(' + pew.shift + ',0)' : null,
    }));
  }

  function drawAltar(group, altar, paints) {
    const x = gx(altar.x);
    const y = gy(altar.y);
    const w = altar.w * SQ;
    const h = altar.h * SQ;
    group.appendChild(svgEl('rect', {
      x: x - 6, y: y - 6, width: w + 12, height: h + 12, fill: paints.stone, stroke: '#6d6254', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#6a6258', stroke: '#c9a15b', 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + w / 2) + ',' + (y + 3) + ' L' + (x + w / 2) + ',' + (y + h - 3)
        + ' M' + (x + 4) + ',' + (y + h / 2) + ' Q' + (x + w / 2) + ',' + (y + 2) + ' ' + (x + w - 4) + ',' + (y + h / 2),
      fill: 'none', stroke: '#c9a15b', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', { cx: x + w / 2, cy: y + h / 2, r: 2.4, fill: '#d8e4ee', stroke: '#8aa0b4' }));
  }

  function drawLightShaft(group, shaft, paints) {
    const fill = shaft.color === 'blue' ? paints.glassB
      : shaft.color === 'green' ? paints.glassG
        : shaft.color === 'gold' ? paints.glassY
          : paints.glassR;
    group.appendChild(svgEl('polygon', {
      points: shaft.points.map((n, i) => (i % 2 === 0 ? gx(n) : gy(n))).join(' '),
      fill, opacity: shaft.opacity == null ? 0.85 : shaft.opacity,
    }));
  }

  function drawHeart(group, heart, paints) {
    const cx = gx(heart.x);
    const cy = gy(heart.y);
    const r = (heart.r || 1) * SQ;
    const aura = svgEl('circle', { cx, cy, r: r * 2.1, fill: paints.heart });
    aura.appendChild(svgEl('animate', {
      attributeName: 'opacity', values: '0.55;1;0.6;1;0.55', dur: '2.4s', repeatCount: 'indefinite',
    }));
    group.appendChild(aura);
    group.appendChild(svgEl('polygon', {
      points: [
        [cx, cy - r], [cx + r * 0.72, cy - r * 0.28], [cx + r * 0.55, cy + r * 0.7],
        [cx - r * 0.55, cy + r * 0.7], [cx - r * 0.72, cy - r * 0.28],
      ].map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '),
      fill: '#c41828', stroke: '#ff8a90', 'stroke-width': 1.4,
    }));
    group.appendChild(svgEl('polygon', {
      points: (cx) + ',' + (cy - r * 0.45) + ' ' + (cx + r * 0.28) + ',' + cy + ' ' + cx + ',' + (cy + r * 0.2) + ' ' + (cx - r * 0.28) + ',' + cy,
      fill: '#ff8a90', opacity: 0.7,
    }));
  }

  function drawPlate(group, plate) {
    group.appendChild(svgEl('rect', {
      x: gx(plate.x), y: gy(plate.y), width: (plate.w || 0.8) * SQ, height: (plate.h || 0.8) * SQ,
      fill: '#3a342c', stroke: '#8a7a58', 'stroke-width': 1, 'stroke-dasharray': '2 1',
    }));
  }

  function drawCarpet(group, carpet, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(carpet.x), y: gy(carpet.y), width: carpet.w * SQ, height: carpet.h * SQ,
      fill: paints.carpet, stroke: '#c9a15b', 'stroke-width': 1, rx: 2,
    }));
  }

  function drawCorpse(group, corpse) {
    const x = gx(corpse.x);
    const y = gy(corpse.y);
    group.appendChild(svgEl('ellipse', {
      cx: x, cy: y, rx: 9, ry: 4.5, fill: '#3a342c', stroke: '#1a1612', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', { cx: x - 7, cy: y, r: 2.4, fill: '#6a6258' }));
    group.appendChild(svgEl('rect', { x: x + 4, y: y + 5, width: 8, height: 1.6, fill: '#2a241e' }));
  }

  function drawSkeleton(group, skel) {
    const cx = gx(skel.x);
    const cy = gy(skel.y);
    if (skel.hanging) {
      group.appendChild(svgEl('rect', {
        x: cx - 2, y: cy - 14, width: 4, height: 5, fill: '#6a6258', stroke: '#1a1612', 'stroke-width': 0.6,
      }));
      group.appendChild(svgEl('circle', { cx, cy: cy - 8, r: 3.1, fill: '#d8d0c0', stroke: '#3a342c', 'stroke-width': 0.7 }));
      group.appendChild(svgEl('rect', {
        x: cx - 4.2, y: cy - 4.5, width: 8.4, height: 12, rx: 1.4,
        fill: skel.armor ? '#7a4a32' : '#6a6258', stroke: '#1a1612', 'stroke-width': 0.8,
      }));
      group.appendChild(svgEl('line', { x1: cx - 6, y1: cy - 2, x2: cx - 6, y2: cy + 8, stroke: '#c8c0b0', 'stroke-width': 1.1 }));
      group.appendChild(svgEl('line', { x1: cx + 6, y1: cy - 2, x2: cx + 6, y2: cy + 8, stroke: '#c8c0b0', 'stroke-width': 1.1 }));
      group.appendChild(svgEl('path', {
        d: 'M' + (cx - 5) + ',' + (cy + 1) + ' Q' + cx + ',' + (cy + 4) + ' ' + (cx + 5) + ',' + (cy + 1),
        fill: 'none', stroke: '#8a8478', 'stroke-width': 0.8,
      }));
      return;
    }
    group.appendChild(svgEl('circle', { cx, cy: cy - 6, r: 3, fill: '#d8d0c0', stroke: '#3a342c', 'stroke-width': 0.7 }));
    group.appendChild(svgEl('rect', { x: cx - 3.5, y: cy - 3, width: 7, height: 10, fill: '#6a6258', stroke: '#1a1612', 'stroke-width': 0.8 }));
    group.appendChild(svgEl('line', { x1: cx + 4, y1: cy - 8, x2: cx + 4, y2: cy + 8, stroke: '#8a3a28', 'stroke-width': 1.4 }));
  }

  function drawDesk(group, desk, paints) {
    const x = gx(desk.x);
    const y = gy(desk.y);
    const w = (desk.w || 1.4) * SQ;
    const h = (desk.h || 0.8) * SQ;
    const fill = desk.black ? '#1a1410' : paints.wood;
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill, stroke: desk.black ? '#c9a15b' : '#1a120c', 'stroke-width': 1.1 }));
    group.appendChild(svgEl('rect', { x: x + 3, y: y + 3, width: w * 0.45, height: h - 6, fill: '#d8c8a0' }));
    group.appendChild(svgEl('circle', { cx: x + w - 6, cy: y + h / 2, r: 2, fill: '#1a1410' }));
    if (desk.stool) {
      group.appendChild(svgEl('circle', {
        cx: x + w / 2, cy: y + h + 8, r: 5.2, fill: '#3a2718', stroke: '#1a120c', 'stroke-width': 0.9,
      }));
      group.appendChild(svgEl('circle', { cx: x + w / 2, cy: y + h + 8, r: 2, fill: '#5a3c24' }));
    }
  }

  function drawBalcony(group, balcony) {
    group.appendChild(svgEl('rect', {
      x: gx(balcony.x), y: gy(balcony.y), width: balcony.w * SQ, height: balcony.h * SQ,
      fill: 'none', stroke: '#c9a15b', 'stroke-width': 1.3, 'stroke-dasharray': '4 3', opacity: 0.8,
    }));
  }

  function drawAlcove(group, alcove, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(alcove.x), y: gy(alcove.y), width: alcove.w * SQ, height: alcove.h * SQ,
      fill: paints.stone, stroke: '#6d6254', 'stroke-width': 1, opacity: 0.9,
    }));
  }

  function drawDais(group, dais, paints) {
    const x = gx(dais.x);
    const y = gy(dais.y);
    const w = dais.w * SQ;
    const h = dais.h * SQ;
    group.appendChild(svgEl('rect', {
      x: x - 4, y: y - 4, width: w + 8, height: h + 8, fill: '#8a8478', stroke: '#3a342c', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.marble, stroke: '#c9a15b', 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 4, y: y + 4, width: Math.max(0, w - 8), height: Math.max(0, h - 8),
      fill: 'none', stroke: '#efe6d2', 'stroke-width': 0.7, opacity: 0.55,
    }));
  }

  function drawThrone(group, throne, paints) {
    const facing = throne.facing || 'south';
    const vertical = facing === 'north' || facing === 'south';
    const w = (throne.w || (vertical ? 1.15 : 1.35)) * SQ;
    const h = (throne.h || (vertical ? 1.35 : 1.15)) * SQ;
    const x = gx(throne.x) - w / 2;
    const y = gy(throne.y) - h / 2;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 2, fill: '#2a1a10', stroke: '#c9a15b', 'stroke-width': 1.2,
    }));
    if (facing === 'south') {
      group.appendChild(svgEl('rect', { x: x + 2, y: y + 2, width: w - 4, height: h * 0.38, fill: '#4a2c18', stroke: '#1a120c' }));
      group.appendChild(svgEl('rect', { x: x + 4, y: y + h * 0.42, width: w - 8, height: h * 0.42, fill: '#6a1c22' }));
    } else if (facing === 'north') {
      group.appendChild(svgEl('rect', { x: x + 2, y: y + h * 0.6, width: w - 4, height: h * 0.36, fill: '#4a2c18', stroke: '#1a120c' }));
      group.appendChild(svgEl('rect', { x: x + 4, y: y + h * 0.16, width: w - 8, height: h * 0.42, fill: '#6a1c22' }));
    } else if (facing === 'east') {
      group.appendChild(svgEl('rect', { x: x + 2, y: y + 2, width: w * 0.34, height: h - 4, fill: '#4a2c18', stroke: '#1a120c' }));
      group.appendChild(svgEl('rect', { x: x + w * 0.4, y: y + 4, width: w * 0.48, height: h - 8, fill: '#6a1c22' }));
    } else {
      group.appendChild(svgEl('rect', { x: x + w * 0.64, y: y + 2, width: w * 0.32, height: h - 4, fill: '#4a2c18', stroke: '#1a120c' }));
      group.appendChild(svgEl('rect', { x: x + w * 0.12, y: y + 4, width: w * 0.48, height: h - 8, fill: '#6a1c22' }));
    }
    group.appendChild(svgEl('circle', {
      cx: x + w / 2, cy: y + h / 2, r: 2.1, fill: '#c9a15b', opacity: 0.8,
    }));
    if (throne.high) {
      const hx = facing === 'east' ? x + 3 : facing === 'west' ? x + w - 7 : x + w / 2 - 2;
      const hy = facing === 'south' ? y + 3 : facing === 'north' ? y + h - 8 : y + h / 2 - 2;
      group.appendChild(svgEl('rect', { x: hx, y: hy, width: 4, height: 5, fill: paints.wood, stroke: '#c9a15b', 'stroke-width': 0.5 }));
    }
  }

  function drawCanopyBed(group, bed, paints) {
    const x = gx(bed.x);
    const y = gy(bed.y);
    const w = (bed.w || 1.15) * SQ;
    const h = (bed.h || 1.7) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#4a2030', stroke: '#1a120c', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 4, width: w - 6, height: h - 8, fill: paints.lace, opacity: 0.9,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 4, y: y + 5, width: w - 8, height: 5, fill: '#efe6d2', opacity: 0.75,
    }));
    [[x + 2, y + 2], [x + w - 2, y + 2], [x + 2, y + h - 2], [x + w - 2, y + h - 2]].forEach(([cx, cy]) => {
      group.appendChild(svgEl('circle', { cx, cy, r: 1.8, fill: '#3a2718', stroke: '#c9a15b', 'stroke-width': 0.6 }));
    });
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 2) + ',' + (y + 2) + ' L' + (x + w - 2) + ',' + (y + h - 2)
        + ' M' + (x + w - 2) + ',' + (y + 2) + ' L' + (x + 2) + ',' + (y + h - 2),
      stroke: '#efe4c0', 'stroke-width': 0.45, opacity: 0.45,
    }));
  }

  function drawBookshelf(group, shelf, paints) {
    const x = gx(shelf.x);
    const y = gy(shelf.y);
    const w = shelf.w * SQ;
    const h = shelf.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#2a1a10', stroke: '#1a120c', 'stroke-width': 1.1,
    }));
    const vertical = h >= w;
    const rows = vertical ? Math.max(3, Math.round(shelf.h * 2.2)) : Math.max(2, Math.round(shelf.w * 2));
    for (let i = 0; i < rows; i++) {
      if (vertical) {
        const by = y + 2 + i * ((h - 4) / rows);
        group.appendChild(svgEl('rect', {
          x: x + 2, y: by, width: w - 4, height: Math.max(2, (h - 6) / rows - 1),
          fill: i % 3 === 0 ? '#6a1c22' : i % 3 === 1 ? '#c9a15b' : '#3a4a38',
        }));
      } else {
        const bx = x + 2 + i * ((w - 4) / rows);
        group.appendChild(svgEl('rect', {
          x: bx, y: y + 2, width: Math.max(2, (w - 6) / rows - 1), height: h - 4,
          fill: i % 3 === 0 ? '#6a1c22' : i % 3 === 1 ? '#c9a15b' : '#3a4a38',
        }));
      }
    }
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: 'none', stroke: '#5a3c24', 'stroke-width': 0.7,
    }));
  }

  function drawScrollPile(group, pile) {
    const cx = gx(pile.x);
    const cy = gy(pile.y);
    const n = pile.n || 4;
    for (let i = 0; i < n; i++) {
      group.appendChild(svgEl('ellipse', {
        cx: cx + (i % 3) * 3 - 3, cy: cy + Math.floor(i / 3) * 3 - 2,
        rx: 6.5, ry: 2.2, fill: i % 2 ? '#d8c8a0' : '#c4b48a', stroke: '#6a5a38', 'stroke-width': 0.5,
        transform: 'rotate(' + ((i * 28) % 50 - 20) + ' ' + cx + ' ' + cy + ')',
      }));
    }
  }

  function drawChest(group, chest) {
    const x = gx(chest.x);
    const y = gy(chest.y);
    const w = (chest.w || 0.85) * SQ;
    const h = (chest.h || 0.55) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#3a2718', stroke: '#1a120c', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 1.5, y: y + 1.5, width: w - 3, height: h * 0.38, fill: '#4a3320',
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 2) + ',' + (y + 2) + ' H' + (x + w - 2) + ' M' + (x + 2) + ',' + (y + h - 2) + ' H' + (x + w - 2)
        + ' M' + (x + w / 2) + ',' + (y + 1) + ' V' + (y + h - 1),
      stroke: '#8a8478', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('rect', {
      x: x + w / 2 - 2.2, y: y + h / 2 - 1.6, width: 4.4, height: 3.4, fill: '#c9a15b', stroke: '#3a2a14', 'stroke-width': 0.5,
    }));
  }

  function drawGear(group, gear) {
    const cx = gx(gear.x);
    const cy = gy(gear.y);
    const r = (gear.r || 0.55) * SQ;
    const teeth = gear.teeth || 10;
    const pts = [];
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2 + (gear.rot || 0);
      const rr = i % 2 === 0 ? r : r * 0.74;
      pts.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1));
    }
    group.appendChild(svgEl('polygon', {
      points: pts.join(' '), fill: '#6a6258', stroke: '#1a1612', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('circle', { cx, cy, r: r * 0.28, fill: '#2a241e', stroke: '#c9a15b', 'stroke-width': 0.8 }));
    group.appendChild(svgEl('circle', { cx, cy, r: r * 0.5, fill: 'none', stroke: '#8a8478', 'stroke-width': 0.8 }));
  }

  function drawChain(group, chain) {
    const x1 = gx(chain.x1);
    const y1 = gy(chain.y1);
    const x2 = gx(chain.x2);
    const y2 = gy(chain.y2);
    group.appendChild(svgEl('line', {
      x1, y1, x2, y2, stroke: '#8a8478', 'stroke-width': 1.6,
    }));
    const links = chain.links || 7;
    for (let i = 0; i <= links; i++) {
      const t = i / links;
      group.appendChild(svgEl('ellipse', {
        cx: x1 + (x2 - x1) * t, cy: y1 + (y2 - y1) * t,
        rx: 2.1, ry: 1.3, fill: 'none', stroke: '#c8c0b0', 'stroke-width': 0.7,
      }));
    }
  }

  function drawPulley(group, pulley) {
    const cx = gx(pulley.x);
    const cy = gy(pulley.y);
    const r = (pulley.r || 0.28) * SQ;
    group.appendChild(svgEl('circle', { cx, cy, r, fill: '#3a342c', stroke: '#c9a15b', 'stroke-width': 1 }));
    group.appendChild(svgEl('circle', { cx, cy, r: r * 0.35, fill: '#1a1410' }));
    group.appendChild(svgEl('line', { x1: cx, y1: cy - r, x2: cx, y2: cy + r, stroke: '#8a8478', 'stroke-width': 0.8 }));
  }

  function drawElevatorShaft(group, shaft, paints) {
    const x = gx(shaft.x);
    const y = gy(shaft.y);
    const w = shaft.w * SQ;
    const h = shaft.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.shaft, stroke: '#6a6258', 'stroke-width': 1.3,
    }));
    const mid = x + w / 2;
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: w / 2 - 5, height: h - 6, fill: paints.stone, stroke: '#1a1612', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('rect', {
      x: mid + 2, y: y + 3, width: w / 2 - 5, height: h - 6, fill: '#4a4338', stroke: '#1a1612', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 7, y: y + 8, width: w / 2 - 13, height: h - 16, fill: 'none', stroke: '#8a8478', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', { cx: mid, cy: y + 8, r: 3.2, fill: '#3a342c', stroke: '#c9a15b', 'stroke-width': 0.8 }));
    group.appendChild(svgEl('line', {
      x1: x + w * 0.25, y1: y + 8, x2: x + w * 0.75, y2: y + 8, stroke: '#8a8478', 'stroke-width': 1.2,
    }));
  }

  function drawLever(group, lever) {
    const x = gx(lever.x);
    const y = gy(lever.y);
    group.appendChild(svgEl('rect', {
      x, y, width: (lever.w || 0.45) * SQ, height: (lever.h || 0.7) * SQ,
      fill: '#3a342c', stroke: '#8a8478', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('line', {
      x1: x + 5, y1: y + 12, x2: x + 5, y2: y + 3, stroke: '#c9a15b', 'stroke-width': 1.6,
    }));
    group.appendChild(svgEl('circle', { cx: x + 5, cy: y + 3, r: 2, fill: '#8a3a28' }));
  }

  function drawWardrobe(group, wardrobe, paints) {
    const x = gx(wardrobe.x);
    const y = gy(wardrobe.y);
    const w = (wardrobe.w || 0.85) * SQ;
    const h = (wardrobe.h || 1.7) * SQ;
    if (wardrobe.coffin) {
      const pts = [
        [x + w * 0.28, y], [x + w * 0.72, y], [x + w, y + h * 0.22],
        [x + w, y + h * 0.78], [x + w * 0.72, y + h], [x + w * 0.28, y + h],
        [x, y + h * 0.78], [x, y + h * 0.22],
      ].map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
      group.appendChild(svgEl('polygon', {
        points: pts, fill: '#120e0c', stroke: '#c9a15b', 'stroke-width': 1.2,
      }));
      group.appendChild(svgEl('line', {
        x1: x + w / 2, y1: y + 4, x2: x + w / 2, y2: y + h - 4, stroke: '#3a3028', 'stroke-width': 0.8,
      }));
    } else {
      group.appendChild(svgEl('rect', {
        x, y, width: w, height: h, fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1.1,
      }));
    }
    group.appendChild(svgEl('circle', { cx: x + w * 0.62, cy: y + h / 2, r: 1.4, fill: '#c9a15b' }));
  }

  function drawVanity(group, vanity, paints) {
    const x = gx(vanity.x);
    const y = gy(vanity.y);
    const w = (vanity.w || 0.7) * SQ;
    const h = (vanity.h || 0.45) * SQ;
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: paints.wood, stroke: '#1a120c', 'stroke-width': 0.9 }));
    group.appendChild(svgEl('rect', {
      x: x + 2, y: y + 2, width: w - 4, height: h * 0.4, fill: '#8aa0b4', opacity: 0.8,
    }));
  }

  function drawSconce(group, sconce, paints) {
    const cx = gx(sconce.x);
    const cy = gy(sconce.y);
    if (!sconce.empty) {
      group.appendChild(svgEl('circle', { cx, cy, r: (sconce.r || 1.4) * SQ, fill: paints.torch, opacity: 0.75 }));
    }
    group.appendChild(svgEl('rect', {
      x: cx - 2.2, y: cy - 1, width: 4.4, height: 6, fill: '#4a4034', stroke: '#1a1612', 'stroke-width': 0.6,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (cx - 4) + ',' + (cy + 1) + ' Q' + cx + ',' + (cy - 5) + ' ' + (cx + 4) + ',' + (cy + 1),
      fill: 'none', stroke: '#8a7a58', 'stroke-width': 1,
    }));
    if (sconce.empty) {
      group.appendChild(svgEl('circle', { cx, cy: cy - 1, r: 1.3, fill: '#2a241e', stroke: '#6a6258', 'stroke-width': 0.6 }));
    } else {
      group.appendChild(svgEl('circle', { cx, cy: cy - 2, r: 1.8, fill: '#f0d59a' }));
    }
  }

  function drawOilLamp(group, lamp, paints) {
    const cx = gx(lamp.x);
    const cy = gy(lamp.y);
    if (!lamp.unlit) {
      group.appendChild(svgEl('circle', { cx, cy, r: (lamp.r || 1.7) * SQ, fill: paints.torch, opacity: 0.8 }));
    }
    group.appendChild(svgEl('ellipse', {
      cx, cy, rx: 3.4, ry: 4.4, fill: lamp.unlit ? '#3a342c' : '#c9a15b', stroke: '#3a2a14', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy: cy - 1, r: 1.5, fill: lamp.unlit ? '#2a241e' : '#fff1c2',
    }));
  }

  function drawBalustrade(group, rail, paints) {
    const x = gx(rail.x);
    const y = gy(rail.y);
    const w = rail.w * SQ;
    const h = rail.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.stone, stroke: '#d8c8a0', 'stroke-width': 1.2,
    }));
    const vertical = h >= w;
    const posts = Math.max(3, Math.round((vertical ? rail.h : rail.w) * 2));
    for (let i = 0; i <= posts; i++) {
      if (vertical) {
        const py = y + (i * h) / posts;
        group.appendChild(svgEl('circle', { cx: x + w / 2, cy: py, r: 1.6, fill: '#c9a15b' }));
      } else {
        const px = x + (i * w) / posts;
        group.appendChild(svgEl('circle', { cx: px, cy: y + h / 2, r: 1.6, fill: '#c9a15b' }));
      }
    }
  }

  function drawRope(group, rope) {
    const x1 = gx(rope.x1);
    const y1 = gy(rope.y1);
    const x2 = gx(rope.x2 == null ? rope.x1 : rope.x2);
    const y2 = gy(rope.y2 == null ? rope.y1 + 0.8 : rope.y2);
    group.appendChild(svgEl('line', {
      x1, y1, x2, y2, stroke: '#c9a15b', 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('circle', { cx: x2, cy: y2, r: 2.4, fill: '#8a1c22', stroke: '#c9a15b', 'stroke-width': 0.7 }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x2 - 3) + ',' + (y2 + 2) + ' Q' + x2 + ',' + (y2 + 6) + ' ' + (x2 + 3) + ',' + (y2 + 2),
      fill: 'none', stroke: '#c9a15b', 'stroke-width': 0.8,
    }));
  }

  function drawCeilingHole(group, hole) {
    const cx = gx(hole.x);
    const cy = gy(hole.y);
    const r = (hole.r || 0.28) * SQ;
    group.appendChild(svgEl('circle', { cx, cy, r, fill: '#0a090c', stroke: '#8a7a58', 'stroke-width': 1 }));
    group.appendChild(svgEl('circle', { cx, cy, r: r * 0.55, fill: '#050406' }));
  }

  function drawLadder(group, ladder) {
    const x = gx(ladder.x);
    const y = gy(ladder.y);
    const w = (ladder.w || 0.45) * SQ;
    const h = (ladder.h || 1.4) * SQ;
    group.appendChild(svgEl('line', { x1: x, y1: y, x2: x, y2: y + h, stroke: '#8a7a58', 'stroke-width': 1.4 }));
    group.appendChild(svgEl('line', { x1: x + w, y1: y, x2: x + w, y2: y + h, stroke: '#8a7a58', 'stroke-width': 1.4 }));
    const rungs = ladder.rungs || 6;
    for (let i = 0; i <= rungs; i++) {
      const ry = y + (i * h) / rungs;
      group.appendChild(svgEl('line', { x1: x, y1: ry, x2: x + w, y2: ry, stroke: '#c9a15b', 'stroke-width': 0.9 }));
    }
  }

  function drawTrapdoor(group, door) {
    const x = gx(door.x);
    const y = gy(door.y);
    const w = (door.w || 0.9) * SQ;
    const h = (door.h || 0.9) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#2a241e', stroke: '#c9a15b', 'stroke-width': 1.1, 'stroke-dasharray': '3 2',
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 3) + ',' + (y + 3) + ' L' + (x + w - 3) + ',' + (y + h - 3),
      stroke: '#8a7a58', 'stroke-width': 0.8,
    }));
  }

  function drawBrokenBed(group, bed, paints) {
    const x = gx(bed.x);
    const y = gy(bed.y);
    const w = (bed.w || 1.1) * SQ;
    const h = (bed.h || 0.7) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1,
      transform: 'rotate(' + (bed.rot || -8) + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')',
      opacity: 0.85,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: x + w * 0.55, cy: y + h * 0.45, rx: w * 0.28, ry: h * 0.28, fill: '#6a5a48', opacity: 0.7,
    }));
  }

  function drawLatticeWindow(group, win, paints) {
    const x = gx(win.x);
    const y = gy(win.y);
    const w = (win.w || 0.32) * SQ;
    const h = (win.h || 1.8) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#1a2434', stroke: '#8aa0b8', 'stroke-width': 1.2,
    }));
    const cols = 3;
    const rows = 5;
    for (let i = 1; i < cols; i++) {
      group.appendChild(svgEl('line', {
        x1: x + (i * w) / cols, y1: y, x2: x + (i * w) / cols, y2: y + h, stroke: '#6a7a90', 'stroke-width': 0.7,
      }));
    }
    for (let i = 1; i < rows; i++) {
      group.appendChild(svgEl('line', {
        x1: x, y1: y + (i * h) / rows, x2: x + w, y2: y + (i * h) / rows, stroke: '#6a7a90', 'stroke-width': 0.7,
      }));
    }
    if (win.broken) {
      group.appendChild(svgEl('path', {
        d: 'M' + (x + 2) + ',' + (y + h * 0.3) + ' L' + (x + w - 1) + ',' + (y + h * 0.55)
          + ' L' + (x + 3) + ',' + (y + h * 0.8),
        fill: 'none', stroke: '#d8e4f0', 'stroke-width': 1,
      }));
    }
    if (win.light) {
      group.appendChild(svgEl('ellipse', {
        cx: x + w + (win.lightDx || 18), cy: y + h / 2,
        rx: (win.lightRx || 2.4) * SQ, ry: (win.lightRy || 1.6) * SQ,
        fill: paints.silver, opacity: 0.9,
      }));
    }
  }

  function drawDirtyWindow(group, win) {
    const x = gx(win.x);
    const y = gy(win.y);
    const w = (win.w || 0.28) * SQ;
    const h = (win.h || 1.1) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#3a4038', stroke: '#6a5a38', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 1.5, y: y + 1.5, width: Math.max(1, w - 3), height: Math.max(1, h - 3),
      fill: '#8a9078', opacity: 0.35,
    }));
  }

  function drawPaneling(group, panel, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(panel.x), y: gy(panel.y), width: panel.w * SQ, height: panel.h * SQ,
      fill: paints.oak, stroke: '#24140c', 'stroke-width': 0.8, opacity: 0.95,
    }));
  }

  function drawDropEdge(group, drop, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(drop.x), y: gy(drop.y), width: drop.w * SQ, height: drop.h * SQ,
      fill: paints.drop, opacity: drop.opacity == null ? 0.92 : drop.opacity,
    }));
  }

  function drawSilverLight(group, light, paints) {
    group.appendChild(svgEl('ellipse', {
      cx: gx(light.x), cy: gy(light.y),
      rx: (light.rx || 2.4) * SQ, ry: (light.ry || 1.5) * SQ,
      fill: paints.silver, opacity: light.opacity == null ? 1 : light.opacity,
    }));
  }

  function drawDmArrow(group, arrow) {
    const x1 = gx(arrow.x1);
    const y1 = gy(arrow.y1);
    const x2 = gx(arrow.x2);
    const y2 = gy(arrow.y2);
    group.appendChild(svgEl('line', {
      x1, y1, x2, y2, stroke: '#c43b4a', 'stroke-width': 1.5, 'stroke-dasharray': '5 3',
    }));
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const ah = 8;
    group.appendChild(svgEl('polygon', {
      points: [
        [x2, y2],
        [x2 - ah * Math.cos(ang - 0.4), y2 - ah * Math.sin(ang - 0.4)],
        [x2 - ah * Math.cos(ang + 0.4), y2 - ah * Math.sin(ang + 0.4)],
      ].map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '),
      fill: '#c43b4a',
    }));
  }

  function drawDmFigure(group, fig) {
    const cx = gx(fig.x);
    const cy = gy(fig.y);
    const kind = fig.kind || 'figure';
    if (kind === 'zombie') {
      group.appendChild(svgEl('circle', { cx, cy: cy - 5, r: 3.2, fill: '#6a7a58', stroke: '#1a1612', 'stroke-width': 0.7 }));
      group.appendChild(svgEl('rect', { x: cx - 4, y: cy - 2, width: 8, height: 10, fill: '#3a4a30', stroke: '#1a1612', 'stroke-width': 0.7 }));
    } else if (kind === 'mannequin') {
      group.appendChild(svgEl('circle', { cx, cy: cy - 6, r: 3.4, fill: '#d8c8b0', stroke: '#3a1518', 'stroke-width': 0.8 }));
      group.appendChild(svgEl('rect', { x: cx - 4.5, y: cy - 2.5, width: 9, height: 12, fill: '#2a1a18', stroke: '#c43b4a', 'stroke-width': 0.8 }));
    } else if (kind === 'npc') {
      group.appendChild(svgEl('circle', { cx, cy: cy - 5, r: 3, fill: '#c4a888', stroke: '#3a1518', 'stroke-width': 0.7 }));
      group.appendChild(svgEl('rect', { x: cx - 3.6, y: cy - 2, width: 7.2, height: 9, fill: '#4a3040', stroke: '#c43b4a', 'stroke-width': 0.7 }));
    } else {
      group.appendChild(svgEl('circle', { cx, cy, r: 5, fill: '#3a1518', stroke: '#c43b4a', 'stroke-width': 1 }));
    }
  }

  function drawSecretDoor(group, door) {
    const x = gx(door.x);
    const y = gy(door.y);
    const w = (door.w || 0.3) * SQ;
    const h = (door.h || 1.2) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#3a1518', stroke: '#c43b4a',
      'stroke-width': 1.3, 'stroke-dasharray': '3 2', opacity: 0.9,
    }));
  }

  function wrapLabel(text, maxChars) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let cur = '';
    words.forEach((word) => {
      const next = (cur + ' ' + word).trim();
      if (cur && next.length > maxChars) {
        lines.push(cur);
        cur = word;
      } else {
        cur = next;
      }
    });
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
  }

  function drawLabel(group, item, dm) {
    const x = gx(item.x);
    const y = gy(item.y);
    if (dm) {
      const text = item.text || '';
      const padX = 5;
      const lines = wrapLabel(text, item.wrap || 28);
      const width = Math.max(36, Math.max.apply(null, lines.map((line) => line.length)) * 5.4 + padX * 2);
      const height = 8 + lines.length * 11;
      group.appendChild(svgEl('rect', {
        x: x - width / 2, y: y - height / 2, width, height, rx: 3,
        fill: item.kind === 'exit' ? '#2a2118' : '#3a1518',
        stroke: item.kind === 'exit' ? '#c9a15b' : '#c43b4a',
        'stroke-width': 0.9, opacity: 0.92,
      }));
      lines.forEach((line, i) => {
        const t = svgEl('text', {
          x, y: y - height / 2 + 13 + i * 11, fill: item.kind === 'exit' ? '#f0d59a' : '#f0c9b0',
          'font-size': 9, 'font-family': 'Palatino, Georgia, serif',
          'text-anchor': 'middle', 'font-weight': 700,
        });
        t.textContent = line;
        group.appendChild(t);
      });
    } else if (item.text) {
      const t = svgEl('text', {
        x, y, fill: '#f0d59a', 'font-size': 10,
        'font-family': 'Palatino, Georgia, serif', 'text-anchor': 'middle',
        stroke: '#120e0c', 'stroke-width': 3, 'paint-order': 'stroke',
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
        stroke: major25 ? '#f7dfa8' : major10 ? '#ead9b7' : '#f5e6c8',
        'stroke-width': major25 ? 1.7 : major10 ? 1.25 : 1.15,
        opacity: major25 ? 0.72 : major10 ? 0.5 : 0.4,
      }));
    }
    for (let r = 0; r <= rows; r++) {
      const major25 = r % 5 === 0;
      const major10 = r % 2 === 0;
      group.appendChild(svgEl('line', {
        x1: gx(0), y1: gy(r), x2: gx(cols), y2: gy(r),
        stroke: major25 ? '#f7dfa8' : major10 ? '#ead9b7' : '#f5e6c8',
        'stroke-width': major25 ? 1.7 : major10 ? 1.25 : 1.15,
        opacity: major25 ? 0.72 : major10 ? 0.5 : 0.4,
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

  function drawHearth(group, hearth, paints) {
    const x = gx(hearth.x);
    const y = gy(hearth.y);
    const w = (hearth.w || 1.4) * SQ;
    const h = (hearth.h || 0.7) * SQ;
    group.appendChild(svgEl('ellipse', {
      cx: x + w / 2, cy: y + h / 2, rx: w * 0.95, ry: h * 1.35, fill: paints.fire, opacity: 0.95,
    }));
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#2a241e', stroke: '#6d6254', 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: Math.max(2, w - 6), height: Math.max(2, h - 6), fill: '#1a100c',
    }));
    group.appendChild(svgEl('ellipse', {
      cx: x + w / 2, cy: y + h / 2, rx: w * 0.28, ry: h * 0.28, fill: '#f0a040',
    }));
    group.appendChild(svgEl('ellipse', {
      cx: x + w / 2, cy: y + h / 2 - 1, rx: w * 0.14, ry: h * 0.16, fill: '#ffe08a',
    }));
    group.appendChild(svgEl('rect', {
      x: x + w * 0.18, y: y + h * 0.62, width: w * 0.64, height: 2.2, fill: '#4a2e1c',
    }));
  }

  function drawFourPosterBed(group, bed, paints) {
    const x = gx(bed.x);
    const y = gy(bed.y);
    const w = (bed.w || 2.2) * SQ;
    const h = (bed.h || 2.6) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.silk, stroke: '#c9a15b', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 5, y: y + 8, width: w - 10, height: h - 14, fill: '#efe6d2', stroke: '#c4b48a', 'stroke-width': 0.7,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 7, y: y + 10, width: w - 14, height: 7, fill: '#f4eee0', opacity: 0.85,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 2, width: w - 6, height: 6, fill: '#3a2416', stroke: '#c9a15b', 'stroke-width': 0.7,
    }));
    if (bed.carvedZ !== false) {
      const z = svgEl('text', {
        x: x + w / 2, y: y + 7.2, fill: '#c9a15b', 'font-size': 7,
        'font-family': 'Palatino, Georgia, serif', 'text-anchor': 'middle', 'font-weight': 700,
      });
      z.textContent = 'Z';
      group.appendChild(z);
    }
    [[x + 3, y + 3], [x + w - 3, y + 3], [x + 3, y + h - 3], [x + w - 3, y + h - 3]].forEach(([cx, cy]) => {
      group.appendChild(svgEl('circle', { cx, cy, r: 2.2, fill: '#3a2718', stroke: '#c9a15b', 'stroke-width': 0.7 }));
    });
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 4) + ',' + (y + 10) + ' Q' + (x + 2) + ',' + (y + h / 2) + ' ' + (x + 4) + ',' + (y + h - 6)
        + ' M' + (x + w - 4) + ',' + (y + 10) + ' Q' + (x + w - 2) + ',' + (y + h / 2) + ' ' + (x + w - 4) + ',' + (y + h - 6),
      fill: 'none', stroke: '#8a2834', 'stroke-width': 1.4, opacity: 0.8,
    }));
  }

  function drawClawTub(group, tub, paints) {
    const cx = gx(tub.x);
    const cy = gy(tub.y);
    const rx = (tub.rx || 1.15) * SQ;
    const ry = (tub.ry || 0.72) * SQ;
    [[-0.78, -0.62], [0.78, -0.62], [-0.78, 0.62], [0.78, 0.62]].forEach(([dx, dy]) => {
      group.appendChild(svgEl('ellipse', {
        cx: cx + dx * rx, cy: cy + dy * ry, rx: 3.4, ry: 2.4, fill: '#3a342c', stroke: '#1a1612', 'stroke-width': 0.7,
      }));
    });
    group.appendChild(svgEl('ellipse', {
      cx, cy, rx, ry, fill: '#4a4338', stroke: '#c9a15b', 'stroke-width': 1.4,
    }));
    group.appendChild(svgEl('ellipse', {
      cx, cy, rx: rx * 0.82, ry: ry * 0.78, fill: paints.blood,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: cx - rx * 0.18, cy: cy - ry * 0.18, rx: rx * 0.28, ry: ry * 0.18, fill: '#c43b4a', opacity: 0.35,
    }));
  }

  function drawWeddingCake(group, cake) {
    const cx = gx(cake.x);
    const cy = gy(cake.y);
    group.appendChild(svgEl('ellipse', { cx, cy: cy + 6, rx: 11, ry: 5, fill: '#c8c4a8', stroke: '#6a7a48', 'stroke-width': 0.8 }));
    group.appendChild(svgEl('ellipse', { cx, cy: cy + 1.2, rx: 7.6, ry: 3.6, fill: '#d4d0b4', stroke: '#6a7a48', 'stroke-width': 0.8 }));
    group.appendChild(svgEl('ellipse', { cx, cy: cy - 3.4, rx: 4.8, ry: 2.6, fill: '#ddd8bc', stroke: '#7a8a52', 'stroke-width': 0.7 }));
    group.appendChild(svgEl('circle', { cx, cy: cy - 7.2, r: 1.8, fill: '#efe6d2', stroke: '#8a7a58', 'stroke-width': 0.5 }));
    group.appendChild(svgEl('rect', { x: cx - 1.3, y: cy - 6, width: 2.6, height: 3.6, fill: '#f4eee0' }));
  }

  function drawHarp(group, harp) {
    const x = gx(harp.x);
    const y = gy(harp.y);
    const w = (harp.w || 0.7) * SQ;
    const h = (harp.h || 1.3) * SQ;
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 2) + ',' + (y + h - 2) + ' L' + (x + 2) + ',' + (y + 3)
        + ' Q' + (x + w * 0.55) + ',' + (y + 1) + ' ' + (x + w - 2) + ',' + (y + h * 0.28)
        + ' L' + (x + w - 3) + ',' + (y + h - 2) + ' Z',
      fill: '#3a2416', stroke: '#c9a15b', 'stroke-width': 1,
    }));
    for (let i = 0; i < 6; i++) {
      const t = (i + 1) / 7;
      group.appendChild(svgEl('line', {
        x1: x + 4, y1: y + 6 + t * (h - 12), x2: x + w - 5, y2: y + h * 0.32 + t * (h * 0.5),
        stroke: '#d8c8a0', 'stroke-width': 0.55, opacity: 0.8,
      }));
    }
  }

  function drawLute(group, lute) {
    const cx = gx(lute.x);
    const cy = gy(lute.y);
    group.appendChild(svgEl('rect', {
      x: cx - 5, y: cy + 4, width: 10, height: 3, fill: '#3a2718', stroke: '#1a120c', 'stroke-width': 0.6,
    }));
    group.appendChild(svgEl('ellipse', {
      cx, cy, rx: 5.2, ry: 7.2, fill: '#5a3a22', stroke: '#c9a15b', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('rect', { x: cx - 1, y: cy - 12, width: 2, height: 8, fill: '#4a2e1c' }));
    group.appendChild(svgEl('circle', { cx, cy: cy + 1, r: 1.4, fill: '#1a120c' }));
  }

  function drawFortress(group, fort, paints) {
    const x = gx(fort.x);
    const y = gy(fort.y);
    const w = (fort.w || 4) * SQ;
    const h = (fort.h || 4) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#6a6258', stroke: '#d8c8a0', 'stroke-width': 2, filter: paints.wallShadow,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 5, y: y + 5, width: w - 10, height: h - 10, fill: '#8a8070', stroke: '#c9a15b', 'stroke-width': 0.8,
    }));
    const merlon = 7;
    for (let i = 0; i < 5; i++) {
      group.appendChild(svgEl('rect', { x: x + 4 + i * ((w - 8) / 5), y: y + 1, width: merlon, height: 4, fill: '#2a241e' }));
      group.appendChild(svgEl('rect', { x: x + 4 + i * ((w - 8) / 5), y: y + h - 5, width: merlon, height: 4, fill: '#2a241e' }));
      group.appendChild(svgEl('rect', { x: x + 1, y: y + 4 + i * ((h - 8) / 5), width: 4, height: merlon, fill: '#2a241e' }));
      group.appendChild(svgEl('rect', { x: x + w - 5, y: y + 4 + i * ((h - 8) / 5), width: 4, height: merlon, fill: '#2a241e' }));
    }
    group.appendChild(svgEl('rect', { x: x + w / 2 - 2, y: y + 6, width: 4, height: 10, fill: '#0c1018', stroke: '#8a7a58', 'stroke-width': 0.6 }));
    group.appendChild(svgEl('rect', { x: x + w / 2 - 2, y: y + h - 16, width: 4, height: 10, fill: '#0c1018', stroke: '#8a7a58', 'stroke-width': 0.6 }));
    group.appendChild(svgEl('rect', { x: x + 6, y: y + h / 2 - 2, width: 10, height: 4, fill: '#0c1018', stroke: '#8a7a58', 'stroke-width': 0.6 }));
    group.appendChild(svgEl('rect', { x: x + w - 16, y: y + h / 2 - 2, width: 10, height: 4, fill: '#0c1018', stroke: '#8a7a58', 'stroke-width': 0.6 }));
    group.appendChild(svgEl('rect', {
      x: x + w / 2 - 8, y: y + 2, width: 16, height: 6, fill: '#8a9098', stroke: '#d8e4ee', 'stroke-width': 0.9,
    }));
    group.appendChild(svgEl('rect', {
      x: x + w / 2 - 6, y: y + h / 2 - 6, width: 12, height: 12, fill: '#2a241e', stroke: '#c9a15b',
      'stroke-width': 1, 'stroke-dasharray': '3 2',
    }));
  }

  function drawWebCurtain(group, web) {
    const x = gx(web.x);
    const y = gy(web.y);
    const w = web.w * SQ;
    const h = web.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#d8d0c4', opacity: web.opacity == null ? 0.16 : web.opacity,
    }));
    const strands = web.strands || 9;
    for (let i = 0; i < strands; i++) {
      const t = (i + 0.5) / strands;
      group.appendChild(svgEl('path', {
        d: 'M' + (x + 2) + ',' + (y + t * h) + ' Q' + (x + w * 0.5) + ',' + (y + t * h + ((i % 2) ? 6 : -6))
          + ' ' + (x + w - 2) + ',' + (y + t * h),
        fill: 'none', stroke: '#e8e0d4', 'stroke-width': 0.7, opacity: 0.55,
      }));
      group.appendChild(svgEl('path', {
        d: 'M' + (x + t * w) + ',' + (y + 2) + ' Q' + (x + t * w + ((i % 2) ? 5 : -5)) + ',' + (y + h * 0.5)
          + ' ' + (x + t * w) + ',' + (y + h - 2),
        fill: 'none', stroke: '#d8d0c4', 'stroke-width': 0.6, opacity: 0.5,
      }));
    }
  }

  function drawRubble(group, pile, paints) {
    const cx = gx(pile.x);
    const cy = gy(pile.y);
    const n = pile.n || 6;
    for (let i = 0; i < n; i++) {
      const ox = ((i * 7) % 11) - 5;
      const oy = ((i * 5) % 9) - 4;
      const s = 4 + (i % 3);
      group.appendChild(svgEl('polygon', {
        points: (cx + ox) + ',' + (cy + oy - s) + ' ' + (cx + ox + s) + ',' + (cy + oy)
          + ' ' + (cx + ox) + ',' + (cy + oy + s * 0.7) + ' ' + (cx + ox - s) + ',' + (cy + oy),
        fill: i % 2 ? '#5a5144' : '#4a4338', stroke: '#1a1612', 'stroke-width': 0.6,
      }));
    }
    if (pile.beam) {
      group.appendChild(svgEl('rect', {
        x: cx - 14, y: cy - 2, width: 28, height: 4, fill: paints.wood, stroke: '#1a120c',
        transform: 'rotate(' + (pile.rot || -18) + ' ' + cx + ' ' + cy + ')',
      }));
    }
  }

  function drawBattlement(group, wall, paints) {
    drawWall(group, Object.assign({ crenel: true }, wall), paints);
  }

  function drawCandelabra(group, cand, paints) {
    const cx = gx(cand.x);
    const cy = gy(cand.y);
    group.appendChild(svgEl('circle', { cx, cy, r: (cand.r || 1.8) * SQ, fill: paints.torch, opacity: 0.85 }));
    group.appendChild(svgEl('rect', { x: cx - 1.2, y: cy - 2, width: 2.4, height: 8, fill: '#c9a15b' }));
    [-5, 0, 5].forEach((dx) => {
      group.appendChild(svgEl('rect', { x: cx + dx - 1, y: cy - 8, width: 2, height: 6, fill: '#f4eee0', stroke: '#c4b48a', 'stroke-width': 0.4 }));
      group.appendChild(svgEl('circle', { cx: cx + dx, cy: cy - 9, r: 1.4, fill: '#fff4c8' }));
    });
  }

  function drawBell(group, bell) {
    const cx = gx(bell.x);
    const cy = gy(bell.y);
    const r = (bell.r || 1.1) * SQ;
    group.appendChild(svgEl('path', {
      d: 'M' + (cx - r) + ',' + (cy + r * 0.35) + ' Q' + (cx - r) + ',' + (cy - r * 0.7) + ' ' + cx + ',' + (cy - r)
        + ' Q' + (cx + r) + ',' + (cy - r * 0.7) + ' ' + (cx + r) + ',' + (cy + r * 0.35)
        + ' Q' + cx + ',' + (cy + r * 0.7) + ' ' + (cx - r) + ',' + (cy + r * 0.35),
      fill: 'none', stroke: '#c9a15b', 'stroke-width': 1.3, 'stroke-dasharray': '5 3', opacity: 0.8,
    }));
    group.appendChild(svgEl('circle', { cx, cy: cy + r * 0.15, r: 2.2, fill: 'none', stroke: '#8a7a58', 'stroke-width': 0.8, 'stroke-dasharray': '2 2' }));
    group.appendChild(svgEl('line', {
      x1: cx, y1: cy + r * 0.55, x2: cx, y2: cy + r * 1.35, stroke: '#c9a15b', 'stroke-width': 1.2,
    }));
  }

  function drawStarDome(group, dome, paints) {
    const cx = gx(dome.cx);
    const cy = gy(dome.cy);
    const r = dome.r * SQ;
    group.appendChild(svgEl('circle', {
      cx, cy, r, fill: '#07060c', opacity: 0.55,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r, fill: 'none', stroke: '#8a7a58', 'stroke-width': 1.2, 'stroke-dasharray': '5 3', opacity: 0.7,
    }));
    const stars = dome.stars || 18;
    for (let i = 0; i < stars; i++) {
      const a = (i / stars) * Math.PI * 2 + 0.3;
      const rr = r * (0.22 + ((i * 17) % 10) / 16);
      const sx = cx + Math.cos(a) * rr;
      const sy = cy + Math.sin(a) * rr;
      group.appendChild(svgEl('circle', { cx: sx, cy: sy, r: i % 3 === 0 ? 1.8 : 1.1, fill: paints.star }));
    }
  }

  function drawSmokeHaze(group, haze, paints) {
    group.appendChild(svgEl('ellipse', {
      cx: gx(haze.x), cy: gy(haze.y),
      rx: (haze.rx || 2.4) * SQ, ry: (haze.ry || 2.2) * SQ,
      fill: paints.smoke, opacity: haze.opacity == null ? 1 : haze.opacity,
    }));
  }

  function drawCurtain(group, curtain, paints) {
    const x = gx(curtain.x);
    const y = gy(curtain.y);
    const w = (curtain.w || 1.2) * SQ;
    const h = (curtain.h || 0.35) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: curtain.crimson ? paints.silk : '#8a2030', stroke: '#c9a15b', 'stroke-width': 0.8, rx: 1,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 2) + ',' + (y + 1) + ' Q' + (x + w * 0.3) + ',' + (y + h) + ' ' + (x + w * 0.5) + ',' + (y + 1)
        + ' Q' + (x + w * 0.7) + ',' + (y + h) + ' ' + (x + w - 2) + ',' + (y + 1),
      fill: 'none', stroke: '#efe6d2', 'stroke-width': 0.6, opacity: 0.55,
    }));
  }

  function drawPortrait(group, portrait) {
    const x = gx(portrait.x);
    const y = gy(portrait.y);
    const w = (portrait.w || 0.9) * SQ;
    const h = (portrait.h || 0.35) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#3a2416', stroke: '#c9a15b', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: x + w / 2, cy: y + h / 2, rx: w * 0.22, ry: h * 0.32, fill: '#c4a888',
    }));
  }

  function drawDivan(group, divan, paints) {
    const x = gx(divan.x);
    const y = gy(divan.y);
    const w = (divan.w || 1.6) * SQ;
    const h = (divan.h || 0.7) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 3, fill: '#6a1c28', stroke: '#c9a15b', 'stroke-width': 0.9,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: w - 6, height: h - 6, fill: '#8a2834', opacity: 0.7,
    }));
  }

  function drawArmchair(group, chair) {
    const x = gx(chair.x);
    const y = gy(chair.y);
    const w = (chair.w || 0.7) * SQ;
    const h = (chair.h || 0.7) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 2, fill: '#5a1820', stroke: '#3a1014', 'stroke-width': 0.9,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 2, y: y + 2, width: w - 4, height: h * 0.38, fill: '#3a2416',
    }));
  }

  function drawCapeRow(group, row) {
    const x = gx(row.x);
    const y = gy(row.y);
    const w = row.w * SQ;
    const n = row.n || 7;
    group.appendChild(svgEl('rect', { x, y, width: w, height: 4, fill: '#3a2a1c', stroke: '#1a120c' }));
    for (let i = 0; i < n; i++) {
      const hx = x + 4 + i * ((w - 8) / Math.max(1, n - 1));
      group.appendChild(svgEl('path', {
        d: 'M' + hx + ',' + (y + 4) + ' v4 q0 3 2.4 3', fill: 'none', stroke: '#8a8478', 'stroke-width': 1,
      }));
      group.appendChild(svgEl('path', {
        d: 'M' + (hx - 2) + ',' + (y + 10) + ' L' + (hx + 4) + ',' + (y + 10) + ' L' + (hx + 3) + ',' + (y + 18) + ' L' + (hx - 1) + ',' + (y + 18) + ' Z',
        fill: i % 3 === 0 ? '#1a1418' : '#2a2428', stroke: '#0c0a0c', 'stroke-width': 0.5,
      }));
    }
  }

  function drawCoinScatter(group, coins) {
    const cx = gx(coins.x);
    const cy = gy(coins.y);
    const n = coins.n || 8;
    for (let i = 0; i < n; i++) {
      group.appendChild(svgEl('circle', {
        cx: cx + ((i * 5) % 13) - 6, cy: cy + ((i * 7) % 11) - 5,
        r: 1.5, fill: i % 2 ? '#c9a15b' : '#d8c8a0', stroke: '#6a5a28', 'stroke-width': 0.4,
      }));
    }
  }

  function drawPoker(group, poker) {
    const x = gx(poker.x);
    const y = gy(poker.y);
    group.appendChild(svgEl('rect', {
      x, y, width: 4, height: 14, fill: '#3a342c', stroke: '#1a1612', 'stroke-width': 0.6,
    }));
    group.appendChild(svgEl('line', {
      x1: x + 2, y1: y + 2, x2: x + 2, y2: y + 13, stroke: '#8a8478', 'stroke-width': 1.1,
    }));
  }

  function drawShutterWindow(group, win) {
    const x = gx(win.x);
    const y = gy(win.y);
    const w = (win.w || 0.28) * SQ;
    const h = (win.h || 1.1) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#2a241c', stroke: '#6a5a38', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 1) + ',' + (y + 2) + ' H' + (x + w - 1) + ' M' + (x + 1) + ',' + (y + h / 2) + ' H' + (x + w - 1)
        + ' M' + (x + 1) + ',' + (y + h - 2) + ' H' + (x + w - 1),
      stroke: '#4a3a28', 'stroke-width': 0.8,
    }));
  }

  function drawLightningTint(group, spec) {
    group.appendChild(svgEl('rect', {
      x: gx(0), y: gy(0), width: spec.cols * SQ, height: spec.rows * SQ,
      fill: '#6a7a9a', opacity: 0.12, 'pointer-events': 'none',
    }));
  }

  function drawCurvedWall(group, wall, paints) {
    const cx = gx(wall.cx);
    const cy = gy(wall.cy);
    const rOuter = wall.rOuter * SQ;
    const rInner = (wall.rInner == null ? wall.rOuter - 0.42 : wall.rInner) * SQ;
    const a0 = ((wall.startDeg == null ? 200 : wall.startDeg) * Math.PI) / 180;
    const a1 = ((wall.endDeg == null ? 340 : wall.endDeg) * Math.PI) / 180;
    const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
    const sweep = a1 > a0 ? 1 : 0;
    const d = 'M' + (cx + Math.cos(a0) * rOuter) + ',' + (cy + Math.sin(a0) * rOuter)
      + ' A' + rOuter + ',' + rOuter + ' 0 ' + large + ' ' + sweep + ' ' + (cx + Math.cos(a1) * rOuter) + ',' + (cy + Math.sin(a1) * rOuter)
      + ' L' + (cx + Math.cos(a1) * rInner) + ',' + (cy + Math.sin(a1) * rInner)
      + ' A' + rInner + ',' + rInner + ' 0 ' + large + ' ' + (1 - sweep) + ' ' + (cx + Math.cos(a0) * rInner) + ',' + (cy + Math.sin(a0) * rInner)
      + ' Z';
    group.appendChild(svgEl('path', {
      d, fill: paints.stone, stroke: '#1a1612', 'stroke-width': 2, filter: paints.wallShadow,
    }));
  }

  function drawCircularBattlement(group, item, paints) {
    const cx = gx(item.cx);
    const cy = gy(item.cy);
    const rOuter = item.rOuter * SQ;
    const rInner = (item.rInner == null ? item.rOuter - 0.45 : item.rInner) * SQ;
    const d = 'M' + (cx + rOuter) + ',' + cy
      + ' A' + rOuter + ',' + rOuter + ' 0 1 0 ' + (cx - rOuter) + ',' + cy
      + ' A' + rOuter + ',' + rOuter + ' 0 1 0 ' + (cx + rOuter) + ',' + cy
      + ' M' + (cx + rInner) + ',' + cy
      + ' A' + rInner + ',' + rInner + ' 0 1 1 ' + (cx - rInner) + ',' + cy
      + ' A' + rInner + ',' + rInner + ' 0 1 1 ' + (cx + rInner) + ',' + cy;
    group.appendChild(svgEl('path', {
      d, fill: paints.stone, 'fill-rule': 'evenodd',
      stroke: '#1a1612', 'stroke-width': 2, filter: paints.wallShadow,
    }));
    const merlons = item.merlons || Math.max(12, Math.round(item.rOuter * 6));
    const gap = item.gapDeg || 0;
    for (let i = 0; i < merlons; i++) {
      const a = (i / merlons) * Math.PI * 2;
      const deg = ((a * 180) / Math.PI + 360) % 360;
      if (gap && Math.abs(((deg - gap + 540) % 360) - 180) < 18) continue;
      const mx = cx + Math.cos(a) * ((rOuter + rInner) / 2);
      const my = cy + Math.sin(a) * ((rOuter + rInner) / 2);
      group.appendChild(svgEl('rect', {
        x: mx - 3.2, y: my - 3.2, width: 6.4, height: 6.4,
        fill: '#2a241e', stroke: '#6d6254', 'stroke-width': 0.5,
        transform: 'rotate(' + ((a * 180) / Math.PI) + ' ' + mx + ' ' + my + ')',
      }));
    }
  }

  function drawCauldron(group, pot, paints) {
    const cx = gx(pot.x);
    const cy = gy(pot.y);
    const r = (pot.r || 0.85) * SQ;
    if (pot.fire) {
      group.appendChild(svgEl('ellipse', {
        cx, cy: cy + r * 0.2, rx: r * 1.85, ry: r * 1.45, fill: paints.fire, opacity: 1,
      }));
      group.appendChild(svgEl('ellipse', {
        cx, cy: cy + r * 0.62, rx: r * 1.15, ry: r * 0.48, fill: '#2a1810', stroke: '#8a4030', 'stroke-width': 1,
      }));
      group.appendChild(svgEl('ellipse', {
        cx, cy: cy + r * 0.58, rx: r * 0.55, ry: r * 0.22, fill: '#f0a040',
      }));
      group.appendChild(svgEl('ellipse', {
        cx, cy: cy + r * 0.54, rx: r * 0.28, ry: r * 0.12, fill: '#ffe08a',
      }));
    }
    group.appendChild(svgEl('circle', { cx, cy, r: r * 1.85, fill: paints.witch, opacity: 0.95 }));
    group.appendChild(svgEl('ellipse', {
      cx, cy: cy + r * 0.18, rx: r, ry: r * 0.82, fill: '#1a1a1c', stroke: '#4a4a50', 'stroke-width': 1.4,
    }));
    group.appendChild(svgEl('ellipse', {
      cx, cy: cy - r * 0.12, rx: r * 0.78, ry: r * 0.48, fill: '#143820', stroke: '#2aaa58', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: cx - r * 0.18, cy: cy - r * 0.22, rx: r * 0.28, ry: r * 0.14, fill: '#7dff9a', opacity: 0.45,
    }));
    [[-0.92, 0.1], [0.92, 0.1]].forEach(([dx, dy]) => {
      group.appendChild(svgEl('path', {
        d: 'M' + (cx + dx * r) + ',' + (cy + dy * r) + ' q' + (dx * 6) + ' -8 ' + (dx * 2) + ' -12',
        fill: 'none', stroke: '#3a3a40', 'stroke-width': 1.6,
      }));
    });
    for (let i = 0; i < 4; i++) {
      const steam = svgEl('ellipse', {
        cx: cx + (i - 1.5) * 5, cy: cy - r - 6 - i * 3, rx: 5 + i, ry: 3.2,
        fill: paints.witch, opacity: 0.55,
      });
      steam.appendChild(svgEl('animate', {
        attributeName: 'opacity', values: '0.25;0.7;0.3;0.65;0.25', dur: (2.2 + i * 0.3) + 's', repeatCount: 'indefinite',
      }));
      group.appendChild(steam);
    }
  }

  function drawStool(group, stool) {
    const cx = gx(stool.x);
    const cy = gy(stool.y);
    group.appendChild(svgEl('circle', {
      cx, cy, r: 5.4, fill: '#3a2718', stroke: '#1a120c', 'stroke-width': 0.9,
    }));
    group.appendChild(svgEl('circle', { cx, cy, r: 2.2, fill: '#5a3a22' }));
    [[-3.4, 3.6], [3.4, 3.6], [0, -4.2]].forEach(([dx, dy]) => {
      group.appendChild(svgEl('circle', { cx: cx + dx, cy: cy + dy, r: 1.1, fill: '#2a1b10' }));
    });
  }

  function drawShreddedCouch(group, couch) {
    const x = gx(couch.x);
    const y = gy(couch.y);
    const w = (couch.w || 1.5) * SQ;
    const h = (couch.h || 0.7) * SQ;
    const rot = couch.rot || 0;
    const g = svgEl('g', { transform: 'rotate(' + rot + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')' });
    g.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 3, fill: '#4a2830', stroke: '#2a1418', 'stroke-width': 0.9, opacity: 0.92,
    }));
    g.appendChild(svgEl('path', {
      d: 'M' + (x + 3) + ',' + (y + 4) + ' L' + (x + w * 0.35) + ',' + (y + h - 3)
        + ' M' + (x + w * 0.55) + ',' + (y + 3) + ' L' + (x + w - 4) + ',' + (y + h - 4)
        + ' M' + (x + 6) + ',' + (y + h * 0.55) + ' L' + (x + w - 5) + ',' + (y + 5),
      fill: 'none', stroke: '#c4b08a', 'stroke-width': 0.7, opacity: 0.7,
    }));
    g.appendChild(svgEl('ellipse', {
      cx: x + w * 0.3, cy: y + h * 0.55, rx: 4, ry: 2.4, fill: '#d8c8a0', opacity: 0.45,
    }));
    group.appendChild(g);
  }

  function drawJarTable(group, table, paints) {
    const x = gx(table.x);
    const y = gy(table.y);
    const w = (table.w || 3.2) * SQ;
    const h = (table.h || 0.7) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.oak, stroke: '#1a120c', 'stroke-width': 1.1,
    }));
    const jars = table.jars || Math.max(4, Math.round(table.w * 2));
    for (let i = 0; i < jars; i++) {
      const jx = x + 6 + i * ((w - 12) / Math.max(1, jars - 1));
      const jy = y + h / 2;
      const hue = i % 3 === 0 ? '#6a8a58' : i % 3 === 1 ? '#8a6a48' : '#4a6a78';
      group.appendChild(svgEl('rect', {
        x: jx - 2.4, y: jy - 5, width: 4.8, height: 8, rx: 1, fill: hue, stroke: '#d8e4ee', 'stroke-width': 0.5, opacity: 0.85,
      }));
      group.appendChild(svgEl('rect', {
        x: jx - 1.6, y: jy - 6.4, width: 3.2, height: 1.6, fill: '#c9a15b',
      }));
    }
  }

  function drawSmokestack(group, stack, paints) {
    const cx = gx(stack.cx);
    const cy = gy(stack.cy);
    const r = (stack.r || 0.5) * SQ;
    group.appendChild(svgEl('circle', {
      cx, cy, r: r + 4, fill: '#3a342c', stroke: '#1a1612', 'stroke-width': 1.4, filter: paints.wallShadow,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r, fill: '#1a1410', stroke: '#6d6254', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('circle', { cx, cy, r: r * 0.45, fill: '#0a090c' }));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      group.appendChild(svgEl('line', {
        x1: cx + Math.cos(a) * (r * 0.2), y1: cy + Math.sin(a) * (r * 0.2),
        x2: cx + Math.cos(a) * (r + 5), y2: cy + Math.sin(a) * (r + 5),
        stroke: '#8a8478', 'stroke-width': 1.3,
      }));
    }
    group.appendChild(svgEl('ellipse', {
      cx: cx + 4, cy: cy - r - 8, rx: 10, ry: 6, fill: paints.smoke, opacity: 0.8,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: cx - 3, cy: cy - r - 14, rx: 8, ry: 5, fill: paints.smoke, opacity: 0.55,
    }));
  }

  function drawRoofRidge(group, ridge) {
    const x1 = gx(ridge.x1);
    const y1 = gy(ridge.y1);
    const x2 = gx(ridge.x2);
    const y2 = gy(ridge.y2);
    group.appendChild(svgEl('line', {
      x1, y1, x2, y2, stroke: '#8a94a0', 'stroke-width': 2.4, opacity: 0.85,
    }));
    group.appendChild(svgEl('line', {
      x1, y1: y1 + 2, x2, y2: y2 + 2, stroke: '#1a2028', 'stroke-width': 1.1, opacity: 0.55,
    }));
  }

  function drawMissingTile(group, tile) {
    group.appendChild(svgEl('rect', {
      x: gx(tile.x), y: gy(tile.y), width: (tile.w || 0.45) * SQ, height: (tile.h || 0.35) * SQ,
      fill: '#0c1018', stroke: '#3a4450', 'stroke-width': 0.7, opacity: 0.9,
    }));
  }

  function drawStoneBridge(group, bridge, paints) {
    const x = gx(bridge.x);
    const y = gy(bridge.y);
    const w = bridge.w * SQ;
    const h = bridge.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.masonry, stroke: '#1a1612', 'stroke-width': 1.6, filter: paints.wallShadow,
    }));
    const alongY = h >= w;
    const stubs = bridge.stubs || 6;
    for (let i = 0; i < stubs; i++) {
      const t = (i + 0.5) / stubs;
      if (alongY) {
        group.appendChild(svgEl('rect', { x: x - 2, y: y + t * h - 2, width: 4, height: 4, fill: '#6a3a28', stroke: '#3a2018' }));
        group.appendChild(svgEl('rect', { x: x + w - 2, y: y + t * h - 2, width: 4, height: 4, fill: '#6a3a28', stroke: '#3a2018' }));
      } else {
        group.appendChild(svgEl('rect', { x: x + t * w - 2, y: y - 2, width: 4, height: 4, fill: '#6a3a28', stroke: '#3a2018' }));
        group.appendChild(svgEl('rect', { x: x + t * w - 2, y: y + h - 2, width: 4, height: 4, fill: '#6a3a28', stroke: '#3a2018' }));
      }
    }
  }

  function drawShaftRing(group, shaft, paints) {
    const cx = gx(shaft.cx);
    const cy = gy(shaft.cy);
    const rOuter = shaft.rOuter * SQ;
    const rInner = shaft.rInner * SQ;
    group.appendChild(svgEl('circle', {
      cx, cy, r: rOuter, fill: floorFill(paints, shaft.floor || 'flagstone'),
      stroke: '#1a1612', 'stroke-width': 1.6,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r: rInner, fill: '#050406', stroke: '#3a3344', 'stroke-width': 1.4,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r: rInner * 0.62, fill: '#020104', stroke: '#1c1822', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r: rOuter, fill: 'none', stroke: '#6d6254', 'stroke-width': 0.8, opacity: 0.6,
    }));
  }

  function drawCatEyes(group, eyes) {
    const cx = gx(eyes.x);
    const cy = gy(eyes.y);
    [[-3.2, 0], [3.2, 0]].forEach(([dx, dy], i) => {
      const eye = svgEl('ellipse', {
        cx: cx + dx, cy: cy + dy, rx: 2.1, ry: 1.3, fill: '#7dff6a', stroke: '#1a3a14', 'stroke-width': 0.4,
      });
      eye.appendChild(svgEl('animate', {
        attributeName: 'opacity', values: i ? '0.45;1;0.5;1;0.45' : '0.5;1;0.55;1;0.5',
        dur: (1.6 + i * 0.3) + 's', repeatCount: 'indefinite',
      }));
      group.appendChild(eye);
      group.appendChild(svgEl('ellipse', {
        cx: cx + dx, cy: cy + dy, rx: 0.6, ry: 1.1, fill: '#0a1408',
      }));
    });
  }

  function drawBootPrints(group, prints) {
    const pts = prints.points || [];
    pts.forEach((pt, i) => {
      const x = gx(pt.x);
      const y = gy(pt.y);
      group.appendChild(svgEl('ellipse', {
        cx: x, cy: y, rx: 2.4, ry: 3.6, fill: '#3a3428', opacity: 0.55,
        transform: 'rotate(' + (prints.rot || (i % 2 ? 12 : -10)) + ' ' + x + ' ' + y + ')',
      }));
    });
  }

  function drawDragTrail(group, trail) {
    group.appendChild(svgEl('path', {
      d: 'M' + gx(trail.x1) + ',' + gy(trail.y1) + ' Q' + gx(trail.cx || ((trail.x1 + trail.x2) / 2)) + ','
        + gy(trail.cy || ((trail.y1 + trail.y2) / 2)) + ' ' + gx(trail.x2) + ',' + gy(trail.y2),
      fill: 'none', stroke: '#4a4034', 'stroke-width': 3.2, opacity: 0.45, 'stroke-linecap': 'round',
    }));
  }

  function drawCeilingBeam(group, beam, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(beam.x), y: gy(beam.y), width: beam.w * SQ, height: (beam.h || 0.18) * SQ,
      fill: paints.oak, stroke: '#1a120c', 'stroke-width': 0.8, opacity: 0.88,
    }));
  }

  function drawManacle(group, manacle) {
    const x = gx(manacle.x);
    const y = gy(manacle.y);
    group.appendChild(svgEl('circle', {
      cx: x, cy: y, r: 3.4, fill: 'none', stroke: '#8a8478', 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('circle', {
      cx: x + 5, cy: y + 4, r: 3.4, fill: 'none', stroke: '#6a6458', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('line', {
      x1: x + 2, y1: y + 2, x2: x + 4, y2: y + 3, stroke: '#8a8478', 'stroke-width': 1,
    }));
  }

  function drawRestraintBed(group, bed, paints) {
    const x = gx(bed.x);
    const y = gy(bed.y);
    const w = (bed.w || 1.3) * SQ;
    const h = (bed.h || 2.1) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 5, width: w - 6, height: h - 10, fill: '#4a3a30', opacity: 0.85,
    }));
    [[x + 4, y + 6], [x + w - 4, y + 6], [x + 4, y + h - 6], [x + w - 4, y + h - 6]].forEach(([cx, cy]) => {
      group.appendChild(svgEl('rect', {
        x: cx - 3, y: cy - 1.4, width: 6, height: 2.8, fill: '#3a2416', stroke: '#8a6230', 'stroke-width': 0.6,
      }));
    });
  }

  function drawWindStreak(group, wind) {
    const n = wind.n || 7;
    for (let i = 0; i < n; i++) {
      const x = gx(wind.x) + ((i * 11) % 28) - 8;
      const y = gy(wind.y) + i * 7;
      group.appendChild(svgEl('path', {
        d: 'M' + x + ',' + y + ' q 10 -3 22 1',
        fill: 'none', stroke: '#9eb0c4', 'stroke-width': 0.8, opacity: 0.35,
      }));
    }
  }

  function drawCloak(group, cloak) {
    const x = gx(cloak.x);
    const y = gy(cloak.y);
    group.appendChild(svgEl('path', {
      d: 'M' + x + ',' + y + ' q 6 2 8 10 q -2 8 -8 10 q -6 -2 -8 -10 q 2 -8 8 -10',
      fill: '#1a1418', stroke: '#0c0a0c', 'stroke-width': 0.7,
    }));
  }

  function drawSpellbook(group, book) {
    const x = gx(book.x);
    const y = gy(book.y);
    group.appendChild(svgEl('rect', {
      x, y, width: 12, height: 9, fill: '#3a2416', stroke: '#c9a15b', 'stroke-width': 0.7,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 6) + ',' + y + ' V' + (y + 9), stroke: '#c9a15b', 'stroke-width': 0.6,
    }));
  }

  function drawSecretTrapdoor(group, door) {
    const x = gx(door.x);
    const y = gy(door.y);
    const w = (door.w || 0.8) * SQ;
    const h = (door.h || 0.8) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#3a1518', stroke: '#c43b4a',
      'stroke-width': 1.2, 'stroke-dasharray': '3 2', opacity: 0.92,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 3) + ',' + (y + 3) + ' L' + (x + w - 3) + ',' + (y + h - 3),
      stroke: '#f0c9b0', 'stroke-width': 0.8,
    }));
  }

  function drawCask(group, cask, paints) {
    const x = gx(cask.x);
    const y = gy(cask.y);
    const vertical = !!cask.vertical;
    const w = (cask.w || (vertical ? 0.72 : 1.15)) * SQ;
    const h = (cask.h || (vertical ? 1.15 : 0.72)) * SQ;
    group.appendChild(svgEl('rect', {
      x: x - 2, y: y + h * 0.18, width: w + 4, height: h * 0.64, rx: 1,
      fill: '#3a2718', stroke: '#1a120c', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: x + w / 2, cy: y + h / 2, rx: w / 2, ry: h / 2,
      fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: x + w / 2, cy: y + h / 2, rx: w * 0.28, ry: h * 0.28,
      fill: '#5a3a22', stroke: '#c9a15b', 'stroke-width': 0.6, opacity: 0.85,
    }));
    if (vertical) {
      group.appendChild(svgEl('path', {
        d: 'M' + (x + 3) + ',' + (y + h * 0.28) + ' H' + (x + w - 3) + ' M' + (x + 3) + ',' + (y + h * 0.72) + ' H' + (x + w - 3),
        stroke: '#8a8478', 'stroke-width': 1.1,
      }));
    } else {
      group.appendChild(svgEl('path', {
        d: 'M' + (x + w * 0.28) + ',' + (y + 3) + ' V' + (y + h - 3) + ' M' + (x + w * 0.72) + ',' + (y + 3) + ' V' + (y + h - 3),
        stroke: '#8a8478', 'stroke-width': 1.1,
      }));
    }
  }

  function drawBoneMound(group, mound) {
    const cx = gx(mound.x);
    const cy = gy(mound.y);
    const r = (mound.r || 0.85) * SQ;
    group.appendChild(svgEl('ellipse', {
      cx, cy: cy + 2, rx: r * 1.05, ry: r * 0.55, fill: '#8a8270', opacity: 0.45,
    }));
    group.appendChild(svgEl('ellipse', {
      cx, cy, rx: r, ry: r * 0.78, fill: '#c8c0a8', stroke: '#6a6250', 'stroke-width': 1,
    }));
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      group.appendChild(svgEl('ellipse', {
        cx: cx + Math.cos(a) * r * 0.38, cy: cy + Math.sin(a) * r * 0.28,
        rx: 5.2, ry: 1.7, fill: i % 2 ? '#efe6d2' : '#d8d0b8', stroke: '#8a8270', 'stroke-width': 0.4,
        transform: 'rotate(' + ((a * 180) / Math.PI) + ' ' + (cx + Math.cos(a) * r * 0.38) + ' ' + (cy + Math.sin(a) * r * 0.28) + ')',
      }));
    }
    group.appendChild(svgEl('circle', { cx: cx - 3, cy: cy - 2, r: 2.4, fill: '#efe6d2', stroke: '#6a6250', 'stroke-width': 0.5 }));
    group.appendChild(svgEl('circle', { cx: cx + 4, cy: cy + 1, r: 2.1, fill: '#d8d0b8', stroke: '#6a6250', 'stroke-width': 0.5 }));
  }

  function drawBoneTable(group, table) {
    const x = gx(table.x);
    const y = gy(table.y);
    const w = table.w * SQ;
    const h = table.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 2, fill: '#d8d0b8', stroke: '#6a6250', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: w - 6, height: h - 6, fill: '#c8c0a8', opacity: 0.7,
    }));
    const seats = table.seats || 10;
    const vertical = h >= w;
    for (let i = 0; i < seats; i++) {
      const t = (i + 0.5) / seats;
      if (vertical) {
        group.appendChild(svgEl('rect', { x: x - 6, y: y + t * h - 3.2, width: 5, height: 6.4, fill: '#c8c0a8', stroke: '#6a6250', 'stroke-width': 0.6 }));
        group.appendChild(svgEl('rect', { x: x + w + 1, y: y + t * h - 3.2, width: 5, height: 6.4, fill: '#c8c0a8', stroke: '#6a6250', 'stroke-width': 0.6 }));
      } else {
        group.appendChild(svgEl('rect', { x: x + t * w - 3.2, y: y - 6, width: 6.4, height: 5, fill: '#c8c0a8', stroke: '#6a6250', 'stroke-width': 0.6 }));
        group.appendChild(svgEl('rect', { x: x + t * w - 3.2, y: y + h + 1, width: 6.4, height: 5, fill: '#c8c0a8', stroke: '#6a6250', 'stroke-width': 0.6 }));
      }
    }
    if (table.bowl !== false) {
      group.appendChild(svgEl('ellipse', {
        cx: x + w / 2, cy: y + h / 2, rx: Math.min(w, h) * 0.22, ry: Math.min(w, h) * 0.16,
        fill: '#efe6d2', stroke: '#8a8270', 'stroke-width': 0.7,
      }));
    }
  }

  function drawDragonSkull(group, skull) {
    const cx = gx(skull.x);
    const cy = gy(skull.y);
    const s = (skull.s || 0.7) * SQ;
    group.appendChild(svgEl('ellipse', {
      cx: cx - s * 0.18, cy, rx: s * 0.62, ry: s * 0.7, fill: '#e8f0f8', stroke: '#5a7488', 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('polygon', {
      points: (cx + s * 0.28) + ',' + (cy - s * 0.22) + ' ' + (cx + s * 1.2) + ',' + (cy - s * 0.08)
        + ' ' + (cx + s * 1.2) + ',' + (cy + s * 0.08) + ' ' + (cx + s * 0.28) + ',' + (cy + s * 0.22),
      fill: '#d8e4ee', stroke: '#5a7488', 'stroke-width': 0.9,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: cx - s * 0.28, cy: cy - s * 0.22, rx: s * 0.16, ry: s * 0.14, fill: '#1a2430',
    }));
    group.appendChild(svgEl('ellipse', {
      cx: cx - s * 0.28, cy: cy + s * 0.22, rx: s * 0.16, ry: s * 0.14, fill: '#1a2430',
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (cx - s * 0.55) + ',' + (cy - s * 0.55) + ' L' + (cx - s * 0.95) + ',' + (cy - s * 1.05)
        + ' M' + (cx - s * 0.55) + ',' + (cy + s * 0.55) + ' L' + (cx - s * 0.95) + ',' + (cy + s * 1.05),
      stroke: '#d8e4ee', 'stroke-width': 1.8,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (cx + s * 0.45) + ',' + (cy - s * 0.08) + ' H' + (cx + s * 1.05)
        + ' M' + (cx + s * 0.55) + ',' + (cy + s * 0.08) + ' H' + (cx + s * 1.05),
      stroke: '#8aa0b8', 'stroke-width': 0.7,
    }));
  }

  function drawJunkPile(group, pile, paints) {
    const cx = gx(pile.x);
    const cy = gy(pile.y);
    const n = pile.n || 7;
    for (let i = 0; i < n; i++) {
      const ox = ((i * 7) % 13) - 6;
      const oy = ((i * 5) % 11) - 5;
      if (i % 3 === 0) {
        group.appendChild(svgEl('rect', {
          x: cx + ox, y: cy + oy, width: 9, height: 2.2, fill: '#8a8478', stroke: '#3a342c', 'stroke-width': 0.4,
          transform: 'rotate(' + ((i * 28) % 70 - 30) + ' ' + (cx + ox) + ' ' + (cy + oy) + ')',
        }));
      } else if (i % 3 === 1) {
        group.appendChild(svgEl('ellipse', {
          cx: cx + ox, cy: cy + oy, rx: 4.4, ry: 3.2, fill: '#6a6258', stroke: '#2a241e', 'stroke-width': 0.5,
        }));
      } else {
        group.appendChild(svgEl('polygon', {
          points: (cx + ox) + ',' + (cy + oy - 3.4) + ' ' + (cx + ox + 3.6) + ',' + (cy + oy + 2.4) + ' ' + (cx + ox - 3.6) + ',' + (cy + oy + 2.4),
          fill: '#7a7468', stroke: '#2a241e', 'stroke-width': 0.5,
        }));
      }
    }
    group.appendChild(svgEl('ellipse', {
      cx, cy: cy + 2, rx: 11, ry: 5, fill: paints.earth, opacity: 0.28,
    }));
  }

  function drawWeaponRack(group, rack) {
    const x = gx(rack.x);
    const y = gy(rack.y);
    const w = rack.w * SQ;
    const h = (rack.h || 0.38) * SQ;
    group.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: '#3a2416', stroke: '#1a120c', 'stroke-width': 0.8 }));
    const n = rack.n || 5;
    for (let i = 0; i < n; i++) {
      const hx = x + 5 + i * ((w - 10) / Math.max(1, n - 1));
      if (rack.kind === 'shield') {
        group.appendChild(svgEl('ellipse', {
          cx: hx, cy: y + h + 7, rx: 5.2, ry: 6.2, fill: '#6a1c22', stroke: '#c9a15b', 'stroke-width': 0.7,
        }));
        group.appendChild(svgEl('path', {
          d: 'M' + hx + ',' + (y + h + 3) + ' V' + (y + h + 11) + ' M' + (hx - 3) + ',' + (y + h + 7) + ' H' + (hx + 3),
          stroke: '#c9a15b', 'stroke-width': 0.6,
        }));
      } else if (rack.kind === 'lance') {
        group.appendChild(svgEl('line', {
          x1: hx, y1: y + h, x2: hx, y2: y + h + 16, stroke: '#c8c0b0', 'stroke-width': 1.3,
        }));
        group.appendChild(svgEl('polygon', {
          points: hx + ',' + (y + h + 16) + ' ' + (hx - 2) + ',' + (y + h + 12) + ' ' + (hx + 2) + ',' + (y + h + 12),
          fill: '#d8e4ee',
        }));
      } else {
        group.appendChild(svgEl('line', {
          x1: hx, y1: y + h, x2: hx, y2: y + h + 14, stroke: '#d8e4ee', 'stroke-width': 1.2,
        }));
        group.appendChild(svgEl('rect', {
          x: hx - 2.4, y: y + h + 1, width: 4.8, height: 1.6, fill: '#c9a15b',
        }));
      }
    }
  }

  function drawToolPegs(group, pegs) {
    const x = gx(pegs.x);
    const y = gy(pegs.y);
    const w = pegs.w * SQ;
    const n = pegs.n || 6;
    group.appendChild(svgEl('rect', { x, y, width: w, height: 4, fill: '#3a2a1c', stroke: '#1a120c' }));
    for (let i = 0; i < n; i++) {
      const hx = x + 5 + i * ((w - 10) / Math.max(1, n - 1));
      group.appendChild(svgEl('circle', { cx: hx, cy: y + 4, r: 1.1, fill: '#8a8478' }));
      if (i % 2 === 0) {
        group.appendChild(svgEl('polygon', {
          points: (hx - 3.4) + ',' + (y + 6) + ' ' + (hx + 3.4) + ',' + (y + 6) + ' ' + hx + ',' + (y + 16),
          fill: '#8a9098', stroke: '#2a241e', 'stroke-width': 0.5,
        }));
      } else {
        group.appendChild(svgEl('rect', {
          x: hx - 1.1, y: y + 6, width: 2.2, height: 12, fill: '#6a6258', stroke: '#2a241e', 'stroke-width': 0.4,
        }));
        group.appendChild(svgEl('rect', {
          x: hx - 3.2, y: y + 6, width: 6.4, height: 2.2, fill: '#8a8478',
        }));
      }
    }
  }

  function drawPuddle(group, puddle) {
    group.appendChild(svgEl('ellipse', {
      cx: gx(puddle.x), cy: gy(puddle.y),
      rx: (puddle.rx || 0.7) * SQ, ry: (puddle.ry || 0.4) * SQ,
      fill: '#6a8498', opacity: puddle.opacity == null ? 0.38 : puddle.opacity,
      stroke: '#8aa0b4', 'stroke-width': 0.6,
    }));
  }

  function drawHairlineCrack(group, crack) {
    const x1 = gx(crack.x1);
    const y1 = gy(crack.y1);
    const x2 = gx(crack.x2);
    const y2 = gy(crack.y2);
    group.appendChild(svgEl('path', {
      d: 'M' + x1 + ',' + y1 + ' L' + ((x1 + x2) / 2 + 2) + ',' + ((y1 + y2) / 2 - 1) + ' L' + x2 + ',' + y2,
      fill: 'none', stroke: '#1a1612', 'stroke-width': 0.8, opacity: 0.75,
    }));
  }

  function drawFloorSeam(group, seam) {
    group.appendChild(svgEl('rect', {
      x: gx(seam.x), y: gy(seam.y), width: seam.w * SQ, height: seam.h * SQ,
      fill: 'none', stroke: '#8a7a58', 'stroke-width': 1.1, 'stroke-dasharray': '4 3', opacity: 0.8,
    }));
  }

  function drawTapestry(group, tap) {
    const x = gx(tap.x);
    const y = gy(tap.y);
    const w = (tap.w || 1.4) * SQ;
    const h = (tap.h || 0.32) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#8a6a48', stroke: '#c9a15b', 'stroke-width': 0.8, opacity: 0.95,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 3) + ',' + (y + h / 2) + ' Q' + (x + w / 2) + ',' + (y + 1) + ' ' + (x + w - 3) + ',' + (y + h / 2),
      fill: 'none', stroke: '#c4b48a', 'stroke-width': 0.6, opacity: 0.6,
    }));
  }

  function drawSaggingBed(group, bed, paints) {
    const x = gx(bed.x);
    const y = gy(bed.y);
    const w = (bed.w || 1.5) * SQ;
    const h = (bed.h || 0.85) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.wood, stroke: '#1a120c', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + 3) + ',' + (y + 4) + ' Q' + (x + w / 2) + ',' + (y + h * 0.72) + ' ' + (x + w - 3) + ',' + (y + 4)
        + ' L' + (x + w - 3) + ',' + (y + h - 3) + ' L' + (x + 3) + ',' + (y + h - 3) + ' Z',
      fill: '#6a5a48', opacity: 0.8,
    }));
  }

  function drawOakDesk(group, desk, paints) {
    const x = gx(desk.x);
    const y = gy(desk.y);
    const w = (desk.w || 1.8) * SQ;
    const h = (desk.h || 0.95) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.oak, stroke: '#24140c', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: w - 6, height: h - 6, fill: '#4a2e1c', opacity: 0.55,
    }));
    group.appendChild(svgEl('rect', {
      x: x + w * 0.18, y: y + h * 0.28, width: w * 0.28, height: h * 0.38, fill: '#d8c8a0',
    }));
    group.appendChild(svgEl('circle', { cx: x + w * 0.68, cy: y + h * 0.42, r: 2.2, fill: '#1a1410', stroke: '#c9a15b', 'stroke-width': 0.5 }));
    group.appendChild(svgEl('line', {
      x1: x + w * 0.74, y1: y + h * 0.28, x2: x + w * 0.86, y2: y + h * 0.62, stroke: '#efe6d2', 'stroke-width': 0.9,
    }));
    if (desk.chair !== false) {
      group.appendChild(svgEl('rect', {
        x: x + w / 2 - 5, y: y + h + 3, width: 10, height: 8, rx: 1, fill: '#3a2416', stroke: '#1a120c', 'stroke-width': 0.7,
      }));
    }
  }

  function drawWallBlade(group, blade) {
    const x = gx(blade.x);
    const y = gy(blade.y);
    const len = (blade.len || 0.7) * SQ;
    const ang = blade.rot || 0;
    group.appendChild(svgEl('line', {
      x1: x, y1: y, x2: x + Math.cos(ang) * len, y2: y + Math.sin(ang) * len,
      stroke: '#d8e4ee', 'stroke-width': 1.4,
    }));
    group.appendChild(svgEl('rect', {
      x: x - 1.4, y: y - 1.4, width: 2.8, height: 2.8, fill: '#c9a15b',
    }));
  }

  function drawLichenTint(group, spec, paints) {
    group.appendChild(svgEl('rect', {
      x: gx(0), y: gy(0), width: spec.cols * SQ, height: spec.rows * SQ,
      fill: paints.lichen, opacity: spec.lichenOpacity == null ? 0.85 : spec.lichenOpacity,
      'pointer-events': 'none',
    }));
  }

  function drawFrostTint(group, frost) {
    group.appendChild(svgEl('ellipse', {
      cx: gx(frost.x), cy: gy(frost.y),
      rx: (frost.rx || 1.6) * SQ, ry: (frost.ry || 1.1) * SQ,
      fill: '#c8dce8', opacity: frost.opacity == null ? 0.22 : frost.opacity,
    }));
  }

  function drawFloorFog(group, fog) {
    group.appendChild(svgEl('rect', {
      x: gx(fog.x), y: gy(fog.y), width: fog.w * SQ, height: fog.h * SQ,
      fill: '#d8e0e6', opacity: fog.opacity == null ? 0.22 : fog.opacity,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: gx(fog.x + fog.w * 0.35), cy: gy(fog.y + fog.h * 0.62),
      rx: fog.w * SQ * 0.42, ry: fog.h * SQ * 0.28,
      fill: '#eef3f6', opacity: 0.28,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: gx(fog.x + fog.w * 0.7), cy: gy(fog.y + fog.h * 0.7),
      rx: fog.w * SQ * 0.36, ry: fog.h * SQ * 0.24,
      fill: '#c9d4dc', opacity: 0.24,
    }));
  }

  function drawStormFace(group, face) {
    const cx = gx(face.x);
    const cy = gy(face.y);
    group.appendChild(svgEl('ellipse', {
      cx, cy, rx: 16, ry: 12, fill: '#2a3040', opacity: 0.55, stroke: '#8aa0b8', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('ellipse', { cx: cx - 5, cy: cy - 2, rx: 2.2, ry: 1.4, fill: '#c43b4a', opacity: 0.8 }));
    group.appendChild(svgEl('ellipse', { cx: cx + 5, cy: cy - 2, rx: 2.2, ry: 1.4, fill: '#c43b4a', opacity: 0.8 }));
    group.appendChild(svgEl('path', {
      d: 'M' + (cx - 6) + ',' + (cy + 5) + ' Q' + cx + ',' + (cy + 8) + ' ' + (cx + 6) + ',' + (cy + 5),
      fill: 'none', stroke: '#8aa0b8', 'stroke-width': 0.8,
    }));
  }

  function drawFloodedWater(group, water, paints) {
    const x = gx(water.x);
    const y = gy(water.y);
    const w = water.w * SQ;
    const h = water.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.water,
      opacity: water.opacity == null ? 0.88 : water.opacity,
    }));
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#081018',
      opacity: water.deep ? 0.42 : 0.28,
    }));
    const ripples = water.ripples == null ? 4 : water.ripples;
    for (let i = 0; i < ripples; i++) {
      const rx = x + w * (0.18 + (i % 3) * 0.28);
      const ry = y + h * (0.22 + Math.floor(i / 3) * 0.32);
      group.appendChild(svgEl('ellipse', {
        cx: rx, cy: ry, rx: Math.min(18, w * 0.16), ry: 3.2,
        fill: 'none', stroke: '#2a4a54', 'stroke-width': 0.8, opacity: 0.55,
      }));
    }
  }

  function drawSteppedDrop(group, drop) {
    const x = gx(drop.x);
    const y = gy(drop.y);
    const w = (drop.w || 1.4) * SQ;
    const h = (drop.h || 0.55) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#1a2428', stroke: '#4a6a72', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('line', {
      x1: x + 2, y1: y + h * 0.45, x2: x + w - 2, y2: y + h * 0.45,
      stroke: '#6a8a92', 'stroke-width': 0.8, opacity: 0.7,
    }));
  }

  function drawPrisonCell(group, cell, paints) {
    const x = gx(cell.x);
    const y = gy(cell.y);
    const w = (cell.w || 2) * SQ;
    const h = (cell.h || 2) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.stone, stroke: '#1a1612', 'stroke-width': 1.2,
    }));
    const bars = cell.bars || 5;
    const facing = cell.facing || 'south';
    if (facing === 'south' || facing === 'north') {
      const by = facing === 'south' ? y + h - 5 : y + 1;
      group.appendChild(svgEl('rect', {
        x: x + 2, y: by, width: w - 4, height: 4, fill: '#2a2e32', stroke: '#8a9098', 'stroke-width': 0.7,
      }));
      for (let i = 0; i < bars; i++) {
        const bx = x + 4 + (i * (w - 8)) / Math.max(1, bars - 1);
        group.appendChild(svgEl('line', {
          x1: bx, y1: by, x2: bx, y2: by + 4, stroke: '#c8d0d8', 'stroke-width': 1.1,
        }));
      }
    } else {
      const bx = facing === 'east' ? x + w - 5 : x + 1;
      group.appendChild(svgEl('rect', {
        x: bx, y: y + 2, width: 4, height: h - 4, fill: '#2a2e32', stroke: '#8a9098', 'stroke-width': 0.7,
      }));
      for (let i = 0; i < bars; i++) {
        const by = y + 4 + (i * (h - 8)) / Math.max(1, bars - 1);
        group.appendChild(svgEl('line', {
          x1: bx, y1: by, x2: bx + 4, y2: by, stroke: '#c8d0d8', 'stroke-width': 1.1,
        }));
      }
    }
    if (cell.label) {
      const t = svgEl('text', {
        x: x + w / 2, y: y + h / 2 + 3, fill: '#d8c8a0', 'font-size': 8,
        'font-family': 'Palatino, Georgia, serif', 'text-anchor': 'middle', 'font-weight': 700,
      });
      t.textContent = cell.label;
      group.appendChild(t);
    }
  }

  function drawTortureRack(group, rack) {
    const x = gx(rack.x);
    const y = gy(rack.y);
    const w = (rack.w || 1.6) * SQ;
    const h = (rack.h || 0.7) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#3a2418', stroke: '#1a120c', 'stroke-width': 1.1, rx: 1,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 3, y: y + 3, width: w - 6, height: h - 6, fill: '#5a3a24', stroke: '#2a1b10', 'stroke-width': 0.6,
    }));
    group.appendChild(svgEl('circle', { cx: x + 4, cy: y + h / 2, r: 2.2, fill: '#8a8478', stroke: '#1a1612' }));
    group.appendChild(svgEl('circle', { cx: x + w - 4, cy: y + h / 2, r: 2.2, fill: '#8a8478', stroke: '#1a1612' }));
  }

  function drawIronMaiden(group, maiden) {
    const x = gx(maiden.x);
    const y = gy(maiden.y);
    const w = (maiden.w || 0.7) * SQ;
    const h = (maiden.h || 1.15) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 3, fill: '#3a3e44', stroke: '#c8d0d8', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + w / 2) + ',' + (y + 3) + ' V' + (y + h - 3),
      stroke: '#8a9098', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('circle', { cx: x + w / 2, cy: y + 6, r: 2, fill: '#1a1c20' }));
  }

  function drawStocks(group, stocks) {
    const x = gx(stocks.x);
    const y = gy(stocks.y);
    const w = (stocks.w || 1.3) * SQ;
    const h = (stocks.h || 0.55) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#4a3220', stroke: '#1a120c', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('circle', { cx: x + w * 0.28, cy: y + h / 2, r: 3.2, fill: '#1a120c' }));
    group.appendChild(svgEl('circle', { cx: x + w * 0.72, cy: y + h / 2, r: 3.2, fill: '#1a120c' }));
  }

  function drawCrystalBrazier(group, brazier, paints) {
    const cx = gx(brazier.x);
    const cy = gy(brazier.y);
    const r = (brazier.r || 1.15) * SQ;
    group.appendChild(svgEl('circle', {
      cx, cy, r: r * 1.55, fill: paints.coldFlame, opacity: 0.95,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r, fill: '#2a2e34', stroke: '#c8d0d8', 'stroke-width': 1.6,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r: r * 0.62, fill: '#e8f4fc', stroke: '#f4fbff', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy, r: r * 0.28, fill: '#ffffff', opacity: 0.9,
    }));
    const gems = [
      { a: -Math.PI / 2, fill: '#c43b4a' },
      { a: -Math.PI / 2 + (Math.PI * 2) / 7, fill: '#d4782a' },
      { a: -Math.PI / 2 + (Math.PI * 4) / 7, fill: '#d4c04a' },
      { a: -Math.PI / 2 + (Math.PI * 6) / 7, fill: '#3a9a58' },
      { a: -Math.PI / 2 + (Math.PI * 8) / 7, fill: '#3a78c4' },
      { a: -Math.PI / 2 + (Math.PI * 10) / 7, fill: '#4a3a9a' },
      { a: -Math.PI / 2 + (Math.PI * 12) / 7, fill: '#8a3aaa' },
    ];
    gems.forEach((gem) => {
      group.appendChild(svgEl('circle', {
        cx: cx + Math.cos(gem.a) * (r + 5),
        cy: cy + Math.sin(gem.a) * (r + 5),
        r: 3.4, fill: gem.fill, stroke: '#f0e6d0', 'stroke-width': 0.7,
      }));
    });
  }

  function drawEquestrianGolem(group, golem) {
    const cx = gx(golem.x);
    const cy = gy(golem.y);
    const facing = golem.facing || 'east';
    const flip = facing === 'west' ? -1 : 1;
    group.appendChild(svgEl('ellipse', {
      cx, cy: cy + 2, rx: 14, ry: 8, fill: '#4a4e54', stroke: '#1a1c20', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('ellipse', {
      cx: cx + flip * 12, cy: cy - 1, rx: 6, ry: 4.5, fill: '#5a5e64', stroke: '#1a1c20', 'stroke-width': 1,
    }));
    group.appendChild(svgEl('rect', {
      x: cx - 5, y: cy - 12, width: 10, height: 12, rx: 2, fill: '#3a3e44', stroke: '#c8d0d8', 'stroke-width': 0.9,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy: cy - 14, r: 3.4, fill: '#6a6e74', stroke: '#1a1c20', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('rect', {
      x: cx + flip * 6, y: cy - 16, width: 2, height: 14, fill: '#8a9098',
    }));
  }

  function drawHourglass(group, glass) {
    const cx = gx(glass.x);
    const cy = gy(glass.y);
    group.appendChild(svgEl('line', {
      x1: cx, y1: cy - 16, x2: cx, y2: cy - 8, stroke: '#8a8478', 'stroke-width': 1.1,
    }));
    group.appendChild(svgEl('polygon', {
      points: (cx - 6) + ',' + (cy - 8) + ' ' + (cx + 6) + ',' + (cy - 8) + ' ' + cx + ',' + cy,
      fill: '#d8c8a0', stroke: '#8a7a58', 'stroke-width': 0.8,
    }));
    group.appendChild(svgEl('polygon', {
      points: cx + ',' + cy + ' ' + (cx - 6) + ',' + (cy + 8) + ' ' + (cx + 6) + ',' + (cy + 8),
      fill: '#c4b48a', stroke: '#8a7a58', 'stroke-width': 0.8,
    }));
  }

  function drawMarbleSlide(group, slide, paints) {
    const x = gx(slide.x);
    const y = gy(slide.y);
    const w = slide.w * SQ;
    const h = slide.h * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.blackMarble, stroke: '#8a8498', 'stroke-width': 1.4,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + w * 0.28) + ',' + (y + 4) + ' L' + (x + w * 0.42) + ',' + (y + h - 4),
      stroke: '#d8d4e0', 'stroke-width': 1.4, opacity: 0.45,
    }));
    group.appendChild(svgEl('path', {
      d: 'M' + (x + w * 0.62) + ',' + (y + 6) + ' L' + (x + w * 0.74) + ',' + (y + h - 6),
      stroke: '#efeaf4', 'stroke-width': 0.8, opacity: 0.35,
    }));
  }

  function drawCryptPillar(group, pillar, paints) {
    const x = gx(pillar.x);
    const y = gy(pillar.y);
    const w = (pillar.w || 2) * SQ;
    const h = (pillar.h || 2) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.crypt, stroke: '#1a1612', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 4, y: y + 4, width: w - 8, height: h - 8, fill: '#4a4338', stroke: '#6d6254', 'stroke-width': 0.7,
    }));
    if (pillar.label) {
      const t = svgEl('text', {
        x: x + w / 2, y: y + h / 2 + 3, fill: '#e8d8b0', 'font-size': 8,
        'font-family': 'Palatino, Georgia, serif', 'text-anchor': 'middle', 'font-weight': 700,
      });
      t.textContent = pillar.label;
      group.appendChild(t);
    }
  }

  function drawCryptSlab(group, slab, paints) {
    const x = gx(slab.x);
    const y = gy(slab.y);
    const w = (slab.w || 1.4) * SQ;
    const h = (slab.h || 0.7) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.stone, stroke: '#6d6254', 'stroke-width': 0.9, rx: 1,
    }));
  }

  function drawSarcophagus(group, tomb, paints) {
    const x = gx(tomb.x);
    const y = gy(tomb.y);
    const w = (tomb.w || 1.8) * SQ;
    const h = (tomb.h || 0.85) * SQ;
    const fill = tomb.black ? paints.blackMarble : tomb.white ? paints.whiteMarble : paints.marble;
    const stroke = tomb.black ? '#c9a15b' : '#8a8478';
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 3, fill, stroke, 'stroke-width': 1.3,
    }));
    group.appendChild(svgEl('rect', {
      x: x + 4, y: y + 4, width: Math.max(0, w - 8), height: Math.max(0, h - 8),
      fill: 'none', stroke: tomb.black ? '#8a7040' : '#efe6d2', 'stroke-width': 0.7, opacity: 0.7,
    }));
  }

  function drawLightCurtain(group, curtain, paints) {
    const x = gx(curtain.x);
    const y = gy(curtain.y);
    const w = (curtain.w || 0.35) * SQ;
    const h = (curtain.h || 3) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: paints.blueGlow, opacity: 0.95,
    }));
    group.appendChild(svgEl('rect', {
      x: x + w * 0.28, y, width: w * 0.44, height: h, fill: '#b8e8ff', opacity: 0.35,
    }));
  }

  function drawStainedGlass(group, win) {
    const x = gx(win.x);
    const y = gy(win.y);
    const w = (win.w || 0.32) * SQ;
    const h = (win.h || 1.4) * SQ;
    group.appendChild(svgEl('rect', {
      x, y, width: w, height: h, fill: '#2a2418', stroke: '#c9a15b', 'stroke-width': 1,
    }));
    const colors = ['#c43b4a', '#d4b45a', '#3a78b4', '#3a8a58', '#8a3aaa'];
    const panes = Math.max(3, Math.round(h / 8));
    for (let i = 0; i < panes; i++) {
      group.appendChild(svgEl('rect', {
        x: x + 1.5, y: y + 2 + i * ((h - 4) / panes),
        width: Math.max(1, w - 3), height: Math.max(2, (h - 4) / panes - 1),
        fill: colors[i % colors.length], opacity: 0.55,
      }));
    }
  }

  function drawBatShadow(group, shadow) {
    const cx = gx(shadow.x);
    const cy = gy(shadow.y);
    group.appendChild(svgEl('ellipse', {
      cx, cy, rx: (shadow.rx || 2.4) * SQ, ry: (shadow.ry || 1.4) * SQ,
      fill: '#0a080c', opacity: shadow.opacity == null ? 0.38 : shadow.opacity,
    }));
    for (let i = 0; i < 5; i++) {
      const bx = cx - 16 + i * 8;
      const by = cy - 4 + (i % 2) * 5;
      group.appendChild(svgEl('path', {
        d: 'M' + bx + ',' + by + ' Q' + (bx - 4) + ',' + (by - 3) + ' ' + (bx - 6) + ',' + by
          + ' Q' + (bx - 3) + ',' + (by + 1) + ' ' + bx + ',' + by
          + ' Q' + (bx + 3) + ',' + (by + 1) + ' ' + (bx + 6) + ',' + by
          + ' Q' + (bx + 4) + ',' + (by - 3) + ' ' + bx + ',' + by,
        fill: '#1a1418', opacity: 0.7,
      }));
    }
  }

  function drawUnderwaterGlow(group, glow) {
    group.appendChild(svgEl('ellipse', {
      cx: gx(glow.x), cy: gy(glow.y),
      rx: (glow.rx || 0.7) * SQ, ry: (glow.ry || 0.5) * SQ,
      fill: '#7ec8d8', opacity: glow.opacity == null ? 0.35 : glow.opacity,
    }));
  }

  function drawBronzeGuardian(group, statue) {
    const cx = gx(statue.x);
    const cy = gy(statue.y);
    group.appendChild(svgEl('rect', {
      x: cx - 7, y: cy - 10, width: 14, height: 20, rx: 2,
      fill: '#8a6230', stroke: '#c9a15b', 'stroke-width': 1.2,
    }));
    group.appendChild(svgEl('circle', {
      cx, cy: cy - 13, r: 4.2, fill: '#a87838', stroke: '#c9a15b', 'stroke-width': 0.9,
    }));
    group.appendChild(svgEl('rect', {
      x: cx + 7, y: cy - 18, width: 2.2, height: 28, fill: '#d8c48a',
    }));
  }

  function render(spec, options) {
    const opts = options || {};
    const layer = opts.layer === 'player' ? 'player' : 'dm';
    const showGrid = opts.grid !== false;
    const chrome = opts.chrome !== false;
    const key = opts.idPrefix || uid(spec.id || 'bm');
    const interiorW = spec.cols * SQ;
    const interiorH = spec.rows * SQ;
    const width = chrome ? PAD_L + interiorW + PAD_R : interiorW;
    const height = chrome ? PAD_T + interiorH + PAD_B : interiorH;
    const svg = svgEl('svg', {
      xmlns: NS,
      viewBox: chrome ? ('0 0 ' + width + ' ' + height) : (PAD_L + ' ' + PAD_T + ' ' + interiorW + ' ' + interiorH),
      width, height,
      role: 'img',
      class: 'battle-map-svg' + (chrome ? '' : ' embedded-tile'),
      'data-room-id': spec.id,
      'data-layer': layer,
      'data-grid': showGrid ? 'on' : 'off',
      'data-cols': spec.cols,
      'data-rows': spec.rows,
      'data-embedded': chrome ? '0' : '1',
      'aria-label': spec.id + ' ' + spec.name + ' battle map',
    });

    const paints = buildDefs(svg, key);
    if (chrome) {
      svg.appendChild(svgEl('rect', { x: 0, y: 0, width, height, fill: '#120e0c' }));
      drawTitle(svg, spec);
    } else {
      svg.appendChild(svgEl('rect', {
        x: gx(0), y: gy(0), width: interiorW, height: interiorH, fill: '#120e0c',
      }));
    }

    const terrain = svgEl('g', { class: 'bm-terrain' });
    svg.appendChild(terrain);
    terrain.appendChild(svgEl('rect', {
      x: gx(0), y: gy(0), width: spec.cols * SQ, height: spec.rows * SQ,
      fill: floorFill(paints, spec.floor || 'cobble'),
    }));
    (spec.regions || []).forEach((region) => drawRectFeature(terrain, region, paints));
    (spec.floodedWaters || []).forEach((water) => drawFloodedWater(terrain, water, paints));
    (spec.steppedDrops || []).forEach((drop) => drawSteppedDrop(terrain, drop));
    (spec.marbleSlides || []).forEach((slide) => drawMarbleSlide(terrain, slide, paints));
    if (spec.wet) {
      terrain.appendChild(svgEl('rect', {
        x: gx(0), y: gy(0), width: spec.cols * SQ, height: spec.rows * SQ, fill: paints.wet,
      }));
    }

    const structures = svgEl('g', { class: 'bm-structures' });
    svg.appendChild(structures);
    (spec.circles || []).forEach((c) => drawCircleFloor(terrain, c, paints));
    (spec.octagons || []).forEach((o) => drawOctagonFloor(terrain, o, paints));
    (spec.carpets || []).forEach((c) => drawCarpet(terrain, c, paints));
    (spec.drops || []).forEach((d) => drawDropEdge(terrain, d, paints));
    (spec.panels || []).forEach((p) => drawPaneling(terrain, p, paints));
    (spec.daises || []).forEach((d) => drawDais(terrain, d, paints));
    (spec.shaftRings || []).forEach((s) => drawShaftRing(terrain, s, paints));
    (spec.roofRidges || []).forEach((r) => drawRoofRidge(terrain, r));
    (spec.missingTiles || []).forEach((t) => drawMissingTile(terrain, t));
    (spec.bootPrints || []).forEach((p) => drawBootPrints(terrain, p));
    (spec.dragTrails || []).forEach((t) => drawDragTrail(terrain, t));

    (spec.walls || []).forEach((wall) => drawWall(structures, wall, paints));
    (spec.curvedWalls || []).forEach((w) => drawCurvedWall(structures, w, paints));
    (spec.rings || []).forEach((r) => drawRing(structures, r, paints));
    (spec.circularBattlements || []).forEach((b) => drawCircularBattlement(structures, b, paints));
    (spec.stoneBridges || []).forEach((b) => drawStoneBridge(structures, b, paints));
    (spec.octagonWalls || []).forEach((w) => drawOctagonWall(structures, w, paints));
    (spec.parapets || []).forEach((p) => drawParapet(structures, p, paints));
    (spec.battlements || []).forEach((b) => drawBattlement(structures, b, paints));
    (spec.buttresses || []).forEach((b) => drawButtress(structures, b, paints));
    (spec.cliffs || []).forEach((c) => drawCliff(structures, c, paints));
    (spec.tunnels || []).forEach((t) => drawTunnel(structures, t, paints));
    (spec.alcoves || []).forEach((a) => drawAlcove(structures, a, paints));
    (spec.columns || []).forEach((c) => drawColumn(structures, c, paints));
    (spec.stairs || []).forEach((s) => drawStairs(structures, s, paints));
    (spec.spirals || []).forEach((s) => drawSpiral(structures, s, paints));
    (spec.doors || []).forEach((d) => drawDoor(structures, d, paints));
    (spec.portcullises || []).forEach((g) => drawPortcullis(structures, g));
    (spec.ironGates || []).forEach((g) => drawIronGate(structures, g));
    (spec.windows || []).forEach((w) => drawWindow(structures, w));
    (spec.latticeWindows || []).forEach((w) => drawLatticeWindow(structures, w, paints));
    (spec.dirtyWindows || []).forEach((w) => drawDirtyWindow(structures, w));
    (spec.arrowSlits || []).forEach((s) => drawArrowSlit(structures, s));
    (spec.balconies || []).forEach((b) => drawBalcony(structures, b));
    (spec.balustrades || []).forEach((b) => drawBalustrade(structures, b, paints));
    (spec.domes || []).forEach((d) => drawDome(structures, d));
    (spec.elevatorShafts || []).forEach((s) => drawElevatorShaft(structures, s, paints));
    (spec.trapdoors || []).forEach((d) => drawTrapdoor(structures, d));
    (spec.ladders || []).forEach((l) => drawLadder(structures, l));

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
    (spec.statues || []).forEach((s) => drawStatue(props, s));
    (spec.organs || []).forEach((o) => drawOrgan(props, o, paints));
    (spec.tables || []).forEach((t) => drawTable(props, t, paints));
    (spec.desks || []).forEach((d) => drawDesk(props, d, paints));
    (spec.mirrors || []).forEach((m) => drawMirror(props, m));
    (spec.pews || []).forEach((p) => drawPew(props, p, paints));
    (spec.altars || []).forEach((a) => drawAltar(props, a, paints));
    (spec.corpses || []).forEach((c) => drawCorpse(props, c));
    (spec.skeletons || []).forEach((s) => drawSkeleton(props, s));
    (spec.plates || []).forEach((p) => drawPlate(props, p));
    (spec.hearts || []).forEach((h) => drawHeart(props, h, paints));
    (spec.thrones || []).forEach((t) => drawThrone(props, t, paints));
    (spec.canopyBeds || []).forEach((b) => drawCanopyBed(props, b, paints));
    (spec.bookshelves || []).forEach((s) => drawBookshelf(props, s, paints));
    (spec.scrollPiles || []).forEach((p) => drawScrollPile(props, p));
    (spec.chests || []).forEach((c) => drawChest(props, c));
    (spec.gears || []).forEach((g) => drawGear(props, g));
    (spec.chains || []).forEach((c) => drawChain(props, c));
    (spec.pulleys || []).forEach((p) => drawPulley(props, p));
    (spec.levers || []).forEach((l) => drawLever(props, l));
    (spec.wardrobes || []).forEach((w) => drawWardrobe(props, w, paints));
    (spec.vanities || []).forEach((v) => drawVanity(props, v, paints));
    (spec.sconces || []).forEach((s) => drawSconce(props, s, paints));
    (spec.oilLamps || []).forEach((l) => drawOilLamp(props, l, paints));
    (spec.ropes || []).forEach((r) => drawRope(props, r));
    (spec.ceilingHoles || []).forEach((h) => drawCeilingHole(props, h));
    (spec.brokenBeds || []).forEach((b) => drawBrokenBed(props, b, paints));
    (spec.cobwebs || []).forEach((w) => drawCobweb(props, w));
    (spec.hearths || []).forEach((h) => drawHearth(props, h, paints));
    (spec.fourPosterBeds || []).forEach((b) => drawFourPosterBed(props, b, paints));
    (spec.clawTubs || []).forEach((t) => drawClawTub(props, t, paints));
    (spec.harps || []).forEach((h) => drawHarp(props, h));
    (spec.lutes || []).forEach((l) => drawLute(props, l));
    (spec.fortresses || []).forEach((f) => drawFortress(props, f, paints));
    (spec.webCurtains || []).forEach((w) => drawWebCurtain(props, w));
    (spec.rubblePiles || []).forEach((p) => drawRubble(props, p, paints));
    (spec.candelabras || []).forEach((c) => drawCandelabra(props, c, paints));
    (spec.bells || []).forEach((b) => drawBell(props, b));
    (spec.curtains || []).forEach((c) => drawCurtain(props, c, paints));
    (spec.portraits || []).forEach((p) => drawPortrait(props, p));
    (spec.divans || []).forEach((d) => drawDivan(props, d, paints));
    (spec.armchairs || []).forEach((c) => drawArmchair(props, c));
    (spec.capeRows || []).forEach((r) => drawCapeRow(props, r));
    (spec.coinScatters || []).forEach((c) => drawCoinScatter(props, c));
    (spec.pokers || []).forEach((p) => drawPoker(props, p));
    (spec.shutterWindows || []).forEach((w) => drawShutterWindow(props, w));
    (spec.ceilingBeams || []).forEach((b) => drawCeilingBeam(props, b, paints));
    (spec.cauldrons || []).forEach((c) => drawCauldron(props, c, paints));
    (spec.stools || []).forEach((s) => drawStool(props, s));
    (spec.shreddedCouches || []).forEach((c) => drawShreddedCouch(props, c));
    (spec.jarTables || []).forEach((t) => drawJarTable(props, t, paints));
    (spec.smokestacks || []).forEach((s) => drawSmokestack(props, s, paints));
    (spec.catEyes || []).forEach((e) => drawCatEyes(props, e));
    (spec.manacles || []).forEach((m) => drawManacle(props, m));
    (spec.restraintBeds || []).forEach((b) => drawRestraintBed(props, b, paints));
    (spec.cloaks || []).forEach((c) => drawCloak(props, c));
    (spec.spellbooks || []).forEach((b) => drawSpellbook(props, b));
    (spec.casks || []).forEach((c) => drawCask(props, c, paints));
    (spec.boneMounds || []).forEach((m) => drawBoneMound(props, m));
    (spec.boneTables || []).forEach((t) => drawBoneTable(props, t));
    (spec.dragonSkulls || []).forEach((s) => drawDragonSkull(props, s));
    (spec.junkPiles || []).forEach((p) => drawJunkPile(props, p, paints));
    (spec.weaponRacks || []).forEach((r) => drawWeaponRack(props, r));
    (spec.toolPegs || []).forEach((p) => drawToolPegs(props, p));
    (spec.puddles || []).forEach((p) => drawPuddle(props, p));
    (spec.cracks || []).forEach((c) => drawHairlineCrack(props, c));
    (spec.floorSeams || []).forEach((s) => drawFloorSeam(props, s));
    (spec.tapestries || []).forEach((t) => drawTapestry(props, t));
    (spec.saggingBeds || []).forEach((b) => drawSaggingBed(props, b, paints));
    (spec.oakDesks || []).forEach((d) => drawOakDesk(props, d, paints));
    (spec.wallBlades || []).forEach((b) => drawWallBlade(props, b));
    (spec.prisonCells || []).forEach((c) => drawPrisonCell(props, c, paints));
    (spec.tortureRacks || []).forEach((r) => drawTortureRack(props, r));
    (spec.ironMaidens || []).forEach((m) => drawIronMaiden(props, m));
    (spec.stocks || []).forEach((s) => drawStocks(props, s));
    (spec.crystalBraziers || []).forEach((b) => drawCrystalBrazier(props, b, paints));
    (spec.equestrianGolems || []).forEach((g) => drawEquestrianGolem(props, g));
    (spec.hourglasses || []).forEach((g) => drawHourglass(props, g));
    (spec.cryptPillars || []).forEach((p) => drawCryptPillar(props, p, paints));
    (spec.cryptSlabs || []).forEach((s) => drawCryptSlab(props, s, paints));
    (spec.sarcophagi || []).forEach((s) => drawSarcophagus(props, s, paints));
    (spec.lightCurtains || []).forEach((c) => drawLightCurtain(props, c, paints));
    (spec.stainedGlass || []).forEach((w) => drawStainedGlass(props, w));
    (spec.bronzeGuardians || []).forEach((s) => drawBronzeGuardian(props, s));

    const atmosphere = svgEl('g', { class: 'bm-atmosphere' });
    svg.appendChild(atmosphere);
    (spec.lightShafts || []).forEach((s) => drawLightShaft(atmosphere, s, paints));
    (spec.silverLights || []).forEach((s) => drawSilverLight(atmosphere, s, paints));
    (spec.chandeliers || []).forEach((c) => drawChandelier(atmosphere, c, paints));
    (spec.weddingCakes || []).forEach((c) => drawWeddingCake(atmosphere, c));
    (spec.torches || []).forEach((t) => drawTorch(atmosphere, t, paints));
    (spec.mists || []).forEach((m) => drawMist(atmosphere, m, paints));
    (spec.starDomes || []).forEach((d) => drawStarDome(atmosphere, d, paints));
    (spec.smokeHazes || []).forEach((h) => drawSmokeHaze(atmosphere, h, paints));
    (spec.windStreaks || []).forEach((w) => drawWindStreak(atmosphere, w));
    (spec.frosts || []).forEach((f) => drawFrostTint(atmosphere, f));
    (spec.floorFogs || []).forEach((f) => drawFloorFog(atmosphere, f));
    (spec.batShadows || []).forEach((s) => drawBatShadow(atmosphere, s));
    (spec.underwaterGlows || []).forEach((g) => drawUnderwaterGlow(atmosphere, g));
    if (spec.lichen) drawLichenTint(atmosphere, spec, paints);
    if (spec.lightning) drawLightningTint(atmosphere, spec);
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
      (spec.secretDoors || []).forEach((door) => drawSecretDoor(dm, door));
      (spec.secretTrapdoors || []).forEach((door) => drawSecretTrapdoor(dm, door));
      (spec.stormFaces || []).forEach((f) => drawStormFace(dm, f));
      (spec.dmPulleys || []).forEach((p) => drawPulley(dm, p));
      (spec.dmArrows || []).forEach((a) => drawDmArrow(dm, a));
      (spec.dmFigures || []).forEach((f) => drawDmFigure(dm, f));
      (spec.exits || []).forEach((ex) => drawLabel(dm, Object.assign({ kind: 'exit' }, ex), true));
      (spec.dmBadges || []).forEach((badge) => drawLabel(dm, Object.assign({ kind: 'badge' }, badge), true));
    }
    svg.appendChild(dm);

    if (chrome) {
      drawCompass(svg, spec);
      drawScaleBar(svg, spec);
    }
    return svg;
  }

  function renderEmbeddedBattleMap(spec, options) {
    const opts = options || {};
    return render(spec, {
      layer: 'player',
      grid: opts.grid !== false,
      chrome: false,
      idPrefix: opts.idPrefix || ('bm-' + (spec.id || 'room')),
    });
  }

  function renderTileSvg(spec, options) {
    return renderEmbeddedBattleMap(spec, options);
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
    SQ, PAD_L, PAD_T, render, renderEmbeddedBattleMap, renderTileSvg, serialize, setLayer, setGrid,
  };
})(window);

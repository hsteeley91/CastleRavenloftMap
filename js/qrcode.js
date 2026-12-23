/* Compact QR encoder (byte mode, ECC L, versions 1-10). Client-side, no network. */
(function (global) {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGf() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (!a || !b) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGenerator(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const res = data.concat(new Array(ecLen).fill(0));
    for (let i = 0; i < data.length; i++) {
      const factor = res[i];
      if (!factor) continue;
      for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], factor);
    }
    return res.slice(data.length);
  }

  // version, total codewords, ec codewords, data codewords for ECC L
  const VERSIONS = [
    null,
    { v: 1, size: 21, total: 26, ec: 7, data: 19, align: [] },
    { v: 2, size: 25, total: 44, ec: 10, data: 34, align: [18] },
    { v: 3, size: 29, total: 70, ec: 15, data: 55, align: [22] },
    { v: 4, size: 33, total: 100, ec: 20, data: 80, align: [26] },
    { v: 5, size: 37, total: 134, ec: 26, data: 108, align: [30] },
    { v: 6, size: 41, total: 172, ec: 36, data: 136, align: [34] },
    { v: 7, size: 45, total: 196, ec: 40, data: 156, align: [22, 38] },
    { v: 8, size: 49, total: 242, ec: 48, data: 194, align: [24, 42] },
    { v: 9, size: 53, total: 292, ec: 60, data: 232, align: [26, 46] },
    { v: 10, size: 57, total: 346, ec: 72, data: 274, align: [28, 50] },
  ];

  function chooseVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const cap = VERSIONS[v].data - 2 - (v >= 10 ? 1 : 0);
      if (byteLen <= cap) return VERSIONS[v];
    }
    return null;
  }

  function encodeBytes(text, ver) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const bits = [];
    const push = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    push(0b0100, 4);
    push(bytes.length, ver.v >= 10 ? 16 : 8);
    bytes.forEach((b) => push(b, 8));
    const capacity = ver.data * 8;
    const term = Math.min(4, capacity - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < ver.data) data.push(pads[p++ % 2]);
    return data;
  }

  function makeMatrix(ver) {
    const n = ver.size;
    const m = Array.from({ length: n }, () => Array(n).fill(null));
    const reserved = Array.from({ length: n }, () => Array(n).fill(false));

    function set(r, c, val, res) {
      if (r < 0 || c < 0 || r >= n || c >= n) return;
      m[r][c] = val;
      if (res) reserved[r][c] = true;
    }

    function finder(r, c) {
      for (let y = -1; y <= 7; y++) {
        for (let x = -1; x <= 7; x++) {
          const rr = r + y, cc = c + x;
          if (rr < 0 || cc < 0 || rr >= n || cc >= n) continue;
          const on = x >= 0 && x <= 6 && y >= 0 && y <= 6 &&
            (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4));
          set(rr, cc, on ? 1 : 0, true);
        }
      }
    }

    finder(0, 0);
    finder(0, n - 7);
    finder(n - 7, 0);

    for (let i = 8; i < n - 8; i++) {
      set(6, i, i % 2 === 0 ? 1 : 0, true);
      set(i, 6, i % 2 === 0 ? 1 : 0, true);
    }

    ver.align.forEach((r) => {
      ver.align.forEach((c) => {
        if (reserved[r][c]) return;
        for (let y = -2; y <= 2; y++) {
          for (let x = -2; x <= 2; x++) {
            const on = Math.max(Math.abs(x), Math.abs(y)) !== 1;
            set(r + y, c + x, on ? 1 : 0, true);
          }
        }
      });
    });

    set(n - 8, 8, 1, true);

    for (let i = 0; i < 9; i++) {
      if (!reserved[8][i]) reserved[8][i] = true;
      if (!reserved[i][8]) reserved[i][8] = true;
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][n - 1 - i] = true;
      reserved[n - 1 - i][8] = true;
    }

    if (ver.v >= 7) {
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 3; j++) {
          reserved[i][n - 11 + j] = true;
          reserved[n - 11 + j][i] = true;
        }
      }
    }

    return { m, reserved, n };
  }

  function placeData(ctx, bits) {
    const { m, reserved, n } = ctx;
    let i = 0;
    let upward = true;
    for (let col = n - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let k = 0; k < n; k++) {
        const row = upward ? n - 1 - k : k;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (reserved[row][c]) continue;
          m[row][c] = i < bits.length ? bits[i++] : 0;
        }
      }
      upward = !upward;
    }
  }

  function maskFn(id, r, c) {
    switch (id) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  }

  function applyMask(ctx, mask) {
    const { m, reserved, n } = ctx;
    const out = m.map((row) => row.slice());
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!reserved[r][c] && maskFn(mask, r, c)) out[r][c] ^= 1;
      }
    }
    return out;
  }

  function formatBits(mask) {
    // ECC L = 01, then mask, BCH
    let data = (0b01 << 3) | mask;
    let d = data << 10;
    const gen = 0b10100110111;
    for (let i = 14; i >= 10; i--) {
      if ((d >>> i) & 1) d ^= gen << (i - 10);
    }
    return ((data << 10) | d) ^ 0b101010000010010;
  }

  function drawFormat(mat, n, mask) {
    const bits = formatBits(mask);
    const get = (i) => (bits >>> i) & 1;
    const posA = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
    ];
    posA.forEach(([r, c], i) => { mat[r][c] = get(i); });
    for (let i = 0; i < 8; i++) mat[8][n - 1 - i] = get(i);
    for (let i = 8; i < 15; i++) mat[n - 15 + i][8] = get(i);
  }

  function penalty(mat, n) {
    let score = 0;
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (mat[r][c] === mat[r][c - 1]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (mat[r][c] === mat[r - 1][c]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    return score;
  }

  function toBits(codewords) {
    const bits = [];
    codewords.forEach((b) => {
      for (let i = 7; i >= 0; i--) bits.push((b >>> i) & 1);
    });
    return bits;
  }

  function generate(text) {
    const bytes = new TextEncoder().encode(text);
    const ver = chooseVersion(bytes.length);
    if (!ver) throw new Error('QR payload too long');
    const data = encodeBytes(text, ver);
    const ec = rsEncode(data, ver.ec);
    const bits = toBits(data.concat(ec));
    const ctx = makeMatrix(ver);
    placeData(ctx, bits);
    let best = null;
    let bestScore = Infinity;
    let bestMask = 0;
    for (let mask = 0; mask < 8; mask++) {
      const mat = applyMask(ctx, mask);
      drawFormat(mat, ctx.n, mask);
      const score = penalty(mat, ctx.n);
      if (score < bestScore) {
        bestScore = score;
        best = mat;
        bestMask = mask;
      }
    }
    return { matrix: best, size: ctx.n, mask: bestMask };
  }

  function draw(canvas, text, scale) {
    const qr = generate(text);
    const quiet = 4;
    const dim = (qr.size + quiet * 2) * (scale || 4);
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f4ead7';
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = '#1a120c';
    const s = scale || 4;
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.matrix[r][c]) ctx.fillRect((c + quiet) * s, (r + quiet) * s, s, s);
      }
    }
    return qr;
  }

  global.RavenQR = { generate, draw };
})(window);

// EGM Office theme pack: the « polar » room (themes/polar.js) drawn with smooth vector shapes: a research camp on the pack ice.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    snow: '#e1e9f0', snowLow: '#d5dfe8', drift: 'rgba(255,255,255,0.6)', driftShade: 'rgba(140,166,192,0.16)',
    patch: '#cbe3f0', patchDeep: '#b7d6e8', patchLight: '#f2fafd',
    block: '#eef3f7', blockTop: '#fafcfe', blockShade: '#d3dee8', blockLine: '#a9bccd', hole: '#2b3a52',
    iceLight: '#e6f5fb', iceShade: '#8fbcd4',
    pond: '#bcdcec', pondLight: '#eef8fd', pondEdge: '#c9d8e4', crack: '#8fb4cb',
    wood: '#7a5538', woodLight: '#a17650', woodDark: '#4f3624', rope: '#b79c6c',
    metal: '#4a525e', metalLight: '#78828f', metalDark: '#2f353e', globeOff: '#9aa6b2', flame: '#fff6d2',
    caseC: '#4b5a3f', caseDark: '#323d2a', caseLight: '#66774f', screen: '#8fe3c6', screenAlt: '#bdf2df', screenOff: '#33443f', led: '#e8584a',
    thermos: '#c44a32', thermosLight: '#e07a5c', map: '#f1ead6',
    fur: '#8a6a4c', furLight: '#b48f69', crate: '#a8784a', crateDark: '#7a5534', mast: '#5d6773', beacon: '#ff6a4a',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  /** Blends two #rrggbb colours. */
  const mix = (a, b, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;

  // ------------------------------------------------------------------------------------- the room

  /** Blue-grey snow, almost plain: faint drifts, two pale ice patches, a packed path to the igloo. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.snow, K.snowLow); c.fillRect(0, top, w, h - top);
    c.fillStyle = down(c, top, top + 8, 'rgba(110,140,172,0.3)', 'rgba(110,140,172,0)'); c.fillRect(0, top, w, 8);
    for (const [dx, dy, dw] of [[12, 60, 30], [232, 64, 38], [72, 130, 26], [258, 176, 34], [4, 112, 20], [186, 134, 22]]) {
      oval(c, dx + dw / 2, dy + 1, dw / 2, 1.3, K.driftShade); oval(c, dx + dw / 2 - 1, dy, dw / 2 - 1, 1.1, K.drift);
    }
    for (const [px, py, pw] of [[228, 80, 22], [8, 128, 18]]) {
      c.fillStyle = down(c, py, py + 6, K.patch, K.patchDeep); c.beginPath(); c.ellipse(px + pw / 2, py + 3, pw / 2, 3.2, 0, 0, TAU); c.fill();
      line(c, `M${px + 3} ${py + 1.8}h6`, K.patchLight, 0.6); line(c, `M${px + pw - 7} ${py + 4.2}h3`, K.patchLight, 0.5);
    }
    // Packed snow from the tunnel up to the frozen pond, two faint sled tracks, a few footprints.
    c.fillStyle = 'rgba(180,198,216,0.22)'; c.beginPath(); c.roundRect(149, top + 40, 22, h - top - 40, [6, 6, 0, 0]); c.fill();
    c.fillStyle = 'rgba(140,164,190,0.2)'; c.fillRect(155, top + 43, 0.6, h - top - 43); c.fillRect(164.4, top + 43, 0.6, h - top - 43);
    for (let i = 0; i < 5; i += 1) oval(c, 140 - i * 6, 168 - i * 7 - (i % 2) * 2, 1.1, 0.6, 'rgba(150,172,196,0.4)');
    // The entrance tunnel of a big igloo, warm light inside.
    shadow(c, 160, h - 1, 22, 4, 0.18);
    const dome = new Path2D(`M141 ${h}V${h - 8}Q141 ${h - 17} 160 ${h - 17.4}Q179 ${h - 17} 179 ${h - 8}V${h}z`);
    c.fillStyle = down(c, h - 17, h, K.blockTop, K.blockShade); c.fill(dome);
    c.strokeStyle = 'rgba(169,188,205,0.75)'; c.lineWidth = 0.5;
    for (const k of [0.33, 0.66]) { c.beginPath(); c.ellipse(160, h, 19 - k * 1.2, 17.4 * (1 - k * 0.5), 0, Math.PI, TAU); c.stroke(); }
    for (const [bx, by] of [[146, h - 5], [148, h - 11], [156, h - 15], [164, h - 15], [172, h - 11], [174, h - 5], [152, h - 9], [168, h - 9]]) line(c, `M${bx} ${by}v2.6`, 'rgba(169,188,205,0.75)', 0.45);
    c.strokeStyle = K.blockLine; c.lineWidth = 0.6; c.stroke(dome);
    c.fillStyle = down(c, h - 11, h, K.hole, '#1c2638'); c.fill(new Path2D(`M152.4 ${h}V${h - 6}Q152.4 ${h - 11.4} 160 ${h - 11.4}Q167.6 ${h - 11.4} 167.6 ${h - 6}V${h}z`));
    soft(c, 160, h - 1, 7, 4, '255,190,110', 0.7); oval(c, 160, h - 1.2, 3, 1.2, 'rgba(255,214,150,0.6)');
  }

  /** A distant igloo on the ice, its entrance glowing at night. */
  function farIgloo(c, cx, by, night, dim) {
    c.fillStyle = down(c, by, by + 7, dim(K.blockTop), dim(K.blockShade)); c.fill(new Path2D(`M${cx - 6.4} ${by + 7}Q${cx - 6.4} ${by} ${cx} ${by}Q${cx + 6.4} ${by} ${cx + 6.4} ${by + 7}z`));
    line(c, `M${cx - 5.6} ${by + 4.4}h11.2M${cx - 6} ${by + 6}h12`, dim(K.blockLine), 0.3);
    if (night) soft(c, cx, by + 5.6, 5, 3.4, '255,200,120', 0.6);
    shape(c, `M${cx - 1.5} ${by + 7}v-2.2q0 -1.4 1.5 -1.4q1.5 0 1.5 1.4v2.2z`, night ? '#ffd98a' : dim(K.hole));
  }

  /** The horizon of the pack ice: a low sun or an aurora, tabular icebergs, an open lead, igloos, a mast and a sled. */
  function wall(c, w, height, night) {
    const dim = (col) => (night ? mix(col, '#0b1230', 0.6) : col);
    const sky = c.createLinearGradient(0, 0, 0, 27);
    (night ? ['#070d26', '#0f1a3c', '#1b2a55'] : ['#a9cbe3', '#cfe2ee', '#eef0ee']).forEach((col, i) => sky.addColorStop(i / 2, col));
    c.fillStyle = sky; c.fillRect(0, 0, w, height);
    if (night) {
      for (let i = 0; i < 30; i += 1) { const r = 0.25 + (i % 3) * 0.1; oval(c, pick(i, 91) % w, 1 + pick(91, i) % 17, r, r, '#e8f0ff'); }
      // The aurora: soft curtains, green fading to teal.
      for (const [base, amp, alpha, phase] of [[5, 3, 0.42, 0], [8, 2.4, 0.28, 2]]) {
        c.beginPath();
        for (let x = 0; x <= w; x += 4) c.lineTo(x, base + amp * Math.sin(x / 34 + phase) + 1.4 * Math.sin(x / 9 + 1 + phase));
        for (let x = w; x >= 0; x -= 4) c.lineTo(x, base + 9 + amp * Math.sin(x / 34 + phase) + 2 * Math.sin(x / 17 + 2));
        c.closePath();
        const g = c.createLinearGradient(0, base - 3, 0, base + 12);
        g.addColorStop(0, 'rgba(45,111,120,0)'); g.addColorStop(0.3, `rgba(95,227,168,${alpha})`); g.addColorStop(0.75, `rgba(58,183,180,${alpha * 0.6})`); g.addColorStop(1, 'rgba(58,183,180,0)');
        c.fillStyle = g; c.fill();
      }
    } else {
      soft(c, 108, 16, 34, 7, '246,226,192', 0.75);
      soft(c, 108, 14, 11, 11, '255,242,207', 0.8);
      oval(c, 108, 14, 4.4, 4.4, '#fff4d6');
      for (const [cx, cy, r] of [[40, 6, 7], [52, 5, 5], [220, 8, 8], [236, 7, 5], [290, 4, 6]]) oval(c, cx, cy, r * 1.4, r * 0.38, 'rgba(255,255,255,0.6)');
    }
    // The far ice shelf, then tabular icebergs (none behind the fishing hole).
    c.beginPath(); c.moveTo(0, 27);
    for (let x = 0; x <= w; x += 4) c.lineTo(x, 21 - 1.5 * Math.sin(x / 41) - Math.sin(x / 13));
    c.lineTo(w, 27); c.closePath(); c.fillStyle = dim('#b9cfde'); c.fill();
    for (const [bx, by, bw] of [[6, 13, 30], [58, 16, 18], [196, 12, 32], [248, 17, 14], [286, 14, 30]]) {
      c.fillStyle = down(c, by, 26, dim('#f2f8fc'), dim('#d3e4ef'));
      c.fill(new Path2D(`M${bx} 26.4L${bx + 1} ${by + 1}Q${bx + 1.4} ${by} ${bx + 2.6} ${by}H${bx + bw - 2}Q${bx + bw - 0.8} ${by} ${bx + bw - 0.4} ${by + 1.4}L${bx + bw + 0.6} 26.4z`));
      shape(c, `M${bx} 26.4L${bx + 1} ${by + 1}L${bx + 3.6} ${by + 1.4}L${bx + 3} 26.4z`, dim('#a9c8db'));
      box(c, bx + 2.4, by - 0.2, bw - 4, 0.8, 0.4, dim('#ffffff'));
      line(c, `M${bx + bw * 0.55} ${by + 3}l-.4 ${23 - by}`, dim('#c3d9e7'), 0.4);
    }
    // The open lead of dark water, then the ice plain, a low pressure ridge and the snow bank.
    c.fillStyle = down(c, 26, 28.4, dim('#4b7591'), dim('#33566f')); c.fillRect(0, 26, w, 2.4);
    for (const [lx, lw] of [[10, 30], [210, 40], [92, 14]]) box(c, lx, 26.5, lw, 0.5, 0.25, dim('#8fb3ca'));
    c.fillStyle = down(c, 28, height, dim('#dde7ef'), dim('#cfdce7')); c.fillRect(0, 28.2, w, height - 28.2);
    for (let x = 0; x < w; x += 9) {
      if (x > 132 && x < 184) continue;
      const r = pick(x, 13);
      const rx = x + (r % 3), ry = 33.4 + ((r >> 4) % 2) * 0.8;
      c.fillStyle = down(c, ry - 2, ry + 1.6, dim('#eef4f8'), dim('#c5d4e1'));
      c.fill(new Path2D(`M${rx} ${ry + 1.6}Q${rx + 1.4} ${ry - 2.2} ${rx + 3.4} ${ry - 1.8}Q${rx + 5.6} ${ry - 1.4} ${rx + 6.6} ${ry + 1.6}z`));
    }
    c.fillStyle = down(c, 36.6, height, dim('#f2f6f9'), dim('#dde6ee')); c.fill(new Path2D(`M0 ${height}V37.4Q80 36.2 160 37.2Q240 38 ${w} 36.8V${height}z`));
    for (const [cx, by] of [[28, 27], [124, 28], [218, 27], [270, 28]]) farIgloo(c, cx, by, night, dim);
    // Cut snow blocks by an igloo.
    for (const [sx, sy] of [[40, 32], [46, 32], [43, 29]]) { box(c, sx, sy, 5, 3, 0.4, dim(K.block)); box(c, sx, sy + 2.2, 5, 0.8, 0.3, dim(K.blockShade)); }
    // The weather mast: cups on a cross arm, a beacon lit at night.
    line(c, 'M92.5 34V11', dim(K.mast), 0.8); line(c, 'M89 13.2h7', dim(K.mast), 0.5);
    for (const cx of [88.8, 96.2]) shape(c, `M${cx - 1.2} 12.4a1.2 1.2 0 0 1 2.4 0v.8h-2.4z`, dim(K.metalDark));
    line(c, 'M90.4 34L92.5 30L94.6 34', dim(K.mast), 0.35);
    if (night) soft(c, 92.5, 10.4, 3.6, 3.6, '255,106,74', 0.7);
    oval(c, 92.5, 10.4, 0.8, 0.8, night ? K.beacon : dim(K.metalDark));
    // A loaded sled: a crate and a red can.
    line(c, 'M235.6 31.6h14.4q1.2 0 1.2 -1.6', dim(K.woodDark), 0.7); line(c, 'M238 31.6v-1M246 31.6v-1', dim(K.woodDark), 0.5);
    box(c, 237, 27, 5, 3.8, 0.4, dim(K.crate)); box(c, 237, 27, 5, 0.8, 0.3, dim(K.crateDark));
    box(c, 242.4, 28, 5.4, 2.8, 0.6, dim(K.thermos)); box(c, 242.4, 28, 5.4, 0.6, 0.3, dim(K.thermosLight));
  }

  /** Low sunlight across the snow. */
  function sun(c) { for (const x of [20, 70, 196, 248]) shape(c, `M${x} 42h28l-20 40h-30z`, 'rgba(255,246,222,0.16)'); }

  /** A small frozen pond in front of the leader's desk: a snowy rim, pale streaks and a crack. */
  function rug(c, x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2;
    oval(c, cx + 0.6, cy + 2.6, w / 2 + 11, h / 2 + 5, 'rgba(120,150,180,0.2)');
    oval(c, cx, cy + 1.6, w / 2 + 11, h / 2 + 5, K.pondEdge);
    oval(c, cx, cy + 1, w / 2 + 10, h / 2 + 4, '#f1f6fa');
    const g = c.createRadialGradient(cx, cy + 2, 2, cx, cy + 2, w / 2 + 8);
    g.addColorStop(0, '#9ec6dc'); g.addColorStop(0.6, K.pond); g.addColorStop(1, '#d4e9f4');
    c.fillStyle = g; c.beginPath(); c.ellipse(cx, cy + 2, w / 2 + 8, h / 2 + 2.6, 0, 0, TAU); c.fill();
    for (const [sx, sy, sw] of [[-2, 4, 12], [32, 22, 10], [6, 24, 5], [14, 1.6, 8]]) line(c, `M${x + sx} ${y + sy}h${sw}`, K.pondLight, 0.7);
    line(c, `M${x + 34} ${y + 4}l1 3.4l3 1.2l.8 2.6M${x + 35} ${y + 7.4}l-2.4 2`, K.crack, 0.45);
    line(c, `M${x + 2} ${y + 18}l3 -1l2 1.6`, K.crack, 0.4);
  }

  const SNOWCAP = (x, y) => new Path2D(`M${x - 3.6} ${y + 0.4}Q${x - 3.4} ${y - 3.2} ${x + 2} ${y - 3.4}Q${x + 8} ${y - 5.2} ${x + 16} ${y - 4}Q${x + 24} ${y - 5.4} ${x + 32} ${y - 4}Q${x + 41} ${y - 4.6} ${x + 43.6} ${y - 2}L${x + 43.6} ${y + 0.4}Q${x + 30} ${y - 0.6} ${x + 24} ${y + 1.6}Q${x + 22} ${y - 0.4} ${x + 9} ${y + 0.8}Q${x + 7.6} ${y - 0.4} ${x - 3.6} ${y + 0.4}z`);
  let snowcap = null;
  /** A block of clear ice with a fishing hole: water, rising bubbles, ripples, a rod and its float bobbing. */
  function aquarium(c, x, y, t) {
    box(c, x - 3, y - 1.4, 46, 25, 2.6, 'rgba(60,90,120,0.3)');
    c.fillStyle = down(c, y - 2, y + 22, K.iceLight, K.iceShade); c.beginPath(); c.roundRect(x - 3, y - 2.4, 46, 25, 2.6); c.fill();
    box(c, x - 2.4, y - 1.6, 1.4, 22, 0.7, 'rgba(255,255,255,0.6)'); box(c, x + 41, y, 1.4, 20, 0.7, 'rgba(95,143,174,0.5)');
    V.tank(c, x, y, t, { tall: 19.4, water: ['#3d84b0', '#1f5077'], sand: ['#9fc5da', '#87b2cb'], stones: ['#d8eef8', '#b8dbeb'], weeds: ['#2f6f6a', '#3f8c80'], shine: 0.8 });
    c.strokeStyle = 'rgba(31,80,119,0.6)'; c.lineWidth = 0.6; c.beginPath(); c.roundRect(x, y - 0.4, 40, 19.8, 2); c.stroke();
    // Ripples spreading from the line.
    const k = (t % 1560) / 1560;
    c.strokeStyle = '#9fd0e8'; c.lineWidth = 0.45;
    for (const r of [k, (k + 0.5) % 1]) { c.globalAlpha = 1 - r; c.beginPath(); c.ellipse(x + 32.5, y + 1.6, 1 + r * 6, 0.4 + r * 1.2, 0, 0, TAU); c.stroke(); }
    c.globalAlpha = 1;
    // Snow heaped on the rim.
    if (!snowcap || snowcap.x !== x || snowcap.y !== y) snowcap = { x, y, p: SNOWCAP(x, y) };
    c.fillStyle = down(c, y - 5, y, '#ffffff', K.blockShade); c.fill(snowcap.p);
    // The rod leaning on the rim, its line and a red float.
    line(c, `M${x + 43} ${y + 2}L${x + 32.4} ${y - 8.4}`, K.woodDark, 0.9);
    line(c, `M${x + 41.6} ${y + 0.6}l1.6 1.6`, K.metal, 1.2);
    const fb = Math.sin(t / 400) * 0.9;
    c.strokeStyle = 'rgba(60,70,80,0.75)'; c.lineWidth = 0.3; c.beginPath(); c.moveTo(x + 32.4, y - 8.4); c.lineTo(x + 32.5, y + 0.6 + fb); c.stroke();
    oval(c, x + 32.5, y + 1.4 + fb, 1.2, 1, K.led); box(c, x + 31.3, y + 0.4 + fb, 2.4, 0.8, 0.4, '#ffffff');
  }

  /** Corners: an igloo top left, sled crates top right, cut blocks with a pick, skis in a mound. */
  function plant(c, x, y) {
    shadow(c, x + 6, y + 19.4, 8.4, 2.2, 0.26);
    if (y < 100 && x < 100) {
      const dome = new Path2D(`M${x - 0.6} ${y + 20}V${y + 15}Q${x - 0.6} ${y + 6.4} ${x + 6} ${y + 6.4}Q${x + 12.6} ${y + 6.4} ${x + 12.6} ${y + 15}V${y + 20}z`);
      c.fillStyle = down(c, y + 6, y + 20, K.blockTop, K.blockShade); c.fill(dome);
      line(c, `M${x} ${y + 12}h12M${x - 0.4} ${y + 15.2}h12.8M${x - 0.6} ${y + 18}h13.2M${x + 6} ${y + 6.6}v5.4M${x + 3} ${y + 12}v3.2M${x + 9} ${y + 12}v3.2`, 'rgba(169,188,205,0.8)', 0.4);
      c.strokeStyle = K.blockLine; c.lineWidth = 0.5; c.stroke(dome);
      shape(c, `M${x + 3.8} ${y + 20}v-3.4q0 -2.4 2.2 -2.4q2.2 0 2.2 2.4v3.4z`, K.hole);
      return;
    }
    if (y < 100) {
      for (const [cy, cw, cx, ch] of [[12, 12, 0, 8], [6, 10, 1, 6], [0.6, 8, 2, 5.6]]) {
        c.fillStyle = down(c, y + cy, y + cy + ch, K.woodLight, K.crate); c.beginPath(); c.roundRect(x + cx, y + cy, cw, ch, 0.6); c.fill();
        box(c, x + cx, y + cy + ch - 0.9, cw, 0.9, 0.3, K.crateDark);
        line(c, `M${x + cx + 0.8} ${y + cy + 0.8}L${x + cx + cw - 0.8} ${y + cy + ch - 1.2}`, 'rgba(122,85,52,0.55)', 0.5);
        box(c, x + cx + 0.3, y + cy + 0.3, cw - 0.6, 0.5, 0.2, 'rgba(255,235,200,0.35)');
      }
      line(c, `M${x + 5.4} ${y + 0.6}V${y + 20}`, K.rope, 0.6); line(c, `M${x} ${y + 15.6}H${x + 12}`, K.rope, 0.5);
      return;
    }
    if (x < 100) {
      for (const [bx, by] of [[0, 15], [6, 15], [3, 10]]) {
        c.fillStyle = down(c, y + by, y + by + 5, K.blockTop, K.blockShade); c.beginPath(); c.roundRect(x + bx, y + by, 6, 5, 0.6); c.fill();
        c.strokeStyle = K.blockLine; c.lineWidth = 0.4; c.stroke();
      }
      line(c, `M${x + 9.6} ${y + 10}L${x + 9} ${y + 1.4}`, K.wood, 0.9);
      shape(c, `M${x + 5} ${y + 2.6}Q${x + 9} ${y - 0.2} ${x + 12.6} ${y + 2.2}L${x + 12.4} ${y + 2.8}Q${x + 9} ${y + 1} ${x + 5.2} ${y + 3.2}z`, K.metal);
      return;
    }
    c.fillStyle = down(c, y + 13, y + 20, '#f4f8fb', K.blockShade); c.fill(new Path2D(`M${x - 1} ${y + 20}Q${x} ${y + 13.4} ${x + 6} ${y + 13.4}Q${x + 12} ${y + 13.4} ${x + 13} ${y + 20}z`));
    for (const [sx, col, light] of [[2.4, K.thermos, K.thermosLight], [5.6, K.caseC, K.caseLight]]) {
      c.fillStyle = down(c, y, y + 16, light, col); c.fill(new Path2D(`M${x + sx} ${y + 16}V${y + 1.2}Q${x + sx} ${y - 0.6} ${x + sx + 1} ${y - 0.6}Q${x + sx + 2} ${y - 0.6} ${x + sx + 2} ${y + 1.2}V${y + 16}z`));
      box(c, x + sx, y + 9, 2, 1, 0.2, K.metalDark);
    }
    line(c, `M${x + 9.6} ${y + 15}V${y + 1.4}`, K.metal, 0.6); oval(c, x + 9.6, y + 11.6, 1.6, 0.5, K.metalDark);
    oval(c, x + 6, y + 15.6, 5, 1.2, 'rgba(255,255,255,0.8)');
  }

  /** A storm lantern on a rope from a little post, swaying, its globe lit with the stage colour. */
  function lamp(c, x, light, t = 0) {
    V.lampGlow(c, x, 33, light);
    line(c, `M${x + 4.6} 39.6V22.4M${x + 5} 23H${x - 0.4}`, K.woodDark, 0.8);
    at(c, x, 23.2, () => {
      line(c, 'M0 0V4.4', K.rope, 0.45);
      line(c, 'M-2 6Q0 3 2 6', K.metal, 0.45);
      box(c, -2.8, 5.6, 5.6, 1.8, 0.8, K.metal); box(c, -2, 5.6, 4, 0.6, 0.3, K.metalLight);
      if (light) soft(c, 0, 10, 4.6, 4.6, '255,236,180', 0.6 * Math.max(0, light.strength));
      c.fillStyle = light ? down(c, 7.4, 12.8, '#fff7dc', light.color) : down(c, 7.4, 12.8, '#b7c1cb', K.globeOff);
      c.beginPath(); c.roundRect(-2.2, 7.3, 4.4, 5.4, 1.6); c.fill();
      if (light) { const f = 1 + Math.sin(t / 90 + x) * 0.15; oval(c, 0, 10.4, 0.7, 1.3 * f, K.flame); oval(c, 0, 11, 0.4, 0.6, '#ffc35a'); }
      box(c, -2.6, 7.2, 0.7, 5.6, 0.3, K.metalDark); box(c, 1.9, 7.2, 0.7, 5.6, 0.3, K.metalDark);
      box(c, -3, 12.6, 6, 1.6, 0.6, K.metal); box(c, -2.2, 14, 4.4, 0.8, 0.3, K.metalDark);
    }, { turn: Math.sin(t / 800 + x) * 0.07 });
  }

  /** A snow block seat under a fur pelt, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 0.6, 9, 2.6, 0.22);
    c.fillStyle = down(c, y - 15, y - 3, K.blockTop, K.blockShade); c.beginPath(); c.roundRect(x - 6.6, y - 15, 13.2, 12.4, 1.4); c.fill();
    c.strokeStyle = K.blockLine; c.lineWidth = 0.45; c.stroke();
    line(c, `M${x - 6} ${y - 7.6}h12M${x - 1} ${y - 7.6}v4.6`, 'rgba(169,188,205,0.7)', 0.4);
    c.fillStyle = down(c, y - 17, y - 10, K.furLight, K.fur);
    c.fill(new Path2D(`M${x - 7.4} ${y - 14}Q${x - 7} ${y - 17.2} ${x} ${y - 17.2}Q${x + 7} ${y - 17.2} ${x + 7.4} ${y - 14}L${x + 7} ${y - 10.6}L${x + 5.6} ${y - 11.8}L${x + 4.4} ${y - 10}L${x + 2.6} ${y - 11.4}L${x + 0.8} ${y - 9.8}L${x - 1.2} ${y - 11.2}L${x - 3} ${y - 9.6}L${x - 4.8} ${y - 11.2}L${x - 6.4} ${y - 10}z`));
    for (const dx of [-4.6, -1.8, 1.2, 4.2]) line(c, `M${x + dx} ${y - 16.2}q.4 1.6 -.2 3`, 'rgba(99,74,52,0.5)', 0.35);
    line(c, `M${x - 5.6} ${y - 16.4}q5.6 -1.2 11.2 0`, 'rgba(255,235,205,0.45)', 0.5);
  }

  /**
   * A desk of snow blocks under a sled plank: a map, a red thermos, a field radio in a rugged case
   * (lit while someone works) with a lens-coloured pennant, and a lens-coloured kit bag on the front.
   */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 19, 3.6, 0.3);
    c.fillStyle = down(c, y + 3, y + 14, K.blockTop, K.blockShade); c.beginPath(); c.roundRect(x - 14, y + 2.4, 28, 11.8, [0, 0, 1.6, 1.6]); c.fill();
    c.strokeStyle = K.blockLine; c.lineWidth = 0.45; c.stroke();
    line(c, `M${x - 13.6} ${y + 8.2}h27.2M${x - 3} ${y + 3}v5.2M${x + 7} ${y + 3}v5.2M${x + 2} ${y + 8.2}v5.8M${x - 8} ${y + 8.2}v5.8`, 'rgba(169,188,205,0.8)', 0.4);
    // The sled plank, seen from above, with its front edge.
    box(c, x - 15.6, y + 1.6, 31.2, 2.4, [0, 0, 1, 1], K.woodDark);
    c.fillStyle = down(c, y - 3.4, y + 2, K.woodLight, '#8c6443'); c.beginPath(); c.roundRect(x - 15.6, y - 3.4, 31.2, 5.4, 1.4); c.fill();
    line(c, `M${x - 15} ${y - 0.6}h30`, 'rgba(79,54,36,0.35)', 0.35);
    for (const dx of [-13.6, 13.6]) oval(c, x + dx, y + 0.4, 0.45, 0.45, K.woodDark);
    box(c, x - 14.6, y - 3, 29.2, 0.6, 0.3, 'rgba(255,230,190,0.35)');
    // The kit bag of the lens colour, hanging from the plank.
    line(c, `M${x - 9.6} ${y + 2}v1.6M${x - 5.4} ${y + 2}v1.6`, K.woodDark, 0.5);
    box(c, x - 11.6, y + 3.4, 8.4, 6.6, 1.4, accent); box(c, x - 11.6, y + 8.4, 8.4, 1.6, [0, 0, 1.4, 1.4], 'rgba(0,0,0,0.2)');
    box(c, x - 11.6, y + 3.4, 8.4, 2.8, [1.4, 1.4, 0.6, 0.6], 'rgba(255,255,255,0.3)'); box(c, x - 8, y + 5.6, 1.2, 1.4, 0.3, '#e9e2cf');
    // The thermos and the map.
    c.fillStyle = down(c, y - 7, y, K.thermosLight, K.thermos); c.beginPath(); c.roundRect(x - 14.2, y - 6.4, 3.4, 6.2, 0.9); c.fill();
    box(c, x - 14.4, y - 7.4, 3.8, 1.4, 0.5, K.metal); box(c, x - 13.6, y - 5.2, 0.6, 3.8, 0.3, 'rgba(255,255,255,0.35)');
    at(c, x - 7.6, y - 1.6, () => { box(c, -2.4, -1, 4.8, 2.4, 0.3, K.map); line(c, 'M-1.8 -.2q1 .8 2 0t1.6 .4', '#9fb7a2', 0.35); }, { turn: -0.08 });
    // The field radio in its rugged case, the antenna and its pennant.
    if (lit) soft(c, x + 9, y - 5, 11, 8, '170,240,215', 0.4);
    line(c, `M${x + 12.6} ${y - 9}V${y - 15}`, K.metal, 0.5);
    shape(c, `M${x + 12.4} ${y - 15}L${x + 7.6} ${y - 13.8}L${x + 12.4} ${y - 12.6}z`, accent);
    box(c, x + 3.2, y - 9.8, 11.4, 10, 1.4, K.caseDark); box(c, x + 3.2, y - 9.8, 11.4, 1, [1.4, 1.4, 0, 0], K.caseLight);
    line(c, `M${x + 6.4} ${y - 9.8}v-.8h5v.8`, K.caseLight, 0.5);
    box(c, x + 4.2, y - 8.4, 9.4, 5.2, 0.6, lit ? (Math.floor(t / 300) % 2 ? K.screen : K.screenAlt) : K.screenOff);
    if (lit) for (let i = 0; i < 2; i += 1) box(c, x + 5.2, y - 7.4 + i * 1.8, 2.4 + ((Math.floor(t / 260) + i * 3) % 4), 0.6, 0.3, '#2f7a62');
    shape(c, `M${x + 5} ${y - 8.4}h2.4l-2.2 5.2h-.8z`, 'rgba(255,255,255,0.14)');
    box(c, x + 4.2, y - 2.6, 9.4, 2, 0.5, K.caseC);
    for (const dx of [5.6, 8.4]) oval(c, x + dx, y - 1.6, 0.6, 0.6, K.metalLight);
    oval(c, x + 11.6, y - 1.6, 0.55, 0.55, lit && Math.floor(t / 500) % 2 ? K.led : K.metalDark);
  }

  /** The report: a rolled message frozen in an ice cube; read, a damp greyed sheet in a melt puddle. */
  function iceCube(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        oval(c, 0, 2.4, 6.4, 1.8, 'rgba(160,190,210,0.75)');
        at(c, 0, 0, () => {
          box(c, -4.2, -2.6, 8.4, 5.2, 0.5, '#d3d8dc');
          for (const ly of [-1.4, 0, 1.4]) box(c, -3.2, ly, ly > 1 ? 3.4 : 6, 0.45, 0.2, '#a1a9b0');
        }, { turn: 0.06 });
        return;
      }
      c.fillStyle = down(c, -3.4, 3.6, '#e6f7fd', '#9fd2e8'); c.beginPath(); c.roundRect(-5, -3.4, 10, 7, 1.2); c.fill();
      shape(c, 'M-5 -2.2Q-5 -3.4 -3.8 -3.4H3.8Q5 -3.4 5 -2.2V-1.4H-5z', 'rgba(255,255,255,0.7)');
      // The rolled message inside, tied with a blue ribbon.
      box(c, -3.2, -0.8, 6.4, 2.6, 1.2, '#f6ecd0'); oval(c, -3.2, 0.5, 0.6, 1.3, '#e4d6b0'); box(c, -0.5, -0.9, 1, 2.8, 0.2, '#2f74c8');
      box(c, 3.9, -2, 0.6, 4.4, 0.3, 'rgba(95,143,174,0.45)');
      oval(c, -3.4, -2.4, 0.6, 0.4, '#ffffff');
      c.strokeStyle = 'rgba(95,143,174,0.7)'; c.lineWidth = 0.4; c.beginPath(); c.roundRect(-5, -3.4, 10, 7, 1.2); c.stroke();
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  const W = {
    parka: '#cf6a2c', parkaShade: '#a2501f', parkaLight: '#e48a4c', ruff: '#ece2cc', ruffShade: '#c7b693', strap: '#262a33', goggle: '#7fd3ea',
    hat: '#efe9dc', hatShade: '#d8cfbd', hatBand: '#3f7fa0', pom: '#d84f6e', scarf: '#2f8a68', scarfDark: '#226650',
    bear: '#fbf9f3', bearShade: '#dcd7ca', bearLine: '#5a6478', muzzle: '#ebe4d2', nose: '#16161c', bearEar: '#b9b1a4',
    red: '#d8343a', redDark: '#9e2229', fish: '#93b4c9', fishDark: '#5f8299', flake: '#8fb7d6',
  };

  /** The expedition leader's orange parka, a fur hem. */
  function parka(c, { side, back }) {
    c.fillStyle = down(c, 2, 12, W.parkaLight, W.parka);
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.6, 4.2); else c.roundRect(-7.2, 2.2, 14.4, 9.4, 4.2);
    c.fill();
    shape(c, side ? 'M-5.8 9.6Q0 11 5.2 9.6V10.6Q5 11.8 3.4 11.8H-4Q-5.8 11.8 -5.8 10.6z' : 'M-7 9.6Q0 11 7 9.6V10.6Q7 11.8 5 11.8H-5Q-7 11.8 -7 10.6z', W.ruff);
    line(c, side ? 'M-4.6 10.4l.4 1M-2 10.7l.3 1M.8 10.7l.3 1M3.4 10.4l.3 1' : 'M-5 10.4l.4 1M-2.4 10.7l.3 1M.4 10.8v1M3 10.7l-.3 1M5.4 10.4l-.4 1', W.ruffShade, 0.35);
    if (side) { box(c, -1, 5.4, 4, 2.6, 0.7, W.parkaShade); return; }
    if (back) { line(c, 'M0 4v5', W.parkaShade, 0.5); return; }
    shape(c, 'M-4 2.4Q0 4.4 4 2.4L3.4 3.8Q0 5.4 -3.4 3.8z', W.ruff);
    line(c, 'M0 4.4v5.2', W.parkaShade, 0.6);
    box(c, -5.6, 6, 3.4, 2.4, 0.6, W.parkaShade); box(c, 2.2, 6, 3.4, 2.4, 0.6, W.parkaShade);
  }

  /** The parka's hood over the head, its fur ruff framing the face, goggles pushed up on the forehead. */
  function hood(c, { side, back }) {
    if (back) {
      c.fillStyle = down(c, -1, 12, W.parkaLight, W.parka); c.beginPath(); c.ellipse(0, 5.8, 7, 6.6, 0, 0, TAU); c.fill();
      line(c, 'M-6.4 9.6Q-7.4 4 -5 1', W.ruff, 1.1); line(c, 'M6.4 9.6Q7.4 4 5 1', W.ruff, 1.1);
      line(c, 'M-6.8 4.6Q0 3 6.8 4.6', W.strap, 0.7); line(c, 'M0 8v4', W.parkaShade, 0.5);
      return;
    }
    if (side) {
      c.fillStyle = down(c, -1, 8, W.parkaLight, W.parka);
      c.fill(new Path2D('M-6.4 8Q-7 -.8 0 -.8Q5.2 -.8 6.4 3.4L4.8 4.2Q3.8 1.2 0 1.4Q-4.6 1.6 -4.4 8z'));
      line(c, 'M-4.6 8.4Q-4.8 1.4 0 1.2Q3.8 1 5.2 3.8', W.ruff, 1.2);
      line(c, 'M-4 3.4L5.4 2.6', W.strap, 0.55);
      oval(c, 3.4, 2.6, 1.4, 1.1, W.strap); oval(c, 3.4, 2.6, 1, 0.75, W.goggle); oval(c, 3.1, 2.3, 0.3, 0.25, '#ffffff');
      return;
    }
    c.fillStyle = down(c, -2, 8, W.parkaLight, W.parka);
    c.fill(new Path2D('M-7.2 7Q-7.6 -1.8 0 -1.8Q7.6 -1.8 7.2 7L5.6 7.2Q5.8 1.2 0 1.2Q-5.8 1.2 -5.6 7.2z'));
    line(c, 'M-5.8 7.6Q-6 1 0 1Q6 1 5.8 7.6', W.ruff, 1.3);
    line(c, 'M-5.4 3.2Q0 2.2 5.4 3.2', W.strap, 0.55);
    for (const k of [-1, 1]) { oval(c, k * 2.1, 2.8, 1.6, 1.15, W.strap); oval(c, k * 2.1, 2.8, 1.15, 0.8, W.goggle); }
    oval(c, -2.5, 2.5, 0.35, 0.25, '#ffffff');
  }

  /** An explorer's knitted bobble hat, and a green scarf when not at a desk (the lens colour stays seen). */
  function explorer(c, { side, back, seated, walking, t }) {
    const x = side ? 0.2 : 0;
    const bob = walking ? Math.sin(t / 105) * 0.4 : 0;
    oval(c, x + bob * 0.5, -14.2 + Math.abs(bob) * 0.5, 1.9, 1.8, W.pom); oval(c, x - 0.6 + bob * 0.5, -14.8, 0.7, 0.5, 'rgba(255,255,255,0.35)');
    c.fillStyle = down(c, -13.6, -8, '#f8f4ea', W.hat); c.beginPath(); c.moveTo(x - 5.4, -8.4); c.quadraticCurveTo(x - 5, -13.4, x, -13.4); c.quadraticCurveTo(x + 5, -13.4, x + 5.4, -8.4); c.fill();
    for (const dx of [-2.6, 0, 2.6]) line(c, `M${x + dx} -12.6q${dx * 0.3} 2 ${dx * 0.4} 3.8`, W.hatShade, 0.4);
    box(c, x - 5.8, -9.6, 11.6, 2.2, 1, W.hatBand);
    for (let i = 0; i < 5; i += 1) oval(c, x - 3.6 + i * 1.8, -8.5, 0.35, 0.35, '#e9f1f5');
    if (seated) return;
    const wide = side ? 3.9 : 4.8;
    box(c, -wide, -0.8, wide * 2, 2, 1, W.scarf); line(c, `M${-wide + 0.8} .5h${wide * 2 - 1.6}`, W.scarfDark, 0.35);
    if (side) at(c, -3.2, 0.4, () => { box(c, -2.6, -0.6, 3, 1.6, 0.6, W.scarfDark); line(c, 'M-2.6 -.4v1.2', '#bfe3d3', 0.3); }, { turn: 0.25 + (walking ? Math.sin(t / 120) * 0.2 : 0) });
    else if (back) box(c, 1, 0.6, 2, 3.4, 0.5, W.scarfDark);
    else { box(c, 1, 0.6, 2.2, 3.8, 0.6, W.scarfDark); line(c, 'M1.2 4.2h1.8', '#bfe3d3', 0.35); }
  }

  // Willy as a small polar bear in a red scarf (drawn instead of him, with all his moves).
  /** Fills a path in fur and outlines it. */
  function fur(c, draw, fill = W.bear) { c.beginPath(); draw(); c.fillStyle = fill; c.fill(); c.strokeStyle = W.bearLine; c.lineWidth = 0.4; c.stroke(); }
  const furOval = (c, x, y, rx, ry, fill) => fur(c, () => c.ellipse(x, y, rx, ry, 0, 0, TAU), fill);
  const furBox = (c, x, y, w, h, r, fill) => fur(c, () => c.roundRect(x, y, w, h, r), fill);

  /** Furry legs: swinging seen from the side, lifted in turn seen from the front (as V.legs). */
  function paws(c, moving, t, side) {
    const s = moving ? Math.sin((t / 420) * TAU) : 0;
    for (const k of [-1, 1]) {
      const lift = side ? 0 : Math.max(0, s * k) * 2.4;
      at(c, side ? k * 0.6 : k * 2.1, 5.4, () => { furBox(c, -1.5, 0, 3, 4.4 - lift, 1.4); oval(c, side ? 0.6 : 0, 3.8 - lift, 1.2, 0.5, W.bearShade); }, { turn: side ? s * k * 0.8 : 0 });
    }
  }

  function bear(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) paws(c, walking || angry, t, side);
      const arm = (k) => at(c, k * (side ? 0.6 : 4.1), 1.2, () => { furBox(c, -1.3, 0, 2.6, 5, 1.3); oval(c, 0, 4.2, 0.9, 0.6, W.bearShade); }, {
        turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : party ? -k * (2.5 + Math.sin(t / 110 + k) * 0.2) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2,
      });
      if (side) arm(-1);
      const wide = side ? 3.9 : 4.8;
      fur(c, () => c.roundRect(-wide, -0.8, wide * 2, 8, 3.2), down(c, -1, 7, W.bear, W.bearShade));
      if (!back) oval(c, side ? 1.4 : 0, 4.2, side ? 1.6 : 2.4, 2, W.muzzle);
      else oval(c, 0, 6.2, 1.1, 0.9, W.bearShade);
      // The red scarf, its end flying while he walks.
      box(c, -wide - 0.2, -1.1, wide * 2 + 0.4, 2.1, 1, W.red); box(c, -wide, 0.3, wide * 2, 0.7, 0.3, W.redDark);
      if (side) at(c, -3.8, 0.2, () => box(c, -3, -0.6, 3.2, 1.7, 0.6, W.red), { turn: 0.3 + swing * 0.25 });
      else if (back) box(c, 1, 0.6, 2, 3.8, 0.6, W.red);
      else at(c, -2, 0.6, () => { box(c, -1.1, 0, 2.2, 4, 0.6, W.red); box(c, -1.1, 3.4, 2.2, 0.6, 0.3, W.redDark); }, { turn: swing * 0.1 });
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (side) {
          furOval(c, -1, -7.4, 1.8, 1.8); oval(c, -1, -7.3, 0.9, 0.9, W.bearEar);
          furOval(c, 0.4, -3.6, 4.8, 4.5);
          furOval(c, 4.4, -2.4, 2.3, 1.7, W.muzzle);
          oval(c, 6.4, -2.9, 0.75, 0.6, W.nose);
          line(c, angry ? 'M4.2 -.9q1 -.6 2 0' : 'M4.4 -1.2q.9 .6 1.8 0', W.nose, 0.4);
          if (asleep) line(c, 'M1.8 -4.4q.8 .7 1.6 0', W.nose, 0.5);
          else if (V.blinks(t, 9)) line(c, 'M1.8 -4.4h1.6', W.nose, 0.5);
          else { oval(c, 2.7, -4.5, 0.7, 0.9, W.nose); oval(c, 2.9, -4.8, 0.25, 0.25, '#ffffff'); }
          if (angry) { line(c, 'M1.6 -6.2l2.2 .9', W.nose, 0.55); oval(c, 2.2, -2.6, 1, 0.6, 'rgba(232,84,72,0.7)'); }
          return;
        }
        for (const k of [-1, 1]) { furOval(c, k * 3.7, -7.2, 1.9, 1.9); if (!back) oval(c, k * 3.7, -7.1, 1, 1, W.bearEar); }
        furOval(c, 0, -3.6, 5.2, 4.7);
        if (back) { line(c, 'M-2 -6.4q2 -.8 4 0', 'rgba(90,100,120,0.25)', 0.4); return; }
        furOval(c, 0, -1.6, 2.4, 1.8, W.muzzle);
        oval(c, 0, -2.5, 1, 0.65, W.nose); oval(c, -0.3, -2.7, 0.3, 0.2, 'rgba(255,255,255,0.5)');
        line(c, angry ? 'M-1.2 -.5q1.2 -.9 2.4 0' : 'M0 -1.9v.7M-1 -.9q1 .8 2 0', W.nose, 0.4);
        if (asleep) line(c, 'M-2.9 -4.4q.8 .7 1.6 0M1.3 -4.4q.8 .7 1.6 0', W.nose, 0.5);
        else if (V.blinks(t, 9)) line(c, 'M-2.8 -4.5h1.5M1.3 -4.5h1.5', W.nose, 0.5);
        else for (const k of [-1, 1]) { oval(c, k * 2.1, -4.6, 0.75, 0.95, W.nose); oval(c, k * 2.1 + 0.25, -4.9, 0.25, 0.25, '#ffffff'); }
        if (angry) {
          line(c, 'M-3.4 -6.4L-1.2 -5.6M3.4 -6.4L1.2 -5.6', W.nose, 0.55);
          oval(c, -3.4, -2.6, 1, 0.6, 'rgba(232,84,72,0.7)'); oval(c, 3.4, -2.6, 1, 0.6, 'rgba(232,84,72,0.7)');
        }
      });
    }, { flip: dir === 'left' });
  }

  /** The bear flat on the ice: crossed-out eyes, his scarf flung off, a fish hopping, snowflakes falling. */
  function bearFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      for (const k of [-1, 1]) at(c, -5, k * 1.6, () => { furBox(c, -5.8, -1.4, 6.4, 2.8, 1.3); oval(c, -5.2, 0, 0.5, 1, W.bearShade); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      // The scarf flung behind him.
      shape(c, 'M1 -3.4Q-2 -5.4 -4.6 -4.4Q-7.4 -3.6 -9.6 -5L-9.2 -3.4Q-6.6 -2 -4.2 -2.8Q-1.6 -3.4 1.4 -1.8z', W.red);
      line(c, 'M-8.8 -4q2 .8 4 0', W.redDark, 0.4);
      fur(c, () => c.roundRect(-6.6, -3.8, 9.6, 7.6, 3), down(c, -4, 4, W.bear, W.bearShade));
      for (const k of [-1, 1]) at(c, -1, k * 4, () => furBox(c, -1.3, -1.2, 5, 2.4, 1.2), { turn: k * 0.5 });
      furOval(c, 5.2, -4.8, 1.8, 1.8); furOval(c, 5.2, 3.8, 1.8, 1.8);
      furOval(c, 6, -0.4, 4.6, 4.8);
      furOval(c, 10, -0.4, 1.8, 2.3, W.muzzle);
      oval(c, 11.6, -0.4, 0.6, 0.8, W.nose);
      for (const ey of [-2.4, 1.6]) line(c, `M5.4 ${ey - 0.8}l1.6 1.6M7 ${ey - 0.8}l-1.6 1.6`, W.nose, 0.5);
      // A fish hopping on the ice beside his head.
      const k = Math.floor(t / 110) % 12;
      const hop = k < 6 ? [0, 2, 4, 5, 4, 2][k] : 0;
      at(c, 17, 4 - hop, () => { oval(c, 0, 0, 2.2, 1, W.fish); shape(c, 'M1.8 0l1.8 -1.2v2.4z', W.fishDark); oval(c, -1.2, -0.2, 0.3, 0.3, W.nose); }, { turn: hop ? -0.3 : 0 });
      // Snowflakes drifting down over him.
      for (let i = 0; i < 3; i += 1) {
        const fy = -10 + ((t / 140 + i * 6) % 16);
        const fx = -6 + i * 7 + Math.sin(t / 300 + i);
        at(c, fx, fy, () => line(c, 'M-1 0h2M0 -1v2M-.7 -.7l1.4 1.4M.7 -.7l-1.4 1.4', W.flake, 0.35));
      }
    }, { flip: dir === 'left' });
  }

  V.addTheme('polar', {
    floor, wall, sun, rug, aquarium, lamps: [60, 120, 200, 264], lamp, plant, chair, desk, envelope: iceCube, glow: '40,90,130',
    wear: {
      elephant: { body: parka, head: hood, sleeve: '#b0541f' },
      goldfish: { over: explorer, hat: true },
      dunce: { draw: bear, drawFallen: bearFallen },
    },
  });
}());

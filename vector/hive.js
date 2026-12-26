// EGM Office theme pack: the « hive » room (themes/hive.js) drawn with smooth vector shapes: an office inside a giant beehive.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    comb: '#c98f2e', combDark: '#9a6a1e', combLight: '#e2b25a', combDeep: '#4a2a08', ledge: '#b07a26',
    cellIn: '#7a4a14', cellDeep: '#5e360c', cap: '#ecd08a', capLight: '#fbe9b8',
    honey: '#f2a516', honeyLight: '#ffe08a', honeyGlow: '#ffc94a', honeyDim: '#6e4a1a',
    larva: '#f5f0e0', larvaShade: '#d8cdb0',
    pollen: '#f3d34a', puddle: '#e09a1a', trail: '#d39a2c',
    meadow: '#6fb04a', meadowDark: '#4f8a34', hill: '#88c45a', bloomA: '#ff7fa8', bloomB: '#b58cff',
    dew: '#a6dcf0', dewDeep: '#72bede',
    petal: '#e98bb4', petalDark: '#c4628f', petalLight: '#f7c4da', heart: '#f6c93a', heartDark: '#d89a1c',
    stem: '#4e9a3c', leaf: '#6cbf4e', daisy: '#f4ecd0',
    desk: '#d9a547', deskLight: '#efc56a', deskShade: '#b07f2c', deskDeep: '#7d5418', thread: '#e8dcb8', lampOff: '#8a6a3a',
    stripe: '#f4c430', band: '#2a2118', wing: '230,246,255', wingEdge: '#a9c8dc', bobble: '#f7d038',
    crown: '#ffd54a', crownDark: '#c99a1a', jewel: '#d6336c', hat: '#f2efe6', hatShade: '#cfc9b8', hatBand: '#8a7a5c', veil: '61,58,54',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  /** Mixes two #rrggbb colours: k = 0 gives a, 1 gives b. */
  const mix = (a, b, k) => {
    const p = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return `#${x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
  };
  /** A flat-topped hexagon, w wide and h tall, around (cx, cy), added to the current path. */
  function hex(c, cx, cy, w, h) {
    const a = w / 2, q = w / 4, b = h / 2;
    c.moveTo(cx - a, cy); c.lineTo(cx - q, cy - b); c.lineTo(cx + q, cy - b); c.lineTo(cx + a, cy); c.lineTo(cx + q, cy + b); c.lineTo(cx - q, cy + b); c.closePath();
  }
  function fillHex(c, cx, cy, w, h, fill) { c.fillStyle = fill; c.beginPath(); hex(c, cx, cy, w, h); c.fill(); }

  // ------------------------------------------------------------------------------------- the room

  /** Warm wax, a very faint honeycomb, a few pollen grains and honey puddles, honey cells to the entrance. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#c7a467', '#b89354');
    c.fillRect(0, top, w, h - top);
    // The faint honeycomb: just the edges of wide flat hexagons.
    c.strokeStyle = 'rgba(120,84,36,0.1)'; c.lineWidth = 0.4; c.lineJoin = 'round';
    c.beginPath();
    for (let row = 0, y = top + 4; y < h + 8; row += 1, y += 8) for (let x = row % 2 ? -9 : 0; x < w + 18; x += 18) hex(c, x, y, 12, 8);
    c.stroke();
    for (let i = 0; i < 26; i += 1) oval(c, 6 + pick(i, 41) % 308, top + 8 + pick(41, i) % (h - top - 12), 0.45, 0.4, 'rgba(243,211,74,0.55)');
    // Shade of the comb on the floor.
    c.fillStyle = down(c, top, top + 8, 'rgba(74,42,8,0.32)', 'rgba(74,42,8,0)');
    c.fillRect(0, top, w, 8);
    // Honey puddles, away from the desks.
    for (const [px, py] of [[22, 130], [288, 124], [92, 170], [232, 168], [64, 86], [254, 86]]) {
      oval(c, px + 3.6, py + 1.6, 4.4, 1.9, 'rgba(120,70,10,0.25)');
      c.fillStyle = down(c, py - 1, py + 3, '#f2b234', K.puddle);
      c.beginPath(); c.ellipse(px + 3.5, py + 1, 4, 1.7, 0, 0, TAU); c.ellipse(px + 6.6, py + 0.4, 1.6, 1, 0, 0, TAU); c.fill();
      oval(c, px + 2.4, py + 0.4, 1.4, 0.45, 'rgba(255,240,180,0.7)');
    }
    // The trail of honey cells from the lead desk down to the entrance.
    for (let y = top + 44, k = 0; y < h - 14; y += 7, k += 1) {
      const cx = w / 2 + (k % 2 ? 3 : -3);
      fillHex(c, cx, y + 0.8, 9.6, 5.6, 'rgba(120,76,20,0.3)');
      c.fillStyle = down(c, y - 2.6, y + 2.6, '#e8b448', K.trail); c.beginPath(); hex(c, cx, y, 9, 5.2); c.fill();
      oval(c, cx - 1.2, y - 1, 1.6, 0.6, 'rgba(255,236,170,0.75)');
    }
    // The hive entrance at the bottom edge: a rounded opening in the wax, a landing board.
    c.fillStyle = down(c, h - 14, h, K.combLight, K.combDark);
    c.beginPath(); c.moveTo(142, h); c.lineTo(142, h - 7); c.quadraticCurveTo(142, h - 14.6, 150, h - 14.6); c.lineTo(170, h - 14.6); c.quadraticCurveTo(178, h - 14.6, 178, h - 7); c.lineTo(178, h); c.fill();
    c.fillStyle = down(c, h - 12, h, '#2c1704', K.cellDeep);
    c.beginPath(); c.moveTo(145.4, h); c.lineTo(145.4, h - 6.4); c.quadraticCurveTo(145.4, h - 11.8, 151.4, h - 11.8); c.lineTo(168.6, h - 11.8); c.quadraticCurveTo(174.6, h - 11.8, 174.6, h - 6.4); c.lineTo(174.6, h); c.fill();
    soft(c, 160, h - 3.2, 11, 3.2, '255,190,80', 0.35);
    line(c, `M145.4 ${h - 6}Q145.6 ${h - 11.6} 151.6 ${h - 11.6}`, 'rgba(255,230,160,0.35)', 0.6);
    c.fillStyle = down(c, h - 3.4, h, K.deskLight, K.deskShade); c.beginPath(); c.roundRect(138, h - 3.4, 44, 4, [1.2, 1.2, 0, 0]); c.fill();
  }

  /** One wax cell of the wall: empty, capped, full of honey or with a larva. */
  function wallCell(c, cx, cy, kind, night) {
    const dim = (col) => (night ? mix(col, '#1a0f04', 0.45) : col);
    if (kind === 'empty' || kind === 'larva') {
      c.fillStyle = down(c, cy - 2.6, cy + 2.6, dim(K.cellDeep), dim(K.cellIn)); c.beginPath(); hex(c, cx, cy, 9, 5.1); c.fill();
      if (kind === 'larva') {
        oval(c, cx + 0.4, cy + 0.3, 2.6, 1.7, dim(K.larva)); oval(c, cx - 0.6, cy + 0.6, 1.4, 1, dim(K.larvaShade));
        line(c, `M${cx - 0.6} ${cy - 0.9}v2.4M${cx + 0.8} ${cy - 1.1}v2.6`, dim(K.larvaShade), 0.3);
        oval(c, cx + 2.1, cy - 0.1, 0.35, 0.35, '#2b2233');
      } else oval(c, cx, cy + 1.6, 2.6, 0.6, night ? 'rgba(255,200,120,0.06)' : 'rgba(255,210,140,0.14)');
    } else if (kind === 'cap') {
      c.fillStyle = down(c, cy - 2.6, cy + 2.6, dim(K.capLight), dim(K.cap)); c.beginPath(); hex(c, cx, cy, 9, 5.1); c.fill();
      oval(c, cx - 0.6, cy - 0.8, 2, 0.8, night ? 'rgba(255,240,200,0.2)' : 'rgba(255,255,240,0.6)');
    } else {
      const glow = night ? mix(K.honey, K.honeyGlow, 0.6) : K.honey;
      c.fillStyle = down(c, cy - 2.6, cy + 2.6, night ? K.honeyGlow : '#ffbd3a', glow); c.beginPath(); hex(c, cx, cy, 9, 5.1); c.fill();
      oval(c, cx - 1.4, cy - 1, 1.6, 0.6, 'rgba(255,240,180,0.8)');
    }
  }

  /** The honeycomb: cells, honey runs, a hole onto the sky and a meadow on the right, a ledge at its foot. */
  function wall(c, w, height, night) {
    const dim = (col) => (night ? mix(col, '#1a0f04', 0.5) : col);
    c.fillStyle = down(c, 0, height, dim(K.combLight), dim(K.comb));
    c.fillRect(0, 0, w, height);
    for (let row = 0, y = 2; y < height - 6; row += 1, y += 6) {
      for (let x = row % 2 ? -5 : 0; x < w; x += 10) {
        if (x > 276) continue; // the hole in the comb
        const r = pick(x + 7, y + 29);
        // Behind the dew drop the cells stay plain: nothing there but background.
        const n = x > 128 && x < 184 ? (r % 3 ? 0 : 3) : r % 8;
        wallCell(c, x + 5, y + 2.6, n < 3 ? 'empty' : n < 5 ? 'cap' : n < 7 ? 'honey' : 'larva', night);
        // At night the honey glows warmer.
        if (night && n >= 5 && n < 7) soft(c, x + 5, y + 2.6, 7, 4, '255,180,60', 0.22);
      }
    }
    c.fillStyle = down(c, 0, 4, dim(K.combDark), 'rgba(154,106,30,0)'); c.fillRect(0, 0, w, 4);

    // Honey running down the comb, a drop hanging at the end of each run.
    const honey = night ? mix(K.honey, K.honeyGlow, 0.6) : K.honey;
    for (const [dx, dy, len] of [[24, 6, 14], [86, 12, 18], [114, 4, 10], [216, 8, 20], [242, 14, 12]]) {
      c.fillStyle = down(c, dy, dy + len + 3, K.honeyGlow, honey);
      c.beginPath(); c.moveTo(dx - 1.6, dy); c.quadraticCurveTo(dx + 1, dy - 0.6, dx + 3.6, dy); c.lineTo(dx + 2.2, dy + len - 1);
      c.quadraticCurveTo(dx + 3.4, dy + len + 0.6, dx + 2.4, dy + len + 2); c.quadraticCurveTo(dx + 1, dy + len + 3.2, dx - 0.4, dy + len + 2);
      c.quadraticCurveTo(dx - 1.4, dy + len + 0.6, dx - 0.2, dy + len - 1); c.closePath(); c.fill();
      box(c, dx + 0.2, dy + 0.6, 0.6, len - 2, 0.3, 'rgba(255,240,180,0.75)');
      oval(c, dx + 0.4, dy + len + 1, 0.5, 0.6, 'rgba(255,250,220,0.85)');
    }

    // The hole in the comb: sky and a flower meadow by day, stars and the moon at night.
    const hole = new Path2D('M286 3.4Q298 .8 310 3.4Q314.6 5 314.4 10V27Q314.4 32.6 309 33H287Q281.6 32.6 281.6 27V10Q281.4 5 286 3.4z');
    c.lineWidth = 3.4; c.strokeStyle = dim(K.combDeep); c.stroke(hole);
    c.save();
    c.clip(hole);
    c.fillStyle = night ? down(c, 2, 24, '#0e1330', '#262d5c') : down(c, 2, 24, '#7cc6ec', '#d2eef8');
    c.fillRect(280, 2, 36, 32);
    if (night) {
      for (let i = 0; i < 9; i += 1) oval(c, 284 + pick(i, 71) % 28, 5 + pick(71, i) % 13, 0.35, 0.35, '#fff6c8');
      soft(c, 303, 9.5, 7, 7, '240,236,210', 0.35); oval(c, 303, 9.5, 2.6, 2.6, '#f0ecd2'); oval(c, 304.3, 8.8, 2.2, 2.2, '#1a2148');
    } else {
      soft(c, 303, 9.5, 8, 8, '255,241,160', 0.55); oval(c, 303, 9.5, 2.8, 2.8, '#fff1a0');
      for (const [dx, dy, r] of [[287, 8, 2], [290, 7.4, 2.5], [293, 8.2, 1.8]]) oval(c, dx, dy, r * 1.3, r * 0.6, 'rgba(255,255,255,0.9)');
    }
    oval(c, 292, 23, 12, 5, dim(K.hill)); oval(c, 310, 24.4, 9, 4, dim(mix(K.hill, K.meadow, 0.5)));
    c.fillStyle = down(c, 22, 34, dim(K.meadow), dim(K.meadowDark)); c.fillRect(280, 24, 36, 10);
    for (const [fx, fy, col] of [[288, 25, K.bloomA], [293, 27.6, '#fffaf0'], [298, 24.6, K.pollen], [303, 28, K.bloomB], [307.6, 25.4, K.bloomA], [296, 30.4, '#fffaf0'], [285, 29.6, K.bloomB], [310, 30.6, K.pollen]]) {
      line(c, `M${fx} ${fy + 0.6}v1.6`, dim(K.meadowDark), 0.4);
      oval(c, fx, fy, 0.9, 0.7, dim(col)); oval(c, fx, fy, 0.3, 0.3, dim(K.heart));
    }
    c.restore();
    c.lineWidth = 0.7; c.strokeStyle = dim(K.combLight); c.beginPath(); c.moveTo(283, 6); c.quadraticCurveTo(298, 0.2, 313, 6); c.stroke();

    // The ledge at the foot of the comb.
    c.fillStyle = down(c, height - 4.4, height, dim(K.ledge), dim(K.combDark)); c.fillRect(0, height - 4.4, w, 4.4);
    box(c, 0, height - 4.4, w, 0.7, 0, dim(K.combLight));
    for (let x = 3; x < w; x += 9) if (pick(x, 19) % 3 === 0) box(c, x, height - 2.2, 3, 0.8, 0.4, dim(K.combDark));
    box(c, 0, height - 0.8, w, 0.8, 0, 'rgba(40,20,4,0.4)');
  }

  /** The flower rug: eight petals around a golden heart dotted with pollen. */
  function rug(c, x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2;
    soft(c, cx, cy + 2, 40, 18, '74,42,8', 0.3);
    for (const [k, l] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      at(c, cx + k * 14, cy + l * 8.6, () => { c.fillStyle = down(c, -6, 6, K.petal, K.petalDark); c.beginPath(); c.ellipse(0, 0, 9.4, 5.4, 0, 0, TAU); c.fill(); }, { turn: k * l * 0.5 });
    }
    for (const [dx, dy, rx, ry] of [[-21, 0, 11, 6.6], [21, 0, 11, 6.6], [0, -10.4, 7.4, 8], [0, 11.4, 7.4, 8]]) {
      c.fillStyle = down(c, cy + dy - ry, cy + dy + ry, K.petalLight, K.petal); c.beginPath(); c.ellipse(cx + dx, cy + dy, rx, ry, 0, 0, TAU); c.fill();
      line(c, dx ? `M${cx + dx * 0.55} ${cy}H${cx + dx * 1.35}` : `M${cx} ${cy + dy * 0.55}V${cy + dy * 1.4}`, 'rgba(196,98,143,0.6)', 0.5);
    }
    oval(c, cx, cy + 0.8, 10.4, 7.4, 'rgba(160,90,20,0.35)');
    c.fillStyle = down(c, cy - 7, cy + 7, '#ffdb5c', K.heartDark); c.beginPath(); c.ellipse(cx, cy, 10, 7, 0, 0, TAU); c.fill();
    for (let i = 0; i < 14; i += 1) {
      const a = i * 2.4, r = 2 + (i % 5) * 1.4;
      oval(c, cx + Math.cos(a) * r * 1.3, cy + Math.sin(a) * r * 0.85, 0.55, 0.5, i % 2 ? K.heartDark : K.honeyLight);
    }
    oval(c, cx - 3, cy - 3.6, 3.4, 1.2, 'rgba(255,250,210,0.4)');
  }

  /** A dew drop held in a wax cup: the Goldfish's home. */
  function aquarium(c, x, y, t) {
    const drop = new Path2D(`M${x + 20} ${y - 5.6}Q${x + 23} ${y - 1} ${x + 33} ${y + 4}Q${x + 40.4} ${y + 8} ${x + 39.6} ${y + 14}H${x + 0.4}Q${x - 0.4} ${y + 8} ${x + 7} ${y + 4}Q${x + 17} ${y - 1} ${x + 20} ${y - 5.6}z`);
    c.lineWidth = 2.2; c.strokeStyle = K.combDeep; c.stroke(drop);
    c.save();
    c.clip(drop);
    V.tank(c, x, y - 6, t, { tall: 20, water: [K.dew, K.dewDeep], sand: ['#e8c47a', '#d9b066'], stones: ['#c98f2e', '#e2b25a'], weeds: ['#4e9a3c', '#6cbf4e'], shine: 1.3 });
    // Light shimmering across the surface of the drop.
    const sh = (t / 250) % 6;
    oval(c, x + 11, y + 3.4, 2.6, 0.7, 'rgba(242,251,255,0.8)', -0.5);
    box(c, x + 14 + sh * 3, y + 9, 3, 0.6, 0.3, 'rgba(242,251,255,0.55)');
    c.restore();
    if (Math.floor(t / 900) % 2) oval(c, x + 19.4, y - 2.6, 0.6, 1, 'rgba(242,251,255,0.9)');
    // The wax cup, its rim and the hex dents on its side.
    shadow(c, x + 20, y + 22.4, 24, 2.2, 0.35);
    c.fillStyle = down(c, y + 13, y + 22, K.comb, K.combDark);
    c.beginPath(); c.moveTo(x - 1, y + 13.4); c.lineTo(x + 41, y + 13.4); c.lineTo(x + 39, y + 20.6); c.quadraticCurveTo(x + 38.6, y + 22, x + 37, y + 22); c.lineTo(x + 3, y + 22); c.quadraticCurveTo(x + 1.4, y + 22, x + 1, y + 20.6); c.closePath(); c.fill();
    for (let i = 0; i < 4; i += 1) {
      fillHex(c, x + 6 + i * 9.4, y + 17.8, 7.4, 4.2, K.ledge);
      oval(c, x + 5 + i * 9.4, y + 17, 1.4, 0.5, 'rgba(255,230,160,0.35)');
    }
    box(c, x - 1.6, y + 12.4, 43.2, 2.2, 1.1, K.combLight);
    box(c, x + 1, y + 12.7, 8, 0.6, 0.3, K.capLight);
  }

  /** A glowing honey drop hanging on a thread; it takes the stage colour and shimmers a little. */
  function lamp(c, x, light, t = 0) {
    const shim = 0.85 + 0.15 * Math.sin(t / 260 + x);
    V.lampGlow(c, x, 33, light && { color: light.color, strength: light.strength * shim });
    line(c, `M${x} 22.6V29.4`, K.thread, 0.45);
    oval(c, x, 22.4, 1.4, 0.7, K.combDark);
    c.fillStyle = light ? light.color : K.lampOff;
    c.beginPath(); c.moveTo(x, 28.8); c.quadraticCurveTo(x + 0.6, 31.4, x + 2.6, 33.4); c.quadraticCurveTo(x + 3.4, 37, x, 37.2); c.quadraticCurveTo(x - 3.4, 37, x - 2.6, 33.4); c.quadraticCurveTo(x - 0.6, 31.4, x, 28.8); c.fill();
    if (light) { c.globalAlpha = 0.35 + 0.25 * shim; oval(c, x, 34.6, 1.8, 1.8, '#fff6dc'); c.globalAlpha = 1; }
    oval(c, x - 1, 33.6, 0.5, 1, light ? K.honeyLight : K.combDark, 0.3);
  }

  /** A flower in a wax pot, in a corner of the hive. */
  function plant(c, x, y, t) {
    const sway = Math.sin(t / 1300 + x) * 0.06;
    shadow(c, x + 6, y + 19.6, 7.6, 2.2, 0.38);
    line(c, `M${x + 6} ${y + 14}Q${x + 5.6} ${y + 10} ${x + 6} ${y + 6}`, K.stem, 0.9);
    at(c, x + 4, y + 10.4, () => oval(c, -1.8, 0, 2.4, 1.1, K.leaf), { turn: -0.35 });
    at(c, x + 8, y + 9.6, () => oval(c, 1.8, 0, 2.4, 1.1, K.leaf), { turn: 0.35 });
    at(c, x + 6, y + 4.6, () => {
      for (let i = 0; i < 6; i += 1) at(c, 0, 0, () => oval(c, 0, -2.6, 1.8, 2.5, i % 2 ? K.petal : K.petalLight), { turn: (i * TAU) / 6 });
      oval(c, 0, 0, 1.8, 1.8, K.heart); oval(c, 0.4, 0.5, 0.9, 0.7, K.heartDark); oval(c, -0.5, -0.6, 0.6, 0.4, 'rgba(255,255,230,0.7)');
    }, { turn: sway });
    c.fillStyle = down(c, y + 13, y + 20, K.combLight, K.combDark);
    c.beginPath(); c.moveTo(x + 1.6, y + 13.6); c.lineTo(x + 10.4, y + 13.6); c.lineTo(x + 9.6, y + 19); c.quadraticCurveTo(x + 9.4, y + 20, x + 8.4, y + 20); c.lineTo(x + 3.6, y + 20); c.quadraticCurveTo(x + 2.6, y + 20, x + 2.4, y + 19); c.closePath(); c.fill();
    fillHex(c, x + 6, y + 16.8, 4.4, 2.6, K.ledge);
    box(c, x + 0.8, y + 12.6, 10.4, 2.2, 1.1, K.combLight); box(c, x + 1.6, y + 12.8, 4, 0.5, 0.25, K.capLight);
  }

  /** A daisy chair back, drawn before the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.25);
    const cy = y - 11;
    for (let i = 0; i < 10; i += 1) at(c, x, cy, () => { oval(c, 0, -4.4, 1.9, 3, 'rgba(120,96,50,0.35)'); oval(c, 0, -4.6, 1.7, 2.8, i % 2 ? K.daisy : '#fbf6e4'); }, { turn: (i * TAU) / 10 });
    c.fillStyle = down(c, cy - 3, cy + 3, '#ffd85a', K.heartDark); c.beginPath(); c.ellipse(x, cy, 2.8, 2.8, 0, 0, TAU); c.fill();
    oval(c, x - 0.8, cy - 1, 1, 0.6, 'rgba(255,255,230,0.6)');
  }

  /** A block of honeycomb: a glowing honey cell for a screen, a pollen ball, a wax tablet in the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.45);
    c.fillStyle = down(c, y + 2, y + 14, K.desk, K.deskShade);
    c.beginPath(); c.roundRect(x - 15, y + 1, 30, 13, [0, 0, 2.6, 2.6]); c.fill();
    for (const dx of [-9, 9]) {
      fillHex(c, x + dx, y + 7.6, 8.6, 5.6, K.deskShade);
      c.fillStyle = down(c, y + 5.4, y + 9.8, '#f8b93a', '#d98d0e'); c.beginPath(); hex(c, x + dx, y + 7.8, 6.6, 4); c.fill();
      oval(c, x + dx - 1, y + 7, 1.2, 0.45, 'rgba(255,240,180,0.8)');
    }
    // The wax tablet with the lens colour, in the middle of the front.
    box(c, x - 3.6, y + 4.4, 7.2, 6.4, 0.8, 'rgba(90,56,16,0.3)');
    box(c, x - 3.6, y + 4, 7.2, 6.2, 0.8, '#f8f3e6');
    box(c, x - 3.6, y + 4, 7.2, 2, [0.8, 0.8, 0, 0], accent);
    box(c, x - 2.4, y + 7.4, 4.8, 0.5, 0.25, K.deskShade); box(c, x - 2.4, y + 8.6, 3.2, 0.5, 0.25, K.deskShade);
    box(c, x - 16, y - 2.4, 32, 7.4, 2.4, K.deskShade);
    c.fillStyle = down(c, y - 3.4, y + 4, K.deskLight, K.desk); c.beginPath(); c.roundRect(x - 16, y - 3.4, 32, 7.2, 2.4); c.fill();
    box(c, x - 14.4, y - 2.9, 28.8, 0.7, 0.35, 'rgba(255,246,210,0.6)');
    // A pollen ball on the left of the top.
    oval(c, x - 11, y - 1.4, 2.6, 1, 'rgba(90,56,16,0.3)');
    oval(c, x - 11, y - 3, 2.5, 2.2, K.pollen);
    for (const [dx, dy] of [[-1, -0.6], [0.8, -1.4], [0.6, 0.4], [-1.2, 0.8]]) oval(c, x - 11 + dx, y - 3 + dy, 0.35, 0.35, K.heartDark);
    oval(c, x - 11.8, y - 4, 0.9, 0.5, 'rgba(255,250,210,0.7)');
    // The honey cell screen, in a hexagonal wax frame: it pulses while lit.
    const pulse = lit ? 0.5 + 0.5 * Math.sin((t / 300) * Math.PI) : 0;
    if (lit) soft(c, x + 9.5, y - 5.5, 11, 9, '255,196,70', 0.3 + pulse * 0.15);
    box(c, x + 8.3, y - 1.4, 2.4, 1.8, 0.4, K.deskDeep);
    fillHex(c, x + 9.5, y - 6, 13, 9.6, K.deskDeep);
    c.fillStyle = lit ? down(c, y - 10, y - 2, mix(K.honeyGlow, K.honeyLight, pulse * 0.6), K.honey) : down(c, y - 10, y - 2, '#8a5e22', K.honeyDim);
    c.beginPath(); hex(c, x + 9.5, y - 6, 10.6, 7.6); c.fill();
    if (lit) {
      const go = Math.floor(t / 300);
      for (let i = 0; i < 3; i += 1) box(c, x + 6.6, y - 8 + i * 1.6, 2.2 + ((go + i * 5) * 7 % 4), 0.6, 0.3, 'rgba(140,80,10,0.55)');
    }
    shape(c, `M${x + 6.6} ${y - 9.4}h2.4l-2.6 6h-1.2z`, 'rgba(255,255,255,0.22)');
  }

  /** The report: a small jar of honey with a label; read, it is empty and greyed, its lid askew. */
  function honeyJar(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        c.fillStyle = down(c, -2.6, 4, '#ddd8ce', '#bdb7aa'); c.beginPath(); c.roundRect(-4.2, -2.4, 8.4, 6.4, [1.4, 1.4, 2, 2]); c.fill();
        oval(c, 0, 3, 3.4, 0.8, '#b9ad94');
        box(c, -3.2, -0.6, 6.4, 2.4, 0.4, '#cfcac0'); box(c, -2, 0.2, 4, 0.5, 0.25, '#a9a395');
        at(c, 2.4, -3.6, () => { box(c, -3, -0.8, 6, 1.8, 0.7, '#8f8a80'); box(c, -2.6, -0.8, 5.2, 0.6, 0.3, '#a9a499'); }, { turn: 0.5 });
        return;
      }
      c.fillStyle = down(c, -2.6, 4, '#ffc23a', '#e0920c'); c.beginPath(); c.roundRect(-4.2, -2.4, 8.4, 6.4, [1.4, 1.4, 2, 2]); c.fill();
      box(c, -3.2, -0.5, 6.4, 2.6, 0.4, '#fff4d6');
      fillHex(c, 0, 0.8, 2.8, 1.8, '#f0a81c');
      box(c, -3.4, -1.9, 0.9, 4.4, 0.45, 'rgba(255,240,190,0.7)');
      c.fillStyle = down(c, -4.4, -2.2, '#b06a2a', '#7a4214'); c.beginPath(); c.roundRect(-3.6, -4.4, 7.2, 2.3, 0.8); c.fill();
      box(c, -3, -4.1, 6, 0.5, 0.25, 'rgba(255,220,170,0.4)');
      shape(c, 'M1.6 -2.2h1.6v1.8q0 .9 -.8 .9q-.8 0 -.8 -.9z', '#e0920c');
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** A small translucent wing at (x, y), leaning out by `k` (-1 left, 1 right). */
  function wing(c, x, y, k, flutter) {
    at(c, x, y, () => {
      c.fillStyle = `rgba(${K.wing},0.62)`; c.beginPath(); c.ellipse(k * 2.4, -1, 2.8, 1.7, k * -0.5, 0, TAU); c.fill();
      c.fillStyle = `rgba(${K.wing},0.5)`; c.beginPath(); c.ellipse(k * 1.8, 1, 1.9, 1.2, k * 0.4, 0, TAU); c.fill();
      c.strokeStyle = K.wingEdge; c.lineWidth = 0.35; c.beginPath(); c.ellipse(k * 2.4, -1, 2.8, 1.7, k * -0.5, 0, TAU); c.stroke();
      line(c, k > 0 ? 'M.4 -.2L4 -1.4' : 'M-.4 -.2L-4 -1.4', 'rgba(169,200,220,0.8)', 0.3);
    }, { turn: k * flutter });
  }

  /** The queen's vest, striped yellow and black, and her tiny wings. */
  function queen(c, { side, back, seated, t }) {
    const flutter = Math.sin(t / 70) * 0.18;
    if (side) {
      wing(c, -4.6, 3.6, -1, flutter);
      c.save(); c.beginPath(); c.roundRect(-5.8, 2, 11, 9.4, 4.4); c.clip();
      c.fillStyle = K.stripe; c.fillRect(-6, 2, 12, 10);
      for (const y of [4.4, 7.4, 10.2]) box(c, -6, y, 12, 1.3, 0, K.band);
      c.restore();
      return;
    }
    if (!seated || back) { wing(c, -6.4, 3.4, -1, flutter); wing(c, 6.4, 3.4, 1, flutter); }
    c.save(); c.beginPath(); c.roundRect(-6.8, 2.4, 13.6, 9, 4.2); c.clip();
    c.fillStyle = K.stripe; c.fillRect(-7, 2, 14, 10);
    for (const y of [4.8, 7.8, 10.4]) box(c, -7, y, 14, 1.3, 0, K.band);
    if (!back) { box(c, -1.8, 2, 3.6, 10, 0, '#98a2b6'); box(c, -1.8, 2, 0.5, 10, 0, 'rgba(42,33,24,0.4)'); box(c, 1.3, 2, 0.5, 10, 0, 'rgba(42,33,24,0.4)'); }
    c.restore();
    if (seated && !back) { wing(c, -7, 3.2, -1, flutter * 0.5); wing(c, 7, 3.2, 1, flutter * 0.5); }
  }

  /** The queen's small crown, a jewel in front, on top of her head. */
  function crown(c, { back }) {
    c.fillStyle = down(c, -5.4, 1, K.crown, K.crownDark);
    c.fill(new Path2D('M-3.4 1.2L-3.6 -3L-1.8 -1.2L0 -4.4L1.8 -1.2L3.6 -3L3.4 1.2z'));
    for (const [px, py] of [[-3.6, -3.2], [0, -4.6], [3.6, -3.2]]) oval(c, px, py, 0.55, 0.55, K.crown);
    box(c, -3.5, 0, 7, 1.3, 0.5, K.crownDark);
    if (!back) oval(c, 0, -0.8, 0.75, 0.75, K.jewel);
    box(c, -3.2, -0.5, 6.4, 0.5, 0.25, 'rgba(255,250,210,0.55)');
  }

  /** A worker bee: antennae with bobbles, wings on the back, two dark stripes over the lens-colour shirt. */
  function workerBee(c, { side, walking, t }) {
    const wob = walking ? Math.sin(t / 140) * 0.6 : 0;
    const flutter = Math.sin(t / (walking ? 45 : 90)) * 0.25;
    // Thin stripes only: the shirt stays the lens colour.
    const wide = side ? 3.5 : 4.4;
    box(c, -wide, 3, wide * 2, 0.9, 0, 'rgba(42,33,24,0.78)');
    box(c, -wide, 5.2, wide * 2, 0.9, 0, 'rgba(42,33,24,0.78)');
    if (side) {
      wing(c, -3, 1.4, -1, flutter);
      line(c, `M1.4 -9.4Q2.4 -12.6 4.4 ${-13.6 + wob}`, K.band, 0.55);
      line(c, `M-.4 -9.6Q0 -12.8 1.6 ${-14.4 + wob}`, K.band, 0.55);
      oval(c, 4.6, -13.8 + wob, 1, 1, K.bobble); oval(c, 1.7, -14.6 + wob, 1, 1, K.bobble);
      return;
    }
    wing(c, -4.4, 1.2, -1, flutter); wing(c, 4.4, 1.2, 1, flutter);
    for (const k of [-1, 1]) {
      c.strokeStyle = K.band; c.lineWidth = 0.55; c.lineCap = 'round';
      c.beginPath(); c.moveTo(k * 1.8, -9.2); c.quadraticCurveTo(k * 2.4, -12.6, k * 4, -14 + wob); c.stroke();
      oval(c, k * 4.2, -14.2 + wob, 1.05, 1.05, K.bobble);
      oval(c, k * 4.4, -14.6 + wob, 0.35, 0.3, 'rgba(255,255,230,0.8)');
    }
  }

  /** Willy the beekeeper: a tall white hat with a band, a dark veil hanging from its brim. */
  function beekeeperHat(c, view = {}) {
    c.fillStyle = down(c, -9.6, 0, '#fbf9f2', K.hat);
    c.beginPath(); c.moveTo(-3.6, -0.6); c.lineTo(-3.4, -8.4); c.quadraticCurveTo(-3.2, -10, 0, -10); c.quadraticCurveTo(3.2, -10, 3.4, -8.4); c.lineTo(3.6, -0.6); c.fill();
    shape(c, 'M1.6 -9.8Q3.2 -9.6 3.4 -8.4L3.6 -.6H1.8z', 'rgba(150,140,120,0.22)');
    box(c, -3.6, -3.6, 7.2, 1.8, 0.3, K.hatBand);
    // The veil: gauze from the brim down over the face, still seen through; it sways as he moves.
    const sway = view.walking ? Math.sin((view.t ?? 0) / 240) * 0.5 : 0;
    c.fillStyle = `rgba(${K.veil},0.3)`;
    c.beginPath(); c.moveTo(-6, 0.4); c.lineTo(-5.8 + sway, 7.4); c.quadraticCurveTo(sway, 8.4, 5.8 + sway, 7.4); c.lineTo(6, 0.4); c.fill();
    c.strokeStyle = `rgba(${K.veil},0.3)`; c.lineWidth = 0.3;
    c.beginPath();
    for (let x = -4.4; x < 5; x += 1.6) { c.moveTo(x, 0.6); c.lineTo(x * 0.98 + sway, 7.6); }
    for (const y of [2.4, 4.6]) { c.moveTo(-5.9, y); c.lineTo(5.9, y); }
    c.stroke();
    c.strokeStyle = `rgba(${K.veil},0.8)`; c.lineWidth = 0.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-6, 0.4); c.lineTo(-5.8 + sway, 7.4); c.moveTo(6, 0.4); c.lineTo(5.8 + sway, 7.4); c.stroke();
    c.strokeStyle = '#26241f'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(-5.8 + sway, 7.4); c.quadraticCurveTo(sway, 8.4, 5.8 + sway, 7.4); c.stroke();
    c.fillStyle = down(c, -1, 1, '#fffdf6', K.hatShade); c.beginPath(); c.ellipse(0, 0, 6.6, 1.3, 0, 0, TAU); c.fill();
  }

  V.addTheme('hive', {
    floor, wall, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: honeyJar, glow: '110,80,30',
    wear: {
      goldfish: { over: workerBee },
      elephant: { body: queen, head: crown, sleeve: '#d9a521' },
      dunce: { cap: beekeeperHat },
    },
  });
}());

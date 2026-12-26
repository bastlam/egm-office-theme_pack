// EGM Office theme pack: the « cyberpunk » room (themes/cyberpunk.js) drawn with smooth vector shapes: a rooftop hideout over a neon megacity.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const K = {
    sky: ['#1f1640', '#2a1a4e', '#3a1f5a', '#4d2563', '#5e2a66'], skyNight: ['#08061c', '#0e0a28', '#160e33', '#1e1238', '#27153c'], rain: 'rgba(150,145,220,0.35)',
    towerFar: '#2c2450', towerFarNight: '#1a1536', towerA: '#1b1834', towerB: '#221d40', towerEdge: '#3d3670',
    winLit: '#ffd86b', winCyan: '#7ff0ff', winOff: '#2f2a52', winFar: '#b98f5a',
    neonPink: '#ff3fb4', neonPinkDim: '#9a2a7a', neonCyan: '#2ef2ff', neonCyanDim: '#1a8a9a', neonYellow: '#e8ff3a',
    signBox: '#130f24', holo: '#1c6f7f', holoLine: 'rgba(42,150,168,0.7)', holoPink: '#6e1d5c', beacon: '#ff3030', car: '#100d1e',
    deck: '#3c376e', deckLow: '#35306a', deckLine: 'rgba(30,26,64,0.45)',
    grate: '#5a5590', grateDark: '#1e1a3a', puddle: '#2a3a78',
    walk: '#4a4488', walkEdge: '#2e2a5c', chevron: '#6e66b8', hazard: '#f2c81e', hazardDark: '#2a2440',
    metal: '#5c6080', metalDark: '#363a56', metalLight: '#8a8fb0', bezel: '#15131f',
    screen: '#0c1a24', screenOff: '#1f2638', glare: '#3a4560', code: ['#4dff9a', '#2ef2ff', '#ff7ad0'],
    keyboard: '#1b1830', keyOff: '#3a3658', chair: '#2a2540', chairLight: '#3e3860',
    tankEdge: '#123e5c', scan: 'rgba(90,170,220,0.35)', tankFloor: '#18233a', ledOff: '#2a2c40',
    pad: '#1a1730', padGrid: 'rgba(60,60,130,0.6)', tubeOff: '#4a4566', tubeCore: '#ffffff',
    leaf: '#36e89a', leafLight: '#b0ffd8', leafDark: '#1fa86a', trunk: '#4a2e3e', door: '#4a4e6e', keypad: '#0e0c18', ink: '#2b2233',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  // Invented 3 × 5 glyphs for the neon signs (no real letters or words).
  const GLYPHS = ['111101111001011', '101111101101111', '010111010010111', '110011010110011', '111010111010111', '100111101111001'];
  /** A glyph of neon dots, `s` per cell. */
  function glyph(c, x, y, g, color, s = 1) {
    for (let i = 0; i < 15; i += 1) if (GLYPHS[g][i] === '1') box(c, x + (i % 3) * s + 0.05, y + Math.floor(i / 3) * s + 0.05, s - 0.1, s - 0.1, s * 0.3, color);
  }
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',');

  // ------------------------------------------------------------------------------------- the floor

  /** A puddle on the deck, a streak of neon mirrored in it. */
  function puddle(c, x, y, w, neon) {
    oval(c, x + w / 2, y + 2.5, w / 2, 2.6, 'rgba(36,52,120,0.75)');
    soft(c, x + w * 0.35, y + 2.5, w * 0.35, 1.8, rgb(neon), 0.55);
    line(c, `M${x + 3} ${y + 2}h${w * 0.3}`, neon, 0.6);
    line(c, `M${x + w - 6} ${y + 1.4}h2.4`, 'rgba(160,175,240,0.8)', 0.4);
  }

  /** Wet metal deck plates with faint joints, grates, puddles, hazard paint, a lit walkway to the door. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.deck, K.deckLow); c.fillRect(0, top, w, h - top);
    for (let y = top, row = 0; y < h; y += 16, row += 1) {
      c.fillStyle = K.deckLine; c.fillRect(0, y, w, 0.5);
      for (let x = row % 2 ? 16 : 0; x < w; x += 32) c.fillRect(x, y, 0.5, 16);
      c.fillStyle = 'rgba(120,115,200,0.06)'; c.fillRect(0, y + 0.5, w, 0.5);
    }
    // Wet sheen and the rivets of a few plates.
    for (let i = 0; i < 10; i += 1) soft(c, 10 + pick(i, 4) % 300, top + 8 + pick(4, i) % 136, 18, 5, '120,110,220', 0.08);
    c.fillStyle = down(c, top, top + 8, 'rgba(10,8,30,0.5)', 'rgba(10,8,30,0)'); c.fillRect(0, top, w, 8);
    for (const [gx, gy] of [[22, 58], [96, 66], [222, 62], [292, 84], [22, 134], [286, 138]]) {
      box(c, gx, gy, 14, 8, 1, K.grateDark);
      for (let k = 0; k < 3; k += 1) box(c, gx + 1, gy + 1.4 + k * 2, 12, 1, 0.4, K.grate);
      box(c, gx, gy, 14, 0.6, 0.3, K.metalLight);
    }
    const neons = [K.neonPinkDim, K.neonCyanDim, K.neonPink, K.neonCyan];
    [[12, 92, 18], [80, 140, 16], [236, 96, 20], [296, 122, 14], [62, 176, 16], [118, 170, 14], [204, 176, 16], [250, 158, 14]]
      .forEach(([px, py, pw], i) => puddle(c, px, py, pw, neons[i % 4]));
    // Hazard paint on each side of the walkway, by the door.
    for (const x0 of [126, 172]) {
      c.save(); c.beginPath(); c.rect(x0, 166, 24, 3); c.clip();
      c.fillStyle = K.hazardDark; c.fillRect(x0, 166, 24, 3);
      c.fillStyle = K.hazard;
      for (let k = -1; k < 5; k += 1) { c.beginPath(); c.moveTo(x0 + k * 6, 166); c.lineTo(x0 + k * 6 + 3, 166); c.lineTo(x0 + k * 6 + 6, 169); c.lineTo(x0 + k * 6 + 3, 169); c.fill(); }
      c.restore();
    }
    // The walkway: LED studs on its edges, chevrons pointing to the door.
    const mid = w / 2;
    c.fillStyle = down(c, top + 40, h, '#4c468c', '#454080'); c.fillRect(mid - 10, top + 40, 20, h - top - 40);
    box(c, mid - 10, top + 40, 0.8, h - top - 40, 0, K.walkEdge); box(c, mid + 9.2, top + 40, 0.8, h - top - 40, 0, K.walkEdge);
    for (let y = top + 42; y < h; y += 6) for (const sx of [mid - 8.5, mid + 8.5]) { soft(c, sx, y + 1, 2.4, 2.4, '46,242,255', 0.45); box(c, sx - 0.5, y, 1, 2, 0.5, K.neonCyan); }
    for (let y = top + 50; y < h - 12; y += 20) line(c, `M${mid - 4.6} ${y}L${mid} ${y + 2.6}L${mid + 4.6} ${y}`, K.chevron, 1.1);
    door(c, 148, h - 9);
  }

  /** A sliding blast door at the bottom edge: two panels with hazard stripes, a neon lintel, a keypad. */
  function door(c, x, y) {
    shadow(c, x + 12, y + 9, 22, 3, 0.4);
    c.fillStyle = down(c, y - 5, y + 10, K.metal, K.metalDark); c.beginPath(); c.roundRect(x - 3, y - 5, 30, 15, [1.4, 1.4, 0, 0]); c.fill();
    box(c, x - 3, y - 5, 30, 0.6, 0.3, K.metalLight);
    soft(c, x + 12, y - 3.6, 16, 3, '46,242,255', 0.5);
    box(c, x - 1, y - 4.2, 26, 1, 0.5, K.neonCyan);
    c.fillStyle = down(c, y - 2, y + 10, '#5a5e80', K.door); c.fillRect(x, y - 2, 24, 12);
    box(c, x, y - 2, 24, 0.6, 0, K.metalLight);
    c.save(); c.beginPath(); c.rect(x, y + 3, 24, 3); c.clip();
    c.fillStyle = K.hazard;
    for (let i = -1; i < 7; i += 1) { c.beginPath(); c.moveTo(x + i * 4, y + 3); c.lineTo(x + i * 4 + 2, y + 3); c.lineTo(x + i * 4 + 5, y + 6); c.lineTo(x + i * 4 + 3, y + 6); c.fill(); }
    c.restore();
    box(c, x + 11.4, y - 2, 1.2, 12, 0, K.metalDark);
    box(c, x + 3, y, 0.8, 2, 0.4, K.metalDark); box(c, x + 20.2, y, 0.8, 2, 0.4, K.metalDark);
    box(c, x + 24.4, y - 1, 2.6, 5, 0.5, K.keypad); oval(c, x + 25.7, y + 0.4, 0.5, 0.5, K.code[0]); oval(c, x + 25.7, y + 2.4, 0.5, 0.5, K.neonPink);
  }

  // -------------------------------------------------------------------------------------- the wall

  /** A cable sagging from (x0, y) to (x1, y); `lights` hangs a bulb every 6. */
  function cable(c, x0, x1, y, sag, lights = null) {
    c.strokeStyle = K.car; c.lineWidth = 0.6; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); c.stroke();
    if (!lights) return;
    for (let k = 3, i = 0; k < x1 - x0; k += 6, i += 1) {
      const f = k / (x1 - x0), cy = y + sag * 4 * f * (1 - f) + 1;
      const color = lights[i % lights.length];
      soft(c, x0 + k, cy, 2.2, 2.2, rgb(color), 0.5); oval(c, x0 + k, cy, 0.6, 0.6, color);
    }
  }

  /** A neon sign: a dark box with a glow of its colour around it. */
  function sign(c, x, y, w, h, color) {
    soft(c, x + w / 2, y + h / 2, w * 0.75 + 3, h * 0.75 + 3, rgb(color), 0.3);
    box(c, x, y, w, h, 1, K.signBox);
  }

  /** The skyline from the rooftop: towers, neon signs, holo billboards, cables, flying cars, the railing. */
  function wall(c, w, height, night) {
    const sky = night ? K.skyNight : K.sky;
    const g = c.createLinearGradient(0, 0, 0, 36); sky.forEach((color, i) => g.addColorStop(i / (sky.length - 1), color));
    c.fillStyle = g; c.fillRect(0, 0, w, height);
    if (night) for (let i = 0; i < 12; i += 1) oval(c, pick(i, 31) % w, 1 + pick(31, i) % 8, 0.3, 0.3, 'rgba(230,230,255,0.7)');
    const lit = night ? 7 : 3;
    // Far towers, the whole width.
    for (let x = 0, i = 0; x < w; i += 1) {
      const r = pick(i, 17);
      const tw = 8 + (r % 8), th = 14 + ((r >> 4) % 14), top = 36 - th;
      box(c, x, top, tw, height - top, [0.6, 0.6, 0, 0], night ? K.towerFarNight : K.towerFar);
      for (let wy = top + 2; wy < 34; wy += 4) for (let wx = x + 1.2; wx < x + tw - 1; wx += 3) if (pick(Math.round(wx * 3), wy) % 10 < lit - 2) box(c, wx, wy, 0.9, 0.9, 0.2, K.winFar);
      x += tw + ((r >> 8) % 3);
    }
    // Rain, slanting a little.
    for (let x = 0, i = 0; x < w; x += 6, i += 1) { const r = pick(i, 71); if (r % 2) line(c, `M${x + (r % 5)} ${(r >> 4) % 30}l-.6 3`, K.rain, 0.35); }
    // Near towers, their windows.
    for (const [tx, tw, top, color] of [[0, 22, 6, K.towerA], [40, 20, 22, K.towerB], [66, 16, 16, K.towerA], [98, 30, 2, K.towerB],
      [188, 22, 8, K.towerA], [226, 18, 18, K.towerB], [252, 24, 10, K.towerA], [290, 30, 4, K.towerB]]) {
      c.fillStyle = down(c, top, height, color, '#141128'); c.fillRect(tx, top, tw, height - top);
      box(c, tx, top, tw, 0.6, 0, K.towerEdge); box(c, tx, top, 0.6, height - top, 0, K.towerEdge);
      for (let wy = top + 3; wy < 32; wy += 4) {
        for (let wx = tx + 2; wx < tx + tw - 2; wx += 4) {
          const r = pick(wx, wy + 5);
          box(c, wx, wy, 2, 2, 0.3, r % 10 < lit ? ((r >> 5) % 3 ? K.winLit : K.winCyan) : K.winOff);
        }
      }
    }
    // A magenta vertical sign on the first tower.
    sign(c, 22.5, 7.5, 8, 27, K.neonPink);
    [0, 3, 5, 1].forEach((gl, i) => glyph(c, 25, 10 + i * 6, gl, K.neonPink));
    // A holo billboard on the second tower's roof.
    box(c, 42, 18, 0.8, 4, 0, K.metalDark); box(c, 56, 18, 0.8, 4, 0, K.metalDark);
    soft(c, 49, 11, 20, 11, '46,180,200', 0.3);
    box(c, 35, 4, 28, 15, 1, K.signBox); box(c, 36, 5, 26, 13, 0.6, K.holo);
    for (let k = 0; k < 6; k += 1) box(c, 36, 6 + k * 2, 26, 0.5, 0, K.holoLine);
    c.strokeStyle = K.neonPink; c.lineWidth = 1.4; c.beginPath(); c.roundRect(43, 7.6, 12, 7.6, 1.6); c.stroke();
    box(c, 47, 10, 4, 3, 0.6, K.neonYellow); box(c, 38, 16, 4, 0.8, 0.4, K.neonCyan); box(c, 57, 6, 3, 0.8, 0.4, K.neonCyan);
    // A flying car, its headlight beam ahead.
    shape(c, 'M86 8.4L80 7.4V9.2z', 'rgba(232,255,58,0.35)');
    shape(c, 'M70 9Q70 7 72.6 6.8L73.6 5Q75 4.4 76.6 5L77.6 6.8Q80.4 7 80.4 9z', K.car);
    box(c, 74, 5.2, 2.4, 1.2, 0.5, K.winCyan);
    oval(c, 70.6, 8, 0.6, 0.6, K.neonPink); oval(c, 80, 8.2, 0.6, 0.5, K.neonYellow);
    soft(c, 75, 10, 5, 1.4, '255,63,180', 0.4);
    // An acid yellow sign across the tall tower.
    sign(c, 100.5, 21.5, 25, 8, K.neonYellow);
    [2, 4, 0, 3].forEach((gl, i) => glyph(c, 103 + i * 6, 23, gl, K.neonYellow));
    cable(c, 82, 98, 18, 3);
    // A cyan ring sign with a bolt, an antenna and its beacon (right of the aquarium).
    soft(c, 197, 15.5, 11, 10, '46,242,255', 0.3);
    box(c, 190, 9, 14, 13, 1.4, K.signBox);
    c.strokeStyle = K.neonCyan; c.lineWidth = 1; c.beginPath(); c.arc(197, 15, 4.6, 0, Math.PI * 2); c.stroke();
    shape(c, 'M197.6 11.6L195 15.4H197L196.2 18.6L199.2 14.4H197.2z', K.neonYellow);
    box(c, 207, 2, 0.8, 6, 0, K.towerEdge); soft(c, 207.4, 1.4, 2.6, 2.6, '255,48,48', 0.7); oval(c, 207.4, 1.4, 0.6, 0.6, K.beacon);
    // String lights between the towers, a second car far away.
    cable(c, 210, 252, 12, 6, [K.neonPink, K.neonYellow, K.neonCyan]);
    cable(c, 276, 290, 14, 2);
    box(c, 232, 2.8, 5, 1.2, 0.5, K.car); oval(c, 232.4, 3.4, 0.4, 0.4, K.neonPink);
    // A tall magenta holo billboard with one big glyph.
    soft(c, 263, 14, 14, 16, '255,63,180', 0.3);
    box(c, 255, 3, 16, 22, 1, K.signBox); box(c, 256, 4, 14, 20, 0.6, K.holoPink);
    for (let k = 0; k < 10; k += 1) box(c, 256, 5 + k * 2, 14, 0.5, 0, 'rgba(154,42,122,0.8)');
    glyph(c, 260, 8, 5, K.neonPink, 2);
    // A water tank on the last tower, a short neon bar at its foot.
    box(c, 300, 0, 10, 4, 1, K.metalDark); box(c, 301, 4, 0.8, 1.4, 0, K.metalDark); box(c, 308, 4, 0.8, 1.4, 0, K.metalDark);
    soft(c, 304, 29, 14, 3, '255,63,180', 0.5); box(c, 294, 28, 20, 2, 1, K.neonPink);
    // The rooftop railing and ledge, hazard paint on the ledge.
    box(c, 0, 30.8, w, 0.9, 0.4, K.metalLight);
    for (let x = 4; x < w; x += 12) box(c, x - 0.4, 31, 0.9, 5, 0, K.metal);
    c.fillStyle = down(c, 36, 40, K.metal, K.metalDark); c.fillRect(0, 36, w, 4);
    box(c, 0, 36, w, 0.6, 0, K.metalLight);
    for (let x = 0; x < w; x += 8) box(c, x, 37.8, 4, 1, 0.3, K.hazard);
  }

  /** The holo projector pad in front of the lead desk: neon rim, projected grid, a lens. */
  function rug(c, x, y, w, h) {
    const octagon = (ox, oy, ow, oh, cut) => { c.beginPath(); c.moveTo(ox + cut, oy); c.lineTo(ox + ow - cut, oy); c.lineTo(ox + ow, oy + cut); c.lineTo(ox + ow, oy + oh - cut); c.lineTo(ox + ow - cut, oy + oh); c.lineTo(ox + cut, oy + oh); c.lineTo(ox, oy + oh - cut); c.lineTo(ox, oy + cut); c.closePath(); };
    soft(c, x + w / 2, y + h / 2, w * 0.7, h * 0.75, '46,242,255', 0.18);
    octagon(x - 4, y, w + 8, h, 4); c.fillStyle = K.pad; c.fill();
    c.strokeStyle = K.neonCyanDim; c.lineWidth = 1; c.stroke();
    c.save(); octagon(x - 3, y + 1, w + 6, h - 2, 3.4); c.clip();
    c.fillStyle = K.padGrid;
    for (let gx = x + 2; gx < x + w; gx += 6) c.fillRect(gx, y, 0.5, h);
    for (let gy = y + 5; gy < y + h - 2; gy += 5) c.fillRect(x - 4, gy, w + 8, 0.5);
    c.restore();
    const cx = x + w / 2, cy = y + h / 2;
    c.strokeStyle = K.neonPink; c.lineWidth = 0.9; c.beginPath(); c.roundRect(cx - 8.5, cy - 5, 17, 9.4, 1.2); c.stroke();
    soft(c, cx, cy, 5, 4, '46,242,255', 0.6);
    oval(c, cx, cy, 2.2, 1.3, K.neonCyan); oval(c, cx - 0.6, cy - 0.4, 0.6, 0.4, K.tubeCore);
    for (const [lx, ly] of [[x, y + 2.4], [x + w, y + 2.4], [x, y + h - 2.4], [x + w, y + h - 2.4]]) oval(c, lx, ly, 0.6, 0.6, K.neonYellow);
  }

  // --------------------------------------------------------------------------- tank, lamps, corners

  /** A cylindrical holo tank: scanlines roll, a glitch band flashes now and then, its LED ring chases. */
  function aquarium(c, x, y, t) {
    soft(c, x + 20, y + 10, 30, 16, '46,160,220', 0.25);
    c.fillStyle = down(c, y - 3, y + 2, K.metalLight, K.metalDark); c.beginPath(); c.roundRect(x - 1, y - 3, 42, 5, [2.4, 2.4, 0.6, 0.6]); c.fill();
    box(c, x + 1, y + 1, 38, 0.8, 0.4, K.neonCyanDim);
    V.tank(c, x, y + 2, t, { tall: 15, water: ['#2a8fc0', '#155a86'], sand: [K.tankFloor, '#1c2a44'], stones: ['#2a3a58', '#34466a'], weeds: [K.neonPinkDim, K.neonPink], shine: 0.7 });
    c.save(); c.beginPath(); c.rect(x, y + 2, 40, 15); c.clip();
    // Curved glass: darker edges, a highlight.
    const edge = c.createLinearGradient(x, 0, x + 40, 0);
    edge.addColorStop(0, 'rgba(10,30,50,0.6)'); edge.addColorStop(0.12, 'rgba(10,30,50,0)'); edge.addColorStop(0.88, 'rgba(10,30,50,0)'); edge.addColorStop(1, 'rgba(10,30,50,0.6)');
    c.fillStyle = edge; c.fillRect(x, y + 2, 40, 15);
    box(c, x + 5, y + 3, 0.8, 11, 0.4, 'rgba(127,216,240,0.6)');
    const off = (t / 40) % 3;
    c.fillStyle = K.scan;
    for (let r = y + 2 + off; r < y + 17; r += 3) c.fillRect(x, r, 40, 0.5);
    const beat = Math.floor(t / 233);
    if (beat % 9 === 0) {
      const gy = y + 3 + (pick(beat, 3) % 11);
      c.globalAlpha = 0.6;
      c.fillStyle = K.neonPink; c.fillRect(x + 3 + (pick(beat, 5) % 4), gy, 30, 1);
      c.fillStyle = K.neonCyan; c.fillRect(x + 1, gy + 1, 20, 1);
      c.globalAlpha = 1;
    }
    c.restore();
    // The base, its LED ring chasing.
    c.fillStyle = down(c, y + 17, y + 22, K.metal, K.metalDark); c.beginPath(); c.roundRect(x - 1, y + 17, 42, 5, [0.6, 0.6, 2.4, 2.4]); c.fill();
    box(c, x + 1, y + 17.8, 38, 0.8, 0.4, K.neonCyan);
    for (let i = 0; i < 6; i += 1) {
      const on = (i + Math.floor(t / 300)) % 3 === 0;
      if (on) soft(c, x + 5 + i * 6, y + 20.2, 2.6, 1.6, '232,255,58', 0.6);
      box(c, x + 4 + i * 6, y + 19.8, 2, 0.9, 0.4, on ? K.neonYellow : K.ledOff);
    }
  }

  /** A neon tube on a wire: it takes the stage colour, a white core, and flickers now and then. */
  function lamp(c, x, light, t = 0) {
    const flick = (Math.floor(t / 70) + x) % 53 === 0 ? 0.35 : 1;
    if (light) V.lampGlow(c, x, 33, { color: light.color, strength: light.strength * flick });
    box(c, x - 0.3, 23, 0.6, 7, 0, K.car);
    box(c, x - 6.4, 29.6, 12.8, 1, 0.4, K.metalDark);
    box(c, x - 6, 30.8, 12, 3, 1.5, light ? light.color : K.tubeOff);
    if (light) { c.globalAlpha = flick; box(c, x - 4.4, 31.9, 8.8, 0.8, 0.4, K.tubeCore); c.globalAlpha = 1; }
    box(c, x - 7.2, 30.6, 1.4, 3.4, 0.5, K.metalDark); box(c, x + 5.8, 30.6, 1.4, 3.4, 0.5, K.metalDark);
  }

  /** A glowing bonsai with a few pink blossoms, in a tech pot with an LED strip. */
  function plant(c, x, y, t) {
    shadow(c, x + 6, y + 19.6, 8, 2.2, 0.45);
    soft(c, x + 6, y + 4, 9, 6, '54,232,154', 0.25);
    line(c, `M${x + 6} ${y + 13}Q${x + 5.4} ${y + 9} ${x + 4.6} ${y + 6.4}M${x + 5.6} ${y + 9.6}Q${x + 7} ${y + 7} ${x + 7.6} ${y + 4.6}`, K.trunk, 1.3);
    const sway = Math.sin(t / 1400 + x) * 0.3;
    for (const [cx, cy, rx, ry] of [[3.4, 5.6, 3.4, 2.2], [8.6, 3.6, 3.4, 2.2], [5.2, 2, 2.8, 1.8]]) {
      oval(c, x + cx + sway, cy + y, rx + 0.4, ry + 0.4, K.leafDark); oval(c, x + cx + sway, y + cy - 0.2, rx, ry, K.leaf); oval(c, x + cx - 0.8 + sway, y + cy - 0.9, rx * 0.5, ry * 0.4, K.leafLight);
    }
    for (const [bx, by] of [[2, 5], [9.4, 3], [5.4, 1]]) oval(c, x + bx + sway, y + by, 0.6, 0.6, K.neonPink);
    c.fillStyle = down(c, y + 12, y + 20, K.metalLight, K.metalDark); c.beginPath(); c.roundRect(x + 0.6, y + 12.4, 10.8, 7.4, [0.8, 0.8, 2, 2]); c.fill();
    box(c, x + 0.6, y + 12.4, 10.8, 0.7, 0.3, 'rgba(255,255,255,0.3)');
    soft(c, x + 6, y + 16.4, 5, 1.6, '46,242,255', 0.5); box(c, x + 2, y + 16, 8, 0.8, 0.4, K.neonCyan);
  }

  /** A gamer seat with neon piping, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.3);
    box(c, x - 7, y - 17.4, 14, 15.4, 3.6, '#16131f');
    c.fillStyle = down(c, y - 17, y - 3, K.chairLight, K.chair); c.beginPath(); c.roundRect(x - 6.2, y - 16.6, 12.4, 13.8, 3); c.fill();
    box(c, x - 3, y - 16, 6, 2.2, 1, '#4a4370');
    for (const k of [-1, 1]) box(c, x + k * 5.4 - 0.45, y - 15.4, 0.9, 11.6, 0.45, K.neonPink);
    box(c, x - 0.8, y - 12.6, 1.6, 8, 0.8, K.neonCyanDim);
  }

  /** A hacker terminal: code scrolling on the main screen, a level meter, a glowing keyboard, an LED strip in the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.55);
    c.fillStyle = down(c, y, y + 14, K.metal, K.metalDark); c.beginPath(); c.roundRect(x - 15, y - 2.4, 30, 16.4, [1.6, 1.6, 1.2, 1.2]); c.fill();
    box(c, x - 15, y - 2.4, 30, 0.7, 0.3, K.metalLight);
    box(c, x - 15, y + 9.6, 30, 0.6, 0, 'rgba(20,20,40,0.5)');
    for (let i = 0; i < 4; i += 1) box(c, x - 12.6 + i * 3, y + 7.6, 2, 0.8, 0.4, K.metalDark);
    soft(c, x, y + 12.2, 16, 2, rgb(accent), 0.5);
    box(c, x - 13, y + 11.8, 26, 1, 0.5, accent); box(c, x + 8.8, y + 7, 3, 2, 0.5, accent);
    // The keyboard, below the hands.
    box(c, x - 6.4, y + 2.6, 12.8, 3.6, 0.8, K.keyboard);
    for (let i = 0; i < 5; i += 1) box(c, x - 5.2 + i * 2.2, y + 3.4, 1.4, 1, 0.3, lit ? (i % 2 ? K.neonCyan : K.neonPink) : K.keyOff);
    if (lit) { soft(c, x, y + 6.4, 8, 1.6, '46,242,255', 0.45); box(c, x - 6, y + 5.6, 12, 0.5, 0.25, K.neonCyanDim); }
    // The main screen, scrolling code.
    if (lit) soft(c, x + 9, y - 4, 11, 8, '77,255,154', 0.22);
    box(c, x + 3, y - 9.6, 11.6, 9.2, 1.4, K.bezel);
    box(c, x + 3.9, y - 8.7, 9.8, 7.2, 0.8, lit ? K.screen : K.screenOff);
    if (lit) {
      const scroll = Math.floor(t / 220);
      for (let row = 0; row < 3; row += 1) {
        const r = pick(scroll + row, 7);
        box(c, x + 4.8 + (r % 2), y - 7.8 + row * 2, 2 + ((r >> 3) % 6), 0.9, 0.4, K.code[(r >> 6) % 3]);
      }
      if (Math.floor(t / 400) % 2) box(c, x + 11.2, y - 3.4, 0.9, 1.1, 0.2, K.code[0]);
    } else box(c, x + 5, y - 7.6, 3, 0.7, 0.35, K.glare);
    oval(c, x + 12.6, y - 0.9, 0.4, 0.4, lit ? K.code[0] : K.neonPinkDim);
    // The small screen, a level meter.
    box(c, x - 14.4, y - 7, 8, 6.6, 1, K.bezel);
    box(c, x - 13.6, y - 6.2, 6.4, 4.8, 0.6, lit ? K.screen : K.screenOff);
    if (lit) for (let i = 0; i < 3; i += 1) { const bar = 1 + pick(i, Math.floor(t / 300)) % 3; box(c, x - 12.6 + i * 2, y - 1.8 - bar * 1.1, 1.2, bar * 1.1, 0.3, K.neonPink); }
  }

  /** The report: a data chip with a glowing core; read, it goes dark and grey. */
  function chip(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      box(c, -4.8, -2.6, 9.6, 5.6, 1, K.ink);
      for (const px of [-2.4, 0, 2.4]) box(c, px - 0.5, 2.6, 1, 1.4, 0.3, read ? '#77737f' : '#e8c547');
      if (read) { box(c, -3.8, -1.8, 7.6, 4, 0.6, '#5d5a6b'); box(c, -2.8, -0.4, 4.2, 1, 0.5, '#8a8699'); return; }
      box(c, -3.8, -1.8, 7.6, 4, 0.6, '#3a2466');
      const on = Math.floor(t / 300) % 2 === 1;
      soft(c, -0.6, 0.1, 4, 2, '255,106,213', on ? 0.7 : 0.4);
      box(c, -2.8, -0.4, 4.2, 1, 0.5, on ? '#ff6ad5' : '#ffa8ea');
      box(c, 1.8, -1.4, 1.6, 0.8, 0.3, K.winCyan);
    });
  }

  // -------------------------------------------------------------------------------- the costumes

  const W = {
    coat: '#2b2740', coatLight: '#3a3456', collar: '#57507a', shirt: '#1d1a2a', visorFrame: '#14111f', visor: '#ff4d6d', visorOff: '#6a2a3e', chrome: '#c8d0e0',
    headset: '#23202f', led: '#39ff6a', ledDim: '#1f5a32', goggle: '#3a3550', lens: '#9ff6ff', zip: '#d0d4e8',
    band: '#231d33', hairDark: '#5a1f4a', hairTip: '#ffe0f4', stripe: '#ff8a3d',
  };
  const HAIR = [K.neonPink, K.neonCyan, K.neonYellow];

  /** The fixer: a long dark coat with a high collar and neon piping (longer once he stands up). */
  function fixerCoat(c, { side, back, walking, seated }) {
    const long = seated ? 0 : 2.6;
    c.fillStyle = down(c, 2, 12 + long, W.coatLight, W.coat);
    c.beginPath();
    if (side) c.roundRect(-6.2, 1.6, 11.8, 10 + long, [4.2, 4.2, 2, 2]); else c.roundRect(-7.2, 2, 14.4, 9.6 + long, [4, 4, 2, 2]);
    c.fill();
    if (side) {
      shape(c, 'M1.4 1.2L5.4 .6L5.8 4.6L2.6 3.8z', W.collar);
      line(c, `M3.6 4V${11 + long}`, K.neonPink, 0.5);
      return;
    }
    if (back) { box(c, -6.4, 1, 12.8, 3, 1.4, W.collar); line(c, `M0 4.4V${11 + long}`, K.neonPinkDim, 0.6); return; }
    shape(c, `M-2.2 2.4H2.2L1.6 ${11.4 + long}H-1.6z`, W.shirt);
    line(c, `M-2.4 2.6L-1.8 ${11.4 + long}M2.4 2.6L1.8 ${11.4 + long}`, K.neonPink, 0.55);
    shape(c, 'M-7.4 .2L-3.6 1.4L-4.4 4.4L-7.6 3.4z', W.collar); shape(c, 'M7.4 .2L3.6 1.4L4.4 4.4L7.6 3.4z', W.collar);
    if (walking) for (const k of [-1, 1]) oval(c, k * 6.6, 7, 0.4, 0.4, K.neonPinkDim);
  }

  /** His red visor across the eyes (dark while he sleeps), a chrome implant on the crown. */
  function fixerVisor(c, { side, back, mode }) {
    const lens = mode === 'sleep' ? W.visorOff : W.visor;
    if (side) {
      box(c, -4.6, 3.6, 4, 1.2, 0.6, W.visorFrame);
      box(c, -0.4, 3, 7, 3.2, 1.4, W.visorFrame); box(c, 0.6, 3.8, 5.6, 1.4, 0.7, lens);
      if (mode !== 'sleep') soft(c, 4, 4.5, 4, 2, '255,77,109', 0.4);
      box(c, -3.4, 0.6, 2.6, 1, 0.5, W.chrome);
      return;
    }
    box(c, -3.6, 1.2, 2.8, 1, 0.5, W.chrome);
    if (back) { box(c, -5.6, 4.6, 11.2, 1.2, 0.6, W.visorFrame); return; }
    box(c, -5.4, 4.2, 10.8, 3.4, 1.6, W.visorFrame);
    box(c, -4.4, 5, 8.8, 1.6, 0.8, lens);
    if (mode !== 'sleep') { soft(c, 0, 5.8, 7, 2.4, '255,77,109', 0.35); box(c, -3.6, 5.2, 2.4, 0.5, 0.25, 'rgba(255,220,230,0.7)'); }
  }

  /** A netrunner Goldfish: a headset with a blinking LED, goggles pushed up, a zip and a cyan hem on its jacket. */
  function netrunner(c, { side, back, t }) {
    const led = Math.floor(t / 500) % 2 === 1;
    if (side) {
      line(c, 'M-2.4 -10Q.4 -11.2 2.6 -9.8', W.headset, 0.9);
      box(c, -2.8, -9.6, 4.6, 2, 0.9, W.goggle); oval(c, 0.8, -8.6, 0.9, 0.8, W.lens);
      box(c, -2.6, -6.4, 3.2, 4, 1.4, W.headset);
      oval(c, -1, -4.4, 0.5, 0.5, led ? W.led : W.ledDim);
      line(c, 'M-.4 -3.2Q1.6 -1.4 3.6 -1.6', W.headset, 0.45);
      box(c, -3.5, 6, 7, 0.8, 0.3, K.neonCyan);
      return;
    }
    line(c, 'M-5.6 -6.4Q-5.8 -11 0 -11.2Q5.8 -11 5.6 -6.4', W.headset, 0.9);
    for (const k of [-1, 1]) box(c, k * 6.1 - 1.4, -7.4, 2.8, 4, 1.3, W.headset);
    oval(c, -6.1, -5.4, 0.5, 0.5, led ? W.led : W.ledDim);
    if (led) soft(c, -6.1, -5.4, 1.6, 1.6, '57,255,106', 0.5);
    if (back) { box(c, -5, -8.6, 10, 1.1, 0.5, W.goggle); box(c, -4.4, 6, 8.8, 0.8, 0.3, K.neonCyan); return; }
    box(c, -4.6, -10, 9.2, 2.4, 1.2, W.goggle);
    for (const k of [-1, 1]) { oval(c, k * 2.1, -8.8, 1.5, 0.9, W.lens); oval(c, k * 2.1 - 0.5, -9.1, 0.5, 0.3, '#ffffff'); }
    line(c, 'M-6 -4Q-5.2 -1.6 -2.6 -1.8', W.headset, 0.45); oval(c, -2.4, -1.8, 0.55, 0.5, W.headset);
    line(c, 'M0 2.2V6', W.zip, 0.45);
    box(c, -4.4, 6, 8.8, 0.8, 0.3, K.neonCyan);
  }

  /** Willy's street top: an orange stripe, a cyan pin. */
  function streetTop(c, { side, back }) {
    const wide = side ? 3.5 : 4.4;
    box(c, -wide, 3, wide * 2, 1, 0, W.stripe);
    if (!back) { oval(c, side ? 1.8 : -2.4, 1.4, 0.55, 0.55, K.neonCyan); soft(c, side ? 1.8 : -2.4, 1.4, 1.4, 1.4, '46,242,255', 0.4); }
  }

  /** An LED headband and a light-up mohawk: it cycles pink, cyan, yellow; dim asleep, sputtering once knocked off. */
  function mohawk(c, { t, asleep, fallen }) {
    const on = fallen ? Math.floor(t / 150) % 3 !== 0 : !asleep;
    const hue = on ? HAIR[Math.floor(t / (fallen ? 450 : 400)) % 3] : W.hairDark;
    if (on) soft(c, 0, -5.4, 5.4, 6.4, rgb(hue), 0.45);
    c.fillStyle = hue;
    c.fill(new Path2D('M-2.6 -.4Q-3.2 -3.4 -2.4 -4.4L-1.6 -3.2Q-1.6 -6.4 -.4 -7.8L.2 -6Q.6 -9.2 1 -10.4Q2 -7.6 1.8 -5.4L2.6 -6.4Q3 -3.4 2.6 -.4z'));
    line(c, 'M-.2 -1V-6.6', on ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.25)', 0.6);
    if (on) { oval(c, 1, -10, 0.5, 0.5, W.hairTip); oval(c, -0.4, -7.4, 0.4, 0.4, W.hairTip); }
    else if (fallen) { oval(c, 3.4, -9, 0.5, 0.5, K.neonYellow); oval(c, 2.6, -10.4, 0.35, 0.35, W.hairTip); }
    box(c, -5, -1, 10, 2, 1, W.band);
    for (const k of [-1, 1]) oval(c, k * 2.8, 0, 0.5, 0.5, asleep ? K.neonCyanDim : K.neonCyan);
  }

  V.addTheme('cyberpunk', {
    floor, wall, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: chip, glow: '70,40,120',
    wear: {
      goldfish: { over: netrunner },
      elephant: { body: fixerCoat, head: fixerVisor, sleeve: '#221f34' },
      dunce: { body: streetTop, cap: mohawk },
    },
  });
}());

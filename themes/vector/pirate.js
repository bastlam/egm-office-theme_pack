// EGM Office theme pack: the « pirate » room (themes/pirate.js) drawn with smooth vector shapes: the deck of a ship at sea.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const R = {
    sand: '#e6cf93', palm: '#3f8f4a', trunk: '#7a5a34', gull: '#f4f4f4',
    plank: '#9a6a3e', plankDark: '#87592f', plankLine: '#5e3b20',
    rail: '#6b4226', railLight: '#8a5a34', railDark: '#432816', mast: '#5e3b20', sail: '#f2ead6', sailShade: '#d9cdb0', rope: '#c9b27a',
    black: '#2b2233', gold: '#e0b45a', goldDark: '#b0842e', red: '#c0392b', white: '#f4efe2', iron: '#4a4a52', ironLight: '#6e6e78',
    barrel: '#8a5a34', barrelDark: '#6b4226', map: '#e8d7a8', mapLine: '#a8865a', water: '#74c7ec', glass: '#cfeffa',
    green: '#3fbf4f', greenDark: '#2c8f3a', parrotRed: '#e5484d', parrotDark: '#b8323a', yellow: '#f5d03d', blue: '#3f7fd9', blueDark: '#2c5fae', beak: '#f2e6c8', leg: '#8a8f9c',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  // --------------------------------------------------------------------------------- the room

  /** Deck planks running across, nearly plain: faint seams, a few nails; the hatch to the hold at the bottom edge. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#9e6d40', '#8f6036');
    c.fillRect(0, top, w, h - top);
    let y = top;
    for (let row = 0; y < h; row += 1) {
      const tall = 6.2 + row * 0.12;
      for (let x = -((row * 29) % 52); x < w; x += 52) {
        const tint = pick(row, Math.round(x) + 200) % 5;
        c.fillStyle = tint < 2 ? `rgba(80,45,20,${0.03 + tint * 0.025})` : `rgba(255,215,160,${(tint - 2) * 0.025})`;
        c.fillRect(x, y, 52, tall);
        c.fillStyle = 'rgba(70,40,18,0.22)'; c.fillRect(x, y, 0.4, tall);
        c.fillStyle = 'rgba(60,40,24,0.35)';
        for (const nx of [x + 1.6, x - 1.6]) { c.beginPath(); c.arc(nx, y + tall / 2, 0.28, 0, TAU); c.fill(); }
      }
      c.fillStyle = 'rgba(70,40,18,0.24)'; c.fillRect(0, y + tall - 0.45, w, 0.45);
      c.fillStyle = 'rgba(255,220,170,0.1)'; c.fillRect(0, y, w, 0.45);
      y += tall;
    }
    // Shade of the bulwark on the deck.
    c.fillStyle = down(c, top, top + 9, 'rgba(40,20,10,0.32)', 'rgba(40,20,10,0)'); c.fillRect(0, top, w, 9);
    // The hatch down to the hold, a ladder in it.
    box(c, 145.4, h - 13.6, 29.2, 16, 1.4, R.railDark);
    box(c, 146, h - 13.6, 28, 1, 0.5, R.railLight);
    c.fillStyle = down(c, h - 12, h, '#140d08', '#2a1c12'); c.fillRect(147.6, h - 12, 24.8, 12);
    for (const x of [155.4, 164]) box(c, x, h - 12, 1, 12, 0.3, R.railLight);
    for (let ly = h - 10; ly < h; ly += 3) { box(c, 155.4, ly, 9.6, 0.9, 0.3, R.railLight); box(c, 155.4, ly + 0.9, 9.6, 0.4, 0, 'rgba(0,0,0,0.3)'); }
    for (const [x, y0] of [[146.2, h - 12.8], [173.2, h - 12.8]]) oval(c, x, y0, 0.5, 0.5, R.iron);
  }

  /** The open sea over the bulwark: sky (stars and moon at night), an island, gulls, a mast and its furled sail. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, 18, '#0a1028', '#1c2850') : down(c, 0, 18, '#86c9ea', '#c9ecf8');
    c.fillRect(0, 0, w, 18.4);
    if (night) {
      for (let i = 0; i < 26; i += 1) oval(c, pick(i, 83) % w, 1.6 + pick(i, 89) % 14, 0.3 + (i % 3) * 0.1, 0.3 + (i % 3) * 0.1, '#e8ecff');
      soft(c, 234, 7.4, 8, 8, '255,244,200', 0.35); oval(c, 234, 7.4, 2.8, 2.8, '#f4f1d0'); oval(c, 235.4, 6.6, 2.3, 2.3, '#18234a');
    } else {
      for (const [x, y0, s] of [[66, 6, 1], [170, 4, 0.8], [282, 8, 1.1]]) for (const [dx, dy, r] of [[0, 0, 2.4], [3, -0.8, 3], [6.4, 0.2, 2.2]]) oval(c, x + dx * s, y0 + dy * s, r * 1.5 * s, r * 0.6 * s, 'rgba(255,255,255,0.85)');
    }
    // The sea, its glints.
    c.fillStyle = night ? down(c, 18, height, '#12305a', '#0a1d38') : down(c, 18, height, '#3b8cc2', '#2a72a8');
    c.fillRect(0, 18, w, height - 18);
    c.fillStyle = night ? 'rgba(150,180,230,0.25)' : 'rgba(150,210,240,0.7)';
    for (let x = 0; x < w; x += 9) { const gx = x + pick(x, 97) % 5; const gy = 20 + pick(x, 101) % 8; c.beginPath(); c.ellipse(gx + 2, gy, 2, 0.35, 0, 0, TAU); c.fill(); }
    if (night) { c.fillStyle = 'rgba(244,241,208,0.25)'; for (let i = 0; i < 6; i += 1) { c.beginPath(); c.ellipse(234 + (i % 2) * 1.5, 19.6 + i * 1.6, 3 - i * 0.3, 0.3, 0, 0, TAU); c.fill(); } }
    box(c, 0, 17.8, w, 0.6, 0, night ? 'rgba(160,180,220,0.2)' : 'rgba(255,255,255,0.5)');
    // An island with a palm tree on the horizon.
    const isl = night ? '#2c3a4e' : R.sand;
    c.fillStyle = isl; c.beginPath(); c.moveTo(94, 18.2); c.quadraticCurveTo(100, 14.6, 107, 14.8); c.quadraticCurveTo(114, 14.6, 120, 18.2); c.fill();
    line(c, 'M106.6 15.2Q106 11.6 107.4 8.6', night ? '#1f2a3a' : R.trunk, 0.9);
    for (const d of ['M107.4 8.6Q104 7.4 101.4 9.6', 'M107.4 8.6Q111 7.4 113 9.8', 'M107.4 8.6Q105.6 6 103 6.4', 'M107.4 8.6Q109.6 6 112 6.6']) line(c, d, night ? '#1f2a3a' : R.palm, 0.9);
    if (!night) for (const [gx, gy] of [[210, 7], [222, 11]]) line(c, `M${gx} ${gy}q1.2 -1.2 2.4 0q1.2 -1.2 2.4 0`, '#f4f4f4', 0.6);
    // Mast, yard and the furled sail on the left; ropes down to the bulwark.
    const wood = night ? '#3a2716' : R.mast;
    line(c, `M12 6Q8 18 4 ${height - 8}M44 6Q48 18 52 ${height - 8}`, night ? '#6e6248' : R.rope, 0.45);
    for (let k = 0; k < 5; k += 1) line(c, `M${10 - k * 1.2} ${10 + k * 4.4}h${4 + k * 0.4}`, night ? '#5e5440' : 'rgba(201,178,122,0.7)', 0.3);
    box(c, 26, 0, 3, height - 6, 0.6, wood); box(c, 26.4, 0, 0.8, height - 6, 0.3, 'rgba(255,220,170,0.18)');
    box(c, 11, 3.8, 34, 2.2, 1, wood);
    c.fillStyle = night ? down(c, 6, 15, '#8a8574', '#6c6758') : down(c, 6, 15, R.sail, R.sailShade);
    c.beginPath(); c.moveTo(12.6, 6); c.lineTo(43.4, 6); c.quadraticCurveTo(44, 12, 42, 14.6); c.quadraticCurveTo(28, 16.6, 14, 14.6); c.quadraticCurveTo(12, 12, 12.6, 6); c.fill();
    for (const x of [18, 24, 32, 38]) line(c, `M${x} 6.4q.6 4 -.2 8.2`, night ? 'rgba(40,40,40,0.25)' : 'rgba(150,130,90,0.4)', 0.4);
    for (const x of [16, 27.5, 40]) box(c, x - 0.6, 5.6, 1.2, 9.6, 0.4, night ? '#6e6248' : R.rope);
    // The bulwark: rail, balusters, planking.
    const k = night ? 0.55 : 1;
    const dim = (hex) => { const v = [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)); return `rgb(${v.join(',')})`; };
    for (let x = 2; x < w; x += 6) { c.fillStyle = down(c, height - 8, height - 4, dim(R.rail), dim(R.railDark)); c.beginPath(); c.roundRect(x, height - 8.4, 2.2, 4.8, 0.8); c.fill(); }
    c.fillStyle = down(c, height - 10.4, height - 8, dim('#a06a3e'), dim(R.rail)); c.fillRect(0, height - 10.4, w, 2.4);
    box(c, 0, height - 10.4, w, 0.5, 0, 'rgba(255,225,180,0.3)');
    c.fillStyle = down(c, height - 4, height, dim(R.rail), dim(R.railDark)); c.fillRect(0, height - 4, w, 4);
    for (let x = 0; x < w; x += 40) box(c, x, height - 4, 0.4, 4, 0, 'rgba(0,0,0,0.25)');
    box(c, 0, height - 1, w, 1, 0, dim('#3a2212'));
  }

  /** Sun on the deck. */
  function sun(c) {
    c.fillStyle = 'rgba(255,240,200,0.1)';
    c.beginPath(); c.moveTo(60, 42); c.lineTo(260, 42); c.lineTo(290, 70); c.lineTo(30, 70); c.fill();
  }

  /** A cargo grating in front of the captain's desk. */
  function rug(c, x, y, w, h) {
    box(c, x - 11.4, y - 1, w + 22.8, h + 7, 1.6, 'rgba(30,15,6,0.3)');
    box(c, x - 12, y - 2, w + 24, h + 7, 1.6, R.railDark);
    c.fillStyle = '#1a100a'; c.fillRect(x - 10, y, w + 20, h + 3);
    for (let i = x - 9; i < x + w + 9; i += 4) { c.fillStyle = down(c, y, y + h + 3, R.railLight, R.rail); c.fillRect(i, y, 2, h + 3); }
    for (let j = y + 2; j < y + h + 2; j += 4) { box(c, x - 10, j, w + 20, 1.2, 0, R.rail); box(c, x - 10, j, w + 20, 0.4, 0, 'rgba(255,220,170,0.25)'); }
    box(c, x - 12, y - 2, w + 24, 0.6, 0.3, 'rgba(255,220,170,0.3)');
    for (const [cx, cy] of [[x - 11, y - 1], [x + w + 11, y - 1], [x - 11, y + h + 4], [x + w + 11, y + h + 4]]) oval(c, cx, cy, 0.6, 0.6, R.iron);
  }

  /** A wooden barrel body from (x, y), w wide and h tall, with its staves and hoops. */
  function barrel(c, x, y, w, h, hoops, hoopColor) {
    c.fillStyle = (() => { const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, R.barrelDark); g.addColorStop(0.35, '#a06c40'); g.addColorStop(1, R.barrelDark); return g; })();
    const bulge = w * 0.06;
    c.beginPath(); c.moveTo(x + bulge, y); c.lineTo(x + w - bulge, y); c.quadraticCurveTo(x + w + bulge, y + h / 2, x + w - bulge, y + h); c.lineTo(x + bulge, y + h); c.quadraticCurveTo(x - bulge, y + h / 2, x + bulge, y); c.fill();
    c.strokeStyle = 'rgba(60,34,16,0.4)'; c.lineWidth = 0.35;
    for (let i = 1; i < 6; i += 1) { const sx = x + (w * i) / 6; const b = (sx - (x + w / 2)) * 0.12; c.beginPath(); c.moveTo(sx, y + 0.4); c.quadraticCurveTo(sx + b, y + h / 2, sx, y + h - 0.4); c.stroke(); }
    for (const hy of hoops) { box(c, x - bulge * (hy > 0.2 && hy < 0.8 ? 0.6 : 0), y + h * hy - 0.6, w + bulge * (hy > 0.2 && hy < 0.8 ? 1.2 : 0), 1.2, 0.5, hoopColor); box(c, x, y + h * hy - 0.6, w, 0.35, 0, 'rgba(255,255,255,0.2)'); }
  }

  /** A water butt, open: the Goldfish's home on board, one swimming in it. */
  function aquarium(c, x, y, t) {
    shadow(c, x + 20, y + 21.4, 22, 2.6, 0.45);
    barrel(c, x, y + 3.4, 40, 18, [0.28, 0.72], R.iron);
    // The water, ripples, the Goldfish at the surface.
    c.fillStyle = down(c, y + 1.6, y + 5.2, R.glass, R.water); c.beginPath(); c.ellipse(x + 20, y + 3.4, 18.6, 1.8, 0, 0, TAU); c.fill();
    // The far rim of the butt, behind the Goldfish.
    c.strokeStyle = R.railDark; c.lineWidth = 0.6; c.beginPath(); c.ellipse(x + 20, y + 3.4, 19.4, 2.2, 0, Math.PI, TAU); c.stroke();
    const right = Math.cos(t / 1100) > 0;
    const fx = x + 20 + Math.sin(t / 1100) * 11;
    c.save(); c.beginPath(); c.rect(x - 2, y - 6, 44, 9.6); c.clip();
    at(c, fx, y + 2.6 + Math.sin(t / 420) * 0.6, () => {
      at(c, -2.8, 0, () => shape(c, 'M0 0q-3 -3.4 -4 -2.2q.8 2.2 0 4.4q1 1.2 4 -2.2z', V.C.fin), { turn: Math.sin(t / 110) * 0.3 });
      shape(c, 'M-1.4 -1.4q1.6 -2.2 3 -.4z', V.C.fin);
      oval(c, 0, 0, 3.6, 2.2, V.C.fish); oval(c, 0, -0.7, 2.6, 1, 'rgba(255,220,150,0.45)');
      oval(c, 1.9, -0.4, 0.75, 0.75, '#fff'); oval(c, 2.1, -0.4, 0.4, 0.4, V.C.eye);
    }, { flip: !right });
    c.restore();
    for (let i = 0; i < 2; i += 1) {
      const k = ((t / 1600) + i / 2) % 1;
      c.globalAlpha = 1 - k; c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 0.35;
      c.beginPath(); c.ellipse(fx, y + 3.6, 2 + k * 6, 0.4 + k * 0.6, 0, 0, TAU); c.stroke();
      c.globalAlpha = 1;
    }
    // The near rim of the butt, in front of the water.
    c.strokeStyle = R.barrelDark; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x + 20, y + 3.4, 19.4, 2.2, 0, 0, Math.PI); c.stroke();
    box(c, x + 18, y + 13.4, 4, 2.4, 0.6, R.iron); box(c, x + 19.2, y + 15.4, 1.6, 1.6, 0.4, R.ironLight);
  }

  /** A barrel with a coil of rope on top, at each corner. */
  function plant(c, x, y) {
    shadow(c, x + 6, y + 17.2, 8, 2.2, 0.4);
    barrel(c, x, y + 5.6, 12, 11.6, [0.18, 0.82], R.iron);
    oval(c, x + 6, y + 5.6, 5.6, 1.3, R.railDark);
    // The coil of rope.
    for (const [ry, rx, color] of [[5, 5.2, '#a89060'], [4, 4.6, R.rope], [3, 3.8, '#d8c48c'], [2.2, 2.8, R.rope]]) {
      c.strokeStyle = color; c.lineWidth = 1.1; c.beginPath(); c.ellipse(x + 6, y + ry, rx, 1.2, 0, 0, TAU); c.stroke();
    }
    oval(c, x + 6, y + 2.2, 1.4, 0.5, R.railDark);
    line(c, `M${x + 10.6} ${y + 5}q2 1.4 1.4 4`, R.rope, 0.9);
  }

  /** A ship's lantern on its hook; it takes the stage colour. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 33, light);
    line(c, `M${x} 21v8`, R.rope, 0.6);
    c.strokeStyle = R.iron; c.lineWidth = 0.5; c.beginPath(); c.arc(x, 29.2, 1, Math.PI, TAU); c.stroke();
    c.fillStyle = R.iron; c.beginPath(); c.moveTo(x - 2.6, 31); c.quadraticCurveTo(x, 28.6, x + 2.6, 31); c.fill();
    const glow = light ? light.color : '#8a7a5a';
    if (light) soft(c, x, 33, 4, 4, [1, 3, 5].map((i) => parseInt(glow.slice(i, i + 2), 16)).join(','), 0.6);
    box(c, x - 2, 31, 4, 4.2, 0.6, light ? glow : '#7a6a4c');
    if (light) oval(c, x, 33.4, 0.9, 1.3, '#fff8e0');
    for (const dx of [-2.2, -0.25, 1.7]) box(c, x + dx, 31, 0.5, 4.2, 0.2, R.iron);
    box(c, x - 2.8, 30.6, 5.6, 0.9, 0.4, R.ironLight); box(c, x - 2.8, 35, 5.6, 1, 0.4, R.iron);
  }

  /** A barrel behind the seated character, its gold hoops. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.3);
    barrel(c, x - 6.6, y - 17.4, 13.2, 15.6, [0.2, 0.62], R.gold);
    c.fillStyle = R.railDark; c.beginPath(); c.ellipse(x, y - 17.4, 6, 1.2, 0, Math.PI, TAU); c.fill();
  }

  /** A sea chest for a desk: iron corners, a gold lock, a treasure map on a stand that lights while someone works (its X blinks), gold coins, a note with the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4.2, 0.5);
    c.fillStyle = down(c, y + 3, y + 14, R.rail, R.railDark);
    c.beginPath(); c.roundRect(x - 15, y + 2, 30, 12, [0, 0, 1.6, 1.6]); c.fill();
    for (let i = 1; i < 5; i += 1) box(c, x - 15, y + 2 + i * 2.4, 30, 0.35, 0, 'rgba(30,15,6,0.3)');
    for (const dx of [-15, 12]) { box(c, x + dx, y + 10.6, 3, 3.4, [0, 0, dx < 0 ? 0 : 1.4, dx < 0 ? 1.4 : 0], R.iron); oval(c, x + dx + 1.5, y + 12.2, 0.4, 0.4, R.ironLight); }
    for (const dx of [-8, 8]) box(c, x + dx - 0.8, y + 2, 1.6, 12, 0.3, R.iron);
    box(c, x - 1.6, y + 9.6, 3.2, 3.2, 0.6, R.gold); box(c, x - 0.35, y + 10.6, 0.7, 1.3, 0.3, R.railDark);
    // The lid, from above.
    box(c, x - 16, y - 2.6, 32, 8, 1.8, R.railDark);
    c.fillStyle = down(c, y - 3.4, y + 4.2, '#9a6436', '#7d4e2a'); c.beginPath(); c.roundRect(x - 16, y - 3.4, 32, 7.6, 1.8); c.fill();
    box(c, x - 14.6, y - 2.9, 29.2, 0.6, 0.3, 'rgba(255,220,170,0.3)');
    for (const dx of [-8, 8]) box(c, x + dx - 0.8, y - 3.4, 1.6, 7.6, 0.3, 'rgba(60,60,70,0.55)');
    // Gold coins.
    for (const [dx, dy] of [[-4.6, 2.6], [-2.2, 3.2], [-3.4, 1.4], [0.2, 2.8]]) { oval(c, x + dx, y + dy + 0.3, 1, 0.5, R.goldDark); oval(c, x + dx, y + dy, 1, 0.5, R.gold); oval(c, x + dx - 0.3, y + dy - 0.1, 0.35, 0.15, 'rgba(255,255,255,0.6)'); }
    // The note, headed with the lens colour.
    at(c, x - 10.4, y, () => {
      box(c, -3.2, -1.7, 6.4, 5, 0.4, 'rgba(30,15,6,0.3)');
      box(c, -3.3, -2.1, 6.4, 5, 0.4, R.map); box(c, -3.3, -2.1, 6.4, 1.5, [0.4, 0.4, 0, 0], accent);
      box(c, -2.4, 0.3, 4.4, 0.4, 0.2, R.mapLine); box(c, -2.4, 1.4, 3.2, 0.4, 0.2, R.mapLine);
    }, { turn: -0.07 });
    // The treasure map on its stand.
    if (lit) soft(c, x + 9, y - 4.6, 12, 9, '255,226,160', 0.3);
    box(c, x + 7.6, y - 1.4, 2.8, 2, 0.4, R.railDark); oval(c, x + 9, y + 0.6, 3, 0.8, R.railDark);
    box(c, x + 3, y - 9.4, 12, 8.6, 1, R.railDark);
    c.fillStyle = lit ? down(c, y - 8.6, y - 1.6, '#f4e6bc', R.map) : down(c, y - 8.6, y - 1.6, '#6a543a', '#55432e');
    c.beginPath(); c.roundRect(x + 3.9, y - 8.6, 10.2, 6.9, 0.6); c.fill();
    if (lit) {
      c.fillStyle = 'rgba(120,170,110,0.5)'; c.beginPath(); c.ellipse(x + 10.4, y - 5, 2.6, 1.8, 0.3, 0, TAU); c.fill();
      c.strokeStyle = R.mapLine; c.lineWidth = 0.4; c.setLineDash([0.7, 0.6]); c.beginPath(); c.moveTo(x + 5, y - 3); c.quadraticCurveTo(x + 7, y - 7, x + 9.4, y - 4.6); c.quadraticCurveTo(x + 10.6, y - 3.4, x + 11.4, y - 4.6); c.stroke(); c.setLineDash([]);
      if (Math.floor(t / 300) % 2) { c.strokeStyle = R.red; c.lineWidth = 0.6; c.beginPath(); c.moveTo(x + 10.6, y - 5.4); c.lineTo(x + 12.2, y - 3.8); c.moveTo(x + 12.2, y - 5.4); c.lineTo(x + 10.6, y - 3.8); c.stroke(); }
    } else line(c, `M${x + 5} ${y - 3}q2 -4 4.4 -1.6`, 'rgba(30,20,10,0.4)', 0.4);
    c.fillStyle = 'rgba(255,255,255,0.14)'; c.beginPath(); c.moveTo(x + 4.6, y - 8.6); c.lineTo(x + 6.4, y - 8.6); c.lineTo(x + 5, y - 1.7); c.lineTo(x + 3.9, y - 1.7); c.fill();
  }

  /** The report: a glass tankard of amber beer, its foam spilling over; read, the tankard empty. */
  function tankard(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      const froth = read ? 0 : Math.floor(t / 450) % 2;
      // The handle.
      c.strokeStyle = read ? '#9aa4a8' : '#cfe0e6'; c.lineWidth = 1; c.beginPath(); c.moveTo(2.6, -1.6); c.quadraticCurveTo(5.4, -1.4, 5, 1); c.quadraticCurveTo(4.8, 2.6, 2.6, 2.4); c.stroke();
      // The glass and what is in it.
      c.fillStyle = read ? 'rgba(200,214,218,0.85)' : down(c, -2.6, 3.6, '#f7c654', '#d9921e');
      c.beginPath(); c.roundRect(-3.6, -2.8, 6.6, 6.6, [0.6, 0.6, 1.2, 1.2]); c.fill();
      if (read) { box(c, -3.6, -2.8, 6.6, 1, 0.5, '#7e8a8e'); box(c, -3, 2.6, 5.4, 0.8, 0.4, 'rgba(200,170,90,0.6)'); }
      else for (const [bx, by] of [[0.6, 0.4], [-0.8, 2], [1.6, 1.8]]) oval(c, bx, by, 0.35, 0.35, 'rgba(255,240,190,0.8)');
      box(c, -2.6, -2.2, 0.9, 5.4, 0.45, read ? 'rgba(255,255,255,0.55)' : 'rgba(255,240,180,0.55)');
      c.strokeStyle = read ? '#8e9a9e' : 'rgba(255,255,255,0.7)'; c.lineWidth = 0.35; c.beginPath(); c.roundRect(-3.6, -2.8, 6.6, 6.6, [0.6, 0.6, 1.2, 1.2]); c.stroke();
      if (read) return;
      // The foam, spilling over, a drip down the side.
      oval(c, -0.3, -3, 3.8, 1.3, '#fffdf4');
      for (const [fx, fy, r] of [[-2.4, -3.6, 1.2], [-0.4, -4 - froth * 0.5, 1.3], [1.6, -3.6, 1.1]]) oval(c, fx, fy, r, r, '#fffdf4');
      c.fillStyle = '#fffdf4'; c.beginPath(); c.moveTo(2.2, -2.4); c.quadraticCurveTo(3.2, -1.6, 2.7, 0.2 + froth * 0.4); c.quadraticCurveTo(2.2, 0.8, 2, -1); c.fill();
      oval(c, -1, -4.4, 0.6, 0.35, '#ffffff');
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The sailors' red bandana with white dots, its knot fluttering; a belt and boots. */
  function sailor(c, { side, back, seated, walking, t }) {
    // Boots, on the legs as the engine moves them.
    if (!seated) {
      const s = walking ? Math.sin((t / 420) * TAU) : 0;
      for (const k of [-1, 1]) {
        const lift = side ? 0 : Math.max(0, s * k) * 2.4;
        at(c, side ? k * 0.5 : k * 2, 5.6, () => {
          box(c, -1.5, 1.4 - lift * 0.4, 3, 2.8 - lift * 0.6, 0.8, R.black);
          c.fillStyle = R.black; c.beginPath(); c.ellipse(side ? 0.8 : k * 0.2, 4 - lift, 2, 1.1, 0, 0, TAU); c.fill();
          box(c, -1.5, 1.4 - lift * 0.4, 3, 0.6, 0.3, '#4a3c50');
        }, { turn: side ? s * k * 0.8 : 0 });
      }
    }
    // Belt and buckle (the shirt keeps showing above and below).
    const wide = side ? 3.5 : 4.4;
    box(c, -wide + 0.6, 4, wide * 2 - 1.2, 1.1, 0.3, R.black);
    if (!back) { const bx = side ? 1.4 : 0; box(c, bx - 0.8, 3.8, 1.6, 1.5, 0.3, R.gold); box(c, bx - 0.35, 4.2, 0.7, 0.7, 0.15, R.black); }
    // The bandana over the head.
    const flutter = Math.sin(t / (walking ? 110 : 420)) * 0.25;
    const hx = side ? 0.2 : 0;
    c.fillStyle = down(c, -11, -7, '#d8483a', R.red);
    c.beginPath(); c.moveTo(hx - 5.6, -7); c.quadraticCurveTo(hx - 5.4, -11.2, hx, -11.2); c.quadraticCurveTo(hx + 5.4, -11.2, hx + 5.6, -7); c.quadraticCurveTo(hx, -8.6, hx - 5.6, -7); c.fill();
    for (const [dx, dy] of [[-3, -9], [0, -10.2], [2.8, -8.8], [-1.2, -8.4], [1.6, -9.9], [4.2, -7.8], [-4.4, -7.8]]) oval(c, hx + dx, dy, 0.42, 0.38, R.white);
    const kx = back ? 0 : side ? -5 : 5.2;
    at(c, kx, back ? -7.6 : -7.4, () => {
      oval(c, 0, 0, 1.1, 0.9, '#a52f24');
      for (const [turn, long] of [[0.5, 3], [1.1, 2.6]]) at(c, 0, 0.2, () => { c.fillStyle = R.red; c.beginPath(); c.moveTo(-0.5, 0); c.quadraticCurveTo(0.2, long * 0.6, 0, long); c.lineTo(0.9, long * 0.9); c.quadraticCurveTo(0.9, long * 0.4, 0.5, 0); c.fill(); }, { turn: (side || back ? -turn : turn) * 0.6 + flutter });
    });
  }

  /** The captain's red sash and wide belt. */
  function sash(c, { side, back }) {
    c.save();
    c.beginPath();
    if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    if (!side) { c.fillStyle = down(c, 2, 12, '#d0453a', '#a8322a'); c.beginPath(); c.moveTo(back ? 7 : -7, 2); c.lineTo(back ? 3.6 : -3.6, 2); c.lineTo(back ? -7 : 7, 9.4); c.lineTo(back ? -7 : 7, 12); c.fill(); }
    box(c, -8, 8.2, 16, 2, 0, R.black);
    if (!back) { const bx = side ? 2.4 : 0; box(c, bx - 1.3, 7.9, 2.6, 2.6, 0.5, R.gold); box(c, bx - 0.6, 8.6, 1.2, 1.2, 0.3, R.black); }
    c.restore();
  }

  /** The captain's tricorn with its skull, an eyepatch, a gold earring. */
  function tricorn(c, { side, back, mode, t }) {
    const sleep = mode === 'sleep';
    if (side) {
      // Profile: eyepatch on the visible eye, its strap, the hat seen from the side.
      line(c, 'M-4.6 4.2L3.4 3.8', R.black, 0.6);
      oval(c, 3.2, 4.9, 1.5, 1.4, R.black);
      c.fillStyle = down(c, -6, 1, '#3a3040', R.black);
      c.beginPath(); c.moveTo(-4.4, 0.6); c.quadraticCurveTo(-4.2, -5.2, 0.4, -5.4); c.quadraticCurveTo(4.6, -5.2, 4.8, 0.6); c.fill();
      c.fillStyle = R.black;
      c.beginPath(); c.moveTo(-7.6, -3.2); c.quadraticCurveTo(-6.4, 0.6, 0.4, 1.4); c.quadraticCurveTo(6.8, 0.8, 8.2, -2.4); c.quadraticCurveTo(6.2, -0.8, 0.4, -0.6); c.quadraticCurveTo(-5.6, -0.8, -7.6, -3.2); c.fill();
      line(c, 'M-7.6 -3.2Q-6.4 .6 .4 1.4Q6.8 .8 8.2 -2.4', R.gold, 0.5);
      return;
    }
    if (!back) {
      oval(c, 10, 11.8, 0.9, 0.9, R.gold); oval(c, 10, 11.8, 0.4, 0.4, '#7a8aa8');
      line(c, 'M-6.2 4.6L6.4 3', R.black, 0.6);
      if (!sleep) oval(c, -2.9, 5.9, 1.8, 1.6, R.black); else oval(c, -2.9, 5.8, 1.8, 1.4, R.black);
    } else line(c, 'M-6.4 4.4Q0 5.4 6.4 4.4', R.black, 0.6);
    // The hat: a crown, the brim turned up on both sides, a point in front.
    c.fillStyle = down(c, -6, 2, '#3a3040', R.black);
    c.beginPath(); c.moveTo(-5, 0); c.quadraticCurveTo(-5, -5.8, 0, -6); c.quadraticCurveTo(5, -5.8, 5, 0); c.fill();
    c.fillStyle = R.black;
    c.beginPath(); c.moveTo(-10, -2.4); c.quadraticCurveTo(-8.6, 0.6, -4, 0.8); c.quadraticCurveTo(-1.6, 1, 0, back ? 1 : 2.6); c.quadraticCurveTo(1.6, 1, 4, 0.8); c.quadraticCurveTo(8.6, 0.6, 10, -2.4); c.quadraticCurveTo(8.4, -0.8, 5, -1.6); c.quadraticCurveTo(0, -0.6, -5, -1.6); c.quadraticCurveTo(-8.4, -0.8, -10, -2.4); c.fill();
    line(c, `M-10 -2.4Q-8.6 .6 -4 .8Q-1.6 1 0 ${back ? 1 : 2.6}Q1.6 1 4 .8Q8.6 .6 10 -2.4`, R.gold, 0.55);
    if (back) return;
    // The skull and crossbones.
    line(c, 'M-1.8 -1.6L1.8 -.2M1.8 -1.6L-1.8 -.2', R.white, 0.45);
    oval(c, 0, -2.8, 1.3, 1.2, R.white); box(c, -0.7, -2, 1.4, 0.8, 0.3, R.white);
    oval(c, -0.45, -2.9, 0.3, 0.32, R.black); oval(c, 0.45, -2.9, 0.3, 0.32, R.black);
  }

  // ---------------------------------------------------------------------------------- the parrot

  /** The parrot's folded paper hat; (0, 0) at the middle of its brim. */
  function paperHat(c) {
    c.fillStyle = down(c, -6, 0, '#fbf7ea', '#e2dcc6');
    c.beginPath(); c.moveTo(-4.8, 0.2); c.lineTo(-3.4, -3.4); c.quadraticCurveTo(0, -6.6, 0.4, -6.6); c.quadraticCurveTo(0.8, -6.6, 3.6, -3.4); c.lineTo(4.8, 0.2); c.closePath(); c.fill();
    shape(c, 'M.4 -6.6Q.8 -6.6 3.6 -3.4L4.8 .2H1.6z', 'rgba(140,130,100,0.18)');
    box(c, -5.2, -1.4, 10.4, 1.8, 0.4, '#efe9d6'); box(c, -5.2, 0, 10.4, 0.45, 0.2, '#c9c4b0');
    line(c, 'M-2 -3.6L0 -1.6L2 -3.6', 'rgba(140,130,100,0.35)', 0.3);
  }

  /** A parrot's wing, hanging from (0, 0). */
  function wing(c, color = R.blue) {
    c.fillStyle = down(c, 0, 6, color, R.blueDark);
    c.beginPath(); c.moveTo(-1.2, 0); c.quadraticCurveTo(1.6, 0, 1.4, 3); c.quadraticCurveTo(1, 5.6, 0, 6.6); c.quadraticCurveTo(-1.6, 4.8, -1.6, 1.4); c.closePath(); c.fill();
    box(c, -1.4, -0.2, 2.8, 1.3, 0.6, R.parrotRed);
    line(c, 'M-.4 2.6Q0 4.6 0 6', 'rgba(20,40,90,0.4)', 0.3);
  }

  /** The ship's parrot that takes Willy's place: hops along, flaps its wings, wears his paper hat folded. */
  function parrot(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, angry = false, carrying = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const hop = walking ? Math.abs(Math.sin((t / 320) * Math.PI)) * 1.4 : 0;
    const sink = asleep ? 0.6 + Math.sin(t / 1600) * 0.5 : 0;
    const flap = angry ? 0.7 + Math.sin(t / 50) * 0.5 : party ? 1.6 + Math.sin(t / 120) * 0.4 : walking ? hop * 0.6 : asleep ? 0 : Math.sin(t / 900) * 0.05;
    if (!seated) shadow(c, x, y + 10.2, 6.4, 2);
    at(c, x, y, () => {
      // Legs, from the body down to the deck (they stretch as it hops; angry, it stamps).
      if (!seated) {
        for (const k of side ? [-0.6, 0.9] : [-1.5, 1.5]) {
          const stamp = angry ? Math.max(0, Math.sin(t / 60 + (k > 0 ? Math.PI : 0))) * 1.6 : 0;
          const foot = 10 - stamp;
          line(c, `M${k} ${6.6 - hop}L${k} ${foot}`, R.leg, 0.8);
          line(c, side ? `M${k - 0.6} ${foot}h2.2` : `M${k - 1.1} ${foot}l1.1 -.4l1.1 .4`, R.leg, 0.7);
        }
      }
      at(c, 0, -hop + sink, () => {
        // The tail.
        const tailTurn = side ? 0.7 : 0;
        at(c, side ? -1.8 : 0, 5.6, () => {
          c.fillStyle = down(c, 0, 6, R.blue, R.blueDark);
          c.beginPath(); c.moveTo(-1.3, 0); c.lineTo(1.3, 0); c.lineTo(0.8, 5.4); c.quadraticCurveTo(0, 6.4, -0.8, 5.4); c.closePath(); c.fill();
          c.fillStyle = R.yellow; c.beginPath(); c.moveTo(-0.6, 4.6); c.lineTo(0.6, 4.6); c.quadraticCurveTo(0, 7, -0.6, 4.6); c.fill();
        }, { turn: tailTurn + (walking ? Math.sin(t / 160) * 0.1 : 0) });
        // Body and belly.
        c.fillStyle = down(c, -0.6, 7.6, '#58d066', R.greenDark);
        c.beginPath(); c.ellipse(side ? 0.2 : 0, 3.6, side ? 3.4 : 4, 4, 0, 0, TAU); c.fill();
        if (!back) { c.fillStyle = down(c, 1, 7, '#fbe070', '#e8b82a'); c.beginPath(); c.ellipse(side ? 1.6 : 0, 4.4, side ? 1.6 : 2.5, 2.9, 0, 0, TAU); c.fill(); }
        // Wings: a side wing, or both.
        if (side) at(c, -0.6, 1, () => wing(c), { turn: carrying ? -1.6 : -flap * 1.2 + 0.1 });
        else for (const k of [-1, 1]) at(c, k * 3.6, 1, () => wing(c), { flip: k < 0, turn: -k * flap * 1.2 - k * 0.1 });
        // The head.
        const hx = side ? 0.8 : 0;
        c.fillStyle = down(c, -8, 0, '#f06a6e', R.parrotRed);
        c.beginPath(); c.ellipse(hx, -3.6, side ? 3.9 : 4.2, 4.1, 0, 0, TAU); c.fill();
        if (!back) {
          const eyes = side ? [2.4] : [-1.8, 1.8];
          for (const ex of eyes) {
            oval(c, ex, -4.2, 1.4, 1.5, '#ffffff');
            if (asleep) line(c, `M${ex - 0.8} -4q.8 .6 1.6 0`, V.C.eye, 0.45);
            else if (V.blinks(t, 9)) line(c, `M${ex - 0.8} -4.2h1.6`, V.C.eye, 0.45);
            else { oval(c, ex + (side ? 0.3 : 0), -4, 0.6, 0.75, V.C.eye); oval(c, ex + 0.2, -4.4, 0.22, 0.22, '#fff'); }
          }
          if (angry) line(c, side ? 'M1.2 -6.2L3.6 -5.6' : 'M-3.2 -6.2L-.8 -5.4M3.2 -6.2L.8 -5.4', R.parrotDark, 0.6);
          // The hooked beak.
          if (side) { c.fillStyle = R.beak; c.beginPath(); c.moveTo(3.4, -3.6); c.quadraticCurveTo(6.6, -3.8, 6, -1); c.quadraticCurveTo(5.2, -1.6, 3.6, -1.4); c.closePath(); c.fill(); oval(c, 5.8, -1.2, 0.5, 0.4, R.black); }
          else { c.fillStyle = R.beak; c.beginPath(); c.moveTo(-1.3, -2.8); c.quadraticCurveTo(0, -3.6, 1.3, -2.8); c.quadraticCurveTo(1, -0.6, 0, 0.2); c.quadraticCurveTo(-1, -0.6, -1.3, -2.8); c.fill(); oval(c, 0, -0.1, 0.4, 0.4, R.black); line(c, 'M-.8 -1.8Q0 -1.4 .8 -1.8', 'rgba(120,100,60,0.5)', 0.3); }
          if (party && !side) oval(c, 0, -0.6, 0.6, 0.4, '#7a2414');
        }
        at(c, side ? 0.4 : 0, -7.2, () => paperHat(c), { turn: asleep ? 0.2 : Math.sin(t / 500) * 0.08 + (walking ? hop * 0.04 : 0) });
        // The coffee tray, on its raised wing.
        if (carrying && side) { oval(c, 5.4, -0.2, 3.2, 0.8, '#8f5a30'); at(c, 4, -3.2, () => V.coffeeCup(c, 0, 0, t)); }
      });
    }, { flip: dir === 'left' });
  }

  /** The parrot fallen on its back, feet kicking in the air, feathers on the deck, its hat rolled away. */
  function parrotFallen(c, x, y, dir, t) {
    shadow(c, x + 2, y + 10, 14, 3);
    at(c, x, y, () => {
      // Feathers on the deck.
      for (const [fx, fy, color, turn] of [[-3, 10.2, R.blue, 0.4], [4, 10.6, R.parrotRed, -0.6], [9, 9.6, R.green, 1.2]]) at(c, fx, fy, () => { oval(c, 0, 0, 1.4, 0.5, color); line(c, 'M-1.4 0H1.4', 'rgba(0,0,0,0.25)', 0.2); }, { turn });
      // Tail, body, feet in the air.
      at(c, -8, 6.6, () => { c.fillStyle = R.blue; c.beginPath(); c.moveTo(0, -1.2); c.lineTo(0, 1.2); c.lineTo(-5, 0.6); c.quadraticCurveTo(-6, 0, -5, -0.6); c.closePath(); c.fill(); oval(c, -5.2, 0, 1, 0.6, R.yellow); });
      for (const [k, phase] of [[-3.4, 0], [-0.6, Math.PI]]) {
        const kick = Math.sin(t / 180 + phase) * 0.8;
        line(c, `M${k} 4L${k + kick * 0.5} 0.8`, R.leg, 0.8);
        line(c, `M${k + kick * 0.5 - 0.9} 0.6l.9 .5l.9 -.5`, R.leg, 0.6);
      }
      c.fillStyle = down(c, 3, 10, '#58d066', R.greenDark); c.beginPath(); c.ellipse(-2, 6.6, 5, 3.2, 0, 0, TAU); c.fill();
      c.fillStyle = '#f2c63a'; c.beginPath(); c.ellipse(-2, 5.6, 3.2, 1.6, 0, 0, TAU); c.fill();
      at(c, -2, 8.8, () => wing(c), { turn: 1.4 + Math.sin(t / 150) * 0.15 });
      // The head, dazed.
      c.fillStyle = R.parrotRed; c.beginPath(); c.ellipse(5.4, 6, 3.8, 3.6, 0, 0, TAU); c.fill();
      for (const ex of [4.2, 6.6]) { oval(c, ex, 5.2, 1.2, 1.2, '#ffffff'); line(c, `M${ex - 0.6} 4.6l1.2 1.2M${ex + 0.6} 4.6l-1.2 1.2`, V.C.eye, 0.4); }
      c.fillStyle = R.beak; c.beginPath(); c.moveTo(8.6, 5.4); c.quadraticCurveTo(11, 6, 9.8, 8); c.quadraticCurveTo(9.2, 7.2, 8.6, 7.4); c.closePath(); c.fill();
      // The hat, rolled away, rocking.
      at(c, 17, 8.4, () => paperHat(c), { turn: 1.2 + Math.sin(t / 200) * 0.15, scale: 0.85 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('pirate', {
    floor, wall, sun, rug, aquarium, lamps: [60, 120, 200, 262], lamp, plant, chair, desk, envelope: tankard, glow: '70,110,130',
    wear: {
      goldfish: { over: sailor, hat: true },
      elephant: { body: sash, head: tricorn },
      dunce: { draw: parrot, drawFallen: parrotFallen, cap: paperHat },
    },
  });
}());

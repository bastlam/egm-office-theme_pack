// EGM Office theme pack: the « steampunk » room (themes/steampunk.js) drawn with smooth vector shapes: an inventor's steam workshop.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    brick: '#7a3328', brickDark: '#5f261e', brickLight: '#934539', mortar: '#4a1d18',
    brass: '#c9a043', brassLight: '#f0d27a', brassDark: '#8a6a22',
    copper: '#b8673a', copperLight: '#e08f5a', copperDark: '#7f4224',
    iron: '#4b4f57', ironDark: '#30333a', ironLight: '#717781', rivet: '#b4b8bf',
    oak: '#7d4e2a', oakTop: '#a06a3a', oakLight: '#bf8a52', oakDark: '#55331a',
    oil: '#3a2e26', runner: '#6a2232', runnerDark: '#4e1824', rugRed: '#7a2534', rugDark: '#561a26', rugTeal: '#2f6f6a', fringe: '#d9c79a',
    city: '#6c5a52', cityNight: '#1f1820', smoke: '#9d958c', window: '#ffcf6b', airship: '#b8a88a', airshipNight: '#3d3749', gondola: '#5a3d24',
    amber: '#ffb347', amberHot: '#ffe39a', amberOff: '#6b4a2a', gaugeFace: '#efe6cf', needle: '#b0281e', valve: '#a8322a',
    water: '#4f9aa0', waterDeep: '#3a7c84', glassTop: '#bfe0dc', foam: '#e3f4f2', steam: '#e6e2da',
    fern: '#4f8a3a', fernDark: '#35652a', fernLight: '#79b25a', blueprint: '#3a5f8f', blueprintLine: '#9fc0e8', bulbOff: '#5c564c', filament: '#fff4d0',
    hat: '#2a2228', hatLight: '#4a3f48', band: '#6b3a24', lens: '#7fd0d6', waist: '#5b2a4a', waistDark: '#3f1c33', chain: '#f0d27a',
    leather: '#6b3a24', leatherDark: '#4a2616', cap: '#5b4a3a', capDark: '#3e3228', blade: '#c23a2e', scarf: '#2f6f6a',
  };
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  const mix = (a, b, k) => {
    const p = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return `#${x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
  };

  /** A gear around (0, 0): `teeth` teeth, radius r, a darker inner ring with spokes, a hub. */
  function gear(c, r, [body, dark, light], teeth = 8, turn = 0) {
    c.save();
    c.rotate(turn);
    c.fillStyle = body; c.beginPath();
    for (let k = 0; k < teeth; k += 1) {
      const a = (k * TAU) / teeth, w = Math.PI / teeth * 0.55;
      c.moveTo(Math.cos(a - w) * r * 0.9, Math.sin(a - w) * r * 0.9);
      c.lineTo(Math.cos(a - w * 0.7) * (r + 1.4), Math.sin(a - w * 0.7) * (r + 1.4));
      c.lineTo(Math.cos(a + w * 0.7) * (r + 1.4), Math.sin(a + w * 0.7) * (r + 1.4));
      c.lineTo(Math.cos(a + w) * r * 0.9, Math.sin(a + w) * r * 0.9);
      c.closePath();
    }
    c.fill();
    c.fillStyle = body; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
    if (r >= 4) {
      c.fillStyle = dark; c.beginPath(); c.arc(0, 0, r - 2, 0, TAU); c.fill();
      c.strokeStyle = body; c.lineWidth = Math.max(0.8, r * 0.2); c.beginPath();
      for (let k = 0; k < 4; k += 1) { const a = (k * TAU) / 4 + 0.4; c.moveTo(0, 0); c.lineTo(Math.cos(a) * (r - 1.6), Math.sin(a) * (r - 1.6)); }
      c.stroke();
    }
    oval(c, 0, 0, Math.max(1, r * 0.28), Math.max(1, r * 0.28), light); oval(c, 0, 0, Math.max(0.5, r * 0.13), Math.max(0.5, r * 0.13), dark);
    c.restore();
    c.strokeStyle = 'rgba(255,240,200,0.35)'; c.lineWidth = 0.5; c.beginPath(); c.arc(0, 0, r - 0.4, -2.6, -1.2); c.stroke();
  }
  const BRASS = [K.brass, K.brassDark, K.brassLight], COPPER = [K.copper, K.copperDark, K.copperLight], IRON = [K.iron, K.ironDark, K.ironLight];

  /** A small round pressure gauge, radius r, its needle at `angle` (radians from straight up). */
  function gauge(c, cx, cy, r, angle) {
    oval(c, cx, cy + 0.3, r + 0.4, r + 0.4, 'rgba(30,10,8,0.35)');
    oval(c, cx, cy, r, r, K.brassDark); oval(c, cx, cy, r - 0.7, r - 0.7, K.gaugeFace);
    c.strokeStyle = K.needle; c.lineWidth = 0.45; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(angle) * (r - 1), cy - Math.cos(angle) * (r - 1)); c.stroke();
    oval(c, cx, cy, 0.4, 0.4, K.ironDark);
    oval(c, cx - r * 0.35, cy - r * 0.4, r * 0.3, r * 0.15, 'rgba(255,255,255,0.6)', -0.5);
  }

  // ------------------------------------------------------------------------------------- the room

  /** Worn floorboards, faint; oil stains, dropped cogs, a brass-edged runner, the riveted iron door. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#88694c', '#7a5d42');
    c.fillRect(0, top, w, h - top);
    for (let y = top, row = 0; y < h; y += 7, row += 1) {
      const shift = (row % 3) * 17;
      for (let x = -shift; x < w; x += 48) {
        const r = pick(x + 50, y + 7);
        c.fillStyle = r % 3 === 0 ? 'rgba(60,40,24,0.08)' : `rgba(255,220,170,${(r % 4) * 0.012})`; c.fillRect(x, y, 48, 7);
        c.fillStyle = 'rgba(70,48,30,0.3)'; c.fillRect(x + 47.6, y, 0.4, 7);
        if (r % 2) { oval(c, x + 2, y + 3.5, 0.35, 0.35, 'rgba(50,36,26,0.5)'); oval(c, x + 45.6, y + 3.5, 0.35, 0.35, 'rgba(50,36,26,0.5)'); }
      }
      c.fillStyle = 'rgba(70,48,30,0.3)'; c.fillRect(0, y + 6.6, w, 0.4);
    }
    c.fillStyle = down(c, top, top + 8, 'rgba(40,24,16,0.4)', 'rgba(40,24,16,0)'); c.fillRect(0, top, w, 8);
    // Oil stains with a bluish sheen, a few dropped cogs and bolts.
    for (const [ox, oy] of [[22, 92], [286, 120], [96, 168], [238, 82]]) {
      c.fillStyle = 'rgba(58,46,38,0.75)'; c.beginPath(); c.ellipse(ox + 3.5, oy + 1.6, 4, 2.2, 0, 0, TAU); c.ellipse(ox + 6.4, oy + 2.6, 1.6, 1, 0, 0, TAU); c.fill();
      oval(c, ox + 2.4, oy + 1, 1.6, 0.5, 'rgba(110,140,180,0.45)');
    }
    for (const [cx, cy] of [[78, 132], [190, 120], [252, 166], [30, 140]]) at(c, cx + 1.5, cy + 1.5, () => gear(c, 1.6, IRON, 6, cx));
    for (const [bx, by] of [[130, 118], [184, 160], [64, 96]]) box(c, bx, by, 2, 0.9, 0.4, K.rivet);
    // The runner, down to the door.
    const x0 = w / 2 - 12, y0 = top + 38;
    box(c, x0, y0, 24, h - y0, 0, K.runner);
    box(c, x0 + 3, y0, 18, h - y0, 0, K.runnerDark); box(c, x0 + 4, y0, 16, h - y0, 0, K.runner);
    box(c, x0, y0, 1, h - y0, 0, K.brass); box(c, x0 + 23, y0, 1, h - y0, 0, K.brass);
    for (let y = y0 + 5; y < h - 10; y += 12) { at(c, x0 + 12, y + 1, () => { shape(c, 'M0 -2.4L2.4 0L0 2.4L-2.4 0z', K.brass); oval(c, 0, 0, 1, 1, K.rugTeal); }); }
    // The heavy riveted iron door at the bottom edge: a round porthole and a wheel handle.
    box(c, 145, h - 13.4, 30, 15, 1.6, K.ironDark);
    c.fillStyle = down(c, h - 11, h, K.ironLight, K.iron); c.beginPath(); c.roundRect(148, h - 10.6, 24, 12, 1); c.fill();
    for (let i = 0; i < 6; i += 1) oval(c, 150 + i * 4, h - 9.2, 0.5, 0.5, K.rivet);
    for (const hy of [h - 8, h - 3]) box(c, 146.4, hy, 2.6, 2, 0.6, K.ironLight);
    oval(c, 156, h - 4.8, 3.6, 3.6, K.brass);
    c.fillStyle = down(c, h - 8, h - 2, K.glassTop, K.water); c.beginPath(); c.ellipse(156, h - 4.8, 2.6, 2.6, 0, 0, TAU); c.fill();
    oval(c, 155, h - 5.8, 0.8, 0.5, K.foam, -0.5);
    c.strokeStyle = K.valve; c.lineWidth = 0.8; c.beginPath(); c.arc(166.5, h - 4.8, 2.6, 0, TAU); c.stroke();
    line(c, `M163.9 ${h - 4.8}h5.2M166.5 ${h - 7.4}v5.2`, K.brassDark, 0.6); oval(c, 166.5, h - 4.8, 0.7, 0.7, K.brassLight);
  }

  /** A gas sconce: a brass bracket, a glass chimney with its flame; its halo grows at night. */
  function sconce(c, x, night) {
    soft(c, x + 0.5, 13, night ? 10 : 7, night ? 9 : 7, '255,179,71', night ? 0.45 : 0.25);
    box(c, x - 2.4, 8.6, 5.8, 1.2, 0.5, K.brassDark);
    c.fillStyle = 'rgba(191,224,220,0.7)'; c.beginPath(); c.moveTo(x - 1.4, 9.6); c.quadraticCurveTo(x - 2.4, 12.6, x - 1.2, 15); c.lineTo(x + 2.2, 15); c.quadraticCurveTo(x + 3.4, 12.6, x + 2.4, 9.6); c.fill();
    oval(c, x + 0.5, 12.8, 0.9, 1.5, night ? K.amberHot : K.amber);
    box(c, x - 1.6, 15, 4.2, 1.2, 0.5, K.brass); line(c, `M${x + 0.5} 16V19`, K.brassDark, 0.9); box(c, x - 1.4, 18.8, 3.8, 1.4, 0.6, K.brass);
  }

  function wall(c, w, height, night) {
    const dim = (col) => (night ? mix(col, '#0f0b16', 0.5) : col);
    c.fillStyle = down(c, 0, 34, dim(K.brickLight), dim(K.brick)); c.fillRect(0, 0, w, 34);
    for (let y = 0; y < 34; y += 4) {
      for (let x = (y / 4) % 2 ? -5 : 0; x < w; x += 10) {
        const r = pick(x + 9, y + 21);
        box(c, x + 0.5, y + 0.3, 9.2, 3.3, 0.6, dim(r % 4 === 0 ? K.brickDark : r % 7 === 0 ? K.brickLight : K.brick));
        box(c, x + 1, y + 0.5, 8, 0.5, 0.25, night ? 'rgba(255,200,170,0.05)' : 'rgba(255,200,170,0.12)');
      }
    }
    c.fillStyle = dim(K.mortar);
    for (let y = 3.6; y < 34; y += 4) c.fillRect(0, y, w, 0.4);
    // Oak wainscot along the bottom, a brass rail on top.
    c.fillStyle = down(c, 34, height, dim(K.oak), dim(K.oakDark)); c.fillRect(0, 34, w, height - 34);
    for (let x = 0; x < w; x += 20) box(c, x + 2, 35.8, 16, 3, 0.6, 'rgba(255,220,170,0.08)');
    box(c, 0, 33.6, w, 1.1, 0.4, K.brassDark); box(c, 0, 33.6, w, 0.4, 0, K.brass);
    // Pipes: brass along the top, copper along the bottom, flanges, two risers.
    c.fillStyle = down(c, 2, 5, K.brassLight, K.brassDark); c.fillRect(0, 2, w, 3);
    c.fillStyle = down(c, 30.8, 33, K.copperLight, K.copperDark); c.fillRect(0, 30.8, w, 2.2);
    for (let x = 14; x < w; x += 48) { box(c, x, 1, 2.2, 5, 0.6, K.brassDark); box(c, x + 20, 30, 2.2, 3.8, 0.6, K.copperDark); }
    box(c, 126, 5, 2.2, 26, 0, K.copper); box(c, 126.2, 5, 0.6, 26, 0, K.copperLight);
    box(c, 186, 5, 2.2, 26, 0, K.brass); box(c, 187.4, 5, 0.6, 26, 0, K.brassDark);
    // A red valve wheel on the left riser, gauges on stubs.
    c.strokeStyle = K.valve; c.lineWidth = 1; c.beginPath(); c.arc(127.1, 14, 3, 0, TAU); c.stroke();
    line(c, 'M124.1 14h6M127.1 11v6', K.valve, 0.7); oval(c, 127.1, 14, 1, 1, K.brassLight);
    box(c, 128, 21.6, 3, 1, 0.4, K.copper); gauge(c, 134, 22, 3, 1.2);
    box(c, 188, 13.6, 4, 1, 0.4, K.brass); gauge(c, 195, 14, 3, -1.1);
    box(c, 54.6, 5, 3, 3, 0.6, K.copper); box(c, 54, 5, 4.2, 1, 0.4, K.copperDark);

    // Gears on the left and on the right, meshing.
    at(c, 24, 18, () => gear(c, 9.6, BRASS, 12, 0.1));
    at(c, 40, 9, () => gear(c, 5.6, COPPER, 8, 0.3));
    at(c, 38, 28, () => gear(c, 4.6, IRON, 8, 0));
    at(c, 284, 17, () => gear(c, 8.6, BRASS, 12, 0.2));
    at(c, 298, 28, () => gear(c, 4.6, COPPER, 8, 0.1));
    at(c, 296, 7, () => gear(c, 3.6, IRON, 7, 0));

    // The arched window: sky, stars, chimneys and their smoke, the airship, the iron frame.
    const WX = 82, WW = 26;
    const arch = new Path2D(`M${WX + 2} 30V12Q${WX + 2} 7 ${WX + 13} 7Q${WX + 24} 7 ${WX + 24} 12V30z`);
    c.lineWidth = 2.6; c.strokeStyle = K.ironDark; c.stroke(arch);
    c.save(); c.clip(arch);
    c.fillStyle = night ? down(c, 7, 30, '#120f26', '#2a2240') : down(c, 7, 30, '#a9b9c2', '#e8cf96'); c.fillRect(WX, 6, WW, 25);
    if (night) for (let i = 0; i < 9; i += 1) oval(c, WX + 3 + pick(i, 7) % (WW - 6), 8.4 + pick(i, 9) % 9, 0.3, 0.3, '#fff6d8');
    const city = night ? K.cityNight : K.city;
    for (const [dx, tp, bw] of [[2, 23, 5], [7, 20, 4], [11, 24, 6], [17, 21, 5], [21, 25, 3]]) box(c, WX + dx, tp, bw, 31 - tp, [0.4, 0.4, 0, 0], city);
    for (const [dx, tp] of [[4, 17], [9, 15], [19, 16]]) {
      box(c, WX + dx - 0.2, tp, 1.4, 7, 0, city); box(c, WX + dx - 0.8, tp, 2.6, 0.9, 0.3, city);
      const sm = night ? 'rgba(157,149,140,0.25)' : 'rgba(157,149,140,0.7)';
      oval(c, WX + dx + 1.4, tp - 1.6, 1.4, 0.9, sm); oval(c, WX + dx + 2.8, tp - 3.4, 1.8, 1.1, sm);
    }
    if (night) for (let i = 0; i < 6; i += 1) box(c, WX + 3 + pick(i, 31) % 20, 22 + pick(i, 37) % 7, 0.8, 0.8, 0.2, K.window);
    // The airship.
    c.fillStyle = night ? K.airshipNight : down(c, 10.4, 15, '#d2c4a4', K.airship); c.beginPath(); c.ellipse(WX + 19.5, 12.8, 4.8, 2, 0, 0, TAU); c.fill();
    shape(c, `M${WX + 24} 12.8l1.6 -1.8v3.6z`, night ? K.airshipNight : K.airship);
    box(c, WX + 16, 12, 7, 0.5, 0.25, night ? 'rgba(240,210,122,0.25)' : 'rgba(240,210,122,0.8)');
    line(c, `M${WX + 18} 14.6l.4 1.2M${WX + 21} 14.6l-.4 1.2`, K.gondola, 0.3);
    box(c, WX + 17.4, 15.6, 4.4, 1.2, 0.4, K.gondola); box(c, WX + 18.8, 15.8, 1.6, 0.6, 0.2, night ? K.window : K.oakLight);
    c.restore();
    box(c, WX + 12.4, 7, 1.2, 23, 0, K.ironDark); box(c, WX + 2, 19.6, WW - 4, 1, 0, K.ironDark);
    if (!night) shape(c, `M${WX + 4} 12l3 -3l-3 12h-1z`, 'rgba(255,255,255,0.18)');
    c.fillStyle = down(c, 30, 32.4, K.oakLight, K.oakDark); c.beginPath(); c.roundRect(WX - 2, 30, WW + 4, 2.4, 0.6); c.fill();

    // A pegboard of tools, a blueprint pinned on it.
    box(c, 212, 9, 34, 16, 1, K.oakDark); c.fillStyle = down(c, 10, 24, K.oakTop, K.oak); c.beginPath(); c.roundRect(213, 10, 32, 14, 0.6); c.fill();
    for (let px = 215; px < 244; px += 4) for (const py of [12, 17, 22]) oval(c, px + 0.5, py, 0.3, 0.3, K.oakDark);
    // A spanner, a hammer, a screwdriver, pliers, the blueprint.
    line(c, 'M217.5 13.4V20.6', K.ironLight, 1); c.strokeStyle = K.ironLight; c.lineWidth = 0.9; c.beginPath(); c.arc(217.5, 12.4, 1.3, 0.4, Math.PI * 2 - 0.4 + Math.PI); c.stroke();
    box(c, 221.6, 11, 5.4, 2, 0.5, K.iron); line(c, 'M224.3 13V21', K.oakLight, 1);
    line(c, 'M230.5 11V18.6', K.brass, 0.6); box(c, 229.4, 18.4, 2.2, 3, 0.8, K.brassDark);
    line(c, 'M235.4 11.2L234.6 15.8M236.2 11.2L237 15.8', K.ironLight, 0.6); box(c, 233.6, 15.8, 1.6, 5, 0.6, K.valve); box(c, 236.4, 15.8, 1.6, 5, 0.6, K.valve);
    at(c, 241.5, 14.5, () => { box(c, -2.5, -3.5, 5, 7, 0.3, K.blueprint); line(c, 'M-1.6 -1.6h3M-1.6 0h2M-1.6 1.6h2.6', K.blueprintLine, 0.35); c.strokeStyle = K.blueprintLine; c.lineWidth = 0.3; c.beginPath(); c.arc(0.6, 1.8, 0.9, 0, TAU); c.stroke(); oval(c, 0, -3.3, 0.5, 0.5, K.needle); }, { turn: 0.04 });

    sconce(c, 70, night); sconce(c, 254, night);
  }

  /** The oriental carpet: a brass border, fringes, teal and red bands, a gear in the middle. */
  function rug(c, x, y, w, h) {
    box(c, x - 5.4, y - 1, w + 12, h + 4, 1.4, 'rgba(30,14,10,0.3)');
    c.strokeStyle = K.fringe; c.lineWidth = 0.4;
    c.beginPath(); for (let i = 0; i < h + 2; i += 1.2) { c.moveTo(x - 6, y - 1 + i); c.lineTo(x - 7.6, y - 1 + i); c.moveTo(x + w + 6, y - 1 + i); c.lineTo(x + w + 7.6, y - 1 + i); } c.stroke();
    box(c, x - 6, y - 2, w + 12, h + 4, 1.2, K.brass);
    box(c, x - 5, y - 1, w + 10, h + 2, 0.8, K.rugDark);
    c.fillStyle = down(c, y, y + h, '#86303f', K.rugRed); c.beginPath(); c.roundRect(x - 2.6, y + 1.4, w + 5.2, h - 2.8, 0.6); c.fill();
    for (let i = -2; i < w + 2; i += 4) { at(c, x + i + 1, y + 0.2, () => shape(c, 'M0 -.7L.9 0L0 .7L-.9 0z', K.rugTeal)); at(c, x + i + 1, y + h - 0.2, () => shape(c, 'M0 -.7L.9 0L0 .7L-.9 0z', K.rugTeal)); }
    c.strokeStyle = 'rgba(240,210,122,0.5)'; c.lineWidth = 0.4; c.beginPath(); c.roundRect(x - 1.4, y + 2.6, w + 2.8, h - 5.2, 0.6); c.stroke();
    for (const [cx, cy] of [[x + 4, y + 5.4], [x + w - 4, y + 5.4], [x + 4, y + h - 5.4], [x + w - 4, y + h - 5.4]]) at(c, cx, cy, () => { shape(c, 'M0 -2L2 0L0 2L-2 0z', K.brass); oval(c, 0, 0, 0.7, 0.7, K.rugTeal); });
    at(c, x + w / 2, y + h / 2, () => gear(c, 6.4, [K.brass, K.rugTeal, K.brassLight], 10, 0.15));
  }

  /** A riveted brass tank: glass front with cage bars, a diving helmet, a bubbling feed pipe, a gauge, a puff of steam. */
  function aquarium(c, x, y, t) {
    // A puff of steam from the valve on top.
    const puff = (t / 1000) % 1;
    c.globalAlpha = 0.8 * (1 - puff);
    oval(c, x + 31 + puff * 1.5, y - 3 - puff * 4, 1.2 + puff * 1.4, 0.9 + puff, K.steam);
    c.globalAlpha = 1;
    box(c, x + 30, y - 2.4, 2.2, 2.6, 0.5, K.copper);
    box(c, x - 1.6, y - 1.6, 43.2, 23.2, 3.4, 'rgba(30,10,8,0.35)');
    c.fillStyle = down(c, y - 2, y + 22, K.brass, K.brassDark); c.beginPath(); c.roundRect(x - 1.6, y - 2, 43.2, 23.4, 3.4); c.fill();
    c.save(); c.beginPath(); c.roundRect(x + 1, y + 1.6, 38, 16.4, 2); c.clip();
    V.tank(c, x, y + 1.6, t, { tall: 16.4, water: ['#7fc0c2', K.waterDeep], sand: ['#4b4f57', '#5c6068'], stones: [K.copperLight, K.brass], weeds: [K.fernDark, K.fern], shine: 0.9 });
    // The diving helmet at the bottom.
    c.fillStyle = down(c, y + 10, y + 16, K.brassLight, K.brassDark); c.beginPath(); c.ellipse(x + 27, y + 13.4, 3.2, 2.9, 0, Math.PI, 0); c.lineTo(x + 30.2, y + 16); c.lineTo(x + 23.8, y + 16); c.closePath(); c.fill();
    oval(c, x + 27, y + 13.2, 1.4, 1.2, K.glassTop); box(c, x + 23.4, y + 15.6, 7.2, 1, 0.4, K.brassDark);
    // Bubbles rising from the feed pipe's mouth.
    for (let k = 0; k < 3; k += 1) {
      const up = ((t / 1100) + k / 3) % 1;
      oval(c, x + 35.4 + Math.sin(up * 8 + k) * 0.6, y + 12.6 - up * 9, 0.45 + up * 0.3, 0.45 + up * 0.3, 'rgba(227,244,242,0.9)');
    }
    c.restore();
    box(c, x + 36, y + 12.6, 8.4, 1.8, 0.8, K.copper); box(c, x + 36, y + 12.6, 8.4, 0.5, 0.25, K.copperLight);
    // Cage bars over the glass, rivets along the rims.
    box(c, x + 13, y + 1.6, 0.9, 16.4, 0.3, K.brassDark); box(c, x + 26, y + 1.6, 0.9, 8.6, 0.3, K.brassDark);
    for (let i = 0; i < 6; i += 1) { oval(c, x + 4.5 + i * 6, y - 0.4, 0.45, 0.45, K.rivet); oval(c, x + 4.5 + i * 6, y + 19.8, 0.45, 0.45, K.rivet); }
    // The gauge on the corner, its needle swinging.
    const step = [0, 1, 2, 1][Math.floor(t / 400) % 4];
    gauge(c, x + 4, y + 1.4, 3, -1 + step * 1);
  }

  /** A caged filament bulb on a brass pipe; it takes the stage colour and flickers softly. */
  function lamp(c, x, light, t = 0) {
    const flick = 0.85 + 0.15 * Math.sin(t / 110 + x * 0.7);
    V.lampGlow(c, x, 34, light && { color: light.color, strength: light.strength * flick });
    box(c, x - 0.5, 22, 1, 7, 0, K.brassDark); box(c, x - 1.6, 27.6, 3.2, 2.4, 0.6, K.brass);
    c.fillStyle = light ? light.color : K.bulbOff; c.beginPath(); c.moveTo(x - 1.4, 30); c.quadraticCurveTo(x - 3.2, 33, x - 1.6, 36); c.quadraticCurveTo(x, 37.6, x + 1.6, 36); c.quadraticCurveTo(x + 3.2, 33, x + 1.4, 30); c.fill();
    if (light) { c.globalAlpha = 0.6 * flick; oval(c, x, 33.6, 1.6, 2, '#fff8e8'); c.globalAlpha = 1; }
    line(c, `M${x - 0.6} 31v2.6q.6 1 1.2 0V31`, light ? K.filament : K.oakDark, 0.35);
    c.strokeStyle = K.iron; c.lineWidth = 0.45; c.beginPath();
    c.moveTo(x - 2.4, 30.2); c.quadraticCurveTo(x - 3.6, 33.4, x, 37.4); c.quadraticCurveTo(x + 3.6, 33.4, x + 2.4, 30.2);
    c.moveTo(x, 30); c.lineTo(x, 37.4); c.moveTo(x - 3, 33.4); c.lineTo(x + 3, 33.4); c.stroke();
  }

  /** A fern in a copper pot with a brass band. */
  function plant(c, x, y, t) {
    const sway = Math.sin(t / 1300 + x) * 0.05;
    shadow(c, x + 6, y + 19.6, 8, 2.4, 0.4);
    at(c, x + 6, y + 10.4, () => {
      for (const [turn, tall, col] of [[-1.15, 8, K.fernDark], [1.15, 8, K.fernDark], [-0.6, 10, K.fern], [0.6, 10, K.fern], [0, 11, K.fernLight]]) {
        at(c, 0, 0, () => {
          line(c, `M0 0Q.6 ${-tall / 2} 0 ${-tall}`, col, 0.6);
          for (let i = 1; i < 6; i += 1) { const py = -tall * i / 6, len = 2.2 * (1 - i / 7); oval(c, -len / 2, py, len / 2 + 0.2, 0.55, col, 0.5); oval(c, len / 2, py, len / 2 + 0.2, 0.55, col, -0.5); }
        }, { turn: turn + sway * (1 + Math.abs(turn)) });
      }
    });
    c.fillStyle = down(c, y + 11, y + 20, K.copperLight, K.copperDark);
    c.beginPath(); c.moveTo(x + 1.6, y + 11.6); c.lineTo(x + 10.4, y + 11.6); c.lineTo(x + 9.6, y + 19); c.quadraticCurveTo(x + 9.4, y + 20, x + 8.4, y + 20); c.lineTo(x + 3.6, y + 20); c.quadraticCurveTo(x + 2.6, y + 20, x + 2.4, y + 19); c.closePath(); c.fill();
    box(c, x + 1.8, y + 15, 8.4, 1.2, 0, K.brass);
    box(c, x + 0.4, y + 10, 11.2, 2.2, 1, K.copperDark); box(c, x + 1, y + 10.2, 10, 0.6, 0.3, K.copperLight);
    box(c, x + 3.2, y + 12.6, 0.8, 5.4, 0.4, 'rgba(255,220,180,0.35)');
  }

  /** A buttoned leather chair back with a brass rail, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.25);
    c.fillStyle = down(c, y - 17, y - 3, '#87492c', K.leatherDark); c.beginPath(); c.roundRect(x - 7, y - 16.4, 14, 14.4, [4.6, 4.6, 1.6, 1.6]); c.fill();
    for (const [bx, by] of [[-3, -12.6], [3, -12.6], [0, -10], [-3, -7.4], [3, -7.4]]) { oval(c, x + bx, y + by, 0.6, 0.6, K.brassLight); line(c, `M${x + bx} ${y + by}l-1.4 -1.4M${x + bx} ${y + by}l1.4 -1.4`, 'rgba(40,18,10,0.35)', 0.3); }
    box(c, x - 7.4, y - 16.8, 14.8, 1.4, 0.7, K.brass); box(c, x - 6, y - 16.6, 6, 0.4, 0.2, K.brassLight);
  }

  /** An oak workbench: a vice, a spanner, an enamel plate in the lens colour, and a brass contraption that runs while someone works. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.5);
    for (const k of [-1, 1]) box(c, x + k * 11.6 - 1.4, y + 3, 2.8, 11, 0.6, K.oakDark);
    c.fillStyle = down(c, y + 2, y + 11, K.oak, '#6a4022'); c.beginPath(); c.roundRect(x - 14.4, y + 2, 28.8, 9, [0, 0, 1.4, 1.4]); c.fill();
    box(c, x - 14.4, y + 2, 28.8, 0.8, 0, K.brass); box(c, x - 14.4, y + 10.2, 28.8, 0.8, [0, 0, 1, 1], K.brassDark);
    oval(c, x - 9, y + 6.4, 1, 0.5, K.brassLight); oval(c, x + 9, y + 6.4, 1, 0.5, K.brassLight);
    // The enamel nameplate in the lens colour, in a brass frame.
    box(c, x - 5.2, y + 3.8, 10.4, 5.4, 1, K.brassDark);
    box(c, x - 4.4, y + 4.5, 8.8, 4, 0.8, accent);
    box(c, x - 3, y + 6.2, 6, 0.7, 0.35, '#f8f3e6'); box(c, x - 3.6, y + 4.7, 7.2, 0.6, 0.3, 'rgba(255,255,255,0.35)');
    // The top.
    c.fillStyle = down(c, y - 1.4, y + 2, K.oakLight, K.oakTop); c.beginPath(); c.roundRect(x - 15.4, y - 1.4, 30.8, 3.6, 1); c.fill();
    box(c, x - 15.4, y + 1.6, 30.8, 0.6, 0.3, K.oakDark);
    // The vice and a spanner lying on the top.
    box(c, x - 13.4, y - 2.4, 6.4, 1.4, 0.4, K.ironDark);
    box(c, x - 13.4, y - 4.6, 2.2, 2.4, 0.4, K.ironLight); box(c, x - 9.2, y - 4.6, 2.2, 2.4, 0.4, K.ironLight);
    line(c, `M${x - 14.6} ${y - 3.2}h2`, K.iron, 0.6); oval(c, x - 14.8, y - 3.2, 0.6, 0.6, K.iron);
    line(c, `M${x - 4.4} ${y - 1.6}h4.6`, K.ironLight, 0.8); oval(c, x - 4.8, y - 1.6, 0.9, 0.9, K.ironLight); oval(c, x - 5.1, y - 1.6, 0.4, 0.4, K.oakTop);
    // The contraption: its body, a spinning cog, the amber valve, the dial and the chimney.
    if (lit) soft(c, x + 9, y - 5, 10, 8, '255,179,71', 0.28);
    c.fillStyle = lit ? down(c, y - 7, y - 1.6, K.brassLight, K.brass) : down(c, y - 7, y - 1.6, K.brass, K.brassDark); c.beginPath(); c.roundRect(x + 3, y - 7, 11, 5.6, 1); c.fill();
    box(c, x + 3, y - 2.2, 11, 0.9, 0.4, K.ironDark);
    box(c, x + 4, y - 1.4, 2, 1.2, 0.4, K.iron); box(c, x + 11, y - 1.4, 2, 1.2, 0.4, K.iron);
    at(c, x + 6, y - 4.2, () => gear(c, 2.3, lit ? COPPER : [K.copperDark, K.ironDark, K.copper], 8, lit ? t / 300 : 0));
    oval(c, x + 11, y - 4.2, 2, 2, K.ironDark);
    const amber = lit ? 0.5 + 0.5 * Math.sin(t / 150) : 0;
    if (lit) soft(c, x + 11, y - 4.2, 3.4, 3.4, '255,200,90', 0.4 + amber * 0.3);
    oval(c, x + 11, y - 4.2, 1.3, 1.3, lit ? mix(K.amber, K.amberHot, amber) : K.amberOff);
    box(c, x + 4.2, y - 11, 5, 4.2, 1, K.brassDark);
    oval(c, x + 6.7, y - 8.9, 1.9, 1.6, lit ? K.gaugeFace : '#9a9384');
    const swing = lit ? Math.sin(t / 300) * 0.9 : -0.6;
    c.strokeStyle = K.needle; c.lineWidth = 0.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 6.7, y - 8.2); c.lineTo(x + 6.7 + Math.sin(swing) * 1.5, y - 8.2 - Math.cos(swing) * 1.5); c.stroke();
    box(c, x + 10.8, y - 10.4, 2, 3.6, 0.4, K.copper); box(c, x + 10.4, y - 10.8, 2.8, 0.8, 0.4, K.copperDark);
    if (lit) {
      for (let k = 0; k < 2; k += 1) {
        const up = ((t / 800) + k * 0.5) % 1;
        c.globalAlpha = 0.8 * (1 - up);
        oval(c, x + 11.8 + up * 1.2, y - 11.8 - up * 4, 0.9 + up, 0.7 + up * 0.6, K.steam);
        c.globalAlpha = 1;
      }
    }
  }

  /** The report: a brass pneumatic-tube capsule; read, it lies open and greyed, its slip out. */
  function capsule(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        at(c, -1.6, -1.4, () => { box(c, -2.4, -1.6, 4.8, 3, 0.3, '#e2dccb'); line(c, 'M-1.6 -.6h3M-1.6 .5h2', '#b5ab94', 0.35); }, { turn: -0.25 });
        box(c, -4.6, 0.8, 6.4, 2.8, 1.4, '#b5ab94'); box(c, -4.6, 0.8, 6.4, 0.8, 0.4, '#cfc6b0');
        box(c, 2.6, 0.6, 2.2, 3.2, 1, '#8a8170');
        return;
      }
      c.fillStyle = down(c, -2.2, 2.6, K.brassLight, K.brassDark); c.beginPath(); c.roundRect(-4.6, -2.2, 9.2, 4.8, 2.4); c.fill();
      box(c, -4.6, -2.2, 1.8, 4.8, [2.4, 0, 0, 2.4], K.copper); box(c, 2.8, -2.2, 1.8, 4.8, [0, 2.4, 2.4, 0], K.copper);
      box(c, -0.5, -2.2, 1, 4.8, 0, K.scarf);
      box(c, -2.4, -1.6, 4.6, 0.6, 0.3, 'rgba(255,250,220,0.7)');
      box(c, -2.4, 1, 1.6, 0.6, 0.3, K.brassDark);
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** Brass goggles: two rimmed lenses on a strap, centred on (0, 0). */
  function goggles(c, gap, r, strap) {
    if (strap) line(c, `M${-gap - r - 1.6} 0H${gap + r + 1.6}`, K.leatherDark, 0.9);
    for (const k of [-1, 1]) { oval(c, k * gap, 0, r, r, K.brass); oval(c, k * gap, 0, r - 0.6, r - 0.6, K.lens); oval(c, k * gap - r * 0.3, -r * 0.3, r * 0.3, r * 0.22, 'rgba(255,255,255,0.75)'); }
    box(c, -gap + r - 0.4, -0.4, (gap - r) * 2 + 0.8, 0.8, 0.3, K.brassDark);
  }

  /** The master inventor's waistcoat, its buttons, the watch chain and the pocket watch. */
  function waistcoat(c, { side, back, t }) {
    c.save(); c.beginPath();
    if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    c.fillStyle = down(c, 2, 12, K.waist, K.waistDark);
    if (side) c.fillRect(-6, 2, 12, 10);
    else if (back) { c.fillRect(-7, 2, 14, 10); box(c, -2.4, 6.8, 4.8, 1, 0.4, K.waistDark); oval(c, 0, 7.3, 0.6, 0.6, K.brass); }
    else { c.fillRect(-7, 2, 5, 10); c.fillRect(2, 2, 5, 10); }
    c.restore();
    if (side) { line(c, 'M3.6 3L4 11', K.waistDark, 0.6); oval(c, 2.6, 5.6, 0.5, 0.5, K.brass); oval(c, 2.6, 8.4, 0.5, 0.5, K.brass); return; }
    if (back) return;
    oval(c, -2.8, 5.4, 0.5, 0.5, K.brass); oval(c, -2.8, 8.4, 0.5, 0.5, K.brass);
    line(c, 'M-2.4 7Q0 9.4 3.4 8', K.chain, 0.4);
    at(c, 4, 8.6, () => { oval(c, 0, 0, 1.3, 1.3, K.chain); oval(c, 0, 0, 0.9, 0.9, K.gaugeFace); line(c, `M0 0L${Math.sin(t / 1000) * 0.7} ${-Math.cos(t / 1000) * 0.7}`, K.ironDark, 0.2); });
  }

  /** The master inventor's top hat, brass goggles on its band. */
  function topHat(c, { side, back }) {
    const x = side ? 0.4 : 0;
    box(c, x - 6.4, 0.2, 12.8, 1.6, 0.8, K.hat);
    c.fillStyle = down(c, -9, 0, K.hatLight, K.hat); c.beginPath(); c.moveTo(x - 4.2, 0.8); c.lineTo(x - 4.6, -8.4); c.quadraticCurveTo(x, -9.4, x + 4.6, -8.4); c.lineTo(x + 4.2, 0.8); c.fill();
    box(c, x - 4.3, -2.6, 8.6, 2.2, 0.3, K.band);
    oval(c, x, -8.6, 4.4, 0.8, '#3a3038');
    if (!back) at(c, x + (side ? 2 : 0), -1.5, () => goggles(c, side ? 0.8 : 1.9, 1.4, false));
    box(c, x - 3.6, -7.8, 1, 5, 0.5, 'rgba(255,255,255,0.12)');
  }

  /** An apprentice: goggles up on the forehead, leather braces and a belt over the lens-colour shirt. */
  function apprentice(c, { side, back }) {
    const wide = side ? 3.5 : 4.4;
    if (side) { box(c, -0.4, -0.6, 1, 5.4, 0.4, K.leather); }
    else { box(c, -3.2, -0.6, 1, 5.4, 0.4, K.leather); box(c, 2.2, -0.6, 1, 5.4, 0.4, K.leather); if (back) line(c, 'M-2.7 1.6L2.7 1.6', K.leather, 0.6); }
    box(c, -wide, 4.8, wide * 2, 1.2, 0.4, K.leatherDark);
    if (!back) box(c, side ? 1 : -1, 4.7, 2, 1.4, 0.3, K.brass);
    // The goggles on the forehead, their strap round the head.
    if (side) { line(c, 'M-5 -8.4Q0 -9.6 3.6 -8.4', K.leatherDark, 0.9); at(c, 2.8, -8.6, () => goggles(c, 0.6, 1.5, false)); return; }
    line(c, back ? 'M-5.6 -7.4Q0 -9 5.6 -7.4' : 'M-5.6 -8.6Q0 -9.4 5.6 -8.6', K.leatherDark, 0.9);
    if (back) { box(c, -1, -8.6, 2, 1.2, 0.4, K.brass); return; }
    at(c, 0, -8.8, () => goggles(c, 2, 1.55, false));
  }

  /** Willy the mechanic: a teal scarf and a smudge of soot. */
  function mechanic(c, { side, back }) {
    box(c, side ? -3.2 : -3.6, -0.7, side ? 6.4 : 7.2, 1.6, 0.8, K.scarf);
    if (!back && !side) shape(c, 'M1 .6l1.6 2.4l.8 -1.6z', K.scarf);
  }

  /** Willy's leather cap with goggles and a little propeller on top, spinning (still when he sleeps). */
  function propellerCap(c, view = {}) {
    const { t = 0, asleep = false, back = false, side = false } = view;
    c.fillStyle = down(c, -7, 0.4, '#6e5b48', K.cap);
    c.beginPath(); c.moveTo(-4.6, 0.4); c.quadraticCurveTo(-4.8, -6.6, 0, -6.8); c.quadraticCurveTo(4.8, -6.6, 4.6, 0.4); c.closePath(); c.fill();
    line(c, 'M0 -6.6V0M-2.6 -5.6Q-3 -2.4 -3 0M2.6 -5.6Q3 -2.4 3 0', 'rgba(40,30,22,0.35)', 0.3);
    box(c, -4.8, -1.6, 9.6, 1.2, 0.5, K.leatherDark);
    if (side) shape(c, 'M1 .1H7.2Q6.4 1.4 1 1.2z', K.capDark);
    else if (!back) { shape(c, 'M-4.4 .1H4.4Q4.2 1.6 0 1.6Q-4.2 1.6 -4.4 .1z', K.capDark); at(c, side ? 1.6 : 0, -2.6, () => goggles(c, 1.9, 1.3, false)); }
    // The propeller: its hub, then the blades turning (seen edge-on half the time).
    box(c, -0.8, -8.6, 1.6, 2, 0.4, K.brass);
    const a = asleep ? 0.3 : t / 70;
    const span = Math.cos(a) * 4.4;
    c.fillStyle = K.blade; c.beginPath(); c.ellipse(-span / 2, -8.9, Math.abs(span / 2) + 0.3, 0.6, 0, 0, TAU); c.fill();
    c.fillStyle = K.brassLight; c.beginPath(); c.ellipse(span / 2, -8.9, Math.abs(span / 2) + 0.3, 0.6, 0, 0, TAU); c.fill();
    oval(c, 0, -8.9, 0.6, 0.6, K.brassDark);
  }

  V.addTheme('steampunk', {
    floor, wall, rug, aquarium, lamps: [60, 120, 200, 262], lamp, plant, chair, desk, envelope: capsule, glow: '90,110,90',
    wear: {
      goldfish: { over: apprentice },
      elephant: { body: waistcoat, head: topHat, sleeve: '#4a2240' },
      dunce: {
        body: mechanic,
        cap: propellerCap,
        // A cog rolling to and fro on the boards beside him.
        fallen: (c, t) => {
          const roll = Math.sin(t / 700) * 2.2;
          at(c, 26 + roll, 3.4, () => gear(c, 1.7, IRON, 6, roll / 1.7));
        },
      },
    },
  });
}());

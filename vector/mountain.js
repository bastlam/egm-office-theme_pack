// EGM Office theme pack: the « mountain » room (themes/mountain.js) drawn with smooth vector shapes: the snowy terrace of a ski lodge.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    rock: '#8c9bb0', rockShade: '#76869d', rockNight: '#2c3654', rockShadeNight: '#232c47',
    peak: '#f3f7fb', peakShade: '#d5dfea', peakNight: '#8e9cc0', peakShadeNight: '#76839f',
    fir: '#2f5a46', firDark: '#234637', firNight: '#142a26', firNightDark: '#0f211d', firSnow: '#eef3f6',
    log: '#6e4a2e', logDark: '#4e3320', logDeep: '#3a2516', logLight: '#8e6440', top: '#b07c4c', topLight: '#c8925e',
    steel: '#6f7a88', cable: '#3b3f48', seat: '#2e4466', stone: '#6b6e76',
    glass: '#cfe6f2', glassLit: '#f3c97a', frame: '#2b3442', screen: '#9fd0ea', screenAlt: '#b9def0', screenOff: '#3a4656',
    plaid: '#9c3d36', plaidDark: '#7c2e2a', rug: '#8e3b36', rugDark: '#73302c', wool: '#eadfc8',
    waterLight: '#a6d3e2', hoop: '#3b3f48', ski: '#b5443b', bulbOff: '#d8cfb4',
    red: '#b5443b', redDark: '#8f332c', cream: '#efe7d6', creamShade: '#d6ccb8', anorak: '#2e4466', anorakLight: '#4a6286', anorakDark: '#233552',
    beanie: '#4d6584', beanieDark: '#3c5170', strap: '#1f2b40', lens: '#d9a441',
    fur: '#8a5a3a', furDark: '#6b4329', furLight: '#a5734d', muzzle: '#dcb98f', nose: '#2b2233',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  // ------------------------------------------------------------------------------------ the room

  /** A timber arch over the groomed track at the bottom edge, snow on its beam, skis planted beside it. */
  function arch(c, h) {
    shadow(c, 160, h - 1, 20, 3, 0.25);
    for (const x of [144.6, 172.4]) {
      c.fillStyle = down(c, h - 16, h, K.logLight, K.log); c.beginPath(); c.roundRect(x, h - 16, 3, 17, 0.8); c.fill();
      box(c, x + 2.1, h - 16, 0.9, 17, 0.4, 'rgba(58,37,22,0.45)');
    }
    box(c, 141.6, h - 18.6, 36.8, 3.6, 1.4, K.logDark);
    c.fillStyle = down(c, h - 19, h - 15.6, K.logLight, K.log); c.beginPath(); c.roundRect(141.6, h - 19.2, 36.8, 3.2, 1.4); c.fill();
    for (const x of [141.6, 178.4]) oval(c, x, h - 17.6, 1.1, 1.6, '#c99a66');
    shape(c, `M141.4 ${h - 19}q2 -2 6 -1.6q4 -1.2 8 -.4q5 -1.4 10 -.2q5 -1.2 9 -.2q3 -.6 4.4 2.4z`, K.firSnow);
    // The skis, planted in the snow on the right.
    for (const [x, turn] of [[180.4, -0.07], [183, 0.05]]) {
      at(c, x, h - 1, () => {
        box(c, -0.7, -17, 1.4, 17.4, [1.2, 1.2, 0.3, 0.3], K.ski); box(c, -0.7, -17, 0.5, 17.4, 0.3, 'rgba(255,255,255,0.3)');
        box(c, -0.9, -8.6, 1.8, 1.4, 0.3, K.frame);
      }, { turn });
    }
    soft(c, 181.6, h - 0.6, 4, 1.4, '170,186,204', 0.6);
  }

  /** Fresh snow, almost plain: faint drifts and glints; a groomed track (corduroy) leads from the arch to the room. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#eaf0f5', '#e1e8ef'); c.fillRect(0, top, w, h - top);
    for (let i = 0; i < 26; i += 1) {
      const n = pick(i, 7);
      soft(c, (n * 7.3) % w, top + 6 + pick(7, i) % (h - top - 10), 10 + n % 9, 2.2 + n % 3, n % 2 ? '200,214,228' : '255,255,255', n % 2 ? 0.22 : 0.5);
    }
    for (let i = 0; i < 40; i += 1) oval(c, pick(i, 31) % w, top + 4 + pick(31, i) % (h - top - 6), 0.32, 0.32, 'rgba(255,255,255,0.9)');
    // The groomed track, raised berms on each side.
    const from = top + 36;
    c.fillStyle = down(c, from, h, '#dfe7ee', '#d8e1e9'); c.fillRect(148.6, from, 22.8, h - from);
    c.fillStyle = 'rgba(175,192,210,0.18)';
    for (let y = from + 1; y < h; y += 1.8) c.fillRect(149, y, 22, 0.45);
    for (const x of [147.6, 171.4]) soft(c, x + 0.5, (from + h) / 2, 1.6, (h - from) / 2, '175,192,212', 0.5);
    c.fillStyle = down(c, from - 3, from + 2, 'rgba(225,232,239,0)', 'rgba(216,225,233,1)'); c.fillRect(148.6, from - 3, 22.8, 5);
    // Shade of the fence on the snow.
    c.fillStyle = down(c, top, top + 8, 'rgba(90,110,140,0.24)', 'rgba(90,110,140,0)'); c.fillRect(0, top, w, 8);
    arch(c, h);
  }

  /** One tier of a fir, (0, y0) its tip, y1 its base, hw its half width: shaded right side, snow on the tip and the left edge. */
  function tier(c, y0, y1, hw, colour, dark, snow) {
    shape(c, `M0 ${y0}L${hw} ${y1}Q0 ${y1 + 1.1} ${-hw} ${y1}z`, colour);
    shape(c, `M0 ${y0}L${hw} ${y1}Q${hw * 0.4} ${y1 + 0.9} .4 ${y1 + 0.4}z`, dark);
    shape(c, `M0 ${y0}L${hw * 0.36} ${y0 + (y1 - y0) * 0.36}Q0 ${y0 + (y1 - y0) * 0.48} ${-hw * 0.36} ${y0 + (y1 - y0) * 0.36}z`, snow);
    shape(c, `M${-hw} ${y1}Q${-hw * 0.5} ${y1 - 1.3} ${-hw * 0.1} ${y1 + 0.3}Q${-hw * 0.6} ${y1 + 0.8} ${-hw} ${y1}z`, snow);
  }

  /** A fir on the slope, its foot at (cx, base), three tiers. */
  function fir(c, cx, base, tall, colour, dark, snow) {
    box(c, cx - 0.5, base - 1.4, 1, 2.6, 0.3, K.logDark);
    at(c, cx, base, () => {
      const hw = tall * 0.42;
      tier(c, -tall * 0.45, 0, hw, colour, dark, snow);
      tier(c, -tall * 0.8, -tall * 0.32, hw * 0.78, colour, dark, snow);
      tier(c, -tall * 1.08, -tall * 0.6, hw * 0.52, colour, dark, snow);
    });
  }

  /** Behind the fence: snowy peaks, the chairlift climbing to the left, the lodge chalet on the right; stars and a moon at night. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, height, '#121836', '#222b52') : down(c, 0, height, '#9fcdea', '#d3e9f5');
    c.fillRect(0, 0, w, height);
    if (night) {
      for (let i = 0; i < 30; i += 1) { const r = 0.25 + (i % 3) * 0.1; oval(c, pick(i, 71) % w, 1 + pick(73, i) % 14, r, r, '#e8ecff'); }
      soft(c, 112.4, 5.4, 9, 9, '255,244,200', 0.35); oval(c, 112.4, 5.4, 2.8, 2.8, '#f4f1d0'); oval(c, 113.8, 4.6, 2.3, 2.3, '#141a3a');
    } else {
      for (const [x, y, s] of [[60, 6, 1], [178, 4, 0.8], [232, 8, 0.9]]) for (const [dx, dy, r] of [[0, 0, 2.4], [3.2, -0.8, 3], [6.6, 0.2, 2.2]]) oval(c, x + dx * s, y + dy * s, r * 1.5 * s, r * 0.6 * s, 'rgba(255,255,255,0.8)');
    }
    // A pale far range, then the peaks, the lower ones first.
    shape(c, 'M0 26L22 17L48 24L70 15L102 23L150 14L190 22L226 13L262 21L294 15L320 22V40H0z', night ? '#1e2747' : '#bcd3e4');
    const rock = night ? K.rockNight : K.rock, rockShade = night ? K.rockShadeNight : K.rockShade;
    const snow = night ? K.peakNight : K.peak, snowShade = night ? K.peakShadeNight : K.peakShade;
    const JAG = [[-12, 9], [-8, 7.4], [-5, 10], [-2.5, 8.2], [0, 10.6], [2.5, 8.4], [5, 10.2], [8, 8], [12, 9]];
    for (const [px, py] of [[128, 11], [30, 7], [262, 9], [206, 4], [84, 3], [304, 2]]) {
      const half = (height - py) / 0.75;
      shape(c, `M${px} ${py}L${px - half} ${height}H${px}z`, rock);
      shape(c, `M${px} ${py}L${px + half} ${height}H${px}z`, rockShade);
      line(c, `M${px + 3} ${py + 10}l3 7l-1 6M${px - 4} ${py + 12}l-2 6`, 'rgba(40,50,70,0.18)', 0.5);
      shape(c, `M${px} ${py}${JAG.filter(([dx]) => dx <= 0).map(([dx, dy]) => `L${px + dx} ${py + dy}`).join('')}z`, snow);
      shape(c, `M${px} ${py}${JAG.filter(([dx]) => dx >= 0).reverse().map(([dx, dy]) => `L${px + dx} ${py + dy}`).join('')}z`, snowShade);
    }
    // The chairlift: the cable climbing to the left, two pylons, chairs hanging from it.
    const cableY = (x) => 7 + x * 0.1;
    for (const px of [34, 84]) {
      box(c, px - 0.6, cableY(px), 1.2, height - 7 - cableY(px), 0, K.steel);
      box(c, px - 2.6, cableY(px) - 1.2, 5.2, 1, 0.4, K.steel);
      line(c, `M${px - 0.6} ${cableY(px) + 6}l1.2 3l-1.2 3`, 'rgba(40,46,56,0.5)', 0.3);
    }
    line(c, `M0 ${cableY(0)}L120 ${cableY(120)}`, K.cable, 0.5);
    for (const cx of [14, 58, 104]) {
      const cy = cableY(cx);
      line(c, `M${cx} ${cy}V${cy + 4.4}M${cx - 3} ${cy + 4.4}H${cx + 2}`, K.cable, 0.45);
      box(c, cx - 3.4, cy + 4.2, 1.2, 3.8, 0.4, K.seat);
      box(c, cx - 3.4, cy + 7, 6.4, 1.2, 0.5, K.seat);
      line(c, `M${cx + 2.6} ${cy + 8.2}v1.4`, K.cable, 0.4);
    }
    // The bottom station of the lift.
    box(c, 116, 20, 18, 12.4, 0.4, K.log);
    for (let y = 22; y < 32; y += 2.4) box(c, 116, y, 18, 0.5, 0, 'rgba(58,37,22,0.45)');
    shape(c, 'M113.4 21L118 16.6H132L136.6 21z', K.logDark);
    shape(c, 'M113 20.2Q113.6 16.4 118 16.2H132Q136.4 16.4 137 20.2Q133 19 129 20Q124 18.8 119 20Q116 19 113 20.2z', snow);
    box(c, 119.4, 22.4, 5, 4, 0.5, K.logDark); box(c, 120.2, 23.1, 3.4, 2.6, 0.3, night ? K.glassLit : K.glass);
    if (night) soft(c, 121.9, 24.4, 5, 3.4, '243,201,122', 0.35);
    oval(c, 129.4, 22.8, 2.6, 2.6, K.steel); oval(c, 129.4, 22.8, 1.6, 1.6, K.cable);
    // The lodge chalet: snowy roof, log walls, chimney, warm windows at night.
    const ch = 258;
    box(c, ch + 9.6, 5, 4.4, 8, 0.4, K.stone); box(c, ch + 9.6, 7, 4.4, 0.4, 0, 'rgba(0,0,0,0.2)'); box(c, ch + 9.2, 4, 5.2, 1.6, 0.8, snow);
    for (const [dx, dy, r] of [[12, 2.6, 1.3], [13.8, 1, 1.6], [16.2, -0.2, 1.9]]) oval(c, ch + dx, dy, r * 1.3, r, night ? 'rgba(80,90,120,0.6)' : 'rgba(240,244,248,0.85)');
    c.fillStyle = down(c, 17, height - 5, K.logLight, K.log); c.fillRect(ch - 20, 17, 40, height - 22);
    for (let ly = 19.6; ly < height - 6; ly += 2.8) { box(c, ch - 20, ly, 40, 0.6, 0, K.logDark); for (const ex of [ch - 20.6, ch + 20.6]) oval(c, ex, ly - 1.2, 0.9, 1.1, '#a87c52'); }
    shape(c, `M${ch - 25} 18L${ch} 6.4L${ch + 25} 18L${ch + 25} 19.6L${ch} 8.2L${ch - 25} 19.6z`, K.logDeep);
    shape(c, `M${ch - 25.6} 17.6L${ch} 5.2L${ch + 25.6} 17.6Q${ch + 22} 19 ${ch + 19} 17.6Q${ch + 16} 19.2 ${ch + 12} 17.8Q${ch + 6} 18.6 ${ch} 17.4Q${ch - 7} 18.8 ${ch - 13} 17.6Q${ch - 18} 19 ${ch - 21} 17.6Q${ch - 23.6} 18.8 ${ch - 25.6} 17.6z`, snow);
    shape(c, `M${ch} 5.2L${ch + 25.6} 17.6Q${ch + 22} 19 ${ch + 19} 17.6Q${ch + 16} 19.2 ${ch + 12} 17.8Q${ch + 6} 18.6 ${ch} 17.4z`, snowShade);
    for (const wx of [ch - 15, ch + 9]) {
      if (night) soft(c, wx + 3, 25, 7, 5, '243,201,122', 0.45);
      box(c, wx - 1, 21.8, 8, 6.4, 0.6, K.logDark); box(c, wx, 22.6, 6, 4.8, 0.3, night ? K.glassLit : K.glass);
      if (!night) shape(c, `M${wx + 0.6} 22.6h2l-2 4.8h-.6z`, 'rgba(255,255,255,0.6)');
      box(c, wx + 2.7, 22.6, 0.6, 4.8, 0, K.logDark); box(c, wx, 24.7, 6, 0.5, 0, K.logDark);
      box(c, wx - 1.4, 28, 8.8, 1.2, 0.5, snow);
    }
    box(c, ch - 3.6, 24.2, 7.2, 10, [1.4, 1.4, 0, 0], K.logDark); box(c, ch - 2.6, 25.2, 5.2, 9, [1, 1, 0, 0], K.logLight);
    oval(c, ch + 1.4, 30, 0.45, 0.45, '#d9b25a');
    if (night) soft(c, ch, 29, 6, 4, '243,201,122', 0.2);
    // Firs along the fence (none in front of the hot tub).
    const firColour = night ? K.firNight : K.fir, firDark = night ? K.firNightDark : K.firDark, firSnow = night ? K.peakNight : K.firSnow;
    for (const fx of [5, 16, 27, 46, 62, 74, 96, 108, 190, 201, 214, 226, 290, 301, 313]) fir(c, fx, height - 6, 10 + pick(fx, 5) % 6, firColour, firDark, firSnow);
    // The split-rail fence, snow on its posts, a snow bank at its foot.
    for (const y of [height - 7.4, height - 4.4]) { box(c, 0, y, w, 1.5, 0.7, K.log); box(c, 0, y, w, 0.5, 0.3, K.logLight); }
    for (let x = 4; x < w; x += 16) {
      c.fillStyle = down(c, height - 9, height, K.log, K.logDark); c.beginPath(); c.roundRect(x - 0.2, height - 9.4, 2.4, 9, 0.6); c.fill();
      oval(c, x + 1, height - 9.6, 1.6, 0.8, snow);
    }
    c.fillStyle = down(c, height - 2.6, height, night ? '#5c6a8a' : '#e0e8ef', night ? '#4a5677' : '#cfd9e3');
    c.beginPath(); c.moveTo(0, height); c.lineTo(0, height - 1.8);
    for (let x = 0; x < w; x += 20) c.quadraticCurveTo(x + 10, height - 3.4, x + 20, height - 1.8);
    c.lineTo(w, height); c.fill();
  }

  /** A Nordic knitted rug: cream borders, a row of stitches, three snowflakes on red, fringes at the ends. */
  function rug(c, x, y, w, h) {
    const x0 = x - 8, w0 = w + 16;
    for (let fy = y + 1; fy < y + h - 0.5; fy += 1.6) line(c, `M${x0 - 2} ${fy + 0.4}H${x0 + 1}M${x0 + w0 - 1} ${fy + 0.4}H${x0 + w0 + 2}`, K.wool, 0.5);
    box(c, x0 + 0.6, y + 0.8, w0, h, 2, 'rgba(60,40,40,0.2)');
    c.fillStyle = down(c, y, y + h, '#963f39', K.rug); c.beginPath(); c.roundRect(x0, y, w0, h, 2); c.fill();
    for (const by of [y + 2, y + h - 3]) box(c, x0 + 2, by, w0 - 4, 1, 0.4, K.wool);
    for (let i = x0 + 3.5; i < x0 + w0 - 3; i += 3) for (const by of [y + 4.4, y + h - 5.4]) shape(c, `M${i} ${by}l1 -.8l1 .8l-1 .8z`, K.rugDark);
    c.fillStyle = 'rgba(255,240,220,0.05)';
    for (let ky = y + 0.6; ky < y + h; ky += 1.4) c.fillRect(x0, ky, w0, 0.5);
    const cy = y + h / 2;
    for (const cx of [x + w / 2 - 18, x + w / 2, x + w / 2 + 18]) {
      for (let a = 0; a < 6; a += 1) at(c, cx, cy, () => line(c, 'M0 0V-4.2M0 -2.6l-1.2 -1.1M0 -2.6l1.2 -1.1', K.wool, 0.55), { turn: (a * Math.PI) / 3 });
      oval(c, cx, cy, 0.8, 0.8, K.rugDark);
    }
    for (const cx of [x + w / 2 - 9, x + w / 2 + 9]) shape(c, `M${cx} ${cy - 1.4}l1.4 1.4l-1.4 1.4l-1.4 -1.4z`, 'rgba(234,223,200,0.7)');
  }

  /** A wooden hot tub steaming in the snow, the Goldfish swimming in it. */
  function aquarium(c, x, y, t) {
    soft(c, x + 20, y + 21.6, 25, 3, '60,70,90', 0.4);
    // The water, then the staves in front, two iron hoops; the rim on top.
    V.tank(c, x, y + 1, t, { tall: 16, water: [K.waterLight, '#5aa3bf'], sand: ['#4f86a0', '#4a7f98'], stones: ['#5d94ab', '#5d94ab'], weeds: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)'], shine: 0.9 });
    c.fillStyle = down(c, y + 12, y + 22, K.log, K.logDark); c.beginPath(); c.roundRect(x - 0.6, y + 12, 41.2, 9.6, [0, 0, 3, 3]); c.fill();
    for (let i = 4.4; i < 40; i += 5) box(c, x + i, y + 12, 0.6, 9.4, 0.2, 'rgba(46,30,18,0.5)');
    for (const hy of [y + 13.6, y + 18.6]) { box(c, x - 0.8, hy, 41.6, 1.2, 0.5, K.hoop); box(c, x - 0.8, hy, 41.6, 0.4, 0.2, 'rgba(255,255,255,0.22)'); }
    c.fillStyle = down(c, y - 0.4, y + 2, K.topLight, K.logLight); c.beginPath(); c.roundRect(x - 1.6, y - 0.2, 43.2, 2.2, 1); c.fill();
    shape(c, `M${x + 27} ${y + 0.2}q1 -1.6 3.6 -1.2q2.4 -.8 4.6 .2q1.4 .2 1.6 1.2z`, K.firSnow);
    // Steam rising from the water.
    c.strokeStyle = '#f2f6f9'; c.lineWidth = 1.1; c.lineCap = 'round';
    for (let k = 0; k < 3; k += 1) {
      const rise = ((t / 1300) + k / 3) % 1;
      const sx = x + 9 + k * 11 + Math.sin(t / 500 + k * 2) * 1.2;
      c.globalAlpha = 0.6 * Math.sin(rise * Math.PI);
      c.beginPath(); c.moveTo(sx, y - rise * 6); c.quadraticCurveTo(sx + 1.6, y - 2 - rise * 6, sx, y - 4 - rise * 6); c.stroke();
    }
    c.globalAlpha = 1;
  }

  /** An iron lantern on a bracket by the fence, snow on its cap; its glass takes the stage colour. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 33, light);
    box(c, x + 2.8, 21.4, 1.4, 18.6, 0.4, K.logDark); oval(c, x + 3.5, 21.4, 1.1, 0.6, K.firSnow);
    at(c, x, 0, () => {
      line(c, 'M3 23H0V27', K.cable, 0.6);
      shape(c, 'M-2.6 29.6L0 27.2L2.6 29.6z', K.cable);
      oval(c, 0, 27.6, 2, 0.7, K.firSnow);
      box(c, -2.2, 29.6, 4.4, 5, 0.4, light ? light.color : K.bulbOff);
      if (light) { c.globalAlpha = 0.5; box(c, -1.4, 30.4, 2.8, 3.4, 0.4, '#fffbe8'); c.globalAlpha = 1; }
      box(c, -2.4, 29.4, 0.8, 5.4, 0.3, K.cable); box(c, 1.6, 29.4, 0.8, 5.4, 0.3, K.cable);
      box(c, -0.25, 29.6, 0.5, 5, 0, 'rgba(59,63,72,0.6)');
      box(c, -2.8, 34.4, 5.6, 1, 0.4, K.cable);
    });
  }

  /** A small fir in a corner, snow on its tiers, a drift at its foot. */
  function plant(c, x, y, t) {
    soft(c, x + 6, y + 18.6, 8, 2.2, '150,168,190', 0.6);
    oval(c, x + 6, y + 18.4, 6, 1.6, '#f4f8fb');
    box(c, x + 5.2, y + 15, 1.6, 3.6, 0.4, K.logDark);
    at(c, x + 6, y + 17, () => {
      tier(c, -12, -1.6, 6.2, K.fir, K.firDark, K.firSnow);
      tier(c, -15, -6, 4.8, K.fir, K.firDark, K.firSnow);
      tier(c, -17.6, -10.4, 3.4, K.fir, K.firDark, K.firSnow);
    }, { turn: Math.sin(t / 1500 + x) * 0.02 });
  }

  /** A wooden chair back with a red plaid thrown over it. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.2);
    for (const k of [-1, 1]) box(c, x + k * 6 - 1, y - 17, 2, 16, 0.8, K.logDark);
    c.fillStyle = down(c, y - 18, y - 14, K.logLight, K.log); c.beginPath(); c.roundRect(x - 7, y - 17.6, 14, 3, 1.4); c.fill();
    box(c, x - 6, y - 7, 12, 1.6, 0.6, K.log);
    // The plaid: red, dark bands and thin cream lines, its corner hanging.
    c.fillStyle = down(c, y - 15, y - 5, '#a8443c', K.plaid);
    c.beginPath(); c.moveTo(x - 6, y - 15.2); c.lineTo(x + 6, y - 15.2); c.lineTo(x + 6, y - 6.8); c.lineTo(x + 2, y - 4.6); c.lineTo(x - 6, y - 7.6); c.fill();
    box(c, x - 6, y - 11.4, 12, 1.4, 0, K.plaidDark); box(c, x - 1.6, y - 15.2, 1.6, 9.4, 0, K.plaidDark);
    box(c, x - 6, y - 13.4, 12, 0.35, 0, 'rgba(234,223,200,0.55)'); box(c, x + 3, y - 15.2, 0.35, 8.6, 0, 'rgba(234,223,200,0.55)');
    box(c, x - 6, y - 15.4, 12, 0.6, 0.3, 'rgba(255,255,255,0.18)');
  }

  /** A heavy timber desk, dark in front: a snow-report screen that lights up, a trail map pinned in front, a note marked with the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 21, 4.4, 0.4);
    c.fillStyle = down(c, y + 2, y + 14, K.logDark, K.logDeep); c.beginPath(); c.roundRect(x - 15, y + 2, 30, 12, [0, 0, 2, 2]); c.fill();
    for (const by of [y + 6.4, y + 10.2]) { box(c, x - 15, by, 30, 0.5, 0, 'rgba(20,12,6,0.45)'); box(c, x - 15, by + 0.5, 30, 0.4, 0, 'rgba(255,220,180,0.08)'); }
    for (const k of [-1, 1]) { c.fillStyle = down(c, y + 2, y + 14, K.log, K.logDark); c.beginPath(); c.roundRect(x + k * 13.4 - 1.6, y + 2, 3.2, 12, 0.8); c.fill(); }
    at(c, x, y, () => {
      // The trail map pinned on the front.
      box(c, -5.2, 5.2, 10.8, 5.6, 0.4, 'rgba(20,12,6,0.4)'); box(c, -5.4, 4.8, 10.8, 5.6, 0.4, '#f4efe2');
      line(c, 'M-4 9.4L-2 6.6L-.4 8.4', '#4a86c0', 0.55); line(c, 'M-.6 9.6L1.2 6.2L2.6 8', K.ski, 0.55); line(c, 'M2.4 9.6L4.2 6.4', '#2b2233', 0.55);
      oval(c, 0, 5.4, 0.45, 0.45, '#c9a25a');
      box(c, -16, -2.6, 32, 8, 2.2, K.log);
      c.fillStyle = down(c, -3.4, 4.2, K.topLight, K.top); c.beginPath(); c.roundRect(-16, -3.4, 32, 7.6, 2.2); c.fill();
      box(c, -14.4, -2.9, 28.8, 0.7, 0.35, 'rgba(255,236,206,0.45)');
      box(c, -15, -0.6, 30, 0.3, 0.15, 'rgba(110,74,46,0.25)'); box(c, -15, 1.8, 30, 0.3, 0.15, 'rgba(110,74,46,0.25)');
    });
    V.keyboard(c, x, y, ['#5a4232', '#ece6d8', 'rgba(60,46,34,0.28)']);
    at(c, x - 10.4, y, () => { box(c, -3.2, -2, 6.4, 5, 0.5, '#f6f1e4'); box(c, -3.2, -2, 6.4, 1.3, 0.4, accent); box(c, -2.3, 0.3, 4.4, 0.4, 0.2, '#b9b1a0'); box(c, -2.3, 1.4, 3.2, 0.4, 0.2, '#b9b1a0'); }, { turn: -0.07 });
    // The snow-report screen, on the right: a peak and the snow depths, flickering while it is read.
    if (lit) soft(c, x + 10, y - 4, 12, 10, '160,210,240', 0.38);
    at(c, x, y, () => {
      box(c, 8.7, -1.6, 3, 2, 0.4, K.frame); oval(c, 10.2, 0.6, 3, 0.9, K.frame);
      box(c, 4.5, -9.6, 11.4, 8.6, 1.6, K.frame);
      box(c, 5.4, -8.7, 9.6, 6.7, 0.9, lit ? (Math.floor(t / 300) % 2 ? K.screen : K.screenAlt) : K.screenOff);
      if (lit) {
        shape(c, 'M5.8 -2.4L8.6 -6.8L11.4 -2.4z', K.rockShade); shape(c, 'M7.6 -5.2L8.6 -6.8L9.6 -5.2L8.6 -4.6z', '#ffffff');
        box(c, 11.4, -7.6, 2.6, 0.8, 0.4, '#ffffff'); box(c, 11.4, -5.8, 2, 0.7, 0.35, '#4a86c0'); box(c, 11.4, -4.2, 2.6, 0.7, 0.35, '#4a86c0');
      }
      shape(c, 'M6 -8.7h3l-2.8 6.7h-.8z', 'rgba(255,255,255,0.14)');
    });
  }

  /** The report: a ski pass on its red lanyard; read, it lies greyed, the lanyard undone beside it. */
  function skiPass(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        line(c, 'M5.4 1.6q2 .4 2.6 2.2', '#a88a84', 0.7);
        box(c, -5, -3.2, 10, 6.6, 1, '#7d858e'); box(c, -4.4, -2.6, 8.8, 5.4, 0.6, '#cdd3d9');
        box(c, -4.4, -2.6, 8.8, 1.4, [0.6, 0.6, 0, 0], '#98a4b0');
        shape(c, 'M-3.4 2.2L-1.6 -.4L0 2.2z', '#98a4b0');
        return;
      }
      line(c, 'M-1.6 -3.6Q-3 -6.4 -5.4 -6.8M1.6 -3.6Q3 -6.4 5.4 -6.8', '#c24a3c', 0.8);
      box(c, -1.4, -4.6, 2.8, 1.6, 0.4, '#8a8f98');
      box(c, -5, -3.2, 10, 6.6, 1, '#2b2233'); box(c, -4.4, -2.6, 8.8, 5.4, 0.6, '#eef4f8');
      box(c, -4.4, -2.6, 8.8, 1.4, [0.6, 0.6, 0, 0], '#3f7fbf');
      shape(c, 'M-3.6 2.3L-1.6 -.6L.4 2.3z', '#3f7fbf'); shape(c, 'M-2.2 .2L-1.6 -.6L-1 .2z', '#ffffff');
      box(c, 1.4, -0.4, 2.2, 2.2, 0.4, '#d9a441'); line(c, 'M1.6 .7h1.8M2.5 -.2v1.8', 'rgba(90,60,20,0.5)', 0.25);
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The lodge keeper: a navy anorak, a cream knitted scarf with red stripes (behind, seen from the back). */
  function anorak(c, { side, back }) {
    c.fillStyle = down(c, 2, 12, K.anorakLight, K.anorak);
    c.beginPath();
    if (side) c.roundRect(-6, 1.8, 11.4, 9.8, 4.4); else c.roundRect(-7.1, 2.2, 14.2, 9.4, 4.2);
    c.fill();
    if (side) {
      box(c, -6, 7.4, 11.4, 1, 0.4, 'rgba(120,145,185,0.5)');
      // The fur-trimmed hood at the back of the neck, the scarf end flying behind.
      oval(c, -4.4, 2.6, 2.6, 2, K.anorakDark); oval(c, -4.6, 2.2, 2.2, 1.2, '#d7cdb8');
      box(c, -5, 1.4, 9.6, 2.6, 1.3, K.cream);
      at(c, -4.6, 3, () => { box(c, -1.1, 0, 2.2, 5.4, 0.8, K.cream); box(c, -1.1, 2.4, 2.2, 0.8, 0, K.red); box(c, -1.1, 4, 2.2, 0.8, 0, K.red); }, { turn: 0.35 });
      return;
    }
    box(c, -7, 7.4, 14, 1, 0.4, 'rgba(120,145,185,0.5)');
    if (back) {
      oval(c, 0, 3.6, 4.6, 2.2, K.anorakDark); oval(c, 0, 2.8, 4.4, 1.3, '#d7cdb8');
      box(c, -5.2, 1.2, 10.4, 2.6, 1.3, K.cream);
      box(c, -3.6, 2.8, 2.2, 6, 0.8, K.cream); box(c, -3.6, 5.6, 2.2, 0.8, 0, K.red); box(c, -3.6, 7.2, 2.2, 0.8, 0, K.red);
      return;
    }
    line(c, 'M0 4.4V11.2', '#b8c2d0', 0.5);
    box(c, -5.8, 8.6, 2.6, 1.8, 0.5, K.anorakDark); box(c, 3.2, 8.6, 2.6, 1.8, 0.5, K.anorakDark);
    box(c, -5.4, 1.4, 10.8, 2.8, 1.4, K.cream);
    line(c, 'M-4 1.8v2M-2.4 1.8v2M-.8 1.8v2M.8 1.8v2M2.4 1.8v2M4 1.8v2', K.creamShade, 0.3);
    box(c, 2.4, 3.2, 2.4, 6.6, 0.8, K.cream); box(c, 2.4, 6, 2.4, 0.8, 0, K.red); box(c, 2.4, 7.6, 2.4, 0.8, 0, K.red);
    line(c, 'M2.8 9.8v.9M3.6 9.8v.9M4.4 9.8v.9', K.cream, 0.35);
  }

  /** The elephant's red bobble hat: a knitted crown, a cream band, a pompom that bounces as it walks or rejoices. */
  function bobbleHat(c, { side, walking, mode, t }) {
    const bounce = walking ? Math.abs(Math.sin((t / 560) * TAU)) * 0.9 : mode === 'happy' ? Math.abs(Math.sin(t / 130)) * 0.7 : 0;
    const wide = side ? 5.4 : 6.2;
    c.fillStyle = down(c, -5, 2, '#c4524a', K.red); c.beginPath(); c.moveTo(-wide, 1.6); c.quadraticCurveTo(-wide, -4.6, 0, -4.8); c.quadraticCurveTo(wide, -4.6, wide, 1.6); c.fill();
    line(c, side ? 'M-2.6 -3.6Q-3 -1 -3 1M0 -4.6V1M2.6 -3.6Q3 -1 3 1' : 'M-3.2 -3.4Q-3.8 -1 -4 1M0 -4.6V1M3.2 -3.4Q3.8 -1 4 1', K.redDark, 0.45);
    box(c, -wide - 0.3, 0.6, wide * 2 + 0.6, 2.6, 1.3, K.cream);
    line(c, `M${-wide + 1} 1.9H${wide - 1}`, K.creamShade, 0.3);
    oval(c, 0, -5.6 - bounce, 1.9, 1.8, K.cream); oval(c, -0.6, -6.2 - bounce, 0.7, 0.5, '#ffffff');
  }

  /** A beanie with a pompom and goggles pushed up on it, a cream scarf over the lens-colour jacket. */
  function skier(c, { side, back, walking, t }) {
    const bounce = walking ? Math.abs(Math.sin((t / 420) * TAU)) * 0.6 : 0;
    if (side) {
      box(c, -3.4, -1, 7, 1.8, 0.9, K.cream);
      at(c, -3.2, 0, () => box(c, -0.9, 0, 1.8, 3.2, 0.6, K.cream), { turn: walking ? 0.6 + Math.sin(t / 200) * 0.2 : 0.3 });
      c.fillStyle = down(c, -12, -7, K.beanie, K.beanieDark); c.beginPath(); c.moveTo(-5.6, -7.2); c.quadraticCurveTo(-5.6, -11.8, 0, -11.9); c.quadraticCurveTo(5.4, -11.8, 5.8, -7.6); c.fill();
      line(c, 'M-3 -11.2L-3.4 -8M-.8 -11.6V-8M1.4 -11.4L1.6 -8M3.4 -10.8L3.9 -8', 'rgba(255,255,255,0.12)', 0.4);
      box(c, -5.9, -8.4, 11.9, 1.4, 0.7, K.strap);
      box(c, 2.2, -9.2, 3.8, 2.6, 1, K.strap); box(c, 2.7, -8.8, 3, 1.8, 0.8, K.lens); box(c, 3, -8.6, 1, 0.6, 0.3, 'rgba(255,255,255,0.6)');
      oval(c, -0.6, -12.6 - bounce, 1.6, 1.5, K.cream);
      return;
    }
    box(c, -4.2, -1.2, 8.4, 2, 1, K.cream);
    line(c, 'M-3.4 -.9v1.4M-2 -.9v1.4M-.6 -.9v1.4M.8 -.9v1.4M2.2 -.9v1.4M3.6 -.9v1.4', K.creamShade, 0.3);
    if (back) box(c, -3.2, 0.4, 1.8, 3, 0.6, K.cream); else { box(c, 1.6, 0.4, 1.8, 3.4, 0.6, K.cream); box(c, 1.6, 2.4, 1.8, 0.5, 0, K.red); }
    c.fillStyle = down(c, -12.4, -7.6, K.beanie, K.beanieDark); c.beginPath(); c.moveTo(-5.7, -7.8); c.quadraticCurveTo(-6, -12.2, 0, -12.4); c.quadraticCurveTo(6, -12.2, 5.7, -7.8); c.fill();
    line(c, 'M-2.4 -11.8L-3.4 -8.6M-.8 -12V-8.6M.8 -12V-8.6M2.4 -11.8L3.4 -8.6', 'rgba(255,255,255,0.12)', 0.4);
    box(c, -5.9, -9, 11.8, 1.4, 0.7, K.strap);
    if (!back) { box(c, -3.2, -9.8, 6.4, 2.8, 1.2, K.strap); for (const k of [-1, 1]) { box(c, k * 1.5 - 1.3, -9.4, 2.6, 2, 0.9, K.lens); box(c, k * 1.5 - 1, -9.2, 0.9, 0.6, 0.3, 'rgba(255,255,255,0.6)'); } }
    oval(c, 0, -13 - bounce, 1.7, 1.6, K.cream); oval(c, -0.5, -13.5 - bounce, 0.6, 0.5, '#ffffff');
  }

  // Willy as a bear cub (drawn in his place): brown fur, round ears, a light muzzle and a red scarf.

  /** A round furry ear. */
  const ear = (c, x, y) => { oval(c, x, y, 2, 2, K.fur); oval(c, x, y + 0.2, 1.05, 1.05, K.muzzle); };

  function bearCub(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) V.legs(c, walking || angry, t, side, K.furDark);
      const arm = (k) => at(c, k * (side ? 0.6 : 3.9), 1.4, () => { box(c, -1.2, 0, 2.4, 4.4, 1.2, K.furDark); oval(c, 0, 4.5, 1.3, 1.2, K.fur); }, { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      // A round furry body, the belly lighter, the red scarf, a short tail from behind.
      const wide = side ? 3.8 : 4.6;
      c.fillStyle = down(c, -1, 8, K.furLight, K.fur); c.beginPath(); c.roundRect(-wide, -0.8, wide * 2, 8.4, 3); c.fill();
      if (side) { oval(c, 1.6, 4, 1.6, 2.4, K.muzzle); oval(c, -3.6, 6, 1.1, 1, K.furDark); }
      else if (back) { oval(c, 0, 6.2, 1.4, 1.2, K.furDark); oval(c, -0.3, 5.9, 0.6, 0.5, 'rgba(255,255,255,0.25)'); }
      else oval(c, 0, 4, 2.6, 2.8, K.muzzle);
      if (side) arm(1); else { arm(-1); arm(1); }
      box(c, -wide + 0.2, -0.9, wide * 2 - 0.4, 2, 1, K.red);
      at(c, side ? -3 : back ? 2.1 : -2.3, 0.6, () => { box(c, -0.95, 0, 1.9, 3.6, 0.6, K.redDark); line(c, 'M-.5 3.6v.6M.5 3.6v.6', K.redDark, 0.3); }, { turn: side ? 0.3 + (walking ? Math.sin(t / 200) * 0.25 : 0) : 0 });
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (side) {
          ear(c, -1.6, -7.4);
          oval(c, 0, -3.6, 4.8, 4.6, K.fur); oval(c, -0.6, -5.4, 2.4, 1, 'rgba(255,255,255,0.15)');
          oval(c, 4.2, -2.4, 2.3, 1.8, K.muzzle); oval(c, 6.1, -2.9, 0.75, 0.6, K.nose);
          if (asleep) line(c, 'M1.4 -4q.7 .7 1.4 0', K.nose, 0.55);
          else if (V.blinks(t, 9)) line(c, 'M1.4 -4.1h1.5', K.nose, 0.55);
          else { oval(c, 2.2, -4.2, 0.7, 0.9, K.nose); oval(c, 2.4, -4.5, 0.25, 0.25, '#fff'); }
          if (angry) line(c, 'M1.2 -5.7L3 -5', K.furDark, 0.6);
          line(c, angry ? 'M4.4 -1.1q.8 -.6 1.6 0' : 'M4.4 -1.4q.8 .6 1.6 0', '#6b3a2a', 0.45);
          return;
        }
        ear(c, -3.8, -7.4); ear(c, 3.8, -7.4);
        oval(c, 0, -3.6, 5, 4.7, K.fur); oval(c, -1.6, -6.4, 2.2, 0.9, 'rgba(255,255,255,0.15)', -0.2);
        if (back) return;
        oval(c, 0, -1.9, 2.4, 1.8, K.muzzle); oval(c, 0, -2.6, 0.9, 0.65, K.nose);
        if (asleep) line(c, 'M-2.9 -4q.8 .8 1.6 0M1.3 -4q.8 .8 1.6 0', K.nose, 0.55);
        else if (V.blinks(t, 9)) line(c, 'M-2.8 -4.1h1.5M1.3 -4.1h1.5', K.nose, 0.55);
        else for (const k of [-1, 1]) { oval(c, k * 2.1, -4.2, 0.72, 0.95, K.nose); oval(c, k * 2.1 + 0.25, -4.55, 0.26, 0.26, '#fff'); }
        if (asleep) oval(c, 0, -1.1, 0.5, 0.55, '#6b3a2a');
        else line(c, angry ? 'M-.9 -.9q.9 -.8 1.8 0' : 'M-.9 -1.4q.45 .6 .9 0q.45 .6 .9 0', '#6b3a2a', 0.45);
        if (angry) line(c, 'M-3.4 -6L-1.2 -5.2M3.4 -6L1.2 -5.2', K.furDark, 0.7);
        const cheek = angry ? 'rgba(232,84,72,0.7)' : 'rgba(240,140,140,0.45)';
        oval(c, -3.3, -2.4, 1, 0.6, cheek); oval(c, 3.3, -2.4, 1, 0.6, cheek);
      });
    }, { flip: dir === 'left' });
  }

  /** The bear cub on its back in the snow, paws in the air, eyes crossed out, a snowflake drifting down over it. */
  function bearCubFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      soft(c, -1, 3.6, 13, 2.6, '255,255,255', 0.8);
      for (const k of [-1, 1]) at(c, -5.4, k * 1.6, () => { box(c, -5, -1.2, 5.6, 2.4, 1.1, K.furDark); oval(c, -5.2, 0, 1.3, 1.6, K.fur); }, { turn: k * (0.14 + Math.sin(t / 120) * 0.1) });
      for (const k of [-1, 1]) at(c, -1, k * 3.4, () => { box(c, -1.1, -0.2, 2.2, 3.6, 1.1, K.furDark); }, { turn: k * (1.9 + Math.sin(t / 140 + k) * 0.2) });
      c.fillStyle = down(c, -4, 4, K.furLight, K.fur); c.beginPath(); c.roundRect(-6.4, -3.8, 9, 7.6, 3); c.fill();
      oval(c, -2, 0, 2.8, 2.2, K.muzzle);
      box(c, 1, -3.8, 2, 7.6, 1, K.red);
      ear(c, 9.6, -3.6); ear(c, 9.6, 2.8);
      oval(c, 5.6, -0.4, 4.6, 4.8, K.fur);
      oval(c, 4, -0.4, 1.8, 2.2, K.muzzle); oval(c, 3, -0.4, 0.6, 0.8, K.nose);
      line(c, 'M5.8 -2.8l1.4 1.4M7.2 -2.8l-1.4 1.4M5.8 .6l1.4 1.4M7.2 .6l-1.4 1.4', K.nose, 0.5);
      const fall = (t % 1800) / 1800;
      at(c, 4 + Math.sin(t / 300) * 1.2, -12 + fall * 9, () => {
        c.globalAlpha = Math.sin(fall * Math.PI);
        for (let a = 0; a < 3; a += 1) at(c, 0, 0, () => line(c, 'M-1.2 0H1.2', '#ffffff', 0.45), { turn: (a * Math.PI) / 3 });
        c.globalAlpha = 1;
      });
    }, { flip: dir === 'left' });
  }

  V.addTheme('mountain', {
    floor, wall, rug, aquarium, plant, lamp, lamps: [60, 120, 200, 262], chair, desk, envelope: skiPass, glow: '60,110,140',
    wear: {
      elephant: { body: anorak, head: bobbleHat, sleeve: '#26395a' },
      goldfish: { over: skier, hat: true },
      dunce: { draw: bearCub, drawFallen: bearCubFallen, body: () => {}, cap: () => {} },
    },
  });
}());

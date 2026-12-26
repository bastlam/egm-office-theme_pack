// EGM Office theme pack: the « funfair » room (themes/funfair.js) drawn with smooth vector shapes: a travelling fair at dusk.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    skyTop: '#1f1b52', skyMid: '#32286a', skyLow: '#55357a', dusk: '#8c4a7e', ridge: '#2a1f48', moon: '#f4ecc8',
    steel: '#c9c3dc', steelDark: '#8a83a6', hub: '#e8e2f4',
    red: '#d8343f', redDark: '#9c1f2c', cream: '#f6e8c8', creamDark: '#d8c49c',
    green: '#2f9a5a', greenDark: '#1f6a3e', blue: '#2f6ad0', blueDark: '#1f4690',
    gold: '#e8b830', goldLight: '#fff0a0', booth: '#3a2450', boothDark: '#271838',
    bulbY: '#ffe066', bulbP: '#ff6fb0', bulbC: '#6fe8ff', bulbG: '#8af06a', bulbOff: '#5a536a', wire: '#2a2238',
    horse: '#f4f0f8', mane: '#6a4a8a',
    grass: '#64944a', grassLow: '#5a8842', grassEdge: '#3d5f30',
    saw: '205,172,112', plank: '#b78a55', plankDark: '#9a6a3c',
    ticket: '#e8484f', ticketLight: '#ffb0a0',
    water: '#4fa8e0', waterLight: '#a8e0f8', waterDeep: '#2f7ab8', glass: '#d8f0fa',
    ribbon: '#2f5ad8', ribbonDark: '#1c3a9a', duck: '#ffd83a', beak: '#ff8a1a',
    board: '#6b2e5e', boardLit: '#1b1236', boardOff: '#2c2638', digit: '#ffd84a',
    plush: '#b07a4a', plushLight: '#d8a878', candy: '#ff9ed0', candyLight: '#ffd0ea', popcorn: '#fff8e0', popcornGold: '#f2c94c',
    ink: '#2b2233',
  };
  const BULBS = [K.bulbY, K.bulbP, K.bulbC, K.bulbG];
  const RGB = { [K.bulbY]: '255,224,102', [K.bulbP]: '255,111,176', [K.bulbC]: '111,232,255', [K.bulbG]: '138,240,106' };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  const hexRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',');

  /** A coloured bulb with its little halo. */
  function bulb(c, x, y, colour, r = 0.85, halo = 0.35) {
    if (halo) soft(c, x, y, r * 3.2, r * 3.2, RGB[colour] ?? hexRgb(colour), halo);
    oval(c, x, y, r, r, colour);
    oval(c, x - r * 0.3, y - r * 0.3, r * 0.35, r * 0.35, 'rgba(255,255,255,0.7)');
  }

  // ----------------------------------------------------------------------------------- the floor

  /** A calm lawn, a pale sawdust lane across, a boardwalk to the entrance arch: all very soft. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.grass, K.grassLow); c.fillRect(0, top, w, h - top);
    // The sawdust lane between the two rows of stalls, with soft edges.
    const g = c.createLinearGradient(0, 121, 0, 141);
    g.addColorStop(0, `rgba(${K.saw},0)`); g.addColorStop(0.2, `rgba(${K.saw},0.38)`); g.addColorStop(0.8, `rgba(${K.saw},0.38)`); g.addColorStop(1, `rgba(${K.saw},0)`);
    c.fillStyle = g; c.fillRect(0, 121, w, 20);
    // The boardwalk from the duck pond down to the entrance.
    c.fillStyle = down(c, 80, h, 'rgba(183,138,85,0.5)', 'rgba(183,138,85,0.65)'); c.fillRect(150, 80, 20, h - 80);
    for (let y = 84; y < h; y += 5) box(c, 150, y, 20, 0.35, 0, 'rgba(94,59,31,0.14)');
    box(c, 150, 80, 0.4, h - 80, 0, 'rgba(94,59,31,0.16)'); box(c, 169.6, 80, 0.4, h - 80, 0, 'rgba(94,59,31,0.16)');
    // A few dropped tickets.
    for (const [lx, ly, turn] of [[22, 70, 0.3], [290, 120, -0.4], [192, 168, 0.15]]) {
      at(c, lx, ly, () => { box(c, -1.6, -0.9, 3.2, 1.8, 0.3, K.ticket); box(c, 0.8, -0.9, 0.8, 1.8, 0.2, K.ticketLight); }, { turn });
    }
    c.fillStyle = down(c, top, top + 7, 'rgba(30,40,20,0.3)', 'rgba(30,40,20,0)'); c.fillRect(0, top, w, 7);
    // The entrance arch at the bottom edge: two red posts studded with bulbs, a gilded sign.
    box(c, 146, h - 13, 28, 14, 0, '#3a2a3e');
    for (let y = h - 11; y < h; y += 3) box(c, 147, y, 26, 1.8, 0.3, K.plankDark);
    soft(c, 160, h - 1, 16, 5, '255,210,120', 0.25);
    for (const x of [143.4, 173]) {
      c.fillStyle = down(c, h - 16, h, '#e8484f', K.redDark); c.beginPath(); c.roundRect(x, h - 16, 3.6, 17, 0.8); c.fill();
      for (let k = 0; k < 4; k += 1) bulb(c, x + 1.8, h - 13.4 + k * 3.8, BULBS[(k + (x > 160 ? 2 : 0)) % 4], 0.6, 0.25);
    }
    shape(c, `M150 ${h - 20.4}Q160 ${h - 26} 170 ${h - 20.4}z`, K.booth); line(c, `M150 ${h - 20.4}Q160 ${h - 26} 170 ${h - 20.4}`, K.gold, 0.6);
    c.fillStyle = down(c, h - 21, h - 15, '#4a2e66', K.booth); c.beginPath(); c.roundRect(140.6, h - 20.4, 38.8, 5, 1.4); c.fill();
    box(c, 140.6, h - 20.4, 38.8, 0.7, 0.4, K.gold); box(c, 140.6, h - 16.1, 38.8, 0.6, 0.3, K.gold);
    for (let i = 0; i < 11; i += 1) bulb(c, 143 + i * 3.4, h - 17.9, BULBS[i % 4], 0.55, 0.2);
    line(c, `M160 ${h - 23.4}v-3`, K.gold, 0.5); shape(c, `M160.2 ${h - 26.4}l3 .9l-3 .9z`, K.bulbP);
  }

  // ------------------------------------------------------------------------------------ the wall

  function garland(c, x0, x1, y0, sag, night) {
    const mid = (x0 + x1) / 2, half = (x1 - x0) / 2;
    const yAt = (x) => y0 + sag * (1 - ((x - mid) / half) ** 2);
    c.strokeStyle = K.wire; c.lineWidth = 0.45; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mid, y0 + sag * 2, x1, y0); c.stroke();
    for (let x = x0 + 4, i = 0; x < x1 - 2; x += 6, i += 1) bulb(c, x, yAt(x) + 1.2, BULBS[i % 4], 0.8, night ? 0.5 : 0.25);
  }

  function booth(c, x0, w, stripe, stripeDark) {
    c.fillStyle = down(c, 19, 36, '#4a2e66', K.boothDark); c.fillRect(x0 + 2, 19, w - 4, 15);
    // Prizes on the back shelf: plush toys and jars of sweets, in turn.
    box(c, x0 + 3, 29, w - 6, 0.8, 0.3, K.plankDark);
    for (let i = 0; i < Math.floor((w - 6) / 5); i += 1) {
      const px = x0 + 5.5 + i * 5, colour = BULBS[(i + x0) % 4];
      if (i % 2) { oval(c, px, 27.6, 1.7, 1.5, colour); oval(c, px - 1.1, 26.1, 0.6, 0.6, colour); oval(c, px + 1.1, 26.1, 0.6, 0.6, colour); oval(c, px - 0.5, 27.3, 0.25, 0.25, K.ink); oval(c, px + 0.5, 27.3, 0.25, 0.25, K.ink); }
      else { box(c, px - 1.6, 25.6, 3.2, 3.4, 0.8, 'rgba(216,240,250,0.75)'); box(c, px - 1.2, 26.8, 2.4, 2, 0.5, colour); box(c, px - 1.6, 25.2, 3.2, 0.8, 0.3, K.creamDark); }
    }
    box(c, x0 + 4, 21, w - 8, 0.6, 0.3, 'rgba(255,255,255,0.08)');
    // The counter, the posts, the striped awning with its scalloped edge.
    c.fillStyle = down(c, 31, 36, K.plank, K.plankDark); c.beginPath(); c.roundRect(x0, 31.4, w, 4.4, 0.8); c.fill();
    box(c, x0, 31.4, w, 0.7, 0.4, '#d6a76a');
    for (const px of [x0, x0 + w - 2]) box(c, px, 17, 2, 18, 0.6, K.creamDark);
    c.save();
    c.beginPath(); c.moveTo(x0 - 1, 13.6); c.lineTo(x0 + w + 1, 13.6); c.lineTo(x0 + w + 1, 18.4);
    for (let x = x0 + w + 1; x > x0 - 1; x -= 4) c.quadraticCurveTo(x - 2, 21, x - 4, 18.4);
    c.closePath(); c.clip();
    c.fillStyle = K.cream; c.fillRect(x0 - 1, 13, w + 2, 9);
    for (let x = x0 - 1; x < x0 + w + 1; x += 8) { c.fillStyle = down(c, 13, 21, stripe, stripeDark); c.fillRect(x, 13, 4, 9); }
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x0 - 1, 17.6, w + 2, 4);
    c.restore();
    box(c, x0 - 1.4, 12.8, w + 2.8, 1.2, 0.5, stripeDark);
  }

  function horse(c, hx, hy) {
    at(c, hx, hy, () => {
      shape(c, 'M-3 .4Q-3 -1 -1 -1H1.4L2.4 -2.8Q3.4 -3.4 4 -2.4L3.4 -.6Q3 1.4 1.4 1.6H-1.6Q-3 1.6 -3 .4z', K.horse);
      line(c, 'M-2 1.4l-.6 2M1.6 1.4l.6 2', K.horse, 0.7);
      line(c, 'M2.2 -2.6Q1.6 -1.4 1.2 -.6', K.mane, 0.6); line(c, 'M-3 0Q-4 .6 -3.8 1.8', K.mane, 0.6);
      box(c, -0.8, -1.4, 1.8, 1, 0.4, K.red);
    });
  }

  /** The fair against the evening sky: Ferris wheel, two game booths, a carousel, garlands of bulbs. */
  function wall(c, w, height, night) {
    const g = c.createLinearGradient(0, 0, 0, 36);
    if (night) { g.addColorStop(0, '#08071e'); g.addColorStop(0.5, '#131035'); g.addColorStop(1, '#2a1c48'); }
    else { g.addColorStop(0, K.skyTop); g.addColorStop(0.4, K.skyMid); g.addColorStop(0.72, K.skyLow); g.addColorStop(1, K.dusk); }
    c.fillStyle = g; c.fillRect(0, 0, w, height);
    for (let i = 0; i < (night ? 34 : 16); i += 1) {
      const sx = pick(i, 23) % w, sy = 1 + pick(23, i) % 17;
      if (sx > 138 && sx < 182) continue;
      const r = 0.3 + (i % 3) * 0.1;
      oval(c, sx + 0.5, sy + 0.5, r, r, night ? '#fff6d8' : 'rgba(255,246,216,0.55)');
    }
    // The crescent moon.
    soft(c, 126, 6.4, 7, 7, '244,236,200', night ? 0.35 : 0.2);
    c.beginPath(); c.arc(126, 6.4, 2.6, 0, TAU); c.arc(127.4, 5.6, 2.3, 0, TAU, true); c.fillStyle = K.moon; c.fill('evenodd');
    // Trees and caravans on the horizon.
    const ridge = night ? '#1a1430' : K.ridge;
    c.fillStyle = ridge;
    c.beginPath(); c.moveTo(0, 36);
    for (let x = 0; x <= w; x += 6) c.quadraticCurveTo(x + 3, 30.6 - (pick(x, 61) % 3), x + 6, 32.4 - (pick(x + 6, 61) % 2));
    c.lineTo(w, 36); c.closePath(); c.fill();
    for (const cx of [70, 236]) { box(c, cx, 29, 11, 6, 2, ridge); box(c, cx + 2, 30.4, 2.4, 1.8, 0.4, night ? '#f3c462' : '#6a4a7a'); box(c, cx + 6, 30.4, 2.4, 1.8, 0.4, night ? '#f3c462' : '#6a4a7a'); }

    // The Ferris wheel: an A-frame, spokes, two rims studded with bulbs, gondolas.
    const fx = 42, fy = 19, R = 14;
    line(c, `M${fx - 10} 37L${fx} ${fy}L${fx + 10} 37M${fx - 7} 31.6h14`, K.steelDark, 1);
    c.strokeStyle = K.steelDark; c.lineWidth = 0.35;
    for (let s = 0; s < 16; s += 1) { const a = (s * TAU) / 16 + 0.2; c.beginPath(); c.moveTo(fx + Math.cos(a) * 2, fy + Math.sin(a) * 2); c.lineTo(fx + Math.cos(a) * R, fy + Math.sin(a) * R); c.stroke(); }
    c.strokeStyle = K.steel; c.lineWidth = 0.7; c.beginPath(); c.arc(fx, fy, R, 0, TAU); c.stroke();
    c.lineWidth = 0.45; c.beginPath(); c.arc(fx, fy, R - 5, 0, TAU); c.stroke();
    for (let i = 0; i < 16; i += 1) { const a = (i * TAU) / 16 + 0.2 + TAU / 32; bulb(c, fx + Math.cos(a) * R, fy + Math.sin(a) * R, BULBS[i % 4], 0.6, night ? 0.4 : 0.2); }
    oval(c, fx, fy, 2, 2, K.hub); bulb(c, fx, fy, K.bulbY, 0.8, 0.3);
    const cars = [K.red, K.blue, K.green, K.gold];
    for (let s = 0; s < 8; s += 1) {
      const a = (s * TAU) / 8 + 0.2, px = fx + Math.cos(a) * R, py = fy + Math.sin(a) * R;
      line(c, `M${px} ${py}v1.2`, K.steelDark, 0.4);
      shape(c, `M${px - 2.4} ${py + 1.8}Q${px} ${py + 0.6} ${px + 2.4} ${py + 1.8}z`, K.cream);
      box(c, px - 1.8, py + 1.8, 3.6, 2.4, [0, 0, 1.2, 1.2], cars[s % 4]);
      box(c, px - 1.2, py + 2.2, 2.4, 0.8, 0.3, 'rgba(255,255,255,0.35)');
    }

    booth(c, 92, 40, K.green, K.greenDark);
    booth(c, 186, 40, K.blue, K.blueDark);

    // The carousel: a striped cone roof, its valance with bulbs, horses on gilded poles.
    const cx = 272;
    c.fillStyle = down(c, 20, 35, '#4a2e66', K.boothDark); c.fillRect(cx - 27, 20, 54, 15);
    for (const [px, hy] of [[-22, 27], [-11, 25], [0, 28], [11, 24], [22, 27]]) { box(c, cx + px - 0.4, 20, 0.8, 15, 0.3, K.gold); horse(c, cx + px, hy); }
    c.fillStyle = down(c, 33, 36, K.plank, K.plankDark); c.beginPath(); c.roundRect(cx - 29, 33.6, 58, 2.6, 0.8); c.fill();
    box(c, cx - 29, 33.6, 58, 0.6, 0.3, K.gold);
    c.save();
    c.beginPath(); c.moveTo(cx, 5.4); c.lineTo(cx + 30, 19.4); c.lineTo(cx - 30, 19.4); c.closePath(); c.clip();
    c.fillStyle = K.cream; c.fillRect(cx - 31, 5, 62, 15);
    for (let i = 0; i < 10; i += 2) { c.fillStyle = down(c, 5, 20, '#e8484f', K.red); c.beginPath(); c.moveTo(cx, 5.4); c.lineTo(cx - 30 + i * 6, 19.6); c.lineTo(cx - 24 + i * 6, 19.6); c.closePath(); c.fill(); }
    c.fillStyle = down(c, 5, 20, 'rgba(255,255,255,0.18)', 'rgba(0,0,0,0.1)'); c.fillRect(cx - 31, 5, 62, 15);
    c.restore();
    c.save();
    c.beginPath(); c.moveTo(cx - 30, 19); c.lineTo(cx + 30, 19);
    for (let x = cx + 30; x > cx - 30; x -= 5) c.quadraticCurveTo(x - 2.5, 23.4, x - 5, 21);
    c.closePath(); c.clip();
    c.fillStyle = K.cream; c.fillRect(cx - 31, 18, 62, 6);
    for (let x = cx - 30; x < cx + 30; x += 10) { c.fillStyle = K.red; c.fillRect(x, 18, 5, 6); }
    c.restore();
    box(c, cx - 30.4, 18.6, 60.8, 0.9, 0.4, K.gold);
    for (let i = 0; i < 12; i += 1) bulb(c, cx - 27.5 + i * 5, 19.1, BULBS[i % 4], 0.6, night ? 0.4 : 0.2);
    line(c, `M${cx} 5.6V1.6`, K.gold, 0.6); shape(c, `M${cx + 0.3} 1.6q2 .3 3.4 1.4q-1.6 .4 -3.4 1z`, K.green);
    oval(c, cx, 5.6, 0.9, 0.9, K.gold);

    // Garlands across the top, then the grass at the foot of the wall.
    garland(c, 0, 138, 0.6, 7, night);
    garland(c, 182, 320, 0.6, 7, night);
    c.fillStyle = down(c, height - 4, height, night ? '#2d4626' : '#4a7038', K.grassEdge); c.fillRect(0, height - 4, w, 4);
    box(c, 0, height - 4, w, 0.6, 0, night ? 'rgba(120,160,90,0.3)' : 'rgba(150,200,110,0.45)');
  }

  // ------------------------------------------------------------------------------- the duck pond

  function duck(c, x, y, turn = 0) {
    at(c, x, y, () => {
      oval(c, 0, 1.9, 3, 0.8, 'rgba(31,70,120,0.35)');
      shape(c, 'M-2.6 .6Q-2.8 -1 -1 -.8H1Q1.4 -2.8 2.6 -2.6Q3.6 -2.4 3.4 -1.2L4.6 -.8L3.2 -.2Q3 .4 2.6 .8Q1.6 1.8 0 1.8Q-2.2 1.8 -2.6 .6z', K.duck);
      shape(c, 'M3.3 -1.3L4.8 -.8L3.2 -.3z', K.beak);
      oval(c, 2.6, -1.8, 0.35, 0.35, K.ink);
      line(c, 'M-1.2 .2Q0 .9 1.2 .2', '#e8b820', 0.4);
      oval(c, -0.6, -0.4, 1, 0.4, 'rgba(255,255,255,0.4)');
    }, { turn, flip: turn < 0 });
  }

  /** A duck pond in front of the showman's stall: a striped tub, little yellow ducks on it. */
  function rug(c, x, y, w, h) {
    const x0 = x - 6, w0 = w + 12, y0 = y - 1, h0 = h + 4;
    shadow(c, x + w / 2, y0 + h0, w0 / 2 + 2, 3, 0.4);
    c.save();
    c.beginPath(); c.roundRect(x0, y0, w0, h0, 8); c.clip();
    c.fillStyle = K.redDark; c.fillRect(x0, y0, w0, h0);
    for (let i = 0; i < w0; i += 6) { c.fillStyle = K.cream; c.fillRect(x0 + i, y0, 3, h0); }
    c.restore();
    box(c, x0 + 2.4, y0 + 2.4, w0 - 4.8, h0 - 4.8, 6, 'rgba(60,10,20,0.5)');
    c.fillStyle = down(c, y0 + 3, y0 + h0 - 3, K.waterLight, K.water); c.beginPath(); c.roundRect(x0 + 3, y0 + 3, w0 - 6, h0 - 6, 5.4); c.fill();
    c.fillStyle = down(c, y0 + h0 - 10, y0 + h0 - 3, 'rgba(47,122,184,0)', 'rgba(47,122,184,0.5)'); c.beginPath(); c.roundRect(x0 + 3, y0 + 3, w0 - 6, h0 - 6, 5.4); c.fill();
    for (const [rx, ry, rw] of [[10, 6, 7], [34, 18, 6], [16, 22, 5], [42, 8, 4]]) line(c, `M${x0 + rx} ${y0 + ry}q${rw / 2} -.8 ${rw} 0`, 'rgba(255,255,255,0.6)', 0.45);
    for (const [dx, dy, turn] of [[9, 9, 0.1], [43, 11, -0.1], [11, 20, -0.05], [41, 21, 0.08], [26, 23, 0.04]]) duck(c, x0 + dx, y0 + dy, turn);
    c.strokeStyle = K.gold; c.lineWidth = 0.6; c.beginPath(); c.roundRect(x0 + 0.3, y0 + 0.3, w0 - 0.6, h0 - 0.6, 7.8); c.stroke();
  }

  // ------------------------------------------------------------------------------ the prize bowl

  const BOWL = new Map();
  /** The prize goldfish bowl on its striped stand, a blue ribbon on its neck, a rosette beside it. */
  function aquarium(c, x, y, t) {
    const cx = x + 20, cy = y + 8.6;
    c.fillStyle = down(c, y + 16.6, y + 19, '#d6a76a', K.plankDark); c.beginPath(); c.roundRect(x - 2.4, y + 16.6, 44.8, 2.4, 0.8); c.fill();
    c.save(); c.beginPath(); c.roundRect(x - 1.8, y + 19, 43.6, 3.6, [0, 0, 1.2, 1.2]); c.clip();
    c.fillStyle = K.cream; c.fillRect(x - 2, y + 19, 44, 4);
    for (let i = 0; i < 44; i += 8) { c.fillStyle = K.red; c.fillRect(x - 2 + i, y + 19, 4, 4); }
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x - 2, y + 21.6, 44, 1.2);
    c.restore();
    shadow(c, cx, y + 17, 13, 1.6, 0.4);
    const key = `${cx},${cy}`;
    let bowl = BOWL.get(key);
    if (!bowl) { bowl = new Path2D(`M${cx - 15} ${cy}a15 8.8 0 1 0 30 0a15 8.8 0 1 0 -30 0z`); BOWL.set(key, bowl); }
    c.fillStyle = 'rgba(58,58,120,0.55)'; c.fill(bowl);
    c.save(); c.clip(bowl);
    V.tank(c, x, y + 1.6, t, { tall: 15.4, water: ['#7cc4ee', K.waterDeep], sand: ['#e9d9b0', '#dccb9c'], stones: [K.bulbP, K.bulbC], weeds: ['#2f8a50', '#4fb070'], shine: 1 });
    for (let i = 0; i < 9; i += 1) oval(c, cx - 11 + i * 2.75, y + 16.4 - (i % 2) * 0.5, 1.2, 0.8, BULBS[i % 4]);
    // The surface ripples.
    const off = Math.sin(t / 400) * 2;
    box(c, cx - 8 + off, y + 2.8, 3, 0.4, 0.2, 'rgba(168,224,248,0.9)'); box(c, cx + 4 - off, y + 3, 2.4, 0.4, 0.2, 'rgba(168,224,248,0.9)');
    c.restore();
    c.strokeStyle = 'rgba(216,240,250,0.95)'; c.lineWidth = 0.7; c.stroke(bowl);
    line(c, `M${cx - 12.4} ${cy - 2}Q${cx - 12.6} ${cy + 3} ${cx - 9.6} ${cy + 5.4}`, 'rgba(255,255,255,0.65)', 0.8);
    oval(c, cx, y + 0.2, 9.6, 1.4, 'rgba(58,58,120,0.8)');
    c.strokeStyle = K.glass; c.lineWidth = 0.6; c.beginPath(); c.ellipse(cx, y + 0.2, 9.6, 1.4, 0, 0, TAU); c.stroke();
    box(c, cx - 11.6, y + 1.4, 23.2, 1.3, 0.6, K.ribbon);
    at(c, cx - 12.6, y + 2, () => {
      shape(c, 'M0 0L-3.6 -2.2Q-4.2 0 -3.6 2.2z', K.ribbon); shape(c, 'M0 0L3 -2Q3.4 0 3 2z', K.ribbonDark);
      shape(c, 'M-.4 .4L-1.6 4.6L-.6 4L0 5L.6 .6z', K.ribbon); oval(c, 0, 0, 0.9, 0.9, K.ribbonDark);
    });
    at(c, x + 39.6, y + 12.2, () => {
      shape(c, 'M-1 1L-1.8 5L-.6 4.2L0 1z', K.ribbon); shape(c, 'M1 1L1.8 5L.6 4.2L0 1z', K.ribbonDark);
      for (let i = 0; i < 10; i += 1) at(c, 0, 0, () => oval(c, 0, -2, 0.9, 1.2, K.gold), { turn: (i * TAU) / 10 });
      oval(c, 0, 0, 1.5, 1.5, K.red); oval(c, -0.4, -0.4, 0.5, 0.5, 'rgba(255,255,255,0.5)');
    });
  }

  // ------------------------------------------------------------------- lamps, corners, furniture

  /** A short garland of bulbs under the wall; the lit bulb chases along it in the stage colour. */
  function lamp(c, x, light, t = 0) {
    V.lampGlow(c, x, 33, light);
    c.strokeStyle = K.wire; c.lineWidth = 0.5; c.beginPath(); c.moveTo(x - 9, 30); c.quadraticCurveTo(x, 37, x + 9, 30); c.stroke();
    oval(c, x - 9, 30, 0.8, 0.8, K.wire); oval(c, x + 9, 30, 0.8, 0.8, K.wire);
    const chase = Math.floor(t / 220) % 4;
    [-6, -2, 2, 6].forEach((dx, k) => {
      const by = 30 + 3.5 * (1 - (dx / 9) ** 2) + 1.4;
      line(c, `M${x + dx} ${by - 1.4}v.6`, K.wire, 0.5);
      if (!light) { oval(c, x + dx, by, 0.9, 0.9, K.bulbOff); return; }
      bulb(c, x + dx, by, k === chase ? light.color : BULBS[k], 0.95, 0.45 * Math.max(0, light.strength));
    });
  }

  /** Corners: balloons tied to a sandbag at the top, a candyfloss cart and a popcorn cart below. */
  function plant(c, x, y, t) {
    if (y < 100) {
      const colours = x < 160 ? [K.red, K.blue, K.duck] : [K.green, K.bulbP, K.blue];
      shadow(c, x + 6, y + 19.6, 6, 1.8, 0.35);
      [[3, 3, -0.08], [9, 2, 0.1], [6, 6.5, 0.02]].forEach(([bx, by, lean], i) => {
        const sway = Math.sin(t / 1100 + i * 1.7 + x) * 0.6;
        c.strokeStyle = 'rgba(230,224,234,0.85)'; c.lineWidth = 0.3;
        c.beginPath(); c.moveTo(x + 6, y + 15.6); c.quadraticCurveTo(x + bx + lean * 10, y + by + 8, x + bx + sway, y + by + 3.4); c.stroke();
        at(c, x + bx + sway, y + by, () => {
          oval(c, 0, 0, 2.8, 3.3, colours[i]);
          oval(c, 0.4, 0.6, 2.2, 2.6, 'rgba(0,0,0,0.12)');
          oval(c, -0.9, -1.2, 0.8, 1.1, 'rgba(255,255,255,0.55)', -0.4);
          shape(c, 'M-.6 3.6L0 3.1L.6 3.6z', colours[i]);
        }, { turn: lean + sway * 0.05 });
      });
      c.fillStyle = down(c, y + 15, y + 20, K.creamDark, '#b09a70'); c.beginPath(); c.roundRect(x + 2.4, y + 15, 7.4, 5, [2.6, 2.6, 1.4, 1.4]); c.fill();
      box(c, x + 4.6, y + 14.6, 3, 1.2, 0.6, K.plankDark);
      return;
    }
    const left = x < 160;
    const stripe = left ? K.candy : K.red;
    shadow(c, x + 6, y + 19.6, 8, 2, 0.4);
    c.save(); c.beginPath(); c.roundRect(x, y + 9, 12, 8.6, 1.2); c.clip();
    c.fillStyle = K.cream; c.fillRect(x, y + 9, 12, 9);
    for (let i = 0; i < 12; i += 4) { c.fillStyle = stripe; c.fillRect(x + i, y + 9, 2, 9); }
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x, y + 15.6, 12, 2);
    c.restore();
    box(c, x - 0.4, y + 8.4, 12.8, 1.2, 0.5, K.gold);
    for (const wx of [2.6, 9.4]) { oval(c, x + wx, y + 18.4, 1.9, 1.9, K.ink); oval(c, x + wx, y + 18.4, 1, 1, K.steel); oval(c, x + wx, y + 18.4, 0.35, 0.35, K.ink); }
    line(c, `M${x + 11} ${y + 8.6}V${y + 1.6}`, K.steelDark, 0.6);
    c.save(); c.beginPath(); c.moveTo(x + 1.6, y + 1.8); c.quadraticCurveTo(x + 7, y - 1.6, x + 12.6, y + 1.8); c.closePath(); c.clip();
    c.fillStyle = K.cream; c.fillRect(x + 1, y - 1, 12, 3); for (let i = 0; i < 12; i += 3) { c.fillStyle = stripe; c.fillRect(x + 1.6 + i, y - 1, 1.5, 3); }
    c.restore();
    if (left) {
      for (const sx of [3.4, 7.6]) { line(c, `M${x + sx} ${y + 8.6}v-2.6`, K.cream, 0.5); oval(c, x + sx, y + 4.4, 2, 2.2, K.candy); oval(c, x + sx - 0.6, y + 3.8, 0.9, 0.9, K.candyLight); }
    } else {
      box(c, x + 1.2, y + 3, 8.4, 5.8, 0.8, 'rgba(216,240,250,0.8)');
      box(c, x + 1.8, y + 5, 7.2, 3.4, 0.5, K.popcornGold);
      for (const [px, py] of [[3, 4.6], [5, 5.2], [7, 4.4], [4, 6.6], [6.6, 6.4], [8, 5.8]]) oval(c, x + px, y + py, 0.7, 0.6, K.popcorn);
      box(c, x + 1.2, y + 3, 8.4, 0.6, 0.3, 'rgba(255,255,255,0.7)');
    }
  }

  /** A carousel seat back: red and cream stripes, a gilded rail and knobs. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 8, 2.6, 0.25);
    const back = new Path2D(`M${x - 6.4} ${y - 4.6}V${y - 13.6}Q${x - 6.4} ${y - 16.4} ${x - 3.6} ${y - 16}Q${x} ${y - 18} ${x + 3.6} ${y - 16}Q${x + 6.4} ${y - 16.4} ${x + 6.4} ${y - 13.6}V${y - 4.6}z`);
    c.fillStyle = K.redDark; c.fill(back);
    c.save(); c.clip(back);
    c.fillStyle = K.cream; c.fillRect(x - 7, y - 19, 14, 15);
    for (let i = 0; i < 14; i += 4) { c.fillStyle = down(c, y - 18, y - 4, '#e8484f', K.red); c.fillRect(x - 7 + i, y - 19, 2, 15); }
    c.fillStyle = down(c, y - 9, y - 4, 'rgba(0,0,0,0)', 'rgba(60,10,20,0.3)'); c.fillRect(x - 7, y - 9, 14, 5);
    c.restore();
    c.strokeStyle = K.gold; c.lineWidth = 0.8; c.stroke(back);
    for (const k of [-1, 1]) { oval(c, x + k * 6.4, y - 15, 1.1, 1.1, K.gold); oval(c, x + k * 6.4 - 0.3, y - 15.3, 0.4, 0.4, K.goldLight); }
  }

  /**
   * A game stall: a striped counter, a pennant of the lens colour on a cream plate, a plush prize on
   * the left, a score board on the right whose bulbs chase and digits flash while the reviewer works.
   */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 19, 3.4, 0.45);
    c.save(); c.beginPath(); c.roundRect(x - 14, y + 1.6, 28, 11.8, [0, 0, 1.6, 1.6]); c.clip();
    c.fillStyle = K.cream; c.fillRect(x - 14, y + 1, 28, 13);
    for (let i = 0; i < 28; i += 8) { c.fillStyle = down(c, y + 2, y + 13, '#e8484f', K.redDark); c.fillRect(x - 14 + i, y + 1, 4, 13); }
    c.fillStyle = down(c, y + 2, y + 5, 'rgba(40,10,20,0.35)', 'rgba(40,10,20,0)'); c.fillRect(x - 14, y + 1.6, 28, 3.4);
    c.restore();
    box(c, x - 14, y + 11.6, 28, 2, [0, 0, 1.6, 1.6], K.boothDark);
    box(c, x - 5.6, y + 3.6, 11.2, 6.4, 1, 'rgba(40,10,20,0.3)'); box(c, x - 5.4, y + 3.2, 10.8, 6.2, 1, K.cream);
    c.fillStyle = accent; c.beginPath(); c.moveTo(x - 4, y + 4.2); c.lineTo(x + 4, y + 4.2); c.lineTo(x, y + 8.8); c.closePath(); c.fill();
    box(c, x - 4, y + 4.2, 8, 0.6, 0.2, 'rgba(255,255,255,0.35)');
    oval(c, x, y + 5.4, 0.7, 0.7, 'rgba(255,255,255,0.8)');
    box(c, x - 15.6, y - 1.6, 31.2, 3.8, 1, K.plankDark);
    c.fillStyle = down(c, y - 2, y + 1.6, '#d6a76a', K.plank); c.beginPath(); c.roundRect(x - 15.6, y - 2.2, 31.2, 3.4, 1); c.fill();
    box(c, x - 14.6, y - 1.9, 29.2, 0.5, 0.25, 'rgba(255,240,205,0.5)');
    // The plush bear on the left, a bow in the lens colour.
    at(c, x - 11.6, y - 3.4, () => {
      oval(c, 0, 0.6, 2.6, 2.2, K.plush); oval(c, 0, 1, 1.4, 1.2, K.plushLight);
      for (const k of [-1, 1]) { oval(c, k * 1.9, -3.6, 0.9, 0.9, K.plush); oval(c, k * 1.9, -3.6, 0.45, 0.45, K.plushLight); }
      oval(c, 0, -2.2, 2.3, 2, K.plush); oval(c, 0, -1.5, 1, 0.7, K.plushLight);
      oval(c, -0.8, -2.5, 0.3, 0.3, K.ink); oval(c, 0.8, -2.5, 0.3, 0.3, K.ink); oval(c, 0, -1.7, 0.35, 0.25, K.redDark);
      shape(c, 'M-1.4 -.4L0 .1L1.4 -.4L1.4 .6L0 .1L-1.4 .6z', K.bulbP);
    });
    // The score board on its post.
    if (lit) soft(c, x + 10, y - 5, 11, 9, '255,220,120', 0.3);
    box(c, x + 9.4, y - 1.6, 1.4, 2, 0.3, K.boothDark);
    box(c, x + 4.2, y - 10.6, 12, 9.4, 1.6, K.board);
    box(c, x + 5.8, y - 8.8, 8.8, 5.8, 0.8, lit ? K.boardLit : K.boardOff);
    const chase = Math.floor(t / 160) % 2;
    for (let i = 0; i < 5; i += 1) {
      const on = lit && (i + chase) % 2 === 0;
      const bx = x + 5.6 + i * 2.3;
      if (on) bulb(c, bx, y - 9.7, K.bulbY, 0.45, 0.25); else oval(c, bx, y - 9.7, 0.45, 0.45, K.bulbOff);
      if (lit && !on) bulb(c, bx, y - 2.1, K.bulbP, 0.45, 0.25); else oval(c, bx, y - 2.1, 0.45, 0.45, K.bulbOff);
    }
    if (lit) {
      const flash = Math.floor(t / 300) % 3;
      for (let d = 0; d < 3; d += 1) {
        if (d === flash) continue;
        const dx = x + 6.8 + d * 2.3;
        box(c, dx, y - 7.6, 1.5, 0.45, 0.2, K.digit); box(c, dx, y - 4.6, 1.5, 0.45, 0.2, K.digit); box(c, dx + 1.1, y - 7.6, 0.45, 3.4, 0.2, K.digit);
      }
      oval(c, x + 13.6, y - 6, 0.5, 0.5, K.bulbC);
    }
    c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(x + 6.2, y - 8.8); c.lineTo(x + 8.6, y - 8.8); c.lineTo(x + 6.2, y - 4.8); c.closePath(); c.fill();
    // The lens colour on the board's frame too.
    box(c, x + 4.2, y - 10.6, 12, 0.9, [1.6, 1.6, 0, 0], accent);
  }

  /** The report: a pink ride ticket with a gold star; read, it is punched and greyed. */
  const TICKET = 'M-5.2 -3.2H5.2V-1.2A1.2 1.2 0 0 0 5.2 1.2V3.4H-5.2V1.2A1.2 1.2 0 0 0 -5.2 -1.2z';
  function ticket(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      const [body, stub, mark, perf] = read ? ['#cbbfc6', '#ddd4d8', '#a8999f', '#a8999f'] : ['#f0507a', '#ffb3c8', '#ffe680', '#b8305a'];
      shape(c, TICKET, body);
      c.save(); c.clip(new Path2D(TICKET)); box(c, 2, -3.4, 3.4, 7, 0, stub); c.restore();
      for (let ly = -2.6; ly < 3.2; ly += 1.1) box(c, 1.8, ly, 0.4, 0.6, 0.2, perf);
      box(c, -4.2, -2.4, 5.4, 0.5, 0.25, stub); box(c, -4.2, 2.1, 5.4, 0.5, 0.25, stub);
      if (read) { oval(c, -1.6, 0.1, 1.2, 1.2, '#5b5058'); return; }
      shape(c, 'M-1.6 -1.9L-1 -.6L.4 -.5L-.7 .4L-.3 1.8L-1.6 1L-2.9 1.8L-2.5 .4L-3.6 -.5L-2.2 -.6z', mark);
      oval(c, 3.6, 0, 0.5, 0.5, perf);
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The showman's striped waistcoat over a white shirt, gold buttons, a navy bow tie. */
  function waistcoat(c, { side, back }) {
    c.save();
    c.beginPath(); if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    c.fillStyle = down(c, 2, 12, '#d0384f', '#9c2238'); c.fillRect(-8, 2, 16, 10);
    for (let x = -7; x < 8; x += 2.2) box(c, x, 2, 0.6, 10, 0, 'rgba(248,228,176,0.55)');
    if (!back && !side) {
      shape(c, 'M-2.4 2L0 9L2.4 2z', '#fbf8f0');
      line(c, 'M-2.4 2L0 9L2.4 2', '#7a1a2c', 0.5);
      for (const yy of [6.4, 8.6]) { oval(c, -2.2, yy, 0.5, 0.5, '#ffd23a'); oval(c, 2.2, yy, 0.5, 0.5, '#ffd23a'); }
    } else if (side) { shape(c, 'M3 2L5.4 4V10L2.6 4.4z', '#fbf8f0'); oval(c, 2.4, 6.6, 0.45, 0.45, '#ffd23a'); oval(c, 2.4, 8.6, 0.45, 0.45, '#ffd23a'); }
    else box(c, -4, 6.6, 8, 0.9, 0.4, '#7a1a2c');
    c.fillStyle = down(c, 9, 12, 'rgba(0,0,0,0)', 'rgba(40,0,10,0.3)'); c.fillRect(-8, 9, 16, 3);
    c.restore();
    if (!back) at(c, side ? 3.4 : 0, 2.6, () => { shape(c, 'M0 0L-2.4 -1.3V1.3z', '#26306e'); shape(c, 'M0 0L2.4 -1.3V1.3z', '#26306e'); oval(c, 0, 0, 0.7, 0.7, '#3a46a0'); });
  }

  /** The showman's straw boater with its red band; it tips when he is happy. */
  function boater(c, { side, mode, t }) {
    at(c, side ? -0.6 : 0, 0.6, () => {
      oval(c, 0, 0.2, 7.6, 1.7, '#b8984a');
      oval(c, 0, -0.1, 7.4, 1.5, '#ecd27e');
      c.fillStyle = down(c, -4.4, 0, '#fff0b8', '#ecd27e'); c.beginPath(); c.roundRect(-4.2, -4.4, 8.4, 4.4, [1, 1, 0.3, 0.3]); c.fill();
      box(c, -4.2, -1.9, 8.4, 1.4, 0, '#c2304a');
      oval(c, 0, -4.4, 4.2, 0.8, '#f4dc8e');
      for (let i = 0; i < 4; i += 1) box(c, -3.4 + i * 2.2, -3.8, 0.3, 1.6, 0.1, 'rgba(184,152,74,0.5)');
    }, { turn: mode === 'happy' ? Math.sin(t / 130) * 0.12 : 0 });
  }

  /** A visitor's striped paper cap; a candyfloss in hand when walking about. */
  function paperCap(c, { side, back, seated }) {
    const x = side ? 0.3 : 0;
    const cap = `M${x - 4.8} -8.6L${x - 3.6} -12.4Q${x} -14.6 ${x + 3.6} -12.4L${x + 4.8} -8.6z`;
    shape(c, cap, '#ff8fc4');
    c.save(); c.clip(new Path2D(cap));
    for (const dx of [-2.6, 0, 2.6]) box(c, x + dx - 0.6, -15, 1.2, 7, 0, '#fff4f8');
    c.restore();
    box(c, x - 5.2, -9.6, 10.4, 1.4, 0.7, '#d65a9a');
    box(c, x - 4.4, -9.4, 3, 0.4, 0.2, 'rgba(255,255,255,0.4)');
    if (seated || back) return;
    const [hx, hy, top] = side ? [3.2, 5.2, -0.4] : [5.2, 6, -0.2];
    line(c, `M${hx} ${hy}L${hx + 0.6} ${top + 1.8}`, '#e6e0ea', 0.45);
    oval(c, hx + 0.7, top, 2.2, 2.3, K.candy); oval(c, hx + 0.1, top - 0.6, 1, 1, K.candyLight); oval(c, hx + 1.5, top + 0.7, 0.9, 0.8, '#f27fbe');
  }

  // Willy is a clown, drawn in his place (the pixel room never draws Willy): white face, orange wig,
  // red nose, painted smile, ruffled collar, a dotted purple suit, big red shoes, a tiny top hat.
  const W = {
    face: '#fbf1ea', faceShade: '#e8d8cc', nose: '#e8282e', wig: '#ff6a2a', wigLight: '#ffb030', mouth: '#d81f3a', paint: '#3a7ae0',
    suit: '#7a4fd0', suitTop: '#8f66e0', suitDark: '#5a34a8', dot: '#ffd23a', ruffle: '#ffffff', ruffleB: '#7fe0c8',
    trousers: '#2fb0e0', shoe: '#e8282e', glove: '#ffffff', hat: '#2f9a5a', hatTop: '#3cb06c', hatBand: '#ffd23a',
    balloon: '#ff4f9a', balloonLight: '#ffc0dc', eye: '#1c1720',
  };

  function wigTuft(c, x, y, s = 1) {
    oval(c, x, y, 1.9 * s, 1.7 * s, W.wig);
    oval(c, x + s, y - 0.9 * s, 1.4 * s, 1.3 * s, W.wig);
    oval(c, x - s, y + s, 1.4 * s, 1.3 * s, W.wig);
    oval(c, x - 0.4 * s, y - 0.6 * s, 0.6 * s, 0.5 * s, W.wigLight);
  }

  function topHat(c) {
    oval(c, 0, -0.6, 3.8, 0.9, '#1f6a3e');
    c.fillStyle = down(c, -6.6, -0.6, W.hatTop, W.hat); c.beginPath(); c.roundRect(-2.4, -6.4, 4.8, 5.9, [0.8, 0.8, 0.3, 0.3]); c.fill();
    box(c, -2.4, -2.4, 4.8, 1.1, 0, W.hatBand);
    box(c, 1, -5.8, 0.6, 3, 0.3, 'rgba(255,255,255,0.3)');
    oval(c, 0, -6.4, 2.4, 0.6, W.hatTop);
  }

  /** Clown legs: blue trousers, big red shoes; they swing from the side, lift in turn from the front. */
  function clownLegs(c, moving, t, side) {
    const s = moving ? Math.sin((t / 420) * TAU) : 0;
    for (const k of [-1, 1]) {
      const lift = side ? 0 : Math.max(0, s * k) * 2.4;
      at(c, side ? k * 0.5 : k * 2.1, 5.6, () => {
        box(c, -1.5, 0, 3, 4 - lift, 1.2, W.trousers);
        oval(c, side ? 1.4 : k * 0.8, 4.1 - lift, side ? 2.8 : 2.3, 1.2, W.shoe);
        oval(c, side ? 1.9 : k * 1.2, 3.7 - lift, 0.8, 0.4, 'rgba(255,255,255,0.45)');
      }, { turn: side ? s * k * 0.8 : 0 });
    }
  }

  function clown(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7.6, 2.3);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) clownLegs(c, walking || angry, t, side);
      const arm = (k) => at(c, k * (side ? 0.6 : 3.9), 1.4, () => { box(c, -1.15, 0, 2.3, 4.4, 1.1, W.suitDark); oval(c, 0, 4.7, 1.35, 1.3, W.glove); oval(c, -0.3, 4.4, 0.5, 0.4, '#e6e0ea'); }, { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      const wide = side ? 3.6 : 4.5;
      c.fillStyle = down(c, -1, 7.4, W.suitTop, W.suit); c.beginPath(); c.roundRect(-wide, -0.6, wide * 2, 7.9, 2.6); c.fill();
      box(c, -wide, 5.4, wide * 2, 1.9, [0, 0, 2.6, 2.6], W.suitDark);
      for (const [dx, dy] of side ? [[-2, 2], [1.6, 3.6], [-0.6, 5]] : [[-2.6, 2.2], [1.4, 1.6], [2.4, 4.2], [-1.4, 4.6], [0.2, 3]]) oval(c, dx, dy, 0.5, 0.5, W.dot);
      if (side) arm(1); else { arm(-1); arm(1); }
      // The ruffled collar.
      const n = side ? 4 : 6, cw = side ? 3.8 : 5.2;
      for (let i = 0; i < n; i += 1) { const rx = -cw + (i + 0.5) * ((cw * 2) / n); oval(c, rx, -0.1, (cw / n) * 1.15, 1.25, W.ruffle); oval(c, rx, 0.4, 0.4, 0.4, W.ruffleB); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (side) {
          wigTuft(c, -3.4, -2.6, 1.05); wigTuft(c, -2.6, -6, 0.95);
          oval(c, 0.8, -3.4, 4.4, 4.4, W.face); oval(c, -0.6, -1.6, 2.2, 2, W.faceShade);
          wigTuft(c, -2.4, -3.2, 0.85);
          if (asleep) line(c, 'M2 -3.8q.8 .7 1.6 0', W.eye, 0.6);
          else if (V.blinks(t, 9)) line(c, 'M2 -3.8h1.6', W.eye, 0.6);
          else { shape(c, 'M2.8 -6.6l.5 .9l-.5 .9l-.5 -.9z', W.paint); oval(c, 2.8, -3.8, 0.75, 1, W.eye); oval(c, 3, -4.1, 0.28, 0.28, '#fff'); }
          line(c, angry ? 'M2.4 -.9q1 -.7 2 0' : 'M2 -1.6q1.2 1.4 2.8 .1', W.mouth, 0.8);
          oval(c, 5.2, -2.6, 1.25, 1.2, W.nose); oval(c, 4.8, -3, 0.4, 0.35, 'rgba(255,255,255,0.6)');
        } else {
          for (const k of [-1, 1]) wigTuft(c, k * 5, -3.2);
          oval(c, 0, -3.6, 4.7, 4.4, back ? W.wig : W.face);
          if (back) { for (const [wx, wy] of [[-2.6, -2], [2.6, -2], [0, -1.2], [-1.6, -5], [1.6, -5]]) wigTuft(c, wx, wy, 1); }
          else {
            if (asleep) line(c, 'M-2.8 -3.4q.8 .8 1.6 0M1.2 -3.4q.8 .8 1.6 0', W.eye, 0.6);
            else if (V.blinks(t, 9)) line(c, 'M-2.7 -3.6h1.5M1.2 -3.6h1.5', W.eye, 0.6);
            else {
              for (const k of [-1, 1]) { shape(c, `M${k * 1.9} -6.4l.45 .8l-.45 .8l-.45 -.8z`, W.paint); oval(c, k * 1.9, -3.7, 0.8, 1.05, W.eye); oval(c, k * 1.9 + 0.25, -4.05, 0.28, 0.28, '#fff'); }
            }
            if (angry) { line(c, 'M-3.3 -5.6L-1.1 -4.8M3.3 -5.6L1.1 -4.8', W.wig, 0.7); line(c, 'M-1.6 -.6q1.6 -1.2 3.2 0', W.mouth, 0.9); }
            else if (asleep) oval(c, 0, -0.9, 0.7, 0.7, W.mouth);
            else shape(c, 'M-2.8 -1.6Q0 1.4 2.8 -1.6Q0 -.2 -2.8 -1.6z', W.mouth);
            oval(c, 0, -2.4, 1.25, 1.15, W.nose); oval(c, -0.35, -2.8, 0.4, 0.35, 'rgba(255,255,255,0.6)');
          }
          for (const k of [-1, 1]) wigTuft(c, k * 3.4, -6.6, 0.9);
        }
        at(c, side ? -0.1 : 0, -7.4, () => topHat(c), { scale: 0.85, turn: asleep ? 0.25 : Math.sin(t / 500) * 0.12 + swing * 0.05 });
      });
    }, { flip: dir === 'left' });
  }

  /** The clown flat on the grass: his nose and hat rolled off, his balloon slipping away into the sky. */
  function clownFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      for (const k of [-1, 1]) at(c, -5, k * 1.5, () => { box(c, -5, -1.3, 5.6, 2.6, 1.1, W.trousers); oval(c, -5.6, 0, 1.3, 2.4, W.shoe); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      c.fillStyle = down(c, -3.6, 3.6, W.suitTop, W.suit); c.beginPath(); c.roundRect(-6, -3.6, 8.6, 7.2, 2.6); c.fill();
      for (const [dx, dy] of [[-4.4, -1.6], [-1.8, 1.6], [0, -2], [-3.2, 2.2]]) oval(c, dx, dy, 0.5, 0.5, W.dot);
      for (let i = 0; i < 4; i += 1) { oval(c, 2.4, -3 + i * 2, 1.1, 1.2, W.ruffle); oval(c, 2.7, -3 + i * 2, 0.35, 0.35, W.ruffleB); }
      wigTuft(c, 5.4, -5); wigTuft(c, 5.8, 4.6); wigTuft(c, 10.4, -1.6, 0.9); wigTuft(c, 10.4, 1.4, 0.9);
      oval(c, 6.2, 0, 4.2, 4.2, W.face);
      line(c, 'M4.4 -2.3l1.6 1.6M6 -2.3l-1.6 1.6M7.4 -2.3l1.6 1.6M9 -2.3l-1.6 1.6', W.eye, 0.6);
      line(c, 'M4.4 1.8q2.2 1.6 4.4 0', W.mouth, 0.8);
      // The red nose rolling to and fro, the hat on its side.
      const roll = Math.sin(t / 300) * 1.4;
      at(c, 14 + roll, 7, () => { oval(c, 0, 0, 1.25, 1.2, W.nose); oval(c, -0.4, -0.4, 0.4, 0.35, 'rgba(255,255,255,0.6)'); }, { turn: roll });
      at(c, 17, 3.2, () => topHat(c), { turn: 1.45 + Math.sin(t / 200) * 0.09, scale: 0.85 });
      // The balloon he let go of floats up, sways and fades, then he finds another.
      const p = (t % 5000) / 5000;
      const by = 1 - p * 34, bx = -9 + Math.sin(t / 400) * 2;
      c.globalAlpha = p > 0.7 ? (1 - p) / 0.3 : 1;
      c.strokeStyle = '#e6e0ea'; c.lineWidth = 0.3; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + 1, by + 2, bx, by + 4); c.stroke();
      oval(c, bx, by - 3, 2.4, 2.9, W.balloon); oval(c, bx - 0.8, by - 4, 0.7, 1, W.balloonLight, -0.4);
      c.fillStyle = W.balloon; c.beginPath(); c.moveTo(bx - 0.5, by + 0.1); c.lineTo(bx + 0.5, by + 0.1); c.lineTo(bx, by - 0.5); c.closePath(); c.fill();
      c.globalAlpha = 1;
    }, { flip: dir === 'left' });
  }

  V.addTheme('funfair', {
    floor, wall, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: ticket, glow: '70,50,120',
    wear: {
      goldfish: { over: paperCap, hat: true },
      elephant: { body: waistcoat, sleeve: '#8a5a68', head: boater },
      dunce: { draw: clown, drawFallen: clownFallen, cap: topHat },
    },
  });
}());

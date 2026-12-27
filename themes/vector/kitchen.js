// EGM Office theme pack: the « kitchen » room (themes/kitchen.js) drawn with smooth vector shapes: a restaurant kitchen during service.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    tile: '#eee7d6', tileShade: '#e2d9c4', grout: '#cfc5ae', backsplash: '#9ea7ae',
    steel: '#b4bcc3', steelLight: '#dde3e8', steelDark: '#7d868e', steelDeep: '#565e66',
    copper: '#c46b38', copperLight: '#e8955e', copperDark: '#8e4622',
    passDark: '#3a2a22', passWarm: '#6b4532', heat: '#ff7a3a', heatGlow: '#ffb070',
    ticket: '#fbf6e8', ticketLine: '#9a9280', ticketRed: '#d8432f',
    shelf: '#8a6a4a', shelfDark: '#634a32', jar: '#c9e3d8', jarLid: '#c0392b', spice: '#e2a93b', spiceRed: '#b8442c',
    quarryA: '#a35f4a', quarryB: '#98573f', mat: '#2f3236', matRib: '#45494e', matEdge: '#e2b43a',
    board: '#c99a62', boardDark: '#9b7044', carrot: '#ef8a2a', leaf: '#4fa34a', leafDark: '#2f7a35', tomato: '#e0473a', onion: '#efe2c4',
    flame: '#3d8bf2', flameHot: '#a8d4ff', knobOn: '#e0473a', knobOff: '#3a3f45',
    water: '#5aa9c9', waterDeep: '#3b85a6', pebble: '#8c8478', pebbleLight: '#b5ad9f',
    vinyl: '#c0392b', vinylLight: '#e05a4a', pot: '#b7703c', potDark: '#8a5028', soil: '#4a3426', crate: '#b98b56', crateDark: '#8a6238',
    potato: '#c9a66b', potatoDark: '#a5834e', door: '#a9b1b8', doorDark: '#6f7880', porthole: '#f2c46a',
    toque: '#fdfdf8', toqueShade: '#d8d6cc', jacket: '#f6f4ec', jacketShade: '#d2cec2', button: '#6e6a62', scarf: '#d94b3b',
    apron: '#f3f1ea', apronTie: '#c9c5b8',
  };
  const M = { fur: '#b29a84', furShade: '#8f7865', furLight: '#e2d3c2', ear: '#eea9b6', nose: '#e2788c', whisker: '#5a4c44', tail: '#d9a0a8', cheese: '#f2c94c', cheeseHole: '#c99a22' };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  const mix = (a, b, k) => {
    const p = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return `#${x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
  };

  // ------------------------------------------------------------------------------------- the room

  /** A floor drain: a small round steel grate. */
  function drain(c, x, y) {
    oval(c, x + 3.5, y + 2.8, 4, 2.9, 'rgba(60,30,20,0.25)');
    oval(c, x + 3.5, y + 2.5, 3.8, 2.7, K.steelDeep); oval(c, x + 3.5, y + 2.5, 3, 2, K.steelDark);
    line(c, `M${x + 1.6} ${y + 2.5}h3.8M${x + 2} ${y + 1.4}h3M${x + 2} ${y + 3.6}h3`, K.steelDeep, 0.5);
  }

  /** Red quarry tiles, almost plain, two drains, a rubber mat from the doors to the chef, the swinging doors. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#a7634d', '#975540');
    c.fillRect(0, top, w, h - top);
    for (let y = top, row = 0; y < h; y += 12, row += 1) for (let x = 0; x < w; x += 12) if ((x / 12 + row) % 2) { c.fillStyle = 'rgba(90,40,25,0.06)'; c.fillRect(x, y, 12, 12); }
    c.fillStyle = 'rgba(110,60,44,0.32)';
    for (let y = top + 11.8; y < h; y += 12) c.fillRect(0, y, w, 0.4);
    for (let x = 11.8; x < w; x += 12) c.fillRect(x, top, 0.4, h - top);
    c.fillStyle = 'rgba(255,220,200,0.08)';
    for (let y = top + 12.2; y < h; y += 12) c.fillRect(0, y, w, 0.4);
    c.fillStyle = down(c, top, top + 8, 'rgba(50,30,25,0.3)', 'rgba(50,30,25,0)'); c.fillRect(0, top, w, 8);
    drain(c, 86, 128); drain(c, 228, 128);
    // The rubber mat path, ribbed, from the chef's mat down to the doors.
    const mid = w / 2;
    box(c, mid - 10, top + 38, 20, h - top - 38, 0, K.mat);
    for (let y = top + 40; y < h; y += 2.4) box(c, mid - 8.6, y, 17.2, 0.7, 0.35, 'rgba(80,86,92,0.6)');
    box(c, mid - 10, top + 38, 0.9, h - top - 38, 0, K.matEdge); box(c, mid + 9.1, top + 38, 0.9, h - top - 38, 0, K.matEdge);
    // The swinging double doors at the bottom edge, each with its porthole.
    box(c, 145, h - 13, 30, 15, 1.4, K.steelDeep);
    for (const lx of [146.6, 160.4]) {
      c.fillStyle = down(c, h - 12, h, K.steelLight, K.door); c.beginPath(); c.roundRect(lx, h - 11.6, 13, 13, 1); c.fill();
      box(c, lx, h - 3.8, 13, 2, 0, K.doorDark);
      oval(c, lx + 6.5, h - 7.4, 3.3, 3.3, K.steelDeep);
      c.fillStyle = down(c, h - 10, h - 5, '#ffe2a0', K.porthole); c.beginPath(); c.ellipse(lx + 6.5, h - 7.4, 2.5, 2.5, 0, 0, TAU); c.fill();
      oval(c, lx + 5.6, h - 8.4, 0.9, 0.6, 'rgba(255,255,240,0.8)', -0.5);
    }
  }

  function wall(c, w, height, night) {
    const dim = (col) => (night ? mix(col, '#1d2030', 0.55) : col);
    c.fillStyle = down(c, 0, height, dim('#f3ecdc'), dim(K.tile)); c.fillRect(0, 0, w, height);
    // Subway tiles: soft joints, a few slightly darker tiles.
    for (let row = 0, y = 0; y < height; row += 1, y += 5) {
      for (let x = row % 2 ? -5 : 0; x < w; x += 10) {
        if (pick(x + 50, y) % 5 === 0) box(c, x + 0.3, y + 0.3, 9.4, 4.4, 0.8, dim(K.tileShade));
        box(c, x + 0.8, y + 0.6, 8, 0.6, 0.3, night ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.45)');
      }
      box(c, 0, y + 4.7, w, 0.5, 0, dim(K.grout));
      for (let x = row % 2 ? -5 : 0; x < w; x += 10) box(c, x + 9.7, y, 0.5, 4.8, 0, dim(K.grout));
    }
    // The steel backsplash at the foot of the wall.
    c.fillStyle = down(c, height - 4, height, dim(K.steelLight), dim(K.backsplash)); c.fillRect(0, height - 4, w, 4);
    box(c, 0, height - 0.8, w, 0.8, 0, 'rgba(40,44,50,0.35)');

    // The extractor hood over the range, its filter slats, the utensil rail under it.
    c.fillStyle = down(c, 0, 11, dim(K.steelLight), dim(K.steelDark));
    c.beginPath(); c.moveTo(5, 0); c.lineTo(135, 0); c.lineTo(139, 9); c.quadraticCurveTo(139, 11, 137, 11); c.lineTo(3, 11); c.quadraticCurveTo(1, 11, 1, 9); c.closePath(); c.fill();
    for (let x = 9; x < 132; x += 6) box(c, x, 4.6, 3.8, 3.4, 0.6, dim(K.steelDark));
    box(c, 1, 9.4, 138, 1.6, 0.6, dim(K.steelDeep));
    box(c, 4, 1.2, 128, 0.6, 0.3, 'rgba(255,255,255,0.4)');
    box(c, 6, 12, 64, 0.9, 0.45, dim(K.steelDeep));
    for (const [hx, kind] of [[10, 0], [18, 1], [28, 2], [40, 0], [48, 2], [60, 1]]) {
      oval(c, hx + 0.5, 13.2, 0.8, 0.8, dim(K.steelDeep));
      if (kind === 0) { line(c, `M${hx + 0.5} 13.6V22`, dim(K.steelDark), 0.8); oval(c, hx + 0.5, 23, 1.8, 1.4, dim(K.steel)); oval(c, hx + 0.1, 22.6, 0.7, 0.4, 'rgba(255,255,255,0.6)'); }
      else if (kind === 1) { line(c, `M${hx + 0.5} 13.6V21`, dim(K.steelDark), 0.8); box(c, hx - 1.2, 20.6, 3.4, 4.6, 0.6, dim(K.steelLight)); for (const sx of [-0.2, 1]) box(c, hx + sx, 21.6, 0.4, 2.8, 0.2, dim(K.steelDark)); }
      else {
        line(c, `M${hx + 0.5} 13.6V19.4`, dim(K.copperDark), 0.9);
        c.fillStyle = down(c, 19, 25.4, dim(K.copperLight), dim(K.copperDark)); c.beginPath(); c.ellipse(hx + 0.5, 22.2, 4.6, 3.2, 0, 0, TAU); c.fill();
        oval(c, hx - 1.4, 21, 1.6, 0.8, 'rgba(255,220,180,0.55)', -0.3);
      }
    }

    // The pass to the dining room: tickets on their rail, a warm opening under heat lamps.
    box(c, 76, 13, 60, 0.9, 0.4, dim(K.steelDeep));
    for (let i = 0; i < 6; i += 1) {
      const tx = 79 + i * 9 + (pick(i, 3) % 3), tall = 7 + (pick(i, 7) % 3);
      at(c, tx + 3, 14, () => {
        box(c, -3, 0.3, 6, tall, 0.4, 'rgba(60,50,40,0.18)'); box(c, -3, 0, 6, tall, 0.4, dim(K.ticket));
        box(c, -3, 0, 6, 1, [0.4, 0.4, 0, 0], dim(i % 2 ? K.ticketRed : K.steelDark));
        box(c, -2, 2.8, 4, 0.5, 0.25, dim(K.ticketLine)); box(c, -2, 4.4, 3, 0.5, 0.25, dim(K.ticketLine)); box(c, -2, 6, 3.6, 0.5, 0.25, dim(K.ticketLine));
      }, { turn: ((pick(i, 9) % 5) - 2) * 0.03 });
    }
    box(c, 76, 23, 60, 13, 1.2, dim(K.steelDeep));
    c.fillStyle = night ? down(c, 25, 35, '#2a1e18', K.passDark) : down(c, 25, 35, '#8a5638', K.passWarm);
    c.fillRect(78, 25, 56, 10);
    if (!night) for (const lx of [86, 104, 122]) soft(c, lx + 0.5, 30, 9, 5, '255,140,70', 0.4);
    for (const lx of [86, 104, 122]) {
      shape(c, `M${lx - 3} 25h7l-1 2.2h-5z`, dim(K.steelDark));
      oval(c, lx + 0.5, 27.4, 2, 0.6, night ? '#4a3a32' : K.heatGlow);
    }
    // A plate waiting on the pass.
    oval(c, 99, 33, 5.2, 1.4, dim(K.ticket)); oval(c, 99, 32.3, 2.4, 0.9, dim(K.leaf)); oval(c, 99.4, 31.9, 1, 0.6, dim(K.tomato));
    c.fillStyle = down(c, 33.6, 36, dim(K.steelLight), dim(K.steel)); c.fillRect(76, 33.8, 60, 2.2);

    // Shelves on the right: pots, jars and spice tins.
    for (const sy of [14, 27]) {
      box(c, 186, sy, 96, 1.8, 0.4, dim(K.shelf)); box(c, 186, sy + 1.8, 96, 0.8, 0.3, dim(K.shelfDark));
      for (const bx of [190, 277]) shape(c, `M${bx} ${sy + 2.4}h1.2v3l-3 0v-.8h1.8z`, dim(K.shelfDark));
    }
    c.fillStyle = down(c, 7, 14, dim(K.steelLight), dim(K.steelDark)); c.beginPath(); c.roundRect(190, 7, 12, 7, [0.6, 0.6, 1.4, 1.4]); c.fill();
    box(c, 187.6, 9, 2.6, 1.4, 0.6, dim(K.steelDark)); box(c, 201.8, 9, 2.6, 1.4, 0.6, dim(K.steelDark));
    c.fillStyle = down(c, 9, 14, dim(K.steel), dim(K.steelDeep)); c.beginPath(); c.roundRect(205, 9.4, 10, 4.6, [0.4, 0.4, 1, 1]); c.fill(); box(c, 204, 9, 12, 1, 0.5, dim(K.steelLight));
    c.fillStyle = down(c, 8, 14, dim(K.copperLight), dim(K.copperDark)); c.beginPath(); c.roundRect(220, 8, 14, 6, [0.6, 0.6, 1.6, 1.6]); c.fill(); box(c, 233.6, 9.6, 4, 1, 0.5, dim(K.copperDark));
    for (let i = 0; i < 5; i += 1) {
      const jx = 242 + i * 8;
      box(c, jx, 8.6, 6, 5.4, 1, dim(K.jar)); box(c, jx + 0.8, 10.6, 4.4, 3.2, 0.8, dim([K.tomato, K.leaf, K.spice, K.carrot, K.onion][i]));
      box(c, jx - 0.2, 7.6, 6.4, 1.4, 0.5, dim(K.jarLid)); box(c, jx + 0.6, 9.2, 0.7, 3.6, 0.35, 'rgba(255,255,255,0.5)');
    }
    for (let i = 0; i < 10; i += 1) {
      const sx = 190 + i * 9;
      box(c, sx, 22.6, 6, 4.4, 0.8, dim(i % 3 === 1 ? K.spiceRed : i % 3 ? K.spice : K.steel));
      box(c, sx, 22.4, 6, 1, 0.4, dim(K.steelDark)); box(c, sx + 1.4, 24.4, 3.2, 1.2, 0.3, dim('#f4ecd8'));
    }

    // A small high window: daylight, then the moon.
    box(c, 291.4, 3.4, 21.2, 13.2, 1.2, dim(K.steelDark));
    c.save(); c.beginPath(); c.roundRect(293, 5, 18, 10, 0.6); c.clip();
    c.fillStyle = night ? down(c, 5, 15, '#0f1430', '#252c58') : down(c, 5, 15, '#9fd6ee', '#dff2f8'); c.fillRect(293, 5, 18, 10);
    if (night) { soft(c, 306, 9, 5, 5, '244,241,208', 0.35); oval(c, 306, 9, 1.9, 1.9, '#f4f1d0'); oval(c, 307, 8.4, 1.6, 1.6, '#151b40'); oval(c, 295.6, 7.4, 0.3, 0.3, '#e8ecff'); oval(c, 298.4, 12.4, 0.3, 0.3, '#e8ecff'); }
    else { oval(c, 297, 8, 2.4, 1, 'rgba(255,255,255,0.85)'); shape(c, 'M295 5h3l-4 10h-3z', 'rgba(255,255,255,0.3)'); }
    c.restore();
    box(c, 301.4, 5, 1.2, 10, 0, dim(K.steelDark));
    // The night light under the window: a dim blue glow when the kitchen is closed.
    box(c, 296, 21.8, 6, 3.4, 1, K.steelDeep);
    if (night) { soft(c, 299, 23.4, 6, 4, '168,212,255', 0.5); box(c, 297, 22.8, 4, 1.4, 0.6, K.flameHot); } else box(c, 297, 22.8, 4, 1.4, 0.6, dim(K.steelDark));
  }

  /** The chef's anti-fatigue mat: black rubber with rows of holes and yellow safety edges. */
  function rug(c, x, y, w, h) {
    box(c, x - 5.4, y - 1, w + 12, h + 4, 2.6, 'rgba(30,20,16,0.3)');
    box(c, x - 6, y - 2, w + 12, h + 4, 2.6, K.mat);
    c.strokeStyle = K.matEdge; c.lineWidth = 1; c.beginPath(); c.roundRect(x - 5.4, y - 1.4, w + 10.8, h + 2.8, 2.2); c.stroke();
    for (let j = 2, row = 0; j < h - 1; j += 3, row += 1) for (let i = 1 + (row % 2) * 2; i < w - 1; i += 4) box(c, x + i, y + j, 2, 1, 0.5, K.matRib);
    box(c, x - 4, y - 0.6, w + 8, 0.5, 0.25, 'rgba(255,255,255,0.1)');
  }

  /** The live seafood tank: steel frame, pebbles and a rock, an air stone bubbling. */
  function aquarium(c, x, y, t) {
    box(c, x - 2, y - 2, 44, 25, 1.6, K.steelDeep);
    V.tank(c, x, y, t, { tall: 20, water: ['#8fcfe6', K.waterDeep], sand: [K.pebble, K.pebbleLight], stones: [K.steelDark, K.steel], weeds: ['#3f8aaa', '#4e98b6'], shine: 1 });
    c.save(); c.beginPath(); c.rect(x, y, 40, 20); c.clip();
    for (let i = 0; i < 8; i += 1) oval(c, x + 2.5 + i * 5, y + 18.2 + (i % 2) * 0.6, 1.3, 0.8, i % 2 ? K.pebbleLight : K.pebble);
    c.fillStyle = down(c, y + 13, y + 18.6, K.steel, K.steelDark); c.beginPath(); c.ellipse(x + 30.5, y + 16.6, 4, 2.6, 0, 0, TAU); c.fill();
    line(c, `M${x + 35.5} ${y - 2}V${y + 16}`, K.steelDeep, 0.8);
    oval(c, x + 35.5, y + 17, 1.8, 1, K.pebbleLight);
    // The air stone's bubbles, rising and popping at the surface.
    for (let k = 0; k < 5; k += 1) {
      const up = ((t / 1700) + k / 5) % 1;
      oval(c, x + 35.5 + Math.sin(up * 10 + k) * 0.9, y + 16 - up * 15.4, 0.4 + up * 0.4, 0.4 + up * 0.4, 'rgba(242,251,255,0.85)');
    }
    c.restore();
    c.fillStyle = down(c, y - 3, y - 0.6, K.steelLight, K.steel); c.beginPath(); c.roundRect(x - 2.6, y - 3, 45.2, 2.4, 0.8); c.fill();
    c.fillStyle = down(c, y + 20, y + 23.4, K.steelLight, K.steelDark); c.beginPath(); c.roundRect(x - 2.6, y + 20.2, 45.2, 3, 0.8); c.fill();
  }

  /** A heat lamp hanging on its cord: a copper shade, the bulb takes the stage colour and glows down. */
  function lamp(c, x, light, t = 0) {
    const pulse = 0.9 + 0.1 * Math.sin(t / 400 + x);
    V.lampGlow(c, x, 36, light && { color: light.color, strength: light.strength * pulse });
    line(c, `M${x} 22V30.4`, K.steelDeep, 0.5);
    box(c, x - 1.2, 29.8, 2.4, 1.4, 0.4, K.steelDark);
    c.fillStyle = down(c, 31, 35, K.copperLight, K.copperDark);
    c.beginPath(); c.moveTo(x - 1.6, 31); c.lineTo(x + 1.6, 31); c.quadraticCurveTo(x + 4.8, 31.8, x + 4.8, 35); c.lineTo(x - 4.8, 35); c.quadraticCurveTo(x - 4.8, 31.8, x - 1.6, 31); c.fill();
    box(c, x - 4.8, 34.6, 9.6, 0.8, 0.4, K.copperDark);
    oval(c, x, 35.6, 2.6, 0.9, light ? light.color : K.steelDark);
    if (light) { c.globalAlpha = 0.5 * pulse; oval(c, x, 35.5, 1.4, 0.5, '#fff3dc'); c.globalAlpha = 1; }
    oval(c, x - 2, 32.2, 1, 0.5, 'rgba(255,220,180,0.6)', -0.4);
  }

  /** In the corners: a basil pot at the top, a crate of potatoes and carrots at the bottom. */
  function plant(c, x, y, t) {
    const sway = Math.sin(t / 1300 + x) * 0.05;
    shadow(c, x + 6, y + 19.6, 8, 2.4, 0.38);
    if (y < 100) {
      at(c, x + 6, y + 11, () => {
        for (const [dx, dy, turn, col] of [[-3.6, -2.4, -1, K.leafDark], [3.6, -3, 1, K.leafDark], [-2, -5.4, -0.5, K.leaf], [2.4, -6, 0.6, K.leaf], [0, -8.6, 0, '#6cbf5a'], [-4.2, -0.4, -1.3, K.leaf], [4.2, -0.8, 1.3, K.leaf]]) {
          at(c, dx, dy, () => { oval(c, 0, 0, 2, 2.8, col); line(c, 'M0 1.6V-1.6', 'rgba(255,255,255,0.3)', 0.3); }, { turn: turn + sway * 2 });
        }
      });
      c.fillStyle = down(c, y + 12, y + 20, K.pot, K.potDark);
      c.beginPath(); c.moveTo(x + 1.6, y + 12.6); c.lineTo(x + 10.4, y + 12.6); c.lineTo(x + 9.4, y + 19.2); c.quadraticCurveTo(x + 9.2, y + 20, x + 8.4, y + 20); c.lineTo(x + 3.6, y + 20); c.quadraticCurveTo(x + 2.8, y + 20, x + 2.6, y + 19.2); c.closePath(); c.fill();
      box(c, x + 1, y + 11.4, 10, 2.2, 0.8, K.copperLight); oval(c, x + 6, y + 11.6, 4.2, 0.6, K.soil);
      box(c, x + 3.4, y + 14.6, 0.8, 3.6, 0.4, 'rgba(255,210,170,0.45)');
      return;
    }
    // The crate: vegetables peeping over its slats.
    at(c, x + 9.8, y + 7, () => { shape(c, 'M-1 0h2l-.8 6h-.4z', K.carrot); line(c, 'M0 0l-1 -2M0 0l1 -2M0 0v-2.4', K.leaf, 0.6); }, { turn: 0.15 + sway });
    at(c, x + 2.6, y + 6.6, () => { shape(c, 'M-.9 0h1.8l-.7 5h-.4z', K.carrot); line(c, 'M0 0l-.8 -1.8M0 0l.8 -1.8', K.leaf, 0.5); }, { turn: -0.2 - sway });
    for (const [px, py, col] of [[2.6, 8, K.potato], [5.8, 7.4, K.potatoDark], [8.8, 8.2, K.potato]]) { oval(c, x + px, y + py, 2, 1.6, col); oval(c, x + px - 0.6, y + py - 0.5, 0.6, 0.3, 'rgba(255,240,200,0.45)'); }
    c.fillStyle = down(c, y + 8, y + 20, K.crate, K.crateDark); c.beginPath(); c.roundRect(x - 0.4, y + 8.6, 12.8, 11.4, 0.8); c.fill();
    for (const cy of [y + 11.4, y + 15.2, y + 19]) box(c, x - 0.4, cy, 12.8, 0.7, 0, 'rgba(90,60,30,0.5)');
    box(c, x - 0.4, y + 8.6, 1.2, 11.4, 0.4, K.crateDark); box(c, x + 11.2, y + 8.6, 1.2, 11.4, 0.4, K.crateDark);
    box(c, x + 0.6, y + 9.2, 10.6, 0.5, 0.25, 'rgba(255,230,190,0.35)');
  }

  /** A steel stool with a red vinyl seat, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 8, 2.6, 0.25);
    for (const k of [-1, 1]) box(c, x + k * 3.2 - 0.9, y - 11, 1.8, 9.6, 0.8, K.steel);
    box(c, x - 4.4, y - 6, 8.8, 1, 0.5, K.steelDark);
    c.fillStyle = down(c, y - 16, y - 10, K.vinylLight, K.vinyl); c.beginPath(); c.roundRect(x - 6, y - 16, 12, 5.6, 2.6); c.fill();
    box(c, x - 4.4, y - 15.2, 8.8, 1, 0.5, 'rgba(255,255,255,0.3)');
  }

  /** A stainless prep station: chopping board on the left, a pot on its burner on the right, a cloth in the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 19, 3.6, 0.4);
    for (const k of [-1, 1]) box(c, x + k * 12.4 - 1, y + 10, 2, 4, 0.6, K.steelDark);
    c.fillStyle = down(c, y + 1, y + 12, K.steelLight, K.steel); c.beginPath(); c.roundRect(x - 14.4, y + 1, 28.8, 10.6, [0, 0, 1.6, 1.6]); c.fill();
    box(c, x - 14.4, y + 10.6, 28.8, 1, [0, 0, 1.4, 1.4], K.steelDeep);
    box(c, x - 14.6, y + 4.8, 29.2, 0.9, 0.45, K.steelDeep); // the front rail
    oval(c, x + 9, y + 8, 1.2, 1.2, lit ? K.knobOn : K.knobOff); oval(c, x + 5, y + 8, 1.2, 1.2, K.knobOff);
    if (lit) soft(c, x + 9, y + 8, 2.6, 2.6, '255,100,80', 0.5);
    // The cloth hanging from the rail, in the lens colour.
    at(c, x - 6, y + 5.2, () => {
      c.fillStyle = accent; c.beginPath(); c.moveTo(-3, 0); c.lineTo(3, 0); c.lineTo(3.2, 5.4); c.quadraticCurveTo(0, 6, -3.2, 5.2); c.closePath(); c.fill();
      box(c, -3, 0, 6, 1.1, 0.4, 'rgba(0,0,0,0.25)'); box(c, 1.2, 1, 0.8, 4.4, 0.3, 'rgba(0,0,0,0.18)'); box(c, -2.2, 1.4, 0.7, 3.8, 0.3, 'rgba(255,255,255,0.25)');
    }, { turn: Math.sin(t / 900 + x) * 0.03 });
    // The worktop.
    c.fillStyle = down(c, y - 3.2, y + 1.4, '#eef2f5', K.steelLight); c.beginPath(); c.roundRect(x - 15.6, y - 2.4, 31.2, 3.8, 1.2); c.fill();
    box(c, x - 15, y - 2, 30, 0.5, 0.25, 'rgba(255,255,255,0.8)');
    // The chopping board and its vegetables.
    box(c, x - 13.6, y - 1.4, 12.4, 2.6, 0.8, K.boardDark); box(c, x - 13.6, y - 1.8, 12.4, 2.4, 0.8, K.board);
    at(c, x - 10, y - 2.4, () => { shape(c, 'M-2.4 -.7h4.6q.6 .7 0 1.4h-4.6z', K.carrot); line(c, 'M-2.4 0l-1 -.8M-2.4 0l-1 .6', K.leaf, 0.45); }, { turn: -0.08 });
    oval(c, x - 5.6, y - 2.6, 1.6, 1.3, K.tomato); oval(c, x - 6, y - 3.1, 0.5, 0.3, 'rgba(255,255,255,0.5)'); line(c, `M${x - 5.6} ${y - 3.8}l.4 -.5`, K.leafDark, 0.4);
    oval(c, x - 2.6, y - 1.8, 1.2, 0.8, K.onion);
    // The burner, its flame, the pot and its steam.
    box(c, x + 3, y - 1.4, 12, 1, 0.5, K.steelDeep);
    if (lit) {
      for (let i = 0; i < 5; i += 1) {
        const f = 0.8 + 0.6 * Math.abs(Math.sin(t / 110 + i * 1.7));
        at(c, x + 4.4 + i * 2.6, y - 1.4, () => { shape(c, 'M0 0Q-.9 -.8 0 -2.4Q.9 -.8 0 0z', K.flame); oval(c, 0, -0.5, 0.35, 0.5, K.flameHot); }, { scale: f });
      }
      soft(c, x + 9, y - 1.6, 7, 2.4, '90,150,255', 0.4);
    }
    c.fillStyle = down(c, y - 8, y - 2, K.steelLight, K.steelDark); c.beginPath(); c.roundRect(x + 4, y - 8, 10, 6.2, [0.6, 0.6, 1.8, 1.8]); c.fill();
    box(c, x + 5, y - 7, 0.9, 4, 0.45, 'rgba(255,255,255,0.55)');
    box(c, x + 1.8, y - 7.2, 2.4, 1, 0.5, K.steelDeep); box(c, x + 13.8, y - 7.2, 2.4, 1, 0.5, K.steelDeep);
    c.fillStyle = down(c, y - 9.4, y - 8, K.steelLight, K.steel); c.beginPath(); c.ellipse(x + 9, y - 8.2, 5.4, 1.1, 0, 0, TAU); c.fill();
    oval(c, x + 9, y - 9.6, 0.9, 0.6, K.steelDeep);
    if (lit) {
      for (let k = 0; k < 2; k += 1) {
        const up = ((t / 900) + k * 0.5) % 1;
        c.globalAlpha = 0.75 * (1 - up);
        c.strokeStyle = '#f4f8fa'; c.lineWidth = 0.8; c.lineCap = 'round';
        const sx = x + 7 + k * 3.4, sy = y - 10 - up * 4;
        c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + Math.sin(t / 200 + k) * 1.2, sy - 1.4, sx, sy - 2.8); c.stroke();
        c.globalAlpha = 1;
      }
    }
  }

  /** The report: an order ticket on its spike; read, it is torn in two and greyed. */
  function ticket(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        at(c, -2.4, 0.4, () => { box(c, -2.4, -2.6, 4.6, 5.6, 0.4, '#d2ccbf'); box(c, -2.4, -2.6, 4.6, 1, 0, '#a88880'); box(c, -1.6, -0.6, 3, 0.5, 0.25, '#a9a395'); }, { turn: -0.2 });
        at(c, 2.8, 0.8, () => { box(c, -2.2, -2, 4.4, 4.8, 0.4, '#bdb6a8'); box(c, -1.4, -0.2, 2.8, 0.5, 0.25, '#9d968a'); box(c, -1.4, 1, 2, 0.5, 0.25, '#9d968a'); }, { turn: 0.25 });
        return;
      }
      oval(c, 0, 3.6, 3.4, 0.8, K.steelDark);
      box(c, -3.6, -3, 7.2, 6.4, 0.5, K.ticket);
      box(c, -3.6, -3, 7.2, 1.4, [0.5, 0.5, 0, 0], K.ticketRed);
      for (const [ly, lw] of [[-0.4, 5], [0.8, 3.6], [2, 4.4]]) box(c, -2.6, ly, lw, 0.5, 0.25, K.ticketLine);
      line(c, 'M0 3.4V-4.4', K.steelLight, 0.6); oval(c, 0, -1, 0.5, 0.5, K.steelDark);
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The head chef's double-breasted white jacket and red neckerchief. */
  function chefJacket(c, { side, back }) {
    c.save(); c.beginPath();
    if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    c.fillStyle = down(c, 2, 12, K.jacket, K.jacketShade); c.fillRect(-8, 2, 16, 10);
    if (side) { line(c, 'M3.4 3L3 11', K.jacketShade, 0.6); oval(c, 1.6, 6.4, 0.5, 0.5, K.button); oval(c, 1.6, 8.8, 0.5, 0.5, K.button); }
    else if (back) line(c, 'M0 4v7', K.jacketShade, 0.5);
    else {
      line(c, 'M1.4 3.6L1.4 11.4', K.jacketShade, 0.6);
      for (const by of [6, 8.6]) { oval(c, -3.4, by, 0.55, 0.55, K.button); oval(c, 3.8, by, 0.55, 0.55, K.button); }
    }
    c.restore();
    // The neckerchief: a red band at the neck, its knot in front (behind, from the back).
    if (side) { box(c, -4, 1.8, 8.4, 1.6, 0.8, K.scarf); shape(c, 'M3 2.6l2.4 1.8l-1.6 1z', K.scarf); }
    else { box(c, -4.4, 2, 8.8, 1.8, 0.9, K.scarf); if (!back) { oval(c, 0, 3.4, 1.2, 1, '#b83a2c'); shape(c, 'M-.6 3.8l-1.4 2.6l1.4 -.4zM.6 3.8l1.4 2.6l-1.4 -.4z', K.scarf); } }
  }

  /** The head chef's tall pleated toque, from the top of the head. */
  function toque(c, { side }) {
    const x = side ? 0.2 : 0;
    c.fillStyle = down(c, -11, -1, '#ffffff', K.toqueShade);
    c.beginPath(); c.moveTo(x - 4.6, -0.6); c.lineTo(x - 5, -5);
    c.bezierCurveTo(x - 8, -6, x - 7.4, -11.4, x - 3.4, -10.4); c.bezierCurveTo(x - 2.4, -13, x + 2.4, -13, x + 3.4, -10.4);
    c.bezierCurveTo(x + 7.4, -11.4, x + 8, -6, x + 5, -5); c.lineTo(x + 4.6, -0.6); c.closePath(); c.fill();
    for (const px of [-2.4, 0, 2.4]) line(c, `M${x + px} -4.4Q${x + px * 1.2} -7.4 ${x + px * 1.1} -9.6`, 'rgba(160,156,140,0.55)', 0.4);
    c.fillStyle = down(c, -3, 1.4, K.toque, K.toqueShade); c.beginPath(); c.roundRect(x - 5, -3.4, 10, 4.2, 1); c.fill();
    box(c, x - 5, 0, 10, 0.8, 0.4, 'rgba(140,136,120,0.35)');
  }

  /** A line cook: a white skull cap (the back fin poking through), a small white apron over the lens shirt. */
  function cook(c, { side, back }) {
    // The skull cap on the head.
    const cx = side ? 0.2 : 0;
    c.fillStyle = down(c, -11, -7.4, '#ffffff', '#e4e0d4');
    c.beginPath(); c.moveTo(cx - 4.8, -7.6); c.quadraticCurveTo(cx - 4.6, -11.2, cx, -11.2); c.quadraticCurveTo(cx + 4.6, -11.2, cx + 4.8, -7.6); c.closePath(); c.fill();
    box(c, cx - 5.2, -8.4, 10.4, 1.6, 0.8, '#efece2'); box(c, cx - 5.2, -7.4, 10.4, 0.6, 0.3, 'rgba(160,150,130,0.4)');
    // The fin pokes through the top.
    at(c, cx + (side ? -1 : 0), -11, () => shape(c, 'M-1.2 .4Q-.6 -2.6 .8 -2.8Q1.6 -2 1.2 .4z', '#ffc15e'));
    // The apron: a tie at the waist, a short white apron below it (the shirt shows above).
    const wide = side ? 3.5 : 4.4;
    box(c, -wide, 3.8, wide * 2, 0.8, 0.3, K.apronTie);
    if (back) { shape(c, 'M-.2 4.2l-1.6 -1v2zM.2 4.2l1.6 -1v2z', K.apronTie); return; }
    if (side) { box(c, 0.6, 4.4, 3, 3.2, [0, 0, 1.2, 1.2], K.apron); return; }
    c.fillStyle = down(c, 4.4, 7.8, K.apron, '#dcd8cc'); c.beginPath(); c.roundRect(-3.4, 4.4, 6.8, 3.4, [0, 0, 1.6, 1.6]); c.fill();
  }

  // ---------------------------------------------------------------------- Willy as the kitchen mouse

  /** A small toque, (0, 0) at the middle of its band. */
  function mouseToque(c) {
    c.fillStyle = down(c, -7, 0, '#ffffff', K.toqueShade);
    c.beginPath(); c.moveTo(-3, 0); c.lineTo(-3.2, -2.6); c.bezierCurveTo(-5.6, -3.2, -5, -7, -2.2, -6.4); c.bezierCurveTo(-1.4, -8.2, 1.4, -8.2, 2.2, -6.4); c.bezierCurveTo(5, -7, 5.6, -3.2, 3.2, -2.6); c.lineTo(3, 0); c.closePath(); c.fill();
    line(c, 'M-1.2 -2.6Q-1.4 -4.4 -1.2 -5.6M1.2 -2.6Q1.4 -4.4 1.2 -5.6', 'rgba(160,156,140,0.5)', 0.35);
    box(c, -3.3, -2.2, 6.6, 2.6, 0.7, K.toque); box(c, -3.3, -0.2, 6.6, 0.6, 0.3, 'rgba(140,136,120,0.35)');
  }

  /** Pink-footed legs: swinging from the side, lifted in turn from the front. */
  function mouseLegs(c, moving, t, side) {
    const s = moving ? Math.sin((t / 420) * TAU) : 0;
    for (const k of [-1, 1]) {
      const lift = side ? 0 : Math.max(0, s * k) * 2.2;
      at(c, side ? k * 0.5 : k * 1.9, 5.8, () => {
        box(c, -1.1, 0, 2.2, 3.6 - lift, 1, M.furShade);
        oval(c, side ? 0.9 : k * 0.3, 3.6 - lift, 1.7, 0.9, M.ear);
      }, { turn: side ? s * k * 0.8 : 0 });
    }
  }

  /** Willy as a little mouse cook: big round ears, whiskers, a toque, a red neckerchief and an apron, a long tail. */
  function mouse(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    const wag = asleep ? 0 : Math.sin(t / 300) * (angry ? 1.6 : 1);
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      // The tail, behind him, swaying.
      c.strokeStyle = M.tail; c.lineWidth = 0.9; c.lineCap = 'round';
      c.beginPath();
      if (seated) { c.moveTo(3, 5); c.quadraticCurveTo(7, 7, 7.4, 9.6); c.quadraticCurveTo(8, 11, 9.6 + wag * 0.6, 10); }
      else if (side) { c.moveTo(-3, 5.4); c.quadraticCurveTo(-7, 6.6, -8, 3.6 + wag); c.quadraticCurveTo(-8.6, 1.6, -7.4, 0.6 + wag); }
      else if (back) { c.moveTo(0, 5.6); c.quadraticCurveTo(1.6, 9.6, 4.6, 8.4); c.quadraticCurveTo(7, 7.4, 6.4 + wag * 0.6, 4.4); }
      else { c.moveTo(3, 5.4); c.quadraticCurveTo(7, 7, 7.6, 3.6 + wag * 0.6); c.quadraticCurveTo(8, 1.6, 7 + wag * 0.4, 0.6); }
      c.stroke();
      if (!seated) mouseLegs(c, walking || angry, t, side);
      const arm = (k) => at(c, k * (side ? 0.6 : 3.8), 1.4, () => { box(c, -1, 0, 2, 4.2, 1, M.fur); oval(c, 0, 4.4, 1.05, 1.05, M.ear); }, { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      // Body, apron and neckerchief.
      const wide = side ? 3.4 : 4.2;
      c.fillStyle = down(c, -1, 7, M.furLight, M.fur); c.beginPath(); c.roundRect(-wide, -0.4, wide * 2, 7.4, 2.8); c.fill();
      if (back) { box(c, -wide, 3, wide * 2, 0.7, 0.3, K.apronTie); shape(c, 'M-.2 3.3l-1.5 -1v2zM.2 3.3l1.5 -1v2z', K.apronTie); }
      else if (side) { c.fillStyle = K.apron; c.beginPath(); c.roundRect(0.4, 1.6, 3, 5.2, [0.6, 1.6, 2, 0.6]); c.fill(); box(c, -wide, 2.8, wide * 2, 0.6, 0.3, K.apronTie); }
      else {
        c.fillStyle = down(c, 1, 7, K.apron, '#dcd8cc'); c.beginPath(); c.roundRect(-2.9, 1.4, 5.8, 5.6, [1, 1, 2.2, 2.2]); c.fill();
        box(c, -wide, 2.8, wide * 2, 0.6, 0.3, K.apronTie); box(c, -1.2, 4.4, 2.4, 1.2, 0.4, 'rgba(200,196,184,0.6)');
      }
      box(c, -3.4, -0.6, 6.8, 1.5, 0.75, K.scarf);
      if (!back && !side) shape(c, 'M-.5 .6l-1 1.8l1 -.3zM.5 .6l1 1.8l-1 -.3z', K.scarf);
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        const ear = (ex, ey, inner) => { oval(c, ex, ey, 2.9, 2.9, M.fur); if (inner) oval(c, ex, ey + 0.2, 1.8, 1.8, M.ear); };
        if (side) {
          ear(-1, -7.4, true);
          c.fillStyle = down(c, -8, 1, M.furLight, M.fur); c.beginPath(); c.ellipse(0.6, -3.4, 4.4, 4.1, 0, 0, TAU); c.fill();
          shape(c, 'M3 -5.4Q6.8 -3.6 6.6 -2.4Q6.2 -1 3 -1z', M.furLight);
          oval(c, 6.6, -2.6, 0.75, 0.65, M.nose);
          if (asleep) line(c, 'M2.2 -4q.7 .7 1.4 0', V.C.eye, 0.55);
          else if (V.blinks(t, 9)) line(c, 'M2 -4.2h1.6', V.C.eye, 0.6);
          else { oval(c, 2.8, -4.2, 0.75, 0.95, V.C.eye); oval(c, 3, -4.5, 0.28, 0.28, '#fff'); }
          if (angry) line(c, 'M1.8 -5.8l2 .8', M.furShade, 0.6);
          line(c, 'M5 -2.2l2.6 -.8M5 -1.6l2.6 .4', M.whisker, 0.3);
          oval(c, 1.8, -2, 0.9, 0.55, angry ? 'rgba(232,84,72,0.75)' : 'rgba(240,140,150,0.6)');
          ear(-2.4, -6, false);
        } else {
          ear(-4.4, -7, !back); ear(4.4, -7, !back);
          c.fillStyle = down(c, -8, 1, back ? M.fur : M.furLight, M.fur); c.beginPath(); c.ellipse(0, -3.5, 4.6, 4.2, 0, 0, TAU); c.fill();
          if (back) oval(c, 0, -2.4, 3, 1.6, 'rgba(143,120,101,0.35)');
          else {
            oval(c, 0, -1.6, 2.4, 1.6, M.furLight);
            oval(c, 0, -2.4, 0.85, 0.7, M.nose); oval(c, -0.2, -2.6, 0.3, 0.2, 'rgba(255,255,255,0.6)');
            if (asleep) line(c, 'M-2.7 -3.8q.7 .7 1.4 0M1.3 -3.8q.7 .7 1.4 0', V.C.eye, 0.55);
            else if (V.blinks(t, 9)) line(c, 'M-2.6 -4h1.4M1.2 -4h1.4', V.C.eye, 0.6);
            else for (const k of [-1, 1]) { oval(c, k * 1.8, -4.1, 0.75, 1, V.C.eye); oval(c, k * 1.8 + 0.25, -4.45, 0.28, 0.28, '#fff'); }
            if (angry) { line(c, 'M-3.1 -5.9L-1 -5.1M3.1 -5.9L1 -5.1', M.furShade, 0.65); line(c, 'M-.9 -.6q.9 -.8 1.8 0', '#a8503f', 0.5); }
            else if (!asleep) line(c, 'M-.9 -1.1q.45 .5 .9 0q.45 .5 .9 0', '#a8503f', 0.4);
            line(c, 'M-2 -1.8l-2.8 -.7M-2 -1.2l-2.8 .3M2 -1.8l2.8 -.7M2 -1.2l2.8 .3', M.whisker, 0.3);
            const cheek = angry ? 'rgba(232,84,72,0.75)' : 'rgba(240,140,150,0.55)';
            oval(c, -2.9, -2.2, 0.9, 0.55, cheek); oval(c, 2.9, -2.2, 0.9, 0.55, cheek);
          }
        }
        at(c, side ? -0.2 : 0, -7.4, () => mouseToque(c), { turn: asleep ? 0.2 : Math.sin(t / 500) * 0.08 + swing * 0.05 });
      });
    }, { flip: dir === 'left' });
  }

  /** The mouse flat on the tiles, its toque rolled off and rocking, a wedge of cheese dropped behind it. */
  function mouseFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      const sway = Math.sin(t / 300);
      c.strokeStyle = M.tail; c.lineWidth = 0.9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-6, 1.4); c.quadraticCurveTo(-12, 3.6, -14, 1 + sway); c.quadraticCurveTo(-15.4, -0.6, -17, 0.4 + sway * 0.8); c.stroke();
      for (const k of [-1, 1]) at(c, -5, k * 1.5, () => { box(c, -4.4, -1, 5, 2, 1, M.furShade); oval(c, -4.6, 0, 0.9, 1.4, M.ear); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      c.fillStyle = down(c, -3.6, 3.6, M.furLight, M.fur); c.beginPath(); c.roundRect(-6, -3.4, 8.6, 6.8, 2.6); c.fill();
      box(c, -4.6, -1.6, 5.6, 4.4, 1.4, K.apron); box(c, 1.4, -3.2, 1.6, 6.4, 0.8, K.scarf);
      oval(c, 4.4, -4.4, 2.6, 2.6, M.fur); oval(c, 4.4, -4.2, 1.6, 1.6, M.ear);
      oval(c, 5.8, 0, 4.4, 4.2, M.fur);
      shape(c, 'M8.4 -1.8Q12 -.6 11.8 .4Q11.4 1.6 8.4 2z', M.furLight); oval(c, 11.8, 0.2, 0.7, 0.6, M.nose);
      line(c, 'M10.4 -1l2.2 -1M10.4 1.4l2.2 1', M.whisker, 0.3);
      line(c, 'M3.6 -1.8l1.4 1.4M5 -1.8l-1.4 1.4M6.6 -1.8l1.4 1.4M8 -1.8l-1.4 1.4', V.C.eye, 0.55);
      oval(c, 8.6, -4.2, 2.6, 2.6, M.fur); oval(c, 8.6, -4, 1.6, 1.6, M.ear);
      at(c, 16, 3, () => mouseToque(c), { turn: 1.45 + Math.sin(t / 200) * 0.12, scale: 0.9 });
      // The cheese it was carrying.
      at(c, -21, 3, () => {
        c.fillStyle = down(c, -2.4, 1.6, '#f7d76a', M.cheese); c.beginPath(); c.moveTo(-2.8, 1.6); c.lineTo(2.8, 1.6); c.lineTo(2.8, -1.2); c.lineTo(-2.8, -2.4); c.closePath(); c.fill();
        oval(c, -1, 0, 0.6, 0.5, M.cheeseHole); oval(c, 1.4, 0.6, 0.45, 0.4, M.cheeseHole); oval(c, 0.8, -1.1, 0.35, 0.3, M.cheeseHole);
      });
    }, { flip: dir === 'left' });
  }

  V.addTheme('kitchen', {
    floor, wall, rug, aquarium, lamps: [60, 120, 200, 262], lamp, plant, chair, desk, envelope: ticket, glow: '50,100,120',
    wear: {
      goldfish: { over: cook },
      elephant: { body: chefJacket, head: toque, sleeve: '#e2ded2' },
      dunce: { draw: mouse, drawFallen: mouseFallen, cap: mouseToque },
    },
  });
}());

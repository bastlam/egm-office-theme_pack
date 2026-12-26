// EGM Office theme pack: the « nighttrain » room (themes/nighttrain.js) drawn with smooth vector shapes: the restaurant car of a sleeper train.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    wood: '#6e3a20', woodDark: '#4a2414', woodLight: '#8c5230', inlay: '#c89a62', inlayDark: '#3a1c10',
    ceiling: '#e6dcc4', ceilingShade: '#b9ab8c',
    brass: '#d4a64a', brassLight: '#f3d78c', brassDark: '#8e6a26',
    hill: '#6b5a80', hillNight: '#18203a', fieldA: '#5b7848', fieldB: '#8f7c44', hedge: '#3f5a36', fieldNight: '#121a28',
    village: '#4a3a50', villageNight: '#0d1122', roof: '#7a3c3c', winLit: '#ffd77a', pole: '#3a2a28',
    blind: '#d9c9a0', blindDark: '#b39f74',
    carpet: '#7c3236', carpetLow: '#702c31', runner: '#3d6a4e', runnerDark: '#2f5540', runnerEdge: '#c9a55a',
    cloth: '#f4f0e6', clothShade: '#d6cdbb', clothHem: '#b8ad98', tableLeg: '#3a2416',
    china: '#fbfaf4', tea: '#9a5a2a',
    shadeGreen: '#3f7a4a', shadeLit: '#9ed48a', shadeOff: '#2c4a32', bulb: '#fff3c0',
    velvet: '#8e2038', velvetLight: '#b03a52', velvetDark: '#5e1224', lace: '#efe8d8',
    rugNavy: '#24315e', rugMid: '#33467e', rugGold: '#d0a24e', rugRed: '#a83a3a', rugFringe: '#e8dcbc',
    leather: '#7a4a28', leatherDark: '#54301a', tan: '#b88a52', tanDark: '#8a6236', hatbox: '#3f8a8a', hatboxDark: '#2a6464',
    labels: ['#e05a4a', '#f0d060', '#6fa8dc'],
    water: '#4f9ab4', waterDeep: '#36788f', foam: '#d8f0f4', air: '#b7d4d6', gravel: '#9a8a6a', weed: '#4f9a5a',
    corridor: '#ffd894', corridorDim: '#d8a860', fringe: '#e0c070', lampOff: '#6a4a52', ink: '#2b2233',
  };
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  const WINDOWS = [10, 50, 90, 196, 236, 276];

  // ----------------------------------------------------------------------------------- the floor

  /** A plain red corridor carpet, a wood border under the wall, a green runner to the sliding door. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.carpet, K.carpetLow); c.fillRect(0, top, w, h - top);
    c.fillStyle = down(c, top, top + 3.4, K.woodLight, K.woodDark); c.fillRect(0, top, w, 3.4);
    c.fillStyle = down(c, top + 3.4, top + 10, 'rgba(40,8,12,0.35)', 'rgba(40,8,12,0)'); c.fillRect(0, top + 3.4, w, 6.6);
    const y0 = top + 38;
    box(c, 149, y0, 22, h - y0, 0, K.runnerEdge);
    c.fillStyle = down(c, y0, h, '#416f52', K.runner); c.fillRect(150, y0, 20, h - y0);
    box(c, 152, y0, 0.5, h - y0, 0, 'rgba(47,85,64,0.7)'); box(c, 167.5, y0, 0.5, h - y0, 0, 'rgba(47,85,64,0.7)');
    // The sliding door to the next car, half open on the corridor's warm light.
    box(c, 144, h - 15.6, 32, 17, 1, K.woodDark);
    box(c, 144, h - 15.6, 32, 0.8, 0.3, K.brass);
    c.fillStyle = down(c, h - 13, h, K.corridor, K.corridorDim); c.fillRect(147, h - 13, 26, 13);
    soft(c, 166, h - 3, 10, 5, '255,216,148', 0.4);
    c.fillStyle = down(c, h - 13, h, K.woodLight, K.wood); c.beginPath(); c.roundRect(147, h - 13, 14, 13, [0.6, 0.6, 0, 0]); c.fill();
    box(c, 160.4, h - 13, 0.8, 13, 0, K.woodDark);
    box(c, 149, h - 11, 9, 5.6, 0.6, K.brassDark); box(c, 149.8, h - 10.2, 7.4, 4, 0.4, K.corridor);
    shape(c, `M150.4 ${h - 10.2}h2.4l-2.4 3z`, 'rgba(255,255,255,0.5)');
    box(c, 158.4, h - 5, 0.9, 3.2, 0.45, K.brass);
  }

  // ------------------------------------------------------------------------------------ the wall

  /** The countryside seen through one window, at dusk or at night. */
  function landscape(c, idx, x0, night) {
    const W = 30;
    c.save(); c.beginPath(); c.roundRect(x0, 12, W, 17, 1.4); c.clip();
    const g = c.createLinearGradient(0, 12, 0, 25);
    if (night) { g.addColorStop(0, '#0c1230'); g.addColorStop(1, '#1d2b55'); }
    else { g.addColorStop(0, '#4b4a7c'); g.addColorStop(0.35, '#8a5e8c'); g.addColorStop(0.7, '#d98a6c'); g.addColorStop(1, '#f1b46c'); }
    c.fillStyle = g; c.fillRect(x0, 12, W, 17);
    if (night) for (let k = 0; k < 6; k += 1) oval(c, x0 + pick(x0, k) % W, 12.6 + pick(k, x0) % 9, 0.3, 0.3, '#f4f0d0');
    if (idx === 5 && !night) { soft(c, x0 + 12.5, 20, 7, 5, '255,207,90', 0.5); oval(c, x0 + 12.5, 20, 2.6, 2.6, '#ffcf5a'); }
    if (idx === 0 && night) { soft(c, x0 + 22, 15, 5, 5, '246,238,189', 0.35); c.beginPath(); c.arc(x0 + 22, 15, 1.8, 0, TAU); c.arc(x0 + 22.9, 14.4, 1.6, 0, TAU, true); c.fillStyle = '#f6eebd'; c.fill('evenodd'); }
    // Rolling hills, then fields with their hedges.
    c.fillStyle = night ? K.hillNight : K.hill;
    c.beginPath(); c.moveTo(x0, 25);
    for (let i = 0; i <= W; i += 2) { const xx = x0 + i; c.lineTo(xx, 24 - (4 + 2 * Math.sin(xx / 14) + 1.4 * Math.sin(xx / 5.7))); }
    c.lineTo(x0 + W, 25); c.closePath(); c.fill();
    c.fillStyle = night ? K.fieldNight : down(c, 24, 29, K.fieldA, '#4d6a3c'); c.fillRect(x0, 24, W, 5);
    if (!night) for (let i = 0; i < W; i += 6) { if (pick(x0 + i, 9) % 2) box(c, x0 + i, 25, Math.min(6, W - i), 1.6, 0.4, K.fieldB); box(c, x0 + i, 27, Math.min(3, W - i), 0.8, 0.4, K.hedge); }
    box(c, x0, 24, W, 0.7, 0, night ? '#0d1422' : K.hedge);
    const lit = night ? K.winLit : '#a8825a';
    if (idx === 2) {
      const v = night ? K.villageNight : K.village, roof = night ? K.villageNight : K.roof;
      for (const [hx, hy, hw] of [[3, 21, 6], [11, 22, 5], [21, 20, 6]]) { box(c, x0 + hx, hy, hw, 25 - hy, 0, v); shape(c, `M${x0 + hx - 0.8} ${hy}L${x0 + hx + hw / 2} ${hy - 1.6}L${x0 + hx + hw + 0.8} ${hy}z`, roof); }
      box(c, x0 + 18, 17, 3, 8, 0, v); shape(c, `M${x0 + 18} 17L${x0 + 19.5} 11.6L${x0 + 21} 17z`, v);
      for (const [lx, ly] of [[5, 22.4], [13, 23], [19.2, 19], [23, 22], [25, 22]]) box(c, x0 + lx, ly, 0.9, 0.9, 0.2, lit);
    }
    if (idx === 4) {
      const st = night ? K.villageNight : '#5a4a4c';
      box(c, x0 + 4, 19.6, 22, 1, 0.3, night ? K.villageNight : K.roof);
      box(c, x0 + 6, 20.6, 0.7, 3.4, 0, st); box(c, x0 + 23, 20.6, 0.7, 3.4, 0, st);
      box(c, x0 + 10, 20.6, 9, 3.4, 0, st); box(c, x0 + 12, 21.6, 1.6, 1, 0.2, lit); box(c, x0 + 16, 21.6, 1, 1, 0.2, lit);
      box(c, x0 + 2, 24, 26, 0.9, 0, night ? K.villageNight : '#8a8078');
      for (const lx of [8, 15, 21]) { if (night) soft(c, x0 + lx, 21.4, 2.6, 2, '255,215,122', 0.5); oval(c, x0 + lx, 21.4, 0.5, 0.5, lit); }
    }
    if ((idx === 1 || idx === 3) && night) for (let k = 0; k < 3; k += 1) box(c, x0 + 2 + pick(x0 + k * 9, 21) % 26, 21 + pick(21, x0 + k) % 3, 0.8, 0.8, 0.2, K.winLit);
    const pole = night ? K.villageNight : K.pole;
    if (idx !== 2 && idx !== 4) { const px = x0 + 6 + (idx * 7) % 18; box(c, px, 14, 0.8, 11, 0, pole); box(c, px - 2, 15, 4.8, 0.6, 0.2, pole); }
    c.strokeStyle = pole; c.lineWidth = 0.3;
    for (const wy of [15.3, 17.3]) { c.beginPath(); c.moveTo(x0, wy); c.quadraticCurveTo(x0 + W / 2, wy + 1, x0 + W, wy); c.stroke(); }
    if (!night) shape(c, `M${x0 + 4} 12h4l-6 17h-4z`, 'rgba(255,255,255,0.14)');
    else shape(c, `M${x0 + 4} 12h4l-6 17h-4z`, 'rgba(255,255,255,0.05)');
    c.restore();
  }

  function diamond(c, cx, cy, light, dark) {
    shape(c, `M${cx} ${cy - 3}L${cx + 3} ${cy}L${cx} ${cy + 3}L${cx - 3} ${cy}z`, light);
    shape(c, `M${cx} ${cy - 1.2}L${cx + 1.2} ${cy}L${cx} ${cy + 1.2}L${cx - 1.2} ${cy}z`, dark);
  }

  /** The car's side: panelling with marquetry, luggage racks with suitcases, six windows on the countryside. */
  function wall(c, w, height, night) {
    c.fillStyle = down(c, 0, height, night ? '#5a3020' : K.woodLight, night ? '#3e1e12' : K.wood); c.fillRect(0, 0, w, height);
    for (let x = 0; x < w; x += 3) if (pick(x, 17) % 4 === 0) box(c, x, 10, 0.5, 21, 0, 'rgba(60,28,14,0.25)');
    c.fillStyle = down(c, 0, 3, night ? '#a89e88' : K.ceiling, night ? '#7d7260' : K.ceilingShade); c.fillRect(0, 0, w, 3);
    box(c, 0, 3, w, 0.9, 0, K.woodDark);
    const light = night ? '#9a7448' : K.inlay, dark = K.inlayDark;
    // The luggage racks and the suitcases on them.
    const bags = [[10, 13, 5, K.leather], [25, 8, 3, K.hatbox], [54, 15, 5, K.tan], [72, 9, 4, K.velvetDark],
      [100, 12, 5, K.leatherDark], [116, 7, 3, K.tan], [194, 14, 5, K.tan], [212, 8, 4, K.hatbox],
      [246, 13, 5, K.leather], [262, 9, 3, K.velvetDark], [286, 12, 5, K.leatherDark], [300, 8, 4, K.tan]];
    bags.forEach(([bx, bw, bh, colour], i) => {
      const top = 9 - bh;
      box(c, bx - 0.4, top - 0.4, bw + 0.8, bh + 0.6, 1, 'rgba(30,12,6,0.5)');
      c.fillStyle = down(c, top, 9, colour, K.leatherDark); c.beginPath(); c.roundRect(bx, top, bw, bh, 0.9); c.fill();
      box(c, bx + 0.4, top + 0.2, bw - 0.8, 0.5, 0.25, 'rgba(255,235,200,0.35)');
      box(c, bx + 2, top, 0.6, bh, 0, 'rgba(30,12,6,0.45)');
      box(c, bx + bw - 4, top + 1, 2, 1.6, 0.3, K.labels[i % 3]);
      if (colour !== K.hatbox) box(c, bx + bw / 2 - 1.2, top - 0.8, 2.4, 0.9, 0.4, K.leatherDark);
    });
    for (const [rx, rw] of [[4, 130], [186, 130]]) {
      box(c, rx, 8.8, rw, 1, 0.5, night ? '#9a7a3a' : K.brass); box(c, rx, 9.8, rw, 0.6, 0.3, K.brassDark);
      for (let bx = rx + 2; bx < rx + rw; bx += 32) box(c, bx, 10.2, 0.8, 2, 0.3, K.brassDark);
    }
    // Windows, their frames, blinds and sills.
    WINDOWS.forEach((x0, idx) => {
      box(c, x0 - 2, 10, 34, 20, 2, K.woodDark); box(c, x0 - 1, 11, 32, 18, 1.8, K.brassDark);
      landscape(c, idx, x0, night);
      if (idx === 1 || idx === 5) {
        c.fillStyle = down(c, 12, 19, night ? '#9c8f70' : K.blind, night ? '#7d7058' : K.blindDark); c.beginPath(); c.roundRect(x0, 12, 30, 7.2, [1.4, 1.4, 0, 0]); c.fill();
        for (const by of [14, 16]) box(c, x0, by, 30, 0.4, 0, 'rgba(120,96,60,0.45)');
        box(c, x0, 18.8, 30, 0.9, 0.4, K.woodDark); oval(c, x0 + 15, 20.3, 0.8, 0.6, K.brass);
      }
      for (const [cx, cy] of [[0.6, 12.6], [29.4, 12.6], [0.6, 28.4], [29.4, 28.4]]) oval(c, x0 + cx, cy, 0.4, 0.4, K.brassLight);
      c.fillStyle = down(c, 28.6, 31, K.woodLight, K.woodDark); c.beginPath(); c.roundRect(x0 - 2.6, 28.6, 35.2, 2.4, 0.8); c.fill();
    });
    for (const cx of [4, 45, 85, 130, 189, 231, 271, 313]) {
      diamond(c, cx + 0.5, 20.5, light, dark);
      box(c, cx, 13, 1, 3, 0.4, light); box(c, cx, 25, 1, 3, 0.4, light);
    }
    box(c, 124, 12, 68, 0.6, 0.3, light); box(c, 124, 28.4, 68, 0.6, 0.3, light);
    // The brass dado rail, the lower panels and the skirting.
    box(c, 0, 31, w, 1, 0, night ? '#9a7a3a' : K.brass); box(c, 0, 31, w, 0.35, 0, 'rgba(255,240,190,0.5)');
    for (let x = 0; x < w; x += 20) {
      box(c, x + 2, 33, 16, 4.4, 0.8, K.woodDark);
      c.fillStyle = down(c, 33.8, 36.6, night ? '#6a3a22' : K.woodLight, night ? '#552c18' : K.wood); c.beginPath(); c.roundRect(x + 2.8, 33.8, 14.4, 2.8, 0.6); c.fill();
      box(c, x + 10, 34.2, 0.7, 2, 0.3, light);
    }
    box(c, 0, 38, w, 2, 0, K.woodDark);
  }

  /** A glass tank in a brass frame on a bracket; its water tilts as the car rocks. */
  function aquarium(c, x, y, t) {
    box(c, x - 2.4, y - 2.4, 44.8, 25, 2, 'rgba(30,12,6,0.55)');
    c.save();
    c.beginPath(); c.roundRect(x, y, 40, 20, 1); c.clip();
    c.fillStyle = down(c, y, y + 8, '#cfe4e4', K.air); c.fillRect(x, y, 40, 20);
    const tilt = Math.sin(t / 1100) * 2.2;
    c.fillStyle = down(c, y + 4, y + 20, K.water, K.waterDeep);
    c.beginPath(); c.moveTo(x, y + 6 - tilt); c.lineTo(x + 40, y + 6 + tilt); c.lineTo(x + 40, y + 20); c.lineTo(x, y + 20); c.closePath(); c.fill();
    c.strokeStyle = K.foam; c.lineWidth = 0.6; c.beginPath(); c.moveTo(x, y + 6 - tilt); c.lineTo(x + 40, y + 6 + tilt); c.stroke();
    V.tank(c, x, y, t, { tall: 20, water: ['rgba(79,154,180,0)', 'rgba(54,120,143,0)'], sand: [K.gravel, '#8a7a5c'], stones: ['#6f6a5e', '#86806f'], weeds: ['#3a7a48', K.weed], shine: 0.8 });
    c.restore();
    // The brass frame, its rivets, and the bracket holding it.
    c.strokeStyle = K.brass; c.lineWidth = 1.6; c.beginPath(); c.roundRect(x - 0.8, y - 0.8, 41.6, 21.6, 1.6); c.stroke();
    box(c, x - 1.6, y - 1.6, 43.2, 0.6, 0.3, K.brassLight);
    c.fillStyle = down(c, y + 20, y + 22.4, K.brass, K.brassDark); c.beginPath(); c.roundRect(x - 1.6, y + 20, 43.2, 2.4, 0.8); c.fill();
    for (const rx of [0.6, 13.4, 26.6, 39.4]) oval(c, x + rx, y + 21.2, 0.45, 0.45, K.brassLight);
    for (const k of [0, 1]) { const bx = k ? x + 33.6 : x + 4.4; shape(c, `M${bx} ${y + 22.4}h2v4h${k ? -2 : 2}v-1h${k ? 1 : -1}z`, K.brassDark); }
  }

  // ------------------------------------------------------------------- lamps, corners, furniture

  /** A brass sconce with a fringed shade: it takes the stage colour and sways as the train rocks. */
  function lamp(c, x, light, t = 0) {
    const s = Math.sin(t / 900 + x / 30) * 0.18;
    const flick = 0.85 + 0.15 * Math.sin(t / 170 + x);
    if (light) V.lampGlow(c, x, 38, { color: light.color, strength: light.strength * flick });
    box(c, x - 1.6, 31, 3.2, 2, 0.6, K.brassDark); oval(c, x, 31.4, 1.2, 0.6, K.brass);
    at(c, x, 33, () => {
      line(c, 'M0 0v1.4', K.brass, 0.6);
      const shade = light ? light.color : K.lampOff;
      shape(c, 'M-1.4 1.4H1.4L3.6 4.2H-3.6z', shade);
      if (light) shape(c, 'M-1.4 1.4H1.4L3.6 4.2H-3.6z', 'rgba(255,255,255,0.3)');
      box(c, -1.4, 1.2, 2.8, 0.6, 0.3, K.brass);
      for (let i = 0; i < 8; i += 1) line(c, `M${-3.4 + i * 0.97} 4.2v1`, K.fringe, 0.35);
      if (light) oval(c, 0, 4.6, 0.8, 0.6, K.bulb);
    }, { turn: s });
  }

  /** A stack of luggage: a trunk, a suitcase and a hatbox, with travel labels. */
  function plant(c, x, y) {
    shadow(c, x + 6, y + 20.4, 9, 2.2, 0.45);
    c.fillStyle = down(c, y + 12, y + 20.6, K.leather, K.leatherDark); c.beginPath(); c.roundRect(x - 0.6, y + 11.6, 13.2, 9, 1.2); c.fill();
    box(c, x - 0.6, y + 11.6, 13.2, 0.8, 0.5, K.tan);
    box(c, x - 0.6, y + 15, 13.2, 0.7, 0, 'rgba(40,20,10,0.5)');
    for (const sx of [3, 8.4]) box(c, x + sx, y + 11.6, 0.8, 9, 0, 'rgba(40,20,10,0.55)');
    for (const [cx, cy] of [[0, 12.2], [11.8, 12.2], [0, 19.8], [11.8, 19.8]]) oval(c, x + cx, y + cy, 0.6, 0.6, K.brass);
    box(c, x + 4.6, y + 16.8, 2.6, 2.2, 0.4, K.labels[0]);
    c.fillStyle = down(c, y + 5.6, y + 11.6, '#d4ab74', K.tanDark); c.beginPath(); c.roundRect(x + 0.6, y + 5.6, 10.8, 6, 1.2); c.fill();
    box(c, x + 3.8, y + 4.6, 4.4, 1.4, [0.7, 0.7, 0, 0], K.leatherDark);
    box(c, x + 8, y + 7, 2.2, 2, 0.4, K.labels[2]); box(c, x + 0.6, y + 9.6, 10.8, 0.5, 0, 'rgba(60,30,10,0.35)');
    c.fillStyle = down(c, y + 0.6, y + 5.6, '#4f9a9a', K.hatboxDark); c.beginPath(); c.roundRect(x + 1.8, y + 0.8, 8.4, 4.8, [1, 1, 0.6, 0.6]); c.fill();
    oval(c, x + 6, y + 0.9, 4.2, 0.8, K.hatbox);
    for (const sx of [4, 7.4]) box(c, x + sx, y + 1.4, 0.7, 4.2, 0, K.cloth);
    oval(c, x + 5.8, y + 3.4, 0.6, 0.6, K.labels[1]);
  }

  /** A velvet armchair back with a lace cover. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 8.6, 2.8, 0.25);
    c.fillStyle = down(c, y - 17, y - 4, K.velvetLight, K.velvetDark); c.beginPath(); c.roundRect(x - 7, y - 17, 14, 12.6, [5, 5, 2, 2]); c.fill();
    c.fillStyle = down(c, y - 15.6, y - 5, '#a02c46', K.velvet); c.beginPath(); c.roundRect(x - 5.6, y - 15.6, 11.2, 10.4, [4, 4, 1.6, 1.6]); c.fill();
    for (const [bx, by] of [[-2.6, -9.8], [2.6, -9.8], [0, -7.4]]) oval(c, x + bx, y + by, 0.5, 0.5, K.velvetDark);
    shape(c, `M${x - 3.8} ${y - 16.4}Q${x} ${y - 17.6} ${x + 3.8} ${y - 16.4}V${y - 13.4}Q${x + 2.8} ${y - 12.2} ${x + 1.6} ${y - 13.2}Q${x} ${y - 11.8} ${x - 1.6} ${y - 13.2}Q${x - 2.8} ${y - 12.2} ${x - 3.8} ${y - 13.4}z`, K.lace);
    for (const dx of [-2.4, 0, 2.4]) oval(c, x + dx, y - 15, 0.4, 0.4, 'rgba(180,160,130,0.5)');
  }

  /** A dining table: white tablecloth, a napkin of the lens colour, a teacup, a pleated green lamp. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 18, 3.4, 0.45);
    for (const k of [-1, 1]) box(c, x + k * 11 - 1, y + 10, 2, 4, 0.5, K.tableLeg);
    c.fillStyle = down(c, y - 1, y + 12, K.cloth, '#e8e1d2');
    c.beginPath(); c.moveTo(x - 15, y - 1.2); c.lineTo(x + 15, y - 1.2); c.lineTo(x + 15, y + 11);
    for (let i = 0; i < 6; i += 1) c.quadraticCurveTo(x + 12.5 - i * 5, y + 12.4, x + 10 - i * 5, y + 11);
    c.closePath(); c.fill();
    box(c, x - 15, y + 1.8, 30, 0.6, 0, 'rgba(160,150,130,0.35)');
    for (let i = -10; i < 14; i += 5) box(c, x + i, y + 3.4, 0.5, 7.4, 0.25, 'rgba(160,150,130,0.28)');
    // The napkin hanging over the edge, in the lens colour.
    c.fillStyle = accent; c.beginPath(); c.moveTo(x - 5, y + 1.6); c.lineTo(x + 4, y + 1.6); c.lineTo(x + 3, y + 5.2); c.lineTo(x - 0.5, y + 7.6); c.lineTo(x - 4, y + 5.2); c.closePath(); c.fill();
    box(c, x - 5, y + 1.6, 9, 0.8, 0.3, 'rgba(255,255,255,0.35)');
    // The teacup on its saucer, steaming while someone works.
    oval(c, x - 10, y - 0.6, 3.8, 0.9, '#d8d2c4'); oval(c, x - 10, y - 0.9, 3.6, 0.8, K.china);
    c.strokeStyle = K.china; c.lineWidth = 0.6; c.beginPath(); c.arc(x - 7.6, y - 2.6, 0.9, 0, TAU); c.stroke();
    box(c, x - 12, y - 4.2, 4, 3.4, [0.3, 0.3, 1.4, 1.4], K.china); oval(c, x - 10, y - 4.1, 2, 0.6, K.tea);
    box(c, x - 11.4, y - 3, 1, 0.5, 0.2, '#6a9ac8');
    if (lit) for (const k of [0, 1]) { const s = Math.sin(t / 380 + k * 2) * 0.9; c.strokeStyle = 'rgba(240,236,230,0.7)'; c.lineWidth = 0.5; c.beginPath(); c.moveTo(x - 10.6 + k * 1.4, y - 5); c.quadraticCurveTo(x - 10.6 + k * 1.4 + s, y - 6.8, x - 10.6 + k * 1.4 - s * 0.6, y - 8.6); c.stroke(); }
    // The table lamp with its pleated shade.
    if (lit) { soft(c, x + 9.5, y - 3, 10, 6, '255,215,122', 0.4); soft(c, x + 9.5, y, 8, 2.4, '255,215,122', 0.4); }
    oval(c, x + 9.5, y - 0.8, 2.8, 0.8, K.brassDark); box(c, x + 9, y - 6, 1, 5.4, 0.4, K.brass);
    if (lit) oval(c, x + 9.5, y - 5.4, 1.1, 0.8, K.bulb);
    c.fillStyle = down(c, y - 11, y - 5.6, lit ? '#b8e6a2' : '#3a5a40', lit ? K.shadeLit : K.shadeOff);
    c.beginPath(); c.moveTo(x + 7.4, y - 11); c.lineTo(x + 11.6, y - 11); c.lineTo(x + 14.2, y - 5.8); c.lineTo(x + 4.8, y - 5.8); c.closePath(); c.fill();
    for (let i = 0; i < 5; i += 1) line(c, `M${x + 7.9 + i * 0.8} ${y - 10.8}L${x + 5.6 + i * 2} ${y - 6}`, lit ? 'rgba(63,122,74,0.6)' : 'rgba(20,30,20,0.5)', 0.35);
    box(c, x + 4.6, y - 6.2, 9.8, 0.8, 0.4, K.brass);
  }

  /** A navy rug with a gold border, a red medallion and a fringe. */
  function rug(c, x, y, w, h) {
    const x0 = x - 6, w0 = w + 12;
    box(c, x0 + 0.6, y + 0.8, w0, h, 1, 'rgba(30,8,10,0.35)');
    for (let i = 1; i < h; i += 1.6) { box(c, x0 - 1.6, y + i, 1.8, 0.5, 0.2, K.rugFringe); box(c, x0 + w0 - 0.2, y + i, 1.8, 0.5, 0.2, K.rugFringe); }
    box(c, x0, y, w0, h, 1, K.rugGold);
    box(c, x0 + 1, y + 1, w0 - 2, h - 2, 0.8, K.rugNavy);
    box(c, x0 + 3, y + 3, w0 - 6, h - 6, 0.6, K.rugMid);
    c.strokeStyle = K.rugGold; c.lineWidth = 0.5; c.beginPath(); c.roundRect(x0 + 4, y + 4, w0 - 8, h - 8, 0.5); c.stroke();
    const cx = x + w / 2, cy = y + h / 2;
    shape(c, `M${cx} ${cy - 7}L${cx + 9} ${cy}L${cx} ${cy + 7}L${cx - 9} ${cy}z`, K.rugRed);
    shape(c, `M${cx} ${cy - 4}L${cx + 5} ${cy}L${cx} ${cy + 4}L${cx - 5} ${cy}z`, K.rugGold);
    shape(c, `M${cx} ${cy - 2.4}L${cx + 3} ${cy}L${cx} ${cy + 2.4}L${cx - 3} ${cy}z`, K.rugNavy);
    for (const dx of [-19, 19]) { shape(c, `M${cx + dx} ${cy - 3}L${cx + dx + 2.4} ${cy}L${cx + dx} ${cy + 3}L${cx + dx - 2.4} ${cy}z`, K.rugRed); oval(c, cx + dx, cy, 0.7, 0.7, K.rugGold); }
  }

  /** The report: a long cream railway ticket with a maroon band; read, it is punched and greyed. */
  function railTicket(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      c.fillStyle = read ? '#cfc6b2' : down(c, -2.6, 2.6, '#f8ecc8', '#ead8a8'); c.beginPath(); c.roundRect(-5.4, -2.4, 10.8, 5, 0.6); c.fill();
      box(c, -5.4, -2.4, 2.6, 5, [0.6, 0, 0, 0.6], read ? '#8a6a6e' : '#7a1f2e');
      box(c, -1.6, -1.2, 4.4, 0.6, 0.3, read ? '#aaa08c' : '#b58a5a'); box(c, -1.6, 0.2, 3, 0.5, 0.25, read ? '#bdb4a0' : '#c9a878'); box(c, -1.6, 1.3, 3.8, 0.5, 0.25, read ? '#bdb4a0' : '#c9a878');
      if (read) { oval(c, 3.6, -0.6, 0.8, 0.8, '#4a3a32'); return; }
      oval(c, -4.1, 0, 0.8, 0.8, '#e3b84a');
      box(c, 3.4, 1, 1.2, 1, 0.3, '#7a1f2e');
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  const U = {
    navy: '#1f2c52', navyLight: '#33457a', navyDark: '#141c38', peak: '#151515', gold: '#e3b84a', button: '#f0cf6a', punch: '#b8bec8',
    cloche: '#6b4a6e', clocheDark: '#4e3452', ribbon: '#e8c070', tweed: '#7a6a52', tweedDark: '#5a4c3a', scarf: '#d8d0c0',
    porter: '#b02a2c', porterDark: '#7a1c1c', porterLight: '#d04848', strap: '#3a2418',
    skin: '#f6d0ad', skinDark: '#dfae86', hair: '#6b4a35', eye: '#1c1720', mouth: '#a8503f', pants: '#2c3048', shoe: '#2b2233',
    clothesA: '#f0e6d6', clothesB: '#e88aa8', lid: '#5e3a20',
  };

  /** The conductor's navy uniform with brass buttons; a ticket punch in hand at his table. */
  function uniform(c, { side, back, seated, mode }) {
    c.save();
    c.beginPath(); if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    c.fillStyle = down(c, 2, 12, U.navyLight, U.navy); c.fillRect(-8, 2, 16, 10);
    box(c, -8, 10, 16, 2, 0, U.navyDark);
    if (!back && !side) {
      shape(c, 'M-2.2 2.2L0 5.4L2.2 2.2z', '#f2efe6');
      for (const yy of [6.4, 8.8]) { oval(c, -2.6, yy, 0.55, 0.55, U.button); oval(c, 2.6, yy, 0.55, 0.55, U.button); }
      box(c, -6.6, 2.4, 2.4, 0.8, 0.3, U.gold); box(c, 4.2, 2.4, 2.4, 0.8, 0.3, U.gold);
    } else if (side) { for (const yy of [5.6, 8.2]) oval(c, 3.4, yy, 0.5, 0.5, U.button); box(c, -1.6, 2.4, 3, 0.8, 0.3, U.gold); }
    else line(c, 'M0 6v5', U.navyDark, 0.5);
    c.restore();
    if (seated && mode !== 'sleep' && !back && !side) at(c, 7, 4.4, () => { box(c, -0.8, -1.6, 1.6, 3.2, 0.5, U.punch); box(c, -0.8, -2.4, 2.4, 1, 0.4, '#8a909a'); oval(c, 0, 1.8, 0.6, 0.4, '#8a909a'); });
  }

  /** The conductor's peaked cap: a navy crown, a gold band, a brass badge, a black peak. */
  function peakedCap(c, { side, back }) {
    const x = side ? -0.4 : 0;
    c.fillStyle = down(c, -4.4, 0, U.navyLight, U.navy); c.beginPath(); c.ellipse(x, -2.2, 5.6, 2.6, 0, Math.PI, 0); c.lineTo(x + 4.4, 0.6); c.lineTo(x - 4.4, 0.6); c.closePath(); c.fill();
    box(c, x - 4.4, -0.6, 8.8, 1.4, 0.4, U.gold);
    if (back) return;
    if (side) { shape(c, `M${x + 3} .6Q${x + 6.6} .4 ${x + 7.4} 1.8Q${x + 5} 2 ${x + 2.6} 1.6z`, U.peak); oval(c, x + 3.4, -2, 0.9, 0.9, U.button); return; }
    shape(c, `M${x - 4.6} .6Q${x} 3.4 ${x + 4.6} .6Q${x} 1.6 ${x - 4.6} .6z`, U.peak);
    oval(c, x, -2.4, 1.1, 1.1, U.button); oval(c, x - 0.3, -2.7, 0.35, 0.35, '#fff6cc');
  }

  /** A passenger's scarf, with a cloche hat at the table or a tweed travel cap walking about. */
  function passenger(c, { side, back, seated, walking }) {
    const x = side ? 0.3 : 0;
    const wide = side ? 3.8 : 4.8;
    if (!back) box(c, side ? 1 : 0.6, 0.6, 1.8, 3.6, 0.6, '#c2b8a4');
    box(c, -wide, -0.6, wide * 2, 1.9, 0.9, U.scarf);
    for (let i = 0; i < 4; i += 1) box(c, -wide + 1 + i * (wide / 2), -0.4, 0.4, 1.5, 0.2, 'rgba(150,130,100,0.35)');
    if (seated || !walking) {
      c.fillStyle = down(c, -14, -8, '#83608a', U.cloche); c.beginPath(); c.ellipse(x, -9.2, 5.2, 4.4, 0, Math.PI, 0); c.fill();
      box(c, x - 5.2, -10.4, 10.4, 1.3, 0.4, U.ribbon);
      oval(c, x, -8.8, 6.2, 1.1, U.clocheDark);
      if (!back) oval(c, x + (side ? -3 : 3.4), -10, 0.9, 0.9, '#e88aa8');
    } else {
      c.fillStyle = down(c, -14, -8, '#8c7c62', U.tweed); c.beginPath(); c.ellipse(x - 0.4, -9.4, 5.2, 3.8, 0, Math.PI, 0); c.fill();
      for (const [dx, dy] of [[-2.4, -11], [1.4, -10.4], [-0.6, -12.2], [2.8, -11.6]]) oval(c, x + dx, dy, 0.35, 0.35, U.tweedDark);
      oval(c, x - 0.4, -13.2, 0.7, 0.5, U.tweedDark);
      if (!back) shape(c, side ? `M${x + 2} -9.6Q${x + 6.4} -9.8 ${x + 7.2} -8.4Q${x + 4.6} -8.2 ${x + 1.6} -8.6z` : `M${x - 5} -9.4Q${x} -6.8 ${x + 5} -9.4Q${x} -8.4 ${x - 5} -9.4z`, U.tweedDark);
    }
  }

  // Willy is the porter, drawn in his place (the pixel room never draws Willy): red jacket with brass
  // buttons, a pillbox cap with its chin strap.
  function pillbox(c, tilt) {
    at(c, 0, 0, () => {
      box(c, -3.6, -4.4, 7.2, 4.6, [1, 1, 0.4, 0.4], U.porter);
      box(c, -3.6, -4.4, 7.2, 1, [1, 1, 0, 0], U.porterLight);
      oval(c, 0, -4.4, 3.6, 0.7, U.porterLight);
      box(c, -3.6, -1.2, 7.2, 1.2, 0, U.gold);
      oval(c, 0, -2.6, 0.6, 0.6, U.button);
    }, { turn: tilt });
  }

  function porterCap(c, view) {
    pillbox(c, view?.fallen ? 0 : 0.08);
  }

  function porter(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) V.legs(c, walking || angry, t, side, U.pants);
      const arm = (k) => at(c, k * (side ? 0.6 : 3.9), 1.4, () => { box(c, -1.1, 0, 2.2, 4.4, 1.1, U.porterDark); box(c, -1.1, 3.2, 2.2, 0.7, 0.3, U.gold); oval(c, 0, 4.6, 1.1, 1.1, U.skin); }, { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      const wide = side ? 3.5 : 4.4;
      c.fillStyle = down(c, -1, 7.2, U.porterLight, U.porter); c.beginPath(); c.roundRect(-wide, -0.6, wide * 2, 7.8, 2.6); c.fill();
      box(c, -wide, 5.6, wide * 2, 1.6, [0, 0, 2.6, 2.6], U.porterDark);
      if (!back) {
        if (side) { for (const yy of [1.8, 3.6, 5.4]) oval(c, 2.4, yy, 0.45, 0.45, U.button); box(c, -1, -0.8, 4, 1, 0.5, U.gold); }
        else {
          box(c, -2.4, -0.8, 4.8, 1, 0.5, U.gold);
          for (const yy of [1.8, 3.6, 5.4]) { oval(c, -1.5, yy, 0.45, 0.45, U.button); oval(c, 1.5, yy, 0.45, 0.45, U.button); }
        }
      } else box(c, -3.4, -0.8, 6.8, 1, 0.5, U.gold);
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (side) {
          oval(c, 0, -3.6, 4.9, 4.7, U.hair); oval(c, 0.8, -3.3, 4.5, 4.4, U.skin); oval(c, 5, -2.8, 0.9, 0.7, U.skin);
          if (asleep) line(c, 'M2 -3.8q.8 .7 1.6 0', U.eye, 0.6);
          else if (V.blinks(t, 9)) line(c, 'M2 -3.8h1.6', U.eye, 0.6);
          else { oval(c, 2.8, -3.8, 0.75, 1, U.eye); oval(c, 3, -4.1, 0.28, 0.28, '#fff'); }
          line(c, angry ? 'M2.4 -1q.9 -.7 1.9 0' : 'M2.4 -1.3q.9 .8 1.9 0', U.mouth, 0.6); oval(c, 1.4, -2, 1, 0.65, angry ? 'rgba(232,84,72,0.75)' : 'rgba(240,140,140,0.6)');
          oval(c, -1.4, -3, 0.9, 1.3, U.skinDark);
        } else {
          for (const k of [-1, 1]) oval(c, k * 4.7, -3, 1, 1.3, U.skinDark);
          oval(c, 0, -3.8, 5, 4.7, U.hair);
          if (!back) {
            oval(c, 0, -3.2, 4.6, 4.2, U.skin);
            if (asleep) line(c, 'M-2.8 -3.2q.8 .8 1.6 0M1.2 -3.2q.8 .8 1.6 0', U.eye, 0.6);
            else if (V.blinks(t, 9)) line(c, 'M-2.7 -3.4h1.5M1.2 -3.4h1.5', U.eye, 0.6);
            else for (const k of [-1, 1]) { oval(c, k * 1.9, -3.6, 0.8, 1.05, U.eye); oval(c, k * 1.9 + 0.25, -3.95, 0.28, 0.28, '#fff'); }
            if (asleep) oval(c, 0, -1, 0.6, 0.7, U.mouth); else line(c, angry ? 'M-1.3 -.7q1.3 -1.3 2.6 0' : 'M-1.2 -1.5q1.2 1.2 2.4 0', U.mouth, 0.6);
            if (angry) line(c, 'M-3.3 -5.5L-1.1 -4.7M3.3 -5.5L1.1 -4.7', U.hair, 0.7);
            const cheek = angry ? 'rgba(232,84,72,0.75)' : 'rgba(240,140,140,0.6)';
            oval(c, -3.1, -1.9, 1.1, 0.7, cheek); oval(c, 3.1, -1.9, 1.1, 0.7, cheek);
            line(c, 'M-4.3 -5Q-4.4 -1.2 -1.6 .4M4.3 -5Q4.4 -1.2 1.6 .4', U.strap, 0.45);
          }
        }
        // The pillbox cap, tipped a little; asleep it slides over his brow.
        at(c, side ? 0.2 : 0.4, asleep ? -6.4 : -7.2, () => pillbox(c, 0), { turn: asleep ? 0.2 : 0.1 + Math.sin(t / 500) * 0.06 + swing * 0.05 });
      });
    }, { flip: dir === 'left' });
  }

  /** The porter flat on the carpet, his cap rolled off rocking, his suitcase burst open. */
  function porterFallen(c, x, y, dir, t) {
    shadow(c, x - 4, y + 10, 18, 3.2);
    at(c, x, y + 6.6, () => {
      // The suitcase by his feet, its lid open, clothes spilling out.
      at(c, -19, -2, () => {
        c.fillStyle = down(c, -2, 2, '#7a4a2a', U.lid); c.beginPath(); c.roundRect(-4.4, -3.6, 8.8, 4, 0.8); c.fill();
        box(c, -4.4, -3.6, 8.8, 0.6, 0.4, K.tan); box(c, -1, -2.6, 2, 1.4, 0.3, K.labels[1]);
        c.fillStyle = down(c, 0, 5, K.leather, K.leatherDark); c.beginPath(); c.roundRect(-4.4, 0.6, 8.8, 4.4, 0.8); c.fill();
        box(c, -3.6, 0.6, 7.2, 1.2, 0.5, U.clothesA);
      });
      at(c, -13.4, 1.6, () => { box(c, -1.4, -1, 2.8, 2.2, 0.6, U.clothesB); }, { turn: 0.3 + Math.sin(t / 300) * 0.05 });
      oval(c, -16.4, 4.2, 1.6, 0.8, U.clothesA);
      for (const k of [-1, 1]) at(c, -5, k * 1.5, () => { box(c, -5, -1.2, 5.6, 2.4, 1.1, U.pants); oval(c, -5.2, 0, 1, 1.7, U.shoe); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      c.fillStyle = down(c, -3.6, 3.6, U.porterLight, U.porter); c.beginPath(); c.roundRect(-6, -3.6, 8.6, 7.2, 2.6); c.fill();
      box(c, 1.4, -3.4, 1, 6.8, 0.5, U.gold);
      for (const yy of [-1.6, 1.6]) { oval(c, -3, yy, 0.45, 0.45, U.button); oval(c, -0.4, yy, 0.45, 0.45, U.button); }
      oval(c, 5.4, -0.6, 4.7, 4.9, U.hair); oval(c, 5.9, 0, 4.3, 4.3, U.skin);
      line(c, 'M4.2 -2.3l1.6 1.6M5.8 -2.3l-1.6 1.6M7.4 -2.3l1.6 1.6M9 -2.3l-1.6 1.6', U.eye, 0.6);
      oval(c, 6.6, 1.8, 0.9, 0.7, U.mouth);
      // The pillbox cap on its side, rocking.
      at(c, 14.6, 3, () => pillbox(c, 0), { turn: 1.5 + Math.sin(t / 200) * 0.25, scale: 0.9 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('nighttrain', {
    floor, wall, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: railTicket, glow: '50,80,110',
    wear: {
      goldfish: { over: passenger, hat: true },
      elephant: { body: uniform, sleeve: '#1a2444', head: peakedCap },
      dunce: { draw: porter, drawFallen: porterFallen, cap: porterCap },
    },
  });
}());

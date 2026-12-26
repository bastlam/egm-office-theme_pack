// EGM Office theme pack: the « stadium » room (themes/stadium.js) drawn with smooth vector shapes: a multi-sport stadium on a games day.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const K = {
    sky: '#7fb8e6', skyLow: '#c4e2f6', skyNight: '#0e1530', skyNightLow: '#26305a', star: '#e8ecff',
    stand: '#5a6477', standDark: '#4a5366', standEdge: '#7a8496',
    pole: '#c9ced6', steel: '#8e96a3', steelDark: '#5b636f', housing: '#353b46', bulbOff: '#c9cdd4', bulbLit: '#fff6c8',
    frame: '#59606c', scoreBg: '#161a22', scoreLit: '#f2c94c', scoreText: '#e8e4d8', scoreDim: '#6a5a24',
    flame: '#ff8a2a', flameHot: '#ffe07a', flameRed: '#e0442a',
    bronze: '#b07a3c', bronzeLight: '#d39a52', bronzeDark: '#7a5226', pedestal: '#d8d2c4', pedestalDark: '#a8a294',
    boardA: '#2a5fa8', boardB: '#1f9e8f', boardC: '#e07a3a', boardLine: '#f4f4ee', ledge: '#9aa1ab', ledgeLight: '#c3c8cf',
    tartan: '#a9503b', tartanLow: '#9c4834', tartanDark: '#8a3e2d', lane: '#e9ded3', kerb: '#f6f2ea',
    grassA: '#4f9a4a', grassB: '#4a9344', grassLow: '#438b3e',
    tile: '#e6eef2', tileDark: '#b7c6ce', poolDeep: '#3897c8', poolLight: '#bfe8f8', poolLine: '#24609a',
    ropeA: '#e04848', ropeB: '#f4f4ee', ropeC: '#f2c94c', board: '#e8e2d2',
    table: '#26324a', tableDark: '#1a2335', tableTop: '#eeebe3', tableTopDark: '#c4c0b4',
    screenOn: '#0f2418', digit: '#7cf0a2', digitAlt: '#f2c94c', screenOff: '#2a313a',
    seat: '#c8413a', seatLight: '#e0645c', seatDark: '#962e29',
    mat: '#2b4f8c', matDark: '#1e3a69',
    gold: '#e3b53a', goldLight: '#f6d870', goldDark: '#a8821f',
    silver: '#c3c8cf', silverLight: '#e4e7eb', silverDark: '#8b929c',
    bronzeStep: '#c07a44', bronzeStepLight: '#dc9a62', bronzeStepDark: '#8a5428',
    tunnel: '#14161c', concrete: '#b9b6ad', concreteLight: '#d4d1c8', concreteDark: '#8f8c84',
    rackBack: '#3a3f48', javelin: '#d8dde3', grip: '#3a3f48',
    ball: '#e0702e', ballDark: '#9e4a1c', white: '#f4f4ee', black: '#23242b', volley: '#f2d24c', volleyBlue: '#3a6fb0', tennis: '#c6e34a',
    paper: '#f8f3e6', ink: '#2b2233',
  };
  const CROWD = ['#e5484d', '#f2c94c', '#3aa76d', '#5b7fd6', '#f4f4ee', '#e07a3a', '#9b59c9', '#2ab3b0'];
  const SKIN = ['#f1c9a5', '#c99a72', '#8d5a3b'];
  // Invented team flags: top half, bottom half, the band at the hoist.
  const FLAGS = [['#1fa39a', '#f4f4ee', '#0f5f5a'], ['#7a4fc2', '#f2c94c', '#4d2f85'], ['#2f9e5a', '#f08a30', '#1d6b3b'], ['#e07a3a', '#203a6b', '#f2c94c']];
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  // ------------------------------------------------------------------------------------- the floor

  /** A rounded-corner rectangle outline, lineWidth wide. */
  function ring(c, x0, y0, x1, y1, r, color, width) {
    c.strokeStyle = color; c.lineWidth = width; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, r); c.stroke();
  }

  /** Tartan track around a mown grass infield, lane lines, a runway from the tunnel to the podium. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.tartan, K.tartanLow); c.fillRect(0, top, w, h - top);
    for (let i = 0; i < 8; i += 1) soft(c, 20 + pick(i, 9) % 280, top + 6 + pick(9, i) % 136, 24, 10, i % 2 ? '255,220,200' : '90,30,20', 0.05);
    c.fillStyle = down(c, top, top + 6, 'rgba(60,20,14,0.35)', 'rgba(60,20,14,0)'); c.fillRect(0, top, w, 6);
    // The infield: broad mown stripes, very soft.
    const gx0 = 19, gx1 = w - 19, gy0 = top + 27, gy1 = h - 21;
    c.save();
    c.beginPath(); c.roundRect(gx0, gy0, gx1 - gx0, gy1 - gy0, 5); c.clip();
    c.fillStyle = down(c, gy0, gy1, K.grassA, K.grassLow); c.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
    for (let x = gx0 + 20; x < gx1; x += 40) { c.fillStyle = 'rgba(255,255,230,0.06)'; c.fillRect(x, gy0, 20, gy1 - gy0); }
    c.fillStyle = down(c, gy0, gy0 + 5, 'rgba(20,50,20,0.25)', 'rgba(20,50,20,0)'); c.fillRect(gx0, gy0, gx1 - gx0, 5);
    c.restore();
    // The kerb, then the lane lines around it, 6 apart.
    ring(c, gx0 - 0.5, gy0 - 0.5, gx1 + 0.5, gy1 + 0.5, 5.5, K.kerb, 1.1);
    for (let k = 1; k < 4; k += 1) ring(c, gx0 - 0.5 - 6 * k, gy0 - 0.5 - 6 * k, gx1 + 0.5 + 6 * k, gy1 + 0.5 + 6 * k, 5.5 + 6 * k, 'rgba(233,222,211,0.85)', 0.7);
    box(c, 96, gy0 - 19, 2, 18, 0.3, K.kerb); // the finish line
    // The runway across the infield, its lane lines and the take-off board.
    const mid = w / 2;
    c.fillStyle = down(c, gy0, gy1, K.tartan, K.tartanLow); c.fillRect(mid - 10, gy0 - 0.4, 20, gy1 - gy0 + 1);
    box(c, mid - 10, gy0, 0.8, gy1 - gy0, 0.3, K.lane); box(c, mid + 9.2, gy0, 0.8, gy1 - gy0, 0.3, K.lane);
    box(c, mid - 9, gy0 + 8, 18, 2, 0.4, K.kerb);
    door(c, 148, h - 10);
  }

  /** The athletes' tunnel at the bottom edge: a concrete portal over a dark passage, the track running in. */
  function door(c, x, y) {
    shadow(c, x + 12, y + 10, 22, 3, 0.35);
    c.fillStyle = down(c, y - 8, y + 10, K.concreteLight, K.concrete); c.beginPath(); c.roundRect(x - 4, y - 8, 32, 18, [1.4, 1.4, 0, 0]); c.fill();
    box(c, x - 4, y - 6, 32, 2, 0, K.boardB); box(c, x - 4, y - 6, 8, 2, 0, K.boardA); box(c, x + 20, y - 6, 8, 2, 0, K.boardC);
    c.fillStyle = down(c, y - 3, y + 10, '#0b0c10', K.tunnel); c.beginPath(); c.roundRect(x, y - 3, 24, 13, [3, 3, 0, 0]); c.fill();
    c.fillStyle = down(c, y + 1, y + 10, K.tartanDark, K.tartan); c.fillRect(x + 6, y + 1, 12, 9);
    box(c, x + 6, y + 1, 0.8, 9, 0, K.lane); box(c, x + 17.2, y + 1, 0.8, 9, 0, K.lane);
    c.fillStyle = down(c, y - 3, y + 3, 'rgba(10,10,14,0.9)', 'rgba(10,10,14,0)'); c.fillRect(x + 6, y - 3, 12, 6);
    box(c, x - 1.2, y - 3, 1.2, 13, 0, K.concreteDark); box(c, x + 24, y - 3, 1.2, 13, 0, K.concreteDark);
  }

  // -------------------------------------------------------------------------------------- the wall

  /** A floodlight tower: a mast and a bank of eight lamps, lit at night. */
  function tower(c, px, height, night) {
    box(c, px, 6, 2, height - 12, 0.5, K.steel); box(c, px + 1, 6, 1, height - 12, 0, K.steelDark);
    if (night) soft(c, px + 1, 3.6, 16, 9, '255,246,200', 0.6);
    box(c, px - 6, 0, 14, 7, 1, K.housing);
    for (let i = 0; i < 4; i += 1) for (let j = 0; j < 2; j += 1) oval(c, px - 4 + i * 3, 2 + j * 3, 1.1, 1.1, night ? K.bulbLit : K.bulbOff);
  }

  /** The stands full of a crowd under the sky, flags, the scoreboard, the games' flame, floodlights, the boards. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, 10, K.skyNight, K.skyNightLow) : down(c, 0, 10, K.sky, K.skyLow); c.fillRect(0, 0, w, height);
    if (night) for (let i = 0; i < 18; i += 1) oval(c, pick(i, 71) % w, pick(73, i) % 7, 0.32, 0.32, K.star);
    // The stands: six tiers, the crowd on each (a few empty seats).
    for (let k = 0; k < 6; k += 1) {
      const ty = 8 + k * 4;
      box(c, 0, ty, w, 4, 0, k % 2 ? K.standDark : K.stand);
      box(c, 0, ty + 3.2, w, 0.8, 0, K.standEdge);
      if (k === 5) continue;
      for (let x = (k % 2) + 2, i = 0; x < w - 1; x += 3, i += 1) {
        const r = pick(i + k * 200, ty);
        if (r % 5 === 0) continue;
        const up = r % 9 === 0 ? 0.6 : 0; // standing up, arms in the air
        box(c, x - 1, ty + 1.1 - up, 2, 2.1, [0.7, 0.7, 0.2, 0.2], CROWD[(r >> 3) % CROWD.length]);
        oval(c, x, ty + 0.5 - up, 0.85, 0.85, SKIN[(r >> 6) % 3]);
        if (up) line(c, `M${x - 0.9} ${ty + 1.2}l-.4 -1.4M${x + 0.9} ${ty + 1.2}l.4 -1.4`, CROWD[(r >> 3) % CROWD.length], 0.5);
      }
    }
    c.fillStyle = down(c, 7, 12, 'rgba(10,14,30,0.3)', 'rgba(10,14,30,0)'); c.fillRect(0, 8, w, 4);
    if (night) { c.fillStyle = 'rgba(14,21,48,0.4)'; c.fillRect(0, 8, w, 24); }
    // Flags of invented teams on their poles over the top tier.
    [20, 32, 44, 116, 126, 186, 196, 206, 262, 274, 286].forEach((px, i) => {
      const [a, b, band] = FLAGS[i % FLAGS.length];
      box(c, px, 0, 0.8, 10, 0.3, K.pole); oval(c, px + 0.4, 0.2, 0.6, 0.6, K.gold);
      c.save(); c.beginPath(); c.moveTo(px + 0.8, 1); c.quadraticCurveTo(px + 4, 0.2, px + 7, 1.4); c.lineTo(px + 7, 5.4); c.quadraticCurveTo(px + 4, 4.2, px + 0.8, 5); c.closePath(); c.clip();
      c.fillStyle = a; c.fillRect(px, 0, 8, 3.1); c.fillStyle = b; c.fillRect(px, 3.1, 8, 3); c.fillStyle = band; c.fillRect(px + 0.8, 0, 1.3, 6);
      c.restore();
    });
    // The scoreboard: a results list (team colour, a name bar, the time), the leader in gold.
    box(c, 70, 20, 2, 12, 0, K.steelDark); box(c, 98, 20, 2, 12, 0, K.steelDark);
    box(c, 62, 1, 46, 20, 1.2, K.frame); box(c, 64, 3, 42, 16, 0.6, K.scoreBg);
    for (let row = 0; row < 4; row += 1) {
      const ry = 5 + row * 3, r = pick(row, 17);
      box(c, 66, ry, 2, 2, 0.4, CROWD[r % CROWD.length]);
      box(c, 70, ry + 0.4, 10 + (r >> 3) % 10, 1.1, 0.5, row ? K.scoreText : K.scoreLit);
      for (const dx of [0, 3.2, 6.4]) box(c, 95 + dx, ry + 0.4, 2.4, 1.1, 0.4, row ? K.scoreDim : K.scoreLit);
    }
    c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(64, 3, 42, 4);
    // The games' flame in its bronze cauldron on a pedestal, its glow on the stands.
    soft(c, 235, 12, 22, 16, '255,138,42', night ? 0.55 : 0.35);
    c.fillStyle = down(c, 21, 29, K.pedestal, K.pedestalDark); c.fillRect(232, 21, 6, 8);
    box(c, 228, 29, 14, 3, 0.5, K.pedestal); box(c, 228, 31.2, 14, 0.8, 0, K.pedestalDark);
    shape(c, 'M234 3Q237.6 6.4 239.6 9Q242.6 12.4 241.4 16H228.6Q227.6 12.6 230.2 9.6Q231 12 232.4 11.2Q231.8 6.8 234 3z', K.flameRed);
    shape(c, 'M235 4.4Q238.4 8 239.8 11Q240.8 13.6 240 16H230Q229.4 13.2 231.4 11Q232.4 12.6 233.4 12Q233 8 235 4.4z', K.flame);
    shape(c, 'M235.2 8Q237.6 10.6 238.2 13Q238.6 15 237.6 16H232.4Q231.6 14.2 232.6 12.6Q233.4 13.4 234 13Q233.8 10.4 235.2 8z', K.flameHot);
    c.fillStyle = down(c, 15.6, 21, K.bronzeLight, K.bronzeDark);
    c.fill(new Path2D('M226 15.6H244L242.6 19Q240 21.2 235 21.2Q230 21.2 227.4 19z'));
    box(c, 226, 15.4, 18, 1, 0.5, '#e8b46a');
    // The floodlight towers.
    tower(c, 9, height, night); tower(c, 309, height, night);
    // The boards along the track (no lettering), and the low wall at the foot of the stands.
    const boards = [K.boardA, K.boardB, K.boardC];
    for (let x = 0, i = 0; x < w; x += 24, i += 1) {
      c.fillStyle = boards[i % 3]; c.fillRect(x, 32, 24, 5);
      box(c, x, 32, 0.8, 5, 0, K.housing);
      box(c, x + 4, 34, 16, 0.9, 0.4, K.boardLine);
      c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(x, 32, 24, 1);
    }
    c.fillStyle = down(c, 37, 40, K.ledgeLight, K.ledge); c.fillRect(0, 37, w, 3);
  }

  /** The podium in front of the lead desk: silver, gold, bronze, ranked by dots, on a blue mat. */
  function rug(c, x, y, w, h) {
    box(c, x - 3, y + 3, w + 6, h - 2, 1.4, 'rgba(20,10,10,0.25)');
    c.fillStyle = down(c, y + 2, y + h, K.mat, K.matDark); c.beginPath(); c.roundRect(x - 3, y + 2, w + 6, h - 2.4, 1.4); c.fill();
    const bottom = y + h - 2;
    for (const [bx, bw, top, rank, light, face, dark] of [
      [x + 1, 15, y + 7, 2, K.silverLight, K.silver, K.silverDark],
      [x + 32, 15, y + 10, 3, K.bronzeStepLight, K.bronzeStep, K.bronzeStepDark],
      [x + 16, 16, y + 1, 1, K.goldLight, K.gold, K.goldDark],
    ]) {
      box(c, bx - 0.6, top - 0.6, bw + 1.2, bottom - top + 1.4, 1, 'rgba(30,24,30,0.55)');
      box(c, bx, top, bw, bottom - top - 7, [0.8, 0.8, 0, 0], light);
      c.fillStyle = down(c, bottom - 7, bottom, face, dark); c.fillRect(bx, bottom - 7, bw, 7);
      box(c, bx, bottom - 7, bw, 0.6, 0, 'rgba(255,255,255,0.5)');
      for (let i = 0; i < rank; i += 1) oval(c, bx + bw / 2 + (i - (rank - 1) / 2) * 2, bottom - 3.6, 0.6, 0.6, dark);
    }
  }

  // ------------------------------------------------------------------------- pool, lamps, corners

  /** A pool section: tiles, lane ropes whose floats bob in turn, a diving board and a ladder. */
  function aquarium(c, x, y, t) {
    box(c, x - 2, y - 0.6, 44, 23, 1.6, 'rgba(20,24,48,0.3)');
    box(c, x - 2, y - 1.4, 44, 23, 1.6, K.tileDark); box(c, x - 1, y - 0.4, 42, 21, 1.2, K.tile);
    for (let i = 2; i < 42; i += 5) box(c, x - 1 + i, y - 0.4, 0.5, 2.2, 0, K.tileDark);
    V.tank(c, x, y + 2, t, { tall: 18, water: ['#8fd6f2', K.poolDeep], sand: ['#9fd3ec', '#8cc8e4'], stones: ['#8cc8e4', '#9fd3ec'], weeds: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)'], shine: 1 });
    c.save(); c.beginPath(); c.rect(x, y + 2, 40, 18); c.clip();
    box(c, x + 4, y + 16.6, 32, 1, 0.4, K.poolLine); box(c, x + 4, y + 15.6, 1, 3, 0.4, K.poolLine); box(c, x + 35, y + 15.6, 1, 3, 0.4, K.poolLine);
    box(c, x, y + 2, 40, 0.8, 0, K.poolLight);
    // The lane ropes: each float bobs on its own beat.
    const ropes = [K.ropeA, K.ropeB, K.ropeC, K.ropeB];
    for (const ry of [y + 6, y + 13]) {
      for (let i = 0; i < 20; i += 1) {
        const bob = Math.max(0, Math.sin(t / 250 - i * 0.8)) * 0.7;
        oval(c, x + 1 + i * 2, ry - bob, 1.05, 0.75, ropes[i % 4]);
      }
    }
    c.restore();
    // The diving board over the left end, and the ladder on the right.
    box(c, x - 3, y - 2, 2, 5, 0.4, K.steelDark);
    box(c, x - 3.4, y - 2.6, 12.6, 1.4, 0.6, K.board); box(c, x - 2.4, y - 1.2, 10.4, 0.6, 0.3, K.tileDark);
    for (const dx of [35, 38]) box(c, x + dx, y - 1, 0.8, 8, 0.4, K.steel);
    for (let k = 1; k < 7; k += 2) box(c, x + 35, y + k, 3.8, 0.6, 0.3, K.steel);
  }

  /** A stadium spotlight head on its yoke; its lens takes the stage colour. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 32, light);
    box(c, x - 0.4, 23, 0.8, 5, 0.2, K.steelDark);
    line(c, `M${x - 3.6} 32.4V28.4H${x + 3.6}V32.4`, K.steel, 0.9);
    box(c, x - 2.8, 28.6, 5.6, 6.8, 1.4, K.housing);
    oval(c, x, 32, 1.9, 2.2, light ? light.color : K.bulbOff);
    oval(c, x - 0.6, 31.2, 0.6, 0.7, light ? 'rgba(255,255,240,0.85)' : 'rgba(255,255,255,0.4)');
    box(c, x - 2.8, 34.8, 5.6, 0.8, 0.4, K.steelDark);
  }

  /** A rack of balls in a corner, two javelins standing in it. */
  function plant(c, x, y) {
    shadow(c, x + 6, y + 19.6, 8.6, 2.4, 0.4);
    for (const [jx, jy] of [[2.5, -1], [9.5, 0]]) { box(c, x + jx - 0.4, y + jy, 0.8, 10, 0.4, K.javelin); shape(c, `M${x + jx - 0.4} ${y + jy}L${x + jx} ${y + jy - 1.6}L${x + jx + 0.4} ${y + jy}z`, K.steelDark); box(c, x + jx - 0.5, y + jy + 4.2, 1, 2, 0.3, K.grip); }
    box(c, x - 0.6, y + 6.4, 13.2, 13.4, 1.2, K.housing); box(c, x, y + 7, 12, 12, 0.8, K.rackBack);
    // Basketball, football, volleyball, two tennis balls.
    oval(c, x + 3, y + 10, 2, 2, K.ball); line(c, `M${x + 3} ${y + 8}v4M${x + 1} ${y + 10}h4`, K.ballDark, 0.35);
    oval(c, x + 8.6, y + 10.2, 2.3, 1.8, K.white); oval(c, x + 8.6, y + 10.2, 0.7, 0.6, K.black); oval(c, x + 7, y + 9.4, 0.5, 0.4, K.black); oval(c, x + 10.2, y + 9.6, 0.5, 0.4, K.black);
    oval(c, x + 3, y + 16, 2, 2, K.volley); line(c, `M${x + 1.2} ${y + 15.4}q1.8 1.2 3.6 0M${x + 3} ${y + 16}q.4 1.2 -.2 2`, K.volleyBlue, 0.45);
    oval(c, x + 7, y + 17, 1.1, 1.1, K.tennis); oval(c, x + 10, y + 17, 1.1, 1.1, K.tennis);
    box(c, x, y + 12.6, 12, 0.7, 0.3, K.steel);
    for (const dx of [0, 11.3]) box(c, x + dx, y + 7, 0.7, 12, 0.3, K.steel);
    oval(c, x + 1, y + 19.6, 1, 0.6, K.black); oval(c, x + 11, y + 19.6, 1, 0.6, K.black);
  }

  /** A stadium bucket seat behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.25);
    box(c, x - 6.8, y - 16.4, 13.6, 13, 3.8, K.seatDark);
    c.fillStyle = down(c, y - 16, y - 4, K.seatLight, K.seat); c.beginPath(); c.roundRect(x - 5.8, y - 15.6, 11.6, 10.6, 3); c.fill();
    box(c, x - 4.4, y - 14.6, 8.8, 1.4, 0.7, 'rgba(255,255,255,0.22)');
    box(c, x - 6.4, y - 5.4, 12.8, 2.4, 1.2, K.seatDark);
  }

  /** A judges' table: white top, navy skirt with a band in the lens colour, a timing screen, a stopwatch, a score sheet. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.45);
    c.fillStyle = down(c, y + 3, y + 14, K.table, K.tableDark); c.beginPath(); c.roundRect(x - 14.6, y + 2.4, 29.2, 11.6, [0, 0, 1.4, 1.4]); c.fill();
    box(c, x - 14.6, y + 7, 29.2, 0.8, 0, K.boardLine); box(c, x - 14.6, y + 7.8, 29.2, 2.2, 0, accent); box(c, x - 14.6, y + 10, 29.2, 0.8, 0, K.boardLine);
    c.fillStyle = down(c, y - 2.6, y + 3, K.tableTop, K.tableTopDark); c.beginPath(); c.roundRect(x - 15.4, y - 2.6, 30.8, 5.6, 1.4); c.fill();
    box(c, x - 14, y - 2.2, 28, 0.6, 0.3, 'rgba(255,255,255,0.7)');
    // Timing screen: two lines of results, the clock ticking.
    if (lit) soft(c, x + 9, y - 4, 11, 8, '124,240,162', 0.25);
    box(c, x + 7.6, y - 1.4, 2.8, 1.8, 0.4, K.housing);
    box(c, x + 3, y - 9.6, 11.6, 8.6, 1.4, K.housing);
    box(c, x + 3.9, y - 8.7, 9.8, 6.8, 0.8, lit ? K.screenOn : K.screenOff);
    if (lit) {
      const n = Math.floor(t / 120) % 12;
      box(c, x + 5, y - 7.6, 3, 1, 0.4, K.digit); box(c, x + 9, y - 7.6, 1 + (n % 3) * 1.1, 1, 0.4, K.digit);
      if (n % 2) oval(c, x + 8.5, y - 7.1, 0.4, 0.4, K.digitAlt);
      box(c, x + 5, y - 5.2, 7.4 - (n % 4) * 1.1, 1, 0.4, K.digitAlt);
      box(c, x + 5, y - 3.2, 4, 0.7, 0.3, 'rgba(124,240,162,0.5)');
    }
    shape(c, `M${x + 4.6} ${y - 8.7}h3l-2.6 6.8h-1z`, 'rgba(255,255,255,0.1)');
    // Stopwatch and score sheet.
    box(c, x - 11.4, y - 6, 1.2, 1, 0.3, K.steel);
    oval(c, x - 10.8, y - 2.8, 2.5, 2.5, K.ink); oval(c, x - 10.8, y - 2.8, 1.8, 1.8, K.white);
    line(c, `M${x - 10.8} ${y - 2.8}l.8 -1`, K.flameRed, 0.4);
    at(c, x - 6, y + 0.8, () => { box(c, -2.6, -1.4, 5.2, 3, 0.3, K.paper); box(c, -1.8, -0.6, 3.4, 0.5, 0.2, K.tableTopDark); box(c, -1.8, 0.4, 2.4, 0.5, 0.2, K.tableTopDark); }, { turn: -0.08 });
  }

  /** The report: a gold medal on its ribbon; read, the ribbon greys and the medal turns a dull bronze. */
  function medal(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      const a = read ? '#9aa0a8' : '#1f9e8f', b = read ? '#80868f' : '#7a4fc2';
      shape(c, 'M-4.4 -4.6h2.6L1 -.2H-1.6z', a); shape(c, 'M4.4 -4.6h-2.6L-1 -.2H1.6z', b);
      oval(c, 0, 1, 3.1, 3.1, K.ink);
      if (read) { oval(c, 0, 1, 2.5, 2.5, '#9c8770'); oval(c, -0.8, 0.2, 0.8, 0.6, '#b4a38e'); return; }
      c.fillStyle = down(c, -1.6, 3.6, '#ffe48a', '#d9a520'); c.beginPath(); c.arc(0, 1, 2.5, 0, Math.PI * 2); c.fill();
      shape(c, 'M0 -.6L.5 .5L1.6 .6L.8 1.3L1 2.4L0 1.8L-1 2.4L-.8 1.3L-1.6 .6L-.5 .5z', '#b8891a');
      oval(c, -1, 0, 0.7, 0.5, 'rgba(255,255,255,0.7)');
    });
  }

  // -------------------------------------------------------------------------------- the costumes

  const W = {
    ref: '#f2f2ee', refStripe: '#23242b', cap: '#1e1f26', capBrim: '#3a3c46', capPipe: '#e8e8e2',
    whistle: '#c9ced6', whistleDark: '#7e8692', cord: '#d6453c',
    band: '#f7f7f2', bandStripe: '#e23d5b', bib: '#fbfbf6', bibInk: '#2b2233', pin: '#a7afba',
    hatA: '#1fa39a', hatB: '#f7f7f2', hatBand: '#0f5f5a', foam: '#f7c531', foamDark: '#c9971b',
  };

  /** The head referee's striped shirt, a whistle on its red cord. */
  function refShirt(c, { side, back }) {
    c.save();
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.5, 4.2); else c.roundRect(-7, 2.4, 14, 9.1, 4);
    c.clip();
    c.fillStyle = W.ref; c.fillRect(-8, 1, 16, 12);
    for (let i = -6; i < 7; i += 3) box(c, i - 0.55, 1, 1.1, 12, 0, W.refStripe);
    c.fillStyle = down(c, 6, 12, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.18)'); c.fillRect(-8, 6, 16, 6);
    c.restore();
    if (side) { box(c, 0, 1.8, 5, 1.4, 0.6, W.refStripe); return; }
    box(c, -3.4, 2, 6.8, 1.4, 0.6, W.refStripe);
    if (back) return;
    line(c, 'M-2.4 3.2Q0 6.6 2.8 5.6', W.cord, 0.5);
    box(c, 2.4, 5.4, 2.6, 1.4, 0.6, W.whistle); oval(c, 3, 6.8, 0.8, 0.6, W.whistleDark);
  }

  /** The referee's black cap and its peak, turned the way he walks. */
  function refCap(c, { side, back }) {
    if (side) {
      shape(c, 'M-5 3.4Q-5.4 -1.4 .6 -1.6Q5.4 -1.4 5.6 3.4z', W.cap);
      shape(c, 'M3.4 2.6Q7 2.4 8.6 3.6Q7 4.4 3.4 4z', W.capBrim);
      line(c, 'M-4.8 2.6H5.4', W.capPipe, 0.5);
      return;
    }
    shape(c, 'M-5.8 3.6Q-6.2 -1.4 0 -1.6Q6.2 -1.4 5.8 3.6z', W.cap);
    oval(c, 0, -1.3, 0.8, 0.5, W.capBrim);
    line(c, 'M-5.6 2.8Q0 1.8 5.6 2.8', W.capPipe, 0.5);
    if (back) { box(c, -2, 2.8, 4, 1, 0.4, W.capBrim); return; }
    shape(c, 'M-5.4 3.4Q0 2.4 5.4 3.4Q4.8 5.2 0 5.2Q-4.8 5.2 -5.4 3.4z', W.capBrim);
  }

  /** A Goldfish athlete: a headband, a race bib pinned on its jersey. */
  function athlete(c, { side, back }) {
    if (side) {
      c.strokeStyle = W.band; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-5.4, -7.2); c.quadraticCurveTo(0, -9.4, 5.4, -7.6); c.stroke();
      line(c, 'M-.4 -8.4h1.6', W.bandStripe, 1.3);
      line(c, 'M-5.4 -7.2l-1.6 1.6M-5.2 -7l-.8 2', W.band, 0.8);
      box(c, -1.2, 1.6, 3.6, 3.4, 0.4, W.bib); oval(c, 0.6, 3.2, 0.5, 0.6, W.bibInk);
      return;
    }
    c.strokeStyle = W.band; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-5.7, -6.6); c.quadraticCurveTo(0, -9.6, 5.7, -6.6); c.stroke();
    if (back) { oval(c, 0, -7.6, 1.2, 0.9, W.band); line(c, 'M-.4 -7.2l-.8 2.4M.4 -7.2l1 2.2', W.band, 0.8); }
    else line(c, 'M-.8 -8.1h1.6', W.bandStripe, 1.4);
    box(c, -2.4, 1.6, 4.8, 3.6, 0.5, W.bib);
    if (!back) { box(c, -1.4, 2.6, 0.7, 1.6, 0.2, W.bibInk); line(c, 'M.4 2.8q.9 -.4 1 .4q0 .6 -1 1.2h1.1', W.bibInk, 0.45); }
    oval(c, -1.9, 2.1, 0.35, 0.35, W.pin); oval(c, 1.9, 2.1, 0.35, 0.35, W.pin);
  }

  /** A foam finger, pointing up, its grip at (0, 0). */
  function foamFinger(c) {
    c.fillStyle = down(c, -7, 2, W.foam, W.foamDark);
    c.fill(new Path2D('M-1.9 2Q-2.4 -.6 -1.2 -1.6V-6.4Q-1.2 -7.6 0 -7.6Q1.2 -7.6 1.2 -6.4V-1.8Q2.4 -1.2 2.2 2z'));
    line(c, 'M-.4 -6.6V-2.4', 'rgba(255,255,255,0.5)', 0.4);
  }

  /** Willy the fan: a team scarf, a foam finger he waves (it rests on his lap while he sleeps). */
  function fanGear(c, { side, back, seated, carrying, asleep, t }) {
    // The scarf round his neck, one end hanging down his chest.
    const scarf = (x0, wide) => { for (let i = 0; i < 4; i += 1) box(c, x0 + i * wide / 4, -1, wide / 4 + 0.05, 1.5, 0.3, i % 2 ? W.hatB : W.hatA); };
    if (side) scarf(-3, 6); else scarf(-4.2, 8.4);
    if (!back) { const ex = side ? 2.2 : 1.6; box(c, ex - 0.9, 0, 1.8, 4.6, 0.5, W.hatA); box(c, ex - 0.9, 1.4, 1.8, 0.7, 0, W.hatB); box(c, ex - 0.9, 3, 1.8, 0.7, 0, W.hatB); }
    if (carrying) return;
    if (asleep) { at(c, 0, seated ? 5 : 4.6, () => foamFinger(c), { turn: 1.45, scale: 0.85 }); return; }
    const wave = Math.max(0, Math.sin(t / 160)) * 1.1;
    if (back) { at(c, 4.6, 1 - wave, () => foamFinger(c), { scale: 0.9, turn: 0.15 }); return; }
    at(c, side ? 1.4 : 4.8, 5 - wave, () => foamFinger(c), { scale: 0.9, turn: side ? 0.2 : 0.12 });
  }

  /** A striped top hat in the team colours, in place of the paper cone. */
  function topHat(c) {
    oval(c, 0, 0.3, 5.6, 1.4, W.hatBand);
    c.fillStyle = down(c, -9, 0, '#28b3a9', W.hatA); c.fill(new Path2D('M-3.6 0L-3.9 -9Q0 -9.8 3.9 -9L3.6 0z'));
    box(c, -3.8, -6.2, 7.6, 2, 0, W.hatB);
    box(c, -3.7, -1.6, 7.4, 1.4, 0, W.hatBand);
    oval(c, 0, -9.2, 3.9, 0.9, '#2fc2b7');
    box(c, -3.2, -8.6, 0.8, 7, 0.4, 'rgba(255,255,255,0.22)');
  }

  /** After a fall: his foam finger dropped by his feet. */
  function fallenFinger(c, t) {
    at(c, -13.6, 3.6, () => foamFinger(c), { turn: -1.5 + Math.sin(t / 200) * 0.06, scale: 0.85 });
  }

  V.addTheme('stadium', {
    floor, wall, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: medal, glow: '50,110,150',
    wear: {
      goldfish: { over: athlete },
      elephant: { body: refShirt, head: refCap, sleeve: '#d6d6d0' },
      dunce: { body: fanGear, cap: topHat, fallen: fallenFinger },
    },
  });
}());

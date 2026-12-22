// EGM Office room theme « stadium » (Stadium games): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Stadium games: a big multi-sport stadium on a games day. Behind the track, stands packed with
  // a colourful crowd, flags of invented teams flying over them, a results scoreboard, the games'
  // flame burning in a bronze cauldron on its pedestal, and two floodlight towers that light up at
  // night. On the floor, a red tartan track with its lane lines runs around a mown grass infield,
  // a runway crossing it from the athletes' tunnel up to the lead desk. The desks are judges'
  // tables with a timing screen (running while the reviewer works), the chairs bucket seats, the
  // rug the podium, ball racks with javelins in the corners, and the Goldfish train in a pool
  // section with lane ropes. The Elephant is the head referee (striped shirt, cap, whistle), the
  // Goldfish are athletes (headband, race bib over their team jersey), Willy is a fan with a
  // striped top hat, a team scarf and a foam finger.
  const K = {
    sky: '#7fb8e6', skyNight: '#0e1530', star: '#e8ecff',
    stand: '#5a6477', standDark: '#4a5366', standEdge: '#7a8496',
    pole: '#c9ced6', steel: '#8e96a3', steelDark: '#5b636f', housing: '#353b46', bulbOff: '#c9cdd4', bulbLit: '#fff6c8',
    frame: '#59606c', scoreBg: '#161a22', scoreLit: '#f2c94c', scoreText: '#e8e4d8', scoreDim: '#6a5a24',
    flame: '#ff8a2a', flameHot: '#ffe07a', flameRed: '#e0442a',
    bronze: '#b07a3c', bronzeLight: '#d39a52', bronzeDark: '#7a5226', pedestal: '#d8d2c4', pedestalDark: '#a8a294',
    boardA: '#2a5fa8', boardB: '#1f9e8f', boardC: '#e07a3a', boardLine: '#f4f4ee', ledge: '#9aa1ab', ledgeLight: '#c3c8cf',
    tartanA: '#a9503b', tartanB: '#9e4935', tartanDark: '#8a3e2d', lane: '#e9ded3', kerb: '#f6f2ea',
    grassA: '#4f9a4a', grassB: '#46903f', grassLight: '#63ad58', grassDark: '#3c7e36',
    tile: '#e6eef2', tileDark: '#b7c6ce', pool: '#4fb3e0', poolDeep: '#3897c8', poolLight: '#bfe8f8', poolLine: '#24609a',
    ropeA: '#e04848', ropeB: '#f4f4ee', ropeC: '#f2c94c', board: '#e8e2d2',
    table: '#26324a', tableDark: '#1a2335', tableTop: '#e6e3da', tableTopDark: '#c4c0b4',
    screenOn: '#0f2418', digit: '#7cf0a2', digitAlt: '#f2c94c', screenOff: '#2a313a',
    seat: '#c8413a', seatLight: '#e0645c', seatDark: '#962e29',
    mat: '#2b4f8c', matDark: '#1e3a69',
    gold: '#e3b53a', goldLight: '#f6d870', goldDark: '#a8821f',
    silver: '#c3c8cf', silverLight: '#e4e7eb', silverDark: '#8b929c',
    bronzeStep: '#c07a44', bronzeStepLight: '#dc9a62', bronzeStepDark: '#8a5428',
    tunnel: '#14161c', concrete: '#b9b6ad', concreteLight: '#d4d1c8', concreteDark: '#8f8c84',
    rackBack: '#3a3f48', javelin: '#d8dde3', grip: '#3a3f48',
    ball: '#e0702e', ballDark: '#9e4a1c', white: '#f4f4ee', black: '#23242b', volley: '#f2d24c', volleyBlue: '#3a6fb0', tennis: '#c6e34a',
  };
  const CROWD = ['#e5484d', '#f2c94c', '#3aa76d', '#5b7fd6', '#f4f4ee', '#e07a3a', '#9b59c9', '#2ab3b0'];
  const SKIN = ['#f1c9a5', '#c99a72', '#8d5a3b'];
  // Invented team flags: top half, bottom half, the band at the hoist.
  const FLAGS = [['#1fa39a', '#f4f4ee', '#0f5f5a'], ['#7a4fc2', '#f2c94c', '#4d2f85'],
    ['#2f9e5a', '#f08a30', '#1d6b3b'], ['#e07a3a', '#203a6b', '#f2c94c']];

  /** Tartan track around a mown grass infield, lane lines, and a runway down the middle. */
  function stadiumFloor(ctx, w, h, top) {
    for (let y = top; y < h; y += 8) {
      for (let x = 0; x < w; x += 8) {
        const r = hash(x + 5, y + 9);
        rect(ctx, x, y, 8, 8, r % 4 === 0 ? K.tartanB : K.tartanA);
        if (r % 6 === 0) rect(ctx, x + (r % 7), y + ((r >>> 3) % 7), 1, 1, K.tartanDark);
      }
    }
    rect(ctx, 0, top, w, 2, K.tartanDark);
    // The infield: mown stripes, a few tufts, the corners rounded off.
    const gx0 = 19, gx1 = w - 19, gy0 = top + 27, gy1 = h - 21;
    for (let x = gx0; x < gx1; x += 20) rect(ctx, x, gy0, Math.min(20, gx1 - x), gy1 - gy0, ((x - gx0) / 20) % 2 ? K.grassB : K.grassA);
    for (let y = gy0; y < gy1 - 2; y += 8) {
      for (let x = gx0; x < gx1 - 2; x += 8) {
        const r = hash(x + 1, y + 3);
        if (r % 7 === 0) rect(ctx, x + (r % 6), y + ((r >>> 3) % 6), 1, 2, K.grassLight);
        else if (r % 9 === 0) rect(ctx, x + ((r >>> 5) % 6), y + ((r >>> 9) % 6), 2, 1, K.grassDark);
      }
    }
    [4, 2, 1].forEach((cut, k) => {
      rect(ctx, gx0, gy0 + k, cut, 1, K.tartanA); rect(ctx, gx1 - cut, gy0 + k, cut, 1, K.tartanA);
      rect(ctx, gx0, gy1 - 1 - k, cut, 1, K.tartanA); rect(ctx, gx1 - cut, gy1 - 1 - k, cut, 1, K.tartanA);
    });
    // The kerb, then the lane lines around it, 6 pixels apart.
    for (let k = 0; k < 4; k += 1) {
      const x0 = gx0 - 1 - 6 * k, y0 = gy0 - 1 - 6 * k, x1 = gx1 + 6 * k, y1 = gy1 + 6 * k;
      const c = k ? K.lane : K.kerb;
      rect(ctx, Math.max(x0, 0), y0, Math.min(x1, w - 1) - Math.max(x0, 0) + 1, 1, c);
      if (y1 < h) rect(ctx, Math.max(x0, 0), y1, Math.min(x1, w - 1) - Math.max(x0, 0) + 1, 1, c);
      if (x0 >= 0) rect(ctx, x0, y0, 1, Math.min(y1, h) - y0, c);
      if (x1 < w) rect(ctx, x1, y0, 1, Math.min(y1, h) - y0, c);
    }
    rect(ctx, 96, gy0 - 19, 2, 18, K.kerb); // the finish line
    // The runway across the infield, from the tunnel up to the podium, its take-off board.
    const mid = w / 2;
    rect(ctx, mid - 10, gy0, 20, gy1 - gy0, K.tartanA);
    for (let y = gy0; y < gy1; y += 8) if (hash(mid, y) % 3 === 0) rect(ctx, mid - 6 + (hash(y, 7) % 12), y + 3, 1, 1, K.tartanDark);
    rect(ctx, mid - 10, gy0, 1, gy1 - gy0, K.lane); rect(ctx, mid + 9, gy0, 1, gy1 - gy0, K.lane);
    rect(ctx, mid - 9, gy0 + 8, 18, 2, K.kerb);
  }

  /**
   * The stands full of a crowd under the sky, flags flying over them, the scoreboard on the left,
   * the flame in its cauldron on the right, a floodlight tower at each end (lit at night), and the
   * advertising boards (plain colours) along the track.
   */
  function stadiumWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.skyNight, night * 0.45) : c);
    rect(ctx, 0, 0, w, height, night ? mix(K.sky, K.skyNight, night) : K.sky);
    if (night > 0.5) {
      ctx.globalAlpha = (night - 0.5) * 2;
      for (let i = 0; i < 18; i += 1) rect(ctx, hash(i, 71) % w, hash(i, 73) % 7, 1, 1, K.star);
      ctx.globalAlpha = 1;
    }
    // The stands: tiers, then the crowd on each tier (a few empty seats).
    const crowd = CROWD.map(dim), skin = SKIN.map(dim), stand = dim(K.stand), standDark = dim(K.standDark);
    for (let k = 0; k < 6; k += 1) {
      const ty = 8 + k * 4;
      rect(ctx, 0, ty, w, 4, k % 2 ? standDark : stand);
      rect(ctx, 0, ty + 3, w, 1, dim(K.standEdge));
      if (k === 5) continue;
      for (let x = (k % 2) + 1; x < w - 1; x += 3) {
        const r = hash(x, ty);
        if (r % 5 === 0) continue;
        rect(ctx, x, ty, 2, 1, skin[(r >>> 4) % 3]);
        rect(ctx, x, ty + 1, 2, 2, crowd[(r >>> 7) % crowd.length]);
      }
    }
    // Flags of invented teams on their poles over the top tier.
    [20, 32, 44, 116, 126, 186, 196, 206, 262, 274, 286].forEach((px, i) => {
      const [a, b, band] = FLAGS[i % FLAGS.length];
      rect(ctx, px, 0, 1, 10, dim(K.pole));
      rect(ctx, px + 1, 1, 6, 2, dim(a)); rect(ctx, px + 1, 3, 6, 2, dim(b)); rect(ctx, px + 1, 1, 1, 4, dim(band));
    });
    // The scoreboard: a results list (team colour, a name bar, the time), the leader in gold.
    rect(ctx, 70, 20, 2, 12, K.steelDark); rect(ctx, 98, 20, 2, 12, K.steelDark);
    rect(ctx, 62, 1, 46, 20, K.frame); rect(ctx, 64, 3, 42, 16, K.scoreBg);
    for (let row = 0; row < 4; row += 1) {
      const ry = 5 + row * 3, r = hash(row, 17);
      rect(ctx, 66, ry, 2, 2, CROWD[r % CROWD.length]);
      rect(ctx, 70, ry, 10 + (r >>> 3) % 10, 1, row ? K.scoreText : K.scoreLit);
      rect(ctx, 95, ry, 9, 1, row ? K.scoreDim : K.scoreLit); rect(ctx, 98, ry, 1, 1, K.scoreBg); rect(ctx, 101, ry, 1, 1, K.scoreBg);
    }
    // The glow of the flame on the stands, the cauldron on its pedestal, the flame (no wind on a wall).
    rect(ctx, 220, 0, 30, 24, mix(K.stand, K.flame, 0.15 + night * 0.15));
    rect(ctx, 225, 2, 20, 18, mix(K.stand, K.flame, 0.3 + night * 0.2));
    rect(ctx, 228, 29, 14, 3, K.pedestal); rect(ctx, 228, 31, 14, 1, K.pedestalDark);
    rect(ctx, 232, 21, 6, 8, K.pedestal); rect(ctx, 237, 21, 1, 8, K.pedestalDark);
    rect(ctx, 226, 16, 18, 2, K.bronzeLight); rect(ctx, 227, 18, 16, 2, K.bronze); rect(ctx, 229, 20, 12, 1, K.bronzeDark);
    rect(ctx, 229, 10, 12, 6, K.flame); rect(ctx, 231, 7, 8, 3, K.flame); rect(ctx, 233, 4, 4, 3, K.flame); rect(ctx, 234, 2, 2, 2, K.flame);
    rect(ctx, 228, 12, 1, 4, K.flameRed); rect(ctx, 241, 11, 1, 5, K.flameRed); rect(ctx, 237, 3, 1, 3, K.flameRed);
    rect(ctx, 232, 11, 6, 5, K.flameHot); rect(ctx, 234, 7, 2, 4, K.flameHot);
    // The floodlight towers, a bank of lamps on each, switched on at night.
    const bulb = night ? mix(K.bulbOff, K.bulbLit, night) : K.bulbOff;
    for (const px of [9, 309]) {
      rect(ctx, px, 6, 2, height - 12, K.steel); rect(ctx, px + 1, 6, 1, height - 12, K.steelDark);
      rect(ctx, px - 6, 0, 14, 7, K.housing);
      for (let i = 0; i < 4; i += 1) for (let j = 0; j < 2; j += 1) rect(ctx, px - 5 + i * 3, 1 + j * 3, 2, 2, bulb);
      if (night > 0) {
        ctx.globalAlpha = 0.3 * night;
        rect(ctx, px - 10, 0, 22, 10, K.bulbLit);
        ctx.globalAlpha = 1;
      }
    }
    // The boards along the track (no lettering), and the low wall at the foot of the stands.
    const boards = [K.boardA, K.boardB, K.boardC];
    for (let x = 0, i = 0; x < w; x += 24, i += 1) {
      rect(ctx, x, 32, 24, 5, dim(boards[i % 3])); rect(ctx, x, 32, 1, 5, K.housing);
      rect(ctx, x + 4, 34, 16, 1, dim(K.boardLine));
    }
    rect(ctx, 0, 37, w, 3, dim(K.ledge)); rect(ctx, 0, 37, w, 1, dim(K.ledgeLight));
  }

  /** A pool section with lane ropes and a diving board: the Goldfish's home, its surface rippling. */
  function stadiumPool(ctx, x, y, t) {
    rect(ctx, x - 2, y - 1, 44, 23, K.tileDark); rect(ctx, x - 1, y, 42, 21, K.tile);
    for (let i = 2; i < 42; i += 5) rect(ctx, x - 1 + i, y, 1, 2, K.tileDark);
    rect(ctx, x, y + 2, 40, 18, K.pool); rect(ctx, x, y + 14, 40, 6, K.poolDeep);
    rect(ctx, x + 4, y + 11, 32, 1, K.poolLine); rect(ctx, x + 4, y + 10, 1, 3, K.poolLine); rect(ctx, x + 35, y + 10, 1, 3, K.poolLine);
    rect(ctx, x, y + 2, 40, 1, K.poolLight);
    const r = Math.floor(t / 300) % 4;
    rect(ctx, x + 3 + r * 3, y + 4, 4, 1, K.poolLight); rect(ctx, x + 26 - r * 2, y + 17, 5, 1, K.poolLight);
    S.swimmer(ctx, x + 16, y + 9, t);
    // The lane ropes: their floats bob in turn.
    const phase = Math.floor(t / 500) % 2;
    const ropes = [K.ropeA, K.ropeB, K.ropeC, K.ropeB];
    for (const ry of [y + 6, y + 15]) {
      for (let i = 0; i < 40; i += 2) rect(ctx, x + i, ry + ((i / 2 + phase) % 4 === 0 ? -1 : 0), 2, 1, ropes[(i / 2) % 4]);
    }
    // The diving board over the left end, and the ladder on the right.
    rect(ctx, x - 3, y - 2, 2, 4, K.steelDark); rect(ctx, x - 3, y - 2, 12, 1, K.board); rect(ctx, x - 2, y - 1, 10, 1, K.tileDark);
    rect(ctx, x + 35, y, 1, 7, K.steel); rect(ctx, x + 38, y, 1, 7, K.steel);
    for (let k = 2; k < 7; k += 2) rect(ctx, x + 35, y + k, 4, 1, K.steel);
  }

  /** A rack of balls in a corner, two javelins standing in it. */
  function stadiumPlant(ctx, x, y) {
    rect(ctx, x + 2, y, 1, 8, K.javelin); rect(ctx, x + 2, y, 1, 1, K.steelDark); rect(ctx, x + 2, y + 4, 1, 2, K.grip);
    rect(ctx, x + 9, y + 1, 1, 7, K.javelin); rect(ctx, x + 9, y + 1, 1, 1, K.steelDark); rect(ctx, x + 9, y + 5, 1, 2, K.grip);
    rect(ctx, x - 1, y + 6, 14, 14, P.outline); rect(ctx, x, y + 7, 12, 12, K.rackBack);
    rect(ctx, x + 1, y + 8, 4, 4, K.ball); rect(ctx, x + 3, y + 8, 1, 4, K.ballDark); rect(ctx, x + 1, y + 10, 4, 1, K.ballDark);
    rect(ctx, x + 6, y + 9, 5, 3, K.white); rect(ctx, x + 8, y + 10, 1, 1, K.black); rect(ctx, x + 6, y + 9, 1, 1, K.black);
    rect(ctx, x + 1, y + 14, 4, 4, K.volley); rect(ctx, x + 1, y + 15, 4, 1, K.volleyBlue); rect(ctx, x + 3, y + 16, 1, 2, K.volleyBlue);
    rect(ctx, x + 6, y + 16, 2, 2, K.tennis); rect(ctx, x + 9, y + 16, 2, 2, K.tennis);
    rect(ctx, x, y + 12, 12, 1, K.steel); rect(ctx, x, y + 18, 12, 1, K.steel);
    rect(ctx, x, y + 7, 1, 12, K.steel); rect(ctx, x + 11, y + 7, 1, 12, K.steel);
    rect(ctx, x, y + 19, 2, 1, K.black); rect(ctx, x + 10, y + 19, 2, 1, K.black);
  }

  /** The athletes' tunnel: a concrete portal over a dark passage, the track running into it. */
  function stadiumDoor(ctx, x, y) {
    rect(ctx, x - 4, y - 8, 32, 18, K.concrete); rect(ctx, x - 4, y - 8, 32, 1, K.concreteLight);
    rect(ctx, x - 4, y - 6, 32, 2, K.boardB); rect(ctx, x - 4, y - 6, 8, 2, K.boardA); rect(ctx, x + 20, y - 6, 8, 2, K.boardC);
    rect(ctx, x, y - 3, 24, 13, K.tunnel);
    rect(ctx, x + 6, y + 1, 12, 9, K.tartanDark); rect(ctx, x + 6, y + 1, 1, 9, K.lane); rect(ctx, x + 17, y + 1, 1, 9, K.lane);
    rect(ctx, x - 1, y - 3, 1, 13, K.concreteDark); rect(ctx, x + 24, y - 3, 1, 13, K.concreteDark);
  }

  /** A stadium bucket seat behind the seated character. */
  function stadiumChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 5, y - 14, 10, 8, K.seat);
    rect(ctx, x - 5, y - 14, 10, 1, K.seatLight); rect(ctx, x - 5, y - 13, 1, 6, K.seatLight);
    rect(ctx, x - 5, y - 8, 10, 2, K.seatDark);
  }

  /**
   * A judges' table: a white top over a navy skirt with a band in the lens colour, a stopwatch and
   * a score sheet, and the timing screen on the right (the office's monitor), running while the
   * reviewer works.
   */
  function stadiumDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 3, 28, 11, K.table); rect(ctx, x - 14, y + 13, 28, 1, K.tableDark);
    rect(ctx, x - 14, y + 7, 28, 1, K.boardLine); rect(ctx, x - 14, y + 8, 28, 2, accent); rect(ctx, x - 14, y + 10, 28, 1, K.boardLine);
    rect(ctx, x - 14, y, 28, 3, K.tableTop); rect(ctx, x - 14, y + 2, 28, 1, K.tableTopDark);
    // Timing screen: two lines of results, the clock ticking.
    rect(ctx, x + 3, y - 8, 11, 8, K.housing);
    rect(ctx, x + 4, y - 7, 9, 6, lit ? K.screenOn : K.screenOff);
    if (lit) {
      const n = Math.floor(t / 120) % 12;
      rect(ctx, x + 5, y - 6, 3, 1, K.digit); rect(ctx, x + 9, y - 6, 1 + (n % 3), 1, K.digit);
      rect(ctx, x + 5, y - 4, 7 - (n % 4), 1, K.digitAlt);
      if (n % 2) rect(ctx, x + 8, y - 6, 1, 1, K.digitAlt);
    }
    rect(ctx, x + 7, y, 3, 1, K.housing);
    // Stopwatch and score sheet.
    rect(ctx, x - 12, y - 3, 4, 4, P.outline); rect(ctx, x - 11, y - 2, 2, 2, K.white); rect(ctx, x - 11, y - 4, 2, 1, K.steel);
    rect(ctx, x - 6, y, 7, 2, P.paper); rect(ctx, x - 5, y + 1, 4, 1, K.tableTopDark);
  }

  /** The podium in front of the lead desk: silver, gold, bronze, ranked by dots, on a blue mat. */
  function stadiumRug(ctx, x, y, w, h) {
    rect(ctx, x, y + 3, w, h - 3, K.mat); rect(ctx, x, y + h - 1, w, 1, K.matDark);
    const bottom = y + h - 2;
    const steps = [
      [x + 1, 15, y + 7, 2, K.silverLight, K.silver, K.silverDark],
      [x + 32, 15, y + 10, 3, K.bronzeStepLight, K.bronzeStep, K.bronzeStepDark],
      [x + 16, 16, y + 1, 1, K.goldLight, K.gold, K.goldDark],
    ];
    for (const [bx, bw, top, rank, light, face, dark] of steps) {
      rect(ctx, bx - 1, top - 1, bw + 2, bottom - top + 2, P.outline);
      rect(ctx, bx, top, bw, bottom - top - 7, light);
      rect(ctx, bx, bottom - 7, bw, 7, face); rect(ctx, bx, bottom - 7, bw, 1, light); rect(ctx, bx, bottom - 1, bw, 1, dark);
      const dx = bx + Math.floor(bw / 2) - rank;
      for (let i = 0; i < rank; i += 1) rect(ctx, dx + i * 2, bottom - 4, 1, 1, dark);
    }
  }

  /** A stadium spotlight head on a yoke; its lens takes the stage colour. */
  function stadiumLamp(ctx, x, light) {
    rect(ctx, x, 24, 1, 4, K.steelDark);
    rect(ctx, x - 3, 28, 7, 1, K.steel); rect(ctx, x - 3, 28, 1, 4, K.steel); rect(ctx, x + 3, 28, 1, 4, K.steel);
    rect(ctx, x - 2, 29, 5, 6, K.housing);
    rect(ctx, x - 1, 30, 3, 4, light ? light.color : K.bulbOff);
    rect(ctx, x - 2, 35, 5, 1, K.steelDark);
    if (!light) return;
    ctx.globalAlpha = 0.25 * light.strength;
    rect(ctx, x - 6, 36, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength;
    rect(ctx, x - 11, 39, 23, 5, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    ref: '#f2f2ee', refStripe: '#23242b', cap: '#1e1f26', capBrim: '#3a3c46', capPipe: '#e8e8e2',
    whistle: '#c9ced6', whistleDark: '#7e8692', cord: '#d6453c',
    band: '#f7f7f2', bandStripe: '#e23d5b', bib: '#fbfbf6', bibInk: '#2b2233', pin: '#a7afba',
    hatA: '#1fa39a', hatB: '#f7f7f2', hatBand: '#0f5f5a', scarfA: '#1fa39a', scarfB: '#f7f7f2',
    foam: '#f7c531', foamDark: '#c9971b',
  };

  /** The head referee: a striped shirt, a black cap and a whistle on its cord. */
  function refereeElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    const step = stepOf(walk?.moving, t, 200);
    rect(ctx, x - 6, h + 4, 12, 7, V.ref);
    for (let i = -5; i < 6; i += 3) rect(ctx, x + i, h + 4, 1, 7, V.refStripe);
    rect(ctx, x - 3, h + 4, 6, 1, V.refStripe); // the collar
    if (dir !== 'up') {
      rect(ctx, x + 2, h + 5, 1, 2, V.cord); rect(ctx, x + 3, h + 7, 2, 1, V.whistle); rect(ctx, x + 3, h + 8, 1, 1, V.whistleDark);
      // The trunk and tusks stay in front of the shirt.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    // The arms over the shirt: hands on the table when seated, short sleeves when walking.
    if (!walk) { rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade); }
    else {
      rect(ctx, x - 7, h + 5 + step, 2, 4, P.elephantShade); rect(ctx, x + 5, h + 6 - step, 2, 4, P.elephantShade);
      rect(ctx, x - 7, h + 5 + step, 2, 1, V.ref); rect(ctx, x + 5, h + 6 - step, 2, 1, V.ref);
    }
    // The cap and its peak, turned the way it walks.
    rect(ctx, x - 3, h - 10, 6, 1, V.cap); rect(ctx, x - 4, h - 9, 8, 2, V.cap); rect(ctx, x - 4, h - 8, 8, 1, V.capPipe);
    if (dir === 'down') rect(ctx, x - 4, h - 7, 8, 1, V.capBrim);
    else if (dir === 'left') rect(ctx, x - 7, h - 8, 3, 1, V.capBrim);
    else if (dir === 'right') rect(ctx, x + 4, h - 8, 3, 1, V.capBrim);
  }

  /** A Goldfish athlete: a headband, a race bib pinned on the jersey of its lens colour. */
  function athleteGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 4, y - 8, 8, 1, V.band); rect(ctx, x - 1, y - 8, 2, 1, V.bandStripe);
    if (dir === 'up') rect(ctx, x - 1, y - 7, 2, 2, V.band); // the knot at the back
    else if (dir === 'left') { rect(ctx, x + 4, y - 8, 2, 1, V.band); rect(ctx, x + 5, y - 7, 1, 1, V.band); }
    else if (dir === 'right') { rect(ctx, x - 6, y - 8, 2, 1, V.band); rect(ctx, x - 6, y - 7, 1, 1, V.band); }
    rect(ctx, x - 2, y + 2, 4, 3, V.bib);
    rect(ctx, x - 1, y + 3, 1, 1, V.bibInk); rect(ctx, x + 1, y + 3, 1, 1, V.bibInk);
    rect(ctx, x - 2, y + 2, 1, 1, V.pin); rect(ctx, x + 1, y + 2, 1, 1, V.pin);
    ctx.globalAlpha = 1;
  }

  /** Willy the fan: a striped top hat (over his cap), a team scarf, a foam finger he waves. */
  function fanDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    C.dunce(ctx, x, y, dir, walking, seated, t, asleep);
    if (asleep) y += Math.floor(t / 1600) % 2;
    const tilt = asleep ? 1 : Math.round(Math.sin(t / 500));
    for (let i = 0; i < 8; i += 2) rect(ctx, x - 4 + i, y, 2, 1, i % 4 ? V.scarfB : V.scarfA);
    rect(ctx, x + 1, y + 1, 2, 4, V.scarfA); rect(ctx, x + 1, y + 2, 2, 1, V.scarfB); rect(ctx, x + 1, y + 4, 2, 1, V.scarfB);
    rect(ctx, x - 5, y - 10, 10, 2, V.hatBand);
    rect(ctx, x - 3 + tilt, y - 18, 7, 8, V.hatA); rect(ctx, x - 3 + tilt, y - 15, 7, 2, V.hatB);
    rect(ctx, x - 3 + tilt, y - 11, 7, 1, V.hatBand); rect(ctx, x - 3 + tilt, y - 18, 1, 8, V.hatBand);
    if (asleep) { rect(ctx, x - 3, y + 4, 6, 2, V.foam); rect(ctx, x + 3, y + 4, 3, 1, V.foam); rect(ctx, x - 3, y + 5, 6, 1, V.foamDark); return; }
    const wave = Math.floor(t / 250) % 2;
    rect(ctx, x + 4, y - 2 - wave, 4, 4, V.foam); rect(ctx, x + 7, y - 2 - wave, 1, 4, V.foamDark);
    rect(ctx, x + 5, y - 8 - wave, 2, 6, V.foam); rect(ctx, x + 6, y - 8 - wave, 1, 6, V.foamDark);
  }

  /** Willy flat on the track, his top hat rolled off on one side, his foam finger on the other. */
  function fanDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const shirt = '#8fa3bf';
    at(-11, 6, 5, 2, P.pants); at(-11, 8, 5, 1, P.pants); at(-12, 6, 1, 3, P.shoe);
    at(-6, 5, 8, 5, shirt); at(-6, 7, 8, 1, '#7a8fad');
    at(0, 4, 2, 6, V.scarfA); at(0, 6, 2, 1, V.scarfB); at(0, 8, 2, 1, V.scarfB);
    at(2, 4, 7, 6, '#f1c9a5'); at(2, 4, 1, 6, '#d9a982');
    at(5, 5, 1, 1, P.eye); at(7, 7, 1, 1, P.eye); at(7, 5, 1, 1, P.eye); at(5, 7, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    // The top hat on its side, rocking; the foam finger dropped by the feet.
    const rock = Math.round(Math.sin(t / 200)) > 0 ? 1 : 0;
    at(11, 3, 1, 8, V.hatBand);
    at(12, 4 + rock, 7, 6, V.hatA); at(15, 4 + rock, 2, 6, V.hatB); at(18, 4 + rock, 1, 6, V.hatBand);
    at(-19, 7, 5, 3, V.foam); at(-22, 8, 3, 1, V.foam); at(-19, 9, 5, 1, V.foamDark);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Stadium: a gold medal on its ribbon; read, the ribbon greys and the medal turns a dull bronze. */
  function medal(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    const ribA = read ? '#9aa0a8' : '#1f9e8f', ribB = read ? '#80868f' : '#7a4fc2';
    rect(ctx, x + 1, top - 1, 2, 1, ribA); rect(ctx, x + 2, top, 2, 1, ribA);
    rect(ctx, x + 6, top - 1, 2, 1, ribB); rect(ctx, x + 5, top, 2, 1, ribB);
    rect(ctx, x + 2, top + 2, 5, 4, INK); rect(ctx, x + 3, top + 1, 3, 6, INK);
    if (read) {
      rect(ctx, x + 3, top + 2, 3, 4, '#9c8770'); rect(ctx, x + 3, top + 2, 1, 1, '#b4a38e');
      return;
    }
    rect(ctx, x + 3, top + 2, 3, 4, '#f0c23a'); rect(ctx, x + 3, top + 2, 1, 1, '#fff0a8'); rect(ctx, x + 5, top + 4, 1, 1, '#b8891a');
    sparkle(ctx, x, top, t);
  }

  S.addTheme('stadium', {
    floor: stadiumFloor, wall: stadiumWall, aquarium: stadiumPool, plant: stadiumPlant, door: stadiumDoor,
    chair: stadiumChair, desk: stadiumDesk, rug: stadiumRug, lamp: stadiumLamp, night: '#0b1126',
    characters: { elephant: refereeElephant, goldfish: athleteGoldfish, dunce: fanDunce, dunceFallen: fanDunceFallen },
    envelope: medal,
  });
}());

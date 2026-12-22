// EGM Office room theme « cyberpunk » (Cyberpunk): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Cyberpunk: a rooftop hideout over a rain-soaked megacity at dusk. Behind the railing, a
  // skyline of towers with lit windows, neon signs in invented glyphs (magenta, cyan, acid
  // yellow), holographic billboards, cables and string lights between the buildings and a flying
  // car. The floor is a wet metal deck with grates, puddles mirroring the neon, hazard paint and a
  // lit walkway down to a sliding blast door. The desks are hacker terminals (scrolling code, a
  // glowing keyboard, an LED strip in the lens colour), the chairs gamer seats with neon piping,
  // the rug a holo projector pad, glowing bonsai in tech pots in the corners, neon tubes for lamps
  // and the Goldfish live in a glitching holo tank. The Elephant is the fixer (long coat, high
  // collar, red visor), the Goldfish are netrunners (headset, goggles), Willy a street kid with a
  // light-up mohawk on an LED headband.
  const K = {
    sky: ['#1f1640', '#2a1a4e', '#3a1f5a', '#4d2563', '#5e2a66'], skyNight: '#07051a', rain: '#6f6aa8',
    towerFar: '#2c2450', towerA: '#1b1834', towerB: '#221d40', towerEdge: '#3d3670',
    winLit: '#ffd86b', winCyan: '#7ff0ff', winOff: '#2f2a52', winFar: '#b98f5a',
    neonPink: '#ff3fb4', neonPinkDim: '#9a2a7a', neonCyan: '#2ef2ff', neonCyanDim: '#1a8a9a',
    neonYellow: '#e8ff3a', signBox: '#130f24', holo: '#1c6f7f', holoLine: '#2a96a8', holoPink: '#6e1d5c',
    beacon: '#ff3030', car: '#100d1e',
    deckA: '#3d3870', deckB: '#37326a', deckLine: '#2a2552', wet: '#5a54a0',
    grate: '#5a5590', grateDark: '#1e1a3a', puddle: '#2a3a78', puddleLight: '#8fa0e8',
    walk: '#4a4488', walkEdge: '#2e2a5c', chevron: '#6e66b8', hazard: '#f2c81e', hazardDark: '#2a2440',
    metal: '#5c6080', metalDark: '#363a56', metalLight: '#8a8fb0', bezel: '#15131f',
    screen: '#0c1a24', screenOff: '#1f2638', glare: '#3a4560', code: ['#4dff9a', '#2ef2ff', '#ff7ad0'],
    keyboard: '#1b1830', keyOff: '#3a3658', chair: '#2a2540', chairLight: '#3e3860',
    tank: '#1d5f8a', tankEdge: '#123e5c', tankShine: '#7fd8f0', scan: '#3a8ab8', tankFloor: '#18233a', foam: '#c8f4ff', ledOff: '#2a2c40',
    pad: '#1a1730', padGrid: '#2a2a58', tubeOff: '#4a4566', tubeCore: '#ffffff',
    leaf: '#36e89a', leafLight: '#b0ffd8', trunk: '#4a2e3e', door: '#4a4e6e', keypad: '#0e0c18',
  };

  // Invented 3 × 5 glyphs for the neon signs (no real letters or words).
  const GLYPHS = ['111101111001011', '101111101101111', '010111010010111', '110011010110011', '111010111010111', '100111101111001'];
  function glyph(ctx, x, y, g, c, s = 1) {
    for (let i = 0; i < 15; i += 1) if (GLYPHS[g][i] === '1') rect(ctx, x + (i % 3) * s, y + Math.floor(i / 3) * s, s, s, c);
  }

  /** A puddle on the deck, a streak of neon mirrored in it. */
  function puddle(ctx, x, y, w, neon) {
    rect(ctx, x + 2, y, w - 4, 5, K.puddle); rect(ctx, x, y + 1, w, 3, K.puddle);
    rect(ctx, x + 3, y + 1, 1, 3, neon); rect(ctx, x + 5, y + 2, 3, 1, neon);
    rect(ctx, x + w - 5, y + 1, 2, 1, K.puddleLight); rect(ctx, x + w - 7, y + 3, 1, 1, K.puddleLight);
  }

  /** Wet metal deck plates, grates, puddles, hazard paint, a lit walkway down to the door. */
  function cyberFloor(ctx, w, h, top) {
    for (let y = top; y < h; y += 8) {
      const shift = ((y - top) / 8) % 2 ? 8 : 0;
      for (let x = -shift; x < w; x += 16) {
        const r = hash(x + 21, y + 9);
        rect(ctx, x, y, 16, 8, r % 4 === 0 ? K.deckB : K.deckA);
        rect(ctx, x, y + 7, 16, 1, K.deckLine); rect(ctx, x + 15, y, 1, 7, K.deckLine);
        if (r % 3 === 0) rect(ctx, x + 2 + (r >>> 4) % 10, y + 1 + (r >>> 9) % 5, 3, 1, K.wet);
        if (r % 5 === 0) { rect(ctx, x + 2, y + 2, 1, 1, K.metalDark); rect(ctx, x + 13, y + 2, 1, 1, K.metalDark); }
      }
    }
    rect(ctx, 0, top, w, 2, K.deckLine);
    for (const [gx, gy] of [[22, 58], [96, 66], [222, 62], [292, 84], [22, 134], [286, 138]]) {
      rect(ctx, gx, gy, 14, 8, K.grateDark);
      for (let k = 0; k < 3; k += 1) rect(ctx, gx + 1, gy + 1 + k * 2, 12, 1, K.grate);
      rect(ctx, gx, gy, 14, 1, K.metalLight);
    }
    const neons = [K.neonPinkDim, K.neonCyanDim, K.neonPink, K.neonCyan];
    [[12, 92, 18], [80, 140, 16], [236, 96, 20], [296, 122, 14], [62, 176, 16], [118, 170, 14], [204, 176, 16], [250, 158, 14]]
      .forEach(([px, py, pw], i) => puddle(ctx, px, py, pw, neons[i % 4]));
    // Hazard paint on each side of the walkway, by the door.
    for (let row = 0; row < 3; row += 1) {
      for (let k = 0; k < 4; k += 1) {
        rect(ctx, 126 + k * 6 + row, 166 + row, 3, 1, K.hazard); rect(ctx, 129 + k * 6 + row, 166 + row, 3, 1, K.hazardDark);
        rect(ctx, 172 + k * 6 + row, 166 + row, 3, 1, K.hazard); rect(ctx, 175 + k * 6 + row, 166 + row, 3, 1, K.hazardDark);
      }
    }
    // The walkway: LED studs on its edges, chevrons pointing to the door.
    const mid = w / 2;
    rect(ctx, mid - 10, top + 40, 20, h - top - 40, K.walk);
    rect(ctx, mid - 10, top + 40, 1, h - top - 40, K.walkEdge); rect(ctx, mid + 9, top + 40, 1, h - top - 40, K.walkEdge);
    for (let y = top + 42; y < h; y += 6) { rect(ctx, mid - 9, y, 1, 2, K.neonCyan); rect(ctx, mid + 8, y, 1, 2, K.neonCyan); }
    for (let y = top + 50; y < h - 12; y += 20) {
      rect(ctx, mid - 5, y, 3, 1, K.chevron); rect(ctx, mid + 2, y, 3, 1, K.chevron);
      rect(ctx, mid - 3, y + 1, 3, 1, K.chevron); rect(ctx, mid, y + 1, 3, 1, K.chevron); rect(ctx, mid - 1, y + 2, 2, 1, K.chevron);
    }
  }

  /** A cable sagging from (x0, y) to (x1, y); `lights` hangs a bulb every 6 px. */
  function cable(ctx, x0, x1, y, sag, lights = null) {
    const len = x1 - x0;
    for (let k = 0; k <= len; k += 1) {
      const cy = y + Math.round(sag * 4 * (k / len) * (1 - k / len));
      rect(ctx, x0 + k, cy, 1, 1, K.car);
      if (lights && k % 6 === 3) rect(ctx, x0 + k, cy + 1, 1, 1, lights[(k / 6 | 0) % lights.length]);
    }
  }

  /**
   * The skyline from the rooftop: far towers, near towers with lit windows, neon signs, two holo
   * billboards, cables, a flying car, then the railing. Only far towers run behind the aquarium.
   * At night the sky and the towers darken and more windows light up; the neon stays bright.
   */
  function cyberWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.skyNight, night * 0.5) : c);
    K.sky.forEach((c, i) => rect(ctx, 0, i * 8, w, 8, night ? mix(c, K.skyNight, night * 0.65) : c));
    const lit = 3 + Math.round(night * 4);
    // Far towers, the whole width.
    for (let x = 0; x < w;) {
      const r = hash(x, 17);
      const tw = 8 + (r % 8), th = 14 + ((r >>> 4) % 14), top = 36 - th;
      rect(ctx, x, top, tw, height - top, dim(K.towerFar));
      for (let wy = top + 2; wy < 34; wy += 4) for (let wx = x + 1; wx < x + tw - 1; wx += 3) if (hash(wx, wy) % 10 < lit - 2) rect(ctx, wx, wy, 1, 1, K.winFar);
      x += tw + ((r >>> 8) % 3);
    }
    for (let x = 0; x < w; x += 6) {
      const r = hash(x, 71);
      if (r % 2) rect(ctx, x + (r % 5), (r >>> 4) % 30, 1, 3, K.rain);
    }
    // Near towers, their windows.
    for (const [tx, tw, top, c] of [[0, 22, 6, K.towerA], [40, 20, 22, K.towerB], [66, 16, 16, K.towerA], [98, 30, 2, K.towerB],
      [188, 22, 8, K.towerA], [226, 18, 18, K.towerB], [252, 24, 10, K.towerA], [290, 30, 4, K.towerB]]) {
      rect(ctx, tx, top, tw, height - top, dim(c));
      rect(ctx, tx, top, tw, 1, K.towerEdge); rect(ctx, tx, top, 1, height - top, K.towerEdge);
      for (let wy = top + 3; wy < 32; wy += 4) {
        for (let wx = tx + 2; wx < tx + tw - 2; wx += 4) {
          const r = hash(wx, wy + 5);
          rect(ctx, wx, wy, 2, 2, r % 10 < lit ? ((r >>> 5) % 3 ? K.winLit : K.winCyan) : K.winOff);
        }
      }
    }
    // A magenta vertical sign on the first tower.
    rect(ctx, 22, 7, 9, 28, mix(K.sky[2], K.neonPink, 0.3)); rect(ctx, 23, 8, 7, 26, K.signBox);
    [0, 3, 5, 1].forEach((g, i) => glyph(ctx, 25, 10 + i * 6, g, K.neonPink));
    // A holo billboard on the second tower's roof.
    rect(ctx, 42, 18, 1, 4, K.metalDark); rect(ctx, 56, 18, 1, 4, K.metalDark);
    rect(ctx, 35, 4, 28, 15, K.signBox); rect(ctx, 36, 5, 26, 13, K.holo);
    for (let k = 0; k < 6; k += 1) rect(ctx, 36, 6 + k * 2, 26, 1, K.holoLine);
    rect(ctx, 44, 7, 10, 1, K.neonPink); rect(ctx, 42, 8, 2, 7, K.neonPink); rect(ctx, 54, 8, 2, 7, K.neonPink); rect(ctx, 44, 15, 10, 1, K.neonPink);
    rect(ctx, 47, 10, 4, 3, K.neonYellow); rect(ctx, 38, 16, 4, 1, K.neonCyan); rect(ctx, 57, 6, 3, 1, K.neonCyan);
    // A flying car, its headlight beam ahead.
    rect(ctx, 70, 7, 10, 2, K.car); rect(ctx, 73, 5, 4, 2, K.car); rect(ctx, 74, 5, 2, 1, K.winCyan);
    rect(ctx, 70, 7, 1, 1, K.neonPink); rect(ctx, 79, 8, 1, 1, K.neonYellow); rect(ctx, 80, 8, 6, 1, mix(K.sky[1], K.neonYellow, 0.35));
    // An acid yellow sign across the tall tower.
    rect(ctx, 100, 21, 26, 9, mix(K.sky[3], K.neonYellow, 0.25)); rect(ctx, 101, 22, 24, 7, K.signBox);
    [2, 4, 0, 3].forEach((g, i) => glyph(ctx, 103 + i * 6, 23, g, K.neonYellow));
    cable(ctx, 82, 98, 18, 3);
    // A cyan ring sign with a bolt, an antenna and its beacon (right of the aquarium).
    rect(ctx, 190, 9, 14, 13, mix(K.sky[1], K.neonCyan, 0.25));
    rect(ctx, 194, 10, 6, 1, K.neonCyan); rect(ctx, 194, 19, 6, 1, K.neonCyan); rect(ctx, 192, 12, 1, 6, K.neonCyan); rect(ctx, 201, 12, 1, 6, K.neonCyan);
    for (const [cx, cy] of [[193, 11], [200, 11], [193, 18], [200, 18]]) rect(ctx, cx, cy, 1, 1, K.neonCyan);
    rect(ctx, 196, 13, 2, 1, K.neonYellow); rect(ctx, 195, 14, 2, 1, K.neonYellow); rect(ctx, 196, 15, 3, 1, K.neonYellow); rect(ctx, 197, 16, 2, 1, K.neonYellow);
    rect(ctx, 207, 2, 1, 6, K.towerEdge); rect(ctx, 207, 1, 1, 1, K.beacon);
    // String lights between the towers, a second car far away.
    cable(ctx, 210, 252, 12, 6, [K.neonPink, K.neonYellow, K.neonCyan]);
    cable(ctx, 276, 290, 14, 2);
    rect(ctx, 232, 3, 5, 1, K.car); rect(ctx, 232, 3, 1, 1, K.neonPink);
    // A tall magenta holo billboard with one big glyph.
    rect(ctx, 255, 3, 16, 22, K.signBox); rect(ctx, 256, 4, 14, 20, K.holoPink);
    for (let k = 0; k < 10; k += 1) rect(ctx, 256, 5 + k * 2, 14, 1, K.neonPinkDim);
    glyph(ctx, 260, 8, 5, K.neonPink, 2);
    // A water tank on the last tower, a short neon bar at its foot.
    rect(ctx, 300, 0, 10, 4, K.metalDark); rect(ctx, 301, 4, 1, 1, K.metalDark); rect(ctx, 308, 4, 1, 1, K.metalDark);
    rect(ctx, 294, 28, 20, 2, K.neonPink);
    // The rooftop railing and ledge, hazard paint on the ledge.
    rect(ctx, 0, 31, w, 1, K.metalLight);
    for (let x = 4; x < w; x += 12) rect(ctx, x, 31, 1, 5, K.metal);
    rect(ctx, 0, 36, w, 4, K.metalDark); rect(ctx, 0, 36, w, 1, K.metal);
    for (let x = 0; x < w; x += 8) rect(ctx, x, 38, 4, 1, K.hazard);
  }

  /** A cylindrical holo tank: scanlines roll, a glitch band flashes now and then. */
  function cyberTank(ctx, x, y, t) {
    rect(ctx, x + 2, y - 3, 36, 1, K.metal); rect(ctx, x - 1, y - 2, 42, 4, K.metalDark); rect(ctx, x, y + 1, 40, 1, K.neonCyanDim);
    rect(ctx, x, y + 2, 40, 15, K.tank);
    rect(ctx, x, y + 2, 3, 15, K.tankEdge); rect(ctx, x + 37, y + 2, 3, 15, K.tankEdge); rect(ctx, x + 5, y + 3, 1, 11, K.tankShine);
    rect(ctx, x + 3, y + 14, 34, 3, K.tankFloor); rect(ctx, x + 8, y + 14, 3, 1, K.neonCyan); rect(ctx, x + 26, y + 15, 2, 1, K.neonPink);
    rect(ctx, x + 31, y + 8, 1, 6, K.neonPinkDim); rect(ctx, x + 32, y + 10, 1, 4, K.neonPink); rect(ctx, x + 30, y + 11, 1, 3, K.neonPink);
    const off = Math.floor(t / 120) % 3;
    for (let r = y + 2 + off; r < y + 14; r += 3) rect(ctx, x + 3, r, 34, 1, K.scan);
    rect(ctx, x + 10, y + 13 - (Math.floor(t / 150) % 10), 1, 1, K.foam);
    S.swimmer(ctx, x + 16, y + 8, t);
    const beat = Math.floor(t / 233);
    if (beat % 9 === 0) {
      const gy = y + 3 + (hash(beat, 3) % 11);
      ctx.globalAlpha = 0.6;
      rect(ctx, x + 3 + (hash(beat, 5) % 4), gy, 30, 1, K.neonPink); rect(ctx, x + 1, gy + 1, 20, 1, K.neonCyan);
      ctx.globalAlpha = 1;
    }
    // The base, its LED ring chasing.
    rect(ctx, x - 1, y + 17, 42, 5, K.metalDark); rect(ctx, x + 1, y + 18, 38, 1, K.neonCyan);
    for (let i = 0; i < 6; i += 1) rect(ctx, x + 4 + i * 6, y + 20, 2, 1, (i + Math.floor(t / 300)) % 3 === 0 ? K.neonYellow : K.ledOff);
  }

  /** A glowing bonsai with a few pink blossoms, in a tech pot with an LED strip. */
  function cyberPlant(ctx, x, y) {
    rect(ctx, x, y + 12, 12, 8, P.outline);
    rect(ctx, x + 1, y + 13, 10, 6, K.metal); rect(ctx, x + 1, y + 13, 10, 1, K.metalLight);
    rect(ctx, x + 2, y + 16, 8, 1, K.neonCyan); rect(ctx, x + 1, y + 18, 10, 1, K.metalDark);
    rect(ctx, x + 5, y + 8, 2, 5, K.trunk); rect(ctx, x + 4, y + 6, 2, 3, K.trunk); rect(ctx, x + 7, y + 5, 1, 3, K.trunk);
    const clumps = [[1, 4, 5, 3], [6, 2, 5, 3], [3, 1, 4, 2]];
    for (const [a, b, cw, ch] of clumps) rect(ctx, x + a - 1, y + b - 1, cw + 2, ch + 2, P.outline);
    for (const [a, b, cw, ch] of clumps) { rect(ctx, x + a, y + b, cw, ch, K.leaf); rect(ctx, x + a, y + b, cw - 2, 1, K.leafLight); }
    rect(ctx, x + 2, y + 5, 1, 1, K.neonPink); rect(ctx, x + 9, y + 3, 1, 1, K.neonPink); rect(ctx, x + 5, y + 1, 1, 1, K.neonPink);
  }

  /** A sliding blast door: two panels with hazard stripes, a neon lintel and a keypad. */
  function cyberDoor(ctx, x, y) {
    rect(ctx, x - 3, y - 5, 30, 15, K.metalDark); rect(ctx, x - 3, y - 5, 30, 1, K.metalLight);
    rect(ctx, x - 1, y - 4, 26, 1, K.neonCyan);
    rect(ctx, x, y - 2, 24, 12, K.door); rect(ctx, x, y - 2, 24, 1, K.metalLight);
    for (let i = 0; i < 24; i += 4) rect(ctx, x + i, y + 3, 2, 3, K.hazard);
    rect(ctx, x + 11, y - 2, 2, 12, K.metalDark); rect(ctx, x + 3, y, 1, 2, K.metalDark); rect(ctx, x + 20, y, 1, 2, K.metalDark);
    rect(ctx, x + 24, y - 1, 3, 5, K.keypad); rect(ctx, x + 25, y, 1, 1, K.code[0]); rect(ctx, x + 25, y + 2, 1, 1, K.neonPink);
  }

  /** A gamer seat with neon piping, behind the seated character. */
  function cyberChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 5, y - 14, 10, 8, K.chair); rect(ctx, x - 3, y - 14, 6, 2, K.chairLight);
    rect(ctx, x - 5, y - 14, 1, 8, K.neonPink); rect(ctx, x + 4, y - 14, 1, 8, K.neonPink);
    rect(ctx, x - 1, y - 11, 2, 5, K.neonCyanDim);
  }

  /**
   * A hacker terminal seen from the front: the main screen on the right scrolls code while the
   * reviewer works, a small screen on the left shows a level meter, the keyboard glows, and an
   * LED strip in the lens colour runs along the front.
   */
  function cyberDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 2, 28, 12, K.metalDark);
    rect(ctx, x - 14, y, 28, 11, K.metal); rect(ctx, x - 14, y, 28, 1, K.metalLight); rect(ctx, x - 14, y + 10, 28, 1, K.metalDark);
    for (let i = 0; i < 4; i += 1) rect(ctx, x - 12 + i * 3, y + 8, 2, 1, K.metalDark);
    rect(ctx, x - 13, y + 12, 26, 1, accent); rect(ctx, x + 9, y + 7, 3, 2, accent);
    // The keyboard.
    rect(ctx, x - 6, y + 3, 12, 3, K.keyboard);
    for (let i = 0; i < 5; i += 1) rect(ctx, x - 5 + i * 2, y + 4, 1, 1, lit ? (i % 2 ? K.neonCyan : K.neonPink) : K.keyOff);
    if (lit) rect(ctx, x - 6, y + 6, 12, 1, K.neonCyanDim);
    // The main screen.
    rect(ctx, x + 3, y - 9, 11, 9, K.bezel);
    rect(ctx, x + 4, y - 8, 9, 7, lit ? K.screen : K.screenOff);
    if (lit) {
      const scroll = Math.floor(t / 220);
      for (let row = 0; row < 3; row += 1) {
        const r = hash(scroll + row, 7);
        rect(ctx, x + 4 + (r % 2), y - 7 + row * 2, 2 + ((r >>> 3) % 6), 1, K.code[(r >>> 6) % 3]);
      }
      if (Math.floor(t / 400) % 2) rect(ctx, x + 11, y - 3, 1, 1, K.code[0]);
    } else rect(ctx, x + 5, y - 7, 3, 1, K.glare);
    rect(ctx, x + 12, y - 1, 1, 1, lit ? K.code[0] : K.neonPinkDim);
    // The small screen.
    rect(ctx, x - 14, y - 6, 8, 6, K.bezel);
    rect(ctx, x - 13, y - 5, 6, 4, lit ? K.screen : K.screenOff);
    if (lit) for (let i = 0; i < 3; i += 1) { const bar = 1 + hash(i, Math.floor(t / 300)) % 3; rect(ctx, x - 12 + i * 2, y - 1 - bar, 1, bar, K.neonPink); }
  }

  /** A holo projector pad in front of the lead desk: neon rim, projected grid, a lens. */
  function cyberRug(ctx, x, y, w, h) {
    const octagon = (ox, oy, ow, oh, c) => { rect(ctx, ox + 3, oy, ow - 6, oh, c); rect(ctx, ox, oy + 3, ow, oh - 6, c); rect(ctx, ox + 1, oy + 1, ow - 2, oh - 2, c); };
    octagon(x, y, w, h, K.neonCyanDim); octagon(x + 1, y + 1, w - 2, h - 2, K.pad);
    for (let gx = x + 6; gx < x + w - 4; gx += 6) rect(ctx, gx, y + 3, 1, h - 6, K.padGrid);
    for (let gy = y + 5; gy < y + h - 3; gy += 5) rect(ctx, x + 3, gy, w - 6, 1, K.padGrid);
    const cx = x + Math.floor(w / 2), cy = y + Math.floor(h / 2);
    rect(ctx, cx - 8, cy - 5, 16, 1, K.neonPink); rect(ctx, cx - 8, cy + 4, 16, 1, K.neonPink);
    rect(ctx, cx - 9, cy - 4, 1, 8, K.neonPink); rect(ctx, cx + 8, cy - 4, 1, 8, K.neonPink);
    rect(ctx, cx - 2, cy - 1, 4, 2, K.neonCyan); rect(ctx, cx - 1, cy - 1, 1, 1, K.tubeCore);
    for (const [lx, ly] of [[x + 4, y + 2], [x + w - 5, y + 2], [x + 4, y + h - 3], [x + w - 5, y + h - 3]]) rect(ctx, lx, ly, 1, 1, K.neonYellow);
  }

  /** A neon tube on a wire: it takes the stage colour, a white core, and flickers now and then. */
  function cyberLamp(ctx, x, light, t = 0) {
    rect(ctx, x, 24, 1, 6, K.car);
    rect(ctx, x - 6, 30, 13, 1, K.metalDark);
    rect(ctx, x - 6, 31, 13, 3, light ? light.color : K.tubeOff);
    rect(ctx, x - 7, 31, 1, 3, K.metalDark); rect(ctx, x + 7, 31, 1, 3, K.metalDark);
    if (!light) return;
    rect(ctx, x - 4, 32, 9, 1, K.tubeCore);
    const flick = (Math.floor(t / 70) + x) % 53 === 0 ? 0.35 : 1;
    ctx.globalAlpha = 0.28 * light.strength * flick;
    rect(ctx, x - 8, 34, 17, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength * flick;
    rect(ctx, x - 12, 37, 25, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    coat: '#2b2740', collar: '#57507a', shirt: '#1d1a2a', visorFrame: '#14111f', visor: '#ff4d6d', visorOff: '#6a2a3e', chrome: '#c8d0e0',
    headset: '#23202f', led: '#39ff6a', ledDim: '#1f5a32', goggle: '#3a3550', lens: '#9ff6ff', zip: '#d0d4e8',
    band: '#231d33', hairDark: '#5a1f4a', hairTip: '#ffe0f4', stripe: '#ff8a3d', skin: '#f1c9a5', skinShade: '#d9a982',
  };
  const HAIR = [K.neonPink, K.neonCyan, K.neonYellow];

  /** The fixer: a long dark coat with a high collar and neon piping, a red visor over the eyes. */
  function fixerElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    const step = walk?.moving ? Math.floor(t / 200) % 2 : 0;
    const long = walk ? 10 : 8;
    if (dir === 'up') {
      rect(ctx, x - 6, h + 3, 12, long, V.coat); rect(ctx, x - 6, h + 1, 12, 3, V.collar); rect(ctx, x, h + 5, 1, long - 2, K.neonPinkDim);
      rect(ctx, x - 5, h - 4, 10, 1, V.visorFrame); // the visor's strap
    } else {
      rect(ctx, x - 2, h + 4, 4, long - 1, V.shirt);
      rect(ctx, x - 6, h + 3, 4, long, V.coat); rect(ctx, x + 2, h + 3, 4, long, V.coat);
      rect(ctx, x - 3, h + 3, 1, long, K.neonPink); rect(ctx, x + 2, h + 3, 1, long, K.neonPink);
      rect(ctx, x - 7, h, 3, 4, V.collar); rect(ctx, x + 4, h, 3, 4, V.collar);
      // The trunk and tusks stay in front of the coat.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
      rect(ctx, x - 4 + ex, h - 4, 8, 3, V.visorFrame); rect(ctx, x - 3 + ex, h - 3, 6, 1, mode === 'sleep' ? V.visorOff : V.visor);
    }
    // Sleeves over the arms, the hands out of them.
    if (walk) {
      rect(ctx, x - 7, h + 5 + step, 2, 3, V.coat); rect(ctx, x - 7, h + 8 + step, 2, 1, P.elephantShade);
      rect(ctx, x + 5, h + 6 - step, 2, 3, V.coat); rect(ctx, x + 5, h + 9 - step, 2, 1, P.elephantShade);
    } else {
      rect(ctx, x - 7, h + 6 - bob, 3, 2, V.coat); rect(ctx, x - 7, h + 8 - bob, 3, 1, P.elephantShade);
      rect(ctx, x + 4, h + 5 + bob, 3, 2, V.coat); rect(ctx, x + 4, h + 7 + bob, 3, 1, P.elephantShade);
    }
    rect(ctx, x - 4, h - 7, 3, 1, V.chrome); // a chrome implant on the crown
  }

  /** A netrunner Goldfish: headset with a blinking LED, goggles up, a jacket in its lens colour. */
  function netrunnerGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 3, y, 2, 1, V.headset); rect(ctx, x + 1, y, 2, 1, V.headset);
    if (dir !== 'up') rect(ctx, x, y + 2, 1, 5, V.zip);
    rect(ctx, x - 4, y + 6, 8, 1, K.neonCyan);
    rect(ctx, x - 4, y - 10, 8, 1, V.headset); rect(ctx, x - 5, y - 9, 1, 2, V.headset); rect(ctx, x + 4, y - 9, 1, 2, V.headset);
    rect(ctx, x - 6, y - 7, 2, 3, V.headset); rect(ctx, x + 4, y - 7, 2, 3, V.headset);
    rect(ctx, x - 6, y - 6, 1, 1, Math.floor(t / 500) % 2 ? V.led : V.ledDim);
    if (dir === 'up') rect(ctx, x - 4, y - 8, 8, 1, V.goggle);
    else {
      rect(ctx, x - 3, y - 9, 6, 2, V.goggle); rect(ctx, x - 2, y - 9, 2, 1, V.lens); rect(ctx, x + 1, y - 9, 2, 1, V.lens);
      rect(ctx, x - 4, y - 4, 1, 2, V.headset); rect(ctx, x - 3, y - 3, 2, 1, V.headset); // the mic
    }
    ctx.globalAlpha = 1;
  }

  /** Willy, street kid: an LED headband and a light-up mohawk where his paper cone was. */
  function mohawkDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    C.dunce(ctx, x, y, dir, walking, seated, t, asleep);
    if (asleep) y += Math.floor(t / 1600) % 2;
    const tilt = asleep ? 1 : Math.round(Math.sin(t / 500));
    const hue = asleep ? V.hairDark : HAIR[Math.floor(t / 400) % 3];
    rect(ctx, x - 4, y + 3, 8, 1, V.stripe);
    rect(ctx, x - 4, y - 10, 8, 2, V.band);
    rect(ctx, x - 3, y - 9, 1, 1, K.neonCyan); rect(ctx, x + 2, y - 9, 1, 1, K.neonCyan);
    rect(ctx, x - 2 + tilt, y - 13, 4, 3, hue); rect(ctx, x - 1 + tilt, y - 16, 2, 3, hue); rect(ctx, x + tilt, y - 18, 1, 2, hue);
    rect(ctx, x - 2 + tilt, y - 15, 1, 1, hue); rect(ctx, x + 1 + tilt, y - 17, 1, 1, hue);
    rect(ctx, x - 1 + tilt, y - 12, 1, 2, V.hairDark);
    rect(ctx, x + tilt, y - 18, 1, 1, V.hairTip); rect(ctx, x - 2 + tilt, y - 15, 1, 1, V.hairTip);
  }

  /** Willy flat on the deck, his clip-on mohawk knocked off beside him, sputtering. */
  function mohawkDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const shirt = '#8fa3bf';
    at(-11, 6, 5, 2, P.pants); at(-11, 8, 5, 1, P.pants); at(-12, 6, 1, 3, P.shoe);
    at(-6, 5, 8, 5, shirt); at(-6, 7, 8, 1, V.stripe);
    at(2, 4, 7, 6, V.skin); at(2, 4, 1, 6, V.skinShade);
    at(5, 5, 1, 1, P.eye); at(7, 7, 1, 1, P.eye); at(7, 5, 1, 1, P.eye); at(5, 7, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    at(9, 4, 2, 6, V.band); at(10, 5, 1, 1, K.neonCyanDim); at(10, 8, 1, 1, K.neonCyanDim);
    const on = Math.floor(t / 150) % 3 !== 0;
    const c = on ? HAIR[Math.floor(t / 450) % 3] : V.hairDark;
    at(12, 9, 7, 1, V.band); at(12, 7, 2, 2, c); at(14, 5, 2, 4, c); at(16, 6, 1, 3, c); at(17, 8, 1, 1, c);
    if (!on) { at(18, 4, 1, 1, K.neonYellow); at(17, 3, 1, 1, V.hairTip); }
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Cyberpunk: a data chip with a glowing core; read, it goes dark and grey. */
  function dataChip(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    rect(ctx, x, top + 1, 9, 5, INK);
    if (read) {
      rect(ctx, x + 1, top + 2, 7, 3, '#5d5a6b'); rect(ctx, x + 2, top + 3, 4, 1, '#8a8699');
      for (const px of [2, 4, 6]) rect(ctx, x + px, top + 5, 1, 1, '#77737f');
      return;
    }
    rect(ctx, x + 1, top + 2, 7, 3, '#3a2466');
    rect(ctx, x + 2, top + 3, 4, 1, Math.floor(t / 300) % 2 ? '#ff6ad5' : '#ffa8ea');
    rect(ctx, x + 6, top + 2, 2, 1, K.winCyan);
    for (const px of [2, 4, 6]) rect(ctx, x + px, top + 5, 1, 1, '#e8c547');
    sparkle(ctx, x, top, t);
  }

  S.addTheme('cyberpunk', {
    floor: cyberFloor, wall: cyberWall, aquarium: cyberTank, plant: cyberPlant, door: cyberDoor,
    chair: cyberChair, desk: cyberDesk, rug: cyberRug, lamp: cyberLamp, night: '#0a0618',
    characters: { elephant: fixerElephant, goldfish: netrunnerGoldfish, dunce: mohawkDunce, dunceFallen: mohawkDunceFallen },
    envelope: dataChip,
  });
}());

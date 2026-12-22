// EGM Office room theme « steampunk » (Steam workshop): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Steam workshop: an inventor's workshop of the gaslight era. On a red brick wall, brass and
  // copper pipes with valves and pressure gauges, big interlocking gears, a pegboard of tools, gas
  // sconces, and a tall arched window over a city of chimneys with an airship in the sky (by night,
  // stars, lit windows and the airship's lit gondola). Worn floorboards with oil stains and dropped
  // cogs, a brass-edged runner down to a riveted iron door with a porthole and a wheel handle. The
  // desks are oak workbenches with a vice and a brass contraption (a spinning cog, a dial and an
  // amber valve that glow while someone works), the chairs leather-and-brass backs, the rug an
  // oriental carpet with a gear motif, ferns in copper pots in the corners, caged filament bulbs
  // for lamps, and the Goldfish live in a riveted brass tank fed by a bubbling pipe. The Elephant
  // is the master inventor (top hat with goggles, waistcoat and pocket watch), the Goldfish are
  // apprentices (goggles, leather braces), Willy a mechanic boy in a propeller cap.
  const K = {
    brick: '#7a3328', brickDark: '#5f261e', brickLight: '#934539', mortar: '#4a1d18', nightTint: '#0f0b16',
    brass: '#c9a043', brassLight: '#f0d27a', brassDark: '#8a6a22',
    copper: '#b8673a', copperLight: '#e08f5a', copperDark: '#7f4224',
    iron: '#4b4f57', ironDark: '#30333a', ironLight: '#717781', rivet: '#b4b8bf',
    oak: '#7d4e2a', oakTop: '#a06a3a', oakLight: '#bf8a52', oakDark: '#55331a',
    plankA: '#86684c', plankB: '#7a5d43', plankLine: '#57402d', nail: '#3b2c21', shade: '#5d4532',
    oil: '#3a2e26', oilSheen: '#5d6b80',
    runner: '#6a2232', runnerDark: '#4e1824', rugRed: '#7a2534', rugDark: '#561a26', rugTeal: '#2f6f6a', fringe: '#d9c79a',
    sky: ['#a9b9c2', '#c3c5b4', '#d8c9a2', '#e8cf96'], skyNight: '#151428', star: '#fff6d8',
    city: '#6c5a52', cityNight: '#1f1820', smoke: '#9d958c', window: '#ffcf6b',
    airship: '#b8a88a', airshipNight: '#3d3749', gondola: '#5a3d24',
    amber: '#ffb347', amberHot: '#ffe39a', amberOff: '#6b4a2a',
    gaugeFace: '#efe6cf', needle: '#b0281e', valve: '#a8322a',
    water: '#4f9aa0', waterDeep: '#3a7c84', glassTop: '#bfe0dc', foam: '#e3f4f2', steam: '#e6e2da',
    fern: '#4f8a3a', fernDark: '#35652a', fernLight: '#79b25a',
    blueprint: '#3a5f8f', blueprintLine: '#9fc0e8', bulbOff: '#5c564c', filament: '#fff4d0',
  };

  /** A gear on the wall: a disc with eight teeth, a dark rim, spokes and a hub (r ≥ 4). */
  function gear(ctx, cx, cy, r, body, dark, light) {
    for (let k = 0; k < 8; k += 1) {
      const a = (k * Math.PI) / 4;
      rect(ctx, cx + Math.round(Math.cos(a) * (r + 1)) - 1, cy + Math.round(Math.sin(a) * (r + 1)) - 1, 2, 2, body);
    }
    for (let dy = -r; dy < r; dy += 1) {
      const half = Math.round(Math.sqrt(r * r - (dy + 0.5) * (dy + 0.5)));
      rect(ctx, cx - half, cy + dy, 2 * half, 1, body);
    }
    const inner = r - 3;
    if (inner >= 2) {
      for (let dy = -inner; dy < inner; dy += 1) {
        const half = Math.round(Math.sqrt(inner * inner - (dy + 0.5) * (dy + 0.5)));
        rect(ctx, cx - half, cy + dy, 2 * half, 1, dark);
      }
      rect(ctx, cx - 1, cy - inner, 2, 2 * inner, body); rect(ctx, cx - inner, cy - 1, 2 * inner, 2, body);
    }
    rect(ctx, cx - 2, cy - 2, 4, 4, light); rect(ctx, cx - 1, cy - 1, 2, 2, dark);
    rect(ctx, cx - Math.round(r * 0.5), cy - r, Math.round(r * 0.6), 1, light);
  }

  /** A small round pressure gauge (7 × 7) centred on (cx, cy); tip 0, 1 or 2 sets the needle. */
  function gauge(ctx, cx, cy, tip = 1, face = K.gaugeFace) {
    rect(ctx, cx - 2, cy - 3, 5, 7, K.brassDark); rect(ctx, cx - 3, cy - 2, 7, 5, K.brassDark);
    rect(ctx, cx - 2, cy - 2, 5, 5, face); rect(ctx, cx - 2, cy - 3, 3, 1, K.brass);
    rect(ctx, cx + tip - 1, cy - (tip === 1 ? 2 : 1), 1, 1, K.needle); rect(ctx, cx, cy, 1, 1, K.ironDark);
  }

  /** A gas sconce on the wall; its halo grows with the night. */
  function sconce(ctx, x, night) {
    rect(ctx, x - 5, 7, 11, 13, mix(K.brick, K.amber, 0.12 + night * 0.2));
    rect(ctx, x - 3, 9, 7, 9, mix(K.brick, K.amber, 0.25 + night * 0.35));
    rect(ctx, x - 1, 10, 3, 5, K.glassTop); rect(ctx, x, 12, 1, 2, night > 0.3 ? K.amberHot : K.amber);
    rect(ctx, x - 1, 15, 3, 1, K.brass); rect(ctx, x, 16, 1, 3, K.brassDark); rect(ctx, x - 1, 19, 3, 1, K.brass);
  }

  /** Worn floorboards, oil stains and dropped cogs, a brass-edged runner from the rug to the door. */
  function steamFloor(ctx, w, h, top) {
    for (let y = top; y < h; y += 6) {
      const shift = (((y - top) / 6) % 3) * 13;
      for (let x = -shift; x < w; x += 40) {
        const r = hash(x + 50, y + 7);
        rect(ctx, x, y, 40, 6, r % 3 === 0 ? K.plankB : K.plankA);
        rect(ctx, x, y + 5, 40, 1, K.plankLine); rect(ctx, x + 39, y, 1, 5, K.plankLine);
        if (r % 2) { rect(ctx, x + 2, y + 2, 1, 1, K.nail); rect(ctx, x + 37, y + 2, 1, 1, K.nail); }
        if (r % 7 === 0) rect(ctx, x + 8 + (r >>> 4) % 20, y + 2, 6, 1, K.plankB);
      }
    }
    rect(ctx, 0, top, w, 2, K.shade);
    // Oil stains with a bluish sheen, then a few dropped cogs and bolts.
    for (const [ox, oy] of [[22, 92], [286, 120], [96, 168], [238, 82]]) {
      rect(ctx, ox, oy, 7, 3, K.oil); rect(ctx, ox + 1, oy - 1, 5, 5, K.oil); rect(ctx, ox + 2, oy, 2, 1, K.oilSheen);
    }
    for (const [cx, cy] of [[78, 132], [190, 120], [252, 166], [30, 140]]) {
      rect(ctx, cx, cy, 3, 3, K.ironLight); rect(ctx, cx + 1, cy - 1, 1, 5, K.ironLight); rect(ctx, cx - 1, cy + 1, 5, 1, K.ironLight);
      rect(ctx, cx + 1, cy + 1, 1, 1, K.ironDark);
    }
    for (const [bx, by] of [[130, 118], [184, 160], [64, 96]]) rect(ctx, bx, by, 2, 1, K.rivet);
    // The runner.
    const x0 = w / 2 - 12, y0 = top + 38;
    rect(ctx, x0, y0, 24, h - y0, K.runner);
    rect(ctx, x0 + 3, y0, 18, h - y0, K.runnerDark); rect(ctx, x0 + 4, y0, 16, h - y0, K.runner);
    rect(ctx, x0, y0, 1, h - y0, K.brass); rect(ctx, x0 + 23, y0, 1, h - y0, K.brass);
    for (let y = y0 + 4; y < h - 8; y += 12) {
      rect(ctx, x0 + 11, y, 2, 1, K.brass); rect(ctx, x0 + 10, y + 1, 4, 2, K.brass); rect(ctx, x0 + 11, y + 3, 2, 1, K.brass);
      rect(ctx, x0 + 11, y + 1, 2, 2, K.rugTeal);
    }
  }

  /**
   * The brick wall: brass and copper pipes, valves and gauges, gears on the left and the right, a
   * tall arched window over a city of chimneys and an airship, a pegboard of tools, gas sconces,
   * oak wainscot. Night darkens the bricks and the sky, lights the stars and the city.
   */
  function steamWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.nightTint, night * 0.5) : c);
    const brick = dim(K.brick), brickDark = dim(K.brickDark), brickLight = dim(K.brickLight), mortar = dim(K.mortar);
    rect(ctx, 0, 0, w, height, brick);
    for (let y = 0; y < 34; y += 4) {
      rect(ctx, 0, y + 3, w, 1, mortar);
      for (let x = (y / 4) % 2 ? -5 : 0; x < w; x += 10) {
        rect(ctx, x, y, 1, 3, mortar);
        const r = hash(x + 9, y + 21);
        if (r % 4 === 0) rect(ctx, x + 1, y, 9, 3, brickDark);
        else if (r % 7 === 0) rect(ctx, x + 1, y, 9, 1, brickLight);
      }
    }
    // Oak wainscot along the bottom, a brass rail on top.
    rect(ctx, 0, 34, w, height - 34, dim(K.oakDark)); rect(ctx, 0, 34, w, 1, K.brassDark);
    for (let x = 0; x < w; x += 20) rect(ctx, x + 2, 36, 16, 3, dim(K.oak));
    // Pipes: brass along the top, copper along the bottom, flanges, and two risers.
    rect(ctx, 0, 2, w, 3, K.brass); rect(ctx, 0, 2, w, 1, K.brassLight); rect(ctx, 0, 4, w, 1, K.brassDark);
    rect(ctx, 0, 31, w, 2, K.copper); rect(ctx, 0, 31, w, 1, K.copperLight);
    for (let x = 14; x < w; x += 48) { rect(ctx, x, 1, 2, 5, K.brassDark); rect(ctx, x + 20, 30, 2, 4, K.copperDark); }
    rect(ctx, 126, 5, 2, 26, K.copper); rect(ctx, 126, 5, 1, 26, K.copperLight);
    rect(ctx, 186, 5, 2, 26, K.brass); rect(ctx, 187, 5, 1, 26, K.brassDark);
    // A red valve wheel on the left riser, gauges on stubs.
    rect(ctx, 124, 11, 6, 1, K.valve); rect(ctx, 124, 16, 6, 1, K.valve);
    rect(ctx, 123, 12, 1, 4, K.valve); rect(ctx, 130, 12, 1, 4, K.valve); rect(ctx, 124, 13, 6, 2, K.valve);
    rect(ctx, 126, 13, 2, 2, K.brassLight);
    rect(ctx, 128, 22, 3, 1, K.copper); gauge(ctx, 134, 22, 2);
    rect(ctx, 188, 14, 4, 1, K.brass); gauge(ctx, 195, 14, 0);
    rect(ctx, 55, 5, 3, 3, K.copper); rect(ctx, 54, 5, 5, 1, K.copperDark);

    // Gears on the left and on the right, meshing.
    gear(ctx, 24, 18, 10, K.brass, K.brassDark, K.brassLight);
    gear(ctx, 40, 9, 6, K.copper, K.copperDark, K.copperLight);
    gear(ctx, 38, 28, 5, K.iron, K.ironDark, K.ironLight);
    gear(ctx, 284, 17, 9, K.brass, K.brassDark, K.brassLight);
    gear(ctx, 298, 28, 5, K.copper, K.copperDark, K.copperLight);
    gear(ctx, 296, 7, 4, K.iron, K.ironDark, K.ironLight);

    // The arched window: sky, stars, chimneys and their smoke, the airship, the iron frame.
    const WX = 82, WW = 26;
    rect(ctx, WX + 6, 5, WW - 12, 1, K.ironDark); rect(ctx, WX + 3, 6, WW - 6, 1, K.ironDark);
    rect(ctx, WX + 1, 7, WW - 2, 1, K.ironDark); rect(ctx, WX, 8, WW, 23, K.ironDark);
    const sky = K.sky.map((c) => mix(c, K.skyNight, night * 0.92));
    rect(ctx, WX + 7, 7, WW - 14, 1, sky[0]); rect(ctx, WX + 4, 8, WW - 8, 1, sky[0]);
    rect(ctx, WX + 2, 9, WW - 4, 4, sky[0]); rect(ctx, WX + 2, 13, WW - 4, 6, sky[1]);
    rect(ctx, WX + 2, 19, WW - 4, 6, sky[2]); rect(ctx, WX + 2, 25, WW - 4, 5, sky[3]);
    if (night > 0.3) {
      for (let i = 0; i < 9; i += 1) {
        rect(ctx, WX + 3 + (hash(i, 7) % (WW - 6)), 8 + (hash(i, 9) % 9), 1, 1, mix(sky[0], K.star, night));
      }
    }
    const city = mix(K.city, K.cityNight, night);
    for (const [dx, top, bw] of [[2, 23, 5], [7, 20, 4], [11, 24, 6], [17, 21, 5], [21, 25, 3]]) rect(ctx, WX + dx, top, bw, 30 - top, city);
    for (const [dx, top] of [[4, 17], [9, 15], [19, 16]]) {
      rect(ctx, WX + dx, top, 1, 6, city); rect(ctx, WX + dx - 1, top, 3, 1, city);
      rect(ctx, WX + dx + 1, top - 2, 2, 1, mix(K.smoke, K.skyNight, night * 0.6));
      rect(ctx, WX + dx + 2, top - 4, 2, 1, mix(K.smoke, K.skyNight, night * 0.7));
    }
    if (night > 0.3) for (let i = 0; i < 6; i += 1) rect(ctx, WX + 3 + (hash(i, 31) % 20), 22 + (hash(i, 37) % 7), 1, 1, K.window);
    const hull = mix(K.airship, K.airshipNight, night);
    rect(ctx, WX + 16, 11, 7, 1, hull); rect(ctx, WX + 15, 12, 9, 2, hull); rect(ctx, WX + 16, 14, 7, 1, hull);
    rect(ctx, WX + 16, 12, 7, 1, mix(K.brassLight, K.airshipNight, night * 0.7)); rect(ctx, WX + 23, 10, 1, 6, K.gondola);
    rect(ctx, WX + 18, 15, 1, 1, K.gondola); rect(ctx, WX + 21, 15, 1, 1, K.gondola);
    rect(ctx, WX + 17, 16, 6, 1, K.gondola); rect(ctx, WX + 19, 16, 2, 1, night > 0.3 ? K.window : K.oakLight);
    rect(ctx, WX + 12, 7, 2, 23, K.ironDark); rect(ctx, WX + 2, 20, WW - 4, 1, K.ironDark);
    rect(ctx, WX - 2, 30, WW + 4, 2, K.oakTop); rect(ctx, WX - 2, 31, WW + 4, 1, K.oakDark);

    // A pegboard of tools, a blueprint pinned on it.
    rect(ctx, 212, 9, 34, 16, K.oakDark); rect(ctx, 213, 10, 32, 14, K.oak);
    for (let px = 215; px < 244; px += 4) rect(ctx, px, 22, 1, 1, K.oakDark);
    rect(ctx, 216, 11, 3, 2, K.ironLight); rect(ctx, 217, 11, 1, 1, K.oak); rect(ctx, 217, 13, 1, 8, K.ironLight);
    rect(ctx, 222, 11, 5, 2, K.iron); rect(ctx, 224, 13, 1, 8, K.oakLight);
    rect(ctx, 230, 11, 1, 8, K.brass); rect(ctx, 229, 19, 3, 2, K.brass); rect(ctx, 230, 20, 1, 1, K.oak);
    rect(ctx, 235, 11, 1, 5, K.ironLight); rect(ctx, 234, 16, 3, 5, K.valve);
    rect(ctx, 239, 11, 5, 7, K.blueprint); rect(ctx, 240, 13, 3, 1, K.blueprintLine); rect(ctx, 240, 15, 2, 1, K.blueprintLine);
    rect(ctx, 241, 11, 1, 1, K.needle);

    sconce(ctx, 70, night); sconce(ctx, 254, night);
  }

  /** A riveted brass tank, a glass front, a feed pipe bubbling, a gauge and a puff of steam on top. */
  function steamTank(ctx, x, y, t) {
    const puff = Math.floor(t / 250) % 4;
    if (puff < 3) { rect(ctx, x + 30 + (puff % 2), y - 4 - puff, 3, 1, K.steam); rect(ctx, x + 31, y - 3 - puff, 1, 1, K.steam); }
    rect(ctx, x + 30, y - 2, 2, 2, K.copper);
    rect(ctx, x + 2, y - 1, 36, 22, K.brassDark); rect(ctx, x - 1, y + 2, 42, 16, K.brassDark); rect(ctx, x, y, 40, 20, K.brassDark);
    rect(ctx, x + 2, y, 36, 1, K.brass); rect(ctx, x + 2, y + 19, 36, 1, K.brass);
    for (let i = 0; i < 6; i += 1) { rect(ctx, x + 4 + i * 6, y, 1, 1, K.rivet); rect(ctx, x + 4 + i * 6, y + 19, 1, 1, K.rivet); }
    // The water, behind the glass.
    rect(ctx, x + 3, y + 2, 34, 15, K.water); rect(ctx, x + 1, y + 4, 38, 11, K.water);
    rect(ctx, x + 3, y + 2, 34, 2, K.glassTop); rect(ctx, x + 1, y + 4, 38, 1, K.foam);
    rect(ctx, x + 1, y + 13, 38, 2, K.waterDeep); rect(ctx, x + 3, y + 15, 34, 2, K.waterDeep);
    rect(ctx, x + 4, y + 16, 30, 1, K.ironDark); rect(ctx, x + 9, y + 15, 2, 1, K.copperLight); rect(ctx, x + 18, y + 16, 3, 1, K.brass);
    // A small diving helmet at the bottom.
    rect(ctx, x + 24, y + 11, 6, 5, K.brass); rect(ctx, x + 25, y + 10, 4, 1, K.brass);
    rect(ctx, x + 25, y + 12, 3, 2, K.glassTop); rect(ctx, x + 24, y + 15, 6, 1, K.brassDark);
    // The feed pipe on the right, bubbles rising from its mouth.
    rect(ctx, x + 40, y + 12, 4, 2, K.copper); rect(ctx, x + 36, y + 13, 3, 1, K.copperDark);
    const rise = Math.floor(t / 120);
    for (let k = 0; k < 3; k += 1) {
      const by = y + 12 - ((rise + k * 4) % 9);
      if (by >= y + 4) rect(ctx, x + 35 - ((rise + k) % 2), by, 1, 1, K.foam);
    }
    // Cage bars over the glass, then the fish, then the gauge on the corner.
    rect(ctx, x + 13, y + 1, 1, 18, K.brassDark); rect(ctx, x + 26, y + 1, 1, 10, K.brassDark);
    S.swimmer(ctx, x + 14, y + 8, t);
    const tip = [0, 1, 2, 1][Math.floor(t / 400) % 4];
    gauge(ctx, x + 4, y + 1, tip);
  }

  /** A fern in a copper pot with a brass band. */
  function steamPlant(ctx, x, y) {
    rect(ctx, x + 1, y + 11, 10, 9, P.outline);
    rect(ctx, x + 2, y + 12, 8, 7, K.copper); rect(ctx, x + 2, y + 12, 8, 1, K.copperLight);
    rect(ctx, x + 2, y + 15, 8, 1, K.brass); rect(ctx, x + 3, y + 18, 6, 1, K.copperDark);
    rect(ctx, x, y + 10, 12, 2, K.copperDark); rect(ctx, x + 1, y + 10, 10, 1, K.copper);
    rect(ctx, x + 4, y + 1, 4, 9, K.fern); rect(ctx, x + 5, y, 2, 1, K.fernLight);
    rect(ctx, x, y + 5, 4, 2, K.fernDark); rect(ctx, x + 1, y + 3, 3, 2, K.fern); rect(ctx, x, y + 7, 2, 2, K.fernDark);
    rect(ctx, x + 8, y + 4, 4, 2, K.fernDark); rect(ctx, x + 8, y + 2, 3, 2, K.fern); rect(ctx, x + 10, y + 6, 2, 2, K.fernDark);
    rect(ctx, x + 5, y + 2, 1, 6, K.fernLight); rect(ctx, x + 2, y + 4, 1, 1, K.fernLight); rect(ctx, x + 9, y + 3, 1, 1, K.fernLight);
  }

  /** A heavy riveted iron door: a round porthole and a wheel handle. */
  function steamDoor(ctx, x, y) {
    rect(ctx, x - 3, y - 3, 30, 13, K.ironDark);
    rect(ctx, x, y, 24, 10, K.iron); rect(ctx, x, y, 24, 1, K.ironLight);
    for (let i = 0; i < 6; i += 1) rect(ctx, x + 2 + i * 4, y + 1, 1, 1, K.rivet);
    rect(ctx, x - 1, y + 2, 2, 2, K.ironLight); rect(ctx, x - 1, y + 7, 2, 2, K.ironLight);
    rect(ctx, x + 6, y + 2, 4, 7, K.brass); rect(ctx, x + 5, y + 3, 6, 5, K.brass);
    rect(ctx, x + 7, y + 3, 2, 5, K.water); rect(ctx, x + 6, y + 4, 4, 3, K.water); rect(ctx, x + 7, y + 4, 1, 1, K.foam);
    rect(ctx, x + 17, y + 3, 3, 1, K.valve); rect(ctx, x + 17, y + 7, 3, 1, K.valve);
    rect(ctx, x + 16, y + 4, 1, 3, K.valve); rect(ctx, x + 20, y + 4, 1, 3, K.valve);
    rect(ctx, x + 18, y + 4, 1, 3, K.brassDark); rect(ctx, x + 17, y + 5, 3, 1, K.brassDark); rect(ctx, x + 18, y + 5, 1, 1, K.brassLight);
  }

  /** A buttoned leather chair back with a brass rail, behind the seated character. */
  function steamChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 5, y - 14, 10, 8, V.leather);
    rect(ctx, x - 5, y - 14, 10, 1, K.brass); rect(ctx, x - 5, y - 7, 10, 1, V.leatherDark);
    for (const [bx, by] of [[-3, -12], [1, -12], [-1, -10], [-3, -8], [1, -8]]) rect(ctx, x + bx, y + by, 1, 1, K.brassLight);
  }

  /**
   * An oak workbench seen from the front: a vice on the left, an enamel nameplate in the lens colour
   * on the apron, and on the right a brass contraption (the office's monitor): its cog spins, its
   * dial swings and its amber valve glows while someone works; off, all is still and dull.
   */
  function steamDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 13, y + 3, 3, 11, K.oakDark); rect(ctx, x + 10, y + 3, 3, 11, K.oakDark);
    rect(ctx, x - 14, y + 2, 28, 9, K.oak); rect(ctx, x - 12, y + 12, 24, 1, K.oakDark);
    rect(ctx, x - 14, y + 2, 28, 1, K.brass); rect(ctx, x - 14, y + 10, 28, 1, K.brassDark);
    rect(ctx, x - 10, y + 6, 2, 1, K.brassLight); rect(ctx, x + 8, y + 6, 2, 1, K.brassLight);
    rect(ctx, x - 5, y + 4, 10, 5, K.brassDark); rect(ctx, x - 4, y + 5, 8, 3, accent); rect(ctx, x - 3, y + 6, 6, 1, P.paper);
    rect(ctx, x - 15, y - 1, 30, 3, K.oakTop); rect(ctx, x - 15, y - 1, 30, 1, K.oakLight); rect(ctx, x - 15, y + 1, 30, 1, K.oakDark);
    // The vice and a spanner lying on the top.
    rect(ctx, x - 13, y - 2, 6, 1, K.ironDark); rect(ctx, x - 13, y - 4, 2, 2, K.ironLight); rect(ctx, x - 9, y - 4, 2, 2, K.ironLight);
    rect(ctx, x - 14, y - 3, 1, 1, K.iron);
    rect(ctx, x - 4, y - 2, 5, 1, K.ironLight); rect(ctx, x - 5, y - 2, 1, 1, K.iron);
    // The contraption.
    const tick = Math.floor(t / 150);
    rect(ctx, x + 3, y - 7, 11, 6, lit ? K.brass : K.brassDark);
    rect(ctx, x + 3, y - 7, 11, 1, lit ? K.brassLight : K.brass); rect(ctx, x + 3, y - 2, 11, 1, K.ironDark);
    rect(ctx, x + 4, y - 1, 2, 1, K.iron); rect(ctx, x + 11, y - 1, 2, 1, K.iron);
    rect(ctx, x + 4, y - 6, 4, 4, lit ? K.copper : K.copperDark);
    if (lit && tick % 2) {
      for (const [dx, dy] of [[3, -7], [8, -7], [3, -2], [8, -2]]) rect(ctx, x + dx, y + dy, 1, 1, K.copperLight);
    } else {
      rect(ctx, x + 5, y - 7, 2, 1, K.copperDark); rect(ctx, x + 5, y - 2, 2, 1, K.copperDark);
      rect(ctx, x + 3, y - 5, 1, 2, K.copperDark); rect(ctx, x + 8, y - 5, 1, 2, K.copperDark);
    }
    rect(ctx, x + 5, y - 5, 2, 2, K.ironDark);
    rect(ctx, x + 9, y - 6, 4, 4, K.ironDark);
    rect(ctx, x + 10, y - 5, 2, 2, lit ? (tick % 3 ? K.amber : K.amberHot) : K.amberOff);
    // The dial and the chimney on top, puffing while lit.
    rect(ctx, x + 4, y - 11, 5, 4, K.brassDark); rect(ctx, x + 5, y - 10, 3, 2, lit ? K.gaugeFace : mix(K.gaugeFace, K.iron, 0.5));
    rect(ctx, x + (lit ? 5 + (Math.floor(t / 300) % 3) : 5), y - 10, 1, 1, K.needle);
    rect(ctx, x + 11, y - 10, 2, 3, K.copper);
    if (lit) {
      const s = Math.floor(t / 250) % 3;
      rect(ctx, x + 11 + (s === 1 ? 1 : 0), y - 12 - s, 2, 1, K.steam);
    }
  }

  /** An oriental carpet with a gear motif, a brass border and fringes. */
  function steamRug(ctx, x, y, w, h) {
    for (let i = 1; i < h - 1; i += 2) { rect(ctx, x - 1, y + i, 1, 1, K.fringe); rect(ctx, x + w, y + i, 1, 1, K.fringe); }
    rect(ctx, x, y, w, h, K.brass);
    rect(ctx, x + 1, y + 1, w - 2, h - 2, K.rugDark); rect(ctx, x + 3, y + 3, w - 6, h - 6, K.rugRed);
    for (let i = 4; i < w - 4; i += 4) { rect(ctx, x + i, y + 2, 2, 1, K.rugTeal); rect(ctx, x + i, y + h - 3, 2, 1, K.rugTeal); }
    for (const [cx, cy] of [[x + 6, y + 6], [x + w - 7, y + 6], [x + 6, y + h - 7], [x + w - 7, y + h - 7]]) {
      rect(ctx, cx, cy, 2, 2, K.brass); rect(ctx, cx - 1, cy, 1, 1, K.brass); rect(ctx, cx + 2, cy + 1, 1, 1, K.brass);
    }
    gear(ctx, x + w / 2, y + h / 2, 7, K.brass, K.rugTeal, K.brassLight);
  }

  /** A caged filament bulb on a brass pipe; it takes the stage colour and flickers softly. */
  function steamLamp(ctx, x, light, t = 0) {
    rect(ctx, x, 24, 1, 5, K.brassDark); rect(ctx, x - 1, 28, 3, 2, K.brass);
    rect(ctx, x - 2, 30, 5, 6, light ? light.color : K.bulbOff);
    rect(ctx, x - 1, 36, 3, 1, light ? light.color : K.bulbOff);
    rect(ctx, x, 31, 1, 3, light ? K.filament : K.oakDark);
    rect(ctx, x - 3, 30, 1, 6, K.iron); rect(ctx, x + 3, 30, 1, 6, K.iron); rect(ctx, x - 2, 33, 5, 1, K.iron);
    rect(ctx, x - 2, 36, 1, 1, K.iron); rect(ctx, x + 2, 36, 1, 1, K.iron); rect(ctx, x, 37, 1, 1, K.iron);
    if (!light) return;
    const flick = 0.85 + 0.15 * Math.sin(t / 110 + x * 0.7);
    ctx.globalAlpha = 0.25 * light.strength * flick;
    rect(ctx, x - 6, 37, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength * flick;
    rect(ctx, x - 10, 40, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    hat: '#2a2228', hatLight: '#4a3f48', band: '#6b3a24', lens: '#7fd0d6',
    waist: '#5b2a4a', waistDark: '#3f1c33', chain: '#f0d27a',
    leather: '#6b3a24', leatherDark: '#4a2616',
    cap: '#5b4a3a', capDark: '#3e3228', blade: '#c23a2e', scarf: '#2f6f6a',
  };

  /** The master inventor: top hat with brass goggles on its band, a waistcoat and a pocket watch. */
  function inventorElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    if (dir === 'up') {
      rect(ctx, x - 5, h + 4, 10, 7, V.waist); rect(ctx, x - 2, h + 7, 4, 1, V.waistDark); rect(ctx, x - 1, h + 7, 2, 1, K.brass);
    } else {
      rect(ctx, x - 5, h + 4, 3, 7, V.waist); rect(ctx, x + 2, h + 4, 3, 7, V.waist);
      rect(ctx, x - 3, h + 5, 1, 1, K.brass); rect(ctx, x - 3, h + 8, 1, 1, K.brass);
      // The watch chain across the front, the watch in the right pocket.
      rect(ctx, x - 2, h + 7, 1, 1, V.chain); rect(ctx, x - 1, h + 8, 3, 1, V.chain); rect(ctx, x + 2, h + 7, 1, 1, V.chain);
      rect(ctx, x + 3, h + 8, 2, 2, V.chain); rect(ctx, x + 3, h + 8, 1, 1, K.gaugeFace);
      // The trunk and tusks stay in front of the waistcoat.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    // Seated, the hands rest on the desk, over the waistcoat.
    if (!walk) { rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade); }
    // The top hat, its band and the goggles.
    rect(ctx, x - 4, h - 16, 8, 8, V.hat); rect(ctx, x - 4, h - 16, 8, 1, V.hatLight);
    rect(ctx, x - 6, h - 8, 12, 1, V.hat); rect(ctx, x - 4, h - 11, 8, 2, V.band);
    if (dir !== 'up') {
      const gx = Math.sign(ex);
      rect(ctx, x - 4 + gx, h - 12, 3, 3, K.brass); rect(ctx, x + 1 + gx, h - 12, 3, 3, K.brass);
      rect(ctx, x - 3 + gx, h - 11, 1, 1, V.lens); rect(ctx, x + 2 + gx, h - 11, 1, 1, V.lens);
    }
  }

  /** An apprentice: goggles up on the forehead, leather braces and belt over the lens-colour shirt. */
  function apprenticeGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 3, y, 1, 5, V.leather); rect(ctx, x + 2, y, 1, 5, V.leather);
    rect(ctx, x - 4, y + 5, 8, 1, V.leatherDark); rect(ctx, x - 1, y + 5, 2, 1, K.brass);
    rect(ctx, x - 4, y - 8, 8, 1, V.leatherDark);
    if (dir !== 'up') {
      const gx = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      rect(ctx, x - 3 + gx, y - 9, 3, 2, K.brass); rect(ctx, x + gx, y - 9, 3, 2, K.brass);
      rect(ctx, x - 2 + gx, y - 9, 1, 1, V.lens); rect(ctx, x + 1 + gx, y - 9, 1, 1, V.lens);
    } else rect(ctx, x - 1, y - 8, 2, 1, K.brass);
    ctx.globalAlpha = 1;
  }

  /** Willy the mechanic boy: a leather cap with goggles and a little propeller, in place of his cone. */
  function mechanicDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    C.dunce(ctx, x, y, dir, walking, seated, t, asleep);
    if (asleep) y += Math.floor(t / 1600) % 2;
    rect(ctx, x - 3, y, 6, 1, V.scarf);
    if (dir === 'down') rect(ctx, x + 2, y - 3, 1, 1, K.ironDark); // a smudge of soot
    rect(ctx, x - 4, y - 13, 8, 5, V.cap); rect(ctx, x - 3, y - 16, 6, 3, V.cap); rect(ctx, x - 2, y - 16, 2, 1, K.oakLight);
    rect(ctx, x - 4, y - 11, 8, 1, V.leatherDark);
    if (dir === 'down') {
      rect(ctx, x - 5, y - 9, 10, 1, V.capDark);
      rect(ctx, x - 3, y - 12, 3, 2, K.brass); rect(ctx, x + 1, y - 12, 3, 2, K.brass);
      rect(ctx, x - 2, y - 12, 1, 1, V.lens); rect(ctx, x + 2, y - 12, 1, 1, V.lens);
    } else if (dir === 'left') rect(ctx, x - 6, y - 9, 6, 1, V.capDark);
    else if (dir === 'right') rect(ctx, x, y - 9, 6, 1, V.capDark);
    rect(ctx, x - 1, y - 18, 3, 2, K.brass);
    const spin = asleep ? 0 : Math.floor(t / 110) % 2;
    if (spin) rect(ctx, x - 1, y - 19, 3, 1, V.blade);
    else { rect(ctx, x - 4, y - 19, 4, 1, V.blade); rect(ctx, x + 1, y - 19, 4, 1, K.brassLight); }
  }

  /** Willy flat on the floorboards, his propeller cap rolled off and rocking, a cog rolling away. */
  function mechanicDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const shirt = '#8fa3bf';
    at(-11, 6, 5, 2, P.pants); at(-11, 8, 5, 1, P.pants); at(-12, 6, 1, 3, P.shoe);
    at(-6, 5, 8, 5, shirt); at(-6, 7, 8, 1, '#7a8fad'); at(0, 5, 1, 5, V.scarf);
    at(2, 4, 7, 6, '#f1c9a5'); at(2, 4, 1, 6, '#d9a982'); at(9, 5, 1, 4, V.capDark);
    at(5, 5, 1, 1, P.eye); at(7, 7, 1, 1, P.eye); at(7, 5, 1, 1, P.eye); at(5, 7, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    // The cap on its side, rocking, its propeller askew.
    const rock = Math.round(Math.sin(t / 200));
    at(11, 7, 5, 3, V.cap); at(12, 6 + (rock > 0 ? 1 : 0), 3, 1, V.cap); at(11, 10, 6, 1, V.capDark);
    at(16, 8, 1, 1, K.brass); at(17, 7 - rock, 1, 3, V.blade);
    // A cog rolling to and fro on the boards.
    const roll = [0, 1, 2, 3, 4, 3, 2, 1][Math.floor(t / 220) % 8];
    const cx = 20 + roll;
    at(cx, 8, 3, 3, K.ironLight); at(cx + 1, 9, 1, 1, K.ironDark);
    if (roll % 2) { at(cx + 1, 7, 1, 1, K.ironLight); at(cx + 1, 11, 1, 1, K.ironLight); at(cx - 1, 9, 1, 1, K.ironLight); at(cx + 3, 9, 1, 1, K.ironLight); }
    else { at(cx - 1, 7, 1, 1, K.ironLight); at(cx + 3, 7, 1, 1, K.ironLight); at(cx - 1, 11, 1, 1, K.ironLight); at(cx + 3, 11, 1, 1, K.ironLight); }
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Steam workshop: a brass pneumatic-tube capsule; read, it lies open and greyed, its slip out. */
  function messageCapsule(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x + 1, top - 2, 4, 4, INK); rect(ctx, x + 2, top - 1, 2, 2, '#e2dccb');
      rect(ctx, x, top + 2, 6, 4, INK); rect(ctx, x + 1, top + 3, 4, 2, '#b5ab94'); rect(ctx, x + 1, top + 3, 4, 1, '#cfc6b0');
      rect(ctx, x + 7, top + 3, 2, 3, INK); rect(ctx, x + 7, top + 4, 1, 1, '#8a8170');
      return;
    }
    rect(ctx, x, top + 1, 9, 5, INK);
    rect(ctx, x + 1, top + 2, 7, 3, K.brass); rect(ctx, x + 1, top + 2, 7, 1, K.brassLight);
    rect(ctx, x + 1, top + 2, 1, 3, K.copper); rect(ctx, x + 7, top + 2, 1, 3, K.copper);
    rect(ctx, x + 4, top + 2, 1, 3, V.scarf); rect(ctx, x + 2, top + 4, 2, 1, K.brassDark);
    sparkle(ctx, x, top, t);
  }

  S.addTheme('steampunk', {
    floor: steamFloor, wall: steamWall, aquarium: steamTank, plant: steamPlant, door: steamDoor,
    chair: steamChair, desk: steamDesk, rug: steamRug, lamp: steamLamp, night: '#0f0b16',
    characters: { elephant: inventorElephant, goldfish: apprenticeGoldfish, dunce: mechanicDunce, dunceFallen: mechanicDunceFallen },
    envelope: messageCapsule,
  });
}());

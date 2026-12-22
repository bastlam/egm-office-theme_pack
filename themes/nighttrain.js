// EGM Office room theme « nighttrain » (Night train): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const { hash, headY, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Night train: the restaurant car of an old sleeper train on a long journey. The car's side is
  // polished wood panelling with marquetry, brass luggage racks loaded with suitcases, and a row of
  // windows on the countryside at dusk (fields, hills, telegraph poles, a village with its spire, a
  // small station, the sun going down); at night a dark blue sky with stars and a moon, lit windows
  // of distant houses and the station's lamps. Blinds are half drawn on two windows. A patterned
  // red corridor carpet with a green runner down the aisle to the sliding door of the next car.
  // The desks are dining tables with a white tablecloth, a pleated-shade lamp that glows while
  // someone works and a steaming teacup; velvet armchairs with lace covers, a navy rug between the
  // banquettes, stacks of suitcases in the corners, fringed brass sconces swaying with the train,
  // and the Goldfish live in a glass tank on a brass bracket whose water tilts as the car rocks.
  // The Elephant is the conductor (peaked cap, navy uniform, brass buttons, ticket punch), the
  // Goldfish are passengers (cloche hat or travel cap, a scarf), Willy is the porter in a pillbox.
  const K = {
    wood: '#6e3a20', woodDark: '#4a2414', woodLight: '#8c5230', woodGrain: '#62331c', inlay: '#c89a62', inlayDark: '#3a1c10',
    ceiling: '#e6dcc4', ceilingShade: '#b9ab8c', nightTint: '#0b0d1f',
    brass: '#d4a64a', brassLight: '#f3d78c', brassDark: '#8e6a26',
    sky: ['#4b4a7c', '#8a5e8c', '#d98a6c', '#f1b46c'], skyNight: ['#0c1230', '#111a3c', '#172348', '#1d2b55'],
    star: '#f4f0d0', moon: '#f6eebd', sun: '#ffcf5a',
    hill: '#6b5a80', hillNight: '#18203a', fieldA: '#5b7848', fieldB: '#8f7c44', hedge: '#3f5a36', fieldNight: '#121a28',
    village: '#4a3a50', villageNight: '#0d1122', roof: '#7a3c3c', winDim: '#8a6a4a', winLit: '#ffd77a',
    pole: '#3a2a28', wire: '#4a3a40', station: '#5a4a4c', platform: '#8a8078',
    blind: '#d9c9a0', blindDark: '#b39f74',
    carpet: '#7c3236', carpetDark: '#68282d', carpetEdge: '#4e1c20',
    runner: '#3d6a4e', runnerDark: '#2f5540', runnerEdge: '#c9a55a',
    cloth: '#f4f0e6', clothShade: '#d6cdbb', clothHem: '#b8ad98', tableLeg: '#3a2416',
    china: '#fbfaf4', tea: '#9a5a2a', steam: '#e4e0dc',
    shadeGreen: '#3f7a4a', shadeLit: '#9ed48a', shadeOff: '#2c4a32', bulb: '#fff3c0',
    velvet: '#8e2038', velvetLight: '#b03a52', velvetDark: '#5e1224', lace: '#efe8d8',
    rugNavy: '#24315e', rugMid: '#33467e', rugGold: '#d0a24e', rugRed: '#a83a3a', rugFringe: '#e8dcbc',
    leather: '#7a4a28', leatherDark: '#54301a', tan: '#b88a52', tanDark: '#8a6236', hatbox: '#3f8a8a', hatboxDark: '#2a6464',
    labelA: '#e05a4a', labelB: '#f0d060', labelC: '#6fa8dc',
    water: '#4f9ab4', waterDeep: '#36788f', foam: '#d8f0f4', air: '#b7d4d6', gravel: '#9a8a6a', weed: '#4f9a5a',
    corridor: '#ffd894', corridorDim: '#d8a860',
    fringe: '#e0c070', lampOff: '#6a4a52',
  };

  /** Colour c, darkened toward the night (0..1). */
  const dim = (c, night) => (night ? mix(c, K.nightTint, night * 0.45) : c);

  // The six windows of the car (x of the glass, 30 wide, y 12–28); none behind the aquarium.
  const WINDOWS = [10, 50, 90, 196, 236, 276];
  const WIN_W = 30;

  /** The countryside seen through one window at x0, day (dusk) to night. */
  function view(ctx, idx, x0, night) {
    const n = (day, dark) => (night ? mix(day, dark, night) : day);
    const bands = [[12, 4], [16, 4], [20, 3], [23, 6]];
    bands.forEach(([y, h], i) => rect(ctx, x0, y, WIN_W, h, n(K.sky[i], K.skyNight[i])));
    if (night > 0.2) {
      for (let k = 0; k < 5; k += 1) {
        const r = hash(x0 + k * 7, 3);
        rect(ctx, x0 + (r % WIN_W), 12 + ((r >>> 4) % 9), 1, 1, mix(K.sky[0], K.star, night));
      }
    }
    if (idx === 5 && night < 0.5) {
      // The sun going down behind the hills.
      const sun = mix(K.sun, K.sky[2], night * 2);
      rect(ctx, x0 + 10, 18, 5, 4, sun); rect(ctx, x0 + 11, 17, 3, 1, sun);
    }
    if (idx === 0 && night > 0.3) {
      const moon = mix(K.skyNight[0], K.moon, night);
      rect(ctx, x0 + 21, 13, 3, 4, moon); rect(ctx, x0 + 20, 14, 1, 2, moon); rect(ctx, x0 + 24, 14, 1, 2, moon);
    }
    // Rolling hills, then the fields with their hedges.
    const hill = n(K.hill, K.hillNight);
    for (let i = 0; i < WIN_W; i += 1) {
      const xx = x0 + i;
      const hh = 4 + Math.round(2 * Math.sin(xx / 14) + 1.4 * Math.sin(xx / 5.7));
      rect(ctx, xx, 24 - hh, 1, hh, hill);
    }
    rect(ctx, x0, 24, WIN_W, 5, n(K.fieldA, K.fieldNight));
    const fieldB = n(K.fieldB, K.fieldNight), hedge = n(K.hedge, K.fieldNight);
    for (let i = 0; i < WIN_W; i += 6) {
      const r = hash(x0 + i, 9);
      if (r % 2) rect(ctx, x0 + i, 25, Math.min(6, WIN_W - i), 2, fieldB);
      rect(ctx, x0 + i, 27, Math.min(3, WIN_W - i), 1, hedge);
    }
    rect(ctx, x0, 24, WIN_W, 1, hedge);
    const lit = mix(K.winDim, K.winLit, 0.35 + 0.65 * night);
    if (idx === 2) {
      // A village and its church spire.
      const v = n(K.village, K.villageNight), roof = n(K.roof, K.villageNight);
      rect(ctx, x0 + 3, 21, 6, 4, v); rect(ctx, x0 + 2, 20, 8, 1, roof);
      rect(ctx, x0 + 11, 22, 5, 3, v); rect(ctx, x0 + 10, 21, 7, 1, roof);
      rect(ctx, x0 + 18, 17, 3, 8, v); rect(ctx, x0 + 19, 12, 1, 5, v); rect(ctx, x0 + 18, 16, 3, 1, v);
      rect(ctx, x0 + 21, 20, 6, 5, v); rect(ctx, x0 + 21, 19, 6, 1, roof);
      for (const [lx, ly] of [[5, 22], [13, 23], [19, 19], [23, 22], [25, 22]]) rect(ctx, x0 + lx, ly, 1, 1, lit);
    }
    if (idx === 4) {
      // A small station: its canopy, the platform and three lamps.
      const st = n(K.station, K.villageNight);
      rect(ctx, x0 + 4, 20, 22, 1, n(K.roof, K.villageNight));
      rect(ctx, x0 + 6, 21, 1, 3, st); rect(ctx, x0 + 23, 21, 1, 3, st);
      rect(ctx, x0 + 10, 21, 9, 3, st); rect(ctx, x0 + 12, 22, 2, 1, lit); rect(ctx, x0 + 16, 22, 1, 1, lit);
      rect(ctx, x0 + 2, 24, 26, 1, n(K.platform, K.villageNight));
      for (const lx of [8, 15, 21]) {
        if (night > 0.4) rect(ctx, x0 + lx - 1, 21, 3, 2, mix(K.skyNight[3], K.winLit, night * 0.4));
        rect(ctx, x0 + lx, 21, 1, 1, lit);
      }
    }
    if ((idx === 1 || idx === 3) && night > 0.3) {
      // Lit windows of distant farms.
      for (let k = 0; k < 3; k += 1) {
        const r = hash(x0 + k * 9, 21);
        rect(ctx, x0 + 2 + (r % 26), 21 + ((r >>> 5) % 3), 1, 1, mix(K.hillNight, K.winLit, night));
      }
    }
    // Telegraph poles and their wires.
    const pole = n(K.pole, K.villageNight);
    if (idx !== 2 && idx !== 4) { const px = x0 + 6 + (idx * 7) % 18; rect(ctx, px, 14, 1, 11, pole); rect(ctx, px - 2, 15, 5, 1, pole); }
    rect(ctx, x0, 15, WIN_W, 1, n(K.wire, K.villageNight));
    rect(ctx, x0, 17, WIN_W, 1, n(K.wire, K.villageNight));
  }

  /** A diamond of marquetry, 5 × 5, centred on (cx, cy). */
  function inlay(ctx, cx, cy, light, dark) {
    rect(ctx, cx, cy - 2, 1, 5, light); rect(ctx, cx - 1, cy - 1, 3, 3, light); rect(ctx, cx - 2, cy, 5, 1, light);
    rect(ctx, cx, cy, 1, 1, dark);
  }

  /** A patterned red corridor carpet, a wood border, and a green runner down the aisle to the door. */
  function trainFloor(ctx, w, h, top) {
    // A plain carpet with a sparse, quiet pattern, so the characters and the tables read well on it.
    rect(ctx, 0, top, w, h - top, K.carpet);
    for (let y = top + 8; y < h; y += 16) {
      for (let x = ((y - top) / 16) % 2 ? 8 : 0; x < w; x += 16) rect(ctx, x + 3, y + 3, 2, 2, K.carpetDark);
    }
    rect(ctx, 0, top, w, 3, K.woodDark); rect(ctx, 0, top, w, 1, K.woodLight); rect(ctx, 0, top + 3, w, 1, K.carpetEdge);
    // The runner from the rug down to the door.
    const y0 = top + 38;
    rect(ctx, 149, y0, 22, h - y0, K.runnerEdge); rect(ctx, 150, y0, 20, h - y0, K.runner);
    rect(ctx, 152, y0, 1, h - y0, K.runnerDark); rect(ctx, 167, y0, 1, h - y0, K.runnerDark);
  }

  /**
   * The car's side: wood panelling with marquetry, a brass luggage rack loaded with suitcases, and
   * six windows on the countryside, two of them with their blinds half drawn. The wall does not
   * move; at night the wood darkens and the landscape turns to stars and lit windows.
   */
  function trainWall(ctx, w, height, night = 0) {
    const wood = dim(K.wood, night), woodDark = dim(K.woodDark, night), woodLight = dim(K.woodLight, night);
    const brass = dim(K.brass, night), brassDark = dim(K.brassDark, night);
    rect(ctx, 0, 0, w, height, wood);
    for (let x = 0; x < w; x += 3) if (hash(x, 17) % 4 === 0) rect(ctx, x, 10, 1, 21, dim(K.woodGrain, night));
    // The ceiling's curve and its cornice.
    rect(ctx, 0, 0, w, 2, dim(K.ceiling, night)); rect(ctx, 0, 2, w, 1, dim(K.ceilingShade, night)); rect(ctx, 0, 3, w, 1, woodDark);

    // The luggage racks and the suitcases on them.
    for (const [rx, rw] of [[4, 130], [186, 130]]) {
      rect(ctx, rx, 9, rw, 1, brass); rect(ctx, rx, 10, rw, 1, brassDark);
      for (let bx = rx + 2; bx < rx + rw; bx += 32) rect(ctx, bx, 11, 1, 2, brassDark);
    }
    const light = dim(K.inlay, night), dark = dim(K.inlayDark, night);
    const bags = [[10, 13, 5, K.leather], [25, 8, 3, K.hatbox], [54, 15, 5, K.tan], [72, 9, 4, K.velvetDark],
      [100, 12, 5, K.leatherDark], [116, 7, 3, K.tan], [194, 14, 5, K.tan], [212, 8, 4, K.hatbox],
      [246, 13, 5, K.leather], [262, 9, 3, K.velvetDark], [286, 12, 5, K.leatherDark], [300, 8, 4, K.tan]];
    bags.forEach(([bx, bw, bh, c], i) => {
      const top = 9 - bh;
      rect(ctx, bx - 1, top - 1, bw + 2, bh + 1, dark);
      rect(ctx, bx, top, bw, bh, dim(c, night)); rect(ctx, bx, top, bw, 1, light);
      rect(ctx, bx + 2, top, 1, bh, dark);
      rect(ctx, bx + bw - 4, top + 1, 2, 2, dim([K.labelA, K.labelB, K.labelC][i % 3], night));
    });

    // Windows, their frames and sills.
    WINDOWS.forEach((x0, idx) => {
      rect(ctx, x0 - 2, 10, WIN_W + 4, 20, woodDark); rect(ctx, x0 - 1, 11, WIN_W + 2, 18, brassDark);
      view(ctx, idx, x0, night);
      for (const [cx, cy] of [[0, 12], [WIN_W - 1, 12], [0, 28], [WIN_W - 1, 28]]) rect(ctx, x0 + cx, cy, 1, 1, brassDark);
      if (idx === 1 || idx === 5) {
        const blind = dim(K.blind, night), blindDark = dim(K.blindDark, night);
        rect(ctx, x0, 12, WIN_W, 7, blind);
        rect(ctx, x0, 14, WIN_W, 1, blindDark); rect(ctx, x0, 16, WIN_W, 1, blindDark);
        rect(ctx, x0, 19, WIN_W, 1, woodDark); rect(ctx, x0 + 14, 20, 2, 1, brass);
      }
      rect(ctx, x0 - 2, 29, WIN_W + 4, 2, woodLight); rect(ctx, x0 - 2, 30, WIN_W + 4, 1, woodDark);
    });

    // Marquetry on the panels between the windows (the aquarium covers x 140–180).
    for (const cx of [4, 45, 85, 130, 189, 231, 271, 313]) {
      inlay(ctx, cx, 20, light, dark);
      rect(ctx, cx, 13, 1, 3, light); rect(ctx, cx, 25, 1, 3, light);
    }
    rect(ctx, 124, 12, 68, 1, light); rect(ctx, 124, 28, 68, 1, light);

    // The brass dado rail, the lower panels and the skirting.
    rect(ctx, 0, 31, w, 1, brass);
    for (let x = 0; x < w; x += 20) {
      rect(ctx, x + 2, 33, 16, 4, woodDark); rect(ctx, x + 3, 34, 14, 2, woodLight);
      rect(ctx, x + 10, 34, 1, 2, light);
    }
    rect(ctx, 0, 38, w, 2, woodDark);
  }

  /** A glass tank in a brass frame on a bracket: the Goldfish's home, its water tilting as the car rocks. */
  function trainTank(ctx, x, y, t) {
    rect(ctx, x - 2, y - 2, 44, 25, P.outline);
    rect(ctx, x, y, 40, 20, K.air);
    const tilt = Math.sin(t / 1100) * 2.2;
    for (let i = 0; i < 40; i += 1) {
      const lvl = y + 6 + Math.round((tilt * (i - 19.5)) / 20);
      rect(ctx, x + i, lvl, 1, y + 20 - lvl, K.water);
      rect(ctx, x + i, lvl, 1, 1, K.foam);
    }
    rect(ctx, x, y + 15, 40, 3, K.waterDeep);
    rect(ctx, x, y + 18, 40, 2, K.gravel);
    rect(ctx, x + 5, y + 11, 2, 7, K.weed); rect(ctx, x + 8, y + 13, 1, 5, K.weed); rect(ctx, x + 33, y + 12, 2, 6, K.weed);
    S.swimmer(ctx, x + 15, y + 11, t);
    // The brass frame, its rivets, and the bracket holding it to the panelling.
    rect(ctx, x - 1, y - 1, 42, 2, K.brass); rect(ctx, x - 1, y - 1, 42, 1, K.brassLight);
    rect(ctx, x - 1, y + 1, 2, 19, K.brass); rect(ctx, x + 39, y + 1, 2, 19, K.brass);
    rect(ctx, x - 1, y + 20, 42, 2, K.brassDark);
    for (const rx of [0, 13, 26, 39]) rect(ctx, x + rx, y + 20, 1, 1, K.brassLight);
    rect(ctx, x + 4, y + 22, 2, 4, K.brassDark); rect(ctx, x + 34, y + 22, 2, 4, K.brassDark);
    rect(ctx, x + 6, y + 22, 2, 1, K.brassDark); rect(ctx, x + 32, y + 22, 2, 1, K.brassDark);
  }

  /** A stack of luggage in a corner: a trunk, a suitcase and a striped hatbox, with travel labels. */
  function trainPlant(ctx, x, y) {
    rect(ctx, x - 1, y + 11, 14, 10, P.outline); rect(ctx, x, y + 5, 12, 7, P.outline); rect(ctx, x + 1, y, 10, 6, P.outline);
    rect(ctx, x, y + 12, 12, 8, K.leather); rect(ctx, x, y + 12, 12, 1, K.tan);
    rect(ctx, x, y + 15, 12, 1, K.leatherDark); rect(ctx, x + 3, y + 12, 1, 8, K.leatherDark); rect(ctx, x + 8, y + 12, 1, 8, K.leatherDark);
    rect(ctx, x, y + 12, 1, 1, K.brass); rect(ctx, x + 11, y + 12, 1, 1, K.brass); rect(ctx, x, y + 19, 1, 1, K.brass); rect(ctx, x + 11, y + 19, 1, 1, K.brass);
    rect(ctx, x + 5, y + 17, 2, 2, K.labelA);
    rect(ctx, x + 1, y + 6, 10, 5, K.tan); rect(ctx, x + 1, y + 6, 10, 1, '#d4ab74'); rect(ctx, x + 1, y + 10, 10, 1, K.tanDark);
    rect(ctx, x + 4, y + 5, 4, 1, K.leatherDark); rect(ctx, x + 8, y + 7, 2, 2, K.labelC);
    rect(ctx, x + 2, y + 1, 8, 4, K.hatbox); rect(ctx, x + 2, y + 1, 8, 1, K.hatboxDark);
    rect(ctx, x + 4, y + 2, 1, 3, K.cloth); rect(ctx, x + 7, y + 2, 1, 3, K.cloth); rect(ctx, x + 5, y + 3, 1, 1, K.labelB);
  }

  /** The sliding door to the next car, half open on the corridor's warm light. */
  function trainDoor(ctx, x, y) {
    rect(ctx, x - 3, y - 7, 30, 17, K.woodDark);
    rect(ctx, x, y - 4, 24, 14, K.corridor);
    rect(ctx, x + 13, y + 2, 11, 8, K.corridorDim);
    rect(ctx, x, y - 4, 13, 14, K.wood); rect(ctx, x, y - 4, 13, 1, K.woodLight); rect(ctx, x + 12, y - 4, 1, 14, K.woodDark);
    rect(ctx, x + 2, y - 2, 8, 5, K.brassDark); rect(ctx, x + 3, y - 1, 6, 3, K.corridor); rect(ctx, x + 3, y - 1, 2, 1, '#fff2c8');
    rect(ctx, x + 10, y + 4, 1, 3, K.brass);
    rect(ctx, x - 3, y - 7, 30, 1, K.brass);
  }

  /** A velvet armchair back with a lace cover, drawn before the seated character. */
  function trainChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 5, y - 14, 10, 8, K.velvet); rect(ctx, x - 5, y - 14, 10, 1, K.velvetLight);
    rect(ctx, x - 3, y - 14, 6, 2, K.lace); rect(ctx, x - 2, y - 12, 4, 1, K.lace);
    rect(ctx, x - 3, y - 10, 1, 1, K.velvetDark); rect(ctx, x + 2, y - 10, 1, 1, K.velvetDark); rect(ctx, x - 1, y - 8, 2, 1, K.velvetDark);
  }

  /**
   * A dining table seen from the front: a white tablecloth, a napkin in the lens colour, a teacup
   * on its saucer, and a lamp with a pleated green shade (the office's monitor) that glows while
   * someone works.
   */
  function trainDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 12, y + 12, 2, 2, K.tableLeg); rect(ctx, x + 10, y + 12, 2, 2, K.tableLeg);
    rect(ctx, x - 15, y - 1, 30, 13, P.outline);
    rect(ctx, x - 14, y, 28, 12, K.cloth); rect(ctx, x - 14, y + 2, 28, 1, K.clothShade);
    for (let i = -11; i < 14; i += 6) rect(ctx, x + i, y + 4, 1, 7, K.clothShade);
    rect(ctx, x - 14, y + 11, 28, 1, K.clothHem);
    // The napkin hanging over the edge, in the lens colour.
    rect(ctx, x - 5, y + 2, 9, 3, accent); rect(ctx, x - 4, y + 5, 7, 1, accent); rect(ctx, x - 3, y + 6, 5, 1, accent);
    rect(ctx, x - 5, y + 2, 9, 1, mix(accent, '#ffffff', 0.35));
    // The teacup and its steam.
    rect(ctx, x - 13, y - 1, 7, 1, K.china);
    rect(ctx, x - 12, y - 4, 4, 3, K.china); rect(ctx, x - 12, y - 4, 4, 1, K.tea); rect(ctx, x - 8, y - 3, 1, 1, K.china);
    if (lit) {
      const s = Math.floor(t / 350) % 3;
      rect(ctx, x - 11 + (s === 1 ? 1 : 0), y - 6 - (s % 2), 1, 1, K.steam);
      rect(ctx, x - 10 - (s === 2 ? 1 : 0), y - 8 + (s % 2), 1, 1, K.steam);
    }
    // The table lamp.
    if (lit) {
      ctx.globalAlpha = 0.35;
      rect(ctx, x + 3, y, 13, 3, K.winLit);
      ctx.globalAlpha = 1;
    }
    rect(ctx, x + 7, y - 2, 5, 2, K.brassDark); rect(ctx, x + 9, y - 5, 1, 3, K.brass);
    const shade = lit ? K.shadeLit : K.shadeOff;
    rect(ctx, x + 6, y - 11, 7, 1, P.outline);
    rect(ctx, x + 7, y - 10, 5, 1, shade); rect(ctx, x + 6, y - 9, 7, 1, shade); rect(ctx, x + 5, y - 8, 9, 2, shade);
    for (let i = 0; i < 9; i += 2) rect(ctx, x + 5 + i, y - 8, 1, 2, lit ? K.shadeGreen : P.outline);
    rect(ctx, x + 5, y - 6, 9, 1, K.brass);
    if (lit) rect(ctx, x + 9, y - 5, 1, 1, K.bulb);
  }

  /** A navy rug with a gold border and a red medallion between the banquettes. */
  function trainRug(ctx, x, y, w, h) {
    rect(ctx, x, y, w, h, K.rugGold);
    rect(ctx, x + 1, y + 1, w - 2, h - 2, K.rugNavy);
    rect(ctx, x + 3, y + 3, w - 6, h - 6, K.rugMid);
    rect(ctx, x + 4, y + 4, w - 8, 1, K.rugGold); rect(ctx, x + 4, y + h - 5, w - 8, 1, K.rugGold);
    const cx = x + Math.floor(w / 2), cy = y + Math.floor(h / 2);
    rect(ctx, cx - 1, cy - 6, 2, 12, K.rugRed); rect(ctx, cx - 4, cy - 4, 8, 8, K.rugRed); rect(ctx, cx - 7, cy - 1, 14, 2, K.rugRed);
    rect(ctx, cx - 1, cy - 1, 2, 2, K.rugGold);
    for (const dx of [-16, 14]) { rect(ctx, cx + dx, cy - 2, 3, 4, K.rugRed); rect(ctx, cx + dx + 1, cy - 1, 1, 2, K.rugGold); }
    for (let i = 1; i < h; i += 2) { rect(ctx, x - 1, y + i, 1, 1, K.rugFringe); rect(ctx, x + w, y + i, 1, 1, K.rugFringe); }
  }

  /** A brass sconce with a fringed shade; it takes the stage colour and sways as the train rocks. */
  function trainLamp(ctx, x, light, t = 0) {
    const s = Math.round(Math.sin(t / 900 + x / 30) * 0.8);
    rect(ctx, x - 1, 31, 3, 2, K.brassDark); rect(ctx, x, 33, 1, 1, K.brass);
    const shade = light ? light.color : K.lampOff;
    rect(ctx, x - 1 + s, 34, 3, 1, K.brass);
    rect(ctx, x - 2 + s, 35, 5, 1, shade); rect(ctx, x - 3 + s, 36, 7, 1, shade);
    for (let i = 0; i < 7; i += 2) rect(ctx, x - 3 + s + i, 37, 1, 1, K.fringe);
    rect(ctx, x + s, 37, 1, 1, light ? K.bulb : K.brassDark);
    if (!light) return;
    const flick = 0.85 + 0.15 * Math.sin(t / 170 + x);
    ctx.globalAlpha = 0.25 * light.strength * flick;
    rect(ctx, x - 6 + s, 38, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength * flick;
    rect(ctx, x - 10 + s, 41, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    navy: '#1f2c52', navyLight: '#33457a', navyDark: '#141c38', peak: '#111111', gold: '#e3b84a', button: '#f0cf6a', punch: '#b8bec8',
    cloche: '#6b4a6e', clocheDark: '#4e3452', ribbon: '#e8c070', tweed: '#7a6a52', tweedDark: '#5a4c3a', scarf: '#d8d0c0',
    porter: '#a52a2a', porterDark: '#7a1c1c', porterLight: '#c84444', strap: '#3a2418',
    face: '#f1c9a5', faceShade: '#d9a982', mouth: '#b0614f',
    clothesA: '#f0e6d6', clothesB: '#e88aa8', lid: '#5e3a20',
  };

  /** The conductor: peaked cap with a brass badge, navy uniform with brass buttons, a ticket punch. */
  function conductorElephant(ctx, x, y, mode, t, walk = null) {
    S.characters.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    const step = walk?.moving ? Math.floor(t / 200) % 2 : 0;
    rect(ctx, x - 6, h + 4, 12, 7, V.navy); rect(ctx, x - 6, h + 10, 12, 1, V.navyDark);
    if (dir !== 'up') {
      rect(ctx, x - 4, h + 4, 8, 1, V.navyLight);
      rect(ctx, x - 3, h + 8, 1, 1, V.button); rect(ctx, x + 2, h + 8, 1, 1, V.button);
      rect(ctx, x - 3, h + 10, 1, 1, V.button); rect(ctx, x + 2, h + 10, 1, 1, V.button);
      // The trunk and tusks stay in front of the uniform.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    if (walk) {
      // Navy sleeves swinging, the hands showing at the cuffs.
      rect(ctx, x - 7, h + 5 + step, 2, 3, V.navy); rect(ctx, x - 7, h + 8 + step, 2, 1, P.elephantShade);
      rect(ctx, x + 5, h + 6 - step, 2, 3, V.navy); rect(ctx, x + 5, h + 9 - step, 2, 1, P.elephantShade);
    } else {
      rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade);
      if (mode !== 'sleep') { rect(ctx, x + 6, h + 4 - (1 - bob), 2, 2, V.punch); rect(ctx, x + 7, h + 3 - (1 - bob), 1, 1, P.outline); }
    }
    // The peaked cap: navy crown, gold band, a badge and the black peak over the forehead.
    rect(ctx, x - 3, h - 13, 6, 1, V.navyLight); rect(ctx, x - 4, h - 12, 8, 3, V.navy);
    rect(ctx, x - 4, h - 9, 8, 1, V.gold);
    if (dir !== 'up') { rect(ctx, x - 1 + ex / 2, h - 11, 2, 2, V.button); rect(ctx, x - 5, h - 8, 10, 1, V.peak); }
  }

  /** A Goldfish passenger: a cloche hat or a travel cap, a light scarf, the shirt in its lens colour. */
  function passengerGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    S.characters.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 3, y, 6, 1, V.scarf);
    if (dir !== 'up') rect(ctx, x + 1, y + 1, 1, 2, V.scarf);
    if (parseInt(shirt.slice(1, 3), 16) % 2) {
      rect(ctx, x - 3, y - 13, 6, 1, V.cloche); rect(ctx, x - 4, y - 12, 8, 3, V.cloche);
      rect(ctx, x - 4, y - 10, 8, 1, V.ribbon); rect(ctx, x - 5, y - 9, 10, 1, V.clocheDark);
    } else {
      rect(ctx, x - 4, y - 12, 8, 3, V.tweed); rect(ctx, x - 3, y - 13, 6, 1, V.tweed);
      rect(ctx, x - 2, y - 12, 1, 1, V.tweedDark); rect(ctx, x + 1, y - 11, 1, 1, V.tweedDark);
      rect(ctx, x - 4, y - 9, 8, 1, V.tweedDark);
      if (dir !== 'up') rect(ctx, dir === 'left' ? x - 6 : x - 1, y - 9, 7, 1, V.tweedDark);
    }
    ctx.globalAlpha = 1;
  }

  /** Willy the porter, redrawn: red jacket with brass buttons and a pillbox cap with its chin strap. */
  function porterDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = walking ? Math.floor(t / 180) % 2 : 0;
    if (!seated) {
      rect(ctx, x - 3, y + 6, 2, 4 - step, P.pants); rect(ctx, x + 1, y + 6, 2, 3 + step, P.pants);
      rect(ctx, x - 3, y + 10 - step, 2, 1, P.shoe); rect(ctx, x + 1, y + 9 + step, 2, 1, P.shoe);
    }
    rect(ctx, x - 4, y, 8, 7, V.porter); rect(ctx, x - 4, y + 6, 8, 1, V.porterDark);
    rect(ctx, x - 5, y + 1 + step, 1, 4, V.porter); rect(ctx, x + 4, y + 2 - step, 1, 4, V.porter);
    if (dir !== 'up') {
      rect(ctx, x - 1, y, 2, 1, V.gold);
      rect(ctx, x - 2, y + 2, 1, 1, V.button); rect(ctx, x + 1, y + 2, 1, 1, V.button);
      rect(ctx, x - 2, y + 4, 1, 1, V.button); rect(ctx, x + 1, y + 4, 1, 1, V.button);
    }
    rect(ctx, x - 4, y - 7, 8, 7, V.face); rect(ctx, x - 3, y - 8, 6, 1, V.face); rect(ctx, x - 4, y - 7, 8, 1, V.faceShade);
    if (dir !== 'up') {
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      if (asleep) { rect(ctx, x - 3, y - 4, 2, 1, P.eye); rect(ctx, x + 1, y - 4, 2, 1, P.eye); }
      else { rect(ctx, x - 2 + ex, y - 4, 1, 1, P.eye); rect(ctx, x + 1 + ex, y - 4, 1, 1, P.eye); }
      rect(ctx, x - 1 + ex, y - 2, 2, 1, V.mouth);
      rect(ctx, x - 3 + ex, y - 3, 1, 1, P.cheek); rect(ctx, x + 2 + ex, y - 3, 1, 1, P.cheek);
      rect(ctx, x - 4, y - 7, 1, 6, V.strap); rect(ctx, x + 3, y - 7, 1, 6, V.strap);
    }
    // The pillbox cap, tipped a little; asleep it slides over his brow.
    const tilt = asleep ? 1 : Math.round(Math.sin(t / 500));
    const cy = asleep ? y - 10 : y - 11;
    rect(ctx, x - 4 + tilt, cy - 1, 7, 1, P.outline);
    rect(ctx, x - 4 + tilt, cy, 7, 3, V.porter); rect(ctx, x - 4 + tilt, cy, 7, 1, V.porterLight);
    rect(ctx, x - 4 + tilt, cy + 2, 7, 1, V.gold); rect(ctx, x - 1 + tilt, cy + 1, 1, 1, V.button);
  }

  /** Willy the porter flat on the carpet, his cap rolled off rocking, his suitcase burst open. */
  function porterDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    // The suitcase by his feet, its lid open and clothes spilling out.
    at(-21, 1, 8, 5, V.lid); at(-21, 1, 8, 1, K.tan); at(-18, 3, 2, 2, K.labelB);
    at(-21, 6, 8, 4, K.leather); at(-21, 9, 8, 1, K.leatherDark); at(-20, 6, 6, 1, V.clothesA);
    at(-14, 8, 2, 2, V.clothesB); at(-17, 9, 2, 1, V.clothesA);
    at(-11, 6, 5, 2, P.pants); at(-11, 8, 5, 1, P.pants); at(-12, 6, 1, 3, P.shoe);
    at(-6, 5, 8, 5, V.porter); at(-6, 9, 8, 1, V.porterDark); at(-4, 6, 1, 1, V.button); at(-1, 6, 1, 1, V.button);
    at(2, 4, 7, 6, V.face); at(2, 4, 1, 6, V.faceShade); at(9, 4, 1, 6, V.strap);
    at(5, 5, 1, 1, P.eye); at(7, 7, 1, 1, P.eye); at(7, 5, 1, 1, P.eye); at(5, 7, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    // The pillbox cap on its side, rocking.
    const rock = Math.round(Math.sin(t / 200));
    at(12, 6 + (rock < 0 ? 1 : 0), 3, 4, V.porter); at(15, 6 + (rock > 0 ? 1 : 0), 1, 4, V.gold);
    at(12, 6 + (rock < 0 ? 1 : 0), 1, 4, V.porterLight); at(11, 10, 6, 1, P.outline);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Night train: a long cream railway ticket with a maroon band; read, it is punched and greyed. */
  function railTicket(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    rect(ctx, x - 1, top + 1, 11, 5, INK);
    rect(ctx, x, top + 2, 9, 3, read ? '#cfc6b2' : '#f3e4bc');
    rect(ctx, x, top + 2, 2, 3, read ? '#8a6a6e' : '#7a1f2e');
    rect(ctx, x + 3, top + 3, 4, 1, read ? '#aaa08c' : '#b58a5a');
    if (read) {
      rect(ctx, x + 7, top + 2, 1, 1, INK); // the conductor's punch hole
      return;
    }
    rect(ctx, x + 8, top + 4, 1, 1, '#7a1f2e');
    sparkle(ctx, x + 1, top, t);
  }

  S.addTheme('nighttrain', {
    floor: trainFloor, wall: trainWall, aquarium: trainTank, plant: trainPlant, door: trainDoor,
    chair: trainChair, desk: trainDesk, rug: trainRug, lamp: trainLamp, night: '#0b0d1f',
    characters: { elephant: conductorElephant, goldfish: passengerGoldfish, dunce: porterDunce, dunceFallen: porterDunceFallen },
    envelope: railTicket,
  });
}());

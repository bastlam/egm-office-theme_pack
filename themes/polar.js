// EGM Office room theme « polar » (Pack ice): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Pack ice: a polar research camp out on the sea ice. A pale sky with a low sun, tabular
  // icebergs and an open lead on the horizon, a few distant igloos, a weather mast and a loaded
  // sled; at night a deep blue-black sky with stars and a green aurora, the igloos glowing. The
  // floor is almost plain blue-grey snow (two pale ice patches, a few drifts) with a packed path
  // up from the entrance tunnel of a big igloo. Desks are snow blocks under a sled plank (a field
  // radio in a rugged case, a thermos), the seats snow blocks under a fur pelt, storm lanterns
  // hang on ropes, a frozen pond lies in front of the leader and the Goldfish live in an ice
  // fishing hole. The Elephant is the expedition leader (fur-hooded parka, goggles up), the
  // Goldfish explorers in bobble hats and scarves, Willy has become a polar bear in a red scarf.
  const K = {
    sky: '#cfe2ee', skyTop: '#b3d1e6', skyLow: '#e9eef2', sun: '#fff2cf', sunHaze: '#f6e2c0',
    nightSky: '#0b1230', nightLow: '#16224a', star: '#e8f0ff', aurora: '#5fe3a8', auroraTeal: '#3ab7b4', auroraFaint: '#2d6f78',
    iceFar: '#b9cfde', berg: '#e4f0f7', bergLight: '#f8fcff', bergShade: '#a9c8db', lead: '#41657f', leadLight: '#7fa3bb',
    plain: '#dbe6ee', ridge: '#c8d7e3', ridgeLight: '#eef4f8', bank: '#e6edf3',
    snow: '#dfe8f0', snowShade: '#cfdae5', drift: '#eaf0f5', driftShade: '#d4dfe8', path: '#d5e0ea', pathEdge: '#cad6e1',
    patch: '#c9e1ee', patchLight: '#eef8fc', print: '#cbd6e1',
    block: '#eef3f7', blockShade: '#d3dee8', blockLine: '#a9bccd', blockTop: '#fafcfe', hole: '#2b3a52', holeWarm: '#5a4636',
    ice: '#bfe0ef', iceLight: '#e6f5fb', iceShade: '#8fbcd4', iceDark: '#5f8fae', water: '#2e6c97', waterDeep: '#1f5077', ripple: '#9fd0e8', bubble: '#e4f6ff',
    pond: '#bcdcec', pondDeep: '#a3cbe0', pondLight: '#eef8fd', pondEdge: '#b7c9d8', crack: '#8fb4cb',
    wood: '#7a5538', woodLight: '#a17650', woodDark: '#4f3624', rope: '#b79c6c',
    metal: '#4a525e', metalLight: '#78828f', metalDark: '#2f353e', globe: '#f2ead2', globeOff: '#9aa6b2', flame: '#fff6d2', glow: '#ffd98a',
    caseC: '#4b5a3f', caseDark: '#323d2a', caseLight: '#66774f', screen: '#8fe3c6', screenAlt: '#bdf2df', screenOff: '#33443f', led: '#e8584a',
    thermos: '#c44a32', thermosLight: '#e07a5c', map: '#f1ead6',
    fur: '#8a6a4c', furLight: '#b48f69', furDark: '#634a34', crate: '#a8784a', crateDark: '#7a5534', mast: '#5d6773', beacon: '#ff6a4a',
  };

  /** Blue-grey snow, almost plain: a few faint drifts, two pale ice patches, a packed path to the igloo. */
  function packFloor(ctx, w, h, top) {
    rect(ctx, 0, top, w, h - top, K.snow);
    rect(ctx, 0, top, w, 2, K.snowShade); // the snow bank's shadow
    for (const [dx, dy, dw] of [[12, 60, 30], [232, 64, 38], [72, 130, 26], [258, 176, 34], [4, 112, 20], [186, 134, 22]]) {
      rect(ctx, dx, dy, dw, 1, K.drift); rect(ctx, dx + 4, dy + 1, dw - 10, 1, K.driftShade);
    }
    for (const [px, py, pw] of [[228, 80, 22], [8, 128, 18]]) {
      rect(ctx, px + 2, py, pw - 4, 6, K.patch); rect(ctx, px, py + 1, pw, 4, K.patch);
      rect(ctx, px + 3, py + 1, 6, 1, K.patchLight); rect(ctx, px + pw - 7, py + 4, 3, 1, K.patchLight);
    }
    // Packed snow from the tunnel up to the frozen pond, two faint sled tracks.
    rect(ctx, 149, top + 40, 22, h - top - 40, K.path);
    rect(ctx, 155, top + 42, 1, h - top - 42, K.pathEdge); rect(ctx, 164, top + 42, 1, h - top - 42, K.pathEdge);
    // A short trail of footprints off the path.
    for (let i = 0; i < 5; i += 1) rect(ctx, 140 - i * 6, 168 - i * 7 - (i % 2) * 2, 2, 1, K.print);
  }

  /** A distant igloo on the ice, its entrance glowing at night. */
  function farIgloo(ctx, cx, by, night, dim) {
    rect(ctx, cx - 3, by, 6, 1, dim(K.block)); rect(ctx, cx - 5, by + 1, 10, 1, dim(K.block)); rect(ctx, cx - 6, by + 2, 12, 5, dim(K.block));
    rect(ctx, cx - 6, by + 4, 12, 1, dim(K.blockShade)); rect(ctx, cx - 6, by + 6, 12, 1, dim(K.blockShade));
    rect(ctx, cx - 1, by + 4, 3, 3, night > 0.3 ? K.glow : dim(K.hole));
    if (night > 0.3) {
      ctx.globalAlpha = 0.35 * night;
      rect(ctx, cx - 3, by + 3, 7, 5, K.glow);
      ctx.globalAlpha = 1;
    }
  }

  /**
   * The horizon of the pack ice: a pale sky with a low sun, tabular icebergs and an open lead,
   * distant igloos, a weather mast and a sled. At night: a dark sky, stars and an aurora band.
   */
  function packWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.nightSky, night * 0.6) : c);
    rect(ctx, 0, 0, w, height, mix(K.sky, K.nightSky, night));
    rect(ctx, 0, 0, w, 6, mix(K.skyTop, K.nightSky, night));
    rect(ctx, 0, 14, w, 8, mix(K.skyLow, K.nightLow, night));
    if (night < 0.6) {
      ctx.globalAlpha = 1 - night / 0.6;
      rect(ctx, 90, 15, 36, 2, K.sunHaze); rect(ctx, 80, 17, 56, 2, K.sunHaze);
      rect(ctx, 103, 11, 10, 6, K.sun); rect(ctx, 104, 10, 8, 8, K.sun);
      ctx.globalAlpha = 1;
    }
    if (night > 0.4) {
      const a = (night - 0.4) / 0.6;
      ctx.globalAlpha = a;
      for (let i = 0; i < 22; i += 1) { const r = hash(i, 91); rect(ctx, r % w, (r >>> 8) % 16, 1, 1, K.star); }
      ctx.globalAlpha = a * 0.7;
      for (let x = 0; x < w; x += 2) {
        const ay = 4 + Math.round(3 * Math.sin(x / 34) + 1.5 * Math.sin(x / 9 + 1));
        const tall = 4 + Math.round(2 * Math.sin(x / 17 + 2));
        rect(ctx, x, ay - 2, 2, 2, K.auroraFaint); rect(ctx, x, ay, 2, tall, K.aurora); rect(ctx, x, ay + tall, 2, 2, K.auroraTeal);
      }
      ctx.globalAlpha = 1;
    }
    // The far ice shelf, then tabular icebergs (none behind the fishing hole).
    for (let x = 0; x < w; x += 2) {
      const far = 21 - Math.round(1.5 * Math.sin(x / 41) + Math.sin(x / 13));
      rect(ctx, x, far, 2, 26 - far, dim(K.iceFar));
    }
    for (const [bx, by, bw] of [[6, 13, 30], [58, 16, 18], [196, 12, 32], [248, 17, 14], [286, 14, 30]]) {
      rect(ctx, bx, by, bw, 26 - by, dim(K.berg)); rect(ctx, bx, by, bw, 1, dim(K.bergLight));
      rect(ctx, bx, by + 1, 3, 25 - by, dim(K.bergShade)); rect(ctx, bx + Math.floor(bw / 2), by + 3, 1, 23 - by, dim(K.bergShade));
    }
    // The open lead of dark water, then the ice plain, a low pressure ridge and the snow bank.
    rect(ctx, 0, 26, w, 2, dim(K.lead)); rect(ctx, 10, 26, 30, 1, dim(K.leadLight)); rect(ctx, 210, 27, 40, 1, dim(K.leadLight));
    rect(ctx, 0, 28, w, 12, dim(K.plain));
    for (let x = 0; x < w; x += 9) {
      if (x > 134 && x < 182) continue;
      const r = hash(x, 13);
      rect(ctx, x + (r % 3), 33 + ((r >>> 4) % 2), 6, 3, dim(K.ridge)); rect(ctx, x + (r % 3), 33 + ((r >>> 4) % 2), 6, 1, dim(K.ridgeLight));
    }
    rect(ctx, 0, 37, w, 3, dim(K.bank)); rect(ctx, 0, 37, w, 1, dim(K.ridgeLight));
    for (const [cx, by] of [[28, 27], [124, 28], [218, 27], [270, 28]]) farIgloo(ctx, cx, by, night, dim);
    // Cut snow blocks by an igloo, the weather mast with its cups, a loaded sled.
    for (const [sx, sy] of [[40, 32], [46, 32], [43, 29]]) { rect(ctx, sx, sy, 5, 3, dim(K.block)); rect(ctx, sx, sy + 2, 5, 1, dim(K.blockShade)); }
    rect(ctx, 92, 12, 1, 22, dim(K.mast)); rect(ctx, 89, 13, 7, 1, dim(K.mast));
    rect(ctx, 88, 12, 2, 2, dim(K.metalDark)); rect(ctx, 95, 12, 2, 2, dim(K.metalDark));
    rect(ctx, 92, 10, 1, 2, night > 0.3 ? K.beacon : dim(K.metalDark));
    rect(ctx, 236, 31, 14, 1, dim(K.woodDark)); rect(ctx, 249, 29, 1, 2, dim(K.woodDark));
    rect(ctx, 237, 27, 5, 4, dim(K.crate)); rect(ctx, 242, 28, 6, 3, dim(K.thermos)); rect(ctx, 237, 27, 5, 1, dim(K.crateDark));
  }

  /** A block of clear ice with a fishing hole: ripples, rising bubbles, a rod and its float bobbing. */
  function iceHole(ctx, x, y, t) {
    rect(ctx, x - 2, y - 1, 44, 23, K.iceDark);
    rect(ctx, x - 1, y, 42, 21, K.ice);
    rect(ctx, x - 1, y, 2, 20, K.iceLight); rect(ctx, x + 39, y + 2, 2, 18, K.iceShade); rect(ctx, x - 1, y + 19, 42, 2, K.iceShade);
    rect(ctx, x + 2, y + 3, 36, 16, K.water); rect(ctx, x + 2, y + 12, 36, 7, K.waterDeep);
    rect(ctx, x + 2, y + 3, 36, 1, K.iceShade);
    // Snow heaped on top, a few drips over the rim.
    rect(ctx, x - 3, y - 3, 46, 3, K.block); rect(ctx, x, y - 4, 38, 1, K.block); rect(ctx, x - 3, y - 1, 46, 1, K.blockShade);
    rect(ctx, x + 6, y, 3, 1, K.block); rect(ctx, x + 22, y, 2, 2, K.block);
    const k = Math.floor(t / 260) % 6;
    if (k < 5) {
      rect(ctx, x + 22 - k, y + 6, 2 + k * 2, 1, K.ripple); rect(ctx, x + 22 - k, y + 9 + Math.floor(k / 2), 2 + k * 2, 1, K.ripple);
    }
    for (let i = 0; i < 3; i += 1) {
      const by = y + 17 - ((Math.floor(t / 150) + i * 5) % 13);
      rect(ctx, x + 6 + i * 12, by, 1, 1, K.bubble);
    }
    S.swimmer(ctx, x + 14, y + 8, t);
    // The rod leaning on the rim, its line and a red float.
    for (let i = 0; i < 9; i += 1) rect(ctx, x + 41 - i, y + 1 - i, 1, 1, K.woodDark);
    const fb = Math.round(Math.sin(t / 400));
    rect(ctx, x + 32, y - 7, 1, 11 + fb, K.metal);
    rect(ctx, x + 31, y + 4 + fb, 3, 2, K.led); rect(ctx, x + 31, y + 4 + fb, 3, 1, K.iceLight);
  }

  /** Corners: an igloo top left, sled crates top right, cut blocks with a pick, skis in a mound. */
  function packPlant(ctx, x, y) {
    if (y < 100 && x < 100) {
      rect(ctx, x + 3, y + 7, 6, 1, K.blockLine); rect(ctx, x + 1, y + 8, 10, 1, K.blockLine); rect(ctx, x, y + 9, 12, 11, K.blockLine);
      rect(ctx, x + 3, y + 8, 6, 1, K.block); rect(ctx, x + 1, y + 9, 10, 2, K.block); rect(ctx, x + 1, y + 11, 10, 9, K.block);
      for (const ry of [11, 14, 17]) rect(ctx, x + 1, y + ry, 10, 1, K.blockShade);
      rect(ctx, x + 4, y + 15, 4, 5, K.hole); rect(ctx, x + 5, y + 14, 2, 1, K.hole);
      return;
    }
    if (y < 100) {
      for (const [cy, cw, cx] of [[12, 12, 0], [6, 10, 1], [1, 8, 2]]) {
        rect(ctx, x + cx, y + cy, cw, cy === 12 ? 8 : 6, K.crate); rect(ctx, x + cx, y + cy, cw, 1, K.woodLight);
        rect(ctx, x + cx, y + cy + (cy === 12 ? 7 : 5), cw, 1, K.crateDark); rect(ctx, x + cx + 2, y + cy + 1, 1, cy === 12 ? 6 : 4, K.crateDark);
      }
      rect(ctx, x + 5, y + 1, 1, 19, K.rope);
      return;
    }
    if (x < 100) {
      for (const [bx, by] of [[0, 15], [6, 15], [3, 10]]) {
        rect(ctx, x + bx, y + by, 6, 5, K.blockLine); rect(ctx, x + bx + 1, y + by + 1, 4, 3, K.block); rect(ctx, x + bx + 1, y + by + 1, 4, 1, K.blockTop);
      }
      rect(ctx, x + 9, y + 1, 1, 13, K.wood); rect(ctx, x + 6, y + 1, 5, 2, K.metal); rect(ctx, x + 5, y + 2, 1, 1, K.metalLight);
      return;
    }
    rect(ctx, x, y + 15, 12, 5, K.blockShade); rect(ctx, x + 1, y + 14, 10, 2, K.block);
    rect(ctx, x + 2, y, 2, 16, K.thermos); rect(ctx, x + 2, y, 2, 1, K.thermosLight);
    rect(ctx, x + 5, y + 1, 2, 15, K.caseC); rect(ctx, x + 5, y + 1, 2, 1, K.caseLight);
    rect(ctx, x + 9, y + 2, 1, 13, K.metal); rect(ctx, x + 8, y + 11, 3, 1, K.metalDark);
  }

  /** The entrance tunnel of a big igloo, warm light inside. */
  function iglooTunnel(ctx, x, y) {
    rect(ctx, x - 4, y - 2, 32, 12, K.blockLine);
    rect(ctx, x - 3, y - 1, 30, 11, K.block); rect(ctx, x - 1, y - 4, 26, 3, K.blockLine); rect(ctx, x, y - 3, 24, 2, K.block);
    for (const [bx, by] of [[0, 2], [8, -3], [16, -3], [23, 2], [-2, 6], [25, 6]]) rect(ctx, x + bx, y + by, 1, 3, K.blockShade);
    rect(ctx, x - 3, y + 3, 7, 1, K.blockShade); rect(ctx, x + 20, y + 3, 7, 1, K.blockShade);
    rect(ctx, x + 6, y + 1, 12, 9, K.hole); rect(ctx, x + 8, y - 1, 8, 2, K.hole);
    rect(ctx, x + 8, y + 4, 8, 6, K.holeWarm); rect(ctx, x + 11, y + 6, 2, 2, K.glow);
  }

  /** A snow block seat under a fur pelt, behind the seated character. */
  function packChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, K.blockLine);
    rect(ctx, x - 5, y - 13, 10, 6, K.block); rect(ctx, x - 5, y - 10, 10, 1, K.blockShade);
    rect(ctx, x - 6, y - 15, 12, 3, K.fur); rect(ctx, x - 5, y - 12, 3, 2, K.fur); rect(ctx, x + 2, y - 12, 4, 1, K.fur);
    rect(ctx, x - 4, y - 15, 2, 1, K.furLight); rect(ctx, x + 1, y - 15, 3, 1, K.furLight); rect(ctx, x - 6, y - 13, 12, 1, K.furDark);
  }

  /**
   * A desk of snow blocks under a sled plank: a map, a red thermos, a field radio in a rugged case
   * (its screen lit while the reviewer works) with a lens-coloured pennant on its antenna, and a
   * canvas kit bag of the lens colour hanging from the front.
   */
  function packDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 1, 28, 13, K.blockLine);
    rect(ctx, x - 13, y + 3, 26, 10, K.block);
    rect(ctx, x - 13, y + 7, 26, 1, K.blockShade); rect(ctx, x - 3, y + 3, 1, 4, K.blockShade);
    rect(ctx, x + 6, y + 8, 1, 5, K.blockShade); rect(ctx, x - 9, y + 8, 1, 5, K.blockShade);
    rect(ctx, x - 14, y, 28, 2, K.woodLight); rect(ctx, x - 14, y + 2, 28, 1, K.woodDark);
    rect(ctx, x - 11, y + 3, 7, 6, accent); rect(ctx, x - 11, y + 3, 7, 1, mix(accent, '#ffffff', 0.35));
    rect(ctx, x - 11, y + 8, 7, 1, mix(accent, '#000000', 0.3)); rect(ctx, x - 8, y + 2, 1, 2, K.woodDark);
    rect(ctx, x - 13, y - 5, 3, 5, K.thermos); rect(ctx, x - 13, y - 6, 3, 1, K.metal); rect(ctx, x - 13, y - 4, 1, 3, K.thermosLight);
    rect(ctx, x - 9, y - 1, 4, 1, K.map);
    // The field radio in its rugged case, the antenna and its pennant.
    rect(ctx, x + 3, y - 9, 11, 9, K.caseDark); rect(ctx, x + 3, y - 9, 11, 1, K.caseLight); rect(ctx, x + 4, y - 3, 9, 2, K.caseC);
    rect(ctx, x + 4, y - 8, 9, 5, lit ? (Math.floor(t / 300) % 2 ? K.screen : K.screenAlt) : K.screenOff);
    rect(ctx, x + 5, y - 2, 1, 1, K.metalLight); rect(ctx, x + 8, y - 2, 1, 1, K.metalLight);
    rect(ctx, x + 11, y - 2, 1, 1, lit && Math.floor(t / 500) % 2 ? K.led : K.metalDark);
    rect(ctx, x + 12, y - 14, 1, 5, K.metal); rect(ctx, x + 8, y - 14, 4, 2, accent);
    if (lit) {
      ctx.globalAlpha = 0.2;
      rect(ctx, x + 2, y - 10, 13, 11, K.screenAlt);
      ctx.globalAlpha = 1;
    }
  }

  /** A small frozen pond in front of the leader's desk: a snowy rim, pale streaks and a crack. */
  function packRug(ctx, x, y, w, h) {
    rect(ctx, x + 3, y, w - 6, h, K.pondEdge); rect(ctx, x, y + 3, w, h - 6, K.pondEdge); rect(ctx, x + 1, y + 1, w - 2, h - 2, K.pondEdge);
    rect(ctx, x + 4, y + 2, w - 8, h - 4, K.pond); rect(ctx, x + 2, y + 4, w - 4, h - 8, K.pond);
    rect(ctx, x + 10, y + 8, w - 20, h - 14, K.pondDeep);
    rect(ctx, x + 6, y + 5, 8, 1, K.pondLight); rect(ctx, x + 30, y + 18, 9, 1, K.pondLight); rect(ctx, x + 9, y + 20, 4, 1, K.pondLight);
    rect(ctx, x + 32, y + 5, 1, 3, K.crack); rect(ctx, x + 33, y + 8, 3, 1, K.crack); rect(ctx, x + 36, y + 9, 1, 2, K.crack);
  }

  /** A storm lantern on a rope, swaying a little, its globe lit with the stage colour. */
  function packLamp(ctx, x, light, t = 0) {
    const sway = Math.round(Math.sin(t / 800 + x));
    rect(ctx, x - 2, 24, 5, 1, K.woodDark); rect(ctx, x, 25, 1, 3, K.rope);
    const lx = x + sway;
    rect(ctx, lx - 2, 28, 5, 1, K.metal); rect(ctx, lx - 2, 29, 1, 1, K.metal); rect(ctx, lx + 2, 29, 1, 1, K.metal);
    rect(ctx, lx - 3, 30, 7, 2, K.metal); rect(ctx, lx - 2, 30, 5, 1, K.metalLight);
    rect(ctx, lx - 2, 32, 5, 4, light ? mix(K.globe, light.color, 0.6) : K.globeOff);
    if (light) rect(ctx, lx, 33, 1, 2, K.flame);
    rect(ctx, lx - 3, 32, 1, 4, K.metalDark); rect(ctx, lx + 3, 32, 1, 4, K.metalDark);
    rect(ctx, lx - 3, 36, 7, 2, K.metal); rect(ctx, lx - 2, 38, 5, 1, K.metalDark);
    if (!light) return;
    ctx.globalAlpha = 0.25 * light.strength;
    rect(ctx, lx - 6, 31, 13, 7, light.color);
    ctx.globalAlpha = 0.12 * light.strength;
    rect(ctx, lx - 10, 38, 21, 5, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    parka: '#cf6a2c', parkaShade: '#a2501f', parkaLight: '#e48a4c', ruff: '#ece2cc', ruffShade: '#c7b693',
    strap: '#262a33', goggle: '#7fd3ea', hat: '#efe9dc', hatBand: '#3f7fa0', pom: '#d84f6e', scarf: '#2f8a68', scarfDark: '#226650',
  };

  /** The expedition leader: an orange parka with a fur-ruffed hood, goggles up on the forehead. */
  function leaderElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    const step = walk?.moving ? Math.floor(t / 200) % 2 : 0;
    rect(ctx, x - 7, h + 3, 14, 8, V.parka); rect(ctx, x - 7, h + 10, 14, 1, V.ruff);
    if (dir === 'up') {
      // From behind: the back of the hood, its ruff showing at the edges, the goggle strap across.
      rect(ctx, x - 4, h - 10, 8, 1, V.parkaLight); rect(ctx, x - 5, h - 9, 10, 12, V.parka);
      rect(ctx, x - 6, h - 8, 1, 8, V.ruff); rect(ctx, x + 5, h - 8, 1, 8, V.ruff);
      rect(ctx, x - 5, h - 5, 10, 1, V.strap); rect(ctx, x - 1, h - 3, 2, 5, V.parkaShade);
    } else {
      rect(ctx, x - 7, h + 3, 14, 1, V.ruffShade); rect(ctx, x - 6, h + 6, 3, 2, V.parkaShade); rect(ctx, x + 3, h + 6, 3, 2, V.parkaShade);
      // The hood over the head, its fur ruff framing the face, the goggles pushed up.
      rect(ctx, x - 6, h - 10, 12, 2, V.parka); rect(ctx, x - 6, h - 10, 12, 1, V.parkaLight);
      rect(ctx, x - 6, h - 8, 12, 1, V.ruff); rect(ctx, x - 6, h - 7, 1, 9, V.ruff); rect(ctx, x + 5, h - 7, 1, 9, V.ruff);
      rect(ctx, x - 6, h + 1, 1, 1, V.ruffShade); rect(ctx, x + 5, h + 1, 1, 1, V.ruffShade);
      rect(ctx, x - 5, h - 6, 10, 1, V.strap);
      rect(ctx, x - 4 + ex / 2, h - 7, 3, 2, V.goggle); rect(ctx, x + 1 + ex / 2, h - 7, 3, 2, V.goggle);
      rect(ctx, x - 4 + ex / 2, h - 7, 1, 1, '#ffffff');
      // The trunk and tusks stay in front of the parka.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    if (walk) {
      rect(ctx, x - 8, h + 5 + step, 2, 3, V.parkaShade); rect(ctx, x - 8, h + 8 + step, 2, 1, P.elephantShade);
      rect(ctx, x + 6, h + 6 - step, 2, 3, V.parkaShade); rect(ctx, x + 6, h + 9 - step, 2, 1, P.elephantShade);
    } else {
      rect(ctx, x - 8, h + 5 - bob, 4, 1, V.ruff); rect(ctx, x + 4, h + 5 - (1 - bob), 4, 1, V.ruff);
      rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade);
    }
  }

  /** An explorer: a knitted bobble hat over the fins, a green scarf over the lens-coloured parka. */
  function explorerGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 3, y - 12, 6, 1, V.hat); rect(ctx, x - 4, y - 11, 8, 2, V.hat); rect(ctx, x - 4, y - 9, 8, 1, V.hatBand);
    rect(ctx, x - 1, y - 14, 2, 2, V.pom); rect(ctx, x - 2, y - 11, 1, 1, V.hatBand); rect(ctx, x + 1, y - 11, 1, 1, V.hatBand);
    // Seated, the desk hides most of the parka: the scarf is left off so the lens colour shows.
    if (!seated) {
      rect(ctx, x - 4, y, 8, 1, V.scarf);
      if (dir !== 'up') rect(ctx, x + 1, y + 1, 2, 3, V.scarfDark);
    }
    ctx.globalAlpha = 1;
  }

  // Willy as a polar bear: his own drawing (the classic one is not called, so no paper cone).
  const B = {
    fur: '#f7f4ec', furShade: '#d8d4c8', muzzle: '#ebe4d2', line: '#2e3646', nose: '#16161c', ear: '#a7a196',
    scarf: '#d8343a', scarfDark: '#9e2229', fish: '#93b4c9', fishDark: '#5f8299', flake: '#8fb7d6',
  };

  /** Fills the parts in fur after a dark outline one pixel around each of them. */
  function outlined(ctx, parts, at = (dx, dy, w, h, c) => rect(ctx, dx, dy, w, h, c)) {
    for (const [px, py, pw, ph] of parts) at(px - 1, py - 1, pw + 2, ph + 2, B.line);
    for (const [px, py, pw, ph] of parts) at(px, py, pw, ph, B.fur);
  }

  /** Willy as a small polar bear: dark outline, round ears, black eyes and nose, a red scarf. */
  function bearDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    const parts = [[x - 5, y, 10, 7], [x - 7, y + 1 + step, 2, 4], [x + 5, y + 2 - step, 2, 4],
      [x - 4, y - 8, 8, 7], [x - 5, y - 6, 10, 4], [x - 5, y - 10, 3, 3], [x + 2, y - 10, 3, 3]];
    if (!seated) parts.unshift([x - 4, y + 6, 3, 4 - step], [x + 1, y + 6, 3, 3 + step]);
    outlined(ctx, parts);
    rect(ctx, x - 5, y + 6, 10, 1, B.furShade); rect(ctx, x - 4, y - 2, 8, 1, B.furShade);
    rect(ctx, x - 4, y - 9, 1, 1, B.ear); rect(ctx, x + 3, y - 9, 1, 1, B.ear);
    if (!seated) { rect(ctx, x - 4, y + 9 - step, 3, 1, B.furShade); rect(ctx, x + 1, y + 8 + step, 3, 1, B.furShade); }
    rect(ctx, x - 5, y, 10, 2, B.scarf); rect(ctx, x - 5, y + 1, 10, 1, B.scarfDark);
    if (dir === 'up') {
      rect(ctx, x - 1, y + 5, 2, 1, B.furShade);
      rect(ctx, x + 1, y + 2, 2, 4, B.scarf); rect(ctx, x + 1, y + 5, 2, 1, B.scarfDark);
      return;
    }
    rect(ctx, x - 3 + ex, y + 2, 2, 4, B.scarf); rect(ctx, x - 3 + ex, y + 5, 2, 1, B.scarfDark);
    if (asleep) { rect(ctx, x - 3 + ex, y - 5, 2, 1, B.line); rect(ctx, x + 1 + ex, y - 5, 2, 1, B.line); }
    else { rect(ctx, x - 3 + ex, y - 6, 1, 2, B.nose); rect(ctx, x + 2 + ex, y - 6, 1, 2, B.nose); }
    rect(ctx, x - 2 + ex * 2, y - 4, 4, 3, B.muzzle); rect(ctx, x - 1 + ex * 2, y - 4, 2, 1, B.nose);
    rect(ctx, x + ex * 2, y - 2, 1, 1, B.line);
  }

  /** The bear flat on the ice, crossed-out eyes, his scarf flung off, a fish hopping, snowflakes falling. */
  function bearDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    outlined(ctx, [[-12, 5, 6, 2], [-12, 8, 6, 2], [-7, 3, 10, 7], [2, 2, 9, 8], [3, 0, 2, 2], [8, 0, 2, 2], [11, 5, 2, 3]], at);
    at(-7, 9, 10, 1, B.furShade); at(2, 9, 9, 1, B.furShade); at(-13, 5, 1, 2, B.line); at(-13, 8, 1, 2, B.line);
    // Crossed-out eyes, the muzzle and nose.
    for (const ox of [3, 7]) { at(ox, 3, 1, 1, B.line); at(ox + 2, 3, 1, 1, B.line); at(ox + 1, 4, 1, 1, B.line); at(ox, 5, 1, 1, B.line); at(ox + 2, 5, 1, 1, B.line); }
    at(5, 7, 5, 2, B.muzzle); at(11, 5, 2, 3, B.muzzle); at(12, 6, 1, 1, B.nose);
    // The scarf flung behind him.
    at(1, 3, 2, 7, B.scarf); at(-4, 1, 5, 2, B.scarf); at(-8, 0, 4, 1, B.scarfDark); at(-4, 2, 2, 1, B.scarfDark);
    // A fish hopping on the ice beside his head.
    const k = Math.floor(t / 110) % 12, hop = k < 6 ? [0, 2, 4, 5, 4, 2][k] : 0;
    at(15, 7 - hop, 4, 2, B.fish); at(19, 6 - hop, 1, 1, B.fishDark); at(19, 8 - hop, 1, 1, B.fishDark); at(15, 7 - hop, 1, 1, B.nose);
    // Snowflakes drifting down over him.
    for (let i = 0; i < 3; i += 1) {
      const fy = -10 + ((Math.floor(t / 140) + i * 6) % 16), fx = -6 + i * 7 + Math.round(Math.sin(t / 300 + i));
      at(fx, fy, 1, 1, B.flake); at(fx - 1, fy + 1, 3, 1, B.flake); at(fx, fy + 2, 1, 1, B.flake);
    }
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Pack ice: a sealed message frozen in an ice cube; read, a damp greyed sheet in a melt puddle. */
  function iceCube(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x - 1, top + 4, 11, 2, '#b4c9d4');
      rect(ctx, x, top, 9, 6, INK); rect(ctx, x + 1, top + 1, 7, 4, '#d3d8dc');
      rect(ctx, x + 2, top + 2, 5, 1, '#a1a9b0'); rect(ctx, x + 2, top + 4, 3, 1, '#a1a9b0'); rect(ctx, x + 6, top + 3, 1, 1, '#9fb7c6');
      return;
    }
    rect(ctx, x, top, 9, 6, INK);
    rect(ctx, x + 1, top + 1, 7, 4, '#b9e4f4'); rect(ctx, x + 1, top + 1, 7, 1, '#ecfaff'); rect(ctx, x + 7, top + 2, 1, 3, '#86c0d9');
    // The rolled message inside, tied with a ribbon and a snowflake stamp.
    rect(ctx, x + 2, top + 2, 5, 2, '#f6ecd0'); rect(ctx, x + 4, top + 2, 1, 2, '#2f74c8');
    rect(ctx, x + 1, top + 1, 1, 1, '#ffffff');
    sparkle(ctx, x, top, t);
  }

  S.addTheme('polar', {
    floor: packFloor, wall: packWall, aquarium: iceHole, plant: packPlant, door: iglooTunnel,
    chair: packChair, desk: packDesk, rug: packRug, lamp: packLamp, night: '#0a1430',
    characters: { elephant: leaderElephant, goldfish: explorerGoldfish, dunce: bearDunce, dunceFallen: bearDunceFallen },
    envelope: iceCube,
  });
}());

// EGM Office room theme « egypt » (Ancient Egypt): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Ancient Egypt: the scribes' open terrace by the Nile. No wall: the desert opens behind it, with
  // great pyramids on the horizon, palm trees on the banks of the river (a crescent moon and stars
  // at night). Large plain limestone flagstones, a darker processional path to the temple
  // doorway. The desks are scribes' low tables (a papyrus scroll, a palette with reed pens, a small
  // oil lamp before a bronze mirror that glows while the reviewer works), the chairs low stools
  // with gilded edges, a reed mat before the high scribe, papyrus, a date palm, an amphora and a
  // small obelisk in the corners, and the Goldfish live in a lotus pool edged with blue faience.
  // The Elephant is the high scribe (white linen, a broad collar, a striped headcloth), the
  // Goldfish are scribes (a linen headband, a collar), Willy has become a little sphinx.
  const K = {
    sky: '#cfe4ea', skyTop: '#9fcbe0', skyMid: '#b7d8e5', haze: '#f1e2bc', nightSky: '#161544', star: '#eef0ff', moon: '#f6efcf', sun: '#fff2b8',
    dune: '#e6c07a', duneShade: '#cfa25c', pyramid: '#e2b66c', pyramidShade: '#b98944',
    nile: '#3f8fb0', nileLight: '#9fd6e4', bank: '#6f9e44', bankDark: '#557d34',
    palm: '#4f8a3c', palmDark: '#3a6b2e', trunk: '#7a5232', date: '#b8562a',
    stone: '#dcc08a', stoneLight: '#ecd7a6', stoneDark: '#b8975c', stoneDeep: '#8f6f40',
    paintBlue: '#2f5f9e', paintRed: '#b5502f', paintGreen: '#3f8a6a', paintBlack: '#3a2c22', gilt: '#e2b33c', giltLight: '#f5d77a',
    floor: '#d9cba6', joint: '#cfbf98', grain: '#c6b58c', path: '#c7ae7d', pathEdge: '#b39766', pathJoint: '#bea371',
    faience: '#2f7fb5', faienceLight: '#62b3da', faienceDark: '#1f5a86',
    water: '#4aa0b8', waterDeep: '#2f7f98', ripple: '#a8dbe6', pad: '#4f9a5a', padDark: '#3a7a44', lotus: '#f3c3cf', lotusHeart: '#f0c84a',
    cedar: '#9a6a3a', cedarLight: '#b8844c', cedarDark: '#6a4424', cedarDeep: '#4a2e18',
    papyrus: '#efe2b8', papyrusShade: '#d4c08c', ink: '#2a2420', inkRed: '#a8322b',
    bronze: '#b0793a', bronzeLight: '#dcaa60', bronzeDark: '#7d5224', mirrorOff: '#8a6a44',
    flame: '#ffb347', flameHot: '#fff0b0', glow: '#ffd27a',
    reed: '#d2b468', reedDark: '#b39446', reedLight: '#e3ca86',
    clay: '#b5653a', clayDark: '#8a4a2a', clayLight: '#cf8556',
    granite: '#a8665a', graniteLight: '#c4857a', graniteDark: '#7d463c',
    stem: '#5f9a3c', umbel: '#8db84a', umbelDark: '#6e9a34',
  };

  /** Large plain limestone flagstones with faint joints, a few grains of sand, the processional path. */
  function egyptFloor(ctx, w, h, top) {
    rect(ctx, 0, top, w, h - top, K.floor);
    rect(ctx, 0, top, w, 2, K.joint); // the terrace's edge
    for (let y = top + 20; y < h; y += 20) rect(ctx, 0, y, w, 1, K.joint);
    for (let y = top + 2, row = 0; y < h; y += 20, row += 1) {
      for (let x = row % 2 ? 14 : 30; x < w; x += 32) rect(ctx, x, y, 1, Math.min(18, h - y), K.joint);
    }
    for (let i = 0; i < 22; i += 1) {
      const r = hash(i, 53);
      rect(ctx, r % w, top + 3 + ((r >>> 9) % (h - top - 5)), 1, 1, K.grain);
    }
    // The processional path from the doorway up to the high scribe's mat.
    rect(ctx, 148, 80, 24, h - 80, K.path);
    rect(ctx, 147, 80, 1, h - 80, K.pathEdge); rect(ctx, 172, 80, 1, h - 80, K.pathEdge);
    for (let y = 92; y < h; y += 14) rect(ctx, 148, y, 24, 1, K.pathJoint);
  }

  /** A pyramid seen from afar: a lit left face, a shaded right face, faint courses of stone. */
  function pyramid(ctx, cx, base, hgt, dim) {
    for (let i = 0; i < hgt; i += 1) {
      const y = base - hgt + i;
      rect(ctx, cx - i, y, i + 1, 1, dim(K.pyramid));
      rect(ctx, cx + 1, y, i, 1, dim(K.pyramidShade));
      if (i > 2 && i % 3 === 0) { rect(ctx, cx - i, y, i - 1, 1, dim(K.duneShade)); rect(ctx, cx + 2, y, i - 2, 1, dim(K.stoneDeep)); }
    }
  }

  /** A palm tree on the bank: a thin curved trunk under a crown of fronds. */
  function palmTree(ctx, x, base, dim) {
    rect(ctx, x, base - 10, 1, 10, dim(K.trunk)); rect(ctx, x + 1, base - 13, 1, 4, dim(K.trunk));
    const leaf = dim(K.palm), dark = dim(K.palmDark);
    rect(ctx, x - 3, base - 14, 4, 1, leaf); rect(ctx, x + 2, base - 14, 4, 1, leaf); rect(ctx, x - 1, base - 15, 4, 1, leaf);
    rect(ctx, x - 4, base - 13, 2, 1, dark); rect(ctx, x + 5, base - 13, 2, 1, dark); rect(ctx, x - 5, base - 12, 1, 1, dark); rect(ctx, x + 7, base - 12, 1, 1, dark);
  }

  /**
   * No wall: the open desert behind the scribes' terrace. A wide sky, three great pyramids on the
   * left and three on the right (the centre stays open sky and dunes behind the pool), the Nile
   * and its green bank lined with palm trees, then the sand up to the terrace. At night the sky
   * turns deep indigo with stars and a crescent moon reflected in the river.
   */
  function egyptWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.nightSky, night * 0.5) : c);
    const sky = (c) => mix(c, K.nightSky, night);
    rect(ctx, 0, 0, w, height, sky(K.sky));
    rect(ctx, 0, 0, w, 5, sky(K.skyTop)); rect(ctx, 0, 5, w, 3, sky(K.skyMid));
    if (night < 0.6) rect(ctx, 0, 20, w, 3, mix(K.haze, K.nightSky, night));
    if (night > 0.4) {
      ctx.globalAlpha = Math.min(1, (night - 0.4) * 2);
      for (let i = 0; i < 26; i += 1) { const r = hash(i, 61); rect(ctx, r % w, 1 + ((r >>> 8) % 17), 1, 1, K.star); }
      // A crescent moon: a disc, then the sky over most of it.
      rect(ctx, 121, 4, 4, 6, K.moon); rect(ctx, 120, 5, 6, 4, K.moon);
      rect(ctx, 122, 4, 4, 5, sky(K.sky)); rect(ctx, 123, 5, 4, 3, sky(K.sky));
      ctx.globalAlpha = 1;
    } else {
      rect(ctx, 229, 4, 6, 6, K.sun); rect(ctx, 228, 5, 8, 4, K.sun);
    }
    // Far dunes, then the pyramids standing on them.
    for (let x = 0; x < w; x += 2) {
      const top = 26 - Math.round(1.5 * Math.sin(x / 13) + Math.sin(x / 5));
      rect(ctx, x, top, 2, 31 - top, dim(x % 6 ? K.dune : K.duneShade));
    }
    pyramid(ctx, 104, 29, 9, dim); pyramid(ctx, 76, 29, 15, dim); pyramid(ctx, 38, 29, 22, dim);
    pyramid(ctx, 214, 29, 8, dim); pyramid(ctx, 286, 29, 13, dim); pyramid(ctx, 252, 29, 20, dim);
    // The Nile and its bank.
    rect(ctx, 0, 29, w, 3, dim(K.nile));
    for (let i = 0; i < 14; i += 1) { const r = hash(i, 13); rect(ctx, r % (w - 3), 29 + ((r >>> 6) % 3), 3, 1, dim(K.nileLight)); }
    if (night > 0.4) rect(ctx, 121, 30, 4, 1, K.moon); // the moon on the water
    rect(ctx, 0, 32, w, 3, dim(K.bank)); rect(ctx, 0, 32, w, 1, dim(K.bankDark));
    for (const px of [10, 58, 120, 196, 232, 300]) palmTree(ctx, px, 34, dim);
    // The sand up to the terrace.
    rect(ctx, 0, 35, w, 5, dim(K.dune)); rect(ctx, 0, 35, w, 1, dim(K.duneShade));
    for (let x = 3; x < w; x += 11) rect(ctx, x + (hash(x, 7) % 5), 37 + (hash(x, 9) % 2), 3, 1, dim(K.duneShade));
  }

  /** The lotus pool: a basin edged with blue faience tiles, lotus pads, ripples spreading. */
  function lotusPool(ctx, x, y, t) {
    rect(ctx, x - 3, y - 2, 46, 25, K.faienceDark);
    for (let i = 0; i < 46; i += 4) {
      rect(ctx, x - 3 + i, y - 2, 3, 2, i % 8 ? K.faience : K.faienceLight);
      rect(ctx, x - 3 + i, y + 21, 3, 2, i % 8 ? K.faienceLight : K.faience);
    }
    for (let j = 2; j < 20; j += 4) { rect(ctx, x - 3, y + j, 2, 3, j % 8 ? K.faience : K.faienceLight); rect(ctx, x + 41, y + j, 2, 3, j % 8 ? K.faienceLight : K.faience); }
    rect(ctx, x, y, 40, 20, K.water); rect(ctx, x, y + 13, 40, 7, K.waterDeep);
    const k = Math.floor(t / 260) % 6;
    if (k < 5) {
      rect(ctx, x + 28 - k, y + 4, 2 + k * 2, 1, K.ripple); rect(ctx, x + 28 - k, y + 8 + Math.floor(k / 2), 2 + k * 2, 1, K.ripple);
      rect(ctx, x + 27 - k, y + 5, 1, 3 + Math.floor(k / 2), K.ripple); rect(ctx, x + 30 + k, y + 5, 1, 3 + Math.floor(k / 2), K.ripple);
    }
    rect(ctx, x + 2, y + 14, 7, 3, K.pad); rect(ctx, x + 5, y + 14, 1, 2, K.padDark);
    rect(ctx, x + 31, y + 15, 6, 3, K.pad); rect(ctx, x + 33, y + 15, 1, 1, K.padDark);
    // A lotus in flower, its petals opening and closing a little.
    const open = Math.floor(t / 900) % 2;
    rect(ctx, x + 4 - open, y + 12, 5 + open * 2, 2, K.lotus); rect(ctx, x + 5, y + 10, 3, 2, K.lotus); rect(ctx, x + 6, y + 12, 1, 1, K.lotusHeart);
    S.swimmer(ctx, x + 14, y + 8, t);
    rect(ctx, x + 2 + Math.floor(t / 200) % 36, y + 2 + Math.round(Math.sin(t / 320)), 2, 1, K.ripple);
  }

  /** In the corners: papyrus, a date palm, an amphora and a small obelisk. */
  function egyptPlant(ctx, x, y) {
    if (y < 100 && x < 100) {
      rect(ctx, x + 2, y + 14, 8, 6, K.faience); rect(ctx, x + 1, y + 13, 10, 2, K.faienceLight); rect(ctx, x + 2, y + 18, 8, 1, K.faienceDark);
      for (const [sx, sy] of [[2, 5], [5, 2], [8, 4]]) rect(ctx, x + sx + 1, y + sy + 2, 1, 13 - sy, K.stem);
      for (const [sx, sy] of [[2, 5], [5, 2], [8, 4]]) {
        rect(ctx, x + sx - 1, y + sy, 5, 1, K.umbel); rect(ctx, x + sx, y + sy + 1, 3, 1, K.umbelDark); rect(ctx, x + sx - 2, y + sy - 1, 2, 1, K.umbel); rect(ctx, x + sx + 3, y + sy - 1, 2, 1, K.umbel);
      }
      return;
    }
    if (y < 100) {
      rect(ctx, x + 3, y + 14, 6, 6, K.clay); rect(ctx, x + 2, y + 15, 8, 4, K.clay); rect(ctx, x + 3, y + 13, 6, 1, K.clayDark);
      rect(ctx, x + 3, y + 16, 6, 1, K.clayLight); rect(ctx, x + 3, y + 19, 6, 1, K.clayDark);
      rect(ctx, x + 5, y + 6, 2, 7, K.trunk); rect(ctx, x + 5, y + 8, 2, 1, K.cedarDeep); rect(ctx, x + 5, y + 11, 2, 1, K.cedarDeep);
      rect(ctx, x + 1, y + 3, 5, 1, K.palm); rect(ctx, x + 6, y + 3, 5, 1, K.palm); rect(ctx, x + 3, y + 1, 6, 2, K.palm);
      rect(ctx, x, y + 4, 2, 2, K.palmDark); rect(ctx, x + 10, y + 4, 2, 2, K.palmDark); rect(ctx, x + 5, y, 2, 1, K.palmDark);
      rect(ctx, x + 4, y + 5, 1, 2, K.date); rect(ctx, x + 7, y + 5, 1, 2, K.date);
      return;
    }
    if (x < 100) {
      rect(ctx, x + 3, y + 1, 6, 1, K.clayDark); rect(ctx, x + 4, y + 2, 4, 4, K.clay);
      rect(ctx, x + 2, y + 3, 1, 4, K.clayDark); rect(ctx, x + 9, y + 3, 1, 4, K.clayDark);
      rect(ctx, x + 2, y + 6, 8, 10, K.clay); rect(ctx, x + 1, y + 8, 10, 6, K.clay);
      rect(ctx, x + 3, y + 7, 2, 6, K.clayLight); rect(ctx, x + 1, y + 10, 10, 1, K.paintBlack); rect(ctx, x + 2, y + 12, 8, 1, K.paintBlack);
      rect(ctx, x + 9, y + 8, 2, 6, K.clayDark); rect(ctx, x + 4, y + 16, 4, 2, K.clayDark); rect(ctx, x + 3, y + 18, 6, 2, K.clay);
      return;
    }
    rect(ctx, x + 1, y + 17, 10, 3, K.stoneDark); rect(ctx, x + 1, y + 17, 10, 1, K.stoneLight);
    rect(ctx, x + 3, y + 4, 6, 13, K.granite); rect(ctx, x + 4, y + 3, 4, 1, K.granite);
    rect(ctx, x + 7, y + 4, 2, 13, K.graniteDark); rect(ctx, x + 3, y + 4, 1, 13, K.graniteLight);
    rect(ctx, x + 5, y + 1, 2, 2, K.gilt); rect(ctx, x + 4, y + 2, 1, 1, K.giltLight); rect(ctx, x + 6, y, 1, 1, K.gilt);
    for (const gy of [6, 10, 14]) rect(ctx, x + 5, y + gy, 2, 2, K.graniteDark);
  }

  /** The temple doorway under a plain gorge cornice, its cedar leaves studded with bronze. */
  function egyptDoor(ctx, x, y) {
    rect(ctx, x - 5, y - 8, 34, 1, K.stoneLight); rect(ctx, x - 4, y - 7, 32, 3, K.stone);
    rect(ctx, x - 4, y - 7, 32, 1, K.stoneDark); rect(ctx, x - 3, y - 4, 30, 1, K.stoneDeep);
    rect(ctx, x - 3, y - 3, 4, 13, K.stoneLight); rect(ctx, x + 23, y - 3, 4, 13, K.stoneDark);
    rect(ctx, x + 1, y - 3, 22, 13, K.cedarDeep);
    for (const lx of [x + 2, x + 12]) {
      rect(ctx, lx, y - 2, 10, 12, K.cedar); rect(ctx, lx, y - 2, 10, 1, K.cedarLight);
      for (let i = 2; i < 10; i += 3) rect(ctx, lx + i, y - 1, 1, 11, K.cedarDark);
      rect(ctx, lx + 1, y + 1, 1, 1, K.bronzeLight); rect(ctx, lx + 8, y + 1, 1, 1, K.bronzeLight);
      rect(ctx, lx + 1, y + 6, 1, 1, K.bronzeLight); rect(ctx, lx + 8, y + 6, 1, 1, K.bronzeLight);
    }
    rect(ctx, x + 11, y + 3, 2, 2, K.bronze);
  }

  /** A low cedar stool with a woven back and gilded edges, behind the seated character. */
  function egyptChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, K.cedarDark);
    rect(ctx, x - 5, y - 14, 10, 7, K.reed);
    for (let i = 0; i < 10; i += 2) rect(ctx, x - 5 + i, y - 13 + (i % 4 ? 0 : 1), 1, 5, K.reedDark);
    rect(ctx, x - 6, y - 15, 12, 1, K.gilt); rect(ctx, x - 6, y - 15, 1, 9, K.gilt); rect(ctx, x + 5, y - 15, 1, 9, K.gilt);
  }

  /**
   * A scribe's low table seen from the front: a papyrus scroll on the left, a palette with reed
   * pens and two inks, a small oil lamp before a bronze mirror (the office's monitor) that glows
   * while the reviewer works, and a faience inlay of the lens colour on the front.
   */
  function egyptDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 13, y + 10, 3, 4, K.cedarDark); rect(ctx, x + 10, y + 10, 3, 4, K.cedarDark);
    rect(ctx, x - 14, y + 2, 28, 9, K.cedar); rect(ctx, x - 14, y + 10, 28, 1, K.cedarDeep);
    rect(ctx, x - 14, y, 28, 2, K.cedarLight); rect(ctx, x - 14, y + 2, 28, 1, K.cedarDark);
    rect(ctx, x - 11, y + 3, 9, 6, K.gilt);
    rect(ctx, x - 10, y + 4, 7, 4, accent); rect(ctx, x - 10, y + 4, 7, 1, mix(accent, '#ffffff', 0.35));
    for (let i = 0; i < 3; i += 1) rect(ctx, x + 1 + i * 4, y + 5, 2, 2, K.gilt);
    // The papyrus scroll, part unrolled, a few glyph marks on it.
    rect(ctx, x - 13, y - 2, 10, 2, K.papyrus); rect(ctx, x - 13, y - 3, 2, 3, K.papyrusShade);
    rect(ctx, x - 10, y - 2, 1, 1, K.ink); rect(ctx, x - 8, y - 2, 2, 1, K.ink); rect(ctx, x - 5, y - 2, 1, 1, K.inkRed);
    // The palette: two inks, black and red, and a reed pen.
    rect(ctx, x - 2, y - 1, 6, 1, K.cedarLight); rect(ctx, x - 1, y - 1, 1, 1, K.ink); rect(ctx, x + 1, y - 1, 1, 1, K.inkRed);
    rect(ctx, x + 3, y - 4, 1, 3, K.reedDark); rect(ctx, x + 2, y - 5, 1, 1, K.reedDark);
    // The bronze mirror on its stand, the small oil lamp before it.
    rect(ctx, x + 6, y - 12, 6, 9, K.bronzeDark); rect(ctx, x + 5, y - 11, 8, 7, K.bronzeDark);
    const flick = Math.floor(t / 150) % 3;
    rect(ctx, x + 6, y - 11, 6, 7, lit ? (flick === 1 ? K.glow : K.bronzeLight) : K.mirrorOff);
    rect(ctx, x + 7, y - 10, 2, 2, lit ? K.flameHot : K.bronze);
    rect(ctx, x + 8, y - 3, 2, 3, K.bronzeDark); rect(ctx, x + 6, y - 1, 6, 1, K.bronzeDark);
    rect(ctx, x + 10, y - 2, 4, 2, K.clay); rect(ctx, x + 13, y - 3, 1, 1, K.clayDark);
    if (lit) {
      rect(ctx, x + 13, y - 5 - (flick === 2 ? 1 : 0), 1, 2, K.flame); rect(ctx, x + 13, y - 4, 1, 1, K.flameHot);
      ctx.globalAlpha = 0.25;
      rect(ctx, x + 3, y - 14, 13, 14, K.glow);
      ctx.globalAlpha = 1;
    }
  }

  /** A woven reed mat before the high scribe's table, its border painted green and red. */
  function egyptRug(ctx, x, y, w, h) {
    rect(ctx, x, y, w, h, K.reed);
    for (let j = 4; j < h - 4; j += 3) rect(ctx, x + 3, y + j, w - 6, 1, K.reedDark);
    for (let i = 6; i < w - 4; i += 8) rect(ctx, x + i, y + 4, 1, h - 8, K.reedLight);
    rect(ctx, x, y, w, 2, K.paintGreen); rect(ctx, x, y + h - 2, w, 2, K.paintGreen);
    rect(ctx, x, y + 2, w, 1, K.paintRed); rect(ctx, x, y + h - 3, w, 1, K.paintRed);
    rect(ctx, x, y, 2, h, K.paintGreen); rect(ctx, x + w - 2, y, 2, h, K.paintGreen);
  }

  /** A bronze oil lamp on a tall stand at the edge of the terrace, its flame taking the stage colour. */
  function egyptLamp(ctx, x, light, t = 0) {
    rect(ctx, x, 35, 1, 5, K.bronzeDark); rect(ctx, x - 2, 39, 5, 1, K.bronzeDark);
    rect(ctx, x - 4, 32, 9, 2, K.bronze); rect(ctx, x - 4, 32, 9, 1, K.bronzeLight); rect(ctx, x - 3, 34, 7, 1, K.bronzeDark);
    rect(ctx, x + 5, 32, 2, 1, K.bronze); rect(ctx, x - 1, 35, 3, 1, K.bronzeDark);
    if (!light) return;
    const f = Math.floor(t / 140 + x) % 3;
    rect(ctx, x + 5, 30 - (f === 1 ? 1 : 0), 2, 2, mix(K.flame, light.color, 0.5)); rect(ctx, x + 6, 31, 1, 1, K.flameHot);
    ctx.globalAlpha = 0.25 * light.strength;
    rect(ctx, x - 6, 30, 15, 6, light.color);
    ctx.globalAlpha = (0.1 + f * 0.02) * light.strength;
    rect(ctx, x - 10, 36, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    linen: '#f4f0e4', linenShade: '#dcd5c2', blue: '#2c4fa0', gold: '#f0c43c', goldDark: '#c8962a', bead: '#c9442e',
  };

  /** A broad collar: rows of gold and blue beads over the chest, `w` wide from x. */
  function collar(ctx, x, y, w) {
    rect(ctx, x, y, w, 1, V.gold);
    for (let i = 0; i < w; i += 2) rect(ctx, x + i, y + 1, 1, 1, V.blue);
    for (let i = 1; i < w; i += 2) rect(ctx, x + i, y + 1, 1, 1, V.goldDark);
  }

  /** The high scribe: white linen robe, a broad collar, a headcloth striped blue and gold. */
  function scribeElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    rect(ctx, x - 6, h + 3, 12, 8, V.linen); rect(ctx, x - 6, h + 9, 12, 1, V.linenShade); rect(ctx, x + 4, h + 4, 2, 6, V.linenShade);
    if (dir === 'up') {
      rect(ctx, x - 5, h + 3, 10, 1, V.gold);
    } else {
      collar(ctx, x - 5, h + 3, 10); rect(ctx, x - 4, h + 5, 8, 1, V.bead);
      // The trunk and tusks stay in front of the robe.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    // Seated, the hands rest on the table, over the robe.
    if (!walk) { rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade); }
    // The headcloth over the head, its striped lappets over the ears.
    rect(ctx, x - 6, h - 9, 12, 4, V.gold); rect(ctx, x - 5, h - 10, 10, 1, V.gold);
    rect(ctx, x - 6, h - 8, 12, 1, V.blue); rect(ctx, x - 6, h - 6, 12, 1, V.blue);
    if (dir === 'up') {
      rect(ctx, x - 5, h - 5, 10, 5, V.gold); rect(ctx, x - 5, h - 4, 10, 1, V.blue); rect(ctx, x - 5, h - 2, 10, 1, V.blue);
      rect(ctx, x - 1, h, 2, 3, V.goldDark);
    }
    for (const lx of [x - 9, x + 6]) {
      rect(ctx, lx, h - 5, 3, 7, V.gold); rect(ctx, lx, h - 4, 3, 1, V.blue); rect(ctx, lx, h - 2, 3, 1, V.blue); rect(ctx, lx, h, 3, 1, V.blue);
    }
  }

  /** A scribe: a linen headband tied behind, a small broad collar over the lens tunic, a kilt. */
  function scribeGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 4, y - 8, 8, 1, V.linen); rect(ctx, x - 3, y - 9, 6, 1, V.linen);
    rect(ctx, dir === 'right' ? x - 6 : x + 4, y - 8, 2, 1, V.linenShade); rect(ctx, dir === 'right' ? x - 6 : x + 5, y - 7, 1, 2, V.linenShade);
    if (dir !== 'up') { rect(ctx, x - 3, y, 6, 1, V.gold); rect(ctx, x - 2, y + 1, 1, 1, V.blue); rect(ctx, x + 1, y + 1, 1, 1, V.blue); }
    if (!seated) { rect(ctx, x - 4, y + 6, 8, 2, V.linen); rect(ctx, x - 4, y + 7, 8, 1, V.linenShade); }
    ctx.globalAlpha = 1;
  }

  // Willy as a little sphinx: his own drawing (the classic one is not called, so no paper cone).
  const L = {
    body: '#c88a2c', shade: '#9a6418', light: '#e9bb62', face: '#e2a95a', line: '#4a2a10', tuft: '#5a3412',
  };

  /** The striped headdress: a crown over the head and lappets falling on the shoulders. */
  function headdress(ctx, x, y, back) {
    rect(ctx, x - 3, y - 13, 6, 1, L.line); rect(ctx, x - 4, y - 12, 8, 1, L.line); rect(ctx, x - 5, y - 11, 10, 2, L.line);
    rect(ctx, x - 6, y - 9, 12, 10, L.line);
    rect(ctx, x - 3, y - 12, 6, 1, V.gold); rect(ctx, x - 4, y - 11, 8, 1, V.blue); rect(ctx, x - 4, y - 10, 8, 1, V.gold);
    rect(ctx, x - 5, y - 9, 10, 1, V.blue); rect(ctx, x - 5, y - 8, 10, 1, V.gold);
    rect(ctx, x - 5, y - 7, 2, 8, V.gold); rect(ctx, x + 3, y - 7, 2, 8, V.gold);
    for (const sy of [-6, -4, -2, 0]) { rect(ctx, x - 5, y + sy, 2, 1, V.blue); rect(ctx, x + 3, y + sy, 2, 1, V.blue); }
    if (back) {
      rect(ctx, x - 3, y - 7, 6, 7, V.gold);
      for (const sy of [-6, -4, -2]) rect(ctx, x - 3, y + sy, 6, 1, V.blue);
    }
  }

  /** Willy as a small sphinx: lion body, striped blue-and-gold headdress, a tufted tail. */
  function sphinxDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    const sway = asleep ? 0 : Math.round(Math.sin(t / 300));
    // The lion tail beside him, away from where he faces, its dark tuft swaying.
    const back = mirrored(ctx, x, y, dir === 'right');
    if (dir !== 'up') {
      back(5, 5, 3, 1, L.line); back(7, 1 + sway, 1, 5 - sway, L.line); back(7, 2 + sway, 1, 3, L.body);
      back(6, -1 + sway, 3, 3, L.tuft);
    }
    if (!seated) {
      rect(ctx, x - 4, y + 6, 3, 4 - step, L.line); rect(ctx, x - 3, y + 6, 1, 3 - step, L.body);
      rect(ctx, x + 1, y + 6, 3, 3 + step, L.line); rect(ctx, x + 2, y + 6, 1, 2 + step, L.body);
    }
    // The lion body, a lighter chest, the front paws.
    rect(ctx, x - 5, y, 10, 7, L.line); rect(ctx, x - 4, y, 8, 6, L.body); rect(ctx, x - 4, y + 5, 8, 1, L.shade);
    if (dir !== 'up') rect(ctx, x - 2 + ex, y + 1, 4, 3, L.light);
    rect(ctx, x - 7, y + 1 + step, 2, 5, L.line); rect(ctx, x - 6, y + 2 + step, 1, 3, L.body);
    rect(ctx, x + 5, y + 2 - step, 2, 5, L.line); rect(ctx, x + 5, y + 3 - step, 1, 3, L.body);
    headdress(ctx, x, y, dir === 'up');
    if (dir === 'up') {
      // From behind: the headdress gathered in a queue, the tail curling up the back.
      rect(ctx, x - 1, y + 1, 2, 3, V.goldDark); rect(ctx, x - 1, y + 2, 2, 1, V.blue);
      rect(ctx, x + 3, y + 3, 1, 3, L.line); rect(ctx, x + 3, y + 1 + sway, 2, 2, L.tuft);
      return;
    }
    rect(ctx, x - 3, y - 7, 6, 6, L.face); rect(ctx, x - 3, y - 7, 6, 1, V.gold); rect(ctx, x - 3, y - 2, 6, 1, L.shade);
    if (asleep) { rect(ctx, x - 3, y - 5, 2, 1, L.line); rect(ctx, x + 1, y - 5, 2, 1, L.line); }
    else { rect(ctx, x - 2 + ex, y - 5, 1, 1, P.eye); rect(ctx, x + 1 + ex, y - 5, 1, 1, P.eye); }
    rect(ctx, x - 1 + ex, y - 3, 2, 1, L.shade);
  }

  /** The sphinx flat on the floor: crossed-out eyes, his headdress slipped off rocking, a scroll unrolling. */
  function sphinxDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const sway = Math.round(Math.sin(t / 300));
    // The scroll he carried, unrolling away from him, then rolled up again.
    const k = Math.floor(t / 220) % 9;
    at(-6 - k, 10, k + 1, 1, K.papyrus); at(-6 - k, 11, k + 1, 1, L.shade);
    at(-9 - k, 9, 3, 3, L.line); at(-8 - k, 10, 1, 1, K.papyrus);
    // Tail, hind legs, the lion body.
    at(-16, 6 + sway, 5, 1, L.line); at(-18, 5 + sway, 2, 3, L.tuft);
    at(-12, 7, 4, 3, L.line); at(-11, 8, 2, 1, L.body);
    at(-10, 3, 12, 1, L.line); at(-11, 4, 14, 6, L.line); at(-10, 4, 11, 5, L.body); at(-8, 8, 9, 1, L.light);
    at(-9, 5, 6, 1, L.shade);
    // Front paws stretched out under the chin.
    at(0, 9, 8, 2, L.line); at(1, 9, 5, 1, L.body);
    // His bare head on its side, crossed-out eyes.
    at(2, 2, 9, 8, L.line); at(3, 3, 7, 6, L.face); at(3, 3, 7, 1, L.shade);
    at(4, 4, 1, 1, P.eye); at(6, 4, 1, 1, P.eye); at(5, 5, 1, 1, P.eye); at(4, 6, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    at(9, 6, 1, 1, L.shade);
    // The headdress, slipped off and rocking on the floor.
    const rock = Math.round(Math.sin(t / 200));
    at(12, 5 + rock, 3, 4, V.gold); at(15, 5 - rock, 3, 4, V.gold);
    at(12, 6 + rock, 3, 1, V.blue); at(15, 6 - rock, 3, 1, V.blue); at(12, 8 + rock, 3, 1, V.blue); at(15, 8 - rock, 3, 1, V.blue);
    at(11, 10, 8, 1, L.line);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Ancient Egypt: a rolled papyrus tied with a cord and a wax seal; read, it lies unrolled, greyed. */
  function sealedScroll(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x, top, 9, 6, INK); rect(ctx, x + 1, top + 1, 7, 4, '#d9d3c4');
      rect(ctx, x, top, 1, 6, '#a8a090'); rect(ctx, x + 8, top, 1, 6, '#a8a090');
      rect(ctx, x + 2, top + 2, 3, 1, '#aaa394'); rect(ctx, x + 2, top + 3, 4, 1, '#aaa394');
      rect(ctx, x + 6, top + 2, 1, 1, '#9a6a62');
      return;
    }
    rect(ctx, x, top + 1, 9, 5, INK);
    rect(ctx, x + 1, top + 2, 7, 3, '#ecd9a0'); rect(ctx, x + 1, top + 2, 7, 1, '#f7ebc4');
    rect(ctx, x + 1, top + 2, 1, 3, '#c9ad6a'); rect(ctx, x + 7, top + 2, 1, 3, '#c9ad6a');
    rect(ctx, x + 4, top + 1, 1, 5, '#2f6f8f');
    rect(ctx, x + 3, top + 3, 3, 3, '#a8322b'); rect(ctx, x + 4, top + 3, 1, 1, '#d4554a');
    rect(ctx, x + 6, top + 6, 1, 1, '#2f6f8f');
    sparkle(ctx, x, top, t);
  }

  S.addTheme('egypt', {
    floor: egyptFloor, wall: egyptWall, aquarium: lotusPool, plant: egyptPlant, door: egyptDoor,
    chair: egyptChair, desk: egyptDesk, rug: egyptRug, lamp: egyptLamp, night: '#141236',
    characters: { elephant: scribeElephant, goldfish: scribeGoldfish, dunce: sphinxDunce, dunceFallen: sphinxDunceFallen },
    envelope: sealedScroll,
  });
}());

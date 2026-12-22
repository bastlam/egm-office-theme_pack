// EGM Office room theme « japanesegarden » (Japanese garden): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Japanese garden: a quiet garden around a wooden pavilion, in spring. A low plastered wall
  // with a tiled coping runs across the back, cherry trees in blossom behind it, mountains in the
  // mist and a far pagoda roofline, a bamboo grove on the right, stone lanterns at its foot (lit
  // at night, under a full moon). Raked white gravel with a few long rake lines and moss patches,
  // stepping stones from the gate up to the head gardener's tatami. The desks are low writing
  // tables (a scroll, an ink stone and a brush, a paper lantern that glows while the reviewer
  // works), the chairs low wooden backrests, a bonsai pine, a bamboo clump and a stone lantern in
  // the corners, and the Goldfish live in a koi pond. The Elephant is the head gardener (wide
  // straw hat, indigo jacket), the Goldfish are apprentices (a white headband, a sash), Willy has
  // become a tanuki in a little straw hat.
  const K = {
    sky: '#d6e8ec', skyTop: '#bcd9e4', nightSky: '#141a36', star: '#e8ecff', moon: '#f6f1d4',
    mountain: '#a9bcc6', mountainFar: '#c4d2d8', mist: '#e8eff0', pagoda: '#8b9aa6',
    blossom: '#f3b6c7', blossomLight: '#fbd9e3', blossomDark: '#dc8ea6', blossomNight: '#9d93b4', branch: '#4a3632',
    bamboo: '#86b35a', bambooDark: '#5e8c3e', bambooLeaf: '#4c8238',
    plaster: '#efe6d2', plasterShade: '#dcd0b6', tile: '#4d5763', tileLight: '#6f7b87', tileDark: '#2e353d',
    stone: '#a9a59b', stoneLight: '#c8c4b9', stoneDark: '#85817a', glow: '#ffd98a', glowHot: '#fff2c4',
    gravel: '#e6e2d8', rake: '#d7d2c5', speck: '#c9c3b5', moss: '#93b36c', mossDark: '#78994f',
    wood: '#8a5a3a', woodLight: '#a8754f', woodDark: '#5c3a25',
    tatami: '#cfc787', tatamiLine: '#b8af6c', tatamiEdge: '#36463a',
    water: '#5a9db0', waterDeep: '#3f7d92', ripple: '#a9d6e0', lily: '#5e9a4a', lilyDark: '#41783a', lotus: '#f6c6d4',
    paper: '#f6efdc', paperOff: '#cfc6b0', frame: '#3b2f2a', ink: '#2a2a30',
    pine: '#3f7a46', pineDark: '#2b5a35', pot: '#6a7a8c', potDark: '#4b586a',
  };

  /** Raked gravel, almost plain: a few long rake lines, two moss patches, the stepping stones of the path. */
  function gardenFloor(ctx, w, h, top) {
    rect(ctx, 0, top, w, h - top, K.gravel);
    rect(ctx, 0, top, w, 2, K.speck); // the wall's shadow on the gravel
    for (let y = top + 9; y < h; y += 16) rect(ctx, 0, y, w, 1, K.rake);
    for (let i = 0; i < 26; i += 1) {
      const r = hash(i, 41);
      rect(ctx, r % w, top + 2 + ((r >>> 9) % (h - top - 4)), 1, 1, K.speck);
    }
    for (const [mx, my] of [[22, 70], [286, 124], [74, 170]]) {
      rect(ctx, mx, my, 12, 3, K.moss); rect(ctx, mx + 2, my - 1, 7, 1, K.moss);
      rect(ctx, mx + 1, my + 3, 9, 1, K.mossDark); rect(ctx, mx + 3, my + 1, 2, 1, K.mossDark);
    }
    // Stepping stones from the gate up to the tatami.
    for (let y = top + 42, i = 0; y < h - 6; y += 10, i += 1) {
      const sx = w / 2 - 5 + (i % 2 ? 3 : -2);
      rect(ctx, sx + 1, y, 9, 6, K.stone); rect(ctx, sx, y + 1, 11, 4, K.stone);
      rect(ctx, sx + 2, y, 6, 1, K.stoneLight); rect(ctx, sx + 1, y + 5, 9, 1, K.stoneDark);
    }
  }

  /** A stone lantern standing at the foot of the wall, its window lit at night. */
  function wallLantern(ctx, x, night, dim) {
    rect(ctx, x - 3, 36, 7, 3, dim(K.stoneDark)); rect(ctx, x - 1, 31, 3, 5, dim(K.stone));
    rect(ctx, x - 2, 28, 5, 3, dim(K.stone)); rect(ctx, x - 4, 26, 9, 2, dim(K.stoneDark)); rect(ctx, x, 25, 1, 1, dim(K.stoneDark));
    rect(ctx, x - 1, 28, 3, 2, night > 0.3 ? K.glowHot : dim(K.stoneDark));
    if (night > 0.3) {
      ctx.globalAlpha = 0.45 * night;
      rect(ctx, x - 5, 26, 11, 7, K.glow);
      ctx.globalAlpha = 1;
    }
  }

  /** A cherry tree behind the wall: a dark trunk and branches under clouds of blossom. */
  function cherry(ctx, cx, night, dim) {
    const b = mix(K.blossom, K.blossomNight, night * 0.7);
    rect(ctx, cx - 1, 10, 3, 12, dim(K.branch)); rect(ctx, cx - 6, 9, 6, 1, dim(K.branch)); rect(ctx, cx + 2, 7, 6, 1, dim(K.branch));
    for (const [dx, dy, bw, bh] of [[-13, 4, 10, 6], [-6, 1, 12, 7], [3, 2, 11, 6], [-10, 9, 8, 4], [5, 8, 9, 4]]) {
      rect(ctx, cx + dx, dy, bw, bh, b);
    }
    if (night < 0.5) {
      for (const [dx, dy] of [[-10, 5], [-3, 2], [6, 3], [9, 9], [-8, 10]]) rect(ctx, cx + dx, dy, 3, 1, K.blossomLight);
      for (const [dx, dy] of [[-12, 8], [-1, 6], [11, 6]]) rect(ctx, cx + dx, dy, 2, 1, K.blossomDark);
    }
  }

  /**
   * The garden wall: sky, mountains in the mist and a far pagoda, cherry trees in blossom and a
   * bamboo grove behind a plastered wall with a tiled coping, stone lanterns at its foot. At night
   * the sky turns dark blue with stars and a full moon, the blossom pales, the lanterns are lit.
   */
  function gardenWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.nightSky, night * 0.55) : c);
    rect(ctx, 0, 0, w, height, mix(K.sky, K.nightSky, night));
    rect(ctx, 0, 0, w, 5, mix(K.skyTop, K.nightSky, night));
    if (night > 0.5) {
      ctx.globalAlpha = (night - 0.5) * 2;
      for (let i = 0; i < 18; i += 1) { const r = hash(i, 77); rect(ctx, r % w, (r >>> 8) % 12, 1, 1, K.star); }
      rect(ctx, 113, 2, 6, 8, K.moon); rect(ctx, 112, 3, 8, 6, K.moon); rect(ctx, 114, 4, 2, 2, '#e4dcb8');
      ctx.globalAlpha = 1;
    }
    // Mountains in the mist, and the far roofline of a pagoda.
    for (let x = 0; x < w; x += 2) {
      const far = 11 - Math.round(4 * Math.sin(x / 37) + 2 * Math.sin(x / 13));
      rect(ctx, x, far, 2, 22 - far, dim(K.mountainFar));
      const near = 16 - Math.round(3 * Math.sin(x / 23 + 2));
      rect(ctx, x, near, 2, 22 - near, dim(K.mountain));
    }
    const pg = dim(K.pagoda);
    rect(ctx, 252, 6, 1, 3, pg);
    for (const [dy, hw] of [[9, 5], [13, 7], [17, 9]]) { rect(ctx, 252 - hw, dy, hw * 2 + 1, 1, pg); rect(ctx, 252 - hw + 2, dy + 1, hw * 2 - 3, 3, pg); }
    ctx.globalAlpha = 0.7;
    rect(ctx, 0, 17, w, 4, dim(K.mist));
    ctx.globalAlpha = 1;
    // Cherry trees (none behind the pond) and the bamboo grove on the right.
    for (const cx of [28, 92, 212]) cherry(ctx, cx, night, dim);
    for (let sx = 280; sx < w; sx += 5) {
      const top = 1 + (hash(sx, 5) % 5);
      rect(ctx, sx, top, 2, 22 - top, dim(sx % 10 ? K.bamboo : K.bambooDark));
      for (let ny = top + 4; ny < 21; ny += 6) rect(ctx, sx, ny, 2, 1, dim(K.bambooDark));
      rect(ctx, sx + 2, top + 3, 3, 1, dim(K.bambooLeaf)); rect(ctx, sx - 2, top + 8, 3, 1, dim(K.bambooLeaf));
    }
    // The wall: its tiled coping, the plaster between wooden posts, a stone base.
    rect(ctx, 0, 20, w, 1, dim(K.tileDark)); rect(ctx, 0, 21, w, 3, dim(K.tile));
    for (let x = 1; x < w; x += 4) rect(ctx, x, 22, 2, 1, dim(K.tileLight));
    rect(ctx, 0, 24, w, 1, dim(K.tileDark));
    rect(ctx, 0, 25, w, 11, dim(K.plaster)); rect(ctx, 0, 25, w, 1, dim(K.plasterShade));
    for (let x = 0; x < w; x += 64) rect(ctx, x + 30, 25, 2, 11, dim(K.wood));
    rect(ctx, 0, 36, w, 4, dim(K.stone)); rect(ctx, 0, 36, w, 1, dim(K.stoneLight));
    for (let x = 0; x < w; x += 11) rect(ctx, x + (hash(x, 9) % 3), 37, 1, 3, dim(K.stoneDark));
    wallLantern(ctx, 16, night, dim); wallLantern(ctx, 304, night, dim);
  }

  /** The koi pond: a stone basin, water lilies, ripples spreading and a cherry petal drifting. */
  function gardenPond(ctx, x, y, t) {
    rect(ctx, x - 2, y - 1, 44, 23, K.stoneDark);
    rect(ctx, x - 1, y - 2, 42, 2, K.stone); rect(ctx, x - 3, y + 2, 2, 16, K.stone); rect(ctx, x + 41, y + 3, 2, 15, K.stone);
    for (const sx of [2, 13, 25, 34]) rect(ctx, x + sx, y - 2, 4, 1, K.stoneLight);
    rect(ctx, x, y, 40, 20, K.water); rect(ctx, x, y + 12, 40, 8, K.waterDeep);
    rect(ctx, x - 1, y + 20, 42, 2, K.stone);
    // A ring of ripples growing then fading.
    const k = Math.floor(t / 250) % 6;
    if (k < 5) {
      rect(ctx, x + 27 - k, y + 5, 2 + k * 2, 1, K.ripple); rect(ctx, x + 27 - k, y + 9 + Math.floor(k / 2), 2 + k * 2, 1, K.ripple);
      rect(ctx, x + 26 - k, y + 6, 1, 3 + Math.floor(k / 2), K.ripple); rect(ctx, x + 29 + k, y + 6, 1, 3 + Math.floor(k / 2), K.ripple);
    }
    // Water lilies, one in flower.
    rect(ctx, x + 3, y + 14, 6, 3, K.lily); rect(ctx, x + 6, y + 14, 1, 2, K.lilyDark);
    rect(ctx, x + 31, y + 15, 5, 3, K.lily); rect(ctx, x + 33, y + 15, 1, 1, K.lilyDark);
    rect(ctx, x + 5, y + 13, 3, 2, K.lotus); rect(ctx, x + 6, y + 12, 1, 1, K.lotus);
    S.swimmer(ctx, x + 14, y + 8, t);
    // A petal drifting across the surface.
    const px = x + 2 + Math.floor(t / 180) % 36;
    rect(ctx, px, y + 2 + Math.round(Math.sin(t / 300)), 2, 1, K.blossom);
  }

  /** In the corners: a bonsai pine at the top, a bamboo clump bottom left, a stone lantern bottom right. */
  function gardenPlant(ctx, x, y) {
    if (y < 100) {
      rect(ctx, x + 1, y + 15, 10, 4, K.potDark); rect(ctx, x, y + 14, 12, 2, K.pot); rect(ctx, x + 2, y + 19, 2, 1, K.potDark); rect(ctx, x + 8, y + 19, 2, 1, K.potDark);
      rect(ctx, x + 5, y + 8, 2, 6, K.woodDark); rect(ctx, x + 4, y + 11, 2, 2, K.woodDark); rect(ctx, x + 7, y + 6, 2, 2, K.woodDark);
      rect(ctx, x, y + 6, 6, 3, K.pine); rect(ctx, x + 6, y + 2, 6, 4, K.pine); rect(ctx, x + 2, y, 6, 3, K.pine);
      rect(ctx, x, y + 8, 6, 1, K.pineDark); rect(ctx, x + 6, y + 5, 6, 1, K.pineDark); rect(ctx, x + 2, y + 2, 6, 1, K.pineDark);
      return;
    }
    if (x < 100) {
      rect(ctx, x + 1, y + 17, 10, 3, K.stoneDark); rect(ctx, x + 2, y + 16, 8, 1, K.moss);
      for (const [sx, sy] of [[2, 2], [5, 0], [8, 3]]) {
        rect(ctx, x + sx, y + sy, 2, 17 - sy, K.bamboo);
        for (let ny = y + sy + 4; ny < y + 16; ny += 5) rect(ctx, x + sx, ny, 2, 1, K.bambooDark);
      }
      rect(ctx, x, y + 4, 3, 1, K.bambooLeaf); rect(ctx, x + 9, y + 7, 3, 1, K.bambooLeaf); rect(ctx, x + 6, y + 2, 3, 1, K.bambooLeaf);
      return;
    }
    rect(ctx, x + 2, y + 17, 8, 3, K.stoneDark); rect(ctx, x + 4, y + 11, 4, 6, K.stone);
    rect(ctx, x + 2, y + 7, 8, 4, K.stone); rect(ctx, x + 4, y + 8, 4, 2, K.stoneDark);
    rect(ctx, x, y + 4, 12, 3, K.stoneDark); rect(ctx, x + 1, y + 4, 10, 1, K.stoneLight);
    rect(ctx, x + 4, y + 2, 4, 2, K.stone); rect(ctx, x + 5, y, 2, 2, K.stoneDark);
    rect(ctx, x + 1, y + 18, 3, 2, K.moss);
  }

  /** The wooden garden gate under its small tiled roof. */
  function gardenGate(ctx, x, y) {
    rect(ctx, x - 4, y - 4, 32, 2, K.tile); rect(ctx, x - 4, y - 4, 32, 1, K.tileLight); rect(ctx, x - 3, y - 2, 30, 1, K.tileDark);
    rect(ctx, x - 2, y - 1, 3, 11, K.woodDark); rect(ctx, x + 23, y - 1, 3, 11, K.woodDark);
    for (const lx of [x + 1, x + 12]) {
      rect(ctx, lx, y, 11, 10, K.woodLight);
      for (let i = 1; i < 11; i += 3) rect(ctx, lx + i, y, 1, 10, K.wood);
      rect(ctx, lx, y + 2, 11, 1, K.woodDark); rect(ctx, lx, y + 7, 11, 1, K.woodDark);
    }
    rect(ctx, x + 11, y + 4, 2, 2, K.frame);
  }

  /** A low wooden backrest with a woven panel, behind the seated character. */
  function gardenChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, K.woodDark);
    rect(ctx, x - 5, y - 14, 10, 7, K.tatami); rect(ctx, x - 5, y - 14, 10, 1, K.woodLight);
    for (let i = 0; i < 3; i += 1) rect(ctx, x - 5, y - 12 + i * 2, 10, 1, K.tatamiLine);
  }

  /**
   * A low writing table seen from the front: a scroll with a ribbon and a brush on an ink stone on
   * the left, a paper lantern on the right (the office's monitor) that glows while the reviewer
   * works, and a silk cloth of the lens colour hanging from the front.
   */
  function gardenDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 13, y + 10, 3, 4, K.woodDark); rect(ctx, x + 10, y + 10, 3, 4, K.woodDark);
    rect(ctx, x - 14, y + 2, 28, 9, K.wood); rect(ctx, x - 14, y + 10, 28, 1, K.woodDark);
    rect(ctx, x - 14, y, 28, 2, K.woodLight); rect(ctx, x - 14, y + 2, 28, 1, K.woodDark);
    rect(ctx, x - 10, y + 3, 7, 6, accent); rect(ctx, x - 10, y + 3, 7, 1, mix(accent, '#ffffff', 0.35));
    rect(ctx, x - 10, y + 8, 7, 1, mix(accent, '#000000', 0.3));
    // The scroll with its lens-coloured ribbon, the ink stone and the brush.
    rect(ctx, x - 13, y - 2, 10, 2, K.paper); rect(ctx, x - 13, y - 2, 1, 2, K.woodDark); rect(ctx, x - 4, y - 2, 1, 2, K.woodDark);
    rect(ctx, x - 11, y - 1, 5, 1, K.paperOff); rect(ctx, x - 9, y - 3, 4, 1, accent);
    rect(ctx, x - 2, y - 1, 4, 1, K.ink); rect(ctx, x - 1, y - 2, 1, 1, '#4b4b55');
    rect(ctx, x + 1, y - 4, 1, 3, K.woodLight); rect(ctx, x + 1, y - 5, 1, 1, K.ink);
    // The paper lantern (andon) on its feet.
    rect(ctx, x + 5, y - 11, 8, 11, K.frame);
    const flick = Math.floor(t / 170) % 4;
    rect(ctx, x + 6, y - 10, 6, 8, lit ? (flick === 0 ? K.glow : K.glowHot) : K.paperOff);
    rect(ctx, x + 8, y - 10, 1, 8, K.frame); rect(ctx, x + 6, y - 6, 6, 1, lit ? K.glow : K.stoneDark);
    rect(ctx, x + 4, y - 12, 10, 1, K.woodDark); rect(ctx, x + 5, y - 1, 1, 1, K.woodDark); rect(ctx, x + 12, y - 1, 1, 1, K.woodDark);
    if (lit) {
      ctx.globalAlpha = 0.25;
      rect(ctx, x + 3, y - 13, 12, 13, K.glow);
      ctx.globalAlpha = 1;
    }
  }

  /** Two tatami mats in front of the head gardener's table, their dark cloth borders. */
  function gardenRug(ctx, x, y, w, h) {
    rect(ctx, x, y, w, h, K.tatami);
    for (let j = 3; j < h - 2; j += 4) rect(ctx, x + 1, y + j, w - 2, 1, K.tatamiLine);
    rect(ctx, x, y, w, 2, K.tatamiEdge); rect(ctx, x, y + h - 2, w, 2, K.tatamiEdge);
    rect(ctx, x + w / 2, y, 1, h, K.tatamiEdge);
  }

  /** A paper lantern hanging on its cord, swaying a little, lit with the stage colour. */
  function gardenLamp(ctx, x, light, t = 0) {
    const sway = Math.round(Math.sin(t / 900 + x));
    rect(ctx, x, 25, 1, 5, K.frame);
    const lx = x + sway;
    rect(ctx, lx - 2, 30, 5, 1, K.frame);
    rect(ctx, lx - 3, 31, 7, 6, light ? mix(K.paper, light.color, 0.55) : K.paperOff);
    rect(ctx, lx - 2, 30, 5, 1, K.frame); rect(ctx, lx - 2, 37, 5, 1, K.frame);
    for (const ry of [32, 34]) rect(ctx, lx - 3, ry, 7, 1, light ? mix(K.frame, light.color, 0.4) : K.stoneDark);
    if (!light) return;
    ctx.globalAlpha = 0.25 * light.strength;
    rect(ctx, lx - 6, 36, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength;
    rect(ctx, lx - 10, 39, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    straw: '#d8bd78', strawShade: '#b39550', strawDark: '#8c7238', indigo: '#2f3f6b', indigoLight: '#4a5d8f',
    collar: '#e9e2cf', sash: '#b07a3a', band: '#f7f4ea', bandKnot: '#d9d2bd',
  };

  /** The head gardener: a wide straw hat, an indigo work jacket with a light collar and a sash. */
  function gardenerElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    const step = walk?.moving ? Math.floor(t / 200) % 2 : 0;
    rect(ctx, x - 6, h + 3, 12, 8, V.indigo); rect(ctx, x - 6, h + 8, 12, 1, V.sash);
    if (dir === 'up') {
      rect(ctx, x - 3, h + 3, 6, 1, V.collar);
    } else {
      rect(ctx, x - 4, h + 3, 1, 5, V.collar); rect(ctx, x + 3, h + 3, 1, 5, V.collar);
      // The trunk and tusks stay in front of the jacket.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    if (walk) {
      rect(ctx, x - 7, h + 5 + step, 2, 3, V.indigoLight); rect(ctx, x - 7, h + 8 + step, 2, 1, P.elephantShade);
      rect(ctx, x + 5, h + 6 - step, 2, 3, V.indigoLight); rect(ctx, x + 5, h + 9 - step, 2, 1, P.elephantShade);
    } else {
      rect(ctx, x - 7, h + 5 - bob, 3, 1, V.indigoLight); rect(ctx, x + 4, h + 5 - (1 - bob), 3, 1, V.indigoLight);
      rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade);
    }
    // The wide straw hat, a shallow cone over the head.
    rect(ctx, x - 11, h - 8, 22, 1, V.strawDark); rect(ctx, x - 10, h - 9, 20, 1, V.straw);
    rect(ctx, x - 7, h - 11, 14, 2, V.straw); rect(ctx, x - 4, h - 13, 8, 2, V.straw); rect(ctx, x - 1, h - 14, 2, 1, V.strawShade);
    rect(ctx, x - 7, h - 10, 14, 1, V.strawShade); rect(ctx, x - 4, h - 12, 8, 1, V.strawShade);
  }

  /** An apprentice: a white headband knotted on the side and a dark sash over the lens shirt. */
  function apprenticeGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 4, y - 8, 8, 1, V.band); rect(ctx, x - 3, y - 9, 6, 1, V.band);
    rect(ctx, x + 4, y - 8, 2, 1, V.bandKnot); rect(ctx, x + 5, y - 7, 1, 2, V.bandKnot);
    rect(ctx, x - 4, y + 5, 8, 1, V.indigo);
    ctx.globalAlpha = 1;
  }

  // Willy as a tanuki: his own drawing (the classic one is not called, so no paper cone).
  const T = {
    fur: '#8c7760', furShade: '#6c5a48', furLight: '#dccdb4', mask: '#3a2e28', shine: '#fff7e6', ring: '#4a3c32',
    leaf: '#c8442c', leafDark: '#962f1e',
  };

  /** His little straw hat between the ears, tilted by `tilt`. */
  function tanukiHat(ctx, x, y, tilt) {
    rect(ctx, x - 5 + tilt, y - 9, 10, 1, V.strawDark); rect(ctx, x - 4 + tilt, y - 10, 8, 1, V.straw);
    rect(ctx, x - 2 + tilt, y - 11, 4, 1, V.straw); rect(ctx, x - 1 + tilt, y - 12, 2, 1, V.strawShade);
  }

  /** Willy as a small tanuki: dark mask and round ears, a bushy ringed tail, a little straw hat. */
  function tanukiDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    const sway = asleep ? 0 : Math.round(Math.sin(t / 300));
    // The bushy tail beside him, away from where he faces (beside the chair when seated).
    const back = mirrored(ctx, x, y, dir === 'right');
    if (dir !== 'up') {
      if (seated) { back(4, 3, 3, 6, T.fur); back(4, 5, 3, 1, T.ring); back(4, 7, 3, 1, T.ring); back(5, 9, 2, 1, T.mask); }
      else { back(4, 3 + sway, 4, 3, T.fur); back(6, 2 + sway, 3, 3, T.fur); back(6, 3 + sway, 1, 3, T.ring); back(8, 2 + sway, 1, 3, T.mask); }
    }
    if (!seated) {
      rect(ctx, x - 3, y + 6, 2, 3 - step, T.mask); rect(ctx, x + 1, y + 6, 2, 2 + step, T.mask);
    }
    // A plump body, a lighter chest.
    rect(ctx, x - 5, y + 1, 10, 6, T.fur); rect(ctx, x - 4, y, 8, 1, T.fur); rect(ctx, x - 5, y + 6, 10, 1, T.furShade);
    if (dir !== 'up') rect(ctx, x - 2 + ex, y + 1, 4, 4, T.furLight);
    rect(ctx, x - 6, y + 2 + step, 1, 3, T.mask); rect(ctx, x + 5, y + 3 - step, 1, 3, T.mask);
    // Head and small round dark ears.
    rect(ctx, x - 6, y - 9, 3, 3, T.mask); rect(ctx, x + 3, y - 9, 3, 3, T.mask);
    rect(ctx, x - 4, y - 7, 8, 7, T.fur); rect(ctx, x - 5, y - 5, 10, 4, T.fur);
    rect(ctx, x - 4, y - 1, 8, 1, T.furShade);
    if (dir === 'up') {
      // From behind: the tail curls up behind the body.
      rect(ctx, x - 2, y + 3, 4, 5, T.fur); rect(ctx, x - 2, y + 4, 4, 1, T.ring); rect(ctx, x - 2, y + 6, 4, 1, T.ring);
      rect(ctx, x - 1, y + 8, 2, 1, T.mask);
    } else {
      // Light brow and muzzle, the dark mask over the eyes, a black nose.
      rect(ctx, x - 1 + ex, y - 7, 2, 2, T.furLight);
      rect(ctx, x - 4 + ex, y - 5, 3, 2, T.mask); rect(ctx, x + 1 + ex, y - 5, 3, 2, T.mask);
      if (asleep) { rect(ctx, x - 4 + ex, y - 4, 3, 1, T.furLight); rect(ctx, x + 1 + ex, y - 4, 3, 1, T.furLight); }
      else { rect(ctx, x - 3 + ex, y - 5, 1, 1, T.shine); rect(ctx, x + 2 + ex, y - 5, 1, 1, T.shine); }
      rect(ctx, x - 2 + ex * 2, y - 3, 4, 2, T.furLight); rect(ctx, x - 1 + ex * 2, y - 3, 2, 1, T.mask);
    }
    tanukiHat(ctx, x, y, asleep ? 1 : Math.round(Math.sin(t / 500)));
  }

  /** The tanuki flat on the gravel, crossed-out eyes, his hat rolled off rocking, a maple leaf drifting up. */
  function tanukiDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const sway = Math.round(Math.sin(t / 300));
    // Tail and legs behind, then the plump body.
    at(-17, 5 + sway, 6, 4, T.fur); at(-15, 5 + sway, 1, 4, T.ring); at(-13, 5 + sway, 1, 4, T.ring); at(-18, 6 + sway, 1, 2, T.mask);
    at(-11, 6, 5, 2, T.mask); at(-11, 9, 5, 1, T.mask);
    at(-7, 4, 10, 6, T.fur); at(-5, 5, 5, 3, T.furLight); at(-7, 9, 10, 1, T.furShade);
    // Head on its side: ears, mask with crossed-out eyes, muzzle and nose.
    at(2, 3, 8, 7, T.fur); at(2, 9, 8, 1, T.furShade);
    at(3, 1, 2, 2, T.mask); at(7, 1, 2, 2, T.mask);
    at(4, 4, 5, 5, T.mask);
    at(4, 4, 1, 1, T.shine); at(6, 6, 1, 1, T.shine); at(8, 4, 1, 1, T.shine); at(4, 8, 1, 1, T.shine); at(8, 8, 1, 1, T.shine);
    at(10, 5, 2, 4, T.furLight); at(12, 6, 1, 2, T.mask);
    // The hat rolled further, rocking on its brim.
    const rock = Math.round(Math.sin(t / 200));
    at(15, 6 + rock, 1, 5, V.strawDark); at(16, 7, 2, 3, V.straw); at(18, 8 - rock, 1, 1, V.strawShade);
    // A red maple leaf drifting up, then again.
    const k = Math.floor(t / 160) % 14;
    const lx = 4 + Math.round(Math.sin(t / 260) * 2), ly = -2 - k;
    at(lx, ly, 1, 1, T.leaf); at(lx + 2, ly - 1, 1, 1, T.leaf); at(lx + 4, ly, 1, 1, T.leaf);
    at(lx, ly + 1, 5, 1, T.leaf); at(lx + 1, ly + 2, 3, 1, T.leaf); at(lx + 2, ly + 1, 1, 2, T.leafDark); at(lx + 3, ly + 3, 1, 1, T.leafDark);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Japanese garden: a folded paper crane; read, the sheet lies unfolded, its creases showing, greyed. */
  function paperCrane(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x, top, 9, 6, INK); rect(ctx, x + 1, top + 1, 7, 4, '#d6d0c6');
      // The creases of the unfolded crane: a diagonal and a fold across.
      for (let i = 0; i < 4; i += 1) rect(ctx, x + 2 + i * 2, top + 4 - i, 1, 1, '#aea79b');
      rect(ctx, x + 1, top + 2, 7, 1, '#bfb8ab'); rect(ctx, x + 1, top + 1, 1, 1, '#e8a9bb');
      return;
    }
    const pink = '#f08cab', pinkShade = '#c9617f', pinkLight = '#fbc6d6';
    rect(ctx, x + 3, top - 1, 3, 1, INK); rect(ctx, x + 2, top, 5, 3, INK);
    rect(ctx, x + 3, top, 3, 1, pinkLight); rect(ctx, x + 3, top + 1, 3, 2, pink);
    rect(ctx, x, top + 1, 2, 2, INK); rect(ctx, x + 1, top + 2, 1, 2, pinkShade); rect(ctx, x, top + 1, 1, 1, pinkShade);
    rect(ctx, x + 7, top + 2, 2, 2, INK); rect(ctx, x + 7, top + 2, 1, 2, pinkShade);
    rect(ctx, x + 1, top + 3, 8, 2, INK); rect(ctx, x + 2, top + 3, 6, 1, pink); rect(ctx, x + 2, top + 4, 6, 1, pinkShade);
    rect(ctx, x + 2, top + 5, 6, 1, '#c8c0b0');
    sparkle(ctx, x, top, t);
  }

  S.addTheme('japanesegarden', {
    floor: gardenFloor, wall: gardenWall, aquarium: gardenPond, plant: gardenPlant, door: gardenGate,
    chair: gardenChair, desk: gardenDesk, rug: gardenRug, lamp: gardenLamp, night: '#0f1428',
    characters: { elephant: gardenerElephant, goldfish: apprenticeGoldfish, dunce: tanukiDunce, dunceFallen: tanukiDunceFallen },
    envelope: paperCrane,
  });
}());

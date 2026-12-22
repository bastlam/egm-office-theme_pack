// EGM Office room theme « casino » (Casino): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { stepOf, mirrored, headY, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Casino: an elegant retro gaming hall. A dark mahogany panelled wall with gold trim, heavy red
  // velvet curtains tied with gold tassels, a row of classic slot machines (their reels glow at
  // night) and framed art-deco sunbursts. A plain deep plum carpet with a faint gold motif and a
  // red runner edged in gold to the grand padded doors. The desks are card tables (green felt in a
  // padded leather rail, chips, a deck, a banker's lamp that lights while the reviewer works), the
  // chairs tufted leather, a roulette-wheel rug before the manager, crystal chandeliers, palms in
  // brass urns, a velvet rope and an ice bucket in the corners, and the Goldfish live in a round
  // gold-rimmed tank on a pedestal. The Elephant is the pit boss (tuxedo, bow tie), the Goldfish
  // are croupiers (green visor, bow tie, waistcoat edges), Willy is a little stage magician.
  const K = {
    panel: '#3a1a1e', panelDark: '#2a1114', panelLight: '#4a2428', cornice: '#1e0c0f', nightWall: '#0a0408',
    gold: '#d4a73a', goldLight: '#f2d27a', goldDark: '#94701f',
    velvet: '#9a1c28', velvetDark: '#640f19', velvetLight: '#bf3340',
    chrome: '#c9ccd3', chromeDark: '#8a8e98', cabinetRed: '#a81f2c', cabinetGreen: '#1d6a48', plinth: '#161014',
    reel: '#f2ecdc', reelShade: '#c9c0aa', reelGlow: '#fff4c4', glow: '#ffd98a', bulb: '#ff4a4a', bulbDim: '#9a2a2a',
    cherry: '#d0283a', stem: '#2f8a3a', bar: '#1c1a1e', star: '#e8b020', bell: '#f0c840', bellShade: '#b8861a',
    deco: '#13362a', decoFrame: '#120c10',
    carpet: '#4a1a2a', carpetDark: '#36121e', motif: '#6a3530', runner: '#a8232f', runnerDark: '#7c1622', runnerMotif: '#c4493c',
    water: '#3a8fb0', waterLight: '#6cc0d8', waterDeep: '#2a6f8f', glint: '#e8f8ff', bubble: '#d8f4ff',
    wood: '#5a2a1c', woodDark: '#3a190f', woodLight: '#7a3e26',
    felt: '#1f7a46', feltLine: '#5aa878', rail: '#2a1712', railLight: '#5a3424',
    card: '#f6f2e6', cardEdge: '#c8c0ae', cardBack: '#b02234',
    brass: '#c8973a', brassLight: '#ecc46a', brassDark: '#8a6224', shade: '#1f7040', shadeLight: '#3aa060', shadeDark: '#124a2a', lampOn: '#fff2b0', lampOff: '#4a4434',
    leather: '#8e1f2a', leatherDark: '#4a0d14', leatherLight: '#b0404a', button: '#5a1018',
    crystal: '#dfe8f2', crystalOff: '#b8c4d2', crystalDark: '#8c9aac', candle: '#f4ecd8',
    palm: '#3f8a44', palmDark: '#2c6a34', trunk: '#7a5432', rope: '#b3202e', ice: '#e4f4fa', napkin: '#f4f2ec',
    chipBlack: '#1e1a1e', chipRed: '#c0283a', chipWhite: '#f0ece0',
  };

  /** A plain deep plum carpet, a faint gold diamond every 24 px, a red runner edged in gold to the door. */
  function casinoFloor(ctx, w, h, top) {
    rect(ctx, 0, top, w, h - top, K.carpet);
    rect(ctx, 0, top, w, 2, K.carpetDark);
    for (let y = top + 10, row = 0; y < h; y += 24, row += 1) {
      for (let x = row % 2 ? 16 : 4; x < w; x += 24) {
        rect(ctx, x, y - 1, 1, 1, K.motif); rect(ctx, x - 1, y, 3, 1, K.motif); rect(ctx, x, y + 1, 1, 1, K.motif);
      }
    }
    rect(ctx, 148, 80, 24, h - 80, K.gold);
    rect(ctx, 149, 80, 22, h - 80, K.runner);
    rect(ctx, 150, 80, 1, h - 80, K.runnerDark); rect(ctx, 169, 80, 1, h - 80, K.runnerDark);
    for (let y = 88; y < h; y += 16) { rect(ctx, 159, y - 1, 2, 1, K.runnerMotif); rect(ctx, 158, y, 4, 1, K.runnerMotif); rect(ctx, 159, y + 1, 2, 1, K.runnerMotif); }
  }

  /** One reel symbol (3 × 3): a cherry pair, a double bar, a star or a bell. */
  function symbol(ctx, sx, sy, kind) {
    if (kind === 0) { rect(ctx, sx + 1, sy, 1, 1, K.stem); rect(ctx, sx, sy + 1, 1, 2, K.cherry); rect(ctx, sx + 2, sy + 1, 1, 2, K.cherry); }
    else if (kind === 1) { rect(ctx, sx, sy, 3, 1, K.bar); rect(ctx, sx, sy + 2, 3, 1, K.bar); }
    else if (kind === 2) { rect(ctx, sx + 1, sy, 1, 3, K.star); rect(ctx, sx, sy + 1, 3, 1, K.star); }
    else { rect(ctx, sx + 1, sy, 1, 1, K.bell); rect(ctx, sx, sy + 1, 3, 1, K.bell); rect(ctx, sx, sy + 2, 3, 1, K.bellShade); }
  }

  /** A classic slot machine (15 wide) standing against the wall; its reels glow at night. */
  function slotMachine(ctx, x, i, night, dim) {
    rect(ctx, x + 2, 10, 11, 2, dim(K.gold)); rect(ctx, x + 5, 8, 5, 2, night > 0.3 ? K.bulb : dim(K.bulbDim));
    rect(ctx, x, 12, 15, 24, dim(K.chromeDark)); rect(ctx, x + 1, 12, 13, 24, dim(K.chrome));
    const body = i % 2 ? K.cabinetGreen : K.cabinetRed;
    rect(ctx, x + 1, 13, 13, 3, dim(body));
    for (let k = 2; k < 13; k += 3) rect(ctx, x + k, 14, 1, 1, dim(K.goldLight));
    rect(ctx, x + 1, 17, 13, 7, dim(K.plinth));
    for (let r = 0; r < 3; r += 1) {
      const rx = x + 2 + r * 4;
      rect(ctx, rx, 18, 3, 5, night ? mix(K.reel, K.reelGlow, night) : K.reel);
      rect(ctx, rx, 18, 3, 1, dim(K.reelShade)); rect(ctx, rx, 22, 3, 1, dim(K.reelShade));
      symbol(ctx, rx, 19, i === 2 ? 2 : (i * 2 + r * 3 + (i >> 1)) % 4);
    }
    rect(ctx, x, 20, 1, 1, dim(K.cherry)); rect(ctx, x + 14, 20, 1, 1, dim(K.cherry)); // the pay line
    rect(ctx, x + 3, 25, 2, 1, dim(K.cherry)); rect(ctx, x + 7, 25, 2, 1, dim(K.gold)); rect(ctx, x + 11, 25, 1, 1, dim(K.plinth));
    rect(ctx, x + 1, 27, 13, 5, dim(body));
    rect(ctx, x + 6, 28, 3, 1, dim(K.gold)); rect(ctx, x + 5, 29, 5, 1, dim(K.goldDark)); rect(ctx, x + 7, 30, 1, 1, dim(K.goldLight));
    rect(ctx, x + 2, 32, 11, 2, dim(K.goldDark)); rect(ctx, x + 3, 32, 9, 1, dim(K.plinth));
    rect(ctx, x, 36, 15, 3, dim(K.plinth)); rect(ctx, x, 36, 15, 1, dim(K.goldDark));
    // The lever on the right side, its red ball.
    rect(ctx, x + 15, 16, 1, 8, dim(K.chromeDark)); rect(ctx, x + 15, 14, 2, 2, dim(K.cherry));
    if (night > 0) {
      ctx.globalAlpha = 0.3 * night;
      rect(ctx, x - 1, 15, 17, 11, K.glow); rect(ctx, x + 4, 6, 7, 5, K.bulb);
      ctx.globalAlpha = 1;
    }
  }

  /** A framed art-deco sunburst on emerald. */
  function decoFrame(ctx, x, dim) {
    rect(ctx, x, 8, 12, 18, dim(K.gold)); rect(ctx, x + 1, 9, 10, 16, dim(K.decoFrame)); rect(ctx, x + 2, 10, 8, 14, dim(K.deco));
    rect(ctx, x + 5, 11, 2, 13, dim(K.gold));
    rect(ctx, x + 3, 14, 1, 10, dim(K.goldDark)); rect(ctx, x + 8, 14, 1, 10, dim(K.goldDark));
    rect(ctx, x + 2, 18, 1, 6, dim(K.gold)); rect(ctx, x + 9, 18, 1, 6, dim(K.gold));
    rect(ctx, x + 4, 21, 4, 3, dim(K.goldLight)); rect(ctx, x + 3, 22, 6, 2, dim(K.goldLight));
  }

  /** A heavy velvet curtain, tied back with a gold rope and tassel on the side `tie` (-1 or 1). */
  function curtain(ctx, x, w, tie, dim) {
    rect(ctx, x, 4, w, 34, dim(K.velvet));
    for (let i = 1; i < w; i += 3) { rect(ctx, x + i, 4, 1, 34, dim(K.velvetDark)); rect(ctx, x + i + 1, 4, 1, 34, dim(K.velvetLight)); }
    rect(ctx, x - 1, 3, w + 2, 3, dim(K.velvetDark));
    for (let i = 0; i < w + 2; i += 2) rect(ctx, x - 1 + i, 6, 1, 1, dim(K.gold));
    rect(ctx, x, 21, w, 2, dim(K.gold)); rect(ctx, x, 22, w, 1, dim(K.goldDark));
    const tx = tie < 0 ? x : x + w - 2;
    rect(ctx, tx, 23, 2, 2, dim(K.gold)); rect(ctx, tx, 25, 2, 3, dim(K.goldDark)); rect(ctx, tx, 28, 2, 1, dim(K.goldLight));
  }

  /**
   * The gaming hall's wall: mahogany panels under a gold cornice, curtains at the ends and around the
   * tank, eight slot machines and two art-deco frames. Always indoors: night only deepens the shadows
   * while the reels and the top lights of the machines glow.
   */
  function casinoWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.nightWall, night * 0.45) : c);
    rect(ctx, 0, 0, w, height, dim(K.panel));
    for (let x = 0; x < w; x += 20) { rect(ctx, x, 7, 1, 26, dim(K.panelDark)); rect(ctx, x + 1, 7, 1, 26, dim(K.panelLight)); }
    rect(ctx, 0, 0, w, 3, dim(K.cornice)); rect(ctx, 0, 3, w, 1, dim(K.gold)); rect(ctx, 0, 4, w, 1, dim(K.goldDark));
    rect(ctx, 0, 33, w, 1, dim(K.gold)); rect(ctx, 0, 34, w, 6, dim(K.panelDark)); rect(ctx, 0, 39, w, 1, dim(K.cornice));
    curtain(ctx, 0, 12, 1, dim); curtain(ctx, 308, 12, -1, dim);
    curtain(ctx, 124, 13, -1, dim); curtain(ctx, 183, 13, 1, dim);
    decoFrame(ctx, 104, dim); decoFrame(ctx, 204, dim);
    [19, 37, 67, 85, 220, 238, 268, 286].forEach((x, i) => slotMachine(ctx, x, i, night, dim));
  }

  /** A round tank rimmed with gold on a mahogany pedestal, a heap of gold coins on its floor. */
  function casinoTank(ctx, x, y, t) {
    const cx = x + 20;
    rect(ctx, cx - 4, y + 18, 8, 7, K.wood); rect(ctx, cx - 4, y + 18, 2, 7, K.woodLight);
    rect(ctx, cx - 8, y + 25, 16, 2, K.gold); rect(ctx, cx - 9, y + 27, 18, 1, K.goldDark);
    for (let j = 0; j < 19; j += 1) {
      const dy = (j + 0.5 - 9.5) / 9.5;
      const hw = Math.round(21 * Math.sqrt(Math.max(0, 1 - dy * dy)));
      rect(ctx, cx - hw, y - 1 + j, hw * 2, 1, j < 9 ? K.gold : K.goldDark);
      const iw = hw - 2;
      if (j > 0 && j < 18 && iw > 0) rect(ctx, cx - iw, y - 1 + j, iw * 2, 1, j < 4 ? K.waterLight : j > 13 ? K.waterDeep : K.water);
    }
    rect(ctx, x + 5, y + 2, 3, 1, K.glint); rect(ctx, x + 4, y + 3, 1, 2, K.glint);
    // Coins on the floor of the tank.
    rect(ctx, x + 22, y + 14, 6, 2, K.gold); rect(ctx, x + 24, y + 13, 3, 1, K.goldLight); rect(ctx, x + 10, y + 15, 4, 1, K.gold);
    S.swimmer(ctx, x + 14, y + 8, t);
    const k = Math.floor(t / 180) % 10;
    rect(ctx, x + 31, y + 13 - k, 1, 1, K.bubble); rect(ctx, x + 33, y + 13 - ((k + 5) % 10), 1, 1, K.bubble);
    rect(ctx, cx - 18, y + 17, 36, 1, K.goldLight);
  }

  /** In the corners: palms in brass urns, a velvet rope between two posts, an ice bucket on its stand. */
  function casinoPlant(ctx, x, y) {
    if (y < 100 && x > 100) {
      for (const px of [x + 1, x + 9]) {
        rect(ctx, px, y + 4, 3, 2, K.brassLight); rect(ctx, px + 1, y + 6, 1, 11, K.brass);
        rect(ctx, px - 1, y + 17, 5, 2, K.brass); rect(ctx, px - 1, y + 19, 5, 1, K.brassDark);
      }
      rect(ctx, x + 4, y + 6, 2, 1, K.rope); rect(ctx, x + 5, y + 7, 2, 1, K.rope); rect(ctx, x + 6, y + 8, 2, 1, K.rope); rect(ctx, x + 8, y + 7, 1, 1, K.rope);
      rect(ctx, x + 5, y + 8, 3, 1, K.velvetDark);
      return;
    }
    if (y > 100 && x < 100) {
      rect(ctx, x + 3, y + 11, 1, 9, K.brassDark); rect(ctx, x + 8, y + 11, 1, 9, K.brassDark); rect(ctx, x + 5, y + 11, 2, 8, K.brassDark);
      rect(ctx, x + 2, y + 15, 8, 1, K.brass);
      rect(ctx, x + 2, y + 5, 8, 6, K.brass); rect(ctx, x + 1, y + 4, 10, 1, K.brassLight); rect(ctx, x + 2, y + 10, 8, 1, K.brassDark);
      rect(ctx, x + 3, y + 6, 1, 4, K.brassLight);
      rect(ctx, x + 3, y + 2, 2, 2, K.ice); rect(ctx, x + 6, y + 1, 2, 3, K.ice); rect(ctx, x + 5, y + 3, 1, 1, K.crystalDark);
      rect(ctx, x + 8, y + 3, 3, 5, K.napkin); rect(ctx, x + 10, y + 8, 1, 2, K.napkin);
      return;
    }
    rect(ctx, x + 2, y + 13, 8, 5, K.brass); rect(ctx, x + 1, y + 12, 10, 2, K.brassLight);
    rect(ctx, x + 3, y + 15, 6, 1, K.brassDark); rect(ctx, x + 4, y + 18, 4, 2, K.brassDark);
    rect(ctx, x + 5, y + 5, 2, 7, K.trunk); rect(ctx, x + 5, y + 7, 2, 1, K.woodDark); rect(ctx, x + 5, y + 10, 2, 1, K.woodDark);
    rect(ctx, x + 1, y + 3, 4, 1, K.palm); rect(ctx, x + 7, y + 3, 4, 1, K.palm); rect(ctx, x + 3, y + 1, 6, 2, K.palm);
    rect(ctx, x, y + 4, 2, 3, K.palmDark); rect(ctx, x + 10, y + 4, 2, 3, K.palmDark); rect(ctx, x + 5, y, 2, 1, K.palmDark);
    rect(ctx, x + 2, y + 5, 1, 2, K.palmDark); rect(ctx, x + 9, y + 5, 1, 2, K.palmDark);
  }

  /** Grand double doors of padded red leather in a gilded frame, a small deco crest, gold handles. */
  function casinoDoor(ctx, x, y) {
    rect(ctx, x + 8, y - 8, 8, 3, K.gold); rect(ctx, x + 10, y - 10, 4, 2, K.gold); rect(ctx, x + 11, y - 9, 2, 1, K.goldLight);
    rect(ctx, x - 3, y - 5, 30, 15, K.goldDark); rect(ctx, x - 2, y - 4, 28, 14, K.gold);
    for (const lx of [x, x + 12]) {
      rect(ctx, lx, y - 2, 12, 12, K.leatherDark); rect(ctx, lx + 1, y - 1, 10, 11, K.leather);
      rect(ctx, lx + 1, y - 1, 10, 1, K.leatherLight);
      for (const [bx, by] of [[3, 1], [7, 1], [5, 4], [3, 7], [7, 7]]) rect(ctx, lx + bx, y + by, 1, 1, K.button);
    }
    rect(ctx, x + 11, y - 2, 2, 12, K.goldDark);
    rect(ctx, x + 9, y + 3, 2, 3, K.goldLight); rect(ctx, x + 13, y + 3, 2, 3, K.goldLight);
  }

  /** A tufted red leather chair back with gold studs, behind the seated character. */
  function casinoChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, K.leatherDark);
    rect(ctx, x - 5, y - 14, 10, 8, K.leather); rect(ctx, x - 5, y - 14, 10, 1, K.leatherLight);
    for (const [bx, by] of [[-3, -12], [1, -12], [-1, -10], [3, -10], [-3, -8], [1, -8]]) rect(ctx, x + bx, y + by, 1, 1, K.button);
    for (let i = 0; i < 12; i += 2) rect(ctx, x - 6 + i, y - 15, 1, 1, K.gold);
  }

  /**
   * A card table seen from the front: green felt in a padded leather rail, a stack of chips in the
   * lens colour, a red-and-black stack, a deck and a dealt card, and a banker's lamp with a green
   * shade (the office's monitor) that lights while the reviewer works.
   */
  function casinoDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 13, y + 11, 3, 3, K.woodDark); rect(ctx, x + 10, y + 11, 3, 3, K.woodDark);
    rect(ctx, x - 14, y + 9, 28, 4, K.wood); rect(ctx, x - 14, y + 11, 28, 1, K.gold); rect(ctx, x - 14, y + 12, 28, 1, K.woodDark);
    rect(ctx, x - 14, y, 28, 2, K.rail); rect(ctx, x - 14, y + 7, 28, 2, K.rail); rect(ctx, x - 14, y + 7, 28, 1, K.railLight);
    rect(ctx, x - 13, y + 2, 26, 5, K.felt);
    rect(ctx, x - 7, y + 5, 14, 1, K.feltLine); rect(ctx, x - 9, y + 4, 2, 1, K.feltLine); rect(ctx, x + 7, y + 4, 2, 1, K.feltLine);
    // Chips: a stack of the lens colour, a red and black one beside it.
    const pale = mix(accent, '#ffffff', 0.45);
    rect(ctx, x - 12, y + 2, 4, 2, accent); rect(ctx, x - 12, y + 4, 4, 1, pale); rect(ctx, x - 12, y + 5, 4, 2, accent);
    rect(ctx, x - 12, y + 1, 4, 1, pale);
    rect(ctx, x - 7, y + 4, 3, 1, K.chipRed); rect(ctx, x - 7, y + 5, 3, 1, K.chipBlack); rect(ctx, x - 7, y + 6, 3, 1, K.chipRed);
    // The deck and a dealt card face down.
    rect(ctx, x - 3, y + 2, 4, 3, K.card); rect(ctx, x - 3, y + 5, 4, 1, K.cardEdge);
    rect(ctx, x + 2, y + 3, 3, 3, K.cardBack); rect(ctx, x + 3, y + 4, 1, 1, K.card);
    // The banker's lamp: brass base and stem, green shade, a warm bulb under it while lit.
    rect(ctx, x + 6, y - 1, 7, 2, K.brass); rect(ctx, x + 6, y - 1, 7, 1, K.brassLight);
    rect(ctx, x + 9, y - 5, 1, 4, K.brassDark);
    rect(ctx, x + 5, y - 9, 9, 1, K.shadeDark); rect(ctx, x + 4, y - 8, 11, 3, K.shade);
    rect(ctx, x + 5, y - 8, 4, 1, K.shadeLight); rect(ctx, x + 4, y - 6, 11, 1, K.shadeDark);
    rect(ctx, x + 5, y - 5, 9, 1, lit ? K.lampOn : K.lampOff);
    rect(ctx, x + 12, y - 4, 1, 2, K.brassLight);
    if (lit) {
      ctx.globalAlpha = 0.2 + (Math.floor(t / 600) % 2) * 0.04;
      rect(ctx, x + 2, y - 4, 15, 6, K.glow);
      ctx.globalAlpha = 1;
    }
  }

  /** A round rug woven like a roulette wheel: gold rim, red and black pockets, one green, a gold turret. */
  function casinoRug(ctx, x, y, w, h) {
    const cx = x + w / 2, a = w / 2, b = h / 2;
    for (let j = 0; j < h; j += 1) {
      const dy = (j + 0.5 - b) / b;
      const half = (r) => (Math.abs(dy) < r ? Math.round(a * Math.sqrt(r * r - dy * dy)) : 0);
      const band = (r, c) => { const hw = half(r); if (hw > 0) rect(ctx, cx - hw, y + j, hw * 2, 1, c); };
      band(1, K.gold); band(0.92, K.chipBlack);
      const hw = half(0.92);
      for (let px = cx - hw; px < cx + hw; px += 2) {
        const nx = (px + 1 - cx) / a;
        const r = Math.sqrt(nx * nx + dy * dy);
        if (r < 0.66) continue;
        const s = Math.floor((Math.atan2(dy, nx) + Math.PI) / (2 * Math.PI) * 18) % 18;
        if (s === 4) rect(ctx, px, y + j, 2, 1, K.felt);
        else if (s % 2) rect(ctx, px, y + j, 2, 1, K.runner);
      }
      band(0.66, K.goldDark); band(0.6, K.wood); band(0.36, K.woodLight);
    }
    const cy = y + Math.floor(b);
    rect(ctx, cx - 7, cy, 14, 1, K.gold); rect(ctx, cx, cy - 4, 1, 9, K.gold);
    rect(ctx, cx - 1, cy - 1, 3, 3, K.goldLight);
  }

  /** A crystal chandelier: gold arms, three candles taking the stage colour, drops that glint. */
  function casinoLamp(ctx, x, light, t = 0) {
    rect(ctx, x, 25, 1, 5, K.goldDark); rect(ctx, x - 1, 29, 3, 1, K.gold);
    rect(ctx, x - 5, 31, 11, 1, K.gold); rect(ctx, x - 4, 32, 9, 1, K.goldDark);
    for (const cx of [x - 5, x, x + 5]) { rect(ctx, cx, 30, 1, 1, K.gold); rect(ctx, cx, cx === x ? 27 : 28, 1, 2, K.candle); }
    const drop = light ? mix(K.crystal, light.color, 0.35) : K.crystalOff;
    for (const i of [-5, -3, -1, 1, 3, 5]) {
      const len = Math.abs(i) === 1 ? 4 : Math.abs(i) === 3 ? 3 : 2;
      rect(ctx, x + i, 33, 1, len, drop); rect(ctx, x + i, 33 + len, 1, 1, K.crystalDark);
    }
    rect(ctx, x, 33, 1, 5, drop); rect(ctx, x, 38, 1, 1, K.crystalDark);
    if (!light) return;
    for (const cx of [x - 5, x, x + 5]) rect(ctx, cx, cx === x ? 26 : 27, 1, 1, mix(light.color, '#ffffff', 0.4));
    const g = Math.floor(t / 220 + x) % 9;
    if (g < 6) rect(ctx, x - 5 + g * 2, 34, 1, 1, '#ffffff');
    ctx.globalAlpha = 0.18 * light.strength;
    rect(ctx, x - 6, 31, 13, 7, light.color);
    ctx.globalAlpha = 0.1 * light.strength;
    rect(ctx, x - 10, 38, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    tux: '#17151c', tuxShade: '#2a2632', satin: '#3a3646', shirt: '#f4f2ee', stud: '#d4a73a', pocket: '#c0283a',
    vest: '#1a1418', bow: '#b01e2e', bowDark: '#7a1420', visor: '#2fa04e', visorDark: '#1e7034', garter: '#1a1418',
  };

  /** The pit boss: black tuxedo with satin lapels, a white shirt front, bow tie and a red pocket square. */
  function pitBossElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    const step = walk?.moving ? Math.floor(t / 200) % 2 : 0;
    rect(ctx, x - 6, h + 3, 12, 8, V.tux); rect(ctx, x - 6, h + 10, 12, 1, V.tuxShade);
    if (dir === 'up') {
      rect(ctx, x - 3, h + 3, 6, 1, V.shirt); rect(ctx, x, h + 6, 1, 5, V.tuxShade);
    } else {
      rect(ctx, x - 2, h + 3, 4, 7, V.shirt);
      rect(ctx, x - 3, h + 3, 1, 6, V.satin); rect(ctx, x + 2, h + 3, 1, 6, V.satin);
      rect(ctx, x - 1, h + 7, 1, 1, V.stud); rect(ctx, x - 1, h + 9, 1, 1, V.stud);
      rect(ctx, x + 3, h + 5, 2, 1, V.pocket);
      rect(ctx, x - 3, h + 3, 2, 2, V.tux); rect(ctx, x + 1, h + 3, 2, 2, V.tux); rect(ctx, x - 1, h + 3, 2, 1, V.satin);
      // The trunk and tusks stay in front of the tuxedo.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    if (walk) {
      rect(ctx, x - 7, h + 5 + step, 2, 3, V.tux); rect(ctx, x - 7, h + 8 + step, 2, 1, P.elephantShade);
      rect(ctx, x + 5, h + 6 - step, 2, 3, V.tux); rect(ctx, x + 5, h + 9 - step, 2, 1, P.elephantShade);
    } else {
      rect(ctx, x - 7, h + 5 - bob, 3, 1, V.shirt); rect(ctx, x + 4, h + 5 - (1 - bob), 3, 1, V.shirt);
      rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade);
    }
  }

  /** A croupier: a green visor, a bow tie, a black waistcoat showing only at the edges of the lens shirt. */
  function croupierGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    const step = walking ? Math.floor(t / 140) % 2 : 0;
    rect(ctx, x - 4, y + 1, 1, 6, V.vest); rect(ctx, x + 3, y + 1, 1, 6, V.vest);
    rect(ctx, x - 5, y + 2 + step, 1, 1, V.garter); rect(ctx, x + 4, y + 3 - step, 1, 1, V.garter);
    if (dir !== 'up') { rect(ctx, x - 2, y + 1, 1, 2, V.bow); rect(ctx, x + 1, y + 1, 1, 2, V.bow); rect(ctx, x - 1, y + 1, 2, 1, V.bowDark); }
    rect(ctx, x - 4, y - 9, 8, 1, V.visorDark);
    if (dir !== 'up') {
      const vx = dir === 'left' ? -2 : dir === 'right' ? 1 : 0;
      rect(ctx, x - 4 + vx, y - 8, 9, 1, V.visor);
    }
    ctx.globalAlpha = 1;
  }

  // Willy as a little stage magician: his own drawing (the classic one is not called, so no paper cone).
  const M = {
    hat: '#1b1820', hatShine: '#45404f', band: '#b8202e', cape: '#221c2a', lining: '#c2283a', vest: '#5a2f7a', vestDark: '#3e1f56',
    shirt: '#f3f0ea', skin: '#f1c9a5', skinShade: '#d9a982', hair: '#5a3a24', pants: '#2a2630', glove: '#ffffff', wand: '#141216', star: '#ffe27a',
  };

  /** His top hat, tilted by `tilt`, its red band. */
  function topHat(ctx, x, y, tilt) {
    rect(ctx, x - 5 + tilt, y - 9, 10, 1, M.hat);
    rect(ctx, x - 3 + tilt, y - 16, 6, 7, M.hat); rect(ctx, x - 3 + tilt, y - 11, 6, 1, M.band);
    rect(ctx, x - 2 + tilt, y - 15, 1, 3, M.hatShine);
  }

  /** Willy as a small magician: top hat, purple waistcoat, a black cape lined with red, a wand. */
  function magicianDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    // The cape behind him, its red lining showing on both sides.
    rect(ctx, x - 6, y, 12, 8, M.cape);
    if (dir !== 'up') { rect(ctx, x - 5, y + 1, 1, 7, M.lining); rect(ctx, x + 4, y + 1, 1, 7, M.lining); }
    if (!seated) {
      rect(ctx, x - 3, y + 6, 2, 4 - step, M.pants); rect(ctx, x + 1, y + 6, 2, 3 + step, M.pants);
      rect(ctx, x - 3, y + 10 - step, 2, 1, P.shoe); rect(ctx, x + 1, y + 9 + step, 2, 1, P.shoe);
    }
    if (dir === 'up') {
      rect(ctx, x - 5, y, 10, 8, M.cape); rect(ctx, x - 5, y, 10, 1, M.hat);
    } else {
      rect(ctx, x - 4, y, 8, 7, M.vest); rect(ctx, x - 4, y + 6, 8, 1, M.vestDark);
      rect(ctx, x - 1, y, 2, 4, M.shirt); rect(ctx, x - 2, y, 1, 1, M.band); rect(ctx, x + 1, y, 1, 1, M.band);
      rect(ctx, x - 5, y + 1 + step, 1, 4, M.cape); rect(ctx, x - 5, y + 5 + step, 1, 1, M.glove);
      rect(ctx, x + 4, y + 2 - step, 1, 4, M.cape); rect(ctx, x + 4, y + 6 - step, 1, 1, M.glove);
      // The wand in his right hand, its tip twinkling now and then.
      rect(ctx, x + 5, y + 5 - step, 1, 1, M.wand); rect(ctx, x + 6, y + 4 - step, 1, 1, M.wand); rect(ctx, x + 7, y + 3 - step, 1, 1, M.glove);
      if (!asleep && Math.floor(t / 700) % 3 === 0) { rect(ctx, x + 8, y + 2 - step, 1, 1, M.star); rect(ctx, x + 7, y + 1 - step, 1, 1, M.star); }
    }
    // Head.
    rect(ctx, x - 4, y - 7, 8, 7, M.skin); rect(ctx, x - 3, y - 8, 6, 1, M.skin);
    if (dir === 'up') {
      rect(ctx, x - 4, y - 8, 8, 6, M.hair);
    } else {
      rect(ctx, x - 4, y - 8, 8, 2, M.hair); rect(ctx, x - 4, y - 6, 1, 2, M.hair); rect(ctx, x + 3, y - 6, 1, 2, M.hair);
      if (asleep) { rect(ctx, x - 3, y - 4, 2, 1, P.eye); rect(ctx, x + 1, y - 4, 2, 1, P.eye); }
      else { rect(ctx, x - 2 + ex, y - 4, 1, 1, P.eye); rect(ctx, x + 1 + ex, y - 4, 1, 1, P.eye); }
      rect(ctx, x - 1 + ex, y - 2, 2, 1, '#b0614f');
      rect(ctx, x - 3 + ex, y - 3, 1, 1, P.cheek); rect(ctx, x + 2 + ex, y - 3, 1, 1, P.cheek);
    }
    topHat(ctx, x, y, asleep ? 1 : Math.round(Math.sin(t / 500)));
  }

  /** The magician flat on his cape, crossed-out eyes, his hat rolled off rocking, cards fluttering. */
  function magicianDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    // The cape spread under him, its red lining.
    at(-11, 3, 14, 8, M.cape); at(-11, 10, 14, 1, M.lining); at(-12, 4, 1, 6, M.lining);
    at(-15, 6, 5, 2, M.pants); at(-15, 8, 5, 1, M.pants); at(-16, 6, 1, 3, P.shoe);
    at(-9, 5, 11, 5, M.vest); at(-2, 6, 4, 2, M.shirt); at(1, 6, 1, 2, M.band);
    at(2, 4, 7, 6, M.skin); at(2, 4, 1, 6, M.skinShade); at(8, 4, 1, 6, M.hair);
    at(4, 5, 1, 1, P.eye); at(6, 7, 1, 1, P.eye); at(6, 5, 1, 1, P.eye); at(4, 7, 1, 1, P.eye); at(5, 6, 1, 1, P.eye);
    // The wand dropped on the floor.
    at(-7, 12, 6, 1, M.wand); at(-1, 12, 1, 1, M.glove);
    // The top hat rolled off on its side, rocking.
    const rock = Math.round(Math.sin(t / 200));
    at(11, 3, 1, 9, M.hat); at(12, 4, 3, 7, M.hat); at(15, 4 + rock, 3, 7, M.hat);
    at(13, 4, 1, 7, M.band); at(16, 5 + rock, 1, 4, M.hatShine);
    // Cards spilled from his sleeve: one on the floor, two fluttering down in turn.
    at(-20, 10, 3, 2, K.card); at(-19, 10, 1, 1, K.cherry);
    for (const [ox, off, pip] of [[-4, 0, K.cherry], [6, 7, K.bar]]) {
      const k = (Math.floor(t / 170) + off) % 9;
      const lx = ox + Math.round(Math.sin(t / 240 + off) * 3), ly = -8 + k;
      if (Math.floor(t / 200 + off) % 2) { at(lx, ly, 3, 4, K.card); at(lx + 1, ly + 1, 1, 2, pip); }
      else at(lx + 1, ly, 1, 4, K.cardEdge);
    }
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Casino: an oversized playing card with an invented gold-and-red emblem; read, it lies face down, greyed. */
  function luckyCard(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x + 1, top - 1, 7, 7, INK); rect(ctx, x + 2, top, 5, 5, '#d2ccc4');
      for (const [bx, by] of [[0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [4, 2], [1, 3], [3, 3], [0, 4], [2, 4], [4, 4]]) rect(ctx, x + 2 + bx, top + by, 1, 1, '#a69d96');
      return;
    }
    rect(ctx, x + 1, top - 2, 7, 8, INK);
    rect(ctx, x + 2, top - 1, 5, 6, '#fbf6ea');
    rect(ctx, x + 2, top - 1, 1, 1, '#c41e3a'); rect(ctx, x + 6, top + 4, 1, 1, '#c41e3a');
    rect(ctx, x + 4, top, 1, 4, '#c41e3a'); rect(ctx, x + 3, top + 1, 3, 2, '#c41e3a'); rect(ctx, x + 4, top + 1, 1, 2, '#e8b830');
    rect(ctx, x + 2, top + 4, 5, 1, '#e8dcc0');
    sparkle(ctx, x, top, t);
  }

  S.addTheme('casino', {
    floor: casinoFloor, wall: casinoWall, aquarium: casinoTank, plant: casinoPlant, door: casinoDoor,
    chair: casinoChair, desk: casinoDesk, rug: casinoRug, lamp: casinoLamp, night: '#140810',
    characters: { elephant: pitBossElephant, goldfish: croupierGoldfish, dunce: magicianDunce, dunceFallen: magicianDunceFallen },
    envelope: luckyCard,
  });
}());

// EGM Office room theme « kitchen » (Restaurant kitchen): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Restaurant kitchen: a busy professional kitchen during service. A cream subway-tiled wall, a
  // long steel extractor hood with ladles and copper pans hanging from its rail, the pass window
  // to the dining room under its heat lamps with order tickets clipped above it, and shelves of
  // pots, jars and spice tins on the right. Quarry-tiled floor with floor drains, a rubber mat
  // from the swinging doors up to the chef's anti-fatigue mat. The desks are stainless prep
  // stations (a chopping board, and a pot on a burner whose blue flame burns while the reviewer
  // works), the chairs steel stools, herb pots and vegetable crates in the corners, and the
  // Goldfish live in the live seafood tank. The Elephant is the head chef (toque, double-breasted
  // jacket), the Goldfish are line cooks (skull cap, apron), Willy has become the kitchen mouse,
  // a little cook in a toque and an apron.
  const K = {
    tile: '#eee7d6', tileShade: '#e2d9c4', grout: '#c9bfa8', night: '#1d2030', backsplash: '#9ea7ae',
    steel: '#b4bcc3', steelLight: '#dde3e8', steelDark: '#7d868e', steelDeep: '#565e66',
    copper: '#c46b38', copperLight: '#e8955e', copperDark: '#8e4622',
    passDark: '#3a2a22', passWarm: '#6b4532', heat: '#ff7a3a', heatGlow: '#ffb070',
    ticket: '#fbf6e8', ticketLine: '#9a9280', ticketRed: '#d8432f',
    shelf: '#8a6a4a', shelfDark: '#634a32', jar: '#c9e3d8', jarLid: '#c0392b', spice: '#e2a93b', spiceRed: '#b8442c',
    quarryA: '#a35f4a', quarryB: '#95553f', quarryLine: '#7a4636', grip: '#b8735d',
    drain: '#5f666e', mat: '#2f3236', matRib: '#45494e', matEdge: '#e2b43a',
    board: '#c99a62', boardDark: '#9b7044', carrot: '#ef8a2a', leaf: '#4fa34a', leafDark: '#2f7a35', tomato: '#e0473a', onion: '#efe2c4',
    flame: '#3d8bf2', flameHot: '#a8d4ff', steam: '#eef3f6', knobOn: '#e0473a', knobOff: '#3a3f45',
    water: '#5aa9c9', waterDeep: '#3b85a6', glass: '#d6eef6', pebble: '#8c8478', pebbleLight: '#b5ad9f', bubble: '#f2fbff',
    vinyl: '#c0392b', vinylLight: '#e05a4a', pot: '#b7703c', potDark: '#8a5028', soil: '#4a3426', crate: '#b98b56', crateDark: '#8a6238',
    potato: '#c9a66b', potatoDark: '#a5834e', door: '#a9b1b8', doorDark: '#6f7880', porthole: '#f2c46a', moon: '#f4f1d0',
  };

  /** A floor drain: a small steel grate. */
  function drain(ctx, x, y) {
    rect(ctx, x, y, 7, 5, K.steelDeep); rect(ctx, x + 1, y + 1, 5, 3, K.drain);
    for (let i = 0; i < 3; i += 1) rect(ctx, x + 1 + i * 2, y + 1, 1, 3, K.steelDark);
  }

  /** Red quarry tiles with grip dots, two drains, and a rubber mat from the doors to the chef. */
  function kitchenFloor(ctx, w, h, top) {
    for (let y = top; y < h; y += 8) {
      for (let x = 0; x < w; x += 8) {
        const r = hash(x + 7, y + 19);
        rect(ctx, x, y, 8, 8, ((x + y) / 8) % 2 ? K.quarryA : K.quarryB);
        if (r % 4 === 0) rect(ctx, x + 2 + (r % 3), y + 2 + ((r >>> 4) % 3), 1, 1, K.grip);
      }
    }
    // The grout, as long lines rather than per tile.
    for (let y = top + 7; y < h; y += 8) rect(ctx, 0, y, w, 1, K.quarryLine);
    for (let x = 7; x < w; x += 8) rect(ctx, x, top, 1, h - top, K.quarryLine);
    rect(ctx, 0, top, w, 2, K.quarryLine);
    drain(ctx, 86, 128); drain(ctx, 228, 128);
    // The rubber mat path, ribbed, from the chef's mat down to the doors.
    const mid = w / 2;
    rect(ctx, mid - 10, top + 38, 20, h - top - 38, K.mat);
    for (let y = top + 40; y < h; y += 3) rect(ctx, mid - 9, y, 18, 1, K.matRib);
    rect(ctx, mid - 10, top + 38, 1, h - top - 38, K.matEdge); rect(ctx, mid + 9, top + 38, 1, h - top - 38, K.matEdge);
  }

  /**
   * The kitchen wall: cream subway tiles, the extractor hood with its utensil rail on the left, the
   * pass window under heat lamps with the ticket rail, shelves on the right, a small high window.
   * At night the kitchen is closed: the tiles dim, the pass goes dark, the moon shows up high.
   */
  function kitchenWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.night, night * 0.6) : c);
    rect(ctx, 0, 0, w, height, dim(K.tile));
    const grout = dim(K.grout), shade = dim(K.tileShade);
    for (let row = 0, y = 0; y < height; row += 1, y += 5) {
      rect(ctx, 0, y + 4, w, 1, grout);
      for (let x = row % 2 ? -5 : 0; x < w; x += 10) {
        rect(ctx, x + 9, y, 1, 4, grout);
        if (hash(x + 50, y) % 5 === 0) rect(ctx, x, y, 9, 4, shade);
      }
    }
    // The steel backsplash at the foot of the wall.
    rect(ctx, 0, height - 4, w, 4, dim(K.backsplash)); rect(ctx, 0, height - 4, w, 1, dim(K.steelLight));

    // The extractor hood over the range, its filter slats, the utensil rail under it.
    rect(ctx, 4, 0, 132, 3, dim(K.steelDark)); rect(ctx, 2, 3, 136, 6, dim(K.steel));
    rect(ctx, 2, 3, 136, 1, dim(K.steelLight)); rect(ctx, 0, 9, 140, 2, dim(K.steelDark));
    for (let x = 8; x < 132; x += 6) rect(ctx, x, 5, 4, 3, dim(K.steelDark));
    rect(ctx, 6, 12, 64, 1, dim(K.steelDeep));
    for (const [hx, kind] of [[10, 0], [18, 1], [28, 2], [40, 0], [48, 2], [60, 1]]) {
      rect(ctx, hx, 13, 1, 2, dim(K.steelDeep));
      if (kind === 0) { rect(ctx, hx, 15, 1, 7, dim(K.steelDark)); rect(ctx, hx - 1, 22, 3, 2, dim(K.steel)); } // a ladle
      else if (kind === 1) { rect(ctx, hx, 15, 1, 6, dim(K.steelDark)); rect(ctx, hx - 1, 21, 3, 4, dim(K.steelLight)); } // a spatula
      else { // a copper pan
        rect(ctx, hx, 15, 1, 4, dim(K.copperDark)); rect(ctx, hx - 4, 19, 9, 6, dim(K.copper));
        rect(ctx, hx - 3, 20, 3, 1, dim(K.copperLight)); rect(ctx, hx - 4, 24, 9, 1, dim(K.copperDark));
      }
    }

    // The pass to the dining room: a warm opening under heat lamps, tickets clipped above.
    const lampsOn = 1 - night;
    rect(ctx, 76, 13, 60, 1, dim(K.steelDeep));
    for (let i = 0; i < 6; i += 1) {
      const tx = 79 + i * 9 + (hash(i, 3) % 3);
      rect(ctx, tx, 14, 6, 7 + (hash(i, 7) % 3), dim(K.ticket));
      rect(ctx, tx, 14, 6, 1, dim(i % 2 ? K.ticketRed : K.steelDark));
      rect(ctx, tx + 1, 17, 4, 1, dim(K.ticketLine)); rect(ctx, tx + 1, 19, 3, 1, dim(K.ticketLine));
    }
    rect(ctx, 76, 23, 60, 13, K.steelDeep);
    rect(ctx, 78, 25, 56, 10, mix(K.passDark, K.passWarm, lampsOn));
    rect(ctx, 78, 25, 56, 1, mix(K.passDark, K.heat, lampsOn * 0.8));
    rect(ctx, 76, 34, 60, 2, dim(K.steelLight));
    for (const lx of [86, 104, 122]) {
      rect(ctx, lx - 3, 25, 7, 2, K.steelDeep);
      rect(ctx, lx - 2, 27, 5, 1, mix(K.steelDeep, K.heat, lampsOn));
      if (lampsOn > 0.5) rect(ctx, lx - 1, 28, 3, 1, K.heatGlow);
    }
    // A plate waiting on the pass.
    rect(ctx, 94, 32, 10, 2, dim(K.ticket)); rect(ctx, 97, 31, 4, 1, dim(K.leaf)); rect(ctx, 98, 31, 2, 1, dim(K.tomato));

    // Shelves on the right: pots, jars and spice tins.
    for (const sy of [14, 27]) {
      rect(ctx, 186, sy, 96, 2, dim(K.shelf)); rect(ctx, 186, sy + 2, 96, 1, dim(K.shelfDark));
      rect(ctx, 190, sy + 3, 1, 3, dim(K.shelfDark)); rect(ctx, 277, sy + 3, 1, 3, dim(K.shelfDark));
    }
    rect(ctx, 190, 7, 12, 7, dim(K.steel)); rect(ctx, 190, 7, 12, 1, dim(K.steelLight)); rect(ctx, 188, 9, 2, 2, dim(K.steelDark));
    rect(ctx, 205, 9, 10, 5, dim(K.steelDark)); rect(ctx, 204, 9, 12, 1, dim(K.steel));
    rect(ctx, 220, 8, 14, 6, dim(K.copper)); rect(ctx, 220, 8, 14, 1, dim(K.copperLight)); rect(ctx, 234, 10, 3, 1, dim(K.copperDark));
    for (let i = 0; i < 5; i += 1) {
      const jx = 242 + i * 8;
      rect(ctx, jx, 9, 6, 5, dim(K.jar)); rect(ctx, jx, 8, 6, 1, dim(K.jarLid));
      rect(ctx, jx + 1, 11, 4, 3, dim([K.tomato, K.leaf, K.spice, K.carrot, K.onion][i]));
    }
    for (let i = 0; i < 10; i += 1) {
      const sx = 190 + i * 9;
      rect(ctx, sx, 23, 6, 4, dim(i % 3 === 1 ? K.spiceRed : i % 3 ? K.spice : K.steel));
      rect(ctx, sx, 23, 6, 1, dim(K.steelDark));
    }

    // A small high window: daylight, then the moon.
    rect(ctx, 292, 4, 20, 12, dim(K.steelDark));
    rect(ctx, 293, 5, 18, 10, mix('#bfe3f0', '#141a3a', night));
    rect(ctx, 301, 5, 1, 10, dim(K.steelDark));
    if (night > 0.5) {
      ctx.globalAlpha = (night - 0.5) * 2;
      rect(ctx, 304, 7, 4, 4, K.moon); rect(ctx, 306, 7, 2, 2, '#141a3a');
      rect(ctx, 295, 7, 1, 1, '#e8ecff'); rect(ctx, 298, 12, 1, 1, '#e8ecff');
      ctx.globalAlpha = 1;
    }
    // The night light under the window: a dim blue glow when the kitchen is closed.
    rect(ctx, 296, 22, 6, 3, K.steelDeep);
    rect(ctx, 297, 23, 4, 1, night > 0.3 ? K.flameHot : dim(K.steelDark));
  }

  /** The live seafood tank: a steel-framed tank, an aerator stone bubbling, pebbles at the bottom. */
  function kitchenTank(ctx, x, y, t) {
    rect(ctx, x - 1, y - 1, 42, 23, K.steelDeep);
    rect(ctx, x, y, 40, 20, K.water); rect(ctx, x, y + 12, 40, 8, K.waterDeep);
    rect(ctx, x, y, 40, 2, K.glass); rect(ctx, x + 2, y + 3, 1, 8, K.glass);
    rect(ctx, x - 2, y - 2, 44, 1, K.steel); rect(ctx, x - 2, y + 21, 44, 1, K.steel);
    // Pebbles and a rock at the bottom.
    rect(ctx, x, y + 18, 40, 2, K.pebble);
    for (let i = 0; i < 8; i += 1) rect(ctx, x + 2 + i * 5, y + 17 + (i % 2), 2, 1, K.pebbleLight);
    rect(ctx, x + 27, y + 14, 7, 4, K.steelDark); rect(ctx, x + 28, y + 14, 3, 1, K.steel);
    // The air hose and its stone; bubbles rise and pop at the surface.
    rect(ctx, x + 35, y - 4, 1, 21, K.steelDeep); rect(ctx, x + 34, y + 16, 3, 2, K.pebbleLight);
    for (let k = 0; k < 4; k += 1) {
      const by = y + 15 - ((Math.floor(t / 120) + k * 4) % 14);
      rect(ctx, x + 34 + ((k + Math.floor(t / 300)) % 2) * 2, by, 1, 1, K.bubble);
    }
    S.swimmer(ctx, x + 14, y + 8, t);
  }

  /** In the corners: a basil pot at the top, a crate of potatoes and carrots at the bottom. */
  function kitchenPlant(ctx, x, y) {
    if (y < 100) {
      rect(ctx, x + 1, y + 11, 10, 9, P.outline);
      rect(ctx, x + 2, y + 12, 8, 7, K.pot); rect(ctx, x + 2, y + 12, 8, 2, K.potDark); rect(ctx, x + 3, y + 15, 1, 3, K.copperLight);
      rect(ctx, x + 2, y + 11, 8, 1, K.soil);
      rect(ctx, x + 1, y + 4, 4, 4, K.leafDark); rect(ctx, x + 7, y + 3, 4, 5, K.leafDark);
      rect(ctx, x + 3, y + 1, 6, 9, K.leaf); rect(ctx, x, y + 6, 4, 3, K.leaf); rect(ctx, x + 8, y + 6, 4, 3, K.leaf);
      rect(ctx, x + 5, y, 2, 2, K.leaf); rect(ctx, x + 4, y + 3, 1, 1, '#8fd07a'); rect(ctx, x + 9, y + 7, 1, 1, '#8fd07a');
      return;
    }
    rect(ctx, x - 1, y + 7, 14, 13, P.outline);
    rect(ctx, x + 1, y + 6, 3, 3, K.potato); rect(ctx, x + 4, y + 5, 3, 4, K.potatoDark); rect(ctx, x + 7, y + 6, 3, 3, K.potato);
    rect(ctx, x + 9, y + 2, 2, 6, K.carrot); rect(ctx, x + 9, y, 2, 2, K.leaf); rect(ctx, x + 2, y + 3, 2, 3, K.carrot); rect(ctx, x + 2, y + 1, 1, 2, K.leaf);
    rect(ctx, x, y + 8, 12, 11, K.crate);
    for (const cy of [y + 8, y + 12, y + 16]) rect(ctx, x, cy + 3, 12, 1, K.crateDark);
    rect(ctx, x, y + 8, 1, 11, K.crateDark); rect(ctx, x + 11, y + 8, 1, 11, K.crateDark);
  }

  /** The swinging double doors to the dining room, each with its porthole window. */
  function kitchenDoor(ctx, x, y) {
    rect(ctx, x - 2, y - 2, 28, 14, K.steelDeep);
    for (const lx of [x, x + 13]) {
      rect(ctx, lx, y, 11, 12, K.door); rect(ctx, lx, y, 11, 1, K.steelLight); rect(ctx, lx, y + 8, 11, 2, K.doorDark);
      rect(ctx, lx + 3, y + 2, 5, 4, K.steelDeep); rect(ctx, lx + 4, y + 1, 3, 6, K.steelDeep);
      rect(ctx, lx + 4, y + 2, 3, 4, K.porthole); rect(ctx, lx + 3, y + 3, 5, 2, K.porthole); rect(ctx, lx + 4, y + 2, 1, 1, '#fff0c2');
    }
  }

  /** A steel stool with a red vinyl seat, behind the seated character. */
  function kitchenChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 5, y - 14, 10, 4, K.vinyl); rect(ctx, x - 5, y - 14, 10, 1, K.vinylLight);
    rect(ctx, x - 4, y - 10, 2, 4, K.steel); rect(ctx, x + 2, y - 10, 2, 4, K.steel);
    rect(ctx, x - 4, y - 8, 8, 1, K.steelDark);
  }

  /**
   * A stainless prep station seen from the front: a chopping board with vegetables on the left,
   * a pot on its burner on the right (the office's monitor), blue flame and steam while the
   * reviewer works, and a cloth of the lens colour hanging from the front rail.
   */
  function kitchenDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 13, y + 11, 2, 3, K.steelDark); rect(ctx, x + 11, y + 11, 2, 3, K.steelDark);
    rect(ctx, x - 14, y + 2, 28, 10, K.steel); rect(ctx, x - 14, y + 11, 28, 1, K.steelDeep);
    rect(ctx, x - 14, y, 28, 2, K.steelLight); rect(ctx, x - 14, y + 2, 28, 1, K.steelDark);
    rect(ctx, x - 14, y + 5, 28, 1, K.steelDeep); // the front rail
    rect(ctx, x + 8, y + 7, 2, 2, lit ? K.knobOn : K.knobOff); rect(ctx, x + 4, y + 7, 2, 2, K.knobOff);
    // The cloth hanging from the rail, in the lens colour.
    rect(ctx, x - 9, y + 5, 6, 5, accent); rect(ctx, x - 9, y + 5, 6, 1, P.outline); rect(ctx, x - 5, y + 6, 1, 4, mix(accent, '#000000', 0.25));
    // The chopping board and its vegetables.
    rect(ctx, x - 13, y - 1, 13, 2, K.board); rect(ctx, x - 13, y, 13, 1, K.boardDark);
    rect(ctx, x - 12, y - 3, 4, 2, K.carrot); rect(ctx, x - 13, y - 3, 1, 1, K.leaf);
    rect(ctx, x - 7, y - 3, 3, 2, K.tomato); rect(ctx, x - 3, y - 2, 2, 1, K.onion); rect(ctx, x - 6, y - 4, 1, 1, K.leafDark);
    // The burner, its flame, the pot and its steam.
    rect(ctx, x + 3, y - 1, 11, 1, K.steelDeep);
    if (lit) {
      const f = Math.floor(t / 110) % 3;
      for (let i = 0; i < 4; i += 1) rect(ctx, x + 4 + i * 3, y - 2 - ((i + f) % 2), 1, 1 + ((i + f) % 2), K.flame);
      rect(ctx, x + 5 + f, y - 2, 1, 1, K.flameHot);
    }
    rect(ctx, x + 4, y - 8, 9, 6, K.steelDark); rect(ctx, x + 4, y - 8, 9, 1, K.steelLight); rect(ctx, x + 5, y - 6, 1, 3, K.steel);
    rect(ctx, x + 2, y - 7, 2, 1, K.steelDeep); rect(ctx, x + 13, y - 7, 2, 1, K.steelDeep);
    rect(ctx, x + 5, y - 9, 7, 1, K.steel); rect(ctx, x + 8, y - 10, 1, 1, K.steelDeep);
    if (lit) {
      const s = Math.floor(t / 250) % 3;
      rect(ctx, x + 6 + (s === 1 ? 1 : 0), y - 12 - s, 1, 2, K.steam);
      rect(ctx, x + 10 - (s === 2 ? 1 : 0), y - 13 + s, 1, 2, K.steam);
    }
  }

  /** The chef's anti-fatigue mat: black rubber with rows of holes and yellow safety edges. */
  function kitchenRug(ctx, x, y, w, h) {
    rect(ctx, x + 1, y, w - 2, h, K.mat); rect(ctx, x, y + 1, w, h - 2, K.mat);
    rect(ctx, x + 1, y, w - 2, 1, K.matEdge); rect(ctx, x + 1, y + h - 1, w - 2, 1, K.matEdge);
    for (let j = 3; j < h - 2; j += 3) {
      for (let i = 3 + (j % 2) * 2; i < w - 3; i += 4) rect(ctx, x + i, y + j, 2, 1, K.matRib);
    }
  }

  /** A heat lamp hanging on its cord: the bulb takes the stage colour and glows down. */
  function kitchenLamp(ctx, x, light, t = 0) {
    rect(ctx, x, 24, 1, 6, K.steelDeep);
    rect(ctx, x - 1, 30, 3, 1, K.steelDark);
    rect(ctx, x - 3, 31, 7, 3, K.copper); rect(ctx, x - 3, 31, 7, 1, K.copperLight); rect(ctx, x - 4, 34, 9, 1, K.copperDark);
    rect(ctx, x - 2, 35, 5, 1, light ? light.color : K.steelDark);
    if (!light) return;
    const pulse = 0.9 + 0.1 * Math.sin(t / 400 + x);
    ctx.globalAlpha = 0.25 * light.strength * pulse;
    rect(ctx, x - 6, 36, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength * pulse;
    rect(ctx, x - 10, 39, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    toque: '#fdfdf8', toqueShade: '#d8d6cc', jacket: '#f6f4ec', jacketShade: '#d2cec2', button: '#6e6a62',
    scarf: '#d94b3b', apron: '#f3f1ea', apronTie: '#c9c5b8', cap: '#fafaf5', capShade: '#cfcbbf',
  };

  /** The head chef: a tall pleated toque, a double-breasted white jacket and a red neckerchief. */
  function chefElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    const step = walk?.moving ? Math.floor(t / 200) % 2 : 0;
    // The jacket over the body.
    rect(ctx, x - 6, h + 3, 12, 8, V.jacket); rect(ctx, x - 6, h + 10, 12, 1, V.jacketShade);
    if (dir === 'up') {
      rect(ctx, x, h + 4, 1, 6, V.jacketShade);
      rect(ctx, x - 3, h + 3, 6, 1, V.scarf); // the knot at the back
    } else {
      rect(ctx, x - 3, h + 3, 6, 2, V.scarf);
      for (const by of [h + 6, h + 8]) { rect(ctx, x - 4, by, 1, 1, V.button); rect(ctx, x + 3, by, 1, 1, V.button); }
      rect(ctx, x + 1 + ex, h + 5, 1, 5, V.jacketShade); // the crossed front
      // The trunk and tusks stay in front of the jacket.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    if (walk) {
      // White sleeves swinging, the hands at their ends.
      rect(ctx, x - 7, h + 5 + step, 2, 3, V.jacket); rect(ctx, x - 7, h + 8 + step, 2, 1, P.elephantShade);
      rect(ctx, x + 5, h + 6 - step, 2, 3, V.jacket); rect(ctx, x + 5, h + 9 - step, 2, 1, P.elephantShade);
    } else {
      // Seated, the hands rest on the station, white cuffs above them.
      rect(ctx, x - 7, h + 5 - bob, 3, 1, V.jacketShade); rect(ctx, x + 4, h + 5 - (1 - bob), 3, 1, V.jacketShade);
      rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade);
    }
    // The toque: an outline, the puffed top with its pleats, the band over the forehead.
    rect(ctx, x - 7, h - 17, 14, 7, P.outline); rect(ctx, x - 6, h - 18, 12, 1, P.outline);
    rect(ctx, x - 6, h - 17, 12, 7, V.toque);
    for (const px of [x - 3, x, x + 3]) rect(ctx, px, h - 16, 1, 6, V.toqueShade);
    rect(ctx, x - 5, h - 10, 10, 3, V.toque); rect(ctx, x - 5, h - 8, 10, 1, V.toqueShade);
  }

  /** A line cook: a white skull cap (the tail fin poking through), a white apron over the lens shirt. */
  function cookGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 3, y - 10, 6, 1, V.cap); rect(ctx, x - 4, y - 9, 8, 2, V.cap); rect(ctx, x - 4, y - 8, 8, 1, V.capShade);
    rect(ctx, x - 1, y - 12, 2, 2, P.fishFin);
    if (dir === 'up') {
      rect(ctx, x - 4, y + 4, 8, 1, V.apronTie); rect(ctx, x - 1, y + 4, 2, 2, V.apron);
    } else {
      rect(ctx, x - 4, y + 4, 8, 1, V.apronTie); rect(ctx, x - 3, y + 5, 6, 2, V.apron);
    }
    ctx.globalAlpha = 1;
  }

  // Willy as the kitchen mouse: his own drawing (the classic one is not called, so no paper cone).
  const M = {
    fur: '#b29a84', furShade: '#8f7865', furLight: '#e2d3c2', ear: '#eea9b6', nose: '#e2788c',
    whisker: '#5a4c44', tail: '#d9a0a8', cheese: '#f2c94c', cheeseHole: '#c99a22',
  };

  /** Willy as a small mouse cook: big round ears, whiskers, a toque, a red neckerchief and an apron, a long tail. */
  function mouseDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    // The tail, behind him, on the side away from where he faces; it sways.
    const back = mirrored(ctx, x, y, dir === 'right');
    const sway = asleep ? 0 : Math.round(Math.sin(t / 300));
    if (seated) { back(4, 5, 1, 4, M.tail); back(5, 9, 2, 1, M.tail); back(7, 8 + sway, 1, 1, M.tail); }
    else { back(3, 7, 3, 1, M.tail); back(6, 6, 1, 1, M.tail); back(7, 5 + sway, 1, 1, M.tail); back(8, 4 + sway, 1, 1, M.tail); }
    if (!seated) {
      rect(ctx, x - 3, y + 6, 2, 3 - step, M.fur); rect(ctx, x + 1, y + 6, 2, 2 + step, M.fur);
      rect(ctx, x - 4, y + 9 - step, 3, 1, M.ear); rect(ctx, x + 1, y + 8 + step, 3, 1, M.ear);
    }
    // Body, neckerchief and apron.
    rect(ctx, x - 4, y, 8, 7, M.fur);
    if (dir === 'up') rect(ctx, x - 4, y + 3, 8, 1, V.apronTie);
    else {
      rect(ctx, x - 3, y + 2, 6, 5, V.apron); rect(ctx, x - 4, y + 2, 8, 1, V.apronTie);
      rect(ctx, x - 3, y, 6, 1, V.scarf); rect(ctx, x - 1, y + 1, 2, 1, V.scarf);
    }
    rect(ctx, x - 5, y + 1 + step, 1, 4, M.fur); rect(ctx, x + 4, y + 2 - step, 1, 4, M.fur);
    rect(ctx, x - 5, y + 4 + step, 1, 1, M.ear); rect(ctx, x + 4, y + 5 - step, 1, 1, M.ear);
    // Head and big round ears.
    rect(ctx, x - 8, y - 11, 4, 4, M.fur); rect(ctx, x + 4, y - 11, 4, 4, M.fur);
    rect(ctx, x - 7, y - 12, 2, 1, M.fur); rect(ctx, x + 5, y - 12, 2, 1, M.fur);
    rect(ctx, x - 7, y - 10, 2, 2, M.ear); rect(ctx, x + 5, y - 10, 2, 2, M.ear);
    rect(ctx, x - 4, y - 7, 8, 7, M.fur); rect(ctx, x - 3, y - 8, 6, 1, M.fur);
    rect(ctx, x - 4, y - 1, 8, 1, M.furShade);
    if (dir !== 'up') {
      if (asleep) { rect(ctx, x - 3, y - 5, 2, 1, P.eye); rect(ctx, x + 1, y - 5, 2, 1, P.eye); }
      else { rect(ctx, x - 2 + ex, y - 5, 1, 2, P.eye); rect(ctx, x + 1 + ex, y - 5, 1, 2, P.eye); }
      // The snout, its pink nose, the whiskers.
      const sx = x + ex * 2;
      rect(ctx, sx - 2, y - 3, 4, 2, M.furLight); rect(ctx, sx - 1 + ex, y - 3, 2, 1, M.nose);
      rect(ctx, sx - 5, y - 3, 2, 1, M.whisker); rect(ctx, sx + 3, y - 3, 2, 1, M.whisker);
      rect(ctx, sx - 5, y - 1, 2, 1, M.whisker); rect(ctx, sx + 3, y - 1, 2, 1, M.whisker);
    }
    // A small toque between the ears, wobbling.
    const tilt = asleep ? 1 : Math.round(Math.sin(t / 500));
    rect(ctx, x - 4 + tilt, y - 15, 8, 5, P.outline); rect(ctx, x - 3 + tilt, y - 16, 6, 1, P.outline);
    rect(ctx, x - 3 + tilt, y - 15, 6, 5, V.cap); rect(ctx, x + tilt, y - 14, 1, 4, V.capShade);
    rect(ctx, x - 4, y - 10, 8, 3, P.outline); rect(ctx, x - 3, y - 10, 6, 2, V.cap); rect(ctx, x - 3, y - 9, 6, 1, V.capShade);
  }

  /** The mouse flat on the tiles, its toque rolled off and rocking, a wedge of cheese dropped behind it. */
  function mouseDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const sway = Math.round(Math.sin(t / 300));
    // Tail and legs behind, then the body in its apron.
    at(-15, 8, 5, 1, M.tail); at(-17, 7 + sway, 2, 1, M.tail);
    at(-10, 6, 4, 2, M.fur); at(-11, 6, 1, 2, M.ear); at(-10, 9, 4, 1, M.fur); at(-11, 9, 1, 1, M.ear);
    at(-6, 5, 8, 5, M.fur); at(-5, 6, 6, 3, V.apron); at(1, 5, 1, 5, V.scarf);
    // Head on its side, ears, snout, crossed-out eyes.
    at(2, 4, 7, 6, M.fur); at(2, 9, 7, 1, M.furShade);
    at(2, 0, 3, 4, M.fur); at(6, 0, 3, 4, M.fur); at(3, 1, 1, 2, M.ear); at(7, 1, 1, 2, M.ear);
    at(9, 6, 2, 3, M.furLight); at(11, 7, 1, 1, M.nose); at(11, 5, 2, 1, M.whisker); at(11, 9, 2, 1, M.whisker);
    at(4, 5, 1, 1, P.eye); at(6, 7, 1, 1, P.eye); at(6, 5, 1, 1, P.eye); at(4, 7, 1, 1, P.eye); at(5, 6, 1, 1, P.eye);
    // The toque on its side beyond the head, rocking.
    const rock = Math.round(Math.sin(t / 200));
    at(13, 5 + rock, 3, 5, P.outline); at(16, 4, 4, 7, P.outline);
    at(14, 6 + rock, 2, 3, V.cap); at(16, 5, 3, 5, V.cap); at(17, 6, 1, 3, V.capShade);
    // The cheese it was carrying.
    at(-22, 9, 5, 3, M.cheese); at(-22, 8, 2, 1, M.cheese); at(-21, 10, 1, 1, M.cheeseHole); at(-19, 9, 1, 1, M.cheeseHole);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Kitchen: an order ticket on its spike; read, it is torn in two and greyed. */
  function orderTicket(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x, top + 1, 4, 5, INK); rect(ctx, x + 1, top + 2, 2, 3, '#d2ccbf'); rect(ctx, x + 1, top + 2, 2, 1, '#a88880');
      rect(ctx, x + 5, top + 2, 4, 4, INK); rect(ctx, x + 6, top + 3, 2, 2, '#bdb6a8'); rect(ctx, x + 6, top + 4, 2, 1, '#9d968a');
      return;
    }
    rect(ctx, x + 1, top, 7, 6, INK);
    rect(ctx, x + 2, top + 1, 5, 4, K.ticket); rect(ctx, x + 2, top + 1, 5, 1, K.ticketRed);
    rect(ctx, x + 3, top + 3, 3, 1, K.ticketLine);
    rect(ctx, x + 4, top - 1, 1, 2, K.steelLight); // the spike through it
    rect(ctx, x + 2, top + 5, 5, 1, K.steelDark); // its base
    sparkle(ctx, x, top, t);
  }

  S.addTheme('kitchen', {
    floor: kitchenFloor, wall: kitchenWall, aquarium: kitchenTank, plant: kitchenPlant, door: kitchenDoor,
    chair: kitchenChair, desk: kitchenDesk, rug: kitchenRug, lamp: kitchenLamp, night: '#120d0c',
    characters: { elephant: chefElephant, goldfish: cookGoldfish, dunce: mouseDunce, dunceFallen: mouseDunceFallen },
    envelope: orderTicket,
  });
}());

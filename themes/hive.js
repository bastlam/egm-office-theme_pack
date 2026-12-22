// EGM Office room theme « hive » (Beehive): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Beehive: the office sits inside a giant hive. The back wall is a honeycomb of wax cells, some
  // empty, some capped, some brimming with honey, a larva peeking from a few, honey dripping down;
  // on the right a hole in the comb looks out on the sky and a flower meadow (stars at night, when
  // the honey glows warmer). Warm wax floor with a faint hex pattern, pollen grains and honey
  // puddles, a trail of honey cells from the lead desk to the hive entrance. The desks are wax
  // blocks with a glowing honey cell for a screen, the chairs flower petals, the rug a big flower,
  // flowers in wax pots in the corners, and the Goldfish live in a dew drop held in a wax cup. The
  // Elephant is the queen (crown, striped vest, tiny wings), the Goldfish are worker bees
  // (antennae, wings, stripes over their lens-colour shirt), Willy is the beekeeper (veiled hat).
  const K = {
    deep: '#1a0f04',
    comb: '#c98f2e', combDark: '#9a6a1e', combLight: '#e2b25a', combDeep: '#4a2a08', ledge: '#b07a26',
    cellIn: '#7a4a14', cellDeep: '#5e360c', cap: '#ecd08a', capLight: '#fbe9b8',
    honey: '#f2a516', honeyLight: '#ffe08a', honeyGlow: '#ffc94a', honeyDim: '#6e4a1a',
    larva: '#f5f0e0', larvaShade: '#d8cdb0',
    waxA: '#bf9a5e', waxB: '#b48f54', seam: '#9c7a44', shade: '#8f6630',
    pollen: '#f3d34a', puddle: '#e09a1a', trail: '#d39a2c', trailEdge: '#a8741f',
    sky: '#8fd0f0', skyLow: '#c4e8f5', nightSky: '#141a3a', star: '#fff6c8', sun: '#fff1a0', moon: '#f0ecd2',
    meadow: '#6fb04a', meadowDark: '#4f8a34', hill: '#88c45a', bloomA: '#ff7fa8', bloomB: '#b58cff',
    dew: '#a6dcf0', dewDeep: '#72bede', dewGlint: '#f2fbff',
    petal: '#e98bb4', petalDark: '#c4628f', petalLight: '#f7c4da', heart: '#f6c93a', heartDark: '#d89a1c',
    stem: '#4e9a3c', leaf: '#6cbf4e',
    daisy: '#f4ecd0', daisyShade: '#d9cba2',
    desk: '#d9a547', deskLight: '#efc56a', deskShade: '#b07f2c', deskDeep: '#7d5418',
    thread: '#e8dcb8', lampOff: '#8a6a3a',
  };

  /** A wax cell (a pixel hexagon, 10 × 5) at (x, y), filled with `c`. */
  function cell(ctx, x, y, c) {
    rect(ctx, x + 2, y, 6, 5, c); rect(ctx, x + 1, y + 1, 8, 3, c);
  }

  /** Warm wax floor with a faint hex pattern, pollen and honey puddles, a honey trail to the door. */
  function hiveFloor(ctx, w, h, top) {
    rect(ctx, 0, top, w, h - top, K.waxA);
    for (let y = top, row = 0; y < h; y += 8, row += 1) {
      const off = row % 2 ? 4 : 0;
      for (let x = 0; x < w; x += 8) {
        const r = hash(x + 5, y + 17);
        if (r % 3 === 0) rect(ctx, x, y, 8, 8, K.waxB);
        // The flat edges of the hexagons, offset every other row: a honeycomb hint.
        rect(ctx, x + off + 2, y, 4, 1, K.seam);
        if (r % 11 === 0) rect(ctx, x + ((r >>> 4) % 7), y + 2 + ((r >>> 8) % 5), 1, 1, K.pollen);
      }
    }
    rect(ctx, 0, top, w, 2, K.shade);
    // Honey puddles, away from the desks.
    for (const [px, py] of [[22, 130], [288, 124], [92, 170], [232, 168], [64, 86], [254, 86]]) {
      rect(ctx, px + 1, py - 1, 5, 1, K.puddle); rect(ctx, px, py, 7, 2, K.puddle);
      rect(ctx, px + 1, py + 2, 5, 1, K.trailEdge); rect(ctx, px + 2, py, 2, 1, K.honeyLight);
    }
    // The trail of honey cells from the lead desk down to the entrance.
    for (let y = top + 42, k = 0; y < h - 12; y += 7, k += 1) {
      const cx = w / 2 - 5 + (k % 2 ? 3 : -3);
      cell(ctx, cx, y + 1, K.trailEdge);
      cell(ctx, cx, y, K.trail);
      rect(ctx, cx + 3, y + 1, 2, 1, K.honeyLight);
    }
  }

  /**
   * The honeycomb wall: cells empty, capped, full of honey or with a larva, honey drips, and a hole
   * in the comb on the right onto the sky and a meadow. At night the wax darkens, the sky turns to
   * stars, and the honey glows warmer.
   */
  function hiveWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.deep, night * 0.5) : c);
    const honey = night ? mix(K.honey, K.honeyGlow, night * 0.6) : K.honey;
    const cellIn = dim(K.cellIn), cellDeep = dim(K.cellDeep), cap = dim(K.cap), capLight = dim(K.capLight);
    rect(ctx, 0, 0, w, height, dim(K.comb));
    for (let row = 0, y = 2; y < height - 6; row += 1, y += 6) {
      for (let x = row % 2 ? -5 : 0; x < w; x += 10) {
        const r = hash(x + 7, y + 29);
        // Behind the dew drop (x 140–180) the cells stay plain: nothing there but background.
        const kind = x > 128 && x < 184 ? (r % 3 ? 0 : 3) : r % 8;
        if (kind < 3) { cell(ctx, x, y, cellIn); rect(ctx, x + 2, y, 6, 1, cellDeep); }
        else if (kind < 5) { cell(ctx, x, y, cap); rect(ctx, x + 3, y + 1, 3, 1, capLight); }
        else if (kind < 7) { cell(ctx, x, y, honey); rect(ctx, x + 3, y + 1, 1, 1, K.honeyLight); }
        else {
          // A larva peeking out of its cell.
          cell(ctx, x, y, cellIn);
          rect(ctx, x + 3, y + 1, 4, 3, dim(K.larva)); rect(ctx, x + 4, y + 2, 2, 1, dim(K.larvaShade));
          rect(ctx, x + 6, y + 1, 1, 1, P.eye);
        }
      }
    }
    rect(ctx, 0, 0, w, 2, dim(K.combDark));

    // Honey running down the comb, a drop hanging at the end of each run.
    for (const [dx, dy, len] of [[24, 6, 14], [86, 12, 18], [114, 4, 10], [216, 8, 20], [242, 14, 12]]) {
      rect(ctx, dx, dy, 2, len, honey); rect(ctx, dx, dy, 1, len - 2, K.honeyLight);
      rect(ctx, dx - 1, dy + len, 4, 2, honey); rect(ctx, dx, dy + len + 2, 2, 1, honey);
    }

    // The hole in the comb: sky and a flower meadow by day, stars and the moon at night.
    const rim = dim(K.combDeep);
    rect(ctx, 286, 2, 24, 2, rim); rect(ctx, 282, 4, 32, 28, rim); rect(ctx, 286, 32, 24, 1, rim);
    const sky = mix(K.sky, K.nightSky, night), skyLow = mix(K.skyLow, K.nightSky, night * 0.9);
    rect(ctx, 288, 5, 20, 1, sky); rect(ctx, 285, 6, 26, 10, sky); rect(ctx, 285, 16, 26, 5, skyLow);
    if (night > 0.5) {
      rect(ctx, 301, 8, 3, 3, K.moon); rect(ctx, 303, 8, 1, 1, sky);
      for (let i = 0; i < 6; i += 1) { const r = hash(i, 71); rect(ctx, 286 + (r % 24), 6 + ((r >>> 5) % 11), 1, 1, K.star); }
    } else {
      rect(ctx, 301, 8, 4, 3, K.sun); rect(ctx, 302, 7, 2, 5, K.sun);
    }
    rect(ctx, 285, 19, 12, 2, dim(K.hill)); rect(ctx, 285, 21, 26, 7, dim(K.meadow)); rect(ctx, 287, 28, 22, 3, dim(K.meadowDark));
    for (const [fx, fy, c] of [[288, 22, K.bloomA], [293, 24, P.paper], [298, 21, K.pollen], [303, 25, K.bloomB], [307, 22, K.bloomA], [296, 27, P.paper]]) {
      rect(ctx, fx, fy, 2, 1, dim(c)); rect(ctx, fx, fy + 1, 1, 1, dim(K.meadowDark));
    }
    rect(ctx, 284, 4, 28, 1, dim(K.combLight));

    // The ledge at the foot of the comb.
    rect(ctx, 0, height - 4, w, 4, dim(K.ledge)); rect(ctx, 0, height - 4, w, 1, dim(K.combLight));
    for (let x = 3; x < w; x += 9) if (hash(x, 19) % 3 === 0) rect(ctx, x, height - 2, 3, 1, dim(K.combDark));
  }

  /** A dew drop held in a wax cup: the Goldfish's home (bees bring water to the hive). */
  function hiveDewDrop(ctx, x, y, t) {
    // The drop's dark outline, then the water itself, pointed at the top.
    const o = K.combDeep;
    rect(ctx, x + 18, y - 4, 4, 3, o); rect(ctx, x + 16, y - 2, 8, 3, o); rect(ctx, x + 12, y, 16, 3, o);
    rect(ctx, x + 7, y + 2, 26, 3, o); rect(ctx, x + 3, y + 4, 34, 3, o); rect(ctx, x + 1, y + 6, 38, 8, o);
    rect(ctx, x + 19, y - 3, 2, 2, K.dew); rect(ctx, x + 17, y - 1, 6, 2, K.dew); rect(ctx, x + 13, y + 1, 14, 2, K.dew);
    rect(ctx, x + 8, y + 3, 24, 2, K.dew); rect(ctx, x + 4, y + 5, 32, 2, K.dew); rect(ctx, x + 2, y + 7, 36, 7, K.dew);
    rect(ctx, x + 2, y + 11, 36, 3, K.dewDeep);
    // Light shimmering across the surface of the drop.
    const sh = Math.floor(t / 250) % 6;
    rect(ctx, x + 10, y + 4, 3, 1, K.dewGlint); rect(ctx, x + 8, y + 5, 1, 2, K.dewGlint);
    rect(ctx, x + 14 + sh * 3, y + 8, 3, 1, K.dewGlint);
    if (Math.floor(t / 900) % 2) rect(ctx, x + 19, y - 2, 1, 1, K.dewGlint);
    S.swimmer(ctx, x + 15, y + 7, t);
    // The wax cup, its rim and the hex dents on its side.
    rect(ctx, x - 1, y + 12, 42, 2, K.combLight);
    rect(ctx, x, y + 14, 40, 6, K.comb); rect(ctx, x + 2, y + 20, 36, 2, K.combDark);
    rect(ctx, x - 1, y + 14, 1, 5, K.combDeep); rect(ctx, x + 40, y + 14, 1, 5, K.combDeep);
    for (let i = 0; i < 4; i += 1) cell(ctx, x + 1 + i * 10, y + 15, K.ledge);
    rect(ctx, x + 1, y + 12, 6, 1, K.capLight);
  }

  /** A flower in a wax pot, in a corner of the hive. */
  function hivePlant(ctx, x, y) {
    // A dark outline around the pot and the bloom, so they stand out from the wax floor.
    rect(ctx, x + 1, y + 12, 10, 8, P.outline); rect(ctx, x + 1, y, 10, 9, P.outline);
    rect(ctx, x + 5, y + 7, 2, 6, K.stem); rect(ctx, x + 1, y + 9, 4, 2, K.leaf); rect(ctx, x + 7, y + 8, 4, 2, K.leaf);
    rect(ctx, x + 2, y + 9, 2, 1, K.stem);
    // The bloom: petals around a golden heart.
    rect(ctx, x + 4, y + 1, 4, 7, K.petal); rect(ctx, x + 2, y + 3, 8, 3, K.petal);
    rect(ctx, x + 4, y + 1, 2, 1, K.petalLight); rect(ctx, x + 2, y + 5, 2, 1, K.petalDark); rect(ctx, x + 8, y + 5, 2, 1, K.petalDark);
    rect(ctx, x + 5, y + 3, 2, 3, K.heart); rect(ctx, x + 6, y + 5, 1, 1, K.heartDark);
    // The wax pot with a hex dent.
    rect(ctx, x + 2, y + 13, 8, 6, K.comb); rect(ctx, x + 1, y + 13, 10, 2, K.combLight);
    rect(ctx, x + 2, y + 18, 8, 1, K.combDark); rect(ctx, x + 4, y + 15, 4, 2, K.ledge);
  }

  /** The hive entrance: a rounded opening in the wax, a landing board in front of it. */
  function hiveDoor(ctx, x, y) {
    rect(ctx, x + 1, y - 5, 22, 2, K.combDark); rect(ctx, x - 2, y - 3, 28, 11, K.combDark);
    rect(ctx, x + 2, y - 4, 20, 1, K.combLight); rect(ctx, x - 1, y - 2, 1, 9, K.combLight);
    rect(ctx, x + 4, y - 3, 16, 2, K.combDeep); rect(ctx, x + 1, y - 1, 22, 9, K.combDeep);
    // A warm glow from inside, low in the opening.
    rect(ctx, x + 4, y + 5, 16, 3, K.cellDeep); rect(ctx, x + 8, y + 6, 8, 2, K.honeyDim);
    // The landing board.
    rect(ctx, x - 4, y + 8, 32, 2, K.deskShade); rect(ctx, x - 4, y + 8, 32, 1, K.deskLight);
  }

  /** A flower-petal chair back, drawn before the seated character. */
  function hiveChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 4, y - 14, 8, 8, K.daisy); rect(ctx, x - 5, y - 13, 10, 6, K.daisy);
    rect(ctx, x - 1, y - 14, 1, 8, K.daisyShade); rect(ctx, x - 5, y - 10, 10, 1, K.daisyShade);
    rect(ctx, x - 2, y - 12, 3, 3, K.heart); rect(ctx, x - 1, y - 11, 1, 1, K.heartDark);
  }

  /**
   * A block of honeycomb for a desk, seen from the front: a glowing honey cell on the right (the
   * office's monitor) pulses while the reviewer works, a pollen ball on the left, and a wax tablet
   * marked with the lens colour on the front.
   */
  function hiveDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 2, 28, 12, K.deskDeep);
    rect(ctx, x - 14, y, 28, 11, K.desk); rect(ctx, x - 14, y + 10, 28, 1, K.deskShade);
    rect(ctx, x - 15, y - 1, 30, 2, K.deskLight);
    cell(ctx, x - 13, y + 3, K.deskShade); cell(ctx, x + 3, y + 3, K.deskShade);
    rect(ctx, x - 10, y + 4, 2, 1, K.honey); rect(ctx, x + 6, y + 4, 2, 1, K.honey);
    // The wax tablet with the lens colour, in the middle of the front.
    rect(ctx, x - 3, y + 4, 6, 5, P.paper); rect(ctx, x - 3, y + 4, 6, 1, accent); rect(ctx, x - 2, y + 6, 4, 1, K.deskShade);
    // A pollen ball on the left of the top.
    rect(ctx, x - 13, y - 4, 4, 3, K.pollen); rect(ctx, x - 12, y - 5, 2, 1, K.pollen); rect(ctx, x - 11, y - 3, 1, 1, K.heartDark);
    // The honey cell screen, in a hexagonal wax frame: it pulses while lit.
    rect(ctx, x + 5, y - 10, 9, 1, K.deskDeep); rect(ctx, x + 4, y - 9, 11, 7, K.deskDeep); rect(ctx, x + 5, y - 2, 9, 1, K.deskDeep);
    const pulse = Math.floor(t / 300) % 2;
    const glow = lit ? (pulse ? K.honeyGlow : K.honey) : K.honeyDim;
    rect(ctx, x + 6, y - 9, 7, 7, glow); rect(ctx, x + 5, y - 8, 9, 5, glow);
    if (lit) { rect(ctx, x + 7, y - 8, 2, 1, K.honeyLight); rect(ctx, x + 8, y - 6, 3, 1, pulse ? K.honeyLight : K.honeyGlow); }
    rect(ctx, x + 8, y - 1, 3, 1, K.deskShade);
  }

  /** A big flower in front of the lead desk: petals around a golden heart dotted with pollen. */
  function hiveRug(ctx, x, y, w, h) {
    const cx = x + Math.floor(w / 2), cy = y + Math.floor(h / 2);
    // Petals: top, bottom, left, right and the four diagonals.
    rect(ctx, cx - 6, y, 12, 9, K.petal); rect(ctx, cx - 6, y + h - 9, 12, 9, K.petal);
    rect(ctx, x, cy - 5, 14, 10, K.petal); rect(ctx, x + w - 14, cy - 5, 14, 10, K.petal);
    rect(ctx, x + 5, y + 2, 11, 7, K.petalDark); rect(ctx, x + w - 16, y + 2, 11, 7, K.petalDark);
    rect(ctx, x + 5, y + h - 9, 11, 7, K.petalDark); rect(ctx, x + w - 16, y + h - 9, 11, 7, K.petalDark);
    rect(ctx, cx - 4, y + 1, 8, 1, K.petalLight); rect(ctx, x + 1, cy - 4, 1, 8, K.petalLight);
    rect(ctx, x + w - 2, cy - 4, 1, 8, K.petalLight); rect(ctx, cx - 4, y + h - 2, 8, 1, K.petalLight);
    rect(ctx, cx, y + 2, 1, 5, K.petalDark); rect(ctx, cx, y + h - 7, 1, 5, K.petalDark);
    // The heart.
    rect(ctx, cx - 9, cy - 5, 18, 10, K.heart); rect(ctx, cx - 7, cy - 6, 14, 12, K.heart);
    rect(ctx, cx - 7, cy + 4, 14, 2, K.heartDark);
    for (let i = 0; i < 9; i += 1) {
      const r = hash(i, 37);
      rect(ctx, cx - 7 + (r % 14), cy - 4 + ((r >>> 4) % 8), 1, 1, i % 2 ? K.heartDark : K.honeyLight);
    }
  }

  /** A glowing honey drop hanging on a thread; it takes the stage colour and shimmers a little. */
  function hiveLamp(ctx, x, light, t = 0) {
    rect(ctx, x, 24, 1, 6, K.thread);
    const c = light ? light.color : K.lampOff;
    rect(ctx, x, 29, 1, 2, c); rect(ctx, x - 1, 31, 3, 2, c); rect(ctx, x - 2, 33, 5, 3, c); rect(ctx, x - 1, 36, 3, 1, c);
    rect(ctx, x - 1, 33, 1, 2, light ? K.honeyLight : K.combDark);
    if (!light) return;
    const shim = 0.85 + 0.15 * Math.sin(t / 260 + x);
    ctx.globalAlpha = 0.25 * light.strength * shim;
    rect(ctx, x - 6, 37, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength * shim;
    rect(ctx, x - 10, 40, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    crown: '#ffd54a', crownDark: '#c99a1a', jewel: '#d6336c',
    stripe: '#f4c430', band: '#2a2118', wing: '#e4f6ff', wingEdge: '#a9c8dc', bobble: '#f7d038',
    hat: '#f2efe6', hatShade: '#cfc9b8', hatBand: '#8a7a5c', veil: '#3d3a36', veilDark: '#26241f',
  };

  /** Two small translucent wings, at (lx, y) and (rx, y), each 4 × 4. */
  function wings(ctx, lx, rx, y, alpha) {
    ctx.globalAlpha = alpha * 0.6;
    rect(ctx, lx, y, 4, 3, V.wing); rect(ctx, rx, y, 4, 3, V.wing);
    ctx.globalAlpha = alpha * 0.8;
    rect(ctx, lx, y + 3, 4, 1, V.wingEdge); rect(ctx, rx, y + 3, 4, 1, V.wingEdge);
    ctx.globalAlpha = 1;
  }

  /** The queen: a small crown, a vest striped yellow and black, tiny wings on her back. */
  function queenElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    wings(ctx, x - 11, x + 7, h + 5, 1);
    if (dir === 'up') {
      rect(ctx, x - 5, h + 4, 10, 7, V.stripe); rect(ctx, x - 5, h + 6, 10, 1, V.band); rect(ctx, x - 5, h + 9, 10, 1, V.band);
    } else {
      rect(ctx, x - 5, h + 4, 3, 7, V.stripe); rect(ctx, x + 2, h + 4, 3, 7, V.stripe);
      rect(ctx, x - 5, h + 6, 3, 1, V.band); rect(ctx, x + 2, h + 6, 3, 1, V.band);
      rect(ctx, x - 5, h + 9, 3, 1, V.band); rect(ctx, x + 2, h + 9, 3, 1, V.band);
      // The trunk and tusks stay in front of the vest.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    // Seated, the hands rest on the desk, over the vest.
    if (!walk) { rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade); }
    // The crown on top of the head, a jewel in front.
    rect(ctx, x - 3, h - 9, 6, 2, V.crown); rect(ctx, x - 3, h - 8, 6, 1, V.crownDark);
    rect(ctx, x - 3, h - 11, 1, 2, V.crown); rect(ctx, x - 1, h - 12, 2, 3, V.crown); rect(ctx, x + 2, h - 11, 1, 2, V.crown);
    if (dir !== 'up') rect(ctx, x - 1 + (ex > 0 ? 1 : ex < 0 ? -1 : 0), h - 9, 2, 1, V.jewel);
  }

  /** A worker bee: antennae with bobbles, wings on the back, dark stripes over the lens-colour shirt. */
  function workerGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 4, y + 3, 8, 1, V.band); rect(ctx, x - 4, y + 5, 8, 1, V.band);
    rect(ctx, x - 3, y - 12, 1, 3, V.band); rect(ctx, x + 2, y - 12, 1, 3, V.band);
    rect(ctx, x - 4, y - 14, 1, 2, V.band); rect(ctx, x + 3, y - 14, 1, 2, V.band);
    const wob = walking ? Math.floor(t / 140) % 2 : 0;
    rect(ctx, x - 5, y - 16 + wob, 2, 2, V.bobble); rect(ctx, x + 3, y - 16 + wob, 2, 2, V.bobble);
    ctx.globalAlpha = 1;
    wings(ctx, x - 9, x + 5, y - 1, alpha);
  }

  /** Willy is the beekeeper: a tall white hat (over his paper cone) and a veil over his face. */
  function beekeeperDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    C.dunce(ctx, x, y, dir, walking, seated, t, asleep);
    if (asleep) y += Math.floor(t / 1600) % 2;
    // The crown of the hat covers the whole cone, whatever its wobble.
    rect(ctx, x - 2, y - 20, 5, 1, V.hat); rect(ctx, x - 3, y - 19, 7, 9, V.hat);
    rect(ctx, x + 2, y - 19, 2, 9, V.hatShade); rect(ctx, x - 3, y - 13, 7, 2, V.hatBand);
    rect(ctx, x - 6, y - 10, 12, 2, V.hat); rect(ctx, x - 6, y - 9, 12, 1, V.hatShade);
    // The veil hanging from the brim: dark gauze over the face, the face still showing through.
    rect(ctx, x - 6, y - 8, 1, 7, V.veil); rect(ctx, x + 5, y - 8, 1, 7, V.veil);
    ctx.globalAlpha = 0.3;
    rect(ctx, x - 5, y - 8, 10, 7, V.veil);
    ctx.globalAlpha = 0.5;
    rect(ctx, x - 5, y - 6, 10, 1, V.veil); rect(ctx, x - 5, y - 3, 10, 1, V.veil);
    ctx.globalAlpha = 1;
    rect(ctx, x - 5, y - 1, 10, 1, V.veilDark);
  }

  /** Willy flat on the wax, his veiled hat rolled off beside him, rocking. */
  function beekeeperDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const shirt = '#8fa3bf';
    at(-11, 6, 5, 2, P.pants); at(-11, 8, 5, 1, P.pants); at(-12, 6, 1, 3, P.shoe);
    at(-6, 5, 8, 5, shirt); at(-6, 7, 8, 1, '#7a8fad');
    at(2, 4, 7, 6, '#f1c9a5'); at(2, 4, 1, 6, '#d9a982');
    at(5, 5, 1, 1, P.eye); at(7, 7, 1, 1, P.eye); at(7, 5, 1, 1, P.eye); at(5, 7, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    // The hat on its side: the brim upright, the crown pointing away, the veil spilling out.
    const rock = Math.round(Math.sin(t / 200));
    at(11, 2 + rock, 2, 10, V.hat); at(12, 2 + rock, 1, 10, V.hatShade);
    at(13, 4, 6, 6, V.hat); at(13, 4, 2, 6, V.hatBand); at(19, 5 - rock, 1, 4, V.hat); at(13, 9, 6, 1, V.hatShade);
    at(9, 10, 6, 1, V.veil); at(15, 10, 3, 1, V.veilDark);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Beehive: a small jar of honey with a label; read, the jar is empty and greyed, its lid askew. */
  function honeyJar(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x + 3, top, 6, 1, '#8f8a80');
      rect(ctx, x, top + 2, 9, 4, INK); rect(ctx, x + 1, top + 2, 7, 3, '#cfcac0');
      rect(ctx, x + 1, top + 4, 7, 1, '#b9ad94'); rect(ctx, x + 3, top + 3, 3, 1, '#a9a395');
      return;
    }
    rect(ctx, x + 1, top, 7, 2, INK); rect(ctx, x + 2, top, 5, 1, '#9a5a22');
    rect(ctx, x, top + 2, 9, 4, INK); rect(ctx, x + 1, top + 2, 7, 3, '#f0a81c');
    rect(ctx, x + 1, top + 2, 1, 1, '#ffe9a0'); rect(ctx, x + 3, top + 3, 3, 1, '#fff4d6');
    rect(ctx, x + 6, top + 2, 1, 1, '#c47a0e'); // a drip from the lid
    sparkle(ctx, x, top, t);
  }

  S.addTheme('hive', {
    floor: hiveFloor, wall: hiveWall, aquarium: hiveDewDrop, plant: hivePlant, door: hiveDoor,
    chair: hiveChair, desk: hiveDesk, rug: hiveRug, lamp: hiveLamp, night: '#1a0e04',
    characters: { elephant: queenElephant, goldfish: workerGoldfish, dunce: beekeeperDunce, dunceFallen: beekeeperDunceFallen },
    envelope: honeyJar,
  });
}());

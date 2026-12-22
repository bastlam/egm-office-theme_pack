// EGM Office room theme « mine » (Mine): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Mine: a gallery deep underground. In the rock face, a timbered tunnel mouth with an ore cart
  // on its rails, veins of gold and glowing crystals, and on the right a lava fall pouring from a
  // crack into a glowing pool. Dusty rock floor with a few lava fissures, a rail track from the
  // gallery's exit up to the lead desk. The desks are ore carts with a plank across them (a
  // lantern lights up while the reviewer works), the chairs are barrels, the rug a rail turntable,
  // rock piles with a crystal in the corners, and the Goldfish live in a flooded grotto. The
  // Elephant is the mine captain (helmet, headlamp, red bandana), the Goldfish wear a leather
  // miner's helmet with a lamp, Willy has stuck a candle on his cap.
  const K = {
    deep: '#140c0a', tunnel: '#120b09',
    rock: '#4d423c', rockDark: '#3a302b', rockLight: '#66584f', rockEdge: '#7d6c60', rockMid: '#5b4e46',
    dustA: '#75655a', dustB: '#6d5e53', pebble: '#5a4c42', pebbleLight: '#8e7e70', shade: '#5f5147',
    timber: '#8a5a32', timberDark: '#5e3b1f', timberLight: '#a8743f',
    rail: '#a2aab3', railDark: '#5f666e', sleeper: '#5e4128',
    lava: '#ff6a1a', lavaHot: '#ffd23f', lavaDark: '#c2310f', crust: '#3a1a12', crackEdge: '#2c1e19',
    gold: '#e8b830', goldLight: '#fff0a0', crystal: '#5fcde4', crystalLight: '#c4f2fb', crystalDark: '#2f8fae',
    cart: '#5d6670', cartDark: '#3e454d', cartLight: '#7d8790', rivet: '#b2bac3', wheel: '#29272b',
    water: '#3f97b8', waterDeep: '#2f7896', foam: '#bfe6f2',
    barrel: '#9a6a3c', barrelDark: '#6e4a28', hoop: '#4a4f57',
    plate: '#6a7179', plateInner: '#5a6068',
    lantern: '#33302c', glassOff: '#4a4740', chain: '#7a7f86',
  };

  /** A short glowing fissure in the floor, from (x, y) to the right. */
  function fissure(ctx, x, y) {
    const drop = [0, 1, 1, 2, 1, 2, 3, 3, 2, 3];
    for (let k = 0; k < drop.length; k += 1) rect(ctx, x + k, y + drop[k] - 1, 1, 3, K.crackEdge);
    for (let k = 0; k < drop.length; k += 1) rect(ctx, x + k, y + drop[k], 1, 1, k % 3 ? K.lava : K.lavaHot);
  }

  /** Dusty rock floor, a few lava fissures, and a rail track from the exit up to the lead desk. */
  function mineFloor(ctx, w, h, top) {
    for (let y = top; y < h; y += 8) {
      for (let x = 0; x < w; x += 8) {
        const r = hash(x + 3, y + 11);
        rect(ctx, x, y, 8, 8, r % 3 === 0 ? K.dustB : K.dustA);
        if (r % 5 === 0) rect(ctx, x + (r % 6), y + ((r >>> 3) % 6), 2, 1, K.pebble);
        if (r % 13 === 0) rect(ctx, x + ((r >>> 5) % 6), y + ((r >>> 9) % 6), 1, 1, K.pebbleLight);
      }
    }
    rect(ctx, 0, top, w, 2, K.shade);
    for (const [fx, fy] of [[18, 126], [290, 128], [84, 176], [224, 174]]) fissure(ctx, fx, fy);
    // The track: sleepers, then two rails with their shine.
    const mid = w / 2;
    for (let y = top + 36; y < h; y += 5) rect(ctx, mid - 10, y, 20, 2, K.sleeper);
    for (const rx of [mid - 7, mid + 5]) {
      rect(ctx, rx, top + 36, 2, h - top - 36, K.railDark);
      rect(ctx, rx, top + 36, 1, h - top - 36, K.rail);
    }
  }

  /**
   * The rock face of the gallery: a timbered tunnel mouth with an ore cart on the left, veins of
   * gold and crystals, a lava fall and its pool on the right, shoring and a pickaxe at the end.
   * Underground there is no sky: at night the rock darkens and the crystals glow brighter.
   */
  function mineWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.deep, night * 0.55) : c);
    const rock = dim(K.rock), rockDark = dim(K.rockDark), rockLight = dim(K.rockLight);
    rect(ctx, 0, 0, w, height, rock);
    for (let y = 0; y < height; y += 5) {
      for (let x = (y / 5) % 2 ? -4 : 0; x < w; x += 9) {
        const r = hash(x + 31, y + 3);
        if (r % 3 === 0) rect(ctx, x, y, 9, 5, rockDark);
        else if (r % 5 === 0) rect(ctx, x + 1, y, 6, 1, rockLight);
        if (r % 7 === 0) rect(ctx, x + ((r >>> 4) % 7), y + 2 + ((r >>> 8) % 3), 2, 1, rockDark);
      }
    }
    // The ceiling and its small stalactites.
    rect(ctx, 0, 0, w, 2, rockDark);
    for (let x = 4; x < w; x += 23) {
      const r = hash(x, 97);
      const sx = x + (r % 9);
      rect(ctx, sx, 2, 3, 1, rockDark); rect(ctx, sx + 1, 3, 1, 1 + (r % 2), rockDark);
    }

    // The glow of the lava over the rock around the fall and the pool.
    const glow = mix(K.rock, K.lava, 0.3 + night * 0.15);
    const glowFar = mix(K.rock, K.lava, 0.15 + night * 0.1);
    rect(ctx, 220, 0, 22, 30, glowFar); rect(ctx, 224, 0, 14, 30, glow);
    rect(ctx, 202, 24, 58, 8, glowFar); rect(ctx, 206, 27, 50, 4, glow);
    // The lava fall from a crack in the ceiling, dark streaks running down it.
    rect(ctx, 225, 0, 12, 2, K.lavaDark);
    rect(ctx, 228, 2, 6, 28, K.lava); rect(ctx, 230, 2, 2, 28, K.lavaHot);
    for (let y = 4; y < 28; y += 5) rect(ctx, 228 + (hash(y, 41) % 2) * 5, y + (hash(y, 43) % 3), 1, 2, K.lavaDark);
    // The pool, its crust and the splash at the foot of the fall.
    rect(ctx, 210, 30, 44, 1, K.lava); rect(ctx, 208, 31, 48, 5, K.lava);
    rect(ctx, 214, 32, 6, 2, K.crust); rect(ctx, 241, 33, 8, 2, K.crust); rect(ctx, 236, 31, 2, 1, K.crust);
    rect(ctx, 224, 29, 14, 2, K.lavaHot); rect(ctx, 211, 33, 1, 1, K.lavaHot); rect(ctx, 251, 32, 1, 1, K.lavaHot);

    // The tunnel mouth: a dark gallery in a timber frame, the rails going in, an ore cart on them.
    rect(ctx, 22, 11, 30, height - 11, K.tunnel);
    for (let k = 0; k < 10; k += 1) {
      rect(ctx, 25 + Math.round(k * 0.6), height - 5 - k, 1, 1, K.railDark);
      rect(ctx, 48 - Math.round(k * 0.6), height - 5 - k, 1, 1, K.railDark);
    }
    rect(ctx, 26, height - 7, 22, 1, K.sleeper); rect(ctx, 28, height - 11, 18, 1, K.sleeper);
    rect(ctx, 29, 28, 16, 6, K.cart); rect(ctx, 29, 28, 16, 1, K.cartLight); rect(ctx, 30, 34, 14, 1, K.cartDark);
    rect(ctx, 32, 30, 1, 1, K.rivet); rect(ctx, 41, 30, 1, 1, K.rivet);
    rect(ctx, 31, 35, 3, 2, K.wheel); rect(ctx, 40, 35, 3, 2, K.wheel);
    rect(ctx, 31, 25, 12, 3, K.rockMid); rect(ctx, 33, 24, 7, 1, K.rockMid);
    rect(ctx, 34, 25, 1, 1, K.gold); rect(ctx, 38, 26, 2, 1, K.gold); rect(ctx, 32, 27, 1, 1, K.rockLight);
    rect(ctx, 18, 10, 4, height - 10, K.timber); rect(ctx, 21, 10, 1, height - 10, K.timberDark);
    rect(ctx, 52, 10, 4, height - 10, K.timber); rect(ctx, 52, 10, 1, height - 10, K.timberDark);
    rect(ctx, 15, 7, 44, 4, K.timber); rect(ctx, 15, 7, 44, 1, K.timberLight); rect(ctx, 15, 10, 44, 1, K.timberDark);

    // Veins of gold and clusters of crystals in the rock.
    for (let i = 0; i < 10; i += 1) rect(ctx, 66 + i * 6, 12 + (hash(i, 5) % 16), 2, 1, K.gold);
    const crystal = night ? mix(K.crystal, K.crystalLight, night * 0.6) : K.crystal;
    for (const [cx, cy] of [[90, 22], [124, 8], [190, 12]]) {
      rect(ctx, cx, cy + 2, 2, 6, crystal); rect(ctx, cx + 2, cy, 2, 8, crystal); rect(ctx, cx + 4, cy + 3, 2, 5, crystal);
      rect(ctx, cx + 2, cy, 1, 3, K.crystalLight); rect(ctx, cx, cy + 6, 6, 2, K.crystalDark);
    }

    // Shoring at the end of the gallery, a pickaxe leaning on the rock.
    rect(ctx, 272, 4, 40, 3, K.timber); rect(ctx, 272, 6, 40, 1, K.timberDark);
    for (const px of [276, 306]) { rect(ctx, px, 7, 3, height - 11, K.timber); rect(ctx, px + 2, 7, 1, height - 11, K.timberDark); }
    rect(ctx, 288, 15, 11, 2, K.cartLight); rect(ctx, 287, 16, 1, 2, K.cartLight); rect(ctx, 299, 16, 1, 2, K.cartLight);
    rect(ctx, 292, 17, 2, height - 21, K.timberLight); rect(ctx, 293, 17, 1, height - 21, K.timber);

    // The ledge at the foot of the rock face, a few stones on it.
    rect(ctx, 0, height - 4, w, 4, dim(K.rockEdge)); rect(ctx, 0, height - 4, w, 1, dim(K.pebbleLight));
    for (let x = 0; x < w; x += 7) if (hash(x, 13) % 3 === 0) rect(ctx, x, height - 2, 3, 1, rockDark);
  }

  /** A flooded grotto in the rock: the Goldfish's home. Water drips from a stalactite. */
  function mineGrotto(ctx, x, y, t) {
    rect(ctx, x - 2, y - 1, 44, 23, K.rockDark);
    rect(ctx, x - 1, y - 1, 42, 1, K.rockEdge);
    rect(ctx, x, y, 40, 6, K.tunnel);
    rect(ctx, x, y + 6, 40, 14, K.water); rect(ctx, x, y + 15, 40, 5, K.waterDeep);
    // Stalactites at the top of the grotto.
    rect(ctx, x + 6, y, 3, 2, K.rockMid); rect(ctx, x + 7, y + 2, 1, 1, K.rockMid);
    rect(ctx, x + 27, y, 4, 2, K.rockMid); rect(ctx, x + 28, y + 2, 2, 1, K.rockMid); rect(ctx, x + 28, y + 3, 1, 1, K.rockMid);
    // A drop forms, falls, and rings the surface.
    const phase = (t % 1800) / 1800;
    if (phase < 0.6) rect(ctx, x + 28, y + 4, 1, 1, K.foam);
    else rect(ctx, x + 28, y + 4 + Math.round(((phase - 0.6) / 0.4) * 2), 1, 1, K.foam);
    const ripple = Math.floor(t / 300) % 3;
    rect(ctx, x, y + 6, 40, 1, K.foam); rect(ctx, x + 6 + ripple * 2, y + 8, 5, 1, K.foam);
    if (phase < 0.2) rect(ctx, x + 26, y + 7, 5, 1, K.crystalLight);
    // Crystals and gold pebbles at the bottom, glowing through the water.
    rect(ctx, x + 3, y + 15, 2, 5, K.crystal); rect(ctx, x + 5, y + 13, 2, 7, K.crystal); rect(ctx, x + 5, y + 13, 1, 2, K.crystalLight);
    rect(ctx, x + 34, y + 16, 2, 4, K.crystal); rect(ctx, x + 36, y + 17, 1, 3, K.crystalDark);
    rect(ctx, x, y + 19, 40, 1, K.pebble); rect(ctx, x + 14, y + 18, 3, 1, K.gold); rect(ctx, x + 24, y + 19, 2, 1, K.gold);
    S.swimmer(ctx, x + 16, y + 10, t);
  }

  /** A pile of rocks with a crystal growing out of it, in a corner of the gallery. */
  function minePlant(ctx, x, y) {
    // A dark outline first, so the pile stands out from the dusty floor.
    rect(ctx, x + 1, y + 5, 9, 8, P.outline); rect(ctx, x - 1, y + 11, 14, 9, P.outline);
    rect(ctx, x + 7, y + 1, 6, 10, P.outline);
    rect(ctx, x + 8, y + 2, 2, 8, K.crystal); rect(ctx, x + 10, y + 4, 2, 6, K.crystal);
    rect(ctx, x + 8, y + 2, 1, 3, K.crystalLight); rect(ctx, x + 11, y + 4, 1, 2, K.crystalLight);
    rect(ctx, x + 2, y + 6, 7, 7, K.rockEdge); rect(ctx, x + 2, y + 6, 4, 1, K.pebbleLight); rect(ctx, x + 7, y + 8, 2, 5, K.rockMid);
    rect(ctx, x, y + 12, 12, 7, K.rockLight); rect(ctx, x, y + 12, 5, 1, K.pebbleLight);
    rect(ctx, x, y + 17, 12, 2, K.rockMid); rect(ctx, x + 6, y + 13, 1, 4, K.rockMid);
    rect(ctx, x + 3, y + 15, 1, 1, K.gold); rect(ctx, x + 9, y + 15, 1, 1, K.gold);
  }

  /** The way out: a timbered gallery mouth at the bottom, the rails running into the dark. */
  function mineDoor(ctx, x, y) {
    rect(ctx, x + 1, y - 3, 22, 13, K.tunnel);
    rect(ctx, x + 3, y + 1, 18, 1, K.sleeper); rect(ctx, x + 3, y + 6, 18, 1, K.sleeper);
    rect(ctx, x + 5, y - 3, 1, 13, K.railDark); rect(ctx, x + 17, y - 3, 1, 13, K.railDark);
    rect(ctx, x - 2, y - 5, 3, 15, K.timber); rect(ctx, x, y - 5, 1, 15, K.timberDark);
    rect(ctx, x + 23, y - 5, 3, 15, K.timber); rect(ctx, x + 23, y - 5, 1, 15, K.timberDark);
    rect(ctx, x - 4, y - 8, 32, 3, K.timber); rect(ctx, x - 4, y - 8, 32, 1, K.timberLight); rect(ctx, x - 4, y - 6, 32, 1, K.timberDark);
  }

  /** A barrel behind the seated character. */
  function mineChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 5, y - 14, 10, 8, K.barrel);
    rect(ctx, x - 2, y - 14, 1, 8, K.barrelDark); rect(ctx, x + 2, y - 14, 1, 8, K.barrelDark);
    rect(ctx, x - 5, y - 13, 10, 1, K.hoop); rect(ctx, x - 5, y - 8, 10, 1, K.hoop);
  }

  /**
   * An ore cart with a plank across it, seen from the front: a lantern on the right (the office's
   * monitor) lights up while the reviewer works, a few lumps of ore on the left, and the cart's
   * plate marked with the lens colour.
   */
  function mineDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 11, y + 10, 5, 4, K.wheel); rect(ctx, x + 6, y + 10, 5, 4, K.wheel);
    rect(ctx, x - 9, y + 11, 1, 1, K.rivet); rect(ctx, x + 8, y + 11, 1, 1, K.rivet);
    rect(ctx, x - 14, y + 1, 28, 10, K.cart); rect(ctx, x - 13, y + 11, 26, 1, K.cartDark);
    rect(ctx, x - 14, y + 2, 28, 1, K.cartLight); rect(ctx, x - 14, y + 9, 28, 1, K.cartDark);
    for (let i = 0; i < 5; i += 1) rect(ctx, x - 12 + i * 6, y + 4, 1, 1, K.rivet);
    // The plate on the cart's front, in the lens colour.
    rect(ctx, x - 4, y + 5, 8, 4, P.paper); rect(ctx, x - 4, y + 5, 8, 1, accent); rect(ctx, x - 2, y + 7, 4, 1, K.cartDark);
    // The plank, the ore lumps, the lantern.
    rect(ctx, x - 15, y - 1, 30, 2, K.timberLight); rect(ctx, x - 15, y + 1, 30, 1, K.timberDark);
    rect(ctx, x - 13, y - 4, 4, 3, K.rockMid); rect(ctx, x - 10, y - 3, 3, 2, K.rock); rect(ctx, x - 12, y - 3, 1, 1, K.gold);
    rect(ctx, x + 7, y - 11, 3, 1, K.chain);
    rect(ctx, x + 6, y - 10, 5, 1, K.cartDark);
    rect(ctx, x + 5, y - 9, 7, 7, K.lantern);
    const flicker = Math.floor(t / 150) % 3;
    rect(ctx, x + 6, y - 8, 5, 5, lit ? (flicker ? K.lava : K.lavaHot) : K.glassOff);
    if (lit) rect(ctx, x + 8, y - 7 + (flicker === 2 ? 1 : 0), 1, 3, K.goldLight);
    rect(ctx, x + 4, y - 2, 9, 1, K.cartDark);
  }

  /** A rail turntable in front of the lead desk: a riveted steel plate, rails across it. */
  function mineRug(ctx, x, y, w, h) {
    rect(ctx, x + 2, y, w - 4, h, K.plate); rect(ctx, x, y + 2, w, h - 4, K.plate); rect(ctx, x + 1, y + 1, w - 2, h - 2, K.plate);
    rect(ctx, x + 3, y + 3, w - 6, h - 6, K.plateInner);
    const midY = y + Math.floor(h / 2), midX = x + Math.floor(w / 2);
    rect(ctx, x + 1, midY - 4, w - 2, 1, K.rail); rect(ctx, x + 1, midY + 3, w - 2, 1, K.rail);
    rect(ctx, midX - 6, y + 1, 1, h - 2, K.rail); rect(ctx, midX + 5, y + 1, 1, h - 2, K.rail);
    rect(ctx, midX - 1, midY - 1, 2, 2, K.rivet);
    for (let i = 4; i < w - 3; i += 6) { rect(ctx, x + i, y + 1, 1, 1, K.rivet); rect(ctx, x + i, y + h - 2, 1, 1, K.rivet); }
  }

  /** A miner's lantern on a chain; it takes the stage colour and its flame flickers a little. */
  function mineLamp(ctx, x, light, t = 0) {
    for (let y = 24; y < 29; y += 1) rect(ctx, x, y, 1, 1, y % 2 ? K.chain : K.railDark);
    rect(ctx, x - 1, 29, 3, 1, K.cartDark);
    rect(ctx, x - 2, 30, 5, 6, K.lantern);
    rect(ctx, x - 1, 31, 3, 4, light ? light.color : K.glassOff);
    rect(ctx, x - 2, 36, 5, 1, K.cartDark);
    if (!light) return;
    const flick = 0.85 + 0.15 * Math.sin(t / 130 + x);
    ctx.globalAlpha = 0.25 * light.strength * flick;
    rect(ctx, x - 6, 37, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength * flick;
    rect(ctx, x - 10, 40, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    helmet: '#d9a521', helmetDark: '#a67a12', helmetLight: '#f5cf5c', leather: '#7a4b2a', leatherDark: '#58341c',
    lampRim: '#3e454d', lampLens: '#fff3b0', bandana: '#c23a2e', bandanaDark: '#8e2820',
    cap: '#5a4a40', capDark: '#40342d', candle: '#f2ead8', candleDark: '#c9bfa6', flame: '#ffb02e', flameHot: '#fff1a8', smoke: '#9a948c',
  };

  /** The mine captain: a helmet with a headlamp and a red bandana knotted at the neck. */
  function minerElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    rect(ctx, x - 5, h + 3, 10, 2, V.bandana); rect(ctx, x - 5, h + 4, 10, 1, V.bandanaDark);
    if (dir === 'up') rect(ctx, x - 1, h + 5, 2, 2, V.bandana); // the knot at the back
    else {
      // The trunk and tusks stay in front of the bandana.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    // Helmet, its brim over the forehead, the headlamp in front.
    rect(ctx, x - 3, h - 12, 6, 1, V.helmet); rect(ctx, x - 4, h - 11, 8, 3, V.helmet);
    rect(ctx, x - 3, h - 11, 2, 1, V.helmetLight); rect(ctx, x - 6, h - 8, 12, 1, V.helmetDark);
    if (dir !== 'up') { rect(ctx, x - 1 + ex, h - 11, 3, 3, V.lampRim); rect(ctx, x + ex, h - 10, 1, 1, V.lampLens); }
  }

  /** A Goldfish down the mine: a leather miner's helmet with its lamp, the shirt in its lens colour. */
  function minerGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 2, y - 13, 4, 1, V.leather); rect(ctx, x - 3, y - 12, 6, 3, V.leather);
    rect(ctx, x - 5, y - 9, 10, 1, V.leatherDark);
    if (dir !== 'up') { rect(ctx, x - 1, y - 12, 2, 2, V.lampRim); rect(ctx, x - 1, y - 12, 1, 1, V.lampLens); }
    ctx.globalAlpha = 1;
  }

  /** Willy has stuck a candle on his cap (where his paper cone was); its flame flickers. */
  function candleDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    C.dunce(ctx, x, y, dir, walking, seated, t, asleep);
    if (asleep) y += Math.floor(t / 1600) % 2;
    const tilt = asleep ? 1 : Math.round(Math.sin(t / 500));
    rect(ctx, x - 4, y - 11, 8, 3, V.cap); rect(ctx, x - 3, y - 12, 6, 1, V.cap); rect(ctx, x - 4, y - 9, 8, 1, V.capDark);
    rect(ctx, x - 2 + tilt, y - 14, 4, 2, V.capDark);
    rect(ctx, x - 1 + tilt, y - 17, 2, 3, V.candle); rect(ctx, x + tilt, y - 17, 1, 3, V.candleDark);
    const flick = Math.floor(t / 120) % 2;
    rect(ctx, x - 1 + tilt + flick, y - 19, 1, 2, V.flame); rect(ctx, x - 1 + tilt, y - 18, 2, 1, V.flameHot);
  }

  /** Willy flat on the rock, his candle rolled off beside him, blown out and smoking. */
  function candleDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const shirt = '#8fa3bf';
    at(-11, 6, 5, 2, P.pants); at(-11, 8, 5, 1, P.pants); at(-12, 6, 1, 3, P.shoe);
    at(-6, 5, 8, 5, shirt); at(-6, 7, 8, 1, '#7a8fad');
    at(2, 4, 7, 6, '#f1c9a5'); at(2, 4, 1, 6, '#d9a982');
    at(5, 5, 1, 1, P.eye); at(7, 7, 1, 1, P.eye); at(7, 5, 1, 1, P.eye); at(5, 7, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    at(9, 3, 2, 7, V.cap); // the cap, still on
    // The candle on its side, a wisp of smoke rising from the wick.
    const rock = Math.round(Math.sin(t / 200));
    at(12, 8, 5, 2, V.candle); at(12, 9, 5, 1, V.candleDark); at(17, 8, 1, 1, P.outline);
    const puff = Math.floor(t / 400) % 3;
    at(18 + (rock > 0 ? 1 : 0), 6 - puff, 1, 1, V.smoke); at(17, 4 - puff, 1, 1, V.smoke);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Mine: a gold nugget with its paper tag tied on; read, the tag lies open and the nugget greys. */
  function assayTag(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x, top + 1, 5, 5, INK); rect(ctx, x + 1, top + 2, 3, 3, '#d3ccbd'); rect(ctx, x + 1, top + 3, 2, 1, '#a49c8c');
      rect(ctx, x + 5, top + 2, 4, 4, INK); rect(ctx, x + 6, top + 3, 2, 2, '#8d8680'); rect(ctx, x + 6, top + 3, 1, 1, '#aaa39b');
      return;
    }
    rect(ctx, x + 3, top + 1, 6, 5, INK);
    rect(ctx, x + 4, top + 2, 4, 3, K.gold); rect(ctx, x + 4, top + 2, 2, 1, K.goldLight); rect(ctx, x + 6, top + 4, 2, 1, '#b8860b');
    rect(ctx, x, top, 4, 4, INK); rect(ctx, x + 1, top + 1, 2, 2, P.paper);
    rect(ctx, x + 3, top + 2, 1, 1, K.lavaDark); // the string
    sparkle(ctx, x, top, t);
  }

  S.addTheme('mine', {
    floor: mineFloor, wall: mineWall, aquarium: mineGrotto, plant: minePlant, door: mineDoor,
    chair: mineChair, desk: mineDesk, rug: mineRug, lamp: mineLamp, night: '#120806',
    characters: { elephant: minerElephant, goldfish: minerGoldfish, dunce: candleDunce, dunceFallen: candleDunceFallen },
    envelope: assayTag,
  });
}());

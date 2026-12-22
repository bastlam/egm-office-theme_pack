// EGM Office room theme « funfair » (Funfair): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Funfair: a travelling fair at dusk. Under a violet evening sky, a Ferris wheel studded with
  // bulbs, two striped game booths and a carousel, garlands of coloured bulbs strung across. The
  // ground is trampled grass with a sawdust lane and a plank boardwalk to the entrance arch,
  // with a few dropped tickets. The desks are game stalls (a score board blinks while the
  // reviewer works, a plush prize on the counter, a pennant in the lens colour), the chairs are
  // carousel seats, the rug a duck pond, balloons and sweet carts in the corners, and the Goldfish
  // live in the prize goldfish bowl on its stand. The Elephant is the showman (straw boater,
  // striped waistcoat, bow tie), the Goldfish are visitors in striped paper caps, Willy is a clown.
  const K = {
    skyTop: '#1f1b52', skyMid: '#32286a', skyLow: '#55357a', dusk: '#8c4a7e', nightSky: '#07061a',
    star: '#fff6d8', moon: '#f4ecc8', ridge: '#2a1f48',
    steel: '#c9c3dc', steelDark: '#8a83a6', hub: '#e8e2f4',
    red: '#d8343f', redDark: '#9c1f2c', cream: '#f6e8c8', creamDark: '#d8c49c',
    green: '#2f9a5a', greenDark: '#1f6a3e', blue: '#2f6ad0', blueDark: '#1f4690',
    gold: '#e8b830', goldLight: '#fff0a0', booth: '#3a2450', boothDark: '#271838',
    bulbY: '#ffe066', bulbP: '#ff6fb0', bulbC: '#6fe8ff', bulbG: '#8af06a', bulbOff: '#5a536a', wire: '#2a2238',
    horse: '#f4f0f8', mane: '#6a4a8a',
    grassA: '#5e8a45', grassB: '#567f3f', grassEdge: '#3d5f30',
    sawA: '#b8975f', sawB: '#a9874f', plank: '#9a6a3c', plankLight: '#b0804a', plankGap: '#5e3b1f',
    ticket: '#e8484f', ticketLight: '#ffb0a0', popcorn: '#fff8e0', popcornGold: '#f2c94c',
    water: '#4fa8e0', waterLight: '#a8e0f8', waterDeep: '#2f7ab8', glassEdge: '#d8f0fa', glassAir: '#3a3a78',
    ribbon: '#2f5ad8', ribbonDark: '#1c3a9a', duck: '#ffd83a', beak: '#ff8a1a',
    board: '#6b2e5e', boardLit: '#1b1236', boardOff: '#2c2638', digit: '#ffd84a',
    plush: '#b07a4a', plushLight: '#d8a878', candy: '#ff9ed0', candyLight: '#ffd0ea',
  };
  const BULBS = [K.bulbY, K.bulbP, K.bulbC, K.bulbG];

  /** Trampled grass, a sawdust lane between the rows of stalls, a boardwalk to the entrance, litter. */
  function fairFloor(ctx, w, h, top) {
    // A calm, even lawn: only a few tufts, so the characters and the stalls read well on it.
    rect(ctx, 0, top, w, h - top, K.grassA);
    for (let y = top; y < h; y += 8) {
      for (let x = 0; x < w; x += 8) {
        const r = hash(x + 5, y + 17);
        if (r % 7 === 0) rect(ctx, x + (r % 6), y + ((r >>> 3) % 6), 1, 2, K.grassB);
      }
    }
    rect(ctx, 0, top, w, 2, K.grassEdge);
    // The sawdust lane across the fair, between the two rows of stalls.
    rect(ctx, 0, 124, w, 14, K.sawA);
    rect(ctx, 0, 123, w, 1, K.sawB); rect(ctx, 0, 138, w, 1, K.sawB);
    // The boardwalk from the duck pond down to the entrance arch.
    for (let y = 80; y < h; y += 4) {
      rect(ctx, 150, y, 20, 3, K.plankLight); rect(ctx, 150, y + 3, 20, 1, K.plank);
    }
    // A few dropped tickets.
    for (const [lx, ly] of [[22, 70], [290, 120], [192, 168]]) {
      rect(ctx, lx, ly, 3, 2, K.ticket); rect(ctx, lx + 2, ly, 1, 2, K.ticketLight);
    }
  }

  /** A garland of bulbs sagging between x0 and x1, from height y0 (static colours: no t on the wall). */
  function garland(ctx, x0, x1, y0, sag) {
    const mid = (x0 + x1) / 2, half = (x1 - x0) / 2;
    const yAt = (x) => y0 + Math.round(sag * (1 - ((x - mid) / half) ** 2));
    for (let x = x0; x < x1; x += 2) rect(ctx, x, yAt(x), 2, 1, K.wire);
    for (let x = x0 + 3, i = 0; x < x1 - 1; x += 6, i += 1) rect(ctx, x, yAt(x) + 1, 2, 2, BULBS[i % 4]);
  }

  /** A game booth on the wall: a striped awning, prizes on its back shelf, a counter. */
  function booth(ctx, x0, w, stripe, stripeDark, dim) {
    rect(ctx, x0 + 2, 20, w - 4, 16, dim(K.booth));
    for (let i = 0; i < Math.floor((w - 6) / 5); i += 1) {
      const c = BULBS[(i + x0) % 4];
      rect(ctx, x0 + 4 + i * 5, 25, 3, 3, c); rect(ctx, x0 + 4 + i * 5, 28, 3, 1, dim(K.boothDark));
    }
    rect(ctx, x0, 32, w, 4, dim(K.plank)); rect(ctx, x0, 32, w, 1, dim(K.plankLight));
    rect(ctx, x0, 18, 2, 18, dim(K.creamDark)); rect(ctx, x0 + w - 2, 18, 2, 18, dim(K.creamDark));
    for (let i = 0; i < w / 4; i += 1) rect(ctx, x0 + i * 4, 14, 4, 5, i % 2 ? dim(K.cream) : dim(stripe));
    for (let i = 0; i < w / 4; i += 1) rect(ctx, x0 + i * 4 + 1, 19, 2, 1, i % 2 ? dim(K.cream) : dim(stripeDark));
    rect(ctx, x0, 13, w, 1, dim(stripeDark));
  }

  /** A small carousel horse on its pole. */
  function horse(ctx, hx, hy, dim) {
    rect(ctx, hx - 3, hy + 1, 6, 2, dim(K.horse)); rect(ctx, hx + 2, hy - 1, 2, 2, dim(K.horse));
    rect(ctx, hx + 2, hy - 1, 1, 1, dim(K.mane)); rect(ctx, hx - 4, hy + 1, 1, 1, dim(K.mane));
    rect(ctx, hx - 3, hy + 3, 1, 2, dim(K.horse)); rect(ctx, hx + 2, hy + 3, 1, 2, dim(K.horse));
    rect(ctx, hx - 1, hy + 1, 2, 1, dim(K.red));
  }

  /**
   * The fair against the evening sky: a Ferris wheel on the left, two game booths, a carousel on
   * the right, garlands of bulbs across. The sky behind the bowl (x 140–180) stays empty. At night
   * the sky darkens and the stars come out; the bulbs keep their colours.
   */
  function fairWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.nightSky, night * 0.45) : c);
    const sky = (c) => (night ? mix(c, K.nightSky, night * 0.7) : c);
    rect(ctx, 0, 0, w, 10, sky(K.skyTop)); rect(ctx, 0, 10, w, 10, sky(K.skyMid));
    rect(ctx, 0, 20, w, 8, sky(K.skyLow)); rect(ctx, 0, 28, w, 8, sky(K.dusk));
    for (let i = 0; i < 18; i += 1) {
      const r = hash(i, 23);
      rect(ctx, r % w, 1 + ((r >>> 9) % 16), 1, 1, mix(K.skyTop, K.star, 0.3 + 0.7 * night));
    }
    rect(ctx, 124, 4, 4, 4, K.moon); rect(ctx, 123, 5, 1, 2, K.moon); rect(ctx, 126, 4, 2, 2, sky(K.skyTop));
    // A low line of trees and caravans on the horizon, behind everything.
    for (let x = 0; x < w; x += 6) rect(ctx, x, 32 - (hash(x, 61) % 3), 6, 4, dim(K.ridge));

    // The Ferris wheel: legs, spokes, rims with bulbs, gondolas hanging under the rim.
    const fx = 42, fy = 19, R = 14;
    for (let k = 0; k <= 18; k += 1) {
      rect(ctx, fx - Math.round(k * 0.55) - 1, fy + k, 2, 1, dim(K.steelDark));
      rect(ctx, fx + Math.round(k * 0.55), fy + k, 2, 1, dim(K.steelDark));
    }
    for (let s = 0; s < 8; s += 1) {
      const a = s * Math.PI / 4 + 0.2;
      for (let k = 2; k < R; k += 1) rect(ctx, fx + Math.round(Math.cos(a) * k), fy + Math.round(Math.sin(a) * k), 1, 1, dim(K.steelDark));
    }
    for (let i = 0; i < 28; i += 1) {
      const a = i * Math.PI / 14;
      rect(ctx, fx + Math.round(Math.cos(a) * (R - 5)), fy + Math.round(Math.sin(a) * (R - 5)), 1, 1, dim(K.steel));
    }
    for (let i = 0; i < 56; i += 1) {
      const a = i * Math.PI / 28;
      const px = fx + Math.round(Math.cos(a) * R), py = fy + Math.round(Math.sin(a) * R);
      rect(ctx, px, py, 1, 1, i % 4 === 0 ? BULBS[(i / 4) % 4] : dim(K.steel));
    }
    rect(ctx, fx - 1, fy - 1, 3, 3, dim(K.hub)); rect(ctx, fx, fy, 1, 1, K.bulbY);
    const cars = [K.red, K.blue, K.green, K.gold];
    for (let s = 0; s < 8; s += 1) {
      const a = s * Math.PI / 4 + 0.2;
      const px = fx + Math.round(Math.cos(a) * R), py = fy + Math.round(Math.sin(a) * R);
      rect(ctx, px, py, 1, 1, dim(K.steelDark));
      rect(ctx, px - 2, py + 1, 5, 1, dim(K.cream)); rect(ctx, px - 1, py + 2, 3, 2, dim(cars[s % 4]));
    }

    booth(ctx, 92, 40, K.green, K.greenDark, dim);
    booth(ctx, 186, 40, K.blue, K.blueDark, dim);

    // The carousel: a striped cone roof, its scalloped valance, horses on gilded poles.
    const cx = 272;
    rect(ctx, cx - 27, 21, 54, 14, dim(K.booth));
    for (const [px, hy] of [[-22, 27], [-11, 25], [0, 28], [11, 24], [22, 27]]) {
      rect(ctx, cx + px, 21, 1, 14, dim(K.gold));
      horse(ctx, cx + px, hy, dim);
    }
    rect(ctx, cx - 29, 34, 58, 2, dim(K.plank)); rect(ctx, cx - 29, 34, 58, 1, dim(K.gold));
    for (let r = 0; r < 13; r += 1) {
      const hw = 2 + Math.round(r * 2.3), seg = (2 * hw) / 8;
      for (let i = 0; i < 8; i += 1) {
        const a = cx - hw + Math.round(i * seg), b = cx - hw + Math.round((i + 1) * seg);
        rect(ctx, a, 6 + r, b - a, 1, i % 2 ? dim(K.cream) : dim(K.red));
      }
    }
    for (let i = 0; i < 12; i += 1) {
      rect(ctx, cx - 30 + i * 5, 19, 5, 2, i % 2 ? dim(K.red) : dim(K.cream));
      rect(ctx, cx - 29 + i * 5, 21, 3, 1, i % 2 ? dim(K.red) : dim(K.cream));
      rect(ctx, cx - 30 + i * 5, 19, 1, 1, BULBS[i % 4]);
    }
    rect(ctx, cx, 2, 1, 4, dim(K.gold)); rect(ctx, cx + 1, 2, 3, 1, K.green); rect(ctx, cx + 1, 3, 2, 1, K.green);

    // Garlands across the top, then the grass at the foot of the wall.
    garland(ctx, 0, 138, 1, 7);
    garland(ctx, 182, 320, 1, 7);
    rect(ctx, 0, height - 4, w, 4, dim(K.grassEdge)); rect(ctx, 0, height - 4, w, 1, dim(K.grassB));
    for (let x = 2; x < w; x += 5) if (hash(x, 7) % 2) rect(ctx, x, height - 5, 1, 1, dim(K.grassB));
  }

  /** The prize goldfish bowl on its striped stand, a blue ribbon on its neck and a rosette beside it. */
  function prizeBowl(ctx, x, y, t) {
    const cx = x + 20;
    const HW = [8, 10, 12, 13, 14, 15, 15, 15, 15, 15, 15, 14, 13, 12, 10, 8];
    rect(ctx, x - 2, y + 17, 44, 2, K.plankLight); rect(ctx, x - 2, y + 18, 44, 1, K.plank);
    for (let i = 0; i < 11; i += 1) rect(ctx, x - 2 + i * 4, y + 19, 4, 3, i % 2 ? K.cream : K.red);
    rect(ctx, cx - 11, y - 1, 22, 1, K.glassEdge);
    HW.forEach((hw, r) => {
      rect(ctx, cx - hw - 1, y + r, 2 * hw + 2, 1, K.glassEdge);
      rect(ctx, cx - hw, y + r, 2 * hw, 1, r < 2 ? K.glassAir : r > 12 ? K.waterDeep : K.water);
    });
    rect(ctx, cx - 9, y + 16, 18, 1, K.glassEdge);
    // Coloured gravel at the bottom, the surface rippling, bubbles rising.
    for (let i = 0; i < 8; i += 1) rect(ctx, cx - 10 + i * 3, y + 14 - (i % 2), 2, 1, BULBS[i % 4]);
    const off = Math.floor(t / 250) % 4;
    rect(ctx, cx - 13, y + 2, 26, 1, K.waterLight);
    rect(ctx, cx - 10 + off * 2, y + 3, 3, 1, K.waterLight); rect(ctx, cx + 4 + off, y + 3, 2, 1, K.waterLight);
    const b = Math.floor(t / 140) % 10;
    rect(ctx, cx + 9, y + 12 - b, 1, 1, K.glassEdge); rect(ctx, cx - 7, y + 12 - ((b + 5) % 10), 1, 1, K.glassEdge);
    rect(ctx, cx - 13, y + 4, 1, 5, K.glassEdge); rect(ctx, cx - 12, y + 3, 1, 1, K.glassEdge);
    S.swimmer(ctx, x + 17, y + 9, t);
    // The ribbon tied round the neck, its bow on the left.
    rect(ctx, cx - 10, y + 1, 20, 1, K.ribbon);
    rect(ctx, cx - 15, y - 1, 3, 2, K.ribbon); rect(ctx, cx - 15, y + 2, 3, 2, K.ribbon);
    rect(ctx, cx - 12, y, 2, 3, K.ribbonDark); rect(ctx, cx - 12, y + 3, 1, 3, K.ribbon);
    // A prize rosette on the stand.
    rect(ctx, x + 37, y + 10, 5, 4, K.gold); rect(ctx, x + 38, y + 9, 3, 6, K.gold);
    rect(ctx, x + 39, y + 11, 1, 2, K.red); rect(ctx, x + 38, y + 15, 1, 2, K.ribbon); rect(ctx, x + 40, y + 15, 1, 2, K.ribbon);
  }

  /**
   * The corners: balloons tied to a sandbag at the top, a candyfloss cart bottom left, a popcorn
   * cart bottom right (about 12 × 20 from (x, y)).
   */
  function fairPlant(ctx, x, y) {
    if (y < 100) {
      const colours = x < 160 ? [K.red, K.blue, K.duck] : [K.green, K.bulbP, K.blue];
      for (const [bx, by] of [[1, 9], [6, 8], [4, 10]]) rect(ctx, x + bx + 1, y + by, 1, 16 - by, K.wire);
      [[0, 1], [6, 0], [3, 5]].forEach(([bx, by], i) => {
        rect(ctx, x + bx, y + by + 1, 6, 4, P.outline); rect(ctx, x + bx + 1, y + by, 4, 6, P.outline);
        rect(ctx, x + bx + 1, y + by + 1, 4, 4, colours[i]); rect(ctx, x + bx + 1, y + by + 1, 1, 1, K.popcorn);
        rect(ctx, x + bx + 2, y + by + 6, 2, 1, colours[i]);
      });
      rect(ctx, x + 2, y + 15, 8, 5, P.outline); rect(ctx, x + 3, y + 16, 6, 4, K.creamDark); rect(ctx, x + 3, y + 16, 6, 1, K.plank);
      return;
    }
    // A cart: wheels, a striped box, a little canopy.
    const sweet = x < 160 ? K.candy : K.popcornGold;
    const stripe = x < 160 ? K.candyLight : K.red;
    rect(ctx, x, y + 9, 12, 9, P.outline);
    for (let i = 0; i < 5; i += 1) rect(ctx, x + 1 + i * 2, y + 10, 2, 7, i % 2 ? K.cream : stripe);
    rect(ctx, x + 1, y + 17, 3, 3, P.outline); rect(ctx, x + 8, y + 17, 3, 3, P.outline);
    rect(ctx, x + 2, y + 18, 1, 1, K.steel); rect(ctx, x + 9, y + 18, 1, 1, K.steel);
    rect(ctx, x + 10, y + 2, 1, 7, K.steelDark);
    rect(ctx, x + 2, y, 10, 2, P.outline); rect(ctx, x + 3, y, 8, 1, stripe); rect(ctx, x + 5, y, 2, 1, K.cream);
    if (x < 160) {
      for (const sx of [2, 6]) { rect(ctx, x + sx, y + 3, 3, 4, sweet); rect(ctx, x + sx, y + 3, 1, 1, K.candyLight); rect(ctx, x + sx + 1, y + 7, 1, 2, K.cream); }
    } else {
      rect(ctx, x + 1, y + 3, 8, 6, K.glassEdge); rect(ctx, x + 2, y + 5, 6, 4, sweet);
      rect(ctx, x + 3, y + 4, 1, 1, K.popcorn); rect(ctx, x + 5, y + 5, 1, 1, K.popcorn); rect(ctx, x + 6, y + 4, 1, 1, sweet);
    }
  }

  /** The fair's entrance: an arch of bulbs on two red posts, the boardwalk running out. */
  function fairDoor(ctx, x, y) {
    rect(ctx, x + 1, y - 5, 22, 15, K.boothDark);
    for (let yy = y - 4; yy < y + 10; yy += 3) rect(ctx, x + 2, yy, 20, 2, K.plank);
    rect(ctx, x - 3, y - 6, 4, 16, K.red); rect(ctx, x + 23, y - 6, 4, 16, K.red);
    for (let k = 0; k < 4; k += 1) { rect(ctx, x - 2, y - 4 + k * 4, 2, 1, BULBS[k % 4]); rect(ctx, x + 24, y - 4 + k * 4, 2, 1, BULBS[(k + 2) % 4]); }
    rect(ctx, x - 5, y - 10, 34, 4, K.booth); rect(ctx, x + 4, y - 12, 16, 2, K.booth);
    rect(ctx, x - 5, y - 10, 34, 1, K.gold); rect(ctx, x + 4, y - 12, 16, 1, K.gold);
    for (let i = 0; i < 11; i += 1) rect(ctx, x - 4 + i * 3, y - 8, 1, 1, BULBS[i % 4]);
    rect(ctx, x + 11, y - 15, 2, 3, K.gold); rect(ctx, x + 13, y - 15, 3, 2, K.bulbP);
  }

  /** A carousel seat back: red and cream stripes, gilded rail and knobs. */
  function fairChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    for (let i = 0; i < 5; i += 1) rect(ctx, x - 5 + i * 2, y - 13, 2, 7, i % 2 ? K.cream : K.red);
    rect(ctx, x - 5, y - 14, 10, 1, K.gold);
    rect(ctx, x - 6, y - 16, 2, 1, K.goldLight); rect(ctx, x + 4, y - 16, 2, 1, K.goldLight);
  }

  /**
   * A game stall seen from the front: a striped counter, a pennant of the lens colour on a cream
   * plate, a plush prize on the left and a score board on the right (the office's monitor): its
   * bulbs chase and its digits flash while the reviewer works, it is dark when off.
   */
  function fairDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 2, 28, 12, K.redDark);
    for (let i = 0; i < 7; i += 1) rect(ctx, x - 14 + i * 4, y + 2, 4, 10, i % 2 ? K.cream : K.red);
    rect(ctx, x - 14, y + 12, 28, 2, K.boothDark);
    rect(ctx, x - 15, y - 1, 30, 3, K.plankLight); rect(ctx, x - 15, y + 1, 30, 1, K.plankGap);
    // The pennant in the lens colour.
    rect(ctx, x - 6, y + 3, 12, 6, P.outline); rect(ctx, x - 5, y + 3, 10, 5, K.cream);
    rect(ctx, x - 4, y + 4, 8, 2, accent); rect(ctx, x - 3, y + 6, 6, 1, accent); rect(ctx, x - 1, y + 7, 2, 1, accent);
    // The plush prize.
    rect(ctx, x - 14, y - 7, 1, 1, K.plush); rect(ctx, x - 10, y - 7, 1, 1, K.plush);
    rect(ctx, x - 14, y - 6, 5, 3, K.plush); rect(ctx, x - 13, y - 5, 1, 1, P.eye); rect(ctx, x - 11, y - 5, 1, 1, P.eye);
    rect(ctx, x - 12, y - 4, 1, 1, K.redDark);
    rect(ctx, x - 14, y - 3, 5, 2, K.plush); rect(ctx, x - 13, y - 3, 3, 1, K.plushLight);
    // The score board on its post.
    rect(ctx, x + 3, y - 10, 11, 9, K.board);
    rect(ctx, x + 5, y - 8, 7, 5, lit ? K.boardLit : K.boardOff);
    const chase = Math.floor(t / 160) % 2;
    for (let i = 0; i < 5; i += 1) {
      const on = lit && (i + chase) % 2 === 0;
      rect(ctx, x + 4 + i * 2, y - 10, 1, 1, on ? K.bulbY : K.bulbOff);
      rect(ctx, x + 4 + i * 2, y - 2, 1, 1, lit && !on ? K.bulbP : K.bulbOff);
    }
    if (lit) {
      const flash = Math.floor(t / 300) % 3;
      for (let d = 0; d < 3; d += 1) {
        if (d === flash) continue;
        rect(ctx, x + 5 + d * 2 + (d > 0 ? d - 1 : 0), y - 7, 1, 3, K.digit);
      }
      rect(ctx, x + 10, y - 7, 1, 1, K.bulbC);
    }
    rect(ctx, x + 8, y - 1, 1, 1, K.board);
  }

  /** A duck pond in front of the showman's stall: a striped tub, little yellow ducks bobbing on it. */
  function fairRug(ctx, x, y, w, h) {
    rect(ctx, x + 3, y, w - 6, h, K.redDark); rect(ctx, x + 1, y + 2, w - 2, h - 4, K.redDark); rect(ctx, x, y + 4, w, h - 8, K.redDark);
    for (let i = 0; i < w; i += 4) { rect(ctx, x + i, y + 4, 2, h - 8, K.cream); }
    rect(ctx, x + 3, y + 2, w - 6, h - 4, K.water); rect(ctx, x + 2, y + 4, w - 4, h - 8, K.water);
    rect(ctx, x + 6, y + 6, 6, 1, K.waterLight); rect(ctx, x + 30, y + 16, 5, 1, K.waterLight); rect(ctx, x + 12, y + 20, 4, 1, K.waterLight);
    for (const [dx, dy] of [[4, 6], [37, 9], [6, 17], [35, 18], [20, 20]]) {
      rect(ctx, x + dx, y + dy + 2, 5, 2, K.duck); rect(ctx, x + dx + 3, y + dy, 2, 2, K.duck);
      rect(ctx, x + dx + 5, y + dy + 1, 1, 1, K.beak); rect(ctx, x + dx + 4, y + dy, 1, 1, P.eye);
      rect(ctx, x + dx - 1, y + dy + 2, 1, 1, K.duck); rect(ctx, x + dx, y + dy + 4, 5, 1, K.waterDeep);
    }
  }

  /** A short garland of bulbs; the lit bulb chases along it in the stage colour, which glows below. */
  function fairLamp(ctx, x, light, t = 0) {
    const sag = [0, 1, 2, 3, 3, 2, 1, 0];
    rect(ctx, x - 9, 29, 2, 2, K.wire); rect(ctx, x + 7, 29, 2, 2, K.wire);
    sag.forEach((s, i) => rect(ctx, x - 8 + i * 2, 31 + s, 2, 1, K.wire));
    const chase = Math.floor(t / 220) % 4;
    for (let k = 0; k < 4; k += 1) {
      const i = 1 + k * 2, bx = x - 8 + i * 2;
      rect(ctx, bx, 32 + sag[i], 2, 1, K.wire);
      rect(ctx, bx, 33 + sag[i], 2, 2, light ? (k === chase ? light.color : BULBS[k]) : K.bulbOff);
    }
    if (!light) return;
    ctx.globalAlpha = 0.25 * light.strength;
    rect(ctx, x - 9, 37, 19, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength;
    rect(ctx, x - 12, 40, 25, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    straw: '#ecd27e', strawDark: '#b8984a', strawLight: '#fff0b8', band: '#c2304a',
    vest: '#c2304a', vestStripe: '#f8e4b0', shirt: '#fbf8f0', bow: '#26306e', button: '#ffd23a',
    cap: '#ff8fc4', capStripe: '#fff4f8', capDark: '#d65a9a',
    face: '#fbf1ea', nose: '#e8282e', wig: '#ff6a2a', wigLight: '#ffb030', mouth: '#d81f3a', paint: '#3a7ae0',
    suit: '#7a4fd0', suitDark: '#5a34a8', dot: '#ffd23a', ruffle: '#ffffff', ruffleB: '#7fe0c8',
    trousers: '#2fb0e0', shoe: '#e8282e', glove: '#ffffff', hat: '#2f9a5a', hatBand: '#ffd23a',
    balloon: '#ff4f9a', balloonLight: '#ffc0dc', string: '#e6e0ea',
  };

  /** The showman: straw boater, striped waistcoat over a white shirt, a bow tie. */
  function showmanElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    if (dir === 'up') {
      rect(ctx, x - 6, h + 4, 12, 7, V.vest);
      for (const sx of [-4, -1, 2]) rect(ctx, x + sx, h + 4, 1, 7, V.vestStripe);
    } else {
      rect(ctx, x - 2, h + 4, 4, 7, V.shirt);
      rect(ctx, x - 6, h + 4, 4, 7, V.vest); rect(ctx, x + 2, h + 4, 4, 7, V.vest);
      rect(ctx, x - 5, h + 4, 1, 7, V.vestStripe); rect(ctx, x + 4, h + 4, 1, 7, V.vestStripe);
      rect(ctx, x - 3, h + 7, 1, 1, V.button); rect(ctx, x - 3, h + 9, 1, 1, V.button);
      rect(ctx, x - 4, h + 4, 3, 2, V.bow); rect(ctx, x + 1, h + 4, 3, 2, V.bow);
      // The trunk and tusks stay in front of the waistcoat.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    // Seated, the hands rest on the counter, over the waistcoat.
    if (!walk) { rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade); }
    // The boater: a flat straw crown, its red band, a wide brim.
    rect(ctx, x - 4, h - 13, 8, 3, V.straw); rect(ctx, x - 3, h - 13, 2, 1, V.strawLight);
    rect(ctx, x - 4, h - 11, 8, 1, V.band);
    rect(ctx, x - 7, h - 10, 14, 1, V.straw); rect(ctx, x - 6, h - 9, 12, 1, V.strawDark);
    rect(ctx, x - 6, h - 8, 12, 1, P.outline);
  }

  /** A Goldfish at the fair: a striped paper cap, the shirt in its lens colour, a candyfloss when walking. */
  function visitorGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 3, y - 12, 6, 3, V.cap);
    rect(ctx, x - 2, y - 12, 1, 3, V.capStripe); rect(ctx, x + 1, y - 12, 1, 3, V.capStripe);
    rect(ctx, x - 1, y - 13, 2, 1, V.capDark); rect(ctx, x - 5, y - 9, 10, 1, V.capDark);
    if (!seated && dir !== 'up') {
      const side = dir === 'left' ? -8 : 5;
      rect(ctx, x + side + 1, y + 1, 1, 4, V.string);
      rect(ctx, x + side, y - 2, 3, 3, K.candy); rect(ctx, x + side, y - 2, 1, 1, K.candyLight);
    }
    ctx.globalAlpha = 1;
  }

  // Willy as the clown: his own drawing (the classic one is not called, so no paper cone).
  /** Willy as a clown: orange wig, red nose, painted smile, ruffled collar, a dotted suit and big shoes. */
  function clownDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    if (!seated) {
      rect(ctx, x - 4, y + 6, 3, 4 - step, V.trousers); rect(ctx, x + 1, y + 6, 3, 3 + step, V.trousers);
      rect(ctx, x - 6, y + 10 - step, 5, 1, V.shoe); rect(ctx, x + 1, y + 9 + step, 5, 1, V.shoe);
    }
    rect(ctx, x - 4, y, 8, 7, V.suit); rect(ctx, x - 4, y + 6, 8, 1, V.suitDark);
    for (const [dx, dy] of [[-3, 2], [1, 1], [2, 4], [-2, 5]]) rect(ctx, x + dx, y + dy, 1, 1, V.dot);
    rect(ctx, x - 5, y + 1 + step, 1, 4, V.suit); rect(ctx, x + 4, y + 2 - step, 1, 4, V.suit);
    rect(ctx, x - 5, y + 5 + step, 1, 1, V.glove); rect(ctx, x + 4, y + 6 - step, 1, 1, V.glove);
    rect(ctx, x - 5, y - 1, 10, 2, V.ruffle);
    for (let i = 0; i < 5; i += 1) rect(ctx, x - 5 + i * 2, y, 1, 1, V.ruffleB);
    // White face, the wig on both sides and on top.
    rect(ctx, x - 4, y - 8, 8, 7, V.face);
    rect(ctx, x - 7, y - 8, 3, 4, V.wig); rect(ctx, x + 4, y - 8, 3, 4, V.wig);
    rect(ctx, x - 7, y - 7, 1, 1, V.wigLight); rect(ctx, x + 6, y - 6, 1, 1, V.wigLight);
    rect(ctx, x - 5, y - 11, 10, 3, V.wig); rect(ctx, x - 3, y - 11, 1, 1, V.wigLight); rect(ctx, x + 2, y - 10, 1, 1, V.wigLight);
    if (dir === 'up') rect(ctx, x - 4, y - 8, 8, 5, V.wig);
    else {
      if (asleep) { rect(ctx, x - 3, y - 5, 2, 1, P.eye); rect(ctx, x + 1, y - 5, 2, 1, P.eye); }
      else {
        rect(ctx, x - 2 + ex, y - 7, 1, 1, V.paint); rect(ctx, x + 1 + ex, y - 7, 1, 1, V.paint);
        rect(ctx, x - 2 + ex, y - 6, 1, 1, P.eye); rect(ctx, x + 1 + ex, y - 6, 1, 1, P.eye);
      }
      rect(ctx, x - 3 + ex, y - 3, 1, 1, V.mouth); rect(ctx, x + 2 + ex, y - 3, 1, 1, V.mouth); rect(ctx, x - 2 + ex, y - 2, 4, 1, V.mouth);
      rect(ctx, x - 1 + ex, y - 5, 2, 2, V.nose);
    }
    // A tiny top hat on the wig, wobbling.
    const tilt = asleep ? 1 : Math.round(Math.sin(t / 500));
    rect(ctx, x - 3, y - 12, 6, 1, V.hat);
    rect(ctx, x - 2 + tilt, y - 16, 4, 4, V.hat); rect(ctx, x - 2 + tilt, y - 13, 4, 1, V.hatBand);
    rect(ctx, x + 1 + tilt, y - 15, 1, 1, V.balloonLight);
  }

  /** The clown flat on the grass: his nose and hat rolled off, his balloon slipping away into the sky. */
  function clownDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    at(-11, 6, 5, 3, V.trousers); at(-13, 5, 2, 5, V.shoe);
    at(-6, 5, 8, 5, V.suit); at(-4, 6, 1, 1, V.dot); at(-1, 8, 1, 1, V.dot); at(0, 6, 1, 1, V.dot);
    at(2, 4, 2, 6, V.ruffle); at(2, 5, 1, 1, V.ruffleB); at(2, 8, 1, 1, V.ruffleB);
    at(4, 4, 6, 6, V.face);
    at(4, 2, 5, 2, V.wig); at(4, 10, 5, 2, V.wig); at(10, 4, 2, 6, V.wig); at(10, 3, 1, 1, V.wigLight);
    at(6, 5, 1, 1, P.eye); at(8, 7, 1, 1, P.eye); at(8, 5, 1, 1, P.eye); at(6, 7, 1, 1, P.eye); at(7, 6, 1, 1, P.eye);
    at(4, 6, 1, 2, V.mouth);
    // The red nose rolling to and fro, the hat on its side.
    const roll = Math.round(Math.sin(t / 300));
    at(14 + roll, 9, 2, 2, V.nose); at(14 + roll, 9, 1, 1, V.balloonLight);
    at(17, 4, 1, 6, V.hat); at(18, 5, 4, 4, V.hat); at(18, 5, 1, 4, V.hatBand);
    // The balloon he let go of floats up, sways and fades, then he finds another.
    const p = (t % 5000) / 5000;
    const by = 1 - Math.round(p * 34), bx = -9 + Math.round(Math.sin(t / 400) * 2);
    ctx.globalAlpha = p > 0.7 ? (1 - p) / 0.3 : 1;
    at(bx, by - 6, 4, 5, V.balloon); at(bx + 1, by - 7, 2, 1, V.balloon); at(bx + 1, by - 1, 2, 1, V.balloon);
    at(bx + 1, by - 5, 1, 1, V.balloonLight); at(bx + 2, by, 1, 4, V.string);
    ctx.globalAlpha = 1;
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Funfair: a ride ticket with a gold star; read, it is punched and greyed. */
  function rideTicket(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    const [body, stub, mark] = read ? ['#cbbfc6', '#ddd4d8', '#a8999f'] : ['#f0507a', '#ffb3c8', '#ffe680'];
    rect(ctx, x, top, 9, 2, INK); rect(ctx, x, top + 4, 9, 2, INK); rect(ctx, x + 1, top + 2, 7, 2, INK);
    rect(ctx, x + 1, top + 1, 7, 4, body); rect(ctx, x + 1, top + 2, 1, 2, INK); rect(ctx, x + 7, top + 2, 1, 2, INK);
    rect(ctx, x + 6, top + 1, 1, 4, stub); rect(ctx, x + 6, top + 2, 1, 1, read ? '#a8999f' : '#b8305a');
    if (read) { rect(ctx, x + 3, top + 2, 2, 2, INK); return; }
    rect(ctx, x + 3, top + 2, 2, 2, mark); rect(ctx, x + 3, top + 1, 1, 1, mark);
    sparkle(ctx, x, top, t);
  }

  S.addTheme('funfair', {
    floor: fairFloor, wall: fairWall, aquarium: prizeBowl, plant: fairPlant, door: fairDoor,
    chair: fairChair, desk: fairDesk, rug: fairRug, lamp: fairLamp, night: '#0c0a1f',
    characters: { elephant: showmanElephant, goldfish: visitorGoldfish, dunce: clownDunce, dunceFallen: clownDunceFallen },
    envelope: rideTicket,
  });
}());

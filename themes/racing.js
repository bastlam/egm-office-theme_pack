// EGM Office room theme « racing » (Car race): decor, costumes and report, drawn in code.
// Shipped by the EGM Office theme pack; loaded after EGM Office's sprites.js and themes/kit.js.
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Car race: the pit lane of a race circuit. Over the track wall, a covered grandstand packed
  // with fans and a chequered banner on the left, floodlight towers, the start gantry with its
  // five lights and the pit building with its garages on the right, a line of trees on the
  // horizon. The floor is the asphalt of the track: red and white kerbs along its edges, the
  // start/finish chequered line, a few skid marks and the pit lane running down the middle to
  // the pit exit (a gate with its traffic light). The desks are pit-wall stations (a telemetry
  // screen lights up while the reviewer works, a racing stripe in the lens colour), the chairs
  // bucket seats, the rug a pit box, tyre stacks in the corners, start lights for lamps, and the
  // Goldfish live in a coolant tank. The Elephant is the team principal (headset, team jacket),
  // the Goldfish wear an open-face race helmet over their race suit of their lens colour, and
  // Willy is a pit-crew member with a lollipop sign stuck on his cap.
  const K = {
    sky: '#8fc8ec', skyNight: '#0c1230', star: '#e8ecff', tree: '#3f7a46', treeDark: '#2f5f37',
    asphaltA: '#5c6068', asphaltB: '#565a62', asphaltDark: '#474a51', speck: '#6c7078', skid: '#3a3c42',
    pit: '#676b74', pitLine: '#e8c33a', line: '#e8e6df',
    kerbRed: '#d8392f', kerbWhite: '#eeeeea', chequerLight: '#e6e6e0', chequerDark: '#33363d',
    roof: '#d3d6dc', roofDark: '#9ea3ad', steel: '#7d8592', stand: '#4a505c', step: '#8b93a1', fascia: '#2e323a',
    gantry: '#2f333b', gantryLight: '#4a505b', pod: '#1b1d22', lightOff: '#4a2226', red: '#ff3b2f', green: '#3fe07a',
    flood: '#fff6d0', floodOff: '#b8bcc4',
    building: '#dfe2e7', buildingDark: '#b9bdc5', glass: '#6fa8c8', glassLit: '#f2d68a', team: '#1f8f8a',
    shutter: '#a9aeb7', shutterDark: '#8c919b', garage: '#1c1e24', noseRed: '#c8322b',
    concrete: '#c3c6cc', concreteLight: '#dcdee2', concreteDark: '#8d9199',
    tyre: '#2a2b30', tyreSide: '#45474e', tyreHole: '#141519',
    tank: '#6c737e', tankLight: '#a3aab4', coolant: '#47b4d8', coolantDeep: '#3592b8', air: '#cfe9f2', foam: '#eaf8fd',
    hose: '#c8322b', ledOff: '#1d5a33',
    panel: '#d6d9de', panelDark: '#3b3f48', carbon: '#30333a', carbonLight: '#4a4e57', monitor: '#1d2026',
    screen: '#10331f', screenOff: '#2a2f36', trace: '#5ff08a', amber: '#f5b83d', chrome: '#c9ccd2',
    seat: '#b8302a', seatDark: '#86211d', harness: '#e8b730', pitBox: '#4a4e57',
  };
  // The fans in the grandstand: faces and shirts.
  const FACES = ['#f1c9a5', '#d9a982', '#a8714a', '#6e4a30'];
  const SHIRTS = ['#d8392f', '#3f7fd8', '#f2c230', '#3fae5a', '#eeeeea', '#9a4fd0', '#f07a2a', '#1f8f8a'];
  // Plain coloured boards along the track wall (no lettering, no brands).
  const BOARDS = ['#d8392f', '#2b5fa8', '#f2c230', '#1f8f8a', '#eeeeea', '#9a4fd0'];

  /** Two parallel dark streaks where a car locked its brakes, drifting down slightly. */
  function skid(ctx, x, y, len) {
    for (let k = 0; k < len; k += 1) {
      const dy = Math.floor(k / 5);
      rect(ctx, x + k, y + dy, 1, 1, K.skid); rect(ctx, x + k, y + 3 + dy, 1, 1, K.skid);
    }
  }

  /** The track: asphalt, kerbs along its edges, the start/finish line, skid marks, the pit lane. */
  function racingFloor(ctx, w, h, top) {
    for (let y = top; y < h; y += 8) {
      for (let x = 0; x < w; x += 8) {
        const r = hash(x + 5, y + 17);
        rect(ctx, x, y, 8, 8, r % 3 === 0 ? K.asphaltB : K.asphaltA);
        if (r % 4 === 0) rect(ctx, x + (r % 7), y + ((r >>> 3) % 7), 1, 1, K.speck);
        if (r % 7 === 0) rect(ctx, x + ((r >>> 5) % 6), y + ((r >>> 9) % 7), 2, 1, K.asphaltDark);
      }
    }
    // Kerbs at the foot of the track wall and along both edges, a white line inside them.
    for (let x = 0; x < w; x += 8) rect(ctx, x, top, 8, 3, (x / 8) % 2 ? K.kerbWhite : K.kerbRed);
    rect(ctx, 0, top + 3, w, 1, K.asphaltDark);
    for (let y = top + 4; y < h; y += 8) {
      const c = ((y - top - 4) / 8) % 2 ? K.kerbRed : K.kerbWhite;
      rect(ctx, 0, y, 3, 8, c); rect(ctx, w - 3, y, 3, 8, c);
    }
    rect(ctx, 4, top + 4, 1, h - top - 4, K.line); rect(ctx, w - 5, top + 4, 1, h - top - 4, K.line);
    const mid = w / 2;
    // The start/finish line: two rows of small squares, stopped by the pit lane.
    for (let x = 6; x < w - 6; x += 2) {
      if (x >= mid - 12 && x < mid + 12) continue;
      for (let row = 0; row < 2; row += 1) rect(ctx, x, 128 + row * 2, 2, 2, (x / 2 + row) % 2 ? K.chequerLight : K.chequerDark);
    }
    for (const [sx, sy, len] of [[16, 84, 16], [262, 80, 18], [40, 168, 14], [252, 164, 16], [98, 138, 10]]) skid(ctx, sx, sy, len);
    // The pit lane, from the lead desk down to the pit exit: yellow edges, a dashed centre line.
    rect(ctx, mid - 10, top + 36, 20, h - top - 36, K.pit);
    rect(ctx, mid - 11, top + 36, 1, h - top - 36, K.pitLine); rect(ctx, mid + 10, top + 36, 1, h - top - 36, K.pitLine);
    rect(ctx, mid - 11, top + 36, 22, 1, K.line);
    for (let y = top + 42; y < h - 4; y += 10) rect(ctx, mid - 1, y, 2, 4, K.line);
  }

  /**
   * Over the track wall: a covered grandstand full of fans on the left, two floodlight towers
   * around the coolant tank, the start gantry and the pit building on the right. At night the
   * sky darkens, stars come out, the floodlights and the pit windows light up and the start
   * lights turn green.
   */
  function racingWall(ctx, w, height, night = 0) {
    const dim = (c) => (night ? mix(c, K.skyNight, night * 0.5) : c);
    rect(ctx, 0, 0, w, height, night ? mix(K.sky, K.skyNight, night) : K.sky);
    if (night > 0.5) {
      ctx.globalAlpha = (night - 0.5) * 2;
      for (let i = 0; i < 18; i += 1) rect(ctx, hash(i, 71) % w, 1 + (hash(i, 73) % 10), 1, 1, K.star);
      ctx.globalAlpha = 1;
    }
    // Trees on the horizon, behind everything.
    const tree = dim(K.tree), treeDark = dim(K.treeDark);
    rect(ctx, 0, 26, w, 8, tree);
    for (let x = 0; x < w; x += 6) {
      const r = hash(x, 19);
      rect(ctx, x, 23 + (r % 3), 6, 3, tree);
      if (r % 2) rect(ctx, x + 2, 27 + (r % 4), 3, 2, treeDark);
    }

    // The grandstand: a roof on columns over four tiers of fans, a chequered banner in front.
    rect(ctx, 4, 6, 120, 22, dim(K.stand));
    for (let k = 0; k < 4; k += 1) {
      const ty = 7 + k * 5;
      for (let x = 6; x < 122; x += 3) {
        const r = hash(x, ty);
        if (r % 5 === 0) continue; // an empty seat
        rect(ctx, x, ty, 2, 2, dim(FACES[r % FACES.length]));
        rect(ctx, x, ty + 2, 2, 2, dim(SHIRTS[(r >>> 4) % SHIRTS.length]));
      }
      rect(ctx, 4, ty + 4, 120, 1, dim(K.step));
    }
    for (const cx of [5, 44, 84, 121]) rect(ctx, cx, 5, 2, 23, K.steel);
    rect(ctx, 2, 3, 124, 2, K.roof); rect(ctx, 2, 5, 124, 1, K.roofDark);
    rect(ctx, 4, 27, 120, 5, K.fascia);
    for (let x = 30; x < 98; x += 2) for (let row = 0; row < 2; row += 1) {
      rect(ctx, x, 28 + row * 2, 2, 2, (x / 2 + row) % 2 ? K.chequerLight : K.chequerDark);
    }

    // Floodlight towers on each side of the tank, lit at night.
    for (const px of [131, 186]) {
      rect(ctx, px, 3, 1, height - 9, K.steel);
      rect(ctx, px - 3, 1, 7, 3, K.gantry);
      rect(ctx, px - 2, 2, 5, 1, night > 0.3 ? K.flood : K.floodOff);
      if (night > 0.3) {
        ctx.globalAlpha = 0.3 * night;
        rect(ctx, px - 6, 4, 13, 5, K.flood);
        ctx.globalAlpha = 1;
      }
    }

    // The start gantry: a beam on two posts, five red lights (green at night), a chequered edge.
    rect(ctx, 197, 6, 2, height - 12, K.gantry); rect(ctx, 255, 6, 2, height - 12, K.gantry);
    rect(ctx, 194, 5, 66, 9, K.gantry); rect(ctx, 194, 5, 66, 1, K.gantryLight);
    const go = night > 0.5;
    for (let i = 0; i < 5; i += 1) {
      const lx = 199 + i * 12;
      rect(ctx, lx, 7, 6, 5, K.pod);
      rect(ctx, lx + 1, 8, 4, 3, go ? K.green : K.red);
      rect(ctx, lx + 1, 8, 1, 1, K.flood);
    }
    for (let x = 194; x < 260; x += 2) rect(ctx, x, 14, 2, 1, (x / 2) % 2 ? K.chequerLight : K.chequerDark);

    // The pit building: a glazed upper floor (lit at night), a team stripe, three garages.
    rect(ctx, 262, 4, 58, 2, K.roofDark);
    rect(ctx, 264, 6, 56, height - 12, K.building);
    rect(ctx, 266, 8, 52, 7, night ? mix(K.glass, K.glassLit, night) : K.glass);
    for (let x = 266; x < 318; x += 8) rect(ctx, x, 8, 1, 7, K.buildingDark);
    rect(ctx, 264, 16, 56, 2, K.team);
    for (const bx of [268, 286, 304]) {
      if (bx === 286) {
        // The open garage: a car nose and its front wing peeking out, a tyre by the wall.
        rect(ctx, bx, 20, 14, height - 26, K.garage);
        rect(ctx, bx + 4, 28, 6, 3, K.noseRed); rect(ctx, bx + 6, 26, 2, 2, K.noseRed);
        rect(ctx, bx + 1, 31, 12, 1, K.gantryLight); rect(ctx, bx + 1, 30, 1, 1, K.noseRed); rect(ctx, bx + 12, 30, 1, 1, K.noseRed);
        rect(ctx, bx + 10, 25, 3, 3, K.tyre);
      } else {
        rect(ctx, bx, 20, 14, height - 26, K.shutter);
        for (let y = 21; y < height - 6; y += 2) rect(ctx, bx, y, 14, 1, K.shutterDark);
      }
    }

    // The track wall: concrete, plain coloured boards along it.
    rect(ctx, 0, height - 6, w, 4, K.concrete); rect(ctx, 0, height - 6, w, 1, K.concreteLight);
    for (let x = 0; x < w; x += 32) {
      rect(ctx, x + 3, height - 5, 26, 2, BOARDS[(x / 32) % BOARDS.length]);
      rect(ctx, x + 5, height - 4, 8, 1, x % 64 ? K.kerbWhite : K.chequerDark);
    }
    rect(ctx, 0, height - 2, w, 2, K.concreteDark);
  }

  /** A coolant tank on the wall: the Goldfish's home, a red hose on top, a gauge, bubbles rising. */
  function racingTank(ctx, x, y, t) {
    rect(ctx, x + 4, y - 3, 26, 2, K.hose); rect(ctx, x + 4, y - 3, 2, 3, K.hose); rect(ctx, x + 28, y - 3, 2, 3, K.hose);
    rect(ctx, x - 1, y - 1, 42, 22, K.tank); rect(ctx, x - 1, y - 1, 42, 1, K.tankLight);
    rect(ctx, x + 2, y + 2, 36, 16, K.coolant);
    rect(ctx, x + 2, y + 2, 36, 3, K.air); rect(ctx, x + 2, y + 14, 36, 4, K.coolantDeep);
    const ripple = Math.floor(t / 300) % 3;
    rect(ctx, x + 2, y + 5, 36, 1, K.foam); rect(ctx, x + 5 + ripple * 3, y + 6, 5, 1, K.foam);
    // Bubbles rising from the bottom, each on its own beat.
    for (let i = 0; i < 3; i += 1) {
      const rise = Math.floor(t / 90 + i * 37) % 11;
      rect(ctx, x + 8 + i * 11 + (rise % 2), y + 17 - rise, 1, 1, K.foam);
    }
    S.swimmer(ctx, x + 16, y + 10, t);
    // The bottom plate: a blinking status light and the drain tap; bolts at the corners.
    rect(ctx, x - 1, y + 18, 42, 3, K.tank); rect(ctx, x - 1, y + 18, 42, 1, K.tankLight);
    rect(ctx, x + 3, y + 19, 2, 1, Math.floor(t / 500) % 2 ? K.green : K.ledOff);
    rect(ctx, x + 18, y + 19, 4, 2, K.panelDark);
    for (const [bx, by] of [[0, 0], [39, 0], [0, 19], [39, 19]]) rect(ctx, x + bx, y + by, 1, 1, K.chrome);
    // The temperature gauge on the top corner, its needle trembling.
    rect(ctx, x + 34, y - 4, 5, 5, K.tankLight); rect(ctx, x + 35, y - 3, 3, 3, P.paper);
    rect(ctx, x + 35 + (Math.floor(t / 700) % 2), y - 3, 1, 2, K.kerbRed);
  }

  /** A stack of old tyres in a corner of the track, red and white paint on two of them. */
  function racingPlant(ctx, x, y) {
    rect(ctx, x, y + 1, 12, 19, P.outline);
    for (let k = 0; k < 4; k += 1) {
      const ty = y + 4 + k * 4;
      rect(ctx, x + 1, ty, 10, 3, K.tyre); rect(ctx, x + 1, ty, 10, 1, K.tyreSide);
      if (k % 2) rect(ctx, x + 1, ty + 1, 10, 1, k === 1 ? K.kerbRed : K.kerbWhite);
    }
    // The top tyre seen from above, its hole dark.
    rect(ctx, x + 1, y + 1, 10, 3, K.tyreSide); rect(ctx, x + 4, y + 2, 4, 1, K.tyreHole);
  }

  /** The pit exit: a gate on concrete posts, a chequered lintel, a green light on its signal. */
  function racingDoor(ctx, x, y) {
    rect(ctx, x + 1, y - 3, 22, 13, K.garage);
    rect(ctx, x + 3, y - 3, 1, 13, K.pitLine); rect(ctx, x + 20, y - 3, 1, 13, K.pitLine);
    rect(ctx, x + 10, y + 1, 4, 1, K.line); rect(ctx, x + 11, y + 2, 2, 1, K.line);
    rect(ctx, x + 10, y + 5, 4, 1, K.line); rect(ctx, x + 11, y + 6, 2, 1, K.line);
    rect(ctx, x - 3, y - 6, 4, 16, K.concrete); rect(ctx, x - 3, y - 6, 1, 16, K.concreteLight);
    rect(ctx, x + 23, y - 6, 4, 16, K.concrete); rect(ctx, x + 26, y - 6, 1, 16, K.concreteDark);
    rect(ctx, x - 4, y - 9, 32, 3, K.gantry);
    for (let i = 0; i < 16; i += 1) rect(ctx, x - 4 + i * 2, y - 8, 2, 1, i % 2 ? K.chequerLight : K.chequerDark);
    // The signal on the left post: red off, green on.
    rect(ctx, x - 2, y - 14, 1, 5, K.gantry);
    rect(ctx, x - 4, y - 21, 5, 8, K.pod);
    rect(ctx, x - 3, y - 20, 3, 3, K.lightOff); rect(ctx, x - 3, y - 16, 3, 3, K.green);
  }

  /** A bucket seat with its harness, behind the seated character. */
  function racingChair(ctx, x, y) {
    rect(ctx, x - 6, y - 15, 12, 9, P.outline);
    rect(ctx, x - 5, y - 14, 10, 8, K.seat);
    rect(ctx, x - 5, y - 14, 2, 4, K.seatDark); rect(ctx, x + 3, y - 14, 2, 4, K.seatDark);
    rect(ctx, x - 3, y - 11, 1, 5, K.harness); rect(ctx, x + 2, y - 11, 1, 5, K.harness);
  }

  /** 3 × 5 digits for the desk roundels. */
  const DIGITS = {
    1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'],
    4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'],
    7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'],
  };
  /** The car number of a desk, from its place: the Elephant's desk is 1, the others 2 to 9 by row. */
  const DESK_X = [48, 112, 208, 272], DESK_Y = [104, 150];
  function deskNumber(x, y) {
    const col = DESK_X.indexOf(x), row = DESK_Y.indexOf(y);
    return col < 0 || row < 0 ? 1 : 2 + row * 4 + col;
  }

  /**
   * A pit-wall station seen from the front: a carbon top, a white front with a racing stripe in
   * the lens colour and a number roundel, a telemetry screen on the right (the office's monitor)
   * that traces lap data while the reviewer works, a stopwatch on the left.
   */
  function racingDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 2, 28, 12, K.panel);
    rect(ctx, x - 14, y + 6, 28, 2, accent);
    rect(ctx, x - 14, y + 12, 28, 2, K.panelDark);
    // The number roundel: 1 for the Elephant, then 2 to 9 along the rows of desks.
    rect(ctx, x - 3, y + 3, 7, 8, P.outline); rect(ctx, x - 2, y + 4, 5, 6, P.paper);
    const glyph = DIGITS[deskNumber(x, y)];
    for (let r = 0; r < 5; r += 1) for (let c = 0; c < 3; c += 1) if (glyph[r][c] === '#') rect(ctx, x - 1 + c, y + 5 + r, 1, 1, P.outline);
    rect(ctx, x - 14, y, 28, 3, K.carbon); rect(ctx, x - 14, y, 28, 1, K.carbonLight);
    for (let i = 1; i < 28; i += 4) rect(ctx, x - 14 + i, y + 1, 1, 1, K.carbonLight);
    // Telemetry screen.
    rect(ctx, x + 3, y - 8, 11, 8, K.monitor);
    rect(ctx, x + 4, y - 7, 9, 6, lit ? K.screen : K.screenOff);
    if (lit) {
      const lap = Math.floor(t / 250);
      for (let i = 0; i < 9; i += 1) rect(ctx, x + 4 + i, y - 2 - (hash(i + lap, 3) % 4), 1, 1, K.trace);
      rect(ctx, x + 5, y - 6, 1 + (Math.floor(t / 300) % 6), 1, K.amber);
    }
    rect(ctx, x + 7, y, 3, 1, K.monitor);
    // The stopwatch.
    rect(ctx, x - 11, y - 5, 2, 1, K.chrome);
    rect(ctx, x - 12, y - 4, 4, 4, K.chrome); rect(ctx, x - 11, y - 3, 2, 2, P.paper); rect(ctx, x - 10, y - 3, 1, 1, K.kerbRed);
  }

  /** The pit box in front of the lead desk: painted lines, wheel marks and a chequered band. */
  function racingRug(ctx, x, y, w, h) {
    rect(ctx, x, y, w, h, K.pitBox);
    rect(ctx, x, y, w, 1, K.pitLine); rect(ctx, x, y + h - 1, w, 1, K.pitLine);
    rect(ctx, x, y, 1, h, K.pitLine); rect(ctx, x + w - 1, y, 1, h, K.pitLine);
    for (let i = 1; i < w - 2; i += 2) for (let row = 0; row < 2; row += 1) {
      rect(ctx, x + i, y + 1 + row * 2, 2, 2, ((i - 1) / 2 + row) % 2 ? K.chequerLight : K.chequerDark);
    }
    for (const [mx, my] of [[5, 8], [w - 11, 8], [5, h - 5], [w - 11, h - 5]]) rect(ctx, x + mx, y + my, 6, 2, K.line);
    rect(ctx, x + Math.floor(w / 2) - 1, y + 8, 2, h - 11, K.line);
  }

  /** A start light pod hanging on its cable; both lights take the stage colour. */
  function racingLamp(ctx, x, light, t = 0) {
    rect(ctx, x, 24, 1, 5, K.gantry);
    rect(ctx, x - 4, 29, 9, 1, K.gantryLight);
    rect(ctx, x - 4, 30, 9, 6, K.pod);
    const on = light ? light.color : K.lightOff;
    rect(ctx, x - 3, 31, 3, 3, on); rect(ctx, x + 1, 31, 3, 3, on);
    if (light) { rect(ctx, x - 3, 31, 1, 1, K.flood); rect(ctx, x + 1, 31, 1, 1, K.flood); }
    rect(ctx, x - 4, 35, 9, 1, K.gantryLight);
    if (!light) return;
    const pulse = 0.9 + 0.1 * Math.sin(t / 300 + x);
    ctx.globalAlpha = 0.25 * light.strength * pulse;
    rect(ctx, x - 6, 36, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength * pulse;
    rect(ctx, x - 10, 39, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  // Costumes (same footprints as the classic characters).
  const V = {
    jacket: '#1f2a44', jacketStripe: '#e04a3a', shirt: '#f4f4f0', headset: '#26282e', mic: '#e05a2a',
    helmet: '#f2f2f4', helmetShade: '#c8cad0', visor: '#2a3550', visorShine: '#7d93c4', suitBand: '#f2f2f4',
    cap: '#1f8f8a', capDark: '#166a66', stick: '#d9d4c7', signRed: '#e0342a', signGreen: '#33c26a',
  };

  /** The team principal: a team jacket over a white shirt and a headset with its microphone. */
  function principalElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    const bob = mode === 'typing' ? Math.floor(t / 180) % 2 : 0;
    if (dir === 'up') {
      rect(ctx, x - 6, h + 3, 12, 8, V.jacket); rect(ctx, x - 6, h + 6, 12, 1, V.jacketStripe);
    } else {
      rect(ctx, x - 6, h + 3, 4, 8, V.jacket); rect(ctx, x + 2, h + 3, 4, 8, V.jacket);
      rect(ctx, x - 6, h + 6, 4, 1, V.jacketStripe); rect(ctx, x + 2, h + 6, 4, 1, V.jacketStripe);
      rect(ctx, x - 2, h + 4, 4, 7, V.shirt);
      // The trunk and tusks stay in front of the jacket.
      rect(ctx, x - 1 + ex, h + 1, 2, 5 + bob, P.elephantShade);
      rect(ctx, x - 3 + ex, h + 2, 1, 2, P.tusk); rect(ctx, x + 2 + ex, h + 2, 1, 2, P.tusk);
    }
    // Seated, the hands rest on the desk, over the jacket.
    if (!walk) { rect(ctx, x - 7, h + 6 - bob, 3, 3, P.elephantShade); rect(ctx, x + 4, h + 6 - (1 - bob), 3, 3, P.elephantShade); }
    // The headset: a band over the head, a cup on each side, the microphone towards the mouth.
    rect(ctx, x - 5, h - 8, 10, 1, V.headset);
    rect(ctx, x - 7, h - 8, 2, 1, V.headset); rect(ctx, x + 5, h - 8, 2, 1, V.headset);
    rect(ctx, x - 8, h - 7, 3, 4, V.headset); rect(ctx, x + 5, h - 7, 3, 4, V.headset);
    if (dir !== 'up') { rect(ctx, x + 4, h - 3, 1, 4, V.headset); rect(ctx, x + 4, h + 1, 1, 1, V.mic); }
  }

  /** A Goldfish in the pits: an open-face race helmet, its visor up, a race suit of its lens colour. */
  function helmetGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    rect(ctx, x - 4, y + 4, 8, 1, V.suitBand); rect(ctx, x + 1, y + 1, 2, 1, V.suitBand);
    rect(ctx, x - 3, y - 13, 6, 1, V.helmet); rect(ctx, x - 4, y - 12, 8, 4, V.helmet);
    rect(ctx, x - 5, y - 10, 1, 4, V.helmetShade); rect(ctx, x + 4, y - 10, 1, 4, V.helmetShade);
    rect(ctx, x - 1, y - 13, 2, 5, shirt); // the helmet's stripe, in the lens colour
    if (dir !== 'up') { rect(ctx, x - 4, y - 8, 8, 1, V.visor); rect(ctx, x - 3, y - 8, 2, 1, V.visorShine); }
    ctx.globalAlpha = 1;
  }

  /** Willy in the pit crew: a team cap with the lollipop sign stuck on top; it flips stop / go. */
  function lollipopDunce(ctx, x, y, dir, walking, seated, t, asleep = false) {
    C.dunce(ctx, x, y, dir, walking, seated, t, asleep);
    if (asleep) y += Math.floor(t / 1600) % 2;
    const tilt = asleep ? 1 : Math.round(Math.sin(t / 500));
    rect(ctx, x - 4, y + 3, 8, 1, V.cap);
    rect(ctx, x - 4, y - 11, 8, 3, V.cap); rect(ctx, x - 3, y - 12, 6, 1, V.cap); rect(ctx, x - 5, y - 9, 10, 1, V.capDark);
    rect(ctx, x - 2 + tilt, y - 13, 4, 1, V.capDark);
    rect(ctx, x - 1 + tilt, y - 16, 2, 3, V.stick);
    const face = asleep || Math.floor(t / 1500) % 2 ? V.signRed : V.signGreen;
    rect(ctx, x - 3 + tilt, y - 19, 7, 2, face); rect(ctx, x - 2 + tilt, y - 20, 5, 4, face);
    rect(ctx, x - 1 + tilt, y - 19, 3, 2, P.paper);
  }

  /** Willy flat on the asphalt, his cap still on, the lollipop sign fallen beside him. */
  function lollipopDunceFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const shirt = '#8fa3bf';
    at(-11, 6, 5, 2, P.pants); at(-11, 8, 5, 1, P.pants); at(-12, 6, 1, 3, P.shoe);
    at(-6, 5, 8, 5, shirt); at(-6, 7, 8, 1, V.cap);
    at(2, 4, 7, 6, '#f1c9a5'); at(2, 4, 1, 6, '#d9a982');
    at(5, 5, 1, 1, P.eye); at(7, 7, 1, 1, P.eye); at(7, 5, 1, 1, P.eye); at(5, 7, 1, 1, P.eye); at(6, 6, 1, 1, P.eye);
    at(9, 3, 2, 7, V.cap); at(11, 4, 1, 5, V.capDark); // the cap, still on
    // The sign on its side, its disc rocking.
    const rock = Math.round(Math.sin(t / 200));
    at(12, 9, 4, 1, V.stick);
    at(16, 6 + (rock > 0 ? 1 : 0), 3, 5, V.signRed); at(17, 7 + (rock > 0 ? 1 : 0), 1, 3, P.paper);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Car race: a chequered flag on its pole, waving; read, it hangs furled and greyed. */
  function chequeredFlag(ctx, x, y, read, t) {
    const top = y - bobOf(read, t);
    if (read) {
      rect(ctx, x, top, 2, 6, INK); rect(ctx, x + 1, top, 1, 6, '#9c9a94');
      rect(ctx, x + 2, top, 4, 5, INK); rect(ctx, x + 2, top + 1, 3, 3, '#b9b9b4');
      rect(ctx, x + 3, top + 1, 1, 1, '#7d7c78'); rect(ctx, x + 2, top + 3, 1, 1, '#7d7c78');
      return;
    }
    rect(ctx, x, top, 2, 6, INK); rect(ctx, x + 1, top + 1, 1, 5, K.chrome); rect(ctx, x + 1, top, 1, 1, K.amber);
    rect(ctx, x + 2, top, 7, 5, INK);
    const wave = Math.floor(t / 300) % 2;
    for (let i = 0; i < 5; i += 1) for (let j = 0; j < 3; j += 1) {
      rect(ctx, x + 3 + i, top + 1 + j, 1, 1, (i + j + wave) % 2 ? '#f6f6f2' : K.chequerDark);
    }
    sparkle(ctx, x, top, t);
  }

  S.addTheme('racing', {
    floor: racingFloor, wall: racingWall, aquarium: racingTank, plant: racingPlant, door: racingDoor,
    chair: racingChair, desk: racingDesk, rug: racingRug, lamp: racingLamp, night: '#0b0e1c',
    characters: { elephant: principalElephant, goldfish: helmetGoldfish, dunce: lollipopDunce, dunceFallen: lollipopDunceFallen },
    envelope: chequeredFlag,
  });
}());

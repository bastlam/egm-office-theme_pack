// EGM Office theme pack: the « racing » room (themes/racing.js) drawn with smooth vector shapes: the pit lane of a race circuit.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const K = {
    sky: '#8fc8ec', skyLow: '#d4ecf7', skyNight: '#0c1230', skyNightLow: '#24305e', star: '#e8ecff', tree: '#3f7a46', treeDark: '#2f5f37', treeLight: '#55915a',
    asphalt: '#5d6169', asphaltLow: '#53575f', pitLine: '#e8c33a', line: '#e8e6df',
    kerbRed: '#d8392f', kerbWhite: '#eeeeea', chequerLight: '#e6e6e0', chequerDark: '#33363d',
    roof: '#d3d6dc', roofDark: '#9ea3ad', steel: '#7d8592', stand: '#4a505c', step: '#8b93a1', fascia: '#2e323a',
    gantry: '#2f333b', gantryLight: '#4a505b', pod: '#1b1d22', lightOff: '#4a2226', red: '#ff3b2f', green: '#3fe07a',
    flood: '#fff6d0', floodOff: '#b8bcc4',
    building: '#dfe2e7', buildingDark: '#b9bdc5', glass: '#6fa8c8', team: '#1f8f8a',
    shutter: '#a9aeb7', shutterDark: '#8c919b', garage: '#1c1e24', noseRed: '#c8322b',
    concrete: '#c3c6cc', concreteLight: '#dcdee2', concreteDark: '#8d9199',
    tyre: '#2a2b30', tyreSide: '#45474e', tyreHole: '#141519',
    tank: '#6c737e', tankLight: '#a3aab4', coolantDeep: '#3592b8', hose: '#c8322b', ledOff: '#1d5a33',
    panel: '#e3e5e9', panelShade: '#bfc3ca', panelDark: '#3b3f48', carbon: '#30333a', carbonLight: '#4a4e57', monitor: '#1d2026',
    screen: '#10331f', screenOff: '#2a2f36', trace: '#5ff08a', amber: '#f5b83d', chrome: '#c9ccd2', paper: '#f8f3e6', ink: '#2b2233',
    seat: '#c8352d', seatDark: '#86211d', harness: '#e8b730',
  };
  const FACES = ['#f1c9a5', '#d9a982', '#a8714a', '#6e4a30'];
  const SHIRTS = ['#d8392f', '#3f7fd8', '#f2c230', '#3fae5a', '#eeeeea', '#9a4fd0', '#f07a2a', '#1f8f8a'];
  const BOARDS = ['#d8392f', '#2b5fa8', '#f2c230', '#1f8f8a', '#eeeeea', '#9a4fd0'];
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  /** Chequered squares, `size` wide, from x0 to x1, `rows` high; `skip(x)` leaves a gap. */
  function chequer(c, x0, x1, y, size, rows, skip) {
    for (let x = x0, i = 0; x < x1 - 0.01; x += size, i += 1) {
      if (skip && skip(x)) continue;
      for (let r = 0; r < rows; r += 1) { c.fillStyle = (i + r) % 2 ? K.chequerLight : K.chequerDark; c.fillRect(x, y + r * size, size, size); }
    }
  }

  // ------------------------------------------------------------------------------------- the floor

  /** Two faint parallel streaks where a car locked its brakes. */
  function skid(c, x, y, len, drift) {
    c.strokeStyle = 'rgba(40,42,48,0.3)'; c.lineWidth = 1; c.lineCap = 'round';
    for (const dy of [0, 3]) { c.beginPath(); c.moveTo(x, y + dy); c.quadraticCurveTo(x + len * 0.5, y + dy + drift * 0.3, x + len, y + dy + drift); c.stroke(); }
  }

  /** The asphalt of the track: kerbs on its edges, the start/finish line, the pit lane to the pit exit. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.asphalt, K.asphaltLow); c.fillRect(0, top, w, h - top);
    // Barely a texture: broad soft patches of older and newer asphalt.
    for (let i = 0; i < 9; i += 1) soft(c, 20 + pick(i, 3) % 280, top + 10 + pick(3, i) % 130, 26, 12, i % 2 ? '255,255,255' : '20,22,28', 0.05);
    for (const [sx, sy, len, d] of [[16, 84, 16, 3], [262, 80, 18, 3.6], [40, 168, 14, 2.6], [252, 164, 16, 3], [98, 138, 10, 2]]) skid(c, sx, sy, len, d);
    // The pit lane, from the lead desk down to the pit exit.
    const mid = w / 2;
    c.fillStyle = down(c, top + 36, h, '#6c7079', '#646871'); c.fillRect(mid - 10, top + 36, 20, h - top - 36);
    box(c, mid - 11.2, top + 36, 1.1, h - top - 36, 0.4, K.pitLine); box(c, mid + 10.1, top + 36, 1.1, h - top - 36, 0.4, K.pitLine);
    box(c, mid - 11.2, top + 35.6, 22.4, 1, 0.4, K.line);
    for (let y = top + 42; y < h - 22; y += 10) box(c, mid - 0.8, y, 1.6, 4.4, 0.6, 'rgba(232,230,223,0.85)');
    // The start/finish line, stopped by the pit lane.
    chequer(c, 6, w - 6, 128, 2, 2, (x) => x >= mid - 12 && x < mid + 12);
    // Kerbs at the foot of the track wall and down both edges, a white line inside them.
    for (let x = 0, i = 0; x < w; x += 8, i += 1) box(c, x, top, 8, 3, 0, i % 2 ? K.kerbWhite : K.kerbRed);
    c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, top, w, 0.6);
    c.fillStyle = down(c, top + 3, top + 9, 'rgba(20,20,26,0.34)', 'rgba(20,20,26,0)'); c.fillRect(0, top + 3, w, 6);
    for (let y = top + 4, i = 0; y < h; y += 8, i += 1) {
      const color = i % 2 ? K.kerbRed : K.kerbWhite;
      box(c, 0, y, 3, 8, 0, color); box(c, w - 3, y, 3, 8, 0, color);
    }
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(3, top + 4, 0.5, h); c.fillRect(w - 3.5, top + 4, 0.5, h);
    box(c, 4.4, top + 4, 0.9, h - top - 4, 0.4, K.line); box(c, w - 5.3, top + 4, 0.9, h - top - 4, 0.4, K.line);
    door(c, 148, h - 9);
  }

  /** The pit exit at the bottom edge: a gate on concrete posts, a chequered lintel, a green light. */
  function door(c, x, y) {
    shadow(c, x + 12, y + 9, 22, 3, 0.35);
    box(c, x + 1, y - 3, 22, 14, 0.6, K.garage);
    c.fillStyle = down(c, y - 3, y + 4, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0)'); c.fillRect(x + 1, y - 3, 22, 7);
    box(c, x + 3, y - 3, 0.9, 14, 0.4, K.pitLine); box(c, x + 20.1, y - 3, 0.9, 14, 0.4, K.pitLine);
    for (const dy of [1, 5]) line(c, `M${x + 9.6} ${y + dy}L${x + 12} ${y + dy + 1.8}L${x + 14.4} ${y + dy}`, K.line, 0.9);
    for (const px of [x - 3, x + 23]) {
      const g = c.createLinearGradient(px, 0, px + 4, 0); g.addColorStop(0, K.concreteLight); g.addColorStop(1, K.concreteDark);
      c.fillStyle = g; c.beginPath(); c.roundRect(px, y - 6, 4, 17, 0.6); c.fill();
    }
    box(c, x - 4.4, y - 9.4, 32.8, 3.6, 0.8, K.gantry);
    chequer(c, x - 4, x + 28, y - 8.4, 1, 2);
    box(c, x - 4.4, y - 9.4, 32.8, 0.6, 0.3, K.gantryLight);
    // The signal on the left post: red off, green on.
    box(c, x - 2.2, y - 14, 0.9, 5, 0.3, K.gantry);
    box(c, x - 4.6, y - 21.6, 5.6, 8.4, 1.2, K.pod);
    oval(c, x - 1.8, y - 18.6, 1.5, 1.5, K.lightOff);
    soft(c, x - 1.8, y - 15, 4.4, 4.4, '63,224,122', 0.45);
    oval(c, x - 1.8, y - 15, 1.5, 1.5, K.green); oval(c, x - 2.2, y - 15.5, 0.5, 0.45, 'rgba(255,255,255,0.7)');
  }

  // -------------------------------------------------------------------------------------- the wall

  /** Over the track wall: grandstand, floodlights, the start gantry, the pit building. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, height, K.skyNight, K.skyNightLow) : down(c, 0, height, K.sky, K.skyLow); c.fillRect(0, 0, w, height);
    if (night) for (let i = 0; i < 22; i += 1) oval(c, pick(i, 71) % w, 1 + pick(73, i) % 12, 0.32, 0.32, K.star);
    else for (const [x, y, r] of [[146, 5, 3], [151, 4, 3.6], [156, 5.4, 2.6], [224, 20, 2.4], [229, 19.4, 3]]) oval(c, x, y, r * 1.5, r * 0.65, 'rgba(255,255,255,0.8)');
    // Trees on the horizon.
    const tree = night ? '#1b2f35' : K.tree, treeDark = night ? '#142428' : K.treeDark, treeLight = night ? '#22383d' : K.treeLight;
    c.fillStyle = tree; c.fillRect(0, 27, w, 8);
    for (let x = -2, i = 0; x < w + 4; x += 5.5, i += 1) { const r = pick(i, 19); oval(c, x, 27 - r % 3, 4.2, 3.6 + (r % 4) * 0.4, i % 3 ? tree : treeDark); }
    for (let x = 1, i = 0; x < w; x += 9, i += 1) oval(c, x + pick(i, 5) % 4, 25.4 - pick(5, i) % 2, 2, 1.2, treeLight);

    // The grandstand: a roof on columns over four tiers of fans, a chequered banner in front.
    box(c, 4, 6, 120, 22, 0.6, K.stand);
    for (let k = 0; k < 4; k += 1) {
      const ty = 7 + k * 5;
      box(c, 4, ty + 3.8, 120, 1.2, 0, K.step);
      for (let x = 6.5, i = 0; x < 122; x += 3, i += 1) {
        const r = pick(i, ty);
        if (r % 5 === 0) continue;
        const lift = r % 7 === 0 ? 0.7 : 0; // a fan on their feet
        box(c, x - 1.05, ty + 1.9 - lift, 2.1, 2.1, [0.8, 0.8, 0.2, 0.2], SHIRTS[(r >> 4) % SHIRTS.length]);
        oval(c, x, ty + 1.1 - lift, 0.95, 1, FACES[r % FACES.length]);
      }
    }
    if (night) { c.fillStyle = 'rgba(12,18,48,0.45)'; c.fillRect(4, 6, 120, 22); }
    c.fillStyle = down(c, 6, 11, 'rgba(0,0,0,0.35)', 'rgba(0,0,0,0)'); c.fillRect(4, 6, 120, 5);
    for (const cx of [5, 44, 84, 121]) box(c, cx, 5, 2, 23, 0.5, K.steel);
    c.fillStyle = down(c, 2.6, 6, K.roof, K.roofDark); c.beginPath(); c.roundRect(2, 2.6, 124, 3.4, [1, 1, 0.4, 0.4]); c.fill();
    box(c, 4, 27, 120, 5, 0.4, K.fascia);
    chequer(c, 30, 98, 28, 1.5, 2);
    box(c, 8, 28.4, 18, 2, 0.5, K.kerbRed); box(c, 102, 28.4, 18, 2, 0.5, '#2b5fa8');

    // Floodlight towers on each side of the coolant tank, lit at night.
    for (const px of [131, 186]) {
      box(c, px - 0.6, 3, 1.2, height - 8, 0.4, K.steel);
      for (let y = 8; y < height - 6; y += 4) line(c, `M${px - 0.6} ${y}l1.2 2`, 'rgba(60,64,72,0.5)', 0.3);
      if (night) soft(c, px, 3.2, 12, 6, '255,246,208', 0.55);
      box(c, px - 3.6, 0.6, 7.2, 3.4, 0.8, K.gantry);
      for (const dx of [-2, 0, 2]) oval(c, px + dx, 2.3, 0.8, 0.9, night ? K.flood : K.floodOff);
    }

    // The start gantry: a beam on two posts, five red lights (green at night), a chequered edge.
    for (const px of [197, 255]) box(c, px, 6, 2, height - 12, 0.4, K.gantry);
    c.fillStyle = down(c, 5, 14, K.gantryLight, K.gantry); c.beginPath(); c.roundRect(194, 5, 66, 9, 1); c.fill();
    for (let i = 0; i < 5; i += 1) {
      const lx = 202 + i * 12;
      box(c, lx - 3.2, 6.6, 6.4, 6, 1, K.pod);
      if (night) soft(c, lx, 9.6, 5, 4, '63,224,122', 0.5); else soft(c, lx, 9.6, 4.4, 3.6, '255,59,47', 0.35);
      oval(c, lx, 9.6, 2, 2, night ? K.green : K.red);
      oval(c, lx - 0.7, 8.9, 0.6, 0.5, 'rgba(255,246,208,0.85)');
    }
    chequer(c, 194, 260, 14, 1, 1);

    // The pit building: a glazed upper floor (lit at night), a team stripe, three garages.
    box(c, 262, 3.6, 58, 2.4, 0.5, K.roofDark);
    c.fillStyle = down(c, 6, height - 6, K.building, K.buildingDark); c.fillRect(264, 6, 56, height - 12);
    c.fillStyle = night ? down(c, 8, 15, '#f6dc94', '#d9b46a') : down(c, 8, 15, '#9cc8de', K.glass); c.fillRect(266, 8, 52, 7);
    if (!night) shape(c, 'M272 8h5l-3 7h-5zM296 8h3l-3 7h-3z', 'rgba(255,255,255,0.3)');
    for (let x = 266; x <= 318; x += 8) box(c, x - 0.4, 8, 0.8, 7, 0, K.buildingDark);
    box(c, 264, 16, 56, 2, 0, K.team);
    for (const bx of [268, 286, 304]) {
      if (bx === 286) {
        box(c, bx, 20, 14, height - 26, 0.6, K.garage);
        if (night) soft(c, bx + 7, 24, 9, 5, '242,214,138', 0.3);
        // A car nose and its front wing peeking out, a tyre by the wall.
        shape(c, `M${bx + 4} 31.2Q${bx + 4.4} 27.4 ${bx + 7} 26Q${bx + 9.6} 27.4 ${bx + 10} 31.2z`, K.noseRed);
        box(c, bx + 1, 30.6, 12, 1.2, 0.5, K.gantryLight);
        box(c, bx + 0.6, 29.4, 1.4, 2.4, 0.4, K.noseRed); box(c, bx + 12, 29.4, 1.4, 2.4, 0.4, K.noseRed);
        oval(c, bx + 11.4, 26.4, 1.8, 1.8, K.tyre); oval(c, bx + 11.4, 26.4, 0.7, 0.7, K.tyreSide);
      } else {
        c.fillStyle = down(c, 20, height - 6, K.shutter, K.shutterDark); c.fillRect(bx, 20, 14, height - 26);
        c.fillStyle = 'rgba(70,74,84,0.35)';
        for (let y = 21.4; y < height - 6; y += 1.6) c.fillRect(bx, y, 14, 0.4);
      }
    }

    // The track wall: concrete, plain coloured boards along it.
    c.fillStyle = down(c, height - 6, height - 2, K.concreteLight, K.concrete); c.fillRect(0, height - 6, w, 4);
    for (let x = 0, i = 0; x < w; x += 32, i += 1) {
      box(c, x + 3, height - 5.2, 26, 2.4, 0.4, BOARDS[i % BOARDS.length]);
      box(c, x + 5, height - 4.4, 8, 0.8, 0.4, i % 2 ? K.kerbWhite : K.chequerDark);
    }
    c.fillStyle = K.concreteDark; c.fillRect(0, height - 2, w, 2);
  }

  /** The pit box in front of the lead desk: painted lines, wheel marks and a chequered band. */
  function rug(c, x, y, w, h) {
    box(c, x - 0.4, y + 0.8, w + 1.2, h + 0.4, 1, 'rgba(20,20,26,0.3)');
    c.fillStyle = down(c, y, y + h, '#50545d', '#464a52'); c.beginPath(); c.roundRect(x, y, w, h, 0.8); c.fill();
    chequer(c, x + 1, x + w - 1, y + 1, 2, 2);
    c.strokeStyle = K.pitLine; c.lineWidth = 1; c.beginPath(); c.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, 0.6); c.stroke();
    for (const [mx, my] of [[5, 8], [w - 11, 8], [5, h - 5], [w - 11, h - 5]]) box(c, x + mx, y + my, 6, 1.8, 0.6, K.line);
    box(c, x + w / 2 - 0.8, y + 8, 1.6, h - 11, 0.6, K.line);
  }

  // --------------------------------------------------------------------------- tank, lamps, corners

  /** The coolant tank on the wall: a red hose on top, a gauge, bubbles, a status light. */
  function aquarium(c, x, y, t) {
    line(c, `M${x + 5} ${y - 0.5}V${y - 2.6}Q${x + 5} ${y - 3.6} ${x + 6} ${y - 3.6}H${x + 28}Q${x + 29} ${y - 3.6} ${x + 29} ${y - 2.6}V${y - 0.5}`, K.hose, 1.8);
    line(c, `M${x + 7} ${y - 4.1}H${x + 26}`, 'rgba(255,255,255,0.3)', 0.4);
    box(c, x - 3, y - 1.6, 46, 25, 2, 'rgba(20,24,40,0.4)');
    c.fillStyle = down(c, y - 2.4, y + 22, K.tankLight, K.tank); c.beginPath(); c.roundRect(x - 3, y - 2.4, 46, 25, 2); c.fill();
    V.tank(c, x, y, t, { tall: 17, water: ['#bfe8f4', K.coolantDeep], sand: ['#4d5560', '#434a54'], stones: ['#7d8592', '#a3aab4'], weeds: ['#c8322b', '#a8291f'], shine: 1.1 });
    // The bottom plate: a blinking status light, the drain tap; bolts at the corners.
    c.fillStyle = down(c, y + 17, y + 22, K.tankLight, K.tank); c.beginPath(); c.roundRect(x - 3, y + 17, 46, 5.4, [0, 0, 2, 2]); c.fill();
    box(c, x - 3, y + 17, 46, 0.5, 0, 'rgba(255,255,255,0.4)');
    const on = Math.floor(t / 500) % 2 === 1;
    if (on) soft(c, x + 4, y + 19.6, 3, 2.4, '63,224,122', 0.6);
    oval(c, x + 4, y + 19.6, 1, 0.8, on ? K.green : K.ledOff);
    box(c, x + 18, y + 18.6, 4, 2.6, 0.6, K.panelDark); box(c, x + 19.4, y + 21, 1.2, 1.2, 0.3, K.panelDark);
    for (const [bx, by] of [[-1.4, -0.8], [41.4, -0.8], [-1.4, 20.8], [41.4, 20.8]]) oval(c, x + bx, y + by, 0.6, 0.6, K.chrome);
    // The temperature gauge on the top corner, its needle trembling.
    oval(c, x + 36.5, y - 2.2, 3, 3, K.tankLight); oval(c, x + 36.5, y - 2.2, 2.3, 2.3, K.paper);
    const a = -0.5 + (Math.floor(t / 700) % 2) * 0.35 + Math.sin(t / 90) * 0.04;
    c.strokeStyle = K.kerbRed; c.lineWidth = 0.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 36.5, y - 2.2); c.lineTo(x + 36.5 + Math.sin(a) * 1.9, y - 2.2 - Math.cos(a) * 1.9); c.stroke();
  }

  /** A start light pod hanging on its cable; both lights take the stage colour and pulse softly. */
  function lamp(c, x, light, t = 0) {
    if (light) V.lampGlow(c, x, 33, { color: light.color, strength: light.strength * (0.9 + 0.1 * Math.sin(t / 300 + x)) });
    box(c, x - 0.4, 23, 0.8, 6.4, 0.2, K.gantry);
    box(c, x - 4.6, 29, 9.2, 7.2, 1.4, K.pod);
    box(c, x - 4.6, 29, 9.2, 0.8, 0.4, K.gantryLight);
    for (const dx of [-2.1, 2.1]) {
      oval(c, x + dx, 32.6, 1.7, 1.7, light ? light.color : K.lightOff);
      oval(c, x + dx - 0.6, 32, 0.55, 0.45, light ? 'rgba(255,246,208,0.9)' : 'rgba(255,255,255,0.15)');
    }
  }

  /** A stack of old tyres in a corner of the track, red and white paint on two of them. */
  function plant(c, x, y) {
    shadow(c, x + 6, y + 20, 8.4, 2.4, 0.45);
    for (let k = 3; k >= 0; k -= 1) {
      const ty = y + 4.4 + k * 3.9;
      c.fillStyle = down(c, ty, ty + 4, K.tyreSide, K.tyre); c.beginPath(); c.roundRect(x + 0.6, ty, 10.8, 4.2, 1.6); c.fill();
      if (k % 2) box(c, x + 0.6, ty + 1.5, 10.8, 1.2, 0.3, k === 1 ? K.kerbRed : K.kerbWhite);
      for (const gx of [2.4, 5, 7.6, 10]) box(c, x + gx - 0.2, ty + 0.4, 0.4, 3.4, 0.2, 'rgba(0,0,0,0.25)');
    }
    oval(c, x + 6, y + 4.2, 5.4, 2.6, K.tyreSide);
    oval(c, x + 6, y + 4.2, 2.5, 1.1, K.tyreHole);
    oval(c, x + 4, y + 3, 2.2, 0.5, 'rgba(255,255,255,0.14)');
  }

  /** A bucket seat with its harness, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.25);
    box(c, x - 7, y - 17, 14, 15.6, 4.4, K.seatDark);
    c.fillStyle = down(c, y - 16, y - 2, '#e04b40', K.seat); c.beginPath(); c.roundRect(x - 5.2, y - 16, 10.4, 13.6, 3.4); c.fill();
    for (const k of [-1, 1]) box(c, x + k * 5.6 - 1, y - 15, 2, 10, 1, K.seatDark);
    box(c, x - 3.4, y - 13, 1.1, 10, 0.4, K.harness); box(c, x + 2.3, y - 13, 1.1, 10, 0.4, K.harness);
    box(c, x - 3.6, y - 14.6, 7.2, 1.2, 0.5, 'rgba(255,255,255,0.18)');
  }

  /** The car number of a desk, from its place: the Elephant's desk is 1, the others 2 to 9 by row. */
  const DESK_X = [48, 112, 208, 272], DESK_Y = [104, 150];
  function deskNumber(x, y) {
    const col = DESK_X.indexOf(x), row = DESK_Y.indexOf(y);
    return col < 0 || row < 0 ? 1 : 2 + row * 4 + col;
  }

  /** A pit-wall station: carbon top, white front with a stripe in the lens colour and a number, telemetry, a stopwatch. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.5);
    c.fillStyle = down(c, y + 2, y + 14, K.panel, K.panelShade); c.beginPath(); c.roundRect(x - 14.4, y + 2, 28.8, 12, [0, 0, 1.6, 1.6]); c.fill();
    box(c, x - 14.4, y + 6, 28.8, 2.2, 0, accent);
    box(c, x - 14.4, y + 6, 28.8, 0.6, 0, 'rgba(255,255,255,0.3)');
    box(c, x - 14.4, y + 12.2, 28.8, 1.8, [0, 0, 1.6, 1.6], K.panelDark);
    // The number roundel: 1 for the Elephant, then 2 to 9 along the rows of desks.
    box(c, x - 3.8, y + 3, 7.6, 8.6, 1.4, K.ink); box(c, x - 3, y + 3.8, 6, 7, 1, K.paper);
    c.fillStyle = K.ink; c.font = '700 6.4px Arial, Helvetica, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.fillText(String(deskNumber(x, y)), x, y + 9.7);
    c.textAlign = 'start';
    // The carbon top.
    c.fillStyle = down(c, y - 3, y + 3, K.carbonLight, K.carbon); c.beginPath(); c.roundRect(x - 15.4, y - 2.6, 30.8, 5.2, 1.4); c.fill();
    for (let i = 0; i < 7; i += 1) box(c, x - 13 + i * 4.2, y + 1.2, 1.8, 0.5, 0.2, 'rgba(255,255,255,0.08)');
    box(c, x - 14, y - 2.3, 28, 0.6, 0.3, 'rgba(255,255,255,0.22)');
    // Telemetry screen, tracing lap data while someone works.
    if (lit) soft(c, x + 9, y - 4, 11, 8, '95,240,138', 0.28);
    box(c, x + 7.6, y - 1.4, 2.8, 1.8, 0.4, K.monitor);
    box(c, x + 3, y - 9.6, 11.6, 8.6, 1.4, K.monitor);
    box(c, x + 3.9, y - 8.7, 9.8, 6.8, 0.8, lit ? K.screen : K.screenOff);
    if (lit) {
      const lap = Math.floor(t / 250);
      c.strokeStyle = K.trace; c.lineWidth = 0.5; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath();
      for (let i = 0; i < 9; i += 1) { const px = x + 4.6 + i * 1.05, py = y - 2.8 - (pick(i + lap, 3) % 4) * 0.8; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke();
      box(c, x + 4.8, y - 7.8, 0.8 + (Math.floor(t / 300) % 6) * 0.9, 0.8, 0.3, K.amber);
    }
    shape(c, `M${x + 4.6} ${y - 8.7}h3l-2.6 6.8h-1z`, 'rgba(255,255,255,0.1)');
    // The stopwatch.
    box(c, x - 11.6, y - 6.2, 1.2, 1, 0.3, K.chrome);
    oval(c, x - 11, y - 3, 2.6, 2.6, K.chrome); oval(c, x - 11, y - 3, 2, 2, K.paper);
    line(c, `M${x - 11} ${y - 3}l.9 -1.2`, K.kerbRed, 0.45);
  }

  /** The report: a chequered flag on its pole, waving; read, it hangs furled and greyed. */
  function flag(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        box(c, -4.6, -4.4, 1.2, 8.6, 0.5, '#8f8d88');
        shape(c, 'M-3.4 -4.2h5.4q.6 2.6 -1.4 4.6q-1.8 1.8 -4 2.8z', '#b9b9b4');
        line(c, 'M-2.4 -3.6l2.2 2M-2.6 -.6l1.4 1.4M.2 -4l1 1', '#8a8984', 0.5);
        oval(c, -4, -4.6, 0.8, 0.8, '#9c9a94');
        return;
      }
      box(c, -4.6, -4.4, 1.2, 8.6, 0.5, K.chrome); box(c, -4.6, -4.4, 0.5, 8.6, 0.25, '#8f949c');
      oval(c, -4, -4.7, 0.9, 0.9, K.amber);
      // The flag waves: each column rides its own part of the wave.
      for (let i = 0; i < 5; i += 1) {
        const dy = Math.sin(t / 300 - i * 0.9) * 0.45 * (i / 4);
        for (let j = 0; j < 3; j += 1) box(c, -3.4 + i * 1.7, -4.2 + j * 1.6 + dy, 1.75, 1.65, 0, (i + j) % 2 ? '#f6f6f2' : K.chequerDark);
      }
    });
  }

  // -------------------------------------------------------------------------------- the costumes

  const W = {
    jacket: '#1f2a44', jacketLight: '#2d3c5e', lapel: '#17203a', stripe: '#e04a3a', shirt: '#f4f4f0', headset: '#26282e', mic: '#e05a2a',
    helmetShade: '#c8cad0', visor: '#2a3550', visorShine: '#7d93c4', band: '#f2f2f4',
    cap: '#1f8f8a', capLight: '#27a8a1', capDark: '#166a66', stick: '#d9d4c7', signRed: '#e0342a', signGreen: '#33c26a',
  };

  /** The team principal: a team jacket with a red stripe over a white shirt. */
  function teamJacket(c, { side, back }) {
    c.fillStyle = down(c, 2, 12, W.jacketLight, W.jacket);
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.5, 4.2); else c.roundRect(-7, 2.4, 14, 9.1, 4);
    c.fill();
    if (side) { box(c, -6, 5.6, 11.4, 1.1, 0, W.stripe); shape(c, 'M3 2.4L5.2 5V8.6L2.4 5z', W.shirt); return; }
    box(c, -7, 5.8, 14, 1.1, 0, W.stripe);
    if (back) { line(c, 'M0 7v4.4', 'rgba(0,0,0,0.25)', 0.5); return; }
    shape(c, 'M-2.4 2.4h4.8L1.6 11.4h-3.2z', W.shirt);
    shape(c, 'M-2.6 2.2L-.6 7L-2 11.4L-4.6 4.2z', W.lapel); shape(c, 'M2.6 2.2L.6 7L2 11.4L4.6 4.2z', W.lapel);
  }

  /** His headset: a band over the head, a cup on each ear, the microphone towards the mouth. */
  function headset(c, { side, back, mode, t }) {
    const cup = (x, y) => { box(c, x - 1.5, y - 2, 3, 4, 1.3, W.headset); box(c, x - 0.8, y - 1.2, 1.6, 2.4, 0.7, '#4a4e57'); };
    if (side) {
      line(c, 'M-4.4 5Q-4.8 -.6 .4 -.6Q3 -.4 3.6 1.4', W.headset, 0.9);
      cup(-3.8, 6.2);
      // The boom swings a little when he talks into it while typing.
      const s = mode === 'typing' ? Math.sin(t / 240) * 0.08 : 0;
      at(c, -3, 7.4, () => { line(c, 'M0 0Q3 3.4 7.2 3', W.headset, 0.5); oval(c, 7.4, 3, 0.7, 0.6, W.mic); }, { turn: s });
      return;
    }
    line(c, 'M-6.6 5Q-7 -.4 0 -.6Q7 -.4 6.6 5', W.headset, 0.9);
    cup(-6.8, 6.4); cup(6.8, 6.4);
    if (back) return;
    const s = mode === 'typing' ? Math.sin(t / 240) * 0.08 : 0;
    at(c, 6.4, 8, () => { line(c, 'M0 0Q-.4 3.4 -3.4 4', W.headset, 0.5); oval(c, -3.6, 4, 0.75, 0.6, W.mic); }, { turn: s });
  }

  /** An open-face race helmet, visor up, over the Goldfish's head; a white band on its race suit. */
  function helmet(c, { side, back }) {
    const shell = down(c, -12, -2, '#ffffff', W.helmetShade);
    c.fillStyle = shell;
    if (side) {
      c.fill(new Path2D('M-6 -3.6Q-6.6 -11.2 .2 -11.4Q5.2 -11.4 6.2 -7.8L4.8 -7.4Q2.4 -8.4 .4 -7.6Q-1.4 -6.6 -1.2 -3.2L-1.6 -1.4Q-5.4 -1.2 -6 -3.6z'));
      line(c, 'M-4.6 -10.2Q-1 -11.8 3.4 -10.6', W.stripe, 0.9);
      shape(c, 'M.8 -8Q3.6 -9.2 6.4 -7.8L6.8 -6.8Q3.6 -8 1.2 -7z', W.visor);
      line(c, 'M2 -8.2l2 -.2', W.visorShine, 0.35);
      line(c, 'M-1.2 -3.2Q.6 -.6 3 -.8', '#2b2233', 0.35);
      box(c, -3.5, 4, 7, 0.8, 0.3, W.band);
      return;
    }
    if (back) {
      c.fill(new Path2D('M-6.4 -3Q-6.8 -11.8 0 -11.8Q6.8 -11.8 6.4 -3Q6.2 -1 0 -.8Q-6.2 -1 -6.4 -3z'));
      line(c, 'M0 -11.6V-1.2', W.stripe, 1.1);
      box(c, -4.4, 4, 8.8, 0.8, 0.3, W.band);
      return;
    }
    c.fill(new Path2D('M-6.5 -2.4Q-7 -11.8 0 -11.9Q7 -11.8 6.5 -2.4L4.8 -2.6Q5.2 -7.6 0 -7.9Q-5.2 -7.6 -4.8 -2.6z'));
    line(c, 'M0 -11.7V-8.2', W.stripe, 1.1);
    // The visor, lifted up on the forehead.
    shape(c, 'M-5.4 -8.4Q0 -10.4 5.4 -8.4L5 -7.4Q0 -9.2 -5 -7.4z', W.visor);
    line(c, 'M-3.6 -8.7Q-2 -9.3 -.6 -9.4', W.visorShine, 0.4);
    oval(c, -5.6, -4.8, 0.6, 0.6, '#9aa0a8'); oval(c, 5.6, -4.8, 0.6, 0.6, '#9aa0a8');
    box(c, -4.4, 4, 8.8, 0.8, 0.3, W.band);
  }

  /** Willy's pit-crew vest: teal panels and a white stripe over his shirt. */
  function crewVest(c, { side, back }) {
    const wide = side ? 3.5 : 4.4;
    if (side || back) { c.fillStyle = down(c, -1, 7, W.capLight, W.cap); c.beginPath(); c.roundRect(-wide, -0.4, wide * 2, 7.4, 2.5); c.fill(); }
    else shape(c, 'M-4.4 2.2Q-4.4 -.4 -2.2 -.5L-.9 2.6V7.2H-4.4zM4.4 2.2Q4.4 -.4 2.2 -.5L.9 2.6V7.2H4.4z', '#24a09a');
    box(c, -wide, 3.4, wide * 2, 0.9, 0, '#eeeeea');
    box(c, -wide, 6.2, wide * 2, 1, [0, 0, 1, 1], W.capDark);
  }

  /** A team cap, the lollipop sign stuck on top: it flips stop / go and rocks; red while he sleeps or lies. */
  function lollipopCap(c, { t, asleep, fallen }) {
    const go = !asleep && !fallen && Math.floor(t / 1500) % 2 === 1;
    at(c, 0, -4.8, () => {
      line(c, 'M0 0V-4.8', W.stick, 0.9);
      oval(c, 0, -7.2, 2.9, 2.9, '#2b2233'); oval(c, 0, -7.2, 2.5, 2.5, go ? W.signGreen : W.signRed);
      box(c, -1.5, -7.7, 3, 1, 0.4, '#fdfdf8');
    }, { turn: asleep || fallen ? 0.12 : Math.sin(t / 500) * 0.12 });
    c.fillStyle = down(c, -5.6, 0, W.capLight, W.cap); c.fill(new Path2D('M-4.8 .3Q-5 -5.4 0 -5.6Q5 -5.4 4.8 .3z'));
    line(c, 'M0 -5.4V-.4', W.capDark, 0.4);
    box(c, -5.6, -0.6, 11.2, 1.5, 0.7, W.capDark);
    oval(c, 0, -5.5, 0.8, 0.5, W.capDark);
  }

  /** After a fall: a few wheel nuts rolling on the asphalt. */
  function fallenNuts(c, t) {
    for (const [dx, dy, s] of [[-14, 5, 0], [-8, 7, 1], [21, 7, 2]]) {
      at(c, dx, dy, () => { shape(c, 'M-1 -.6L0 -1.2L1 -.6V.6L0 1.2L-1 .6z', K.chrome); oval(c, 0, 0, 0.45, 0.45, '#6c737e'); }, { turn: t / 600 + s });
    }
  }

  V.addTheme('racing', {
    floor, wall, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: flag, glow: '40,110,140',
    wear: {
      goldfish: { over: helmet, hat: true },
      elephant: { body: teamJacket, head: headset, sleeve: '#17203a' },
      dunce: { body: crewVest, cap: lollipopCap, fallen: fallenNuts },
    },
  });
}());

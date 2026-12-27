// EGM Office theme pack: the « farwest » room (themes/farwest.js) drawn with smooth vector shapes: the dusty main street of a frontier town.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const W = {
    sun: '#fff1a8', sunEdge: '#f7c95c', moon: '#f4f1d0', star: '#e8ecff',
    mesa: '#c0643a', mesaShade: '#97482a', mesaFar: '#d98d5c', mesaTop: '#d4774a', ground: '#d6a86a',
    mesaNight: '#5a3a4a', mesaShadeNight: '#432b3c', mesaFarNight: '#463454', mesaTopNight: '#6a4656', groundNight: '#5e4a52',
    sand: '#d8b277', sandDark: '#c39a5e', rut: '#b98e55', tumble: '#a88a52',
    wood: '#8a5a34', woodLight: '#a8743f', woodDark: '#5e3b20', woodDeep: '#432816',
    cactus: '#4f8f4a', cactusDark: '#3a6e38', cactusLight: '#78b36a', flower: '#e86f8f', rock: '#9a8a78', rockLight: '#b5a794',
    hay: '#dcc06a', hayDark: '#b99a3f', hayLight: '#eed68a', twine: '#8a5a34',
    iron: '#4a4a52', ironLight: '#6e6e78', glassOff: '#56606a', glassLit: '#ffd77a', flame: '#ff9f2e', flameHot: '#fff3b0',
    hide: '#f2ede2', hideSpot: '#4a3426', hideSpot2: '#7a5236', hideEdge: '#c9bfae',
    trough: '#7a5232', troughDark: '#553620', water: '#74c7ec', waterLight: '#cfeffa',
    hat: '#7a4f2c', hatShade: '#5c3a1f', hatBand: '#2b1d12', cowHat: '#c79a5e', cowHatShade: '#a57a44', cowBand: '#6b4426',
    badge: '#f2c94c', badgeShine: '#fff1a8', badgeDark: '#c99a2a', red: '#c0392b', redDark: '#8f2a20', boot: '#5a3620', spur: '#d9d4c7', belt: '#3a2416', buckle: '#e0b45a',
    burro: '#9a8f86', burroDark: '#6f655e', burroLight: '#c9c0b6', muzzle: '#e2d9cc', hoof: '#3a302a', earIn: '#d9a0a8', eye: '#1c1720',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  // ------------------------------------------------------------------------------------ the room

  /** The saloon's swinging doors at the bottom edge, louvered, the dark room showing above and below. */
  function saloonDoors(c, h) {
    soft(c, 160, h - 4, 24, 6, '67,40,22', 0.35);
    box(c, 143, h - 13, 34, 14, [1.6, 1.6, 0, 0], W.woodDeep);
    box(c, 145, h - 11, 30, 12, [1, 1, 0, 0], '#1d140e');
    for (const flip of [false, true]) {
      at(c, 160, h - 11, () => {
        c.fillStyle = down(c, 0, 10, W.woodLight, W.wood);
        c.fill(new Path2D('M-13.6 2.6Q-7 -.6 -.6 1.4V9.6H-13.6z'));
        for (const y of [4, 5.8, 7.6]) box(c, -12.6, y, 11, 0.7, 0.3, W.woodDark);
        box(c, -13.6, 9, 13, 0.6, 0, W.woodDeep);
        box(c, -13.6, 2.6, 1, 7, 0, 'rgba(255,230,190,0.2)');
      }, { flip });
    }
    for (const x of [143.4, 175.4]) box(c, x, h - 8.6, 1.2, 2, 0.4, W.iron);
  }

  /** The dirt street: plain sand, very faint pebbles and tufts, two wagon ruts down to the saloon's doors. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#dcb87e', '#d3ab70'); c.fillRect(0, top, w, h - top);
    for (let i = 0; i < 22; i += 1) {
      const n = pick(i, 11);
      soft(c, (n * 5.7) % w, top + 6 + pick(11, i) % (h - top - 10), 12 + n % 10, 2.6 + n % 3, n % 2 ? '190,146,88' : '236,206,150', 0.28);
    }
    for (let i = 0; i < 46; i += 1) {
      const n = pick(i, 23);
      oval(c, n % w, top + 3 + pick(23, i) % (h - top - 5), 0.45 + (n % 3) * 0.15, 0.3, n % 2 ? 'rgba(156,122,76,0.45)' : 'rgba(240,214,160,0.6)');
    }
    // Wagon ruts, a little wavy, from the fence down to the doors.
    for (const [x, k] of [[151.5, 1], [168.5, -1]]) {
      c.strokeStyle = 'rgba(170,128,76,0.38)'; c.lineWidth = 3; c.lineCap = 'butt';
      c.beginPath(); c.moveTo(x, top);
      for (let y = top; y < h; y += 24) c.quadraticCurveTo(x + k * 1.1 * (y % 48 ? -1 : 1), y + 12, x, y + 24);
      c.stroke();
      c.strokeStyle = 'rgba(140,100,56,0.2)'; c.lineWidth = 0.6;
      c.beginPath(); c.moveTo(x + 1.3, top);
      for (let y = top; y < h; y += 24) c.quadraticCurveTo(x + 1.3 + k * 1.1 * (y % 48 ? -1 : 1), y + 12, x + 1.3, y + 24);
      c.stroke();
    }
    // A few dry tufts, away from the desks' lanes.
    for (const [tx, ty] of [[24, 70], [92, 132], [230, 80], [300, 128], [70, 170], [250, 170]]) {
      soft(c, tx + 2.5, ty + 2.4, 4, 1, '150,110,60', 0.4);
      line(c, `M${tx + 2.5} ${ty + 2.4}l-2.4 -2.6M${tx + 2.5} ${ty + 2.4}l-.6 -3.6M${tx + 2.5} ${ty + 2.4}l1 -3.2M${tx + 2.5} ${ty + 2.4}l2.6 -2.2`, W.tumble, 0.45);
    }
    // Shade of the fence on the dirt.
    c.fillStyle = down(c, top, top + 8, 'rgba(90,50,20,0.26)', 'rgba(90,50,20,0)'); c.fillRect(0, top, w, 8);
    saloonDoors(c, h);
  }

  /** A saguaro's silhouette on the horizon. */
  function farCactus(c, x, y, colour) {
    box(c, x - 1, y, 2, 10, 1, colour);
    line(c, `M${x - 1} ${y + 6.6}H${x - 3}V${y + 3}M${x + 1} ${y + 5.4}H${x + 3}V${y + 2}`, colour, 1);
  }

  /** The desert behind the fence: the sky in bands, sun or moon and stars, red mesas, saguaros, the fence. */
  function wall(c, w, height, night) {
    const g = c.createLinearGradient(0, 0, 0, 30);
    (night ? ['#141a3a', '#1c2048', '#3a2c50'] : ['#7fbfe3', '#a9d4e6', '#f1d9a6']).forEach((colour, i) => g.addColorStop(i / 2, colour));
    c.fillStyle = g; c.fillRect(0, 0, w, height);
    if (night) {
      for (let i = 0; i < 30; i += 1) { const r = 0.25 + (i % 3) * 0.1; oval(c, pick(i, 131) % w, 1 + pick(137, i) % 13, r, r, W.star); }
      soft(c, 265, 6, 10, 10, '255,244,200', 0.35); oval(c, 265, 6, 3, 3, W.moon); oval(c, 266.5, 5, 2.5, 2.5, '#161b3c');
    } else {
      soft(c, 265, 6, 14, 14, '255,230,140', 0.5); oval(c, 265, 6, 4.2, 4.2, W.sunEdge); oval(c, 265, 6, 3.4, 3.4, W.sun);
    }
    // Mesas: far pale ones, then nearer red ones, flat-topped, with a shaded side.
    const far = night ? W.mesaFarNight : W.mesaFar, near = night ? W.mesaNight : W.mesa;
    const shade = night ? W.mesaShadeNight : W.mesaShade, topc = night ? W.mesaTopNight : W.mesaTop;
    shape(c, 'M0 30V18.4H20L24.6 15H82L87 18.4H136V30z', far);
    shape(c, 'M184 30V19.4H230L236 16H284L290 19H320V30z', far);
    const mesa = (x0, top, x1, sx, left) => {
      shape(c, `M${x0 - 2} 30L${x0} ${top + 1}Q${x0} ${top} ${x0 + 1} ${top}H${x1 - 1}Q${x1} ${top} ${x1} ${top + 1}L${x1 + 2} 30z`, near);
      shape(c, left ? `M${x0 - 2} 30L${x0} ${top + 1}Q${x0} ${top} ${x0 + 1} ${top}H${sx}V30z` : `M${sx} ${top}H${x1 - 1}Q${x1} ${top} ${x1} ${top + 1}L${x1 + 2} 30H${sx}z`, shade);
      box(c, x0, top, x1 - x0, 1, 0.5, topc);
      line(c, `M${x0 + 3} ${top + 6}H${x1 - 5}M${x0 + 1} ${top + 10}H${x1 - 3}`, 'rgba(120,50,30,0.25)', 0.5);
    };
    mesa(8, 14, 54, 44, false); mesa(100, 17, 124, 118, false); mesa(196, 12, 226, 218, false); mesa(286, 16, 320, 291, true);
    shape(c, 'M190 30L192 22.6H196V30z', near);
    const cactus = night ? '#22303a' : W.cactusDark;
    farCactus(c, 73, 20, cactus); farCactus(c, 253, 19, cactus); farCactus(c, 133, 22, cactus);
    // The ground behind the fence, then the fence: posts and two rails.
    c.fillStyle = down(c, 28, height, night ? W.groundNight : W.ground, night ? '#54424a' : '#cc9c5e'); c.fillRect(0, 28, w, height - 28);
    for (const y of [31, 36]) { c.fillStyle = down(c, y, y + 2.4, W.woodLight, W.wood); c.beginPath(); c.roundRect(0, y, w, 2.4, 0.6); c.fill(); box(c, 0, y + 2.2, w, 0.6, 0, W.woodDark); }
    for (let x = 4; x < w; x += 18) {
      c.fillStyle = down(c, 29, height, W.wood, W.woodDark); c.beginPath(); c.roundRect(x, 28.6, 3, height - 28.6, [0.8, 0.8, 0, 0]); c.fill();
      box(c, x, 28.6, 3, 0.7, 0.4, W.woodLight); box(c, x + 2.2, 29.4, 0.8, height - 29.4, 0, 'rgba(67,40,22,0.6)');
      oval(c, x + 1.5, 32.2, 0.35, 0.35, W.iron); oval(c, x + 1.5, 37.2, 0.35, 0.35, W.iron);
    }
    box(c, 0, height - 1, w, 1, 0, W.woodDeep);
  }

  /** A cowhide in front of the Elephant's desk: white, brown patches, a ragged edge and four leg tabs. */
  function rug(c, x, y, w, h) {
    const hide = `M${x + 4} ${y}Q${x + w / 2} ${y + 2} ${x + w - 4} ${y}L${x + w + 3} ${y - 1}L${x + w + 1} ${y + 4}Q${x + w + 3} ${y + h / 2} ${x + w + 1} ${y + h - 4}L${x + w + 3} ${y + h + 1}L${x + w - 4} ${y + h}Q${x + w / 2} ${y + h - 2} ${x + 4} ${y + h}L${x - 3} ${y + h + 1}L${x - 1} ${y + h - 4}Q${x - 3} ${y + h / 2} ${x - 1} ${y + 4}L${x - 3} ${y - 1}z`;
    at(c, 0.6, 0.8, () => shape(c, hide, 'rgba(80,50,30,0.22)'));
    shape(c, hide, W.hideEdge);
    at(c, x + w / 2, y + h / 2, () => at(c, -x - w / 2, -y - h / 2, () => shape(c, hide, W.hide)), { scale: 0.93 });
    shape(c, `M${x + 6} ${y + 5}q4 -2 8 0q2 3 -1 5q1 3 -2 3q-3 1 -4 -2q-3 -2 -1 -6z`, W.hideSpot);
    shape(c, `M${x + 23} ${y + 13}q6 -2 11 0q2 3 -1 6q-4 2 -7 0q-4 0 -3 -3q-2 -2 0 -3z`, W.hideSpot2);
    shape(c, `M${x + 34} ${y + 3}q4 -1 6 1q1 3 -2 4q-3 1 -4 -1q-1 -2 0 -4z`, W.hideSpot);
    shape(c, `M${x + 12} ${y + 18}q4 -1 6 1q0 3 -3 3.4q-3 0 -3 -2z`, W.hideSpot2);
  }

  /** A wooden horse trough on two legs, water to the brim, a Goldfish swimming in it. */
  function aquarium(c, x, y, t) {
    shadow(c, x + 20, y + 22, 23, 2.6, 0.38);
    for (const lx of [x + 3, x + 34]) box(c, lx, y + 17, 3, 5, 0.6, W.troughDark);
    V.tank(c, x + 1, y - 1, t, { tall: 15, water: [W.water, '#4fa6cf'], sand: ['#3f8db0', '#3f8db0'], stones: ['#3f8db0', '#3f8db0'], weeds: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)'], shine: 0.8 });
    box(c, x + 2, y + 2.4, 36, 0.6, 0.3, W.waterLight);
    c.fillStyle = down(c, y + 6.4, y + 19, W.trough, W.troughDark); c.beginPath(); c.roundRect(x - 0.4, y + 6.4, 40.8, 12.8, [0.6, 0.6, 1.4, 1.4]); c.fill();
    for (const py of [y + 10.4, y + 14.6]) { box(c, x, py, 40, 0.6, 0, W.troughDark); box(c, x, py + 0.6, 40, 0.4, 0, 'rgba(255,220,170,0.15)'); }
    box(c, x, y + 6.6, 40, 0.7, 0.3, W.woodLight);
    for (const [px, py] of [[2.6, 8.6], [37.4, 8.6], [2.6, 16.8], [37.4, 16.8]]) { oval(c, x + px, y + py, 1, 1, W.iron); oval(c, x + px - 0.3, y + py - 0.3, 0.35, 0.35, W.ironLight); }
    for (const ex of [x - 0.6, x + 38.6]) { box(c, ex, y + 1.4, 2, 6.4, 0.6, W.troughDark); box(c, ex, y + 1.4, 2, 0.6, 0.3, W.wood); }
  }

  /** A lantern hanging from an iron hook on the fence; its glass takes the stage colour. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 33, light);
    at(c, x, 0, () => {
      line(c, 'M-3 27H0V29.6', W.iron, 0.7);
      oval(c, 0, 29.6, 1.3, 0.6, W.ironLight);
      shape(c, 'M-2.4 30.6L0 29.4L2.4 30.6z', W.iron);
      box(c, -1.8, 30.6, 3.6, 4.6, 0.5, light ? light.color : '#9a8f78');
      if (light) { c.globalAlpha = 0.6; oval(c, 0, 33, 1.2, 1.6, '#fffbe8'); c.globalAlpha = 1; }
      shape(c, 'M0 31.4Q.9 32.8 0 34.2Q-.9 32.8 0 31.4z', light ? W.flameHot : '#7a705c');
      box(c, -2.2, 30.4, 0.7, 5, 0.3, W.iron); box(c, 1.5, 30.4, 0.7, 5, 0.3, W.iron);
      box(c, -2.4, 35, 4.8, 1, 0.4, W.iron);
    });
  }

  /** A saguaro in the corner, on a few rocks, with a pink flower. */
  function plant(c, x, y, t) {
    shadow(c, x + 6, y + 19, 7, 1.8, 0.35);
    oval(c, x + 4, y + 18.4, 4, 2, W.rock); oval(c, x + 8.6, y + 18.8, 3.2, 1.6, W.rockLight); oval(c, x + 3.4, y + 17.6, 1.6, 0.6, 'rgba(255,255,255,0.2)');
    const arm = (d) => { line(c, d, W.cactusDark, 2.6); line(c, d, W.cactus, 1.7); };
    arm(`M${x + 5} ${y + 12}H${x + 1.4}Q${x + 1} ${y + 12} ${x + 1} ${y + 11}V${y + 6}`);
    arm(`M${x + 7} ${y + 9}H${x + 10.4}Q${x + 11} ${y + 9} ${x + 11} ${y + 8}V${y + 4}`);
    c.fillStyle = down(c, y, y + 18, W.cactusLight, W.cactus); c.beginPath(); c.roundRect(x + 4, y, 4, 18.4, [2, 2, 0.6, 0.6]); c.fill();
    box(c, x + 4, y + 1, 1, 17, 0.5, W.cactusDark);
    line(c, `M${x + 6.4} ${y + 2}V${y + 17}`, 'rgba(255,255,255,0.22)', 0.4);
    for (let i = 0; i < 6; i += 1) line(c, `M${x + 8} ${y + 2 + i * 2.6}l.7 -.3M${x + 4} ${y + 3 + i * 2.6}l-.7 -.3`, '#e8e2c8', 0.25);
    const open = 1 + Math.sin(t / 900 + x) * 0.06;
    at(c, x + 6, y - 0.6, () => { for (let a = 0; a < 5; a += 1) at(c, 0, 0, () => oval(c, 0, -0.8, 0.55, 0.9, W.flower), { turn: (a * TAU) / 5 }); oval(c, 0, 0, 0.5, 0.5, '#f7d36a'); }, { scale: open });
  }

  /** A hay bale, tied with twine, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.2);
    c.fillStyle = down(c, y - 15.6, y - 4, W.hayLight, W.hayDark); c.beginPath(); c.roundRect(x - 7.4, y - 15.6, 14.8, 11, 2); c.fill();
    for (let i = 0; i < 7; i += 1) line(c, `M${x - 6.4 + i * 2} ${y - 14.4 + (i % 2)}l1.2 .5`, 'rgba(255,240,190,0.7)', 0.35);
    for (let i = 0; i < 6; i += 1) line(c, `M${x - 6 + i * 2.2} ${y - 8.6 - (i % 2)}l1 -.4`, 'rgba(150,120,40,0.5)', 0.35);
    box(c, x - 7.4, y - 10.6, 14.8, 0.7, 0, 'rgba(160,130,50,0.45)');
    box(c, x - 3.4, y - 15.6, 0.9, 11, 0, W.twine); box(c, x + 2.4, y - 15.6, 0.9, 11, 0, W.twine);
    line(c, `M${x - 8} ${y - 12}l.8 .4M${x + 7.4} ${y - 9}l.9 -.3M${x - 2} ${y - 16}l.3 -.8`, W.hayLight, 0.35);
  }

  /** A plank table: an oil lamp on the right lit while the reviewer works, its flame flickering; a hand of cards, a note marked with the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 21, 4.4, 0.42);
    c.fillStyle = down(c, y + 2, y + 14, W.woodDark, W.woodDeep); c.beginPath(); c.roundRect(x - 15, y + 2, 30, 12, [0, 0, 1.6, 1.6]); c.fill();
    for (const k of [-1, 1]) box(c, x + k * 12.6 - 1.3, y + 4, 2.6, 10, 0.5, W.woodDeep);
    for (const by of [y + 6.4, y + 10]) box(c, x - 15, by, 30, 0.45, 0, 'rgba(30,16,6,0.5)');
    at(c, x, y, () => {
      box(c, -16, -2.6, 32, 8, 1.4, W.woodDark);
      c.fillStyle = down(c, -3.4, 4.2, W.woodLight, W.wood); c.beginPath(); c.roundRect(-16, -3.4, 32, 7.6, 1.4); c.fill();
      box(c, -15, -3, 30, 0.6, 0.3, 'rgba(255,225,180,0.35)');
      box(c, -16, -0.9, 32, 0.45, 0, W.woodDark); box(c, -16, 1.7, 32, 0.45, 0, W.woodDark);
      for (const [nx, ny] of [[-14.4, -2.2], [14.4, -2.2], [-14.4, 0.4], [14.4, 0.4], [-14.4, 3], [14.4, 3]]) oval(c, nx, ny, 0.32, 0.32, W.woodDeep);
      line(c, 'M-9 2.6q2 -.4 4 0M5 -1.8q2 .4 4 0', 'rgba(67,40,22,0.35)', 0.3);
      // A hand of cards, fanned near the front edge.
      for (const [dx, turn] of [[-1.6, -0.35], [0, 0], [1.6, 0.35]]) at(c, dx, 4.2, () => { box(c, -1.3, -3.4, 2.6, 3.6, 0.4, 'rgba(43,22,20,0.25)'); box(c, -1.4, -3.6, 2.6, 3.6, 0.4, '#fbf6ea'); }, { turn });
      oval(c, -1.9, 2.2, 0.4, 0.4, W.red); oval(c, 0, 1.6, 0.4, 0.4, '#2b2233'); oval(c, 1.9, 2.2, 0.4, 0.4, W.red);
    });
    at(c, x - 10.4, y, () => { box(c, -3.2, -2, 6.4, 5, 0.5, '#f6efdc'); box(c, -3.2, -2, 6.4, 1.3, 0.4, accent); box(c, -2.3, 0.3, 4.4, 0.4, 0.2, '#b9ab90'); box(c, -2.3, 1.4, 3.2, 0.4, 0.2, '#b9ab90'); }, { turn: -0.07 });
    // The oil lamp: iron base and frame, a glass chimney, a flame when lit.
    if (lit) soft(c, x + 8.5, y - 5, 11, 10, '255,207,106', 0.4);
    at(c, x + 8.5, y, () => {
      oval(c, 0, 0.6, 3.6, 1, W.iron); box(c, -2.6, -1.6, 5.2, 2, 0.8, W.iron); box(c, -2, -1.4, 4, 0.5, 0.25, W.ironLight);
      c.fillStyle = lit ? W.glassLit : W.glassOff; c.fill(new Path2D('M-1.4 -2Q-2.8 -5 -1.6 -7.6Q-1.2 -8.6 -1 -9.4H1Q1.2 -8.6 1.6 -7.6Q2.8 -5 1.4 -2z'));
      if (lit) {
        const flick = Math.sin(t / 160) * 0.5 + Math.sin(t / 57) * 0.2;
        at(c, 0, -3.4, () => { shape(c, 'M0 -3.4Q1.2 -1.4 .9 -.2Q.4 .6 0 .6Q-.4 .6 -.9 -.2Q-1.2 -1.4 0 -3.4z', W.flame); shape(c, 'M0 -2Q.6 -.8 .4 -.1Q0 .4 -.4 -.1Q-.6 -.8 0 -2z', W.flameHot); }, { scale: 1 + flick * 0.25, turn: flick * 0.12 });
      } else box(c, -0.3, -3.6, 0.6, 1.4, 0.2, '#3a3a40');
      shape(c, 'M-1.1 -7.4Q-1.8 -5 -1 -2.4h.4Q-1 -5 -.5 -7.4z', 'rgba(255,255,255,0.3)');
      box(c, -1.6, -10.2, 3.2, 1, 0.4, W.iron);
      c.strokeStyle = W.iron; c.lineWidth = 0.5; c.beginPath(); c.arc(0, -11.4, 1.1, Math.PI, 0); c.stroke();
    });
  }

  /** The report: a « wanted » poster nailed up, its red header and a portrait; read, it fades and curls. */
  function wantedPoster(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      const paper = read ? '#cfc8ba' : '#ecd5a0';
      box(c, -4.4, -4.4, 8.8, 8.8, 0.4, read ? '#8a847a' : '#5a3a22');
      box(c, -3.8, -3.8, 7.6, 7.6, 0.3, paper);
      box(c, -3.2, -3.2, 6.4, 1.4, 0.3, read ? '#9a948a' : '#b8342a');
      oval(c, 0, 0.8, 1.5, 1.6, read ? '#8a847a' : '#6b4426'); box(c, -2.2, 2.2, 4.4, 1.4, [1, 1, 0, 0], read ? '#8a847a' : '#6b4426');
      box(c, -2.4, 3, 4.8, 0.5, 0.2, read ? '#aaa397' : '#a8865a');
      oval(c, 0, -4.4, 0.6, 0.6, read ? '#8a847a' : '#8a8f9c');
      if (read) shape(c, 'M3.8 1.8V3.8H1.8z', '#b5aea2');
      else { box(c, -3.8, -3.8, 7.6, 0.6, 0.2, 'rgba(255,255,255,0.3)'); shape(c, 'M3.8 2.6V3.8H2.6z', 'rgba(120,80,40,0.35)'); }
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The sheriff's star, centred on (0, 0). */
  const STAR = (() => { let d = ''; for (let i = 0; i < 10; i += 1) { const r = i % 2 ? 0.8 : 1.9; const a = -Math.PI / 2 + (i * Math.PI) / 5; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`; } return `${d}z`; })();
  function star(c, x, y) {
    at(c, x, y, () => { at(c, 0.2, 0.3, () => shape(c, STAR, 'rgba(60,40,10,0.35)')); shape(c, STAR, W.badge); oval(c, 0, 0, 0.6, 0.6, W.badgeShine); line(c, 'M-.9 -.4l.6 -.5', 'rgba(255,255,255,0.6)', 0.3); });
  }

  /** The sheriff: the star on the chest, on the side away from the trunk. */
  function sheriffBody(c, { side, back }) {
    if (back) return;
    star(c, side ? -2.8 : -3.9, side ? 6.2 : 7.2);
  }

  /** The sheriff's wide-brimmed hat, its crown dented in the middle, a dark band. */
  function sheriffHat(c, { side }) {
    const k = side ? 0.9 : 1;
    at(c, 0, 0, () => {
      c.fillStyle = down(c, -1, 3, W.hat, W.hatShade); c.fill(new Path2D('M-10 -.6Q-8.8 1.8 0 1.8Q8.8 1.8 10 -.6Q10.2 2.8 0 3.2Q-10.2 2.8 -10 -.6z'));
      oval(c, 0, 1, 8.6, 1.5, W.hat);
      c.fillStyle = down(c, -6, 1, '#8c5c34', W.hat); c.fill(new Path2D('M-5 1Q-5.4 -3.4 -4 -5.4Q-2 -5 0 -4Q2 -5 4 -5.4Q5.4 -3.4 5 1z'));
      line(c, 'M0 -4V-.8', W.hatShade, 0.6);
      box(c, -5.1, -1, 10.2, 1.6, 0.4, W.hatBand);
      oval(c, -2.6, -4.2, 1.2, 0.4, 'rgba(255,230,190,0.25)', -0.2);
    }, { scale: k });
  }

  /** A cowhand: a pale cowboy hat over the tail fin, a red neckerchief, a belt, boots with spurs. */
  function cowhand(c, { side, back, seated, walking, t }) {
    if (!seated) {
      // Boots with a spur, over the shoes, following the legs.
      const s = walking ? Math.sin((t / 420) * TAU) : 0;
      for (const k of [-1, 1]) {
        const lift = side ? 0 : Math.max(0, s * k) * 2.4;
        at(c, side ? k * 0.5 : k * 2, 5.6, () => {
          box(c, -1.45, 1.6 - lift, 2.9, 2.6, 0.8, W.boot);
          oval(c, side ? 0.8 : k * 0.2, 4 - lift, 1.9, 1.05, W.boot);
          oval(c, side ? -1.3 : k * 1.5, 3.8 - lift, 0.55, 0.55, W.spur);
        }, { turn: side ? s * k * 0.8 : 0 });
      }
    }
    box(c, side ? -3.5 : -4.4, 4.4, side ? 7 : 8.8, 1, 0.3, W.belt);
    if (!back) box(c, side ? 1.6 : -1, 4.2, 2, 1.4, 0.3, W.buckle);
    // The neckerchief, knotted at the collar.
    if (side) { box(c, -3.2, -1, 6.4, 1.6, 0.8, W.red); shape(c, 'M2 .2L4 .4L2.6 2.4z', W.redDark); }
    else if (back) box(c, -4, -1, 8, 1.6, 0.8, W.red);
    else { box(c, -3.6, -1, 7.2, 1.6, 0.8, W.red); shape(c, 'M-1.6 .4H1.6L0 2.8z', W.redDark); oval(c, 0, 0.3, 0.7, 0.6, W.red); }
    // The cowboy hat.
    const cx = side ? 0.4 : 0;
    at(c, cx, -9.6, () => {
      c.fillStyle = down(c, -1, 2, W.cowHat, W.cowHatShade); c.fill(new Path2D(side ? 'M-7.4 -.8Q-6 1.4 0 1.4Q6 1.4 7.4 -.8Q7.6 2.2 0 2.4Q-7.6 2.2 -7.4 -.8z' : 'M-8 -1Q-7 1.4 0 1.4Q7 1.4 8 -1Q8.2 2.4 0 2.6Q-8.2 2.4 -8 -1z'));
      oval(c, 0, 0.8, side ? 6.6 : 7, 1.2, W.cowHat);
      c.fillStyle = down(c, -5, 1, '#d6ad74', W.cowHat); c.fill(new Path2D('M-3.8 .8Q-4.2 -2.8 -3 -4.4Q-1.5 -4 0 -3.2Q1.5 -4 3 -4.4Q4.2 -2.8 3.8 .8z'));
      line(c, 'M0 -3.2V-.6', W.cowHatShade, 0.5);
      box(c, -3.9, -1, 7.8, 1.3, 0.3, W.cowBand);
    });
  }

  // Willy as a little burro (drawn in his place), wearing his paper cone between his long ears.

  /** A long ear, its tip at the top, pink inside. */
  const longEar = (c, x, y, turn, inside) => at(c, x, y, () => { oval(c, 0, -2.8, 1.3, 3.4, W.burro); if (inside) oval(c, 0, -2.6, 0.6, 2.4, W.earIn); oval(c, 0, -5.6, 0.7, 0.9, W.burroDark); }, { turn });

  function burro(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) V.legs(c, walking || angry, t, side, W.burroDark);
      // The tail, on the side it walks away from, swishing.
      const swish = Math.sin(t / 300) * 0.25;
      if (side) at(c, -3.6, 3.6, () => { line(c, 'M0 0Q-2 .6 -2.4 3', W.burroDark, 0.8); oval(c, -2.5, 3.6, 0.8, 1.2, W.hoof); }, { turn: swish });
      else if (back) at(c, 0, 4.4, () => { line(c, 'M0 0V3.6', W.burroDark, 0.8); oval(c, 0, 4.2, 0.8, 1.1, W.hoof); }, { turn: swish });
      const arm = (k) => at(c, k * (side ? 0.6 : 3.9), 1.4, () => { box(c, -1.1, 0, 2.2, 4.4, 1.1, W.burroDark); oval(c, 0, 4.6, 1.15, 0.9, W.hoof); }, { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      const wide = side ? 3.6 : 4.4;
      c.fillStyle = down(c, -1, 8, '#aaa096', W.burro); c.beginPath(); c.roundRect(-wide, -0.8, wide * 2, 8.2, 2.8); c.fill();
      if (!back) oval(c, side ? 1 : 0, 4, side ? 2 : 2.8, 2.4, W.burroLight);
      if (side) arm(1); else { arm(-1); arm(1); }
      // The red neckerchief.
      box(c, -wide + 0.4, -0.9, wide * 2 - 0.8, 1.6, 0.8, W.red);
      if (side) shape(c, 'M1.6 .4L3.6 .6L2.2 2.6z', W.redDark); else if (!back) shape(c, 'M-1.4 .4H1.4L0 2.6z', W.redDark);
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        const tilt = asleep ? 0.2 : Math.sin(t / 500) * 0.06 + swing * 0.05;
        if (side) {
          longEar(c, -1.4, -6.4, -0.5 + tilt, false);
          oval(c, 0.2, -3.8, 3.8, 4, W.burro);
          line(c, 'M-2.6 -6.6Q-3.8 -4 -3.4 -.6', W.burroDark, 1);
          at(c, -0.4, -6.8, () => V.cap(c), { turn: tilt - 0.1, scale: 0.62 });
          longEar(c, 0.4, -6.6, -0.3 + tilt, true);
          oval(c, 3.6, -2.2, 2.8, 2.2, W.muzzle); oval(c, 5.4, -2.6, 0.5, 0.4, W.burroDark);
          if (asleep) line(c, 'M1.2 -4.6q.7 .7 1.4 0', W.eye, 0.55);
          else if (V.blinks(t, 9)) line(c, 'M1.2 -4.7h1.4', W.eye, 0.55);
          else { oval(c, 1.9, -4.8, 0.7, 0.9, W.eye); oval(c, 2.1, -5.1, 0.25, 0.25, '#fff'); }
          if (angry) line(c, 'M.8 -6.2L2.8 -5.6', W.burroDark, 0.6);
          line(c, angry ? 'M3.8 -.6q.8 -.6 1.6 0' : 'M3.8 -.9q.8 .5 1.6 0', '#6b5048', 0.4);
          return;
        }
        longEar(c, -2.4, -6.6, -0.32 + tilt, !back); longEar(c, 2.4, -6.6, 0.32 + tilt, !back);
        oval(c, 0, -3.8, 4.4, 4.4, W.burro);
        at(c, 0, -7.2, () => V.cap(c), { turn: tilt, scale: 0.62 });
        if (back) { line(c, 'M0 -7V-.4', W.burroDark, 1); return; }
        oval(c, -1.4, -6.4, 1.8, 0.7, 'rgba(255,255,255,0.2)', -0.2);
        oval(c, 0, -1.4, 3.2, 2.2, W.muzzle);
        oval(c, -1.2, -1.6, 0.45, 0.35, W.burroDark); oval(c, 1.2, -1.6, 0.45, 0.35, W.burroDark);
        if (asleep) line(c, 'M-2.8 -4.2q.8 .8 1.6 0M1.2 -4.2q.8 .8 1.6 0', W.eye, 0.55);
        else if (V.blinks(t, 9)) line(c, 'M-2.7 -4.3h1.5M1.2 -4.3h1.5', W.eye, 0.55);
        else for (const k of [-1, 1]) { oval(c, k * 1.9, -4.4, 0.75, 0.95, W.eye); oval(c, k * 1.9 + 0.25, -4.75, 0.26, 0.26, '#fff'); }
        line(c, angry ? 'M-.9 -.1q.9 -.7 1.8 0' : asleep ? 'M-.5 -.4h1' : 'M-.9 -.5q.9 .6 1.8 0', '#6b5048', 0.4);
        if (angry) line(c, 'M-3.2 -6.1L-1.1 -5.4M3.2 -6.1L1.1 -5.4', W.burroDark, 0.7);
        const cheek = angry ? 'rgba(232,84,72,0.7)' : 'rgba(240,150,150,0.4)';
        oval(c, -3, -2.6, 0.9, 0.55, cheek); oval(c, 3, -2.6, 0.9, 0.55, cheek);
      });
    }, { flip: dir === 'left' });
  }

  /** The burro on its back in the dust, legs kicking in the air, eyes crossed out, the paper cone rolled away, rocking. */
  function burroFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      soft(c, 0, 3.6, 13, 2.4, '214,180,120', 0.6);
      at(c, -8, 1, () => { line(c, 'M0 0Q-2 .4 -3 2', W.burroDark, 0.8); oval(c, -3.2, 2.4, 1.1, 0.8, W.hoof); }, { turn: Math.sin(t / 250) * 0.2 });
      const kick = Math.sin(t / 115);
      for (const [lx, k] of [[-5.6, 1], [-1.4, -1]]) at(c, lx, -2.6, () => { box(c, -1, -4.6, 2, 4.8, 1, W.burroDark); oval(c, 0, -4.6, 1.1, 0.8, W.hoof); }, { turn: k * kick * 0.25 });
      c.fillStyle = down(c, -4, 4, '#aaa096', W.burro); c.beginPath(); c.roundRect(-8, -3.6, 10, 7.2, 3); c.fill();
      oval(c, -3, 0.4, 3.4, 2, W.burroLight);
      box(c, 1, -3.4, 1.6, 6.8, 0.8, W.red);
      // The ears flat on the ground, beyond the head.
      for (const k of [-1, 1]) at(c, 8.4, k * 2.4, () => { oval(c, 3, 0, 3.2, 1.2, W.burro); oval(c, 3, 0, 2.2, 0.55, W.earIn); }, { turn: k * 0.35 });
      oval(c, 5.6, 0, 3.8, 4, W.burro);
      oval(c, 3.4, 0, 2.2, 3, W.muzzle); oval(c, 2.2, -1, 0.4, 0.45, W.burroDark); oval(c, 2.2, 1, 0.4, 0.45, W.burroDark);
      line(c, 'M5.4 -2.6l1.4 1.4M6.8 -2.6l-1.4 1.4M5.4 1.2l1.4 1.4M6.8 1.2l-1.4 1.4', W.eye, 0.5);
      at(c, 17, 3.6, () => V.cap(c), { turn: 1.45 + Math.sin(t / 200) * 0.12, scale: 0.6 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('farwest', {
    floor, wall, rug, aquarium, plant, lamp, lamps: [60, 120, 200, 262], chair, desk, envelope: wantedPoster, glow: '120,90,60',
    wear: {
      elephant: { body: sheriffBody, head: sheriffHat },
      goldfish: { over: cowhand, hat: true },
      dunce: { draw: burro, drawFallen: burroFallen },
    },
  });
}());

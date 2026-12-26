// EGM Office theme pack: the « space » room (themes/space.js) drawn with smooth vector shapes: consoles on the deck of a spaceship, portholes on space.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    hull: '#5a6478', hullLight: '#6a7489', hullTop: '#3a4152', seam: '#454d5f', rivet: '#8a93a6', frame: '#2a2f3c', space: '#0b0e24',
    star: '#e8ecff', planet: '#d98a4e', planetShade: '#a8603a', ring: '#e8cf9a', guide: '#4fd6e8', guideDim: '#2f7f8f', hazard: '#e8c23a',
    console: '#3b4252', consoleTop: '#566075', consoleEdge: '#262b36', holo: '#59e3f0', holoLight: '#b8f6fb', holoOff: '#1d2a38',
    seat: '#2e3444', seatLight: '#454d62', pod: '#bfe9f2', led: ['#5fe08a', '#e5484d', '#f5b83d', '#59e3f0'],
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  /** Deck plates, almost plain with faint joints; a darker aisle with guide lights to the airlock. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#6c7486', '#626a7c'); c.fillRect(0, top, w, h - top);
    for (let y = top, row = 0; y < h; y += 16, row += 1) {
      for (let x = 0, col = 0; x < w; x += 16, col += 1) {
        if ((row + col) % 2) { c.fillStyle = 'rgba(255,255,255,0.025)'; c.fillRect(x, y, 16, 16); }
        for (const [dx, dy] of [[2.2, 2.2], [13.8, 2.2], [2.2, 13.8], [13.8, 13.8]]) oval(c, x + dx, y + dy, 0.35, 0.35, 'rgba(150,160,180,0.35)');
      }
      c.fillStyle = 'rgba(40,46,60,0.28)'; c.fillRect(0, y + 15.6, w, 0.4);
    }
    for (let x = 15.6; x < w; x += 16) { c.fillStyle = 'rgba(40,46,60,0.28)'; c.fillRect(x, top, 0.4, h - top); }
    c.fillStyle = down(c, top, top + 9, 'rgba(10,12,30,0.36)', 'rgba(10,12,30,0)'); c.fillRect(0, top, w, 9);
    // The aisle and its guide lights.
    box(c, 147, top + 38, 26, h - top - 38, 1, '#4c5466'); box(c, 148, top + 38, 24, h - top - 38, 0.8, '#5d6577');
    for (let y = top + 40; y < h - 10; y += 6) for (const x of [150, 170]) { soft(c, x, y + 1.5, 2.6, 2.6, '79,214,232', 0.35); box(c, x - 0.8, y, 1.6, 3, 0.8, K.guide); }
    // The airlock door at the bottom edge, under hazard stripes.
    box(c, 145, h - 15, 30, 16, 1.6, K.frame);
    c.save(); c.beginPath(); c.rect(145, h - 15, 30, 2.6); c.clip();
    c.fillStyle = K.hazard; c.fillRect(145, h - 15, 30, 2.6);
    c.fillStyle = '#2a2f3c'; for (let x = 141; x < 178; x += 4) { c.beginPath(); c.moveTo(x, h - 12.4); c.lineTo(x + 2, h - 12.4); c.lineTo(x + 4.6, h - 15); c.lineTo(x + 2.6, h - 15); c.fill(); }
    c.restore();
    c.fillStyle = down(c, h - 12, h, '#68728a', '#4d5568'); c.fillRect(147.4, h - 12, 25.2, 12);
    box(c, 159.6, h - 12, 0.8, 12, 0, K.consoleEdge);
    box(c, 150, h - 9, 7, 0.8, 0.4, K.seam); box(c, 163, h - 9, 7, 0.8, 0.4, K.seam);
    box(c, 147.4, h - 12, 25.2, 0.7, 0, 'rgba(255,255,255,0.2)');
    soft(c, 173.6, h - 10, 2, 2, '95,224,138', 0.6); oval(c, 173.6, h - 10, 0.6, 0.6, K.led[0]);
  }

  /** A round-cornered porthole on space: stars, and a ringed planet or a nebula. */
  function porthole(c, x, night) {
    box(c, x - 2.4, 6.4, 32.8, 24, 5, K.frame);
    box(c, x - 1.4, 7.4, 30.8, 22, 4.4, '#3c4354');
    c.save();
    c.beginPath(); c.roundRect(x, 9, 28, 19, 3.6); c.clip();
    c.fillStyle = down(c, 9, 28, '#070a1c', '#121638'); c.fillRect(x, 9, 28, 19);
    if (x === 228) { soft(c, x + 11, 16, 11, 6, '120,80,180', 0.6); soft(c, x + 16, 20, 9, 5, '200,90,160', 0.35); }
    for (let i = 0; i < 9; i += 1) oval(c, x + 1 + pick(x, i) % 26, 10 + pick(i, x) % 17, 0.3 + (i % 3) * 0.1, 0.3 + (i % 3) * 0.1, K.star);
    if (x === 76) {
      c.strokeStyle = K.ring; c.lineWidth = 0.8; c.beginPath(); c.ellipse(x + 14, 18.4, 8.6, 1.8, -0.15, Math.PI, TAU); c.stroke();
      const g = c.createRadialGradient(x + 12.4, 16.4, 0.5, x + 14, 18, 5); g.addColorStop(0, '#f0a86a'); g.addColorStop(0.7, K.planet); g.addColorStop(1, K.planetShade);
      c.fillStyle = g; c.beginPath(); c.arc(x + 14, 18, 4.4, 0, TAU); c.fill();
      box(c, x + 10, 17, 8, 0.6, 0.3, 'rgba(160,90,50,0.45)');
      c.strokeStyle = K.ring; c.beginPath(); c.ellipse(x + 14, 18.4, 8.6, 1.8, -0.15, 0, Math.PI); c.stroke();
    }
    shape(c, `M${x + 3} 9h5l-8 19h-5z`, night ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)');
    c.restore();
    for (const [dx, dy] of [[-0.6, 8.4], [28.6, 8.4], [-0.6, 28.4], [28.6, 28.4]]) oval(c, x + dx, dy, 0.6, 0.6, K.rivet);
  }

  /** The hull: panels, seams and rivets, portholes, status lights along the bottom. */
  function wall(c, w, height, night) {
    c.fillStyle = down(c, 0, height, '#5e687c', '#535c70'); c.fillRect(0, 0, w, height);
    c.fillStyle = down(c, 0, 6, K.hullTop, '#434b5e'); c.fillRect(0, 0, w, 6);
    box(c, 0, 5.6, w, 0.6, 0, 'rgba(255,255,255,0.12)');
    for (let x = 0; x < w; x += 32) {
      box(c, x, 6, 0.8, height - 9, 0, K.seam); box(c, x + 0.8, 6, 0.4, height - 9, 0, 'rgba(255,255,255,0.08)');
      oval(c, x + 3.4, 8.6, 0.55, 0.55, K.rivet); oval(c, x + 3.4, height - 6.4, 0.55, 0.55, K.rivet);
    }
    for (const x of [24, 76, 228, 280]) porthole(c, x, night);
    c.fillStyle = down(c, height - 3.4, height, '#2f3542', '#20242e'); c.fillRect(0, height - 3.4, w, 3.4);
    for (let x = 6; x < w; x += 22) {
      const colour = K.led[pick(x, 41) % 4];
      const rgb = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16)).join(',');
      soft(c, x + 1, height - 1.6, night ? 4 : 2.6, night ? 2.4 : 1.6, rgb, night ? 0.7 : 0.45);
      box(c, x, height - 2.1, 2, 1, 0.5, colour);
    }
  }

  /** Cold light from the portholes on the deck. */
  function sun(c) {
    for (const x of [24, 76, 228, 280]) shape(c, `M${x + 2} 42h24l-10 26h-26z`, 'rgba(190,220,255,0.08)');
  }

  /** The teleport pad in front of the lead desk. */
  function rug(c, x, y, w, h) {
    box(c, x - 9.4, y - 0.4, w + 20, h + 6, 4, 'rgba(10,12,30,0.3)');
    box(c, x - 10, y - 1, w + 20, h + 6, 4, K.frame);
    c.fillStyle = down(c, y, y + h + 4, '#444b5d', K.console); c.beginPath(); c.roundRect(x - 8, y + 1, w + 16, h + 2, 3); c.fill();
    const cx = x + w / 2; const cy = y + h / 2 + 2;
    soft(c, cx, cy, 20, 10, '79,214,232', 0.35);
    oval(c, cx, cy, 14, 7, K.guideDim); oval(c, cx, cy, 12.4, 6, K.consoleEdge);
    c.strokeStyle = 'rgba(79,214,232,0.6)'; c.lineWidth = 0.5;
    for (const r of [4, 8]) { c.beginPath(); c.ellipse(cx, cy, r * 1.5, r * 0.7, 0, 0, TAU); c.stroke(); }
    for (let i = 0; i < 8; i += 1) { const a = (i * TAU) / 8; oval(c, cx + Math.cos(a) * 13.2, cy + Math.sin(a) * 6.5, 0.6, 0.4, K.holoLight); }
    for (let i = x - 4; i < x + w + 6; i += 6) { box(c, i, y - 0.4, 2.2, 0.8, 0.4, K.guide); box(c, i, y + h + 4.2, 2.2, 0.8, 0.4, K.guide); }
  }

  /** The goldfish's tank, lit from inside, a scan line going down, lights running under it. */
  function aquarium(c, x, y, t) {
    soft(c, x + 20, y + 10, 30, 18, '63,168,216', 0.22);
    box(c, x - 2.6, y - 2.6, 45.2, 27, 2.6, K.frame); box(c, x - 1.6, y - 1.6, 43.2, 22.6, 1.6, '#3a4152');
    V.tank(c, x, y, t, { tall: 20, water: ['#9ae0f5', '#2f8fc8'], sand: ['#5a6478', '#4a5366'], stones: ['#2a2f3c', '#3b4252'], weeds: ['#3f8f5a', '#5fbf7a'], shine: 0.9 });
    c.globalAlpha = 0.4;
    box(c, x, y + 1 + ((t / 90) % 18), 40, 0.6, 0, K.holoLight);
    c.globalAlpha = 1;
    // A vent breathing bubbles on the right.
    box(c, x + 32.6, y + 16.4, 3.4, 2.6, 0.6, K.frame);
    for (let i = 0; i < 3; i += 1) { const k = ((t / 1200) + i / 3) % 1; oval(c, x + 34.3 + Math.sin(k * 8 + i) * 0.6, y + 16 - k * 14, 0.5, 0.5, 'rgba(220,250,255,0.85)'); }
    box(c, x - 2.6, y + 20.4, 45.2, 4, 1, K.console); box(c, x - 2.6, y + 20.4, 45.2, 0.6, 0.3, K.consoleTop);
    for (let i = 0; i < 5; i += 1) {
      const colour = K.led[(i + Math.floor(t / 500)) % 4];
      box(c, x + 5.4 + i * 7, y + 21.8, 2.2, 1, 0.5, colour);
    }
  }

  /** A neon tube under the ceiling rail; it takes the colour of the stage. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 33, light);
    box(c, x - 5.6, 29.6, 11.2, 2.4, 0.8, K.frame); box(c, x - 5.6, 29.6, 11.2, 0.6, 0.3, '#454d5f');
    box(c, x - 4.6, 32, 9.2, 2, 1, light ? '#f4fbff' : '#5a7f8f');
    if (light) { c.globalAlpha = 0.6; box(c, x - 4.6, 32, 9.2, 2, 1, light.color); c.globalAlpha = 1; }
    box(c, x - 3.6, 32.3, 7.2, 0.5, 0.25, 'rgba(255,255,255,0.45)');
  }

  /** A hydroponic pod: a plant under a glass dome, on a little console. */
  function plant(c, x, y, t) {
    shadow(c, x + 6, y + 17, 7.6, 2, 0.35);
    c.fillStyle = down(c, y + 12.6, y + 17.4, K.consoleTop, K.console); c.beginPath(); c.roundRect(x + 0.6, y + 12.6, 10.8, 4.8, 1); c.fill();
    box(c, x + 0.6, y + 12.6, 10.8, 0.6, 0.3, 'rgba(255,255,255,0.2)');
    const on = Math.floor(t / 900 + x) % 3 !== 0;
    oval(c, x + 6, y + 15.4, 0.6, 0.6, on ? K.led[0] : '#2f6a44');
    c.fillStyle = down(c, y + 1, y + 13, 'rgba(160,230,200,0.75)', 'rgba(110,190,160,0.85)');
    c.beginPath(); c.moveTo(x + 1.8, y + 12.8); c.lineTo(x + 1.8, y + 5); c.quadraticCurveTo(x + 1.8, y + 0.8, x + 6, y + 0.8); c.quadraticCurveTo(x + 10.2, y + 0.8, x + 10.2, y + 5); c.lineTo(x + 10.2, y + 12.8); c.fill();
    const sway = Math.sin(t / 1300 + x) * 0.06;
    at(c, x + 6, y + 12.6, () => {
      line(c, 'M0 0V-8', '#2f7d41', 0.7);
      for (const [dy, k, tone] of [[-3, -1, '#2f7d41'], [-5, 1, '#4aa85a'], [-7.4, -1, '#5cbf6b']]) at(c, 0, dy, () => oval(c, 1.4, 0, 1.6, 0.8, tone, -0.4), { flip: k < 0 });
      oval(c, 0, -8.4, 0.9, 1.3, '#5cbf6b');
    }, { turn: sway });
    c.strokeStyle = K.pod; c.lineWidth = 0.6;
    c.beginPath(); c.moveTo(x + 1.8, y + 12.8); c.lineTo(x + 1.8, y + 5); c.quadraticCurveTo(x + 1.8, y + 0.8, x + 6, y + 0.8); c.quadraticCurveTo(x + 10.2, y + 0.8, x + 10.2, y + 5); c.lineTo(x + 10.2, y + 12.8); c.stroke();
    box(c, x + 2.8, y + 3, 0.8, 5, 0.4, 'rgba(255,255,255,0.6)');
  }

  /** The pilot seat with a headrest and cyan trim. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.3);
    box(c, x - 3.4, y - 19, 6.8, 3.4, 1.4, K.seat);
    c.fillStyle = down(c, y - 17, y - 2, K.seatLight, K.seat); c.beginPath(); c.roundRect(x - 7, y - 16.6, 14, 15.4, 3.4); c.fill();
    box(c, x - 6.6, y - 15.6, 0.8, 13, 0.4, K.guide); box(c, x + 5.8, y - 15.6, 0.8, 13, 0.4, K.guide);
    box(c, x - 4.4, y - 15.4, 8.8, 0.6, 0.3, 'rgba(255,255,255,0.14)');
    for (let i = 0; i < 3; i += 1) box(c, x - 4, y - 12 + i * 3, 8, 0.4, 0.2, 'rgba(0,0,0,0.2)');
  }

  /** A console: a hologram lights up while someone works; a datapad marked with the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.45);
    c.fillStyle = down(c, y + 2, y + 14, K.console, K.consoleEdge); c.beginPath(); c.roundRect(x - 15, y + 2, 30, 12, [0, 0, 2.4, 2.4]); c.fill();
    box(c, x - 12.6, y + 6.4, 25.2, 4.6, 1, 'rgba(0,0,0,0.18)');
    for (let i = 0; i < 6; i += 1) box(c, x - 11 + i * 4.2, y + 8.2, 2.2, 0.6, 0.3, i % 2 ? 'rgba(79,214,232,0.5)' : 'rgba(255,255,255,0.15)');
    box(c, x - 16, y - 2.6, 32, 8, 2.4, K.consoleEdge);
    c.fillStyle = down(c, y - 3.4, y + 4.2, '#65708a', K.consoleTop); c.beginPath(); c.roundRect(x - 16, y - 3.4, 32, 7.6, 2.4); c.fill();
    box(c, x - 15, y - 3.1, 30, 0.6, 0.3, K.guideDim);
    // The control panel, where the hands rest.
    box(c, x - 5.4, y + 0.4, 10.8, 3, 0.8, K.console);
    for (let i = 0; i < 4; i += 1) {
      const on = !lit || Math.floor(t / 400 + i * 1.7) % 3 !== 0;
      oval(c, x - 3.4 + i * 2.2, y + 1.9, 0.5, 0.5, on ? K.led[i] : '#3a4152');
    }
    // The datapad with the lens colour.
    at(c, x - 10.8, y + 0.2, () => {
      box(c, -3.3, -2.1, 6.8, 5.2, 0.8, 'rgba(0,0,0,0.3)'); box(c, -3.4, -2.4, 6.8, 5.2, 0.8, K.frame);
      box(c, -2.6, -1.2, 5.2, 3.4, 0.4, lit ? K.holo : K.holoOff);
      if (lit) { box(c, -2, -0.6, 3, 0.4, 0.2, K.frame); box(c, -2, 0.4, 2, 0.4, 0.2, K.frame); }
      box(c, -3.4, -2.4, 6.8, 1, [0.8, 0.8, 0, 0], accent);
    }, { turn: -0.07 });
    // The hologram above its projector.
    const hx = x + 9.6;
    box(c, hx - 3.4, y - 1.6, 6.8, 1.8, 0.6, K.frame); oval(c, hx, y - 1.6, 2.4, 0.5, lit ? K.holoLight : '#2f3a48');
    if (lit) {
      soft(c, hx, y - 5.6, 10, 8, '89,227,240', 0.35);
      c.globalAlpha = 0.7;
      c.fillStyle = down(c, y - 10, y - 1.6, Math.floor(t / 300) % 2 ? K.holo : K.holoLight, 'rgba(89,227,240,0.2)');
      c.beginPath(); c.moveTo(hx - 2.2, y - 1.8); c.lineTo(hx - 5.6, y - 10); c.lineTo(hx + 5.6, y - 10); c.lineTo(hx + 2.2, y - 1.8); c.fill();
      c.globalAlpha = 1;
      box(c, hx - 4.6, y - 9.4 + ((t / 150) % 6), 9.2, 0.4, 0.2, '#ffffff');
      box(c, hx - 3.6, y - 8.2, 4.4, 0.6, 0.3, K.frame); box(c, hx - 3.6, y - 6.6, 3, 0.6, 0.3, K.frame);
      c.strokeStyle = K.frame; c.lineWidth = 0.45; c.beginPath(); c.arc(hx + 2.4, y - 6.6, 1.3, 0, TAU); c.stroke();
    }
  }

  /** The report: a data pad, its screen pulsing and a light blinking; read, the screen shows text. */
  function dataPad(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      box(c, -5, -3.4, 10, 6.8, 1.2, '#1d2330'); box(c, -5, -3.4, 10, 0.8, [1.2, 1.2, 0, 0], '#3a4152');
      if (read) {
        box(c, -3.8, -2.2, 7.6, 4.4, 0.6, '#4a5a6a');
        for (const [ly, wide] of [[-1.4, 6], [-0.2, 4.4], [1, 5.4]]) box(c, -3.2, ly, wide, 0.5, 0.25, '#9fb0c0');
        return;
      }
      const on = Math.floor(t / 400) % 2;
      box(c, -3.8, -2.2, 7.6, 4.4, 0.6, '#0f1830');
      soft(c, 0, 0, 4, 2.6, '95,224,255', on ? 0.5 : 0.2);
      box(c, -2, -0.4, 4, 0.9, 0.45, on ? '#5fe0ff' : '#2a8fb0');
      oval(c, 3.8, 2.6, 0.55, 0.55, on ? '#ff5f6d' : '#8a2f3a');
    });
  }

  // ------------------------------------------------------------------------------- the costumes
  const A = { helmet: '#2a2d3a', helmetLight: '#4a5066', visor: '#38e0ff', visorDim: '#1f6f80', suit: '#e8ecf2', suitShade: '#c3c9d3', boot: '#5a6478',
    glass: 'rgba(207,239,255,0.18)', glassEdge: '#9fd3e8', bot: '#d9dde3', botShade: '#a9b0bb', botLight: '#f2f4f7', orange: '#f08a24', screen: '#1d2330', tread: '#3a3f4a', treadLight: '#6b7280' };

  /** The commander's uniform on the Elephant: a white suit with a collar ring and a badge. */
  function uniform(c, { side, back }) {
    c.save();
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.5, 4.2); else c.roundRect(-7, 2.4, 14, 9.1, 4);
    c.clip();
    c.fillStyle = down(c, 2, 12, A.suit, A.suitShade); c.fillRect(-8, 1, 16, 12);
    box(c, -8, 8, 16, 1.2, 0, A.boot);
    if (!side && !back) { box(c, -0.6, 2, 1.2, 6, 0, A.suitShade); box(c, 2.2, 4.4, 2.6, 2, 0.5, '#5a6478'); oval(c, 3.5, 5.4, 0.6, 0.6, K.led[0]); }
    if (side) box(c, 1.4, 4.4, 2.4, 2, 0.5, '#5a6478');
    if (back) box(c, -3, 3, 6, 4.4, 1, A.suitShade);
    c.restore();
    box(c, side ? -5 : -6, side ? 2 : 2.4, side ? 9.6 : 12, 1.2, 0.6, A.helmetLight);
  }

  /** The commander's helmet: a dark dome, a visor over the eyes (dim when it sleeps), a blinking antenna. */
  function helmet(c, { side, back, mode, t }) {
    const blink = Math.floor(t / 600) % 2;
    at(c, side ? -1.6 : 3.6, -2, () => { line(c, 'M0 0V-4', A.helmetLight, 0.6); soft(c, 0, -4.4, 1.8, 1.8, '255,90,90', blink ? 0.6 : 0); oval(c, 0, -4.4, 0.7, 0.7, blink ? '#ff5a5a' : '#6b1f1f'); });
    c.fillStyle = down(c, -2, 6, A.helmetLight, A.helmet);
    if (side) {
      c.beginPath(); c.moveTo(-6.4, 6.4); c.lineTo(-6.4, 3); c.quadraticCurveTo(-6, -0.8, 0, -0.8); c.quadraticCurveTo(5.6, -0.8, 6.6, 3.4); c.lineTo(6.6, 4.4); c.lineTo(-3, 4.4); c.lineTo(-3, 6.4); c.fill();
      c.globalAlpha = 0.7; box(c, 1.4, 3.6, 4.6, 2.4, 1, mode === 'sleep' ? A.visorDim : A.visor); c.globalAlpha = 1;
      box(c, 2, 3.9, 2, 0.5, 0.25, 'rgba(255,255,255,0.6)');
      return;
    }
    c.beginPath(); c.moveTo(-7, 7); c.lineTo(-7, 3); c.quadraticCurveTo(-6.6, -0.8, 0, -0.8); c.quadraticCurveTo(6.6, -0.8, 7, 3); c.lineTo(7, 7); c.lineTo(5, 7); c.lineTo(5, 3.6); c.lineTo(-5, 3.6); c.lineTo(-5, 7); c.fill();
    oval(c, -2.4, 0.8, 2.2, 0.6, 'rgba(255,255,255,0.25)', -0.2);
    if (back) return;
    c.globalAlpha = 0.6; box(c, -4.8, 3.8, 9.6, 2.4, 1.2, mode === 'sleep' ? A.visorDim : A.visor); c.globalAlpha = 1;
    box(c, -4, 4.1, 3, 0.5, 0.25, 'rgba(255,255,255,0.6)');
  }

  /** A goldfish spacefarer: a glass fishbowl helmet with its ring, a chest unit and white boots. */
  function spacesuit(c, { side, back, seated, walking, t }) {
    // White boot tops on the legs, lifted with them (as V.legs moves them).
    const s = walking ? Math.sin((t / 420) * TAU) : 0;
    if (!seated && !side) for (const k of [-1, 1]) box(c, k * 2 - 1.4, 7.4 - Math.max(0, s * k) * 2.4, 2.8, 1.3, 0.5, A.suit);
    if (!back) { box(c, side ? 0.4 : -1.6, 2.4, 3.2, 2.2, 0.6, A.suitShade); oval(c, side ? 1.2 : -0.6, 3.5, 0.45, 0.45, K.led[0]); oval(c, side ? 2.6 : 0.8, 3.5, 0.45, 0.45, K.led[2]); }
    box(c, side ? -4 : -5, -1.4, side ? 8 : 10, 1.6, 0.8, A.suitShade);
    // The bowl.
    const cx = side ? 0.2 : 0;
    c.fillStyle = A.glass; c.beginPath(); c.arc(cx, -6.6, 7.4, 0, TAU); c.fill();
    c.strokeStyle = A.glassEdge; c.lineWidth = 0.7; c.beginPath(); c.arc(cx, -6.6, 7.4, Math.PI * 0.78, Math.PI * 0.22 + TAU); c.stroke();
    line(c, side ? 'M-3.6 -11.4q-1.6 1.4 -1.8 3.6' : 'M-4.4 -10.6q-1.4 1.4 -1.6 3.4', 'rgba(255,255,255,0.85)', 0.8);
    oval(c, cx + 3.6, -11.6, 0.8, 0.5, 'rgba(255,255,255,0.7)', 0.5);
  }

  // ---------------------------------------------------------------- the robot, in place of Willy

  /** A little maintenance robot on treads, a cone antenna for its dunce cap; same moves as Willy. */
  function robot(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const shake = angry ? Math.sin(t / 50) * 0.5 : 0;
    const nod = asleep ? 0.6 + Math.sin(t / 1000) * 0.4 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x + shake, y - Math.abs(swing) * 0.4, () => {
      // Treads, their studs rolling while it moves (or stamps).
      if (!seated) {
        const wide = side ? 4.6 : 5.4;
        box(c, -wide, 7, wide * 2, 3.4, 1.6, A.tread);
        const roll = ((t / (angry ? 60 : 120)) % 3) * (walking || angry ? 1 : 0);
        for (let k = roll; k < wide * 2 - 1; k += 3) oval(c, -wide + 1 + k, 8.7, 0.6, 0.6, A.treadLight);
        box(c, -wide, 7, wide * 2, 0.7, 0.4, 'rgba(255,255,255,0.15)');
      }
      const arm = (k) => at(c, k * (side ? 0.4 : 4.6), 1.4, () => { box(c, -0.9, 0, 1.8, 3.6, 0.8, A.botShade); line(c, 'M-.8 3.8l-.4 1M.8 3.8l.4 1', A.treadLight, 0.6); },
        { turn: angry ? -k * (0.9 + Math.sin(t / 60 + k) * 0.3) : party ? -k * 2.6 : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.12 + swing * 0.2 });
      if (side) arm(-1);
      const wide = side ? 3.6 : 4.4;
      c.fillStyle = down(c, -1, 7.4, A.botLight, A.botShade); c.beginPath(); c.roundRect(-wide, -1, wide * 2, 8.4, 1.6); c.fill();
      if (back) { box(c, -3, 1, 6, 0.6, 0.3, A.botShade); box(c, -3, 3, 6, 0.6, 0.3, A.botShade); box(c, -3, 5, 6, 0.6, 0.3, A.botShade); }
      else {
        box(c, side ? -0.4 : -2, 0.8, side ? 3.2 : 4, 2.2, 0.5, A.orange);
        const on = !asleep && Math.floor(t / 500) % 2;
        oval(c, side ? 2.2 : 2.4, 4.6, 0.55, 0.55, on ? A.visor : A.screen);
      }
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#5a6478'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      if (carrying && !side && !back) { oval(c, 0, 4.6, 4, 0.9, '#5a6478'); at(c, -2.2, 1.2, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        // The cone antenna, its light blinking.
        const light = !asleep && (angry ? Math.floor(t / 150) % 2 : Math.floor(t / 600) % 2);
        at(c, side ? -0.3 : 0, -8.6, () => {
          shape(c, 'M-2.2 .4L-.4 -4.2Q0 -4.8 .4 -4.2L2.2 .4z', A.orange); shape(c, 'M0 -4.4L2.2 .4H1z', 'rgba(120,50,0,0.2)');
          line(c, 'M0 -4.4v-1.4', A.botLight, 0.5);
          if (light) soft(c, 0, -6.2, 2, 2, '255,90,90', 0.6);
          oval(c, 0, -6.2, 0.7, 0.7, light ? '#ff5a5a' : '#6b1f1f');
        }, { turn: asleep ? 0.2 : Math.sin(t / 500) * 0.05 + swing * 0.05 });
        // The square head with its visor; one eye looks around.
        const hw = side ? 3.8 : 4.4;
        c.fillStyle = down(c, -9, -2, A.botLight, A.bot); c.beginPath(); c.roundRect(-hw, -8.8, hw * 2, 7, 1.8); c.fill();
        box(c, -hw + 0.6, -8.6, hw * 2 - 1.2, 0.6, 0.3, 'rgba(255,255,255,0.7)');
        if (back) { box(c, -2.4, -6.4, 4.8, 2.4, 0.6, A.botShade); return; }
        const vx = side ? 0.2 : -3.2; const vw = side ? 3.6 : 6.4;
        box(c, vx, -7.2, vw, 3.6, 1, A.screen);
        const eye = angry ? '#ff5a5a' : A.visor;
        if (asleep) box(c, vx + vw / 2 - 1.6, -5.6, 3.2, 0.5, 0.25, A.visorDim);
        else if (V.blinks(t, 9)) box(c, vx + vw / 2 - 1, -5.6, 2, 0.4, 0.2, eye);
        else {
          const look = side ? 1 : Math.sin(t / 700) * 1.8;
          soft(c, look + (side ? 1.4 : 0), -5.4, 2, 1.4, angry ? '255,90,90' : '56,224,255', 0.5);
          box(c, look + (side ? 1.4 : 0) - 1, -6.1, 2, 1.4, 0.6, eye);
          if (angry) line(c, `M${vx + 0.6} -7.4l2 .8M${vx + vw - 0.6} -7.4l-2 .8`, '#ff5a5a', 0.5);
        }
        if (!side) for (const k of [-1, 1]) box(c, k * 4.4 - 0.6, -6.2, 1.2, 2, 0.4, A.botShade);
      });
    }, { flip: dir === 'left' });
  }

  /** The robot after a fall: on its back, treads in the air, a crossed eye, sparks, its cone rolling off. */
  function robotFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      at(c, -8.6, 0, () => { box(c, -1.8, -4.6, 3.6, 9.2, 1.6, A.tread); for (let k = 0; k < 3; k += 1) oval(c, 0, -3 + k * 3 + Math.sin(t / 120) * 0.6, 0.6, 0.6, A.treadLight); });
      c.fillStyle = down(c, -4, 4, A.botLight, A.botShade); c.beginPath(); c.roundRect(-7, -3.8, 8.6, 7.6, 1.6); c.fill();
      box(c, -3.8, -1.4, 2.2, 3, 0.5, A.orange);
      c.fillStyle = down(c, -4, 4, A.botLight, A.bot); c.beginPath(); c.roundRect(1.6, -3.6, 7, 7.2, 1.6); c.fill();
      box(c, 3, -2.4, 4.2, 4.8, 1, A.screen);
      line(c, 'M4.2 -1.2l1.8 1.8M6 -1.2l-1.8 1.8', A.visor, 0.6);
      if (Math.floor(t / 250) % 2) { soft(c, 10, -4, 2.4, 2.4, '255,211,92', 0.7); shape(c, 'M10 -6l.5 1.5l1.5 .5l-1.5 .5l-.5 1.5l-.5 -1.5l-1.5 -.5l1.5 -.5z', '#ffd35c'); oval(c, 8, -5.4, 0.4, 0.4, '#ffffff'); }
      at(c, 14 + Math.sin(t / 200) * 1.2, 2.6, () => { shape(c, 'M-2.2 .4L-.4 -4.2Q0 -4.8 .4 -4.2L2.2 .4z', A.orange); oval(c, 0, -5.4, 0.7, 0.7, '#6b1f1f'); }, { turn: 1.45 + Math.sin(t / 200) * 0.3 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('space', {
    floor, wall, sun, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: dataPad, glow: '40,110,150',
    wear: {
      goldfish: { over: spacesuit },
      elephant: { body: uniform, sleeve: '#a9b0bb', head: helmet },
      dunce: { draw: robot, drawFallen: robotFallen },
    },
  });
}());

// EGM Office theme pack: the « ocean » room (themes/ocean.js) drawn with smooth vector shapes: under the sea, sand, reefs and a giant clam.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const O = {
    night: '#06142a', glow: '#9ff0ff', deep: '#1b507e',
    rock: '#66717d', rockDark: '#424b56', rockLight: '#8a96a2',
    kelp: '#3f8f5a', kelpDark: '#2a6a42', kelpLight: '#5fae72', coral: ['#ff7a6b', '#f2a0d0', '#ffb347'], shell: '#f4e6d0', shellLine: '#d9c4a6',
    pearl: '#fff6f0', inside: '#f2b8c6', jelly: '#f3a6e6', sponge: '#e8c94a', spongeDark: '#c2a332', spongeLight: '#f5dc72',
    mask: '#ffd93d', lens: '#bfe9ff', snorkel: '#ff7a3d', crab: '#e2553a', crabDark: '#b23a25', crabLight: '#f07a5c',
    suit: '#2c4256', suitDark: '#1e2e3e', strap: '#1d2730',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  /** `color` mixed with `other` (hex, 0..1). */
  const mix = (color, other, k) => {
    const a = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
    const b = [1, 3, 5].map((i) => parseInt(other.slice(i, i + 2), 16));
    return `#${a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
  };

  /** A five-armed starfish around (0, 0). */
  function star(c, r, fill, dark) {
    c.fillStyle = fill; c.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const d = i % 2 ? r * 0.42 : r;
      c.lineTo(Math.cos(a) * d, Math.sin(a) * d);
    }
    c.closePath(); c.fill();
    if (dark) for (let i = 0; i < 5; i += 1) { const a = -Math.PI / 2 + (i * TAU) / 5; oval(c, Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.09, r * 0.09, dark); }
  }

  /** A small fan shell (scallop) around (0, 0), opening upwards. */
  function scallop(c, r, fill, ridge) {
    c.fillStyle = fill; c.beginPath(); c.moveTo(0, r * 0.55); c.arc(0, r * 0.55, r, Math.PI * 1.12, Math.PI * 1.88); c.closePath(); c.fill();
    box(c, -r * 0.32, r * 0.45, r * 0.64, r * 0.32, r * 0.1, fill);
    c.strokeStyle = ridge; c.lineWidth = r * 0.12; c.lineCap = 'round';
    for (const a of [-0.55, -0.27, 0, 0.27, 0.55]) { c.beginPath(); c.moveTo(0, r * 0.5); c.lineTo(Math.sin(a) * r * 0.85, r * 0.5 - Math.cos(a) * r * 0.85); c.stroke(); }
  }

  /** A bubble rising: `up` 0..1 from its start. */
  function bubble(c, x, y, up, rise, alpha = 0.9) {
    c.strokeStyle = `rgba(223,246,255,${(alpha * Math.max(0, 1 - up)).toFixed(3)})`; c.lineWidth = 0.35;
    c.beginPath(); c.arc(x + Math.sin(up * 8) * 0.6, y - up * rise, 0.5 + up * 0.5, 0, TAU); c.stroke();
  }

  // --------------------------------------------------------------------------------- the room

  /** Pale sand, nearly plain: faint ripples, a few shells; the rock arch of the way in at the bottom edge. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#e0ca98', '#d3ba84');
    c.fillRect(0, top, w, h - top);
    // Broad soft patches of lighter and darker sand.
    for (let i = 0; i < 14; i += 1) {
      const x = pick(i, 3) % w; const y = top + 8 + pick(3, i) % (h - top - 8);
      soft(c, x, y, 18 + pick(i, 9) % 16, 6 + pick(9, i) % 5, i % 2 ? '244,228,186' : '190,160,108', i % 2 ? 0.22 : 0.1);
    }
    // Ripples left by the current: very faint arcs.
    c.strokeStyle = 'rgba(170,138,88,0.13)'; c.lineWidth = 0.4; c.lineCap = 'round';
    for (let i = 0; i < 46; i += 1) {
      const x = pick(i, 21) % w; const y = top + 6 + pick(21, i) % (h - top - 10); const wide = 5 + pick(i, 23) % 7;
      c.beginPath(); c.moveTo(x - wide, y); c.quadraticCurveTo(x, y - 1.2, x + wide, y); c.stroke();
    }
    c.strokeStyle = 'rgba(255,248,226,0.2)';
    for (let i = 0; i < 30; i += 1) {
      const x = pick(i, 41) % w; const y = top + 6 + pick(41, i) % (h - top - 10); const wide = 4 + pick(i, 43) % 6;
      c.beginPath(); c.moveTo(x - wide, y + 0.5); c.quadraticCurveTo(x, y - 0.7, x + wide, y + 0.5); c.stroke();
    }
    // A few pebbles, shells and starfish, small and soft.
    for (let i = 0; i < 18; i += 1) {
      const x = 8 + pick(i, 51) % (w - 16); const y = top + 8 + pick(51, i) % (h - top - 18);
      if (x > 136 && x < 184 && y > h - 26) continue;
      const kind = pick(i, 57) % 4;
      if (kind === 0) at(c, x, y, () => scallop(c, 1.3, 'rgba(244,230,208,0.8)', 'rgba(205,184,152,0.8)'), { turn: (pick(i, 59) % 10 - 5) * 0.1 });
      else if (kind === 1) { oval(c, x, y + 0.4, 1.1, 0.5, 'rgba(150,120,80,0.18)'); oval(c, x, y, 1, 0.65, 'rgba(160,150,140,0.55)'); }
      else if (kind === 2 && i % 3 === 0) at(c, x, y, () => { c.globalAlpha = 0.75; star(c, 1.7, O.coral[2], '#e08a2a'); c.globalAlpha = 1; }, { turn: i });
      else oval(c, x, y, 0.5, 0.35, 'rgba(255,250,236,0.6)');
    }
    // Shade of the reef on the sand.
    c.fillStyle = down(c, top, top + 8, 'rgba(30,60,80,0.3)', 'rgba(30,60,80,0)'); c.fillRect(0, top, w, 8);
    // The way in: a rock arch hung with seaweed, a starfish on top.
    soft(c, 160, h - 1, 22, 4, '60,50,40', 0.3);
    for (const [x0, x1] of [[142.6, 148.2], [171.8, 177.4]]) {
      c.fillStyle = down(c, h - 15, h, O.rockLight, O.rock);
      c.beginPath(); c.moveTo(x0, h + 1); c.lineTo(x0 + 0.4, h - 13); c.quadraticCurveTo((x0 + x1) / 2, h - 15, x1 - 0.4, h - 13); c.lineTo(x1, h + 1); c.fill();
      box(c, x1 - 1.6, h - 13, 1.2, 14, 0.6, 'rgba(40,46,54,0.3)');
      oval(c, x0 + 1.8, h - 7, 0.9, 0.6, 'rgba(255,255,255,0.18)');
    }
    c.fillStyle = down(c, h - 21, h - 13, O.rockLight, O.rockDark);
    c.beginPath(); c.moveTo(139.5, h - 13.4);
    c.bezierCurveTo(140, h - 19, 147, h - 21.4, 160, h - 21.2); c.bezierCurveTo(173, h - 21.4, 180, h - 19, 180.5, h - 13.4);
    c.bezierCurveTo(176, h - 15.2, 172, h - 13.6, 168, h - 15); c.quadraticCurveTo(160, h - 16.6, 152, h - 15); c.bezierCurveTo(148, h - 13.6, 144, h - 15.2, 139.5, h - 13.4);
    c.fill();
    for (const [x, y, r] of [[144, -18, 1.1], [152, -19.6, 0.9], [167, -19.8, 1], [175, -18.2, 0.8]]) oval(c, x, h + y, r, r * 0.6, 'rgba(255,255,255,0.16)');
    for (const [x, tall, color] of [[145, 6, O.kelp], [149.6, 3.6, O.kelpDark], [158, 2.6, O.kelp], [170.6, 4.6, O.kelpDark], [175, 5.6, O.kelp]]) {
      c.strokeStyle = color; c.lineWidth = 0.9; c.beginPath(); c.moveTo(x, h - 15); c.bezierCurveTo(x + 1.2, h - 15 + tall * 0.35, x - 1.2, h - 15 + tall * 0.7, x + 0.4, h - 15 + tall); c.stroke();
    }
    at(c, 161.4, h - 21.4, () => star(c, 2.4, O.coral[2], '#d97a22'), { turn: 0.2 });
  }

  function wall(c, w, height, night) {
    const n = (color) => (night ? mix(color, O.night, 0.72) : color);
    c.fillStyle = night ? down(c, 0, height, '#0d2a4c', '#071a34') : down(c, 0, height, '#4aa6d4', O.deep);
    c.fillRect(0, 0, w, height);
    if (!night) {
      // Rays from the surface, slanting down.
      for (const [x, wide] of [[14, 9], [52, 5], [92, 10], [196, 8], [236, 5], [268, 11]]) {
        c.fillStyle = down(c, 0, 34, 'rgba(191,233,251,0.24)', 'rgba(191,233,251,0)');
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x + wide, 0); c.lineTo(x + wide + 14, 34); c.lineTo(x + 8, 34); c.fill();
      }
      c.fillStyle = 'rgba(255,255,255,0.2)';
      for (let x = 0; x < w; x += 9) { c.beginPath(); c.ellipse(x + 4, 0.6, 3.6, 0.8, 0, 0, TAU); c.fill(); }
    } else {
      // Glowing specks drifting in the dark water.
      for (let i = 0; i < 26; i += 1) {
        const x = pick(i, 53) % w; const y = 3 + pick(i, 59) % 24; const pink = i % 3 === 0;
        soft(c, x, y, 2.4, 2.4, pink ? '243,166,230' : '159,240,255', 0.5); oval(c, x, y, 0.4, 0.4, pink ? O.jelly : O.glow);
      }
    }
    // Bubbles.
    c.strokeStyle = night ? 'rgba(200,236,255,0.35)' : 'rgba(223,246,255,0.7)'; c.lineWidth = 0.35;
    for (let i = 0; i < 16; i += 1) {
      const x = pick(i, 61) % w; const y = 3 + pick(i, 67) % 24; const r = 0.5 + (pick(67, i) % 4) * 0.2;
      c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
      oval(c, x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.25, night ? 'rgba(220,240,255,0.4)' : 'rgba(255,255,255,0.8)');
    }
    // Far reef, bluish, then the near rocks.
    c.fillStyle = n('#2f6488'); c.beginPath(); c.moveTo(0, height);
    for (let x = 0; x <= w; x += 8) c.lineTo(x, height - 12 - pick(x, 81) % 6);
    c.lineTo(w, height); c.fill();
    c.fillStyle = night ? down(c, 26, height, n(O.rock), n(O.rockDark)) : down(c, 26, height, '#56606c', O.rockDark);
    c.beginPath(); c.moveTo(0, height);
    for (let x = 0; x <= w + 6; x += 6) { const y = height - 5 - pick(x, 71) % 6; c.quadraticCurveTo(x - 3, y - 2.4, x, y); }
    c.lineTo(w, height); c.fill();
    c.fillStyle = night ? 'rgba(160,190,220,0.08)' : 'rgba(200,220,235,0.18)';
    for (let x = 3; x < w; x += 6) { c.beginPath(); c.ellipse(x, height - 7 - pick(x, 71) % 5, 1.6, 0.5, 0, 0, TAU); c.fill(); }
    // Kelp and corals at the foot of the reef.
    for (let x = 4; x < w; x += 11) {
      const r = pick(x, 73);
      const base = height - 3;
      if (r % 3 === 0) {
        for (const [dx, tall, color] of [[0, 14 + r % 5, O.kelp], [2, 10 + r % 4, O.kelpDark]]) {
          c.strokeStyle = n(color); c.lineWidth = 1.1; c.lineCap = 'round';
          c.beginPath(); c.moveTo(x + dx, base); c.bezierCurveTo(x + dx + 2, base - tall * 0.33, x + dx - 2, base - tall * 0.66, x + dx + 0.6, base - tall); c.stroke();
          oval(c, x + dx + 1.2, base - tall * 0.45, 1.2, 0.5, n(O.kelpLight), -0.5);
        }
      } else if (r % 3 === 1) {
        const color = n(O.coral[(r >> 3) % 3]);
        c.strokeStyle = color; c.lineWidth = 0.9; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - 7); c.moveTo(x, base - 3); c.quadraticCurveTo(x - 3, base - 4, x - 3, base - 7); c.moveTo(x, base - 4.4); c.quadraticCurveTo(x + 3, base - 5, x + 2.6, base - 8); c.stroke();
        for (const [dx, dy] of [[0, -7], [-3, -7], [2.6, -8]]) oval(c, x + dx, base + dy, 0.6, 0.6, color);
      } else if (r % 7 === 2) {
        // A sea fan.
        c.fillStyle = n(O.coral[1]); c.globalAlpha = 0.85;
        c.beginPath(); c.moveTo(x, base); c.quadraticCurveTo(x - 6, base - 6, x - 3, base - 9); c.quadraticCurveTo(x, base - 10.4, x + 3, base - 9); c.quadraticCurveTo(x + 6, base - 6, x, base); c.fill();
        c.globalAlpha = 1;
        c.strokeStyle = n('#c77aa8'); c.lineWidth = 0.35;
        c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - 8); c.moveTo(x, base - 3); c.lineTo(x - 3, base - 7); c.moveTo(x, base - 4); c.lineTo(x + 3, base - 7.6); c.stroke();
      }
    }
    c.fillStyle = night ? '#0a1a28' : '#16384f'; c.fillRect(0, height - 2, w, 2);
  }

  /** Light from the surface on the sand. */
  function sun(c) {
    for (const [x, wide] of [[20, 9], [98, 10], [200, 8], [272, 11]]) {
      c.fillStyle = 'rgba(255,252,226,0.12)';
      c.beginPath(); c.moveTo(x, 42); c.lineTo(x + wide + 10, 42); c.lineTo(x + wide + 2, 96); c.lineTo(x - 12, 96); c.fill();
    }
  }

  /** Fine pale sand in front of the lead desk, edged with sea anemones, a starfish in a corner. */
  function rug(c, x, y, w, h) {
    soft(c, x + w / 2, y + h / 2 + 2, w / 2 + 16, h / 2 + 8, '236,220,174', 0.7);
    c.fillStyle = down(c, y - 2, y + h + 7, '#f1e4bc', '#e8d6a6');
    c.beginPath(); c.roundRect(x - 10, y - 1.4, w + 20, h + 7.4, 7); c.fill();
    c.strokeStyle = 'rgba(190,160,110,0.14)'; c.lineWidth = 0.4;
    for (let ry = y + 3; ry < y + h + 4; ry += 4) { c.beginPath(); c.moveTo(x - 6, ry); c.bezierCurveTo(x + w * 0.3, ry - 1.2, x + w * 0.7, ry + 1.2, x + w + 6, ry); c.stroke(); }
    // Anemones along the edges.
    for (let i = 0; i < 9; i += 1) {
      for (const [ay, k] of [[y - 1.4, 1], [y + h + 6, i % 3]]) {
        const ax = x - 6 + i * ((w + 12) / 8);
        const color = O.coral[k];
        oval(c, ax, ay + 0.4, 1.8, 0.9, mix(color, '#7a4a5a', 0.3));
        for (let j = -2; j <= 2; j += 1) oval(c, ax + j * 0.7, ay - 0.6 + Math.abs(j) * 0.25, 0.4, 0.9, color, j * 0.25);
      }
    }
    at(c, x - 4.6, y + h + 1.6, () => star(c, 2.6, O.coral[2], '#d97a22'), { turn: -0.3 });
    at(c, x + w + 4.4, y + 3, () => scallop(c, 1.8, O.shell, O.shellLine), { turn: 0.4 });
  }

  /** The Goldfish's home: a giant clam open on its rock, its pearl, one Goldfish swimming above. */
  function aquarium(c, x, y, t) {
    const m = x + 20;
    shadow(c, m, y + 21, 22, 2.6, 0.4);
    c.fillStyle = down(c, y + 16, y + 23, O.rockLight, O.rockDark);
    c.beginPath(); c.moveTo(x - 1.5, y + 22.4); c.quadraticCurveTo(x + 1, y + 16.4, x + 10, y + 16.6); c.lineTo(x + 30, y + 16.6); c.quadraticCurveTo(x + 39, y + 16.4, x + 41.5, y + 22.4); c.fill();
    oval(c, x + 6, y + 19, 1.6, 0.7, 'rgba(255,255,255,0.18)'); oval(c, x + 35, y + 20, 1.2, 0.5, 'rgba(255,255,255,0.15)');
    // The upper valve, open behind: a fluted fan.
    c.fillStyle = down(c, y + 1, y + 14, '#fbf1e0', '#e8d5b6');
    c.beginPath(); c.moveTo(m - 14, y + 13);
    for (let i = 1; i <= 6; i += 1) {
      const a = Math.PI + (i / 6) * Math.PI; const b = a - Math.PI / 12;
      c.quadraticCurveTo(m + Math.cos(b) * 15.6, y + 13 + Math.sin(b) * 13, m + Math.cos(a) * 14, y + 13 + Math.sin(a) * 11.6);
    }
    c.closePath(); c.fill();
    c.strokeStyle = O.shellLine; c.lineWidth = 0.55; c.lineCap = 'round';
    for (let i = 1; i < 6; i += 1) { const a = Math.PI + (i / 6) * Math.PI; c.beginPath(); c.moveTo(m + Math.cos(a) * 3, y + 13 + Math.sin(a) * 2.4); c.lineTo(m + Math.cos(a) * 13.4, y + 13 + Math.sin(a) * 11); c.stroke(); }
    // The pink inside, the pearl.
    c.fillStyle = down(c, y + 9.4, y + 15, '#f7cad4', '#e59cb0'); c.beginPath(); c.ellipse(m, y + 13, 12.6, 3.4, 0, 0, TAU); c.fill();
    soft(c, m, y + 11.8, 5, 4, '255,246,240', 0.5 + 0.2 * Math.sin(t / 700));
    oval(c, m, y + 12.2, 2.4, 2.3, O.pearl); oval(c, m + 0.4, y + 12.8, 1.8, 1.4, 'rgba(230,214,226,0.6)'); oval(c, m - 0.8, y + 11.4, 0.8, 0.6, '#ffffff');
    // The lower valve, its wavy lip.
    c.fillStyle = down(c, y + 13, y + 19, O.shell, '#dcc6a4');
    c.beginPath(); c.moveTo(m - 14.6, y + 13.6);
    for (let i = 0; i < 6; i += 1) c.quadraticCurveTo(m - 14.6 + (i + 0.5) * (29.2 / 6), y + (i % 2 ? 12 : 15.2), m - 14.6 + (i + 1) * (29.2 / 6), y + 13.6);
    c.quadraticCurveTo(m + 14, y + 19.4, m, y + 19.6); c.quadraticCurveTo(m - 14, y + 19.4, m - 14.6, y + 13.6); c.fill();
    c.strokeStyle = O.shellLine; c.lineWidth = 0.5;
    for (const dx of [-10, -5, 0, 5, 10]) { c.beginPath(); c.moveTo(m + dx, y + 14.4); c.quadraticCurveTo(m + dx * 1.04, y + 17, m + dx * 0.8, y + 19); c.stroke(); }
    // The Goldfish swims to and fro above its home.
    const right = Math.cos(t / 1100) > 0;
    at(c, m + Math.sin(t / 1100) * 11, y + 3.4 + Math.sin(t / 420) * 1.1, () => {
      at(c, -2.8, 0, () => shape(c, 'M0 0q-3 -3.4 -4 -2.2q.8 2.2 0 4.4q1 1.2 4 -2.2z', V.C.fin), { turn: Math.sin(t / 110) * 0.3 });
      shape(c, 'M-1.4 -1.4q1.6 -2.2 3 -.4z', V.C.fin);
      oval(c, 0, 0, 3.6, 2.2, V.C.fish); oval(c, 0, -0.7, 2.6, 1, 'rgba(255,220,150,0.45)');
      oval(c, 1.9, -0.4, 0.75, 0.75, '#fff'); oval(c, 2.1, -0.4, 0.4, 0.4, V.C.eye);
    }, { flip: !right });
    for (let i = 0; i < 3; i += 1) bubble(c, m + 6 + i * 0.6, y + 10, ((t / 2600) + i / 3) % 1, 10, 0.85);
  }

  /** Kelp and a branching coral on a rock, at each corner. */
  function plant(c, x, y, t) {
    const sway = Math.sin(t / 1300 + x) * 0.6;
    shadow(c, x + 6.5, y + 17, 8, 2.2, 0.3);
    for (const [dx, tall, color, w0] of [[2.4, 15, O.kelpDark, 1.3], [4.6, 13, O.kelp, 1.4]]) {
      c.strokeStyle = color; c.lineWidth = w0; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x + dx, y + 15); c.bezierCurveTo(x + dx + 2 + sway, y + 15 - tall * 0.35, x + dx - 2 + sway, y + 15 - tall * 0.7, x + dx + sway * 1.6, y + 15 - tall); c.stroke();
      for (const k of [0.3, 0.55, 0.8]) oval(c, x + dx + 1 + sway * k * 1.4, y + 15 - tall * k, 1.3, 0.55, O.kelpLight, -0.6);
    }
    c.strokeStyle = O.coral[0]; c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x + 8.6, y + 15); c.lineTo(x + 8.8, y + 7.4);
    c.moveTo(x + 8.7, y + 12); c.quadraticCurveTo(x + 6.4, y + 11.4, x + 6.6, y + 9);
    c.moveTo(x + 8.8, y + 10.4); c.quadraticCurveTo(x + 11, y + 10, x + 11, y + 7);
    c.moveTo(x + 10.6, y + 11.6); c.quadraticCurveTo(x + 12, y + 11.4, x + 12.2, y + 9.6);
    c.stroke();
    for (const [dx, dy] of [[8.8, 7.4], [6.6, 9], [11, 7], [12.2, 9.6]]) oval(c, x + dx, y + dy, 0.75, 0.75, '#ff9a8c');
    c.fillStyle = down(c, y + 13, y + 18, O.rockLight, O.rockDark);
    c.beginPath(); c.moveTo(x - 0.4, y + 17.6); c.quadraticCurveTo(x + 0.6, y + 13.4, x + 4, y + 13.6); c.quadraticCurveTo(x + 8, y + 12.6, x + 10.4, y + 14); c.quadraticCurveTo(x + 12.8, y + 15, x + 12.6, y + 17.6); c.fill();
    oval(c, x + 3.4, y + 14.6, 1.6, 0.6, 'rgba(255,255,255,0.22)');
  }

  /** A jellyfish floating where the lamps hang, bobbing; it takes the stage colour. */
  function lamp(c, x, light, t = 0) {
    V.lampGlow(c, x, 30, light);
    const bob = Math.sin(t / 600 + x);
    const y = 29.4 + bob;
    const squeeze = Math.sin(t / 600 + x + 1.2) * 0.3;
    const color = light ? light.color : O.jelly;
    c.globalAlpha = 0.65;
    c.strokeStyle = color; c.lineWidth = 0.55; c.lineCap = 'round';
    for (const [dx, long] of [[-2, 5], [-0.7, 6.4], [0.7, 6], [2, 4.6]]) {
      const s = Math.sin(t / 380 + dx * 2) * 0.8;
      c.beginPath(); c.moveTo(x + dx, y + 0.2); c.bezierCurveTo(x + dx + 1 + s, y + long * 0.35, x + dx - 1 - s, y + long * 0.7, x + dx + s * 0.6, y + long + 0.2); c.stroke();
    }
    c.globalAlpha = 0.85;
    const r = 3.6 + squeeze;
    c.fillStyle = down(c, y - 5, y, '#ffffff', color);
    c.beginPath(); c.moveTo(x - r, y + 0.4); c.bezierCurveTo(x - r - 0.2, y - 4.8 + squeeze, x + r + 0.2, y - 4.8 + squeeze, x + r, y + 0.4);
    for (let i = 3; i >= 0; i -= 1) c.quadraticCurveTo(x - r + (i + 0.5) * (r / 2), y - 0.4, x - r + i * (r / 2), y + 0.5);
    c.fill();
    c.globalAlpha = 1;
    oval(c, x - 1.2, y - 2.8, 1.1, 0.6, 'rgba(255,255,255,0.55)', -0.3);
  }

  /** A yellow sea sponge behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.25);
    c.fillStyle = down(c, y - 18, y - 2, O.spongeDark, '#a88b26');
    c.beginPath(); c.roundRect(x - 7.2, y - 17.6, 14.4, 16.2, [5, 5, 3, 3]); c.fill();
    c.fillStyle = down(c, y - 18, y - 3, O.spongeLight, O.sponge);
    c.beginPath(); c.roundRect(x - 6.6, y - 17.2, 13.2, 14.8, [4.6, 4.6, 2.6, 2.6]); c.fill();
    for (const [dx, dy, r] of [[-3.6, 14.2, 1], [1.2, 15, 0.8], [4, 12.4, 1.1], [-1.4, 11.2, 1.2], [-4.4, 8.6, 0.8], [2.4, 8.4, 0.9], [-0.6, 6, 0.7], [4.4, 5.2, 0.7], [-4, 4.6, 0.8]]) {
      oval(c, x + dx, y - dy, r, r * 0.85, O.spongeDark); oval(c, x + dx, y - dy + r * 0.3, r * 0.6, r * 0.4, '#9c8020');
    }
  }

  /** A rock table: a jellyfish in a glass jar glows and pulses while someone works, a shell, a note marked with the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.4, 20, 4.2, 0.45);
    c.fillStyle = down(c, y + 3, y + 14, O.rock, '#353d47');
    c.beginPath(); c.moveTo(x - 15.4, y + 2); c.lineTo(x + 15.4, y + 2); c.quadraticCurveTo(x + 16, y + 9, x + 14, y + 13.4); c.quadraticCurveTo(x, y + 14.8, x - 14, y + 13.4); c.quadraticCurveTo(x - 16, y + 9, x - 15.4, y + 2); c.fill();
    for (const [dx, dy, r] of [[-10, 8, 1.6], [7, 10, 1.2], [11.4, 6.4, 0.9], [-4, 11.4, 1]]) oval(c, x + dx, y + dy, r, r * 0.6, 'rgba(30,36,44,0.35)');
    oval(c, x + 2, y + 6.6, 1.4, 0.5, 'rgba(255,255,255,0.12)');
    box(c, x - 16, y - 2.6, 32, 8, 3, O.rockDark);
    c.fillStyle = down(c, y - 3.4, y + 4.2, O.rockLight, O.rock); c.beginPath(); c.roundRect(x - 16, y - 3.4, 32, 7.6, 3); c.fill();
    box(c, x - 14, y - 2.9, 28, 0.7, 0.35, 'rgba(255,255,255,0.22)');
    oval(c, x + 4.6, y + 2.4, 1.2, 0.5, 'rgba(50,58,68,0.3)'); oval(c, x - 6.6, y - 2, 0.9, 0.4, 'rgba(50,58,68,0.25)');
    // A barnacle and a small shell.
    oval(c, x - 14, y + 3.4, 1.3, 0.9, '#d8d2c4'); oval(c, x - 14, y + 3.2, 0.5, 0.35, '#8d8678');
    at(c, x - 2, y + 2.6, () => scallop(c, 1.9, O.shell, O.shellLine), { turn: 0.15 });
    // The note, headed with the lens colour.
    at(c, x - 10.4, y, () => {
      box(c, -3.2, -1.7, 6.4, 5, 0.5, 'rgba(30,36,44,0.3)');
      box(c, -3.3, -2.1, 6.4, 5, 0.5, '#fbf6e8'); box(c, -3.3, -2.1, 6.4, 1.5, [0.5, 0.5, 0, 0], accent);
      box(c, -2.4, 0.3, 4.4, 0.4, 0.2, '#bdb3a0'); box(c, -2.4, 1.4, 3.2, 0.4, 0.2, '#bdb3a0');
    }, { turn: -0.07 });
    // The jar on the right, its jellyfish.
    const pulse = Math.sin(t / 400);
    if (lit) soft(c, x + 10.2, y - 4.6, 11, 9, '243,166,230', 0.3 + pulse * 0.06);
    oval(c, x + 10.2, y + 0.4, 5.4, 1.2, 'rgba(30,36,44,0.35)');
    c.fillStyle = lit ? down(c, y - 9, y, pulse > 0 ? '#58b8d0' : '#4aa6c0', '#1f6f86') : down(c, y - 9, y, '#2c5468', '#173244');
    c.beginPath(); c.roundRect(x + 5, y - 8.6, 10.4, 8.8, [2.4, 2.4, 1.6, 1.6]); c.fill();
    const by = y - 5.6 + (lit ? pulse * 0.7 : 0.6);
    const top = lit ? pulse * 0.3 : 0;
    c.fillStyle = lit ? '#f7c2ee' : 'rgba(200,150,200,0.45)';
    c.beginPath(); c.moveTo(x + 7.5, by + 1); c.bezierCurveTo(x + 7.4, by - 2.4 - top, x + 12.8, by - 2.4 - top, x + 12.7, by + 1); c.closePath(); c.fill();
    c.strokeStyle = lit ? 'rgba(247,194,238,0.85)' : 'rgba(200,150,200,0.35)'; c.lineWidth = 0.45;
    for (const dx of [8.4, 10.1, 11.8]) { const s = lit ? Math.sin(t / 300 + dx) * 0.4 : 0; c.beginPath(); c.moveTo(x + dx, by + 1); c.quadraticCurveTo(x + dx + 0.7 + s, by + 2.4, x + dx - 0.2 - s, by + 3.6); c.stroke(); }
    if (lit) oval(c, x + 9.4, by - 0.6, 0.7, 0.4, 'rgba(255,255,255,0.7)');
    c.strokeStyle = 'rgba(220,240,250,0.55)'; c.lineWidth = 0.5; c.beginPath(); c.roundRect(x + 5, y - 8.6, 10.4, 8.8, [2.4, 2.4, 1.6, 1.6]); c.stroke();
    box(c, x + 4.6, y - 9.8, 11.2, 1.6, 0.7, '#8a6a48'); box(c, x + 4.6, y - 9.8, 11.2, 0.5, 0.3, 'rgba(255,230,190,0.35)');
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.moveTo(x + 6, y - 8); c.lineTo(x + 7.6, y - 8); c.lineTo(x + 6.2, y - 1); c.lineTo(x + 5.4, y - 1); c.fill();
  }

  /** The report: a closed pink clam, a pearl glinting at its lip; read, it lies open and greyed on a note. */
  function pearlClam(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        at(c, 0, -2.6, () => { c.fillStyle = '#bba7ae'; c.beginPath(); c.moveTo(-4.4, 0.6); c.quadraticCurveTo(0, -4.6, 4.4, 0.6); c.closePath(); c.fill(); }, { turn: -0.12 });
        c.fillStyle = '#cdb8bf'; c.beginPath(); c.moveTo(-5, -0.6); c.quadraticCurveTo(-5, 3.6, 0, 3.8); c.quadraticCurveTo(5, 3.6, 5, -0.6); c.closePath(); c.fill();
        box(c, -3.4, -1.6, 5, 2.6, 0.3, '#f5f1e6'); box(c, -2.8, -0.9, 3.6, 0.35, 0.15, '#b6ad9e'); box(c, -2.8, 0.1, 2.6, 0.35, 0.15, '#b6ad9e');
        oval(c, 2.9, -0.2, 1, 1, '#e8e2e2');
        return;
      }
      c.fillStyle = down(c, -3.4, 3.4, '#f7bccd', '#ee9fb6');
      c.beginPath(); c.moveTo(-5.2, 1.4); c.quadraticCurveTo(-5, -3.6, 0, -3.8); c.quadraticCurveTo(5, -3.6, 5.2, 1.4); c.quadraticCurveTo(0, 3, -5.2, 1.4); c.fill();
      c.fillStyle = '#df8ea6';
      c.beginPath(); c.moveTo(-5, 1.6); c.quadraticCurveTo(0, 3.2, 5, 1.6); c.quadraticCurveTo(4, 3.8, 0, 3.9); c.quadraticCurveTo(-4, 3.8, -5, 1.6); c.fill();
      line(c, 'M-2.6 1.8L-1.8 -3.2M0 2.2V-3.6M2.6 1.8L1.8 -3.2', '#c9728e', 0.5);
      line(c, 'M-5 1.5Q0 3.1 5 1.5', '#a85a74', 0.45);
      oval(c, -1.8, -2.4, 1.2, 0.5, 'rgba(255,255,255,0.45)', -0.3);
      const glint = Math.sin(t / 500) > 0;
      oval(c, 0.8, 2.3, 1, 0.75, glint ? '#ffffff' : '#f0e6ff');
      if (glint) oval(c, 0.5, 2.1, 0.35, 0.25, '#ffffff');
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The Goldfish get their fish tail back, over their legs; it swishes as they swim along. */
  function tail(c, { side, seated, walking, t }) {
    if (seated) return;
    const swish = walking ? Math.sin(t / 160) * 0.22 : Math.sin(t / 700) * 0.06;
    const fin = V.C.fin;
    at(c, 0, 7, () => {
      c.fillStyle = down(c, 0, 4, V.C.fish, V.C.fishDark);
      if (side) {
        c.beginPath(); c.moveTo(-3.2, 0); c.lineTo(3.2, 0); c.quadraticCurveTo(3, 3.4, -1, 3.6); c.quadraticCurveTo(-3.4, 3.2, -3.2, 0); c.fill();
        line(c, 'M-2 1.2q1.6 .8 3.4 0', 'rgba(200,90,10,0.35)', 0.4);
        at(c, -1.4, 3.2, () => {
          shape(c, 'M0 0Q-2.6 -2.6 -5.4 -1.6Q-3.6 .2 -5 2.6Q-2.4 2.6 0 .6z', fin);
          line(c, 'M-.8 .1L-4 -1M-.8 .4L-4 1.6', V.C.finDark, 0.35);
        }, { turn: swish });
        return;
      }
      c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.quadraticCurveTo(3.6, 3, 0.8, 3.8); c.lineTo(-0.8, 3.8); c.quadraticCurveTo(-3.6, 3, -4, 0); c.fill();
      line(c, 'M-.8 1.2q.8 .9 1.6 0M-2.3 1.2q2.3 .9 4.6 0', 'rgba(200,90,10,0.3)', 0.35);
      at(c, 0, 3.4, () => {
        shape(c, 'M0 0Q-2.8 .6 -5 3.2Q-2.4 3.6 -.1 2Q0 2.4 .1 2Q2.4 3.6 5 3.2Q2.8 .6 0 0z', fin);
        line(c, 'M-.6 .8L-3.6 2.8M.6 .8L3.6 2.8M0 .8V2', V.C.finDark, 0.35);
      }, { turn: swish });
    });
  }

  /** The Elephant's wetsuit, and yellow flippers on its feet while it walks. */
  function wetsuit(c, { side, back, seated, walking, t }) {
    c.save();
    c.beginPath();
    if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    c.fillStyle = down(c, 2, 12, O.suit, O.suitDark); c.fillRect(-8, 2, 16, 10);
    if (side) { box(c, -6, 6, 12, 1.1, 0, O.mask); box(c, 3.4, 2, 0.6, 10, 0, 'rgba(255,255,255,0.12)'); }
    else {
      for (const k of [-1, 1]) box(c, k * 5.6 - 0.6, 2, 1.2, 10, 0, O.mask);
      if (!back) { line(c, 'M0 3.4V11', '#9aa6b2', 0.5); oval(c, 0, 4, 0.6, 0.6, '#c8d0d8'); }
      else line(c, 'M0 3V11', 'rgba(255,255,255,0.1)', 0.5);
    }
    c.restore();
    if (seated) return;
    // Flippers: the feet as the engine moves them (same swing, same lift).
    const swing = walking ? Math.sin((t / 560) * TAU) : 0;
    for (const k of [-1, 1]) {
      at(c, side ? k * 2.2 : k * 3, 9.4, () => {
        const foot = 4.6 - (side ? 0 : Math.max(0, swing * k) * 2.4);
        c.fillStyle = down(c, foot - 1, foot + 2, O.mask, '#e0b020');
        c.beginPath();
        if (side) { c.moveTo(-1.6, foot - 1.4); c.lineTo(1.6, foot - 1.4); c.quadraticCurveTo(5.6, foot - 0.4, 6.4, foot + 0.9); c.lineTo(-1.6, foot + 0.6); }
        else { c.moveTo(-2, foot - 1.2); c.lineTo(2, foot - 1.2); c.lineTo(k * 0.6 + 3, foot + 1.6); c.quadraticCurveTo(k * 0.6, foot + 2.4, k * 0.6 - 3, foot + 1.6); }
        c.closePath(); c.fill();
        c.strokeStyle = 'rgba(150,110,20,0.5)'; c.lineWidth = 0.3; c.beginPath();
        if (side) { c.moveTo(1, foot - 0.6); c.lineTo(5.4, foot + 0.4); } else { c.moveTo(k * 0.6 - 1, foot); c.lineTo(k * 0.6 - 1.6, foot + 1.7); c.moveTo(k * 0.6 + 1, foot); c.lineTo(k * 0.6 + 1.6, foot + 1.7); }
        c.stroke();
      }, { turn: side ? swing * k * 0.6 : 0 });
    }
  }

  /** The diving mask over its eyes, its strap, the snorkel beside its head breathing out bubbles. */
  function diveMask(c, { side, back, mode, t }) {
    const sx = side ? -3 : back ? -6.8 : 6.8;
    const bend = side ? 1.6 : sx > 0 ? -1.6 : 1.6;
    line(c, `M${sx} ${side ? 8 : 9}V-2.6q0 -1.6 ${bend} -1.6`, O.snorkel, 1.3);
    line(c, `M${sx - 0.3} 6V-2`, 'rgba(255,255,255,0.35)', 0.35);
    const every = mode === 'sleep' ? 2800 : 2100;
    for (let i = 0; i < 2; i += 1) bubble(c, sx + bend, -5, ((t + i * every / 2) % every) / every, 7);
    if (side) {
      line(c, 'M-5.4 4.4Q-1 3.4 2 4', O.strap, 0.9);
      box(c, 1.4, 2.4, 5.4, 5, 1.8, O.mask);
      box(c, 2.4, 3.2, 3.8, 3.4, 1.2, 'rgba(191,233,255,0.55)');
      oval(c, 3.2, 3.9, 0.6, 0.4, 'rgba(255,255,255,0.75)');
      return;
    }
    if (back) { line(c, 'M-6.4 5.4Q0 3.8 6.4 5.4', O.strap, 1.1); return; }
    line(c, 'M-6.6 5.4H6.6', O.strap, 0.9);
    box(c, -5.4, 3, 10.8, 5.6, 2.2, O.mask);
    box(c, -4.4, 3.8, 3.9, 4, 1.4, 'rgba(191,233,255,0.5)'); box(c, 0.5, 3.8, 3.9, 4, 1.4, 'rgba(191,233,255,0.5)');
    box(c, -0.5, 3.4, 1, 4.8, 0.4, '#e0b020');
    box(c, -3.8, 4.2, 0.9, 1.4, 0.45, 'rgba(255,255,255,0.75)'); box(c, 1.1, 4.2, 0.9, 1.4, 0.45, 'rgba(255,255,255,0.75)');
  }

  // ------------------------------------------------------------------------------ the hermit crab

  /** The hermit crab's cone shell, its spiral, its pink mouth; (0, 0) at the middle of its opening. */
  function coneShell(c) {
    c.fillStyle = down(c, -15, 0.4, '#fffaf0', '#e8d6b8');
    c.beginPath(); c.moveTo(-5.6, 0.4); c.quadraticCurveTo(-5.2, -5.4, -1.4, -10.6); c.quadraticCurveTo(0.2, -14.4, 1.8, -15.4); c.quadraticCurveTo(2.4, -12.6, 2.6, -10); c.quadraticCurveTo(5.6, -5, 5.6, 0.4); c.closePath(); c.fill();
    shape(c, 'M1.8 -15.4Q2.4 -12.6 2.6 -10Q5.6 -5 5.6 .4H2.4Q2.6 -6 1.8 -15.4z', 'rgba(150,120,80,0.14)');
    c.strokeStyle = O.shellLine; c.lineWidth = 0.7; c.lineCap = 'round';
    for (const [y0, wide, dx] of [[-2.8, 5.2, 0], [-6.4, 4, 0.2], [-9.6, 2.6, 0.8], [-12.4, 1.4, 1]]) {
      c.beginPath(); c.moveTo(-wide + dx, y0 + 0.9); c.quadraticCurveTo(0.4 + dx, y0 + 1.3, wide + dx, y0 - 0.6); c.stroke();
    }
    for (const [dx, dy] of [[-2.6, -1.4], [1.8, -4.4], [-0.6, -8], [1.6, -11]]) oval(c, dx, dy, 0.5, 0.3, '#e3a98a');
    oval(c, -1.9, -6, 0.6, 2.2, 'rgba(255,255,255,0.45)', 0.4);
    box(c, -5.8, -0.6, 11.6, 1.6, 0.8, '#d9c4a6');
    box(c, -4.8, -0.3, 9.6, 0.8, 0.4, O.inside);
  }

  /** A claw: (0, 0) at its joint with the body, pointing right; `open` 0..1. */
  function claw(c, open) {
    c.fillStyle = O.crab;
    c.beginPath(); c.ellipse(1.4, 0, 1.6, 1.1, 0, 0, TAU); c.fill();
    at(c, 2.6, 0, () => {
      c.fillStyle = down(c, -1.6, 1.6, O.crabLight, O.crab);
      c.beginPath(); c.ellipse(1.4, 0.2, 1.8, 1.4, 0, 0, TAU); c.fill();
      at(c, 2.4, -0.4, () => { c.fillStyle = O.crab; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(1.6, -0.6, 2, 0.2); c.quadraticCurveTo(1, 0.2, 0, 0.6); c.fill(); }, { turn: -open * 0.6 });
      oval(c, 0.8, -0.4, 0.6, 0.35, 'rgba(255,220,200,0.5)');
    });
  }

  /** The hermit crab that takes Willy's place: walks sideways on its legs, waves its claws, wears its shell. */
  function hermitCrab(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, angry = false, carrying = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const moving = walking || angry;
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const sink = asleep ? 0.6 + Math.sin(t / 1600) * 0.5 : 0;
    const tilt = asleep ? 0.25 : Math.sin(t / 500) * 0.08 + swing * 0.04;
    if (!seated) shadow(c, x, y + 10.2, 8, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6 + sink, () => {
      // Three legs a side, stepping in turn (faster when it stamps).
      if (!seated) {
        const pace = angry ? 70 : 120;
        for (const k of side ? [-1, 1] : [-1, 1]) for (let i = 0; i < 3; i += 1) {
          const lift = moving ? Math.max(0, Math.sin(t / pace + i * 2.1 + (k > 0 ? Math.PI : 0))) * 1.2 : 0;
          const bx = side ? -2 + i * 2 + k * 0.4 : k * (2.6 - i * 0.2);
          const fx = side ? bx + (k > 0 ? 1.4 : -0.6) + (moving ? Math.sin(t / pace + i * 2.1) * 0.8 : 0) : k * (5.2 + i * 0.4);
          c.strokeStyle = k < 0 && side ? O.crabDark : O.crab; c.lineWidth = 0.9; c.lineCap = 'round'; c.lineJoin = 'round';
          c.beginPath(); c.moveTo(bx, 5 + i * 0.6); c.lineTo(side ? bx + (fx - bx) * 0.5 : k * (4.6 + i * 0.3), 6 + i * 0.6 - lift); c.lineTo(fx, 9.6 + i * 0.3 - lift); c.stroke();
          oval(c, fx, 9.8 + i * 0.3 - lift, 0.5, 0.35, O.crabDark);
        }
      }
      // The shell behind (in front, from the back).
      const shell = () => at(c, side ? -1.8 : 0, back ? 4.4 : 1.2, () => coneShell(c), { turn: side ? -0.34 + tilt : tilt, scale: 1.05 });
      if (!back) shell();
      // The body.
      c.fillStyle = down(c, 0, 7.6, O.crabLight, O.crab);
      c.beginPath(); c.roundRect(side ? -3.4 : -4.4, 0, side ? 7 : 8.8, 7.4, [3, 3, 2.6, 2.6]); c.fill();
      c.fillStyle = 'rgba(150,40,20,0.28)'; c.beginPath(); c.roundRect(side ? -3.4 : -4.4, 4.8, side ? 7 : 8.8, 2.6, [0, 0, 2.6, 2.6]); c.fill();
      line(c, side ? 'M-2.8 3Q0 3.8 3 3' : 'M-3.8 3Q0 4 3.8 3', 'rgba(150,40,20,0.4)', 0.4);
      // Claws: they snap when it walks, shake when it is angry, rise at a party.
      const snap = angry ? Math.sin(t / 60) : moving ? Math.sin(t / 240) : Math.sin(t / 900) * 0.4;
      const open = angry ? (Math.sin(t / 45) + 1) / 2 : (Math.sin(t / 380) + 1) * 0.25;
      if (side) {
        at(c, -1.4, 2.6, () => claw(c, open), { turn: carrying ? -1.2 : party ? -0.9 : 0.3 + snap * 0.2, scale: 0.8 });
      } else {
        for (const k of [-1, 1]) {
          const lift = party ? -1.1 + Math.sin(t / 150 + k) * 0.3 : angry ? -0.7 + snap * k * 0.4 : 0.15 + snap * k * 0.12;
          at(c, k * 3.8, 2.4, () => claw(c, open), { flip: k < 0, turn: lift });
        }
      }
      if (back) { shell(); return; }
      // Eye stalks: shorter asleep; eyes look the way it goes, and blink.
      const ex = side ? 1.4 : 0;
      const stalk = asleep ? 1.2 : 3.4;
      for (const k of side ? [0.4, 1.8] : [-1.3, 1.3]) {
        const sway = asleep ? 0 : Math.sin(t / 700 + k) * 0.25;
        at(c, k + ex - (side ? 1 : 0), 1, () => {
          line(c, `M0 0V${-stalk}`, O.crabDark, 0.7);
          if (asleep) { oval(c, 0, -stalk, 1.1, 0.9, '#ffffff'); line(c, `M-.7 ${-stalk}q.7 .5 1.4 0`, V.C.eye, 0.45); }
          else if (V.blinks(t, 9)) { oval(c, 0, -stalk, 1.1, 1.1, O.crab); line(c, `M-.7 ${-stalk}h1.4`, V.C.eye, 0.45); }
          else { oval(c, 0, -stalk, 1.1, 1.2, '#ffffff'); oval(c, side ? 0.35 : 0, -stalk + 0.2, 0.55, 0.65, V.C.eye); oval(c, 0.2, -stalk - 0.2, 0.2, 0.2, '#fff'); }
        }, { turn: sway * 0.3 + (side ? 0.15 : k * 0.08) });
      }
      if (angry && !side) line(c, 'M-2.4 -3.4L-.6 -2.6M2.4 -3.4L.6 -2.6', O.crabDark, 0.55);
      const mx = side ? 2.2 : 0;
      if (asleep) oval(c, mx, 3.2, 0.5, 0.45, '#7a2414');
      else line(c, angry ? `M${mx - 1} 3.6q1 -.8 2 0` : `M${mx - 1} 3q1 .8 2 0`, '#7a2414', 0.45);
      oval(c, mx - 2.4, 2.6, 0.8, 0.5, 'rgba(255,170,150,0.55)'); if (!side) oval(c, 2.4, 2.6, 0.8, 0.5, 'rgba(255,170,150,0.55)');
      // The coffee tray, held up in its front claw.
      if (carrying && side) { oval(c, 6, -0.6, 3.2, 0.8, '#8f5a30'); at(c, 4.6, -3.6, () => V.coffeeCup(c, 0, 0, t)); }
    }, { flip: dir === 'left' });
  }

  /** The crab fallen on its back, legs kicking in the air, its shell rolled away and rocking. */
  function hermitCrabFallen(c, x, y, dir, t) {
    shadow(c, x + 3, y + 10, 15, 3);
    at(c, x, y, () => {
      soft(c, 2, 9.6, 12, 2.6, '236,220,174', 0.6);
      // Legs in the air, kicking.
      c.strokeStyle = O.crabDark; c.lineWidth = 0.9; c.lineCap = 'round';
      for (let i = 0; i < 4; i += 1) {
        const kick = Math.sin(t / 150 + i * 1.7) * 0.9;
        const lx = -2.4 + i * 2.2;
        c.beginPath(); c.moveTo(lx, 5); c.lineTo(lx - 0.6 + kick * 0.4, 2.4); c.lineTo(lx + kick, 0.6); c.stroke();
      }
      c.fillStyle = down(c, 3.6, 9.6, O.crabLight, O.crabDark);
      c.beginPath(); c.ellipse(1, 7, 5.6, 2.8, 0, 0, TAU); c.fill();
      line(c, 'M-3 6.4Q1 7.6 5 6.4', 'rgba(150,40,20,0.4)', 0.4);
      for (const k of [-1, 1]) at(c, 1 + k * 5, 7.4, () => claw(c, (Math.sin(t / 120 + k) + 1) / 2), { flip: k < 0, turn: Math.sin(t / 150 + k) * 0.3, scale: 0.85 });
      line(c, 'M-.6 5.4l1 1M.4 5.4l-1 1M2 5.4l1 1M3 5.4l-1 1', V.C.eye, 0.45);
      // The shell, rolled away, rocking on its side.
      at(c, 16, 7.6, () => coneShell(c), { turn: 1.45 + Math.sin(t / 200) * 0.12, scale: 0.8 });
      for (let i = 0; i < 3; i += 1) bubble(c, 4 + i * 1.4, 2, ((t / 1800) + i / 3) % 1, 10, 0.95);
    }, { flip: dir === 'left' });
  }

  V.addTheme('ocean', {
    floor, wall, sun, rug, aquarium, lamps: [60, 120, 200, 262], lamp, plant, chair, desk, envelope: pearlClam, glow: '50,120,150',
    wear: {
      goldfish: { over: tail },
      elephant: { body: wetsuit, head: diveMask, sleeve: O.suitDark },
      dunce: { draw: hermitCrab, drawFallen: hermitCrabFallen, cap: coneShell },
    },
  });
}());

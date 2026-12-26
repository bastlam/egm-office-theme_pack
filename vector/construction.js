// EGM Office theme pack: the « construction » room (themes/construction.js) drawn with smooth vector shapes: a building site behind its hoarding.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    board: '#8f6c44', boardDark: '#6e5232', boardLight: '#a8835a',
    concrete: '#b9b6ad', concreteDark: '#8f8c84', inside: '#7d838c', insideNight: '#262b36', rebar: '#8a5a3c',
    steel: '#6f7a88', plank: '#b08a55', plankDark: '#8a6a3e',
    yellow: '#e8b730', yellowDark: '#b88a1e', yellowLight: '#f6d264', cable: '#2f343c',
    cabin: '#dcdad0', cabinDark: '#b4b2a8', glass: '#cfe6f2', glassLit: '#f3d58a',
    slate: '#4a5563', slateDark: '#353d48', slateLight: '#5f6b7b',
    ply: '#c9a872', plyLight: '#dbbd8a', plyDark: '#a88650', plyGrain: '#b8975f',
    laptop: '#2f343c', screen: '#7cc8e6', screenAlt: '#a6dcf0', screenOff: '#3b4652', bubble: '#8fd6a0',
    tarp: '#3f6e9e', tarpDark: '#335b84', tarpLight: '#5a88b6', grommet: '#c9ced6',
    tote: '#e4e6e2', water: '#7cc3dc', foam: '#e2f3fa', cage: '#8a929c', bulbOff: '#d9d2b8',
    hat: '#f0c030', hatDark: '#c99a1e', hatLight: '#ffe27a', white: '#f2f0ea', whiteDark: '#c9c6bc',
    vest: '#e8c234', vestDark: '#c9a420', reflect: '#e6e9ec', cone: '#e0702e', coneDark: '#b8531c', coneBase: '#3a3d44', band: '#f4f1ea',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  // --------------------------------------------------------------------------------- the room

  /** Packed earth, nearly plain, a few small stones; a duckboard walkway from the gate; the gate at the bottom edge. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#b29b74', '#a58e68');
    c.fillRect(0, top, w, h - top);
    for (let i = 0; i < 16; i += 1) {
      const x = pick(i, 5) % w; const y = top + 6 + pick(5, i) % (h - top - 6);
      soft(c, x, y, 16 + pick(i, 7) % 18, 5 + pick(7, i) % 5, i % 2 ? '196,176,140' : '140,118,84', i % 2 ? 0.2 : 0.12);
    }
    // Tyre tracks, very faint.
    c.strokeStyle = 'rgba(120,98,66,0.1)'; c.lineWidth = 2.2;
    for (const y0 of [96, 132]) { c.beginPath(); c.moveTo(0, y0); c.bezierCurveTo(80, y0 - 6, 220, y0 + 8, w, y0 - 2); c.stroke(); c.beginPath(); c.moveTo(0, y0 + 4); c.bezierCurveTo(80, y0 - 2, 220, y0 + 12, w, y0 + 2); c.stroke(); }
    for (let i = 0; i < 60; i += 1) {
      const x = pick(i, 11) % w; const y = top + 4 + pick(11, i) % (h - top - 6);
      if (x > 146 && x < 174 && y > top + 34) continue;
      const r = 0.35 + (pick(i, 13) % 4) * 0.15;
      oval(c, x, y + r * 0.4, r * 1.2, r * 0.5, 'rgba(90,70,44,0.22)');
      oval(c, x, y, r * 1.1, r * 0.7, i % 3 ? 'rgba(148,128,95,0.7)' : 'rgba(196,176,140,0.8)');
    }
    c.fillStyle = down(c, top, top + 8, 'rgba(40,40,50,0.3)', 'rgba(40,40,50,0)'); c.fillRect(0, top, w, 8);
    // The duckboard walkway.
    const mid = w / 2;
    soft(c, mid, (top + 36 + h) / 2, 16, (h - top - 36) / 2 + 4, '60,44,24', 0.22);
    for (const k of [-1, 1]) box(c, mid + k * 10.6 - 0.6, top + 36, 1.2, h - top - 36, 0.4, K.boardDark);
    for (let y = top + 36; y < h; y += 4) {
      c.fillStyle = down(c, y, y + 3.2, K.boardLight, K.board); c.beginPath(); c.roundRect(mid - 10, y, 20, 3.2, 0.5); c.fill();
      box(c, mid - 10, y + 3.2, 20, 0.5, 0, 'rgba(50,34,18,0.4)');
      for (const k of [-1, 1]) oval(c, mid + k * 8.4, y + 1.6, 0.3, 0.3, '#5a4a38');
      if (pick(6, y) % 3 === 0) line(c, `M${mid - 6 + pick(7, y) % 9} ${y + 1.4}h3`, 'rgba(90,62,34,0.35)', 0.3);
    }
    // The site gate: steel posts, a striped barrier above, the mesh leaves swung open.
    const gx = 148;
    for (const px of [gx - 3.4, gx + 24.2]) { c.fillStyle = down(c, h - 16, h, K.slateLight, K.slateDark); c.beginPath(); c.roundRect(px, h - 15, 3.2, 16, 0.6); c.fill(); }
    c.save(); c.beginPath(); c.roundRect(gx - 4, h - 18.6, 32, 3.4, 1); c.clip();
    c.fillStyle = K.yellow; c.fillRect(gx - 4, h - 18.6, 32, 3.4);
    for (let i = 0; i < 9; i += 1) { c.fillStyle = K.slateDark; c.beginPath(); c.moveTo(gx - 4 + i * 4, h - 15.2); c.lineTo(gx - 2 + i * 4, h - 15.2); c.lineTo(gx + 1 + i * 4, h - 18.6); c.lineTo(gx - 1 + i * 4, h - 18.6); c.fill(); }
    c.restore();
    for (const lx of [gx + 0.2, gx + 19.8]) {
      box(c, lx, h - 13.4, 4, 13.4, 0.4, K.slateDark);
      c.strokeStyle = K.cage; c.lineWidth = 0.4;
      c.beginPath(); for (let k = 0; k < 12; k += 1.6) { c.moveTo(lx, h - 13 + k); c.lineTo(lx + 4, h - 13 + k + 1.6); c.moveTo(lx + 4, h - 13 + k); c.lineTo(lx, h - 13 + k + 1.6); } c.stroke();
      c.strokeStyle = '#9aa3ad'; c.lineWidth = 0.6; c.beginPath(); c.roundRect(lx, h - 13.4, 4, 14, 0.4); c.stroke();
    }
  }

  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, height, '#0f1534', '#252e58') : down(c, 0, height, '#93cbea', '#d2ecf8');
    c.fillRect(0, 0, w, height);
    if (night) for (let i = 0; i < 26; i += 1) oval(c, pick(i, 61) % w, 1.6 + pick(i, 67) % 16, 0.3 + (i % 3) * 0.1, 0.3 + (i % 3) * 0.1, '#e8ecff');
    else for (const [x, y0, s] of [[136, 5, 0.9], [196, 13, 0.7]]) for (const [dx, dy, r] of [[0, 0, 2.4], [3, -0.8, 3], [6.4, 0.2, 2.2]]) oval(c, x + dx * s, y0 + dy * s, r * 1.5 * s, r * 0.6 * s, 'rgba(255,255,255,0.85)');
    const dim = night ? 0.5 : 1;
    const tone = (hex) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * dim)).join(',')})`;
    // The concrete frame: open floors, columns, rebar sticking out of the top.
    const bx = 14; const bw = 100;
    c.fillStyle = night ? down(c, 8, 34, '#2c3240', K.insideNight) : down(c, 8, 34, '#8a9098', K.inside); c.fillRect(bx, 8, bw, height - 14);
    if (night) for (const [wx, wy] of [[64, 10.6], [88, 20.6]]) { soft(c, wx + 6, wy + 3, 9, 4, '243,213,138', 0.35); box(c, wx, wy, 12, 6.4, 0.4, 'rgba(243,213,138,0.35)'); }
    for (let cx = bx; cx <= bx + bw - 3; cx += 24) {
      box(c, cx, 8, 3.2, height - 14, 0.3, tone(K.concrete)); box(c, cx + 2.2, 8, 1, height - 14, 0, tone(K.concreteDark));
      line(c, `M${cx + 0.9} 8V4.4M${cx + 2.2} 8V3.6`, tone(K.rebar), 0.45);
    }
    for (const sy of [8, 18, 28]) { box(c, bx - 2, sy, bw + 4, 2.2, 0.3, tone(K.concrete)); box(c, bx - 2, sy + 2, bw + 4, 0.8, 0, tone(K.concreteDark)); }
    // Scaffolding over its left half: standards, plank decks, braces.
    for (const ly of [8, 18, 28]) { box(c, 7.4, ly - 1.2, 53.2, 1.2, 0.3, tone(K.plank)); box(c, 7.4, ly, 53.2, 0.6, 0, tone(K.plankDark)); }
    for (let sx = 8; sx <= 60; sx += 13) line(c, `M${sx} 3.6V${height - 6}`, tone(K.steel), 0.7);
    for (let bay = 0; bay < 4; bay += 1) { const x0 = 8 + bay * 13; line(c, bay % 2 ? `M${x0 + 13} 9L${x0} 18M${x0} 19L${x0 + 13} 28` : `M${x0} 9L${x0 + 13} 18M${x0 + 13} 19L${x0} 28`, tone(K.steel), 0.4); }
    for (const ly of [12.6, 22.6]) line(c, `M8 ${ly}H60`, tone(K.steel), 0.35);
    // The tower crane: lattice mast, jib, counterweight, cab, a light on top.
    const cx = 250;
    const crane = tone(K.yellow); const craneDark = tone(K.yellowDark);
    line(c, `M${cx - 3} 4V${height - 6}M${cx + 3} 4V${height - 6}`, crane, 0.9);
    c.strokeStyle = craneDark; c.lineWidth = 0.4; c.beginPath();
    for (let y = 6; y < height - 7; y += 4) { c.moveTo(cx - 3, y); c.lineTo(cx + 3, y); if (((y - 6) / 4) % 2) { c.moveTo(cx - 3, y); c.lineTo(cx + 3, y + 4); } else { c.moveTo(cx + 3, y); c.lineTo(cx - 3, y + 4); } }
    c.stroke();
    line(c, 'M186 4.2H314M186 7.4H314', crane, 0.8);
    c.strokeStyle = craneDark; c.lineWidth = 0.35; c.beginPath(); for (let x = 186; x < 314; x += 4) { c.moveTo(x, 7.4); c.lineTo(x + 2, 4.2); c.lineTo(x + 4, 7.4); } c.stroke();
    line(c, `M${cx} 4V0.8M${cx} 0.8L200 4.2M${cx} 0.8L304 4.2`, craneDark, 0.3);
    if (night) soft(c, cx, 0.8, 4, 4, '255,90,74', 0.7);
    oval(c, cx, 0.8, 0.9, 0.9, night ? '#ff5a4a' : '#a83a30');
    box(c, 297.6, 7.6, 12.8, 5.6, 0.6, tone(K.concrete)); box(c, 297.6, 10.2, 12.8, 0.6, 0, tone(K.concreteDark));
    box(c, cx - 7.6, 7.8, 6.4, 5.4, 0.8, tone(K.cabin)); box(c, cx - 6.8, 8.6, 4.8, 2.6, 0.4, night ? K.glassLit : K.glass);
    // Trolley, cable and hook, a bundle of planks hanging from it.
    box(c, 197.6, 7.6, 5.8, 1.4, 0.4, tone(K.slate)); line(c, 'M200.5 9V20.2', tone(K.cable), 0.4);
    shape(c, 'M199 20h3l-.4 1.6h-2.2z', crane); line(c, 'M200.5 21.6L195.6 23.4M200.5 21.6L205.4 23.4', tone(K.cable), 0.3);
    box(c, 194, 23, 13.2, 3.2, 0.4, tone(K.plank)); box(c, 194, 24.4, 13.2, 0.5, 0, tone(K.plankDark)); box(c, 194, 25.6, 13.2, 0.5, 0, tone(K.plankDark));
    // The site cabin, its windows lit at night.
    box(c, 260.6, 17.6, 42.8, 2.6, 0.6, tone(K.slate));
    c.fillStyle = down(c, 20, height - 6, tone(K.cabin), tone(K.cabinDark)); c.fillRect(262, 20, 40, height - 26);
    for (let x = 264; x < 302; x += 3) box(c, x, 20, 0.3, height - 26, 0, 'rgba(0,0,0,0.08)');
    for (const px of [267, 289]) {
      box(c, px, 23, 9, 5.4, 0.5, tone(K.slate));
      if (night) soft(c, px + 4.5, 25.7, 7, 4, '243,213,138', 0.45);
      box(c, px + 0.8, 23.8, 7.4, 3.8, 0.3, night ? K.glassLit : K.glass);
      if (!night) shape(c, `M${px + 2} 23.8h1.6l-1.8 3.8h-1z`, 'rgba(255,255,255,0.55)');
    }
    box(c, 280, 23, 5, height - 29, 0.4, tone(K.slateLight)); oval(c, 284, 28, 0.35, 0.35, tone('#d9d2b8'));
    // The site hoarding: painted panels on a rail.
    c.fillStyle = down(c, height - 8, height, tone(K.slateLight), tone(K.slate)); c.fillRect(0, height - 8, w, 8);
    box(c, 0, height - 8, w, 0.6, 0, 'rgba(255,255,255,0.2)');
    for (let x = 0; x < w; x += 20) box(c, x, height - 7.4, 0.6, 7.4, 0, tone(K.slateDark));
    for (let x = 4; x < w; x += 40) for (let i = 0; i < 3; i += 1) { c.fillStyle = 'rgba(232,183,48,0.55)'; c.beginPath(); c.moveTo(x + i * 4, height - 2); c.lineTo(x + i * 4 + 2, height - 2); c.lineTo(x + i * 4 + 4, height - 5); c.lineTo(x + i * 4 + 2, height - 5); c.fill(); }
    box(c, 0, height - 1, w, 1, 0, tone(K.slateDark));
  }

  /** Low sun on the site. */
  function sun(c) {
    c.fillStyle = 'rgba(255,244,214,0.1)';
    c.beginPath(); c.moveTo(0, 42); c.lineTo(130, 42); c.lineTo(90, 110); c.lineTo(0, 110); c.fill();
  }

  /** A blue tarp spread in front of the lead desk: grommets along its hem, one fold across. */
  function rug(c, x, y, w, h) {
    box(c, x - 11.4, y - 1, w + 22.8, h + 7, 1.6, 'rgba(40,30,20,0.25)');
    c.fillStyle = down(c, y - 2, y + h + 5, K.tarpLight, K.tarp);
    c.beginPath(); c.moveTo(x - 12, y - 2); c.lineTo(x + w + 12, y - 1.4); c.lineTo(x + w + 11.4, y + h + 5); c.lineTo(x - 11.6, y + h + 4.6); c.closePath(); c.fill();
    const mid = y + (h + 3) / 2;
    c.fillStyle = 'rgba(30,60,100,0.35)'; c.fillRect(x - 11.8, mid, w + 23.4, 1);
    c.fillStyle = 'rgba(160,200,240,0.3)'; c.fillRect(x - 11.8, mid - 0.8, w + 23.4, 0.8);
    c.strokeStyle = 'rgba(30,60,100,0.3)'; c.lineWidth = 0.5; c.beginPath(); c.moveTo(x - 10.6, y - 0.8); c.lineTo(x + w + 10.6, y - 0.2); c.lineTo(x + w + 10, y + h + 3.6); c.lineTo(x - 10.2, y + h + 3.2); c.closePath(); c.stroke();
    for (let i = 0; i < 9; i += 1) {
      const gx = x - 9 + i * ((w + 18) / 8);
      for (const gy of [y - 0.4, y + h + 3.2]) { oval(c, gx, gy, 0.75, 0.75, K.grommet); oval(c, gx, gy, 0.35, 0.35, K.tarpDark); }
    }
  }

  /** A water tote in its steel cage on a pallet: the Goldfish's home, one swimming in it. */
  function aquarium(c, x, y, t) {
    shadow(c, x + 20, y + 21.4, 23, 2.6, 0.45);
    box(c, x + 16.6, y - 2.4, 6.8, 2.6, 0.8, K.slate); box(c, x + 17.4, y - 2.8, 5.2, 1, 0.5, K.slateLight);
    box(c, x - 1.2, y - 1.2, 42.4, 19.6, 1.6, K.cage);
    c.fillStyle = down(c, y, y + 17, '#f2f3f0', '#d4d6d2'); c.beginPath(); c.roundRect(x, y, 40, 17, 1.2); c.fill();
    // Water: the Goldfish swims in it.
    c.save(); c.beginPath(); c.roundRect(x, y + 4, 40, 13, [0, 0, 1.2, 1.2]); c.clip();
    c.fillStyle = down(c, y + 4, y + 17, 'rgba(150,212,234,0.95)', 'rgba(92,170,204,0.95)'); c.fillRect(x, y + 4, 40, 13);
    const right = Math.cos(t / 1100) > 0;
    at(c, x + 20 + Math.sin(t / 1100) * 12, y + 10.4 + Math.sin(t / 420) * 1.2, () => {
      at(c, -2.8, 0, () => shape(c, 'M0 0q-3 -3.4 -4 -2.2q.8 2.2 0 4.4q1 1.2 4 -2.2z', V.C.fin), { turn: Math.sin(t / 110) * 0.3 });
      shape(c, 'M-1.4 -1.4q1.6 -2.2 3 -.4z', V.C.fin);
      oval(c, 0, 0, 3.6, 2.2, V.C.fish); oval(c, 0, -0.7, 2.6, 1, 'rgba(255,220,150,0.45)');
      oval(c, 1.9, -0.4, 0.75, 0.75, '#fff'); oval(c, 2.1, -0.4, 0.4, 0.4, V.C.eye);
    }, { flip: !right });
    for (let i = 0; i < 3; i += 1) { const up = ((t / 2400) + i / 3) % 1; oval(c, x + 9 + i * 0.8 + Math.sin(up * 9) * 0.8, y + 15 - up * 10, 0.4 + up * 0.3, 0.4 + up * 0.3, `rgba(255,255,255,${(0.8 * (1 - up)).toFixed(3)})`); }
    const ripple = Math.sin(t / 500) * 3;
    box(c, x, y + 4, 40, 0.8, 0, K.foam); box(c, x + 9 + ripple, y + 5.8, 6, 0.6, 0.3, 'rgba(226,243,250,0.8)'); box(c, x + 26 - ripple, y + 7, 4, 0.5, 0.25, 'rgba(226,243,250,0.6)');
    c.restore();
    shape(c, `M${x + 3} ${y}h4l-5 17h-2v-4z`, 'rgba(255,255,255,0.3)');
    // The cage bars in front, the tap, the pallet.
    for (let i = 9.6; i < 40; i += 10) box(c, x + i, y, 0.9, 17, 0.3, K.cage);
    box(c, x, y + 8.6, 40, 0.9, 0.3, K.cage);
    box(c, x + 17.6, y + 14.6, 4.8, 2.4, 0.6, K.cable); box(c, x + 19.4, y + 16.4, 1.2, 1.4, 0.4, K.cable);
    c.fillStyle = down(c, y + 18, y + 21, K.plank, K.plankDark); c.beginPath(); c.roundRect(x - 1.4, y + 18, 42.8, 3.2, 0.5); c.fill();
    for (let i = 0; i < 42; i += 10) box(c, x - 0.6 + i, y + 19.4, 3.4, 1.8, 0.3, 'rgba(50,34,18,0.55)');
  }

  /** A traffic cone in a corner of the site. */
  function plant(c, x, y) {
    shadow(c, x + 6, y + 18.4, 8, 2, 0.4);
    box(c, x - 0.4, y + 16.6, 12.8, 2.6, 0.8, K.coneBase); box(c, x - 0.4, y + 16.6, 12.8, 0.6, 0.3, 'rgba(255,255,255,0.18)');
    c.fillStyle = (() => { const g = c.createLinearGradient(x + 2, 0, x + 10, 0); g.addColorStop(0, '#f08a46'); g.addColorStop(0.6, K.cone); g.addColorStop(1, K.coneDark); return g; })();
    c.beginPath(); c.moveTo(x + 1.6, y + 17); c.lineTo(x + 5.2, y + 3.4); c.quadraticCurveTo(x + 6, y + 2.6, x + 6.8, y + 3.4); c.lineTo(x + 10.4, y + 17); c.closePath(); c.fill();
    c.save(); c.clip(); for (const [y0, y1] of [[7.2, 9.2], [11.6, 13.6]]) box(c, x, y + y0, 12, y1 - y0, 0, K.band); c.restore();
    shape(c, `M${x + 5.4} ${y + 4}l-2.8 12.6h1.2z`, 'rgba(255,255,255,0.3)');
  }

  /** A work lamp in a wire cage on its cable; it takes the stage colour. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 33, light);
    line(c, `M${x} 22v8.4`, K.cable, 0.7);
    box(c, x - 2.6, 30, 5.2, 1.4, 0.4, K.steel);
    if (light) soft(c, x, 33.4, 4.4, 4.4, [1, 3, 5].map((i) => parseInt(light.color.slice(i, i + 2), 16)).join(','), 0.6);
    oval(c, x, 33.4, 2.2, 2.4, light ? light.color : K.bulbOff);
    if (light) oval(c, x - 0.4, 32.8, 0.9, 1, '#fffbe8');
    c.strokeStyle = K.steel; c.lineWidth = 0.4;
    c.beginPath(); c.moveTo(x - 2.4, 31.4); c.quadraticCurveTo(x - 3, 34, x - 1, 36); c.moveTo(x + 2.4, 31.4); c.quadraticCurveTo(x + 3, 34, x + 1, 36); c.moveTo(x, 31.4); c.lineTo(x, 36.2); c.moveTo(x - 2.8, 33.4); c.lineTo(x + 2.8, 33.4); c.stroke();
    box(c, x - 1.2, 35.8, 2.4, 0.8, 0.4, K.steel);
  }

  /** A cable reel standing on its flange, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.3);
    c.fillStyle = down(c, y - 6, y - 1.6, K.plank, K.plankDark); c.beginPath(); c.roundRect(x - 7, y - 6, 14, 4.4, [0, 0, 1.4, 1.4]); c.fill();
    c.fillStyle = down(c, y - 14, y - 6, '#454b55', K.cable); c.fillRect(x - 5.6, y - 14, 11.2, 8);
    c.strokeStyle = 'rgba(255,255,255,0.1)'; c.lineWidth = 0.4;
    for (let ly = y - 13; ly < y - 6; ly += 1.2) { c.beginPath(); c.moveTo(x - 5.6, ly); c.quadraticCurveTo(x, ly + 0.5, x + 5.6, ly); c.stroke(); }
    c.fillStyle = down(c, y - 18, y - 13.6, K.plyLight, K.plank); c.beginPath(); c.roundRect(x - 7, y - 17.8, 14, 4, [1.4, 1.4, 0, 0]); c.fill();
    oval(c, x, y - 16, 1.4, 0.7, K.plankDark);
    for (const dx of [-4.6, 4.6]) oval(c, x + dx, y - 15.6, 0.35, 0.35, '#6a5232');
  }

  /** A steel site box with a plywood top: a rugged laptop lights while someone works, a spirit level, a note with the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4.2, 0.5);
    c.fillStyle = down(c, y + 3, y + 14, K.slateLight, K.slateDark);
    c.beginPath(); c.roundRect(x - 15, y + 2, 30, 12, [0, 0, 1.6, 1.6]); c.fill();
    for (const dx of [-11, 0, 11]) box(c, x + dx - 3.6, y + 5, 7.2, 4.4, 0.6, 'rgba(255,255,255,0.06)');
    c.save(); c.beginPath(); c.rect(x - 15, y + 10.6, 30, 1.6); c.clip();
    c.fillStyle = K.yellow; c.fillRect(x - 15, y + 10.6, 30, 1.6);
    for (let i = -15; i < 15; i += 3) { c.fillStyle = K.slateDark; c.beginPath(); c.moveTo(x + i, y + 12.2); c.lineTo(x + i + 1.4, y + 12.2); c.lineTo(x + i + 2.6, y + 10.6); c.lineTo(x + i + 1.2, y + 10.6); c.fill(); }
    c.restore();
    box(c, x - 1.4, y + 6.2, 2.8, 2.4, 0.5, '#c9ced6'); box(c, x - 0.4, y + 7, 0.8, 1, 0.3, K.slateDark);
    // The plywood top.
    box(c, x - 16, y - 2.6, 32, 8, 1.4, K.plyDark);
    c.fillStyle = down(c, y - 3.4, y + 4.2, K.plyLight, K.ply); c.beginPath(); c.roundRect(x - 16, y - 3.4, 32, 7.6, 1.4); c.fill();
    line(c, `M${x - 14} ${y - 1.2}q8 -.8 14 .2t13 -.2M${x - 6} ${y + 3}q5 -.6 11 0`, 'rgba(168,134,80,0.45)', 0.35);
    box(c, x - 14.6, y - 2.9, 29.2, 0.6, 0.3, 'rgba(255,240,210,0.45)');
    // The spirit level in front.
    box(c, x - 5.2, y + 2.4, 10.4, 1.8, 0.5, K.yellowDark); box(c, x - 5.2, y + 2.2, 10.4, 1.4, 0.5, K.yellow);
    box(c, x - 1.2, y + 2.4, 2.4, 1, 0.4, '#d8f2e0'); oval(c, x + Math.sin(t / 900) * 0.4, y + 2.9, 0.45, 0.35, K.bubble);
    // The note, headed with the lens colour.
    at(c, x - 10.4, y, () => {
      box(c, -3.2, -1.7, 6.4, 5, 0.4, 'rgba(50,40,24,0.3)');
      box(c, -3.3, -2.1, 6.4, 5, 0.4, '#f8f3e6'); box(c, -3.3, -2.1, 6.4, 1.5, [0.4, 0.4, 0, 0], accent);
      box(c, -2.4, 0.3, 4.4, 0.4, 0.2, '#b9b1a0'); box(c, -2.4, 1.4, 3.2, 0.4, 0.2, '#b9b1a0');
    }, { turn: -0.07 });
    // The rugged laptop, yellow bumpers at its corners.
    const blink = Math.floor(t / 300) % 2;
    if (lit) soft(c, x + 9.6, y - 4.6, 12, 9, '124,200,230', 0.3);
    box(c, x + 3, y - 0.4, 12.6, 2.6, 0.8, K.laptop); box(c, x + 4.2, y + 0.2, 10.2, 0.8, 0.3, '#454b55');
    box(c, x + 3.4, y - 9.4, 11.8, 9, 1.2, K.laptop);
    c.fillStyle = lit ? (blink ? K.screen : K.screenAlt) : K.screenOff; c.beginPath(); c.roundRect(x + 4.4, y - 8.4, 9.8, 6.8, 0.6); c.fill();
    if (lit) { box(c, x + 5.4, y - 7.2, 5, 0.7, 0.3, '#e8f4fa'); box(c, x + 5.4, y - 5.6, 3 + blink * 2, 0.7, 0.3, '#e8f4fa'); box(c, x + 5.4, y - 4, 4, 0.7, 0.3, 'rgba(232,244,250,0.7)'); }
    shape(c, `M${x + 5} ${y - 8.4}h1.6l-1.8 6.8h-.8z`, 'rgba(255,255,255,0.15)');
    for (const [dx, dy] of [[3.4, -9.4], [13.2, -9.4], [3.4, -1.4], [13.2, -1.4]]) box(c, x + dx, y + dy, 2, 2, 0.6, K.yellow);
  }

  /** The report: a rolled blueprint with an orange band; read, it lies unrolled and greyed, its edge curling. */
  function blueprint(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        box(c, -5, -3, 9.4, 6.4, 0.4, '#a9bcd0');
        c.strokeStyle = 'rgba(232,238,246,0.75)'; c.lineWidth = 0.35;
        c.beginPath(); c.rect(-3.8, -1.8, 4.6, 3.8); c.moveTo(-3.8, 0); c.lineTo(0.8, 0); c.moveTo(-1.6, -1.8); c.lineTo(-1.6, 2); c.stroke();
        box(c, 1.6, -1.4, 1.4, 0.35, 0.15, 'rgba(232,238,246,0.75)'); box(c, 1.6, -0.2, 1.8, 0.35, 0.15, 'rgba(232,238,246,0.75)');
        c.fillStyle = down(c, -3, 3.4, '#c4d2e0', '#8a9bb0'); c.beginPath(); c.roundRect(4, -3.2, 1.6, 6.8, 0.8); c.fill();
        return;
      }
      c.fillStyle = down(c, -2.6, 2.6, '#6f9bd6', '#2f5c98'); c.beginPath(); c.roundRect(-5.2, -2.4, 9.8, 4.8, 2.4); c.fill();
      line(c, 'M-3.6 -1.2H2.6', 'rgba(220,232,248,0.55)', 0.35); line(c, 'M-3 .8H1.4', 'rgba(220,232,248,0.4)', 0.3);
      oval(c, 4.6, 0, 1.4, 2.4, '#e8eef6');
      c.strokeStyle = '#3d6fb0'; c.lineWidth = 0.35; c.beginPath(); c.ellipse(4.7, 0, 0.8, 1.5, 0, 0, TAU); c.stroke(); oval(c, 4.75, 0, 0.3, 0.6, '#3d6fb0');
      box(c, -1.8, -2.6, 1.6, 5.2, 0.4, K.cone); box(c, -1.8, -2.6, 0.5, 5.2, 0.2, 'rgba(255,255,255,0.3)');
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** A Goldfish on the site: a yellow hard hat, a reflective band on its shirt (its vest, in the lens colour). */
  function hardHat(c, { side, back }) {
    const wide = side ? 3.5 : 4.4;
    box(c, -wide + 0.4, 3.6, wide * 2 - 0.8, 1, 0.3, K.reflect); box(c, -wide + 0.4, 4.4, wide * 2 - 0.8, 0.3, 0, 'rgba(120,130,140,0.35)');
    const hx = side ? 0.4 : 0;
    c.fillStyle = down(c, -14, -8, K.hatLight, K.hat);
    c.beginPath(); c.moveTo(hx - 5, -8.6); c.quadraticCurveTo(hx - 5, -13.8, hx, -13.8); c.quadraticCurveTo(hx + 5, -13.8, hx + 5, -8.6); c.closePath(); c.fill();
    box(c, hx - 0.8, -13.8, 1.6, 5, 0.6, K.hatDark);
    if (side) { c.fillStyle = K.hatDark; c.beginPath(); c.moveTo(hx - 5.6, -8.2); c.lineTo(hx + 7.4, -8.4); c.quadraticCurveTo(hx + 6.6, -7.2, hx + 4.6, -7.4); c.lineTo(hx - 5.4, -7.4); c.closePath(); c.fill(); }
    else box(c, hx - 6, -9, 12, 1.5, 0.75, K.hatDark);
    if (!back) oval(c, hx - 2.4, -12, 1.2, 0.6, 'rgba(255,255,255,0.45)', -0.4);
  }

  /** The foreman's safety vest with its reflective band, open over its chest. */
  function vest(c, { side, back }) {
    c.save();
    c.beginPath();
    if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    c.fillStyle = down(c, 2, 12, '#f0cc40', K.vestDark);
    if (side || back) c.fillRect(-8, 2, 16, 10);
    else { c.fillRect(-8, 2, 5.4, 10); c.fillRect(2.6, 2, 5.4, 10); }
    box(c, -8, 7.4, 16, 1.4, 0, K.reflect); box(c, -8, 8.4, 16, 0.4, 0, 'rgba(120,130,140,0.4)');
    if (!side && !back) { box(c, -3, 2, 0.5, 10, 0, 'rgba(120,90,10,0.35)'); box(c, 2.5, 2, 0.5, 10, 0, 'rgba(120,90,10,0.35)'); }
    if (side) box(c, 1.6, 2, 0.5, 10, 0, 'rgba(120,90,10,0.35)');
    c.restore();
  }

  /** The foreman's white hard hat, its brim over the forehead. */
  function foremanHat(c, { side, back }) {
    const hx = side ? 0.2 : 0;
    c.fillStyle = down(c, -6, 1, '#ffffff', K.white);
    c.beginPath(); c.moveTo(hx - 6.2, 1.4); c.quadraticCurveTo(hx - 6, -5.4, hx, -5.6); c.quadraticCurveTo(hx + 6, -5.4, hx + 6.2, 1.4); c.closePath(); c.fill();
    box(c, hx - 1, -5.6, 2, 6.6, 0.8, K.whiteDark);
    if (side) { c.fillStyle = K.whiteDark; c.beginPath(); c.moveTo(hx - 6.8, 1.2); c.lineTo(hx + 9.4, 1); c.quadraticCurveTo(hx + 8.4, 2.6, hx + 6, 2.4); c.lineTo(hx - 6.6, 2.4); c.closePath(); c.fill(); }
    else box(c, hx - 7.8, 0.6, 15.6, 1.9, 0.9, K.whiteDark);
    if (!back) { oval(c, hx - 2.8, -2.8, 1.6, 0.7, 'rgba(255,255,255,0.8)', -0.4); if (!side) { box(c, -2, -3, 4, 1.8, 0.4, K.yellow); box(c, -1.4, -2.6, 2.8, 0.4, 0.2, K.slateDark); } }
  }

  /** Willy's traffic cone, in place of his paper cap. */
  function trafficCone(c) {
    box(c, -5.4, -1.6, 10.8, 2.4, 0.6, K.coneBase); box(c, -5.4, -1.6, 10.8, 0.5, 0.25, 'rgba(255,255,255,0.18)');
    c.fillStyle = (() => { const g = c.createLinearGradient(-4, 0, 4, 0); g.addColorStop(0, '#f08a46'); g.addColorStop(0.6, K.cone); g.addColorStop(1, K.coneDark); return g; })();
    c.beginPath(); c.moveTo(-3.8, -1.4); c.lineTo(-0.7, -11.8); c.quadraticCurveTo(0, -12.6, 0.7, -11.8); c.lineTo(3.8, -1.4); c.closePath(); c.fill();
    c.save(); c.clip(); box(c, -5, -5, 10, 1.8, 0, K.band); box(c, -5, -8.8, 10, 1.4, 0, K.band); c.restore();
    shape(c, 'M-.6 -11.2L-2.8 -1.6H-1.8z', 'rgba(255,255,255,0.3)');
  }

  /** A reflective band across Willy's shirt. */
  function band(c, { side, back }) {
    const wide = side ? 3.5 : 4.4;
    box(c, -wide + 0.3, 2.8, wide * 2 - 0.6, 1.1, 0.3, K.reflect);
    box(c, -wide + 0.3, 3.6, wide * 2 - 0.6, 0.3, 0, 'rgba(120,130,140,0.35)');
    if (!side && !back) box(c, -wide + 0.3, 2.8, wide * 2 - 0.6, 0.3, 0, 'rgba(255,255,255,0.8)');
  }

  V.addTheme('construction', {
    floor, wall, sun, rug, aquarium, lamps: [60, 120, 200, 262], lamp, plant, chair, desk, envelope: blueprint, glow: '60,100,120',
    wear: {
      goldfish: { over: hardHat, hat: true },
      elephant: { body: vest, head: foremanHat },
      dunce: { body: band, cap: trafficCone, fallen: (c) => box(c, -2.6, -3.6, 1.1, 7.2, 0.3, K.reflect) },
    },
  });
}());

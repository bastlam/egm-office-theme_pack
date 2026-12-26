// EGM Office theme pack: the « japanesegarden » room (themes/japanesegarden.js) drawn with smooth vector shapes: a quiet garden in spring.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    blossom: '#f3b6c7', blossomLight: '#fbd9e3', blossomDark: '#dc8ea6', blossomNight: '#8f86a8', branch: '#4a3632',
    bamboo: '#86b35a', bambooDark: '#5e8c3e', bambooLeaf: '#4c8238',
    plaster: '#efe6d2', plasterShade: '#dcd0b6', tile: '#4d5763', tileLight: '#6f7b87', tileDark: '#2e353d',
    stone: '#a9a59b', stoneLight: '#c8c4b9', stoneDark: '#85817a', glow: '#ffd98a', glowHot: '#fff2c4',
    gravel: '#e6e2d8', gravelLow: '#ddd8cb', moss: '#93b36c', mossDark: '#78994f',
    wood: '#8a5a3a', woodLight: '#a8754f', woodDark: '#5c3a25',
    tatami: '#cfc787', tatamiLine: '#b8af6c', tatamiEdge: '#36463a',
    water: '#5a9db0', waterDeep: '#3f7d92', ripple: '#c4e6ee', lily: '#5e9a4a', lilyDark: '#41783a', lotus: '#f6c6d4',
    paper: '#f6efdc', paperOff: '#cfc6b0', frame: '#3b2f2a', ink: '#2a2a30',
    pine: '#3f7a46', pineDark: '#2b5a35', pineLight: '#5a9a5c', pot: '#6a7a8c', potDark: '#4b586a',
  };
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  const mixHex = (a, b, k) => {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`;
  };

  // ----------------------------------------------------------------------------------- the floor

  /** Raked white gravel, almost plain: faint rake lines, three moss patches, the stepping stones. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.gravel, K.gravelLow); c.fillRect(0, top, w, h - top);
    c.fillStyle = down(c, top, top + 6, 'rgba(120,110,90,0.25)', 'rgba(120,110,90,0)'); c.fillRect(0, top, w, 6);
    c.strokeStyle = 'rgba(170,160,140,0.22)'; c.lineWidth = 0.4;
    for (let y = top + 9; y < h; y += 16) { c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y - 0.8, w * 0.6, y + 0.8, w, y); c.stroke(); }
    for (const [mx, my] of [[28, 71], [292, 125], [80, 171]]) {
      oval(c, mx, my, 6.4, 2, 'rgba(120,153,79,0.75)'); oval(c, mx - 1, my - 0.4, 5, 1.5, K.moss);
      for (let i = 0; i < 4; i += 1) oval(c, mx - 3 + i * 2, my - 0.6 + (i % 2) * 0.8, 0.5, 0.4, K.mossDark);
    }
    // Stepping stones from the gate up to the tatami.
    for (let y = top + 42, i = 0; y < h - 6; y += 10, i += 1) {
      const sx = w / 2 + (i % 2 ? 3 : -2) + 0.5;
      oval(c, sx + 0.4, y + 3.6, 5.6, 3, 'rgba(90,80,64,0.25)');
      c.fillStyle = down(c, y, y + 6, K.stoneLight, K.stone); c.beginPath(); c.ellipse(sx, y + 3, 5.4, 2.9, (i % 3 - 1) * 0.08, 0, TAU); c.fill();
      oval(c, sx - 1.4, y + 2, 2, 0.8, 'rgba(255,255,255,0.25)');
    }
    // The wooden garden gate under its small tiled roof, at the bottom edge.
    const gy = h - 10;
    for (const px of [146, 172]) box(c, px, gy - 1, 3, 12, 0.6, K.woodDark);
    for (const lx of [149, 160]) {
      c.fillStyle = down(c, gy, h, K.woodLight, K.wood); c.fillRect(lx, gy, 11, 11);
      for (let i = 2; i < 11; i += 3) box(c, lx + i, gy, 0.6, 11, 0, 'rgba(92,58,37,0.6)');
      box(c, lx, gy + 2, 11, 0.9, 0, K.woodDark); box(c, lx, gy + 7, 11, 0.9, 0, K.woodDark);
    }
    oval(c, 160, gy + 4.6, 0.8, 0.8, K.frame);
    c.fillStyle = down(c, gy - 5, gy - 2, K.tileLight, K.tile);
    c.beginPath(); c.moveTo(142, gy - 2); c.quadraticCurveTo(146, gy - 3, 147, gy - 5.4); c.lineTo(173, gy - 5.4); c.quadraticCurveTo(174, gy - 3, 178, gy - 2); c.closePath(); c.fill();
    for (let x = 148; x < 173; x += 3) box(c, x, gy - 5, 0.5, 2.8, 0.2, 'rgba(46,53,61,0.5)');
    box(c, 143, gy - 2.2, 34, 0.8, 0.4, K.tileDark);
  }

  // ------------------------------------------------------------------------------------ the wall

  function cherry(c, cx, night) {
    const b = night ? K.blossomNight : K.blossom;
    line(c, `M${cx} 22Q${cx - 0.6} 14 ${cx + 0.6} 9M${cx} 13Q${cx - 4} 10 ${cx - 7} 9M${cx + 0.4} 11Q${cx + 4} 8 ${cx + 8} 7`, night ? '#2e2630' : K.branch, 1.4);
    for (const [dx, dy, rx, ry] of [[-9, 6.6, 5.4, 3.4], [0, 4.4, 6.6, 3.8], [8.6, 5, 5.8, 3.4], [-6, 10.6, 4.6, 2.6], [9, 10, 4.8, 2.4], [-1, 8.4, 4, 2.4]]) {
      oval(c, cx + dx, dy, rx, ry, night ? '#7a7296' : K.blossomDark);
      oval(c, cx + dx - 0.4, dy - 0.5, rx * 0.9, ry * 0.85, b);
    }
    if (!night) for (const [dx, dy] of [[-10, 5.4], [-3, 2.6], [6, 3.4], [9.4, 8.6], [-7.6, 9.6], [2, 6]]) oval(c, cx + dx, dy, 1.4, 0.8, K.blossomLight);
  }

  function stoneLantern(c, x, night) {
    const s = night ? '#6d6c74' : K.stone, sd = night ? '#55545c' : K.stoneDark;
    box(c, x - 3.4, 36, 7.8, 3, 0.6, sd); box(c, x - 1.2, 31, 3.4, 5.2, 0.4, s);
    box(c, x - 2.4, 27.6, 5.8, 3.6, 0.6, s);
    box(c, x - 0.8, 28.2, 2.6, 2.2, 0.3, night ? K.glowHot : sd);
    if (night) soft(c, x + 0.5, 29.4, 6, 5, '255,217,138', 0.6);
    shape(c, `M${x - 4.6} 27.8Q${x + 0.5} 24.4 ${x + 5.6} 27.8z`, sd);
    oval(c, x + 0.5, 24.8, 0.9, 1, sd);
  }

  /** The garden wall: sky, misty mountains and a pagoda, cherry trees and bamboo behind a plastered wall. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, 22, '#0f1430', '#1e2648') : down(c, 0, 22, '#bcd9e4', '#e2eef0'); c.fillRect(0, 0, w, height);
    if (night) {
      for (let i = 0; i < 20; i += 1) { const sx = pick(i, 77) % w; if (sx > 138 && sx < 182) continue; oval(c, sx, 1 + pick(77, i) % 11, 0.3, 0.3, '#e8ecff'); }
      soft(c, 116, 6, 9, 9, '246,241,212', 0.35); oval(c, 116, 6, 3.6, 3.6, '#f6f1d4'); oval(c, 115, 5, 0.9, 0.7, '#e4dcb8'); oval(c, 117.4, 7.2, 0.7, 0.6, '#e4dcb8');
    }
    // Mountains in the mist, and the far roofline of a pagoda.
    for (const [layer, colour] of [[0, night ? '#2a3354' : '#c4d2d8'], [1, night ? '#222a48' : '#a9bcc6']]) {
      c.fillStyle = colour; c.beginPath(); c.moveTo(0, 22);
      for (let x = 0; x <= w; x += 4) c.lineTo(x, layer ? 16 - 3 * Math.sin(x / 23 + 2) : 11 - 4 * Math.sin(x / 37) - 2 * Math.sin(x / 13));
      c.lineTo(w, 22); c.closePath(); c.fill();
    }
    const pg = night ? '#262c48' : '#8b9aa6';
    line(c, 'M252.5 9V5.4', pg, 0.6);
    for (const [dy, hw] of [[9, 5], [13, 7], [17, 9]]) {
      shape(c, `M${252.5 - hw - 1} ${dy + 0.8}Q${252.5 - hw} ${dy} ${252.5 - hw + 1} ${dy}H${252.5 + hw - 1}Q${252.5 + hw} ${dy} ${252.5 + hw + 1} ${dy + 0.8}z`, pg);
      box(c, 252.5 - hw + 2, dy + 0.8, hw * 2 - 4, 3.2, 0, pg);
    }
    c.fillStyle = down(c, 14, 22, night ? 'rgba(60,70,100,0)' : 'rgba(232,239,240,0)', night ? 'rgba(60,70,100,0.6)' : 'rgba(232,239,240,0.85)'); c.fillRect(0, 14, w, 8);
    // Cherry trees (none behind the pond) and the bamboo grove on the right.
    for (const cx of [28, 92, 212]) cherry(c, cx, night);
    for (let sx = 280; sx < w; sx += 5) {
      const top = 1 + (pick(sx, 5) % 5);
      const g = night ? '#3a5040' : sx % 10 ? K.bamboo : K.bambooDark;
      box(c, sx, top, 1.8, 22 - top, 0.8, g);
      for (let ny = top + 4; ny < 21; ny += 6) box(c, sx - 0.2, ny, 2.2, 0.6, 0.3, night ? '#2a3a30' : K.bambooDark);
      for (const [lx, ly, turn] of [[2.6, top + 3, -0.3], [-1.6, top + 8, 0.4]]) at(c, sx + lx, ly, () => oval(c, 0, 0, 2.2, 0.6, night ? '#2e4434' : K.bambooLeaf), { turn });
    }
    // The wall: its tiled coping, the plaster between wooden posts, a stone base.
    c.fillStyle = down(c, 20, 24.6, night ? '#3a4250' : K.tileLight, night ? '#262c36' : K.tile); c.fillRect(0, 20.4, w, 4);
    box(c, 0, 19.8, w, 1, 0.4, night ? '#1e232a' : K.tileDark);
    for (let x = 1; x < w; x += 4) box(c, x, 21.4, 2.2, 2.4, 1, night ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.12)');
    box(c, 0, 24.2, w, 0.9, 0, night ? '#1e232a' : K.tileDark);
    c.fillStyle = down(c, 25, 36, night ? '#8d8a8a' : K.plaster, night ? '#7d7a7a' : '#e6dcc6'); c.fillRect(0, 25, w, 11);
    c.fillStyle = down(c, 25, 27.4, 'rgba(60,50,30,0.25)', 'rgba(60,50,30,0)'); c.fillRect(0, 25, w, 2.4);
    for (let x = 0; x < w; x += 64) { c.fillStyle = down(c, 25, 36, night ? '#5a4030' : K.woodLight, night ? '#45301f' : K.wood); c.fillRect(x + 30, 25, 2, 11); }
    c.fillStyle = down(c, 36, 40, night ? '#7d7c84' : K.stoneLight, night ? '#5e5d66' : K.stone); c.fillRect(0, 36, w, 4);
    for (let x = 0; x < w; x += 11) box(c, x + (pick(x, 9) % 3), 36.8, 0.5, 3.2, 0, night ? '#4e4d55' : K.stoneDark);
    stoneLantern(c, 16, night); stoneLantern(c, 304, night);
  }

  // -------------------------------------------------------------------------------- the koi pond

  function aquarium(c, x, y, t) {
    c.fillStyle = down(c, y - 2.6, y + 23, K.stoneLight, K.stoneDark); c.beginPath(); c.roundRect(x - 3.4, y - 2.8, 46.8, 26, 5); c.fill();
    for (const [sx, sy, rx] of [[3, -1.6, 2.4], [14, -1.9, 3], [27, -1.6, 2.6], [37, -1.4, 2], [-1.8, 9, 1], [41.8, 10, 1]]) oval(c, x + sx, y + sy, rx, 0.7, 'rgba(255,255,255,0.3)');
    V.tank(c, x, y, t, { tall: 20, water: ['#6fb0c0', K.waterDeep], sand: ['#7aa0a0', '#6a9090'], stones: [K.stoneDark, K.stone], weeds: [K.lilyDark, K.lily], shine: 0.8 });
    c.save(); c.beginPath(); c.roundRect(x, y, 40, 20, 2); c.clip();
    // A ring of ripples growing then fading.
    const k = (t % 1500) / 1500;
    c.globalAlpha = 1 - k;
    c.strokeStyle = K.ripple; c.lineWidth = 0.5;
    for (const r of [k * 6, k * 3.4]) { c.beginPath(); c.ellipse(x + 28, y + 7.4, r + 0.4, (r + 0.4) * 0.45, 0, 0, TAU); c.stroke(); }
    c.globalAlpha = 1;
    // Water lilies, one in flower, and a petal drifting across.
    for (const [lx, ly, r] of [[6, 15.4, 3.2], [33.4, 16.4, 2.8]]) { shape(c, `M${x + lx} ${y + ly}m-${r} 0a${r} ${r * 0.55} 0 1 0 ${r * 2} 0a${r} ${r * 0.55} 0 1 0 -${r * 2} 0z`, K.lily); shape(c, `M${x + lx} ${y + ly}l${r} -${r * 0.3}l0 ${r * 0.4}z`, K.waterDeep); }
    for (let i = 0; i < 5; i += 1) at(c, x + 6, y + 13.6, () => oval(c, 0, -1, 0.7, 1.2, K.lotus), { turn: (i - 2) * 0.45 });
    oval(c, x + 6, y + 13.8, 0.5, 0.5, '#f7d36a');
    const px = x + 2 + (t / 180) % 36, py = y + 2.6 + Math.sin(t / 300);
    at(c, px, py, () => oval(c, 0, 0, 1.1, 0.6, K.blossom), { turn: Math.sin(t / 400) });
    c.restore();
  }

  // ------------------------------------------------------------------- lamps, corners, furniture

  /** A paper lantern hanging on its cord, swaying a little, lit with the stage colour. */
  function lamp(c, x, light, t = 0) {
    const sway = Math.sin(t / 900 + x) * 0.08;
    if (light) V.lampGlow(c, x, 34, light);
    at(c, x, 24.6, () => {
      line(c, 'M0 0V5.6', K.frame, 0.4);
      const paper = light ? mixHex(K.paper, light.color, 0.55) : K.paperOff;
      if (light) soft(c, 0, 9, 6, 6, '255,217,138', 0.3 * Math.max(0, light.strength));
      c.fillStyle = paper; c.beginPath(); c.ellipse(0, 9.2, 3.6, 3.9, 0, 0, TAU); c.fill();
      oval(c, -1, 8, 1.2, 2.4, 'rgba(255,255,255,0.3)');
      c.strokeStyle = light ? 'rgba(90,60,30,0.4)' : 'rgba(60,50,40,0.4)'; c.lineWidth = 0.3;
      for (const ry of [7.4, 9.2, 11]) { c.beginPath(); c.ellipse(0, ry, 3.5 * Math.cos((ry - 9.2) / 4), 0.6, 0, 0, Math.PI); c.stroke(); }
      box(c, -2, 5.2, 4, 0.9, 0.3, K.frame); box(c, -2, 12.6, 4, 0.9, 0.3, K.frame);
      line(c, 'M0 13.5v1.4', light ? '#c8442c' : K.frame, 0.4);
    }, { turn: sway });
  }

  /** Corners: bonsai pines at the top, a bamboo clump bottom left, a stone lantern bottom right. */
  function plant(c, x, y, t) {
    if (y < 100) {
      shadow(c, x + 6, y + 19.4, 7.4, 1.8, 0.35);
      c.fillStyle = down(c, y + 14, y + 19.4, K.pot, K.potDark); c.beginPath(); c.roundRect(x + 1, y + 14.4, 10, 4.6, [0.4, 0.4, 1.4, 1.4]); c.fill();
      box(c, x - 0.2, y + 13.8, 12.4, 1.6, 0.6, '#7a8a9c');
      box(c, x + 2, y + 19, 2, 1, 0.3, K.potDark); box(c, x + 8, y + 19, 2, 1, 0.3, K.potDark);
      line(c, `M${x + 6} ${y + 14}Q${x + 4.6} ${y + 11} ${x + 6.4} ${y + 8.6}Q${x + 8} ${y + 6.4} ${x + 7.4} ${y + 4}`, K.woodDark, 1.5);
      line(c, `M${x + 5.6} ${y + 11.4}Q${x + 3.6} ${y + 10.4} ${x + 2.4} ${y + 8.6}`, K.woodDark, 0.8);
      const sway = Math.sin(t / 1600 + x) * 0.3;
      for (const [px, py, rx] of [[3, 7.6, 3.4], [9, 4.2, 3.4], [5, 1.8, 3]]) {
        oval(c, x + px + sway, y + py + 0.6, rx, 1.6, K.pineDark);
        oval(c, x + px + sway, y + py, rx * 0.92, 1.4, K.pine);
        oval(c, x + px - 0.6 + sway, y + py - 0.5, rx * 0.5, 0.6, K.pineLight);
      }
      return;
    }
    if (x < 100) {
      shadow(c, x + 6, y + 19.4, 7.4, 1.8, 0.35);
      oval(c, x + 6, y + 18.4, 5.4, 1.8, K.stoneDark); oval(c, x + 6, y + 17.6, 4.6, 1.2, K.moss);
      for (const [sx, sy, k] of [[2.6, 2, 0], [5.6, 0, 1], [8.6, 3, 2]]) {
        const sw = Math.sin(t / 1300 + k * 1.3 + x) * 0.04;
        at(c, x + sx, y + 18, () => {
          box(c, -0.9, -(18 - sy), 1.8, 18 - sy, 0.8, K.bamboo);
          box(c, -0.4, -(18 - sy), 0.4, 18 - sy, 0.2, 'rgba(255,255,255,0.25)');
          for (let ny = -(18 - sy) + 4; ny < -2; ny += 5) box(c, -1.1, ny, 2.2, 0.6, 0.3, K.bambooDark);
          at(c, k === 1 ? -1.6 : 1.8, -(18 - sy) + 2.6, () => oval(c, 0, 0, 2.4, 0.6, K.bambooLeaf), { turn: k === 1 ? 0.4 : -0.4 });
        }, { turn: sw });
      }
      return;
    }
    shadow(c, x + 6, y + 19.6, 7, 1.8, 0.4);
    box(c, x + 1.6, y + 16.8, 8.8, 3.2, 0.8, K.stoneDark); box(c, x + 4, y + 11, 4, 6, 0.4, K.stone);
    c.fillStyle = down(c, y + 7, y + 11, K.stoneLight, K.stone); c.beginPath(); c.roundRect(x + 2, y + 7, 8, 4.2, 0.6); c.fill();
    box(c, x + 4, y + 7.8, 4, 2.4, 0.4, K.stoneDark);
    c.fillStyle = down(c, y + 2.4, y + 7.2, K.stoneLight, K.stoneDark);
    c.beginPath(); c.moveTo(x - 0.4, y + 7.2); c.quadraticCurveTo(x + 2, y + 5.4, x + 4.4, y + 3); c.lineTo(x + 7.6, y + 3); c.quadraticCurveTo(x + 10, y + 5.4, x + 12.4, y + 7.2); c.closePath(); c.fill();
    oval(c, x + 6, y + 2.2, 1.2, 1.3, K.stoneDark);
    oval(c, x + 2.6, y + 19, 1.8, 0.8, K.moss);
  }

  /** A low wooden backrest with a woven panel. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 8.4, 2.6, 0.22);
    c.fillStyle = down(c, y - 16, y - 5, K.woodLight, K.woodDark); c.beginPath(); c.roundRect(x - 6.6, y - 15.6, 13.2, 10.4, 1.6); c.fill();
    c.fillStyle = down(c, y - 14, y - 6.6, '#d8d08e', K.tatami); c.beginPath(); c.roundRect(x - 5.2, y - 14, 10.4, 7.4, 0.8); c.fill();
    for (let i = 0; i < 4; i += 1) box(c, x - 5.2, y - 12.8 + i * 1.8, 10.4, 0.4, 0, K.tatamiLine);
    box(c, x - 7.2, y - 16.4, 14.4, 1.4, 0.7, K.woodDark);
  }

  /** A low writing table: a silk cloth of the lens colour, a scroll, an ink stone and a brush, an andon lantern. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 18, 3.2, 0.4);
    for (const k of [-1, 1]) box(c, x + k * 11.6 - 1.4, y + 9, 2.8, 5, 0.6, K.woodDark);
    c.fillStyle = down(c, y + 2, y + 11, K.wood, '#74482e'); c.beginPath(); c.roundRect(x - 14, y + 1.6, 28, 9, [0, 0, 1.4, 1.4]); c.fill();
    box(c, x - 14, y + 9.6, 28, 1, [0, 0, 1.4, 1.4], K.woodDark);
    c.fillStyle = down(c, y - 2.4, y + 2, '#bd8a62', K.woodLight); c.beginPath(); c.roundRect(x - 15, y - 2.4, 30, 4.4, 1.2); c.fill();
    box(c, x - 15, y + 1.4, 30, 0.6, 0, 'rgba(60,36,22,0.5)');
    box(c, x - 14, y - 2, 28, 0.5, 0.25, 'rgba(255,240,215,0.45)');
    // The silk cloth of the lens colour hanging from the front.
    c.fillStyle = accent; c.beginPath(); c.roundRect(x - 10.4, y + 1.6, 7.6, 6.4, [0, 0, 0.8, 0.8]); c.fill();
    box(c, x - 10.4, y + 1.6, 7.6, 1, 0, 'rgba(255,255,255,0.35)'); box(c, x - 10.4, y + 7, 7.6, 1, [0, 0, 0.8, 0.8], 'rgba(0,0,0,0.25)');
    for (let i = 0; i < 4; i += 1) box(c, x - 9.8 + i * 2, y + 8, 0.4, 1, 0.2, accent);
    // The scroll with its ribbon of the lens colour, the ink stone and the brush.
    box(c, x - 13.2, y - 2.6, 9.6, 2.2, 1, K.paper); oval(c, x - 13.2, y - 1.5, 0.7, 1.1, K.woodDark); oval(c, x - 3.6, y - 1.5, 0.7, 1.1, K.woodDark);
    box(c, x - 11.6, y - 1.8, 5, 0.4, 0.2, K.paperOff); box(c, x - 9, y - 2.8, 1.2, 2.6, 0.3, accent);
    box(c, x - 2.4, y - 1.6, 4.4, 1.6, 0.5, K.ink); oval(c, x - 1.4, y - 1, 0.9, 0.5, '#4b4b55');
    line(c, `M${x + 1.6} ${y - 0.6}L${x + 0.8} ${y - 4.6}`, K.woodLight, 0.6); shape(c, `M${x + 0.8} ${y - 4.6}l-.5 -1.4l.9 .2z`, K.ink);
    // The andon lantern on its feet; it glows and flickers while someone works.
    const flick = lit ? 0.85 + 0.15 * Math.sin(t / 170) : 0;
    if (lit) soft(c, x + 9, y - 5.6, 11, 10, '255,217,138', 0.38 * flick);
    box(c, x + 4.2, y - 11.8, 9.6, 11.8, 0.6, K.frame);
    c.fillStyle = lit ? down(c, y - 11, y - 1, K.glowHot, K.glow) : K.paperOff; c.fillRect(x + 5, y - 11, 8, 10);
    if (lit) { c.globalAlpha = 1 - flick; box(c, x + 5, y - 11, 8, 10, 0, K.glow); c.globalAlpha = 1; }
    box(c, x + 8.7, y - 11, 0.6, 10, 0, K.frame); box(c, x + 5, y - 6.3, 8, 0.6, 0, K.frame);
    box(c, x + 3.6, y - 12.6, 10.8, 1.2, 0.5, K.woodDark);
    box(c, x + 4.4, y - 1, 1, 1.4, 0.3, K.woodDark); box(c, x + 12.6, y - 1, 1, 1.4, 0.3, K.woodDark);
  }

  /** Two tatami mats in front of the head gardener's table, their dark cloth borders. */
  function rug(c, x, y, w, h) {
    const x0 = x - 6, w0 = w + 12;
    box(c, x0 + 0.6, y + 0.8, w0, h, 0.6, 'rgba(80,70,40,0.25)');
    for (const [mx, mw] of [[x0, w0 / 2], [x0 + w0 / 2, w0 / 2]]) {
      c.fillStyle = down(c, y, y + h, '#d8d08e', K.tatami); c.fillRect(mx, y, mw, h);
      for (let j = 3; j < h - 2; j += 1.6) box(c, mx + 0.6, y + j, mw - 1.2, 0.3, 0, 'rgba(160,150,90,0.35)');
    }
    box(c, x0, y, w0, 1.8, 0.3, K.tatamiEdge); box(c, x0, y + h - 1.8, w0, 1.8, 0.3, K.tatamiEdge);
    box(c, x0 + w0 / 2 - 0.5, y, 1, h, 0, K.tatamiEdge);
    for (const mx of [x0, x0 + w0 / 2]) for (let i = 3; i < w0 / 2; i += 4) { box(c, mx + i, y + 0.6, 1.2, 0.5, 0.2, 'rgba(255,255,255,0.25)'); box(c, mx + i, y + h - 1.2, 1.2, 0.5, 0.2, 'rgba(255,255,255,0.25)'); }
  }

  /** The report: a folded pink paper crane; read, the sheet lies unfolded, its creases showing, greyed. */
  function paperCrane(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        box(c, -4.6, -3, 9.2, 6.2, 0.4, '#d6d0c6');
        line(c, 'M-4.2 2.8L4.2 -2.6M-4.6 0H4.6M0 -3V3.2', '#aea79b', 0.35);
        shape(c, 'M-4.6 -3h2l-2 2z', '#e8a9bb');
        return;
      }
      shape(c, 'M-1.6 -1Q0 -4 1.8 -1.2L.6 1.4H-.8z', '#fbc6d6');
      shape(c, 'M-1.6 -1L-.8 1.4H.6L1.8 -1.2L0 -.2z', '#f08cab');
      shape(c, 'M-1 1L-5 -1.8L-4.4 -.8L-3.6 2.6z', '#c9617f');
      shape(c, 'M-4.4 -.8L-5.6 -2.6L-4.6 -2.4z', '#c9617f');
      shape(c, 'M.6 1.2L4.8 .2L5.2 -1L3.6 2.6z', '#c9617f');
      shape(c, 'M-3.6 2.6L-1 1H.6L3.6 2.6L0 3.4z', '#f08cab');
      line(c, 'M-3.4 2.6Q0 3.8 3.4 2.6', '#c9617f', 0.3);
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  const U = {
    straw: '#d8bd78', strawShade: '#b39550', strawDark: '#8c7238', strawLight: '#ecd89c', indigo: '#2f3f6b', indigoLight: '#4a5d8f',
    collar: '#e9e2cf', sash: '#b07a3a', band: '#f7f4ea', bandKnot: '#d9d2bd',
  };

  /** The head gardener's indigo work jacket, its light collar and a sash. */
  function jacket(c, { side, back }) {
    c.save();
    c.beginPath(); if (side) c.roundRect(-5.8, 2, 11, 9.4, 4.4); else c.roundRect(-6.8, 2.4, 13.6, 9, 4.2);
    c.clip();
    c.fillStyle = down(c, 2, 12, U.indigoLight, U.indigo); c.fillRect(-8, 2, 16, 10);
    box(c, -8, 8, 16, 1.4, 0, U.sash);
    if (!back && !side) { shape(c, 'M-3.4 2.2L0 8L-1 8L-4.6 2.6z', U.collar); shape(c, 'M3.4 2.2L0 8L1 8L4.6 2.6z', U.collar); }
    else if (side) shape(c, 'M2.6 2.2L4.6 8H3.4L1.4 2.4z', U.collar);
    else box(c, -3, 2.2, 6, 1, 0.5, U.collar);
    c.restore();
  }

  /** The head gardener's wide straw hat, a shallow cone; it tips when he is happy. */
  function strawHat(c, { side, mode, t }) {
    at(c, side ? -0.4 : 0, 1, () => {
      c.fillStyle = down(c, -6, 0, U.strawLight, U.straw);
      c.beginPath(); c.moveTo(-11, 0.2); c.quadraticCurveTo(-5, -2.4, -0.6, -6); c.lineTo(0.6, -6); c.quadraticCurveTo(5, -2.4, 11, 0.2); c.quadraticCurveTo(0, 1.6, -11, 0.2); c.fill();
      c.strokeStyle = 'rgba(140,114,56,0.5)'; c.lineWidth = 0.3;
      for (const k of [-7, -3.6, 0, 3.6, 7]) { c.beginPath(); c.moveTo(k, 0.6 - Math.abs(k) * 0.08); c.lineTo(k * 0.08, -5.8); c.stroke(); }
      line(c, 'M-11 .2Q0 1.6 11 .2', U.strawDark, 0.6);
      oval(c, 0, -6, 0.9, 0.5, U.strawShade);
    }, { turn: mode === 'happy' ? Math.sin(t / 130) * 0.1 : 0 });
  }

  /** An apprentice's white headband knotted on the side, and a dark sash over the lens shirt. */
  function headband(c, { side, back }) {
    if (side) {
      line(c, 'M-5.4 -6.6Q0 -8.4 5 -7', U.band, 1.3);
      line(c, 'M-5.4 -6.6l-1.6 1.6M-5.4 -6.6l-1.8 .2', U.bandKnot, 0.6);
      box(c, -3.6, 4.6, 7.2, 1.2, 0.5, U.indigo);
      return;
    }
    line(c, back ? 'M-5.6 -6.6Q0 -8.6 5.6 -6.6' : 'M-5.6 -7Q0 -9.6 5.6 -7', U.band, 1.3);
    if (!back) line(c, 'M-4 -8.2Q0 -9.6 4 -8.2', 'rgba(220,40,40,0.6)', 0.4);
    oval(c, 5.6, -6.8, 0.8, 0.7, U.bandKnot);
    line(c, 'M5.8 -6.6l1.4 1.8M5.8 -6.6l1.8 .6', U.bandKnot, 0.6);
    box(c, -4.4, 4.6, 8.8, 1.2, 0.5, U.indigo);
  }

  // Willy is a tanuki in a little straw hat, drawn in his place (the pixel room never draws Willy).
  const T = { fur: '#8c7760', furTop: '#a08a70', furShade: '#6c5a48', furLight: '#dccdb4', mask: '#3a2e28', shine: '#fff7e6', ring: '#4a3c32', leaf: '#c8442c', leafDark: '#962f1e' };

  function kasa(c) {
    c.fillStyle = down(c, -3.4, 0.6, U.strawLight, U.straw);
    c.beginPath(); c.moveTo(-4.8, 0.4); c.quadraticCurveTo(-2.2, -1, -0.4, -3.4); c.lineTo(0.4, -3.4); c.quadraticCurveTo(2.2, -1, 4.8, 0.4); c.quadraticCurveTo(0, 1.2, -4.8, 0.4); c.fill();
    line(c, 'M-4.8 .4Q0 1.2 4.8 .4', U.strawDark, 0.45);
    c.strokeStyle = 'rgba(140,114,56,0.5)'; c.lineWidth = 0.25;
    for (const k of [-2.6, 0, 2.6]) { c.beginPath(); c.moveTo(k, 0.6); c.lineTo(k * 0.1, -3.2); c.stroke(); }
    oval(c, 0, -3.4, 0.5, 0.35, U.strawShade);
  }

  function tail(c, x, y, sway, upright) {
    at(c, x, y, () => {
      c.fillStyle = T.fur; c.beginPath(); c.ellipse(0, 0, upright ? 1.9 : 3.4, upright ? 3.6 : 2, 0, 0, TAU); c.fill();
      c.save(); c.beginPath(); c.ellipse(0, 0, upright ? 1.9 : 3.4, upright ? 3.6 : 2, 0, 0, TAU); c.clip();
      if (upright) { box(c, -2, -1.4, 4, 0.9, 0, T.ring); box(c, -2, 0.6, 4, 0.9, 0, T.ring); box(c, -2, 2.4, 4, 1.4, 0, T.mask); }
      else { box(c, -1.6, -2, 0.9, 4, 0, T.ring); box(c, 0.4, -2, 0.9, 4, 0, T.ring); box(c, 2.2, -2, 1.4, 4, 0, T.mask); }
      c.restore();
    }, { turn: sway });
  }

  function tanuki(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    const wag = asleep ? 0 : Math.sin(t / 300) * 0.18;
    if (!seated) shadow(c, x, y + 10.2, 7.4, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      // The bushy ringed tail, behind him.
      if (side) tail(c, -5, 4.6, -0.3 + wag, false);
      else if (!back) { if (seated) tail(c, 5.6, 4, wag * 0.5, true); else tail(c, 6, 3.6, -0.4 + wag, false); }
      if (!seated) V.legs(c, walking || angry, t, side, T.mask);
      const arm = (k) => at(c, k * (side ? 0.6 : 4.2), 1.6, () => { box(c, -1.1, 0, 2.2, 4.2, 1.1, T.mask); oval(c, 0, 4.3, 1.1, 1, T.mask); }, { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      // A plump body, a lighter belly.
      c.fillStyle = down(c, -1, 7.6, T.furTop, T.fur); c.beginPath(); c.ellipse(0, 3.6, side ? 4.2 : 5, 4.2, 0, 0, TAU); c.fill();
      oval(c, 0, 6.6, side ? 3.6 : 4.4, 1.2, 'rgba(60,40,30,0.18)');
      if (!back) oval(c, side ? 1.6 : 0, 3.8, side ? 2 : 2.6, 2.8, T.furLight);
      if (side) arm(1); else { arm(-1); arm(1); }
      if (back) tail(c, 0, 5.4, wag * 0.5, true);
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (side) {
          oval(c, -0.6, -7.2, 1.7, 1.7, T.mask); oval(c, -0.6, -7, 0.8, 0.8, T.furShade);
          oval(c, 0.4, -3.6, 4.6, 4.3, T.fur); oval(c, 0.4, -5.6, 3.4, 2, T.furTop);
          shape(c, 'M2.6 -3.2Q4.2 -4.4 6 -2.8Q5.4 -1 3 -1z', T.furLight);
          oval(c, 6, -2.8, 0.7, 0.6, T.mask);
          oval(c, 2.4, -3.8, 1.9, 1.3, T.mask, -0.2);
          if (asleep) line(c, 'M1.6 -3.8q.8 .7 1.6 0', T.furLight, 0.5);
          else if (V.blinks(t, 11)) line(c, 'M1.6 -3.8h1.6', T.furLight, 0.5);
          else { oval(c, 2.6, -3.9, 0.6, 0.7, '#14100c'); oval(c, 2.8, -4.1, 0.25, 0.25, T.shine); }
          line(c, angry ? 'M3.6 -1.2q.8 -.5 1.6 0' : 'M3.6 -1.4q.8 .6 1.6 0', T.mask, 0.45);
          if (angry) line(c, 'M1.2 -5.6L3.4 -4.8', T.mask, 0.6);
        } else {
          for (const k of [-1, 1]) { oval(c, k * 3.6, -7.2, 1.7, 1.7, T.mask); if (!back) oval(c, k * 3.6, -7, 0.8, 0.8, T.furShade); }
          oval(c, 0, -3.6, 5, 4.4, T.fur); oval(c, 0, -5.6, 3.8, 2.2, T.furTop);
          if (back) { oval(c, 0, -2.4, 3.4, 1.6, T.furShade); }
          else {
            oval(c, 0, -5.8, 1.1, 1, T.furLight);
            for (const k of [-1, 1]) oval(c, k * 2.1, -3.7, 2, 1.4, T.mask, k * 0.3);
            if (asleep) line(c, 'M-2.8 -3.6q.8 .8 1.6 0M1.2 -3.6q.8 .8 1.6 0', T.furLight, 0.55);
            else if (V.blinks(t, 11)) line(c, 'M-2.8 -3.7h1.5M1.3 -3.7h1.5', T.furLight, 0.55);
            else for (const k of [-1, 1]) { oval(c, k * 2, -3.8, 0.65, 0.75, '#14100c'); oval(c, k * 2 + 0.25, -4.05, 0.26, 0.26, T.shine); }
            oval(c, 0, -1.4, 2.4, 1.6, T.furLight);
            oval(c, 0, -2, 0.8, 0.6, T.mask);
            if (asleep) oval(c, 0, -0.6, 0.5, 0.5, T.mask);
            else line(c, angry ? 'M-1 -.3q1 -.8 2 0' : 'M-1 -.9q.5 .6 1 0q.5 .6 1 0', T.mask, 0.45);
            if (angry) line(c, 'M-3.4 -6L-1.2 -5.2M3.4 -6L1.2 -5.2', T.mask, 0.7);
            if (angry) { oval(c, -3.4, -1.8, 1, 0.6, 'rgba(232,84,72,0.6)'); oval(c, 3.4, -1.8, 1, 0.6, 'rgba(232,84,72,0.6)'); }
          }
        }
        // The little straw hat between the ears.
        at(c, side ? 0.2 : 0, -7.6, () => kasa(c), { turn: asleep ? 0.2 : Math.sin(t / 500) * 0.08 + swing * 0.05 });
      });
    }, { flip: dir === 'left' });
  }

  /** The tanuki flat on the gravel, crossed-out eyes, his hat rolled off rocking, a maple leaf drifting up. */
  function tanukiFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 15, 3);
    at(c, x, y + 6.6, () => {
      tail(c, -14, 0.6, Math.sin(t / 300) * 0.2, false);
      for (const k of [-1, 1]) at(c, -5, k * 1.6, () => { box(c, -4.4, -1.1, 5, 2.2, 1, T.mask); oval(c, -4.4, 0, 1, 1.4, T.mask); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      c.fillStyle = down(c, -4, 4, T.furTop, T.fur); c.beginPath(); c.ellipse(-2, 0, 5.6, 4, 0, 0, TAU); c.fill();
      oval(c, -2, 1.2, 3.4, 2.2, T.furLight);
      for (const k of [-1, 1]) oval(c, 5.4, k * 4.2, 1.6, 1.6, T.mask);
      oval(c, 6, 0, 4.4, 4.6, T.fur);
      oval(c, 6.6, 0, 3, 3.6, T.mask);
      line(c, 'M5 -2.6l1.4 1.4M6.4 -2.6L5 -1.2M5 1.2l1.4 1.4M6.4 1.2L5 2.6', T.shine, 0.5);
      oval(c, 9.6, 0, 1.6, 2, T.furLight); oval(c, 10.8, 0, 0.6, 0.7, T.mask);
      // The hat rolled further, rocking on its brim.
      at(c, 15.4, 3, () => kasa(c), { turn: 1.45 + Math.sin(t / 200) * 0.2, scale: 0.9 });
      // A red maple leaf drifting up, then again.
      const k = (t % 2240) / 2240;
      c.globalAlpha = k > 0.75 ? (1 - k) / 0.25 : 1;
      at(c, 4 + Math.sin(t / 260) * 2, -3 - k * 14, () => {
        shape(c, 'M0 -2.4L.6 -1L1.8 -1.6L1.4 -.2L2.6 .2L1.2 .8L1.4 1.6L0 1.2L-1.4 1.6L-1.2 .8L-2.6 .2L-1.4 -.2L-1.8 -1.6L-.6 -1z', T.leaf);
        line(c, 'M0 1.2v1.6M0 1L0 -1.6', T.leafDark, 0.3);
      }, { turn: Math.sin(t / 300) * 0.5 });
      c.globalAlpha = 1;
    }, { flip: dir === 'left' });
  }

  V.addTheme('japanesegarden', {
    floor, wall, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: paperCrane, glow: '60,110,120',
    wear: {
      goldfish: { over: headband },
      elephant: { body: jacket, sleeve: '#26345a', head: strawHat },
      dunce: { draw: tanuki, drawFallen: tanukiFallen, cap: (c) => kasa(c) },
    },
  });
}());

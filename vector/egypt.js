// EGM Office theme pack: the « egypt » room (themes/egypt.js) drawn with smooth vector shapes: the scribes' open terrace before the pyramids.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    dune: '#e6c07a', duneShade: '#cfa25c', duneLight: '#f0d293', pyramid: '#e8bf76', pyramidShade: '#b98944', course: 'rgba(143,111,64,0.35)',
    nile: '#3f8fb0', nileLight: '#9fd6e4', bank: '#6f9e44', bankDark: '#557d34',
    palm: '#4f8a3c', palmDark: '#3a6b2e', trunk: '#7a5232', date: '#b8562a',
    stone: '#dcc08a', stoneLight: '#ecd7a6', stoneDark: '#b8975c', stoneDeep: '#8f6f40',
    paintRed: '#b5502f', paintGreen: '#3f8a6a', paintBlack: '#3a2c22', gilt: '#e2b33c', giltLight: '#f5d77a', giltDark: '#b98a24',
    floor: '#ddd0ac', floorLow: '#d3c39b', joint: 'rgba(170,150,105,0.32)', path: '#cbb282', pathEdge: '#b39766',
    faience: '#2f7fb5', faienceLight: '#62b3da', faienceDark: '#1f5a86',
    pad: '#4f9a5a', padDark: '#3a7a44', lotus: '#f3c3cf', lotusDeep: '#e595aa', lotusHeart: '#f0c84a',
    cedar: '#9a6a3a', cedarLight: '#b8844c', cedarDark: '#6a4424', cedarDeep: '#4a2e18',
    papyrus: '#efe2b8', papyrusShade: '#d4c08c', ink: '#2a2420', inkRed: '#a8322b',
    bronze: '#b0793a', bronzeLight: '#dcaa60', bronzeDark: '#7d5224', mirrorOff: '#8a6a44',
    flame: '#ffb347', flameHot: '#fff0b0',
    reed: '#d2b468', reedDark: '#b39446', reedLight: '#e3ca86',
    clay: '#b5653a', clayDark: '#8a4a2a', clayLight: '#cf8556',
    granite: '#a8665a', graniteLight: '#c4857a', graniteDark: '#7d463c',
    stem: '#5f9a3c', umbel: '#8db84a', umbelDark: '#6e9a34',
  };
  const W = { linen: '#f4f0e4', linenShade: '#dcd5c2', blue: '#2c4fa0', blueLight: '#4a70c0', gold: '#f0c43c', goldDark: '#c8962a', bead: '#c9442e' };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  const mix = (a, b, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
  /** Fills `p` (a Path2D) with stripes of the two colours, `step` high, from y0. */
  function stripes(c, p, y0, y1, step, a, b) {
    c.save(); c.clip(p);
    c.fillStyle = a; c.fillRect(-20, y0, 40, y1 - y0);
    c.fillStyle = b; for (let y = y0 + step; y < y1; y += step * 2) c.fillRect(-20, y, 40, step);
    c.restore();
  }

  // ------------------------------------------------------------------------------------- the room

  /** Large plain limestone flagstones, very faint joints, the processional path to the temple doorway. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.floor, K.floorLow); c.fillRect(0, top, w, h - top);
    for (let y = top + 2, row = 0; y < h; y += 20, row += 1) {
      for (let x = row % 2 ? -18 : -2; x < w; x += 32) { c.fillStyle = `rgba(${pick(row, x + 40) % 2 ? '255,246,220' : '160,135,90'},${0.04 + (pick(x + 9, row) % 3) * 0.02})`; c.fillRect(x, y, 32, 20); }
    }
    c.fillStyle = K.joint;
    for (let y = top + 22; y < h; y += 20) c.fillRect(0, y, w, 0.45);
    for (let y = top + 2, row = 0; y < h; y += 20, row += 1) for (let x = row % 2 ? 14 : 30; x < w; x += 32) c.fillRect(x, y, 0.45, Math.min(20, h - y));
    for (let i = 0; i < 22; i += 1) { const r = pick(i, 53); oval(c, r % w, top + 4 + (r * 7) % (h - top - 6), 0.4, 0.3, 'rgba(176,150,100,0.5)'); }
    c.fillStyle = down(c, top, top + 6, 'rgba(120,90,40,0.28)', 'rgba(120,90,40,0)'); c.fillRect(0, top, w, 6);
    box(c, 0, top, w, 0.8, 0, 'rgba(255,240,205,0.6)');
    // The processional path from the doorway up to the high scribe's mat.
    c.fillStyle = down(c, 80, h, '#ccb487', '#c2a676'); c.fillRect(148, 80, 24, h - 80);
    c.fillStyle = K.pathEdge; c.fillRect(147.4, 80, 0.8, h - 80); c.fillRect(171.8, 80, 0.8, h - 80);
    c.fillStyle = 'rgba(150,120,75,0.35)'; for (let y = 92; y < h; y += 14) c.fillRect(148, y, 24, 0.45);
    // The temple doorway under a gorge cornice, its cedar leaves studded with bronze.
    shadow(c, 160, h - 1, 22, 3, 0.25);
    c.fillStyle = down(c, h - 18, h - 13, K.stoneLight, K.stoneDark); c.fill(new Path2D(`M142 ${h - 13}L141 ${h - 18}H179L178 ${h - 13}z`));
    box(c, 141, h - 18.6, 38, 1, 0.4, '#f6e6bf'); box(c, 143, h - 13.4, 34, 1, 0, K.stoneDeep);
    for (let x = 144; x < 177; x += 3) line(c, `M${x} ${h - 17.4}v3`, 'rgba(143,111,64,0.4)', 0.4);
    c.fillStyle = down(c, h - 12, h, K.stoneLight, K.stone); c.fillRect(144.4, h - 12.4, 4.4, 12.4);
    c.fillStyle = down(c, h - 12, h, K.stone, K.stoneDark); c.fillRect(171.2, h - 12.4, 4.4, 12.4);
    box(c, 148.8, h - 12.4, 22.4, 12.4, 0, K.cedarDeep);
    for (const lx of [149.4, 160.4]) {
      c.fillStyle = down(c, h - 12, h, K.cedarLight, K.cedar); c.fillRect(lx, h - 11.8, 10.2, 11.8);
      for (let i = 2.4; i < 10; i += 2.6) box(c, lx + i, h - 11, 0.4, 11, 0, 'rgba(74,46,24,0.4)');
      for (const [sx, sy] of [[1.3, 2.4], [8.9, 2.4], [1.3, 7.4], [8.9, 7.4]]) oval(c, lx + sx, h - 12 + sy, 0.5, 0.5, K.bronzeLight);
    }
    oval(c, 160, h - 7.4, 1.4, 1.4, K.bronze); oval(c, 160, h - 7.4, 0.7, 0.7, K.cedarDeep);
  }

  /** A pyramid seen from afar: a lit left face, a shaded right face, faint courses of stone. */
  function pyramid(c, cx, base, hgt, dim) {
    c.fillStyle = down(c, base - hgt, base, dim('#f2cf8a'), dim(K.pyramid)); c.fill(new Path2D(`M${cx} ${base - hgt}L${cx - hgt * 1.05} ${base}H${cx + 0.4}z`));
    c.fillStyle = down(c, base - hgt, base, dim('#c79650'), dim(K.pyramidShade)); c.fill(new Path2D(`M${cx} ${base - hgt}L${cx + hgt * 0.95} ${base}H${cx}z`));
    c.strokeStyle = dim('#a07a42'); c.globalAlpha = 0.35; c.lineWidth = 0.3; c.beginPath();
    for (let i = 3; i < hgt; i += 3) { const y = base - hgt + i; c.moveTo(cx - i * 1.05, y); c.lineTo(cx + i * 0.95, y); }
    c.stroke(); c.globalAlpha = 1;
    if (hgt > 18) shape(c, `M${cx} ${base - hgt}l-1.6 1.6h3z`, dim(K.giltLight));
  }

  /** A palm tree on the bank: a thin curved trunk under a crown of fronds. */
  function palmTree(c, x, base, dim) {
    line(c, `M${x} ${base}Q${x - 0.6} ${base - 7} ${x + 1.2} ${base - 13}`, dim(K.trunk), 0.9);
    for (const [dx, dy, turn, col] of [[-4, 1.6, -0.5, K.palmDark], [4.4, 1.8, 0.5, K.palmDark], [-3, -0.4, -0.15, K.palm], [3.4, -0.2, 0.2, K.palm], [0.6, -1.2, 0, K.palm]]) {
      at(c, x + 1.2 + dx * 0.4, base - 13, () => shape(c, `M0 0Q${dx * 0.6} ${dy - 2.4} ${dx} ${dy}Q${dx * 0.5} ${dy - 1} 0 0z`, dim(col)), { turn: turn * 0.2 });
    }
  }

  /** No wall: the open desert behind the terrace, pyramids, the Nile and its palm trees; at night stars and a crescent moon. */
  function wall(c, w, height, night) {
    const dim = (col) => (night ? mix(col, '#161544', 0.5) : col);
    const sky = c.createLinearGradient(0, 0, 0, 30);
    (night ? ['#0d0c33', '#1a1a52', '#2d2c62'] : ['#94c4dd', '#c6e0ea', '#f1e2bc']).forEach((col, i) => sky.addColorStop(i / 2, col));
    c.fillStyle = sky; c.fillRect(0, 0, w, height);
    if (night) {
      for (let i = 0; i < 30; i += 1) { const r = 0.22 + (i % 3) * 0.1; oval(c, pick(i, 61) % w, 1 + pick(61, i) % 18, r, r, '#eef0ff'); }
      soft(c, 123, 7, 8, 8, '246,239,207', 0.35);
      c.fillStyle = '#f6efcf'; c.beginPath(); c.arc(123, 7, 3.2, 0, TAU); c.arc(124.6, 6.2, 2.8, 0, TAU, true); c.fill('evenodd');
    } else {
      soft(c, 232, 7, 12, 12, '255,240,180', 0.6); oval(c, 232, 7, 3.6, 3.6, '#fff2b8');
      for (const [cx, cy, r] of [[60, 8, 6], [70, 7, 4], [280, 12, 5]]) oval(c, cx, cy, r * 1.5, r * 0.35, 'rgba(255,255,255,0.55)');
    }
    // Far dunes, then the pyramids standing on them.
    c.beginPath(); c.moveTo(0, 31);
    for (let x = 0; x <= w; x += 3) c.lineTo(x, 26 - 1.5 * Math.sin(x / 13) - Math.sin(x / 5));
    c.lineTo(w, 31); c.closePath(); c.fillStyle = down(c, 23, 31, dim(K.duneLight), dim(K.dune)); c.fill();
    for (const [cx, hgt] of [[104, 9], [76, 15], [38, 22], [214, 8], [286, 13], [252, 20]]) pyramid(c, cx, 29.4, hgt, dim);
    // The Nile and its green bank lined with palm trees.
    c.fillStyle = down(c, 29, 32, dim('#5aa4c2'), dim(K.nile)); c.fillRect(0, 29, w, 3.2);
    for (let i = 0; i < 14; i += 1) { const r = pick(i, 13); box(c, r % (w - 3), 29.6 + (r % 3) * 0.7, 3, 0.45, 0.2, dim(K.nileLight)); }
    if (night) box(c, 121, 30.4, 4, 0.6, 0.3, '#f6efcf');
    c.fillStyle = down(c, 32, 35, dim(K.bankDark), dim(K.bank)); c.fillRect(0, 32, w, 3.2);
    for (let x = 2; x < w; x += 5) line(c, `M${x} 33.4l-.6 -1.6M${x + 1.4} 33.6l.4 -1.8`, dim('#86b356'), 0.35);
    for (const px of [10, 58, 120, 196, 232, 300]) palmTree(c, px, 34, dim);
    // The sand up to the terrace.
    c.fillStyle = down(c, 35, height, dim(K.dune), dim('#dcb46c')); c.fillRect(0, 35, w, height - 35);
    for (let x = 3; x < w; x += 11) line(c, `M${x + pick(x, 7) % 5} ${37.6 + pick(x, 9) % 2}q1.6 -.8 3 0`, dim(K.duneShade), 0.4);
  }

  /** Sunlight on the stones. */
  function sun(c) { for (const x of [16, 70, 196, 250]) shape(c, `M${x} 42h30l-14 40h-30z`, 'rgba(255,246,214,0.14)'); }

  /** A woven reed mat before the high scribe's table, its border painted green and red. */
  function rug(c, x, y, w, h) {
    const x0 = x - 6, w0 = w + 12;
    box(c, x0 + 0.6, y + 0.8, w0, h + 2, 1, 'rgba(110,80,40,0.25)');
    c.fillStyle = down(c, y, y + h + 2, K.reedLight, K.reed); c.fillRect(x0, y, w0, h + 2);
    c.fillStyle = 'rgba(179,148,70,0.55)'; for (let j = y + 4.5; j < y + h - 2; j += 1.6) c.fillRect(x0 + 3, j, w0 - 6, 0.4);
    c.fillStyle = 'rgba(255,240,200,0.35)'; for (let i = x0 + 6; i < x0 + w0 - 4; i += 6) c.fillRect(i, y + 4, 0.5, h - 6);
    c.fillStyle = K.paintGreen; c.fillRect(x0, y, w0, 1.8); c.fillRect(x0, y + h + 0.2, w0, 1.8); c.fillRect(x0, y, 1.8, h + 2); c.fillRect(x0 + w0 - 1.8, y, 1.8, h + 2);
    c.fillStyle = K.paintRed; c.fillRect(x0 + 1.8, y + 2.2, w0 - 3.6, 0.8); c.fillRect(x0 + 1.8, y + h - 1, w0 - 3.6, 0.8);
    for (let i = x0 + 4; i < x0 + w0 - 3; i += 4) { oval(c, i, y + 0.9, 0.4, 0.4, K.gilt); oval(c, i, y + h + 1.1, 0.4, 0.4, K.gilt); }
  }

  /** The lotus pool: a basin edged with blue faience tiles, lotus pads, a lotus opening, ripples spreading. */
  function aquarium(c, x, y, t) {
    box(c, x - 3.4, y - 2, 46.8, 25.6, 1.4, 'rgba(60,40,20,0.3)');
    box(c, x - 3.4, y - 2.6, 46.8, 25.6, 1.4, K.faienceDark);
    for (let i = 0; i < 11; i += 1) {
      const tx = x - 3 + i * 4.2;
      box(c, tx, y - 2.2, 3.6, 1.8, 0.4, i % 2 ? K.faience : K.faienceLight);
      box(c, tx, y + 20.6, 3.6, 1.8, 0.4, i % 2 ? K.faienceLight : K.faience);
    }
    for (let j = 0; j < 5; j += 1) { const ty = y + 0.2 + j * 4; box(c, x - 3, ty, 2.4, 3.6, 0.4, j % 2 ? K.faience : K.faienceLight); box(c, x + 40.6, ty, 2.4, 3.6, 0.4, j % 2 ? K.faienceLight : K.faience); }
    V.tank(c, x, y, t, { tall: 20, water: ['#6cc0d2', '#2f7f98'], sand: ['#d8c08a', '#c9ad74'], stones: ['#8a8f8a', '#a3a79f'], weeds: [K.padDark, K.pad], shine: 0.9 });
    // Ripples spreading on the surface, a glint skating across.
    const k = (t % 1560) / 1560;
    c.strokeStyle = '#c4e9f0'; c.lineWidth = 0.4;
    c.globalAlpha = 1 - k; c.beginPath(); c.ellipse(x + 29, y + 6, 1 + k * 5, 0.6 + k * 2, 0, 0, TAU); c.stroke();
    c.globalAlpha = 0.7; c.beginPath(); c.ellipse(x + 3 + (t / 200) % 34, y + 2.4 + Math.sin(t / 320) * 0.8, 1.2, 0.3, 0, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    // Lotus pads, and a lotus whose petals open and close a little.
    for (const [px, py, r] of [[5.6, 15.4, 3.6], [34, 16.4, 3.2]]) { oval(c, x + px, y + py, r, r * 0.45, K.pad); shape(c, `M${x + px} ${y + py}l${r} -.6v1.2z`, K.padDark); }
    const open = 0.5 + 0.5 * Math.sin(t / 900);
    at(c, x + 6, y + 13.4, () => {
      for (const k2 of [-1, 1]) at(c, 0, 0, () => shape(c, 'M0 0Q-1.4 -1.4 0 -3.4Q1.4 -1.4 0 0z', K.lotusDeep), { turn: k2 * (0.7 + open * 0.35) });
      for (const k2 of [-1, 1]) at(c, 0, 0, () => shape(c, 'M0 0Q-1.3 -1.4 0 -3.6Q1.3 -1.4 0 0z', K.lotus), { turn: k2 * (0.25 + open * 0.2) });
      shape(c, 'M0 0Q-1.2 -1.6 0 -3.8Q1.2 -1.6 0 0z', '#fbdbe2'); oval(c, 0, -0.6, 0.7, 0.4, K.lotusHeart);
    });
  }

  /** In the corners: papyrus, a date palm, an amphora and a small obelisk. */
  function plant(c, x, y, t) {
    const sway = Math.sin(t / 1400 + x) * 0.04;
    shadow(c, x + 6, y + 19.2, 7.6, 2, 0.3);
    if (y < 100 && x < 100) {
      for (const [sx, sy, turn] of [[3, 5, -0.18], [6, 2, 0], [9, 4, 0.2]]) {
        at(c, x + 6, y + 15, () => {
          line(c, `M0 0L${sx - 6} ${sy - 15}`, K.stem, 0.6);
          at(c, sx - 6, sy - 15, () => { shape(c, 'M0 .6L-2.8 -1.4Q0 -2.6 2.8 -1.4z', K.umbel); for (const a of [-2.2, -1, 0, 1, 2.2]) line(c, `M0 .4L${a} -1.6`, K.umbelDark, 0.25); });
        }, { turn: turn * 0.2 + sway });
      }
      c.fillStyle = down(c, y + 13, y + 20, K.faienceLight, K.faience); c.beginPath(); c.roundRect(x + 2, y + 13.6, 8, 6.4, [0.6, 0.6, 2, 2]); c.fill();
      box(c, x + 1.2, y + 13, 9.6, 1.6, 0.6, K.faienceLight); line(c, `M${x + 2.4} ${y + 17}h7.2`, W.gold, 0.4);
      return;
    }
    if (y < 100) {
      at(c, x + 6, y + 6, () => {
        for (const [turn, len, col] of [[-1.2, 6.4, K.palmDark], [1.2, 6.4, K.palmDark], [-0.6, 7, K.palm], [0.6, 7, K.palm], [0, 5, K.palm]]) {
          at(c, 0, 0, () => { shape(c, `M0 0Q${-len * 0.2} ${-len * 0.6} 0 ${-len}Q${len * 0.25} ${-len * 0.55} 0 0z`, col); line(c, `M0 0V${-len + 1}`, 'rgba(255,255,255,0.18)', 0.25); }, { turn: turn + sway * 2 });
        }
        for (const dx of [-1.6, 1.4]) { oval(c, dx, 0.8, 0.6, 0.8, K.date); oval(c, dx + 0.6, 1.4, 0.5, 0.7, K.date); }
      });
      line(c, `M${x + 6} ${y + 13.6}V${y + 6}`, K.trunk, 1.6);
      for (const yy of [8, 10.4, 12.6]) line(c, `M${x + 5.2} ${y + yy}h1.6`, K.cedarDeep, 0.35);
      c.fillStyle = down(c, y + 13, y + 20, K.clayLight, K.clay); c.fill(new Path2D(`M${x + 3} ${y + 13.6}h6q1.8 1.8 1.4 4q-.4 2.4 -2.2 2.4h-4.4q-1.8 0 -2.2 -2.4q-.4 -2.2 1.4 -4z`));
      box(c, x + 2.8, y + 13, 6.4, 1.2, 0.5, K.clayDark);
      return;
    }
    if (x < 100) {
      c.fillStyle = down(c, y, y + 20, K.clayLight, K.clayDark);
      c.fill(new Path2D(`M${x + 4.2} ${y + 1.6}h3.6v3.6q4 1.6 4 6.4q0 4 -3.4 6.4l.4 2h-5.6l.4 -2q-3.4 -2.4 -3.4 -6.4q0 -4.8 4 -6.4z`));
      line(c, `M${x + 3.6} ${y + 6.4}q-1.6 -1 -1 -3.4M${x + 8.4} ${y + 6.4}q1.6 -1 1 -3.4`, K.clayDark, 0.6);
      box(c, x + 3.6, y + 1, 4.8, 1.2, 0.5, K.clayDark);
      line(c, `M${x + 1.4} ${y + 10.4}q4.6 1 9.2 0M${x + 1.8} ${y + 12.8}q4.2 .9 8.4 0`, K.paintBlack, 0.55);
      for (let i = 0; i < 4; i += 1) oval(c, x + 3.4 + i * 1.8, y + 11.7, 0.35, 0.35, K.paintRed);
      box(c, x + 3.2, y + 7, 1, 6, 0.5, 'rgba(255,230,190,0.4)');
      return;
    }
    c.fillStyle = down(c, y + 17, y + 20, K.stoneLight, K.stoneDark); c.beginPath(); c.roundRect(x + 0.6, y + 17, 10.8, 3, 0.4); c.fill();
    c.fillStyle = down(c, y + 3, y + 17, K.graniteLight, K.granite); c.fill(new Path2D(`M${x + 4} ${y + 3.6}h4l.8 13.4h-5.6z`));
    shape(c, `M${x + 6.6} ${y + 3.6}H${x + 8}l.8 13.4h-1.6z`, K.graniteDark);
    shape(c, `M${x + 6} ${y + 0.6}L${x + 8} ${y + 3.6}H${x + 4}z`, K.gilt); shape(c, `M${x + 6} ${y + 0.6}L${x + 4} ${y + 3.6}H${x + 5.4}z`, K.giltLight);
    for (const gy of [6, 9.4, 12.8]) { oval(c, x + 5.6, y + gy, 0.6, 0.6, K.graniteDark); line(c, `M${x + 5} ${y + gy + 1.2}h1.4`, K.graniteDark, 0.35); }
  }

  /** A bronze oil lamp on a tall stand at the edge of the terrace, its flame flickering in the stage colour. */
  function lamp(c, x, light, t = 0) {
    V.lampGlow(c, x, 31, light);
    shadow(c, x, 40, 3.4, 0.8, 0.3);
    line(c, `M${x} 34.6V39.6M${x - 2.4} 39.8h4.8`, K.bronzeDark, 0.7);
    c.fillStyle = down(c, 31.6, 34.4, K.bronzeLight, K.bronze); c.fill(new Path2D(`M${x - 4.4} 32.2h8.6q-.6 2.4 -4.3 2.4q-3.7 0 -4.3 -2.4z`));
    shape(c, `M${x + 3.8} 32.2l2.8 -.6l-.2 1.2l-2.4 .6z`, K.bronze);
    oval(c, x, 32.2, 4.3, 0.7, K.bronzeDark); box(c, x - 1.2, 34.4, 2.4, 0.9, 0.4, K.bronzeDark);
    if (!light) return;
    const f = 1 + Math.sin(t / 140 + x) * 0.18 + Math.sin(t / 53 + x) * 0.08;
    soft(c, x + 6, 30, 4, 4, '255,214,140', 0.7 * Math.max(0, light.strength));
    c.fillStyle = down(c, 29 - f * 2.4, 31.6, '#fff0b0', light.color);
    c.beginPath(); c.moveTo(x + 5.2, 31.6); c.quadraticCurveTo(x + 5, 30, x + 6 + Math.sin(t / 90) * 0.3, 31.4 - f * 2.8); c.quadraticCurveTo(x + 7, 30, x + 6.8, 31.6); c.closePath(); c.fill();
    oval(c, x + 6, 31, 0.4, 0.6, K.flameHot);
  }

  /** A low cedar stool with a woven reed back and gilded edges, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 0.6, 8.6, 2.6, 0.24);
    box(c, x - 6.4, y - 15.6, 12.8, 10.2, 1, K.cedarDark);
    c.fillStyle = down(c, y - 15, y - 6, K.reedLight, K.reed); c.fillRect(x - 5.2, y - 14.4, 10.4, 7.8);
    for (let i = 0; i < 6; i += 1) for (let j = 0; j < 4; j += 1) if ((i + j) % 2) box(c, x - 5.2 + i * 1.74, y - 14.4 + j * 1.95, 1.74, 1.95, 0, 'rgba(179,148,70,0.6)');
    box(c, x - 6.6, y - 16, 13.2, 1.2, 0.5, K.gilt); box(c, x - 6.6, y - 16, 1.2, 10.6, 0.5, K.gilt); box(c, x + 5.4, y - 16, 1.2, 10.6, 0.5, K.gilt);
    box(c, x - 5.8, y - 15.8, 11.6, 0.4, 0.2, K.giltLight);
    for (const k of [-1, 1]) oval(c, x + k * 6, y - 16.4, 0.9, 0.9, K.giltLight);
  }

  /**
   * A scribe's low cedar table: a papyrus scroll, a palette with two inks and a reed pen, a bronze
   * mirror on its stand (the office's monitor) glowing with the small oil lamp before it while
   * someone works, and a faience inlay of the lens colour on the front.
   */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 19, 3.4, 0.32);
    for (const k of [-1, 1]) { c.fillStyle = down(c, y + 9, y + 14, K.cedarDark, K.cedarDeep); c.fill(new Path2D(`M${x + k * 11.6 - 1.6} ${y + 9}h3.2l-.4 4.4q-.1 .6 -.7 .6h-1q-.6 0 -.7 -.6z`)); }
    c.fillStyle = down(c, y + 2, y + 11, K.cedar, K.cedarDark); c.beginPath(); c.roundRect(x - 14.6, y + 2, 29.2, 8.6, [0, 0, 1, 1]); c.fill();
    box(c, x - 14.6, y + 9.6, 29.2, 1, [0, 0, 1, 1], K.cedarDeep);
    // The faience inlay of the lens colour in a gilt frame, three gilt studs.
    box(c, x - 11.6, y + 3.2, 9.4, 5.8, 0.6, K.gilt); box(c, x - 10.8, y + 4, 7.8, 4.2, 0.4, accent);
    box(c, x - 10.8, y + 4, 7.8, 1.2, [0.4, 0.4, 0, 0], 'rgba(255,255,255,0.35)'); shape(c, `M${x - 6.9} ${y + 4.6}l1.4 1.5l-1.4 1.5l-1.4 -1.5z`, 'rgba(255,255,255,0.55)');
    for (let i = 0; i < 3; i += 1) { box(c, x + 1 + i * 4, y + 5, 2.2, 2.2, 0.4, K.gilt); box(c, x + 1.4 + i * 4, y + 5.3, 1, 0.6, 0.3, K.giltLight); }
    // The table top, seen from above.
    c.fillStyle = down(c, y - 3, y + 2.4, K.cedarLight, '#a8773f'); c.beginPath(); c.roundRect(x - 15.4, y - 3.2, 30.8, 5.6, 1.2); c.fill();
    box(c, x - 14.4, y - 2.8, 28.8, 0.6, 0.3, 'rgba(255,230,180,0.4)'); line(c, `M${x - 15} ${y + 2.2}h30`, K.cedarDark, 0.5);
    // The papyrus scroll, part unrolled, a few glyph marks.
    box(c, x - 13.4, y - 2.6, 9.4, 2.6, 0.3, K.papyrus); oval(c, x - 13.2, y - 1.3, 1.2, 1.7, K.papyrusShade); oval(c, x - 13.2, y - 1.3, 0.5, 0.9, '#bba56a');
    for (const [gx, gw, col] of [[-10.6, 0.8, K.ink], [-8.8, 1.6, K.ink], [-6.2, 0.8, K.inkRed]]) box(c, x + gx, y - 1.8, gw, 0.7, 0.3, col);
    line(c, `M${x - 10.4} ${y - 0.7}h4.6`, 'rgba(42,36,32,0.4)', 0.3);
    // The palette with its two inks, a reed pen.
    box(c, x - 2.6, y - 2.8, 5.4, 1.4, 0.5, '#c79458'); oval(c, x - 1.4, y - 2.1, 0.5, 0.45, K.ink); oval(c, x + 0.2, y - 2.1, 0.5, 0.45, K.inkRed);
    line(c, `M${x + 3.4} ${y - 1.6}L${x + 2.2} ${y - 5.4}`, K.reedDark, 0.45);
    // The bronze mirror on its stand, the small oil lamp before it.
    const flick = 0.5 + 0.5 * Math.sin(t / 150 * 2.1) * Math.sin(t / 97);
    if (lit) soft(c, x + 9.6, y - 7, 11, 10, '255,210,122', 0.32 + flick * 0.1);
    line(c, `M${x + 9} ${y - 3.4}V${y - 0.2}`, K.bronzeDark, 1); oval(c, x + 9, y - 0.2, 3, 0.7, K.bronzeDark);
    oval(c, x + 9, y - 7.6, 4.2, 4.6, K.bronzeDark);
    const mirror = c.createRadialGradient(x + 8, y - 9, 0.4, x + 9, y - 7.6, 4.2);
    if (lit) { mirror.addColorStop(0, '#fff6d0'); mirror.addColorStop(0.5, mix('#ffd27a', '#dcaa60', flick)); mirror.addColorStop(1, K.bronze); } else { mirror.addColorStop(0, '#b08a5a'); mirror.addColorStop(1, K.mirrorOff); }
    c.fillStyle = mirror; c.beginPath(); c.ellipse(x + 9, y - 7.6, 3.5, 3.9, 0, 0, TAU); c.fill();
    shape(c, `M${x + 6.8} ${y - 9.4}q1 -2 3 -2.2l-.4 .8q-1.4 .3 -2 1.8z`, 'rgba(255,255,255,0.35)');
    c.fillStyle = down(c, y - 2.4, y, K.clayLight, K.clay); c.fill(new Path2D(`M${x + 10.4} ${y - 1.8}h3.4q.6 0 .9 -.5l.5 .5q-.3 1.6 -2 1.6h-2q-1 0 -.8 -1.6z`));
    if (lit) {
      const f = 1 + Math.sin(t / 110 + x) * 0.2;
      c.fillStyle = down(c, y - 5, y - 2, '#fff0b0', K.flame); c.beginPath(); c.moveTo(x + 14, y - 2.2); c.quadraticCurveTo(x + 13.8, y - 3.4, x + 14.6, y - 2.2 - f * 2.6); c.quadraticCurveTo(x + 15.6, y - 3.4, x + 15.2, y - 2.2); c.closePath(); c.fill();
    }
  }

  /** The report: a rolled papyrus tied with a blue cord and a red wax seal; read, it lies unrolled, greyed. */
  function scroll(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        box(c, -4.4, -2.6, 8.8, 5.4, 0.3, '#d9d3c4');
        for (const k of [-1, 1]) { box(c, k * 4.6 - 0.9, -3, 1.8, 6.2, 0.9, '#bdb5a3'); box(c, k * 4.6 - 0.3, -2.6, 0.6, 5.4, 0.3, '#a8a090'); }
        for (const [ly, lw] of [[-1.4, 5.4], [0, 6], [1.4, 3.6]]) box(c, -3, ly, lw, 0.45, 0.2, '#aaa394');
        oval(c, 2.4, 1.6, 0.6, 0.6, '#9a6a62');
        return;
      }
      c.fillStyle = down(c, -2.6, 2.8, '#f7ebc4', '#d9bf7c'); c.beginPath(); c.roundRect(-4.8, -2.4, 9.6, 5, 2.4); c.fill();
      oval(c, 4.4, 0.1, 0.9, 2.4, '#c9ad6a'); oval(c, 4.4, 0.1, 0.4, 1.2, '#a88c48');
      line(c, 'M-4.2 -1.2h7.6', 'rgba(255,255,255,0.6)', 0.4);
      box(c, -0.6, -2.7, 1.2, 5.6, 0.4, '#2f6f8f'); line(c, 'M0 2.8q-.8 1.2 -1.6 1.4M0 2.8q.6 1.2 1.4 1.6', '#2f6f8f', 0.45);
      oval(c, 0, 0.4, 1.7, 1.6, '#a8322b'); oval(c, 0, 0.4, 1, 0.9, '#c4473c'); oval(c, -0.5, -0.1, 0.4, 0.3, 'rgba(255,255,255,0.5)');
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** A broad collar of gold and blue beads, from `-r` to `r`, hanging `d` down from y. */
  function collar(c, y, r, d) {
    for (const [k, col, wd] of [[1, W.gold, 0.9], [0.68, W.blue, 0.8], [0.4, W.gold, 0.7]]) line(c, `M${-r * (0.55 + 0.45 * k)} ${y}Q0 ${y + d * (1.6 - k * 0.6) * 1.6} ${r * (0.55 + 0.45 * k)} ${y}`, col, wd);
    for (let i = -2; i <= 2; i += 1) oval(c, i * r * 0.3, y + d * 0.95 - Math.abs(i) * 0.4, 0.4, 0.5, W.bead);
  }

  /** The high scribe's white linen robe and broad collar. */
  function robe(c, { side, back }) {
    c.fillStyle = down(c, 2, 12, '#faf7ee', W.linenShade);
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.6, 4.2); else c.roundRect(-7.2, 2.2, 14.4, 9.4, 4.2);
    c.fill();
    line(c, side ? 'M-3 6.4q-.6 2.6 0 5M1 6.4q.6 2.6 0 5' : 'M-3.6 6.4q-.6 2.6 0 5M0 6.6v5M3.6 6.4q.6 2.6 0 5', 'rgba(170,160,135,0.5)', 0.35);
    if (back) { line(c, 'M-5.6 3.4Q0 5 5.6 3.4', W.gold, 0.9); return; }
    if (side) { line(c, 'M-2 2.6Q2 4.6 4.6 3', W.gold, 0.9); line(c, 'M-1.4 3.6Q2 5.4 4.2 4', W.blue, 0.7); return; }
    collar(c, 2.6, 5.6, 1.8);
  }

  /** The striped headcloth over the head, its lappets falling over the ears. */
  function nemes(c, { side, back }) {
    if (back) {
      const p = new Path2D('M-7 10Q-7.6 -1 0 -1Q7.6 -1 7 10Q3.6 12 0 12Q-3.6 12 -7 10z');
      stripes(c, p, -1, 12.4, 1.2, W.gold, W.blue);
      box(c, -1.1, 10.4, 2.2, 3.6, 0.8, W.goldDark); line(c, 'M-1.1 12h2.2', W.blue, 0.5);
      return;
    }
    if (side) {
      const p = new Path2D('M-6.4 9Q-7.2 -.6 0 -.8Q4.8 -.8 5.8 3L3.4 3.4Q.6 2.4 -1.6 3.6L-1.8 12H-6z');
      stripes(c, p, -0.8, 12, 1.2, W.gold, W.blue);
      line(c, 'M5.8 3L3.4 3.4Q.6 2.4 -1.6 3.6', W.goldDark, 0.6);
      return;
    }
    const cap = new Path2D('M-6.8 5Q-7.2 -1.2 0 -1.2Q7.2 -1.2 6.8 5L5.4 4Q3 2.4 0 2.4Q-3 2.4 -5.4 4z');
    for (const k of [-1, 1]) stripes(c, new Path2D(k < 0 ? 'M-7 3.4L-5.2 4L-6 12.6H-9.4z' : 'M7 3.4L5.2 4L6 12.6H9.4z'), 3, 13, 1.2, W.gold, W.blue);
    stripes(c, cap, -1.2, 5, 1.2, W.gold, W.blue);
    line(c, 'M-5.4 4Q-3 2.4 0 2.4Q3 2.4 5.4 4', W.goldDark, 0.7);
    oval(c, 0, 1.6, 0.8, 1, W.gold); oval(c, 0, 1.4, 0.4, 0.5, W.bead);
  }

  /** A scribe's linen headband tied behind, a small broad collar over the lens tunic, a kilt. */
  function scribe(c, { side, back, seated, walking, t }) {
    const flutter = walking ? Math.sin(t / 110) * 0.25 : Math.sin(t / 500) * 0.08;
    if (side) {
      line(c, 'M-5.4 -6.8Q0 -8.6 5.6 -6.6', W.linen, 1.2);
      at(c, -5.2, -6.8, () => shape(c, 'M0 0L-2.6 -.6L-2.4 .6zM0 .2L-2.2 1.8L-1.6 2.4z', W.linenShade), { turn: flutter });
    } else {
      line(c, back ? 'M-5.6 -7.4Q0 -6.2 5.6 -7.4' : 'M-5.7 -7.2Q0 -9.2 5.7 -7.2', W.linen, 1.2);
      at(c, back ? 0 : 5.2, -7, () => shape(c, 'M0 0L2.4 1.6L1.6 2.2zM0 0L2.8 -.2L2.6 .8z', W.linenShade), { turn: flutter });
    }
    if (!back) {
      if (side) { line(c, 'M-1 -.2Q1.4 1.6 3.4 0', W.gold, 0.8); line(c, 'M-.6 .8Q1.4 2.2 3 1', W.blue, 0.5); }
      else { line(c, 'M-3.2 -.4Q0 2.6 3.2 -.4', W.gold, 0.8); line(c, 'M-2.2 .6Q0 2.6 2.2 .6', W.blue, 0.6); }
    }
    if (seated) return;
    const wide = side ? 3.6 : 4.5;
    c.fillStyle = down(c, 4.6, 7.6, '#faf7ee', W.linenShade); c.beginPath(); c.roundRect(-wide, 4.8, wide * 2, 2.8, [0, 0, 2.4, 2.4]); c.fill();
    line(c, `M${-wide} 4.9h${wide * 2}`, W.gold, 0.5);
    if (!back && !side) line(c, 'M.6 5.2l1.4 2.4', 'rgba(170,160,135,0.6)', 0.35);
  }

  // Willy as a little sphinx: a lion's body, the striped headdress over a boy's face, a tufted tail.
  const L = { body: '#c88a2c', shade: '#9a6418', light: '#e9bb62', face: '#ebb46a', faceShade: '#cf9548', line: '#5a3412', tuft: '#5a3412', eye: '#1c1720' };
  function lion(c, draw, fill = L.body) { c.beginPath(); draw(); c.fillStyle = fill; c.fill(); c.strokeStyle = L.line; c.lineWidth = 0.4; c.stroke(); }
  const lionBox = (c, x, y, w, h, r, fill) => lion(c, () => c.roundRect(x, y, w, h, r), fill);

  /** The lion tail, its dark tuft swaying. */
  function tail(c, sway) {
    c.lineCap = 'round';
    for (const [col, wd] of [[L.line, 1.2], [L.body, 0.6]]) {
      c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(3, 0.6, 3.4, -2.6); c.quadraticCurveTo(3.6, -4.6 + sway, 4.4 + sway * 0.4, -6 + sway); c.stroke();
    }
    oval(c, 4.5 + sway * 0.4, -6.6 + sway, 1.2, 1.5, L.tuft, 0.3);
  }

  function sphinx(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    const sway = asleep ? 0 : Math.sin(t / 300) * 1.2;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (side) at(c, -3.4, 5, () => tail(c, sway), { flip: true });
      else if (!back) at(c, 4, 5.4, () => tail(c, sway));
      if (!seated) {
        const s = walking || angry ? Math.sin((t / 420) * TAU) : 0;
        for (const k of [-1, 1]) {
          const lift = side ? 0 : Math.max(0, s * k) * 2.4;
          at(c, side ? k * 0.6 : k * 2.1, 5.4, () => { lionBox(c, -1.5, 0, 3, 4.4 - lift, 1.3); oval(c, side ? 0.7 : 0, 4 - lift, 1.6, 0.8, L.light); at(c, 0, 4.4 - lift, () => line(c, side ? 'M.4 -.2h1.6' : 'M-.6 0v-.6M.6 0v-.6', L.line, 0.3)); }, { turn: side ? s * k * 0.8 : 0 });
        }
      }
      const arm = (k) => at(c, k * (side ? 0.6 : 4), 1.2, () => { lionBox(c, -1.2, 0, 2.4, 4.8, 1.2); oval(c, 0, 4.4, 1.3, 0.9, L.light); }, {
        turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : party ? -k * (2.5 + Math.sin(t / 110 + k) * 0.2) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2,
      });
      if (side) arm(-1);
      const wide = side ? 3.8 : 4.6;
      lion(c, () => c.roundRect(-wide, -0.6, wide * 2, 7.8, 3), down(c, -1, 7, L.light, L.body));
      if (!back) oval(c, side ? 1.6 : 0, 2.6, side ? 1.4 : 2.2, 2, L.light);
      else at(c, 2.6, 5.4, () => tail(c, sway * 0.6), { turn: -1.2, scale: 0.8 });
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (back) {
          const p = new Path2D('M-5.6 2Q-6.4 -10.6 0 -10.6Q6.4 -10.6 5.6 2Q2.8 3.2 0 3.2Q-2.8 3.2 -5.6 2z');
          stripes(c, p, -10.6, 3.4, 1.2, W.gold, W.blue); c.strokeStyle = L.line; c.lineWidth = 0.4; c.stroke(p);
          box(c, -1, 1.6, 2, 3, 0.7, W.goldDark); line(c, 'M-1 3h2', W.blue, 0.5);
          return;
        }
        if (side) {
          const p = new Path2D('M-5.2 2.4Q-6.4 -10.4 .4 -10.4Q4.8 -10.4 5 -6.4L3 -6.2Q1 -7.4 -.8 -6L-1 2.8z');
          stripes(c, p, -10.4, 3, 1.2, W.gold, W.blue); c.strokeStyle = L.line; c.lineWidth = 0.4; c.stroke(p);
          lion(c, () => c.ellipse(1.8, -3.4, 3.4, 3.8, 0, 0, TAU), L.face);
          lion(c, () => c.ellipse(4.9, -2.8, 0.8, 0.7, 0, 0, TAU), L.face);
          box(c, -0.6, -7.3, 5, 1, 0.5, W.gold);
          if (asleep) line(c, 'M2.4 -4q.7 .6 1.4 0', L.eye, 0.45);
          else if (V.blinks(t, 9)) line(c, 'M2.4 -4.1h1.4', L.eye, 0.45);
          else { oval(c, 3.1, -4.1, 0.6, 0.85, L.eye); oval(c, 3.3, -4.4, 0.22, 0.22, '#ffffff'); }
          line(c, angry ? 'M2.6 -1.2q.8 -.5 1.6 0' : 'M2.8 -1.5q.7 .6 1.4 0', '#8a3a24', 0.45);
          if (angry) { line(c, 'M2 -5.4l1.9 .7', L.line, 0.5); oval(c, 1.6, -2.4, 0.9, 0.55, 'rgba(232,84,72,0.7)'); }
          return;
        }
        // The headdress behind the face, its lappets on the shoulders.
        const hood = new Path2D('M-6.2 1.6L-5 -6.4Q-4.8 -10.6 0 -10.6Q4.8 -10.6 5 -6.4L6.2 1.6H3.4L3 -5Q0 -6.2 -3 -5L-3.4 1.6z');
        stripes(c, hood, -10.6, 2, 1.2, W.gold, W.blue); c.strokeStyle = L.line; c.lineWidth = 0.4; c.stroke(hood);
        lion(c, () => c.ellipse(0, -3, 3.6, 3.9, 0, 0, TAU), L.face);
        box(c, -3.4, -7.1, 6.8, 1, 0.5, W.gold); oval(c, 0, -7.4, 0.6, 0.8, W.gold); oval(c, 0, -7.5, 0.3, 0.4, W.bead);
        if (asleep) line(c, 'M-2.4 -3.6q.7 .6 1.4 0M1 -3.6q.7 .6 1.4 0', L.eye, 0.45);
        else if (V.blinks(t, 9)) line(c, 'M-2.4 -3.7h1.4M1 -3.7h1.4', L.eye, 0.45);
        else for (const k of [-1, 1]) { oval(c, k * 1.6, -3.8, 0.6, 0.85, L.eye); oval(c, k * 1.6 + 0.2, -4.1, 0.22, 0.22, '#ffffff'); }
        line(c, 'M0 -3v1', L.faceShade, 0.45);
        if (asleep) oval(c, 0, -1, 0.5, 0.55, '#8a3a24'); else line(c, angry ? 'M-1.1 -.6q1.1 -1 2.2 0' : 'M-1 -1.2q1 1 2 0', '#8a3a24', 0.45);
        line(c, 'M0 .8v1.4', W.goldDark, 0.9); // the little false beard
        const cheek = angry ? 'rgba(232,84,72,0.75)' : 'rgba(240,140,120,0.5)';
        oval(c, -2.4, -1.8, 0.9, 0.55, cheek); oval(c, 2.4, -1.8, 0.9, 0.55, cheek);
        if (angry) line(c, 'M-2.8 -5.3L-.9 -4.6M2.8 -5.3L.9 -4.6', L.line, 0.55);
      });
    }, { flip: dir === 'left' });
  }

  /** The sphinx flat on the floor: crossed-out eyes, his headdress slipped off and rocking, a scroll unrolling. */
  function sphinxFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 15, 3);
    at(c, x, y + 6.6, () => {
      const sway = Math.sin(t / 300) * 1.2;
      // The scroll he carried, unrolling away from him, then rolled up again.
      const k = (t / 220) % 9;
      box(c, -6 - k, 3.4, k + 1, 1.6, 0.2, K.papyrus); oval(c, -6.4 - k, 4.2, 1.4, 1.4, '#d4c08c'); oval(c, -6.4 - k, 4.2, 0.6, 0.6, '#a88c48');
      at(c, -12, 0, () => tail(c, sway), { flip: true, turn: 0.6 });
      for (const kk of [-1, 1]) at(c, -6, kk * 1.6, () => { lionBox(c, -5.4, -1.3, 6, 2.6, 1.2); oval(c, -5.2, 0, 0.8, 1.2, L.light); }, { turn: kk * (0.12 + Math.sin(t / 120) * 0.08) });
      lion(c, () => c.roundRect(-8, -3.8, 11, 7.6, 3), down(c, -4, 4, L.light, L.body));
      for (const kk of [-1, 1]) at(c, 0, kk * 3.6, () => { lionBox(c, -1, -1.1, 6.4, 2.2, 1.1); oval(c, 5, 0, 0.9, 1, L.light); }, { turn: kk * 0.35 });
      // His bare head on its side, short dark hair, crossed-out eyes.
      oval(c, 5.6, -0.6, 4.4, 4.6, '#4a2c16');
      lion(c, () => c.ellipse(6.2, 0, 3.9, 4, 0, 0, TAU), L.face);
      for (const ey of [-1.8, 1.8]) line(c, `M5.6 ${ey - 0.7}l1.4 1.4M7 ${ey - 0.7}l-1.4 1.4`, L.eye, 0.45);
      oval(c, 9, 0, 0.6, 0.8, '#8a3a24');
      // The headdress, slipped off and rocking on the floor.
      at(c, 15.4, 3.4, () => {
        const p = new Path2D('M-3.4 3.6L-2.8 -1.6Q-2.6 -4 0 -4Q2.6 -4 2.8 -1.6L3.4 3.6z');
        stripes(c, p, -4, 3.8, 1, W.gold, W.blue); c.strokeStyle = L.line; c.lineWidth = 0.4; c.stroke(p);
      }, { turn: 1.5 + Math.sin(t / 200) * 0.2 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('egypt', {
    floor, wall, sun, rug, aquarium, lamps: [60, 120, 200, 262], lamp, plant, chair, desk, envelope: scroll, glow: '50,110,120',
    wear: {
      elephant: { body: robe, head: nemes, sleeve: '#cdc4ad' },
      goldfish: { over: scribe },
      dunce: { draw: sphinx, drawFallen: sphinxFallen },
    },
  });
}());

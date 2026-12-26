// EGM Office theme pack: the « casino » room (themes/casino.js) drawn with smooth vector shapes: an elegant retro gaming hall.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const K = {
    panel: '#3a1a1e', panelDark: '#2a1114', panelLight: '#4a2428', cornice: '#1e0c0f',
    gold: '#d4a73a', goldLight: '#f2d27a', goldDark: '#94701f',
    velvet: '#9a1c28', velvetDark: '#640f19', velvetLight: '#bf3340',
    chrome: '#c9ccd3', chromeDark: '#8a8e98', cabinetRed: '#a81f2c', cabinetGreen: '#1d6a48', plinth: '#161014',
    reel: '#f2ecdc', reelShade: '#c9c0aa', bulb: '#ff4a4a', bulbDim: '#9a2a2a',
    cherry: '#d0283a', stem: '#2f8a3a', bar: '#1c1a1e', star: '#e8b020', bell: '#f0c840', bellShade: '#b8861a',
    deco: '#13362a', decoFrame: '#120c10',
    carpet: '#4a1a2a', carpetLow: '#3f1624', runner: '#a8232f', runnerDark: '#7c1622', runnerMotif: '#c4493c',
    wood: '#5a2a1c', woodDark: '#3a190f', woodLight: '#7a3e26',
    felt: '#1f7a46', feltLight: '#2c8f56', feltLine: '#5aa878', rail: '#2a1712', railLight: '#5a3424',
    card: '#f6f2e6', cardEdge: '#c8c0ae', cardBack: '#b02234',
    brass: '#c8973a', brassLight: '#ecc46a', brassDark: '#8a6224', shade: '#1f7040', shadeLight: '#3aa060', shadeDark: '#124a2a', lampOn: '#fff2b0', lampOff: '#4a4434',
    leather: '#8e1f2a', leatherDark: '#4a0d14', leatherLight: '#b0404a', button: '#5a1018',
    crystal: '#dfe8f2', crystalOff: '#b8c4d2', crystalDark: '#8c9aac', candle: '#f4ecd8',
    palm: '#3f8a44', palmDark: '#2c6a34', trunk: '#7a5432', rope: '#b3202e', ice: '#e4f4fa', napkin: '#f4f2ec',
    chipBlack: '#1e1a1e', chipRed: '#c0283a',
  };
  const mix = (a, b, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;

  // ------------------------------------------------------------------------------------- the room

  /** A plain deep plum carpet, a faint gold diamond motif, a red runner edged in gold to the grand doors. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, K.carpet, K.carpetLow); c.fillRect(0, top, w, h - top);
    c.fillStyle = down(c, top, top + 8, 'rgba(20,6,10,0.5)', 'rgba(20,6,10,0)'); c.fillRect(0, top, w, 8);
    for (let y = top + 10, row = 0; y < h; y += 24, row += 1) {
      for (let x = row % 2 ? 16 : 4; x < w; x += 24) shape(c, `M${x} ${y - 1.4}l1.4 1.4l-1.4 1.4l-1.4 -1.4z`, 'rgba(160,96,70,0.22)');
    }
    // The runner from the doors up to the manager's roulette rug.
    c.fillStyle = K.gold; c.fillRect(147.6, 80, 24.8, h - 80);
    c.fillStyle = down(c, 80, h, K.runner, '#981d29'); c.fillRect(148.8, 80, 22.4, h - 80);
    c.fillStyle = K.runnerDark; c.fillRect(150.2, 80, 0.6, h - 80); c.fillRect(169.2, 80, 0.6, h - 80);
    for (let y = 88; y < h - 16; y += 16) shape(c, `M160 ${y - 1.6}l1.6 1.6l-1.6 1.6l-1.6 -1.6z`, 'rgba(196,73,60,0.8)');
    // Grand double doors of padded red leather in a gilded frame, a small deco crest, gold handles.
    shadow(c, 160, h - 1, 22, 3, 0.35);
    shape(c, `M155 ${h - 17}h10l-1.4 -2.6h-7.2z`, K.gold); oval(c, 160, h - 19.4, 1.6, 1.6, K.goldLight);
    c.fillStyle = down(c, h - 15, h, K.goldLight, K.goldDark); c.beginPath(); c.roundRect(142.6, h - 15.4, 34.8, 15.4, [1.4, 1.4, 0, 0]); c.fill();
    for (const lx of [145.4, 160.6]) {
      box(c, lx, h - 13, 14, 13, 0.6, K.leatherDark);
      c.fillStyle = down(c, h - 12.6, h, K.leatherLight, K.leather); c.beginPath(); c.roundRect(lx + 0.6, h - 12.4, 12.8, 12.4, 0.8); c.fill();
      for (const [bx, by] of [[3.4, 2.6], [10.6, 2.6], [7, 5.6], [3.4, 8.6], [10.6, 8.6]]) { oval(c, lx + bx, h - 13 + by, 0.5, 0.5, K.button); line(c, `M${lx + bx} ${h - 13 + by}l1.8 1.5`, 'rgba(74,13,20,0.4)', 0.3); }
    }
    box(c, 159.4, h - 13, 1.2, 13, 0, K.goldDark);
    box(c, 156.6, h - 8, 1.4, 3.4, 0.6, K.goldLight); box(c, 162, h - 8, 1.4, 3.4, 0.6, K.goldLight);
  }

  /** One reel symbol about 3 wide around (sx, sy): a cherry pair, a double bar, a star or a bell. */
  function symbol(c, sx, sy, kind, dim) {
    if (kind === 0) { line(c, `M${sx - 0.8} ${sy + 0.4}Q${sx} ${sy - 1.6} ${sx + 0.6} ${sy - 1.4}M${sx + 0.8} ${sy + 0.4}L${sx + 0.6} ${sy - 1.4}`, dim(K.stem), 0.3); oval(c, sx - 0.8, sy + 0.8, 0.7, 0.7, dim(K.cherry)); oval(c, sx + 0.8, sy + 0.8, 0.7, 0.7, dim(K.cherry)); }
    else if (kind === 1) { box(c, sx - 1.4, sy - 1, 2.8, 0.8, 0.2, dim(K.bar)); box(c, sx - 1.4, sy + 0.6, 2.8, 0.8, 0.2, dim(K.bar)); }
    else if (kind === 2) at(c, sx, sy, () => shape(c, 'M0 -1.6L.45 -.5L1.6 -.45L.7 .3L1 1.5L0 .8L-1 1.5L-.7 .3L-1.6 -.45L-.45 -.5z', dim(K.star)));
    else { shape(c, `M${sx - 1.3} ${sy + 1}Q${sx - 1.2} ${sy - 1.4} ${sx} ${sy - 1.4}Q${sx + 1.2} ${sy - 1.4} ${sx + 1.3} ${sy + 1}z`, dim(K.bell)); oval(c, sx, sy + 1.2, 0.4, 0.4, dim(K.bellShade)); }
  }

  /** A classic slot machine (15 wide) against the wall; its reels and top light glow at night. */
  function slotMachine(c, x, i, night, dim) {
    const body = i % 2 ? K.cabinetGreen : K.cabinetRed;
    if (night) { soft(c, x + 7.5, 20.5, 12, 8, '255,217,138', 0.4); soft(c, x + 7.5, 8.6, 5, 4, '255,74,74', 0.6); }
    oval(c, x + 7.5, 9.6, 2.4, 1.8, night ? K.bulb : dim(K.bulbDim)); oval(c, x + 6.8, 9, 0.7, 0.5, 'rgba(255,255,255,0.45)');
    c.fillStyle = down(c, 10, 12.4, dim(K.goldLight), dim(K.goldDark)); c.beginPath(); c.roundRect(x + 2, 10.4, 11, 2.2, [1, 1, 0, 0]); c.fill();
    c.fillStyle = down(c, 12, 36, dim('#e4e6ea'), dim(K.chromeDark)); c.beginPath(); c.roundRect(x, 12, 15, 24.4, 1.6); c.fill();
    box(c, x + 1, 13, 13, 3.2, 0.6, dim(body));
    for (let k = 2.4; k < 13; k += 2.6) oval(c, x + k, 14.6, 0.35, 0.35, dim(K.goldLight));
    box(c, x + 1, 17, 13, 7.2, 0.8, dim(K.plinth));
    for (let r = 0; r < 3; r += 1) {
      const rx = x + 2 + r * 3.8;
      c.fillStyle = down(c, 18, 23.4, dim(K.reelShade), night ? '#fff4c4' : K.reel); c.fillRect(rx, 18, 3.4, 2.7);
      c.fillStyle = down(c, 20.7, 23.4, night ? '#fff4c4' : K.reel, dim(K.reelShade)); c.fillRect(rx, 20.7, 3.4, 2.7);
      symbol(c, rx + 1.7, 20.6, i === 2 ? 2 : (i * 2 + r * 3 + (i >> 1)) % 4, night ? (col) => col : dim);
    }
    line(c, `M${x + 0.4} 20.7h1.2M${x + 13.4} 20.7h1.2`, dim(K.cherry), 0.6);
    oval(c, x + 4, 25.6, 0.9, 0.6, dim(K.cherry)); oval(c, x + 7.5, 25.6, 0.9, 0.6, dim(K.gold)); oval(c, x + 11, 25.6, 0.7, 0.5, dim(K.plinth));
    c.fillStyle = down(c, 27, 32, dim(mix(body, '#ffffff', 0.15)), dim(body)); c.beginPath(); c.roundRect(x + 1, 27, 13, 5, 0.6); c.fill();
    shape(c, `M${x + 7.5} 27.8l2.2 1.7l-2.2 1.7l-2.2 -1.7z`, dim(K.gold)); oval(c, x + 7.5, 29.5, 0.6, 0.6, dim(K.goldLight));
    box(c, x + 2, 32.2, 11, 2, 0.6, dim(K.goldDark)); box(c, x + 3, 32.4, 9, 1, 0.4, dim(K.plinth));
    box(c, x, 36, 15, 3.4, 0.4, dim(K.plinth)); box(c, x, 36, 15, 0.6, 0.2, dim(K.goldDark));
    // The lever on the right side, its red ball.
    line(c, `M${x + 15.2} 24V15.6`, dim(K.chromeDark), 0.7); box(c, x + 14.6, 22.6, 1.4, 2, 0.4, dim(K.chromeDark));
    oval(c, x + 15.4, 14.8, 1.2, 1.2, dim(K.cherry)); oval(c, x + 15, 14.4, 0.4, 0.35, 'rgba(255,255,255,0.5)');
    shape(c, `M${x + 1.6} 12.6h2.4l-2.4 11z`, 'rgba(255,255,255,0.2)');
  }

  /** A framed art-deco sunburst on emerald. */
  function decoFrame(c, x, dim) {
    box(c, x, 8, 12, 18, 0.6, dim(K.gold)); box(c, x + 0.8, 8.8, 10.4, 16.4, 0.4, dim(K.decoFrame));
    c.fillStyle = down(c, 10, 24, dim('#1a4a3a'), dim(K.deco)); c.fillRect(x + 1.8, 9.8, 8.4, 14.4);
    c.save(); c.beginPath(); c.rect(x + 1.8, 9.8, 8.4, 14.4); c.clip();
    for (let k = -3; k <= 3; k += 1) line(c, `M${x + 6} 24.2L${x + 6 + k * 2.2} 9.6`, dim(k % 2 ? K.goldDark : K.gold), 0.5);
    oval(c, x + 6, 24.2, 3.6, 2.6, dim(K.goldLight));
    c.restore();
  }

  /** A heavy velvet curtain, tied back with a gold rope and tassel on the side `tie` (-1 or 1). */
  function curtain(c, x, w, tie, dim) {
    const g = c.createLinearGradient(x, 0, x + w, 0);
    for (let i = 0; i <= 6; i += 1) g.addColorStop(i / 6, dim(i % 2 ? K.velvetDark : K.velvetLight));
    c.fillStyle = g;
    const pinch = tie < 0 ? x + 1.4 : x + w - 1.4;
    c.fill(new Path2D(`M${x} 4H${x + w}V20Q${pinch} 22.4 ${x + w} 25L${x + w + (tie > 0 ? 0 : 0.6)} 38.4H${x - (tie < 0 ? 0 : 0.6)}L${x} 25Q${pinch} 22.4 ${x} 20z`));
    c.fillStyle = down(c, 3, 6.4, dim(K.velvetLight), dim(K.velvetDark)); c.beginPath(); c.roundRect(x - 1, 3, w + 2, 3.4, [0, 0, 1.4, 1.4]); c.fill();
    for (let i = 0; i < w + 1; i += 2) oval(c, x + i, 6.6, 0.45, 0.6, dim(K.gold));
    line(c, `M${x} 22Q${pinch} 23.6 ${x + w} 22`, dim(K.gold), 1);
    const tx = tie < 0 ? x + 1 : x + w - 1;
    oval(c, tx, 23.4, 1.1, 1, dim(K.goldLight)); shape(c, `M${tx - 0.9} 24.2h1.8l.5 3.8h-2.8z`, dim(K.goldDark)); line(c, `M${tx - 1} 27.8h2`, dim(K.goldLight), 0.5);
  }

  /** The gaming hall's wall: mahogany panels under a gold cornice, curtains, slot machines and art-deco frames. */
  function wall(c, w, height, night) {
    const dim = (col) => (night ? mix(col, '#0a0408', 0.45) : col);
    c.fillStyle = down(c, 0, height, dim(K.panelLight), dim(K.panel)); c.fillRect(0, 0, w, height);
    for (let x = 0; x < w; x += 20) {
      box(c, x + 2, 8, 16, 24, 0.6, dim('rgba(30,10,14,0.35)')); box(c, x + 2.5, 8.5, 15, 23, 0.4, dim(K.panel));
      line(c, `M${x + 2.5} 8.6h15`, dim(K.panelLight), 0.4);
    }
    c.fillStyle = down(c, 0, 3, dim(K.cornice), dim('#2a1216')); c.fillRect(0, 0, w, 3);
    box(c, 0, 3, w, 0.9, 0, dim(K.gold)); box(c, 0, 3.9, w, 0.6, 0, dim(K.goldDark));
    box(c, 0, 33, w, 0.9, 0, dim(K.gold));
    c.fillStyle = down(c, 34, height, dim(K.panelDark), dim(K.cornice)); c.fillRect(0, 33.9, w, height - 33.9);
    for (let x = 4; x < w; x += 10) box(c, x, 35.6, 7, 2.4, 0.4, dim('rgba(255,220,180,0.05)'));
    decoFrame(c, 104, dim); decoFrame(c, 204, dim);
    [19, 37, 67, 85, 220, 238, 268, 286].forEach((x, i) => slotMachine(c, x, i, night, dim));
    curtain(c, 0, 12, 1, dim); curtain(c, 308, 12, -1, dim);
    curtain(c, 124, 13, -1, dim); curtain(c, 183, 13, 1, dim);
    if (night) { c.fillStyle = down(c, 0, 8, 'rgba(10,4,8,0.5)', 'rgba(10,4,8,0)'); c.fillRect(0, 0, w, 8); }
  }

  /** Warm light from the chandeliers on the carpet. */
  function sun(c) { for (const x of [60, 120, 200, 262]) soft(c, x, 52, 26, 10, '255,210,140', 0.12); }

  /** A round rug woven like a roulette wheel: gold rim, red and black pockets, one green, a gold turret. */
  function rug(c, x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2 + 1, a = w / 2 + 6, b = h / 2 + 3;
    at(c, cx, cy, () => {
      c.scale(1, b / a);
      oval(c, 1, 2.6 * a / b, a + 0.6, a + 0.6, 'rgba(10,2,6,0.35)');
      oval(c, 0, 0, a, a, K.gold); oval(c, 0, 0, a * 0.94, a * 0.94, K.chipBlack);
      for (let s = 0; s < 18; s += 1) {
        if (s % 2 === 0 && s !== 4) continue;
        c.fillStyle = s === 4 ? K.felt : K.runner;
        c.beginPath(); c.arc(0, 0, a * 0.9, (s * TAU) / 18, ((s + 1) * TAU) / 18); c.arc(0, 0, a * 0.68, ((s + 1) * TAU) / 18, (s * TAU) / 18, true); c.closePath(); c.fill();
      }
      c.strokeStyle = 'rgba(212,167,58,0.6)'; c.lineWidth = 0.4; c.beginPath(); c.arc(0, 0, a * 0.9, 0, TAU); c.stroke();
      oval(c, 0, 0, a * 0.66, a * 0.66, K.goldDark);
      const g = c.createRadialGradient(-a * 0.15, -a * 0.15, 1, 0, 0, a * 0.62); g.addColorStop(0, K.woodLight); g.addColorStop(1, K.wood);
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, a * 0.62, 0, TAU); c.fill();
      oval(c, 0, 0, a * 0.36, a * 0.36, K.woodLight);
      for (let k = 0; k < 4; k += 1) at(c, 0, 0, () => box(c, -0.5, -a * 0.34, 1, a * 0.68, 0.5, K.gold), { turn: (k * Math.PI) / 2 });
      oval(c, 0, 0, 2.2, 2.2, K.goldLight); oval(c, -0.6, -0.6, 0.7, 0.7, '#fff2c4');
      oval(c, a * 0.78, -a * 0.1, 1, 1, '#f4f0e6');
    });
  }

  /** A round tank rimmed with gold on a mahogany pedestal, gold coins on its floor. */
  function aquarium(c, x, y, t) {
    const cx = x + 20, cy = y + 8.6;
    c.fillStyle = down(c, y + 17, y + 26, K.woodLight, K.woodDark); c.fill(new Path2D(`M${cx - 4} ${y + 17}h8l1 8h-10z`));
    box(c, cx - 8, y + 24.6, 16, 2, 0.6, K.gold); box(c, cx - 9, y + 26.4, 18, 1, 0.4, K.goldDark);
    oval(c, cx, cy + 0.8, 21.6, 10.4, 'rgba(10,2,6,0.35)');
    c.fillStyle = down(c, cy - 10, cy + 10, K.goldLight, K.goldDark); c.beginPath(); c.ellipse(cx, cy, 21.4, 10.2, 0, 0, TAU); c.fill();
    c.save();
    c.beginPath(); c.ellipse(cx, cy, 19.6, 8.8, 0, 0, TAU); c.clip();
    V.tank(c, x, y - 1, t, { tall: 20, water: ['#6cc0d8', '#2a6f8f'], sand: ['#d4a73a', '#b88a2a'], stones: ['#f2d27a', '#d4a73a'], weeds: ['#1d6a48', '#2f8a5a'], shine: 0.9 });
    for (const [dx, dy] of [[22, 14.6], [25, 13.8], [27, 14.8], [11, 15.4]]) { oval(c, x + dx, y + dy, 1.4, 0.6, K.goldDark); oval(c, x + dx, y + dy - 0.3, 1.3, 0.5, K.goldLight); }
    c.restore();
    c.strokeStyle = 'rgba(255,240,200,0.6)'; c.lineWidth = 0.5; c.beginPath(); c.ellipse(cx, cy, 20.4, 9.5, 0, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
    line(c, `M${cx - 16} ${y + 16.6}q16 2 32 0`, K.goldLight, 0.5);
  }

  /** In the corners: palms in brass urns, a velvet rope between two posts, an ice bucket on its stand. */
  function plant(c, x, y, t) {
    shadow(c, x + 6, y + 19.4, 8, 2, 0.4);
    if (y < 100 && x > 100) {
      for (const px of [x + 2.5, x + 10.5]) {
        oval(c, px, y + 5, 1.6, 1.6, K.brassLight); line(c, `M${px} ${y + 6}V${y + 17.6}`, K.brass, 1);
        c.fillStyle = down(c, y + 17, y + 20, K.brassLight, K.brassDark); c.beginPath(); c.ellipse(px, y + 18.6, 2.6, 1.2, 0, 0, TAU); c.fill();
      }
      const sag = Math.sin(t / 900 + x) * 0.3;
      c.lineCap = 'round';
      c.strokeStyle = K.rope; c.lineWidth = 1.1; c.beginPath(); c.moveTo(x + 3.6, y + 6.2); c.quadraticCurveTo(x + 6.5, y + 10.6 + sag, x + 9.4, y + 6.2); c.stroke();
      c.strokeStyle = K.velvetLight; c.lineWidth = 0.35; c.beginPath(); c.moveTo(x + 4, y + 6.8); c.quadraticCurveTo(x + 6.5, y + 10.4 + sag, x + 9, y + 6.8); c.stroke();
      return;
    }
    if (y > 100 && x < 100) {
      line(c, `M${x + 3} ${y + 11}L${x + 2} ${y + 20}M${x + 9} ${y + 11}L${x + 10} ${y + 20}M${x + 6} ${y + 11}V${y + 19.6}`, K.brassDark, 0.8);
      line(c, `M${x + 2.4} ${y + 15.6}h7.2`, K.brass, 0.6);
      oval(c, x + 4.2, y + 4.4, 1.6, 1.4, K.ice); oval(c, x + 7, y + 3.6, 1.4, 1.8, K.ice); oval(c, x + 5.6, y + 4.8, 0.6, 0.5, K.crystalDark);
      line(c, `M${x + 6.6} ${y + 4.4}L${x + 5.2} ${y - 1}`, '#1f5a34', 1.2); box(c, x + 4.4, y - 2, 1.6, 1.4, 0.4, K.goldDark);
      c.fillStyle = down(c, y + 4, y + 11, K.brassLight, K.brassDark); c.fill(new Path2D(`M${x + 1.6} ${y + 4.4}h8.8l-.8 6.2q-.2 .6 -.8 .6h-5.6q-.6 0 -.8 -.6z`));
      box(c, x + 1, y + 4, 10, 1.2, 0.6, K.brassLight); box(c, x + 3, y + 5.8, 0.8, 4, 0.4, 'rgba(255,255,255,0.4)');
      shape(c, `M${x + 8.4} ${y + 3.6}h2.6l.4 6l-1.4 -.8l-1 1z`, K.napkin);
      return;
    }
    const sway = Math.sin(t / 1400 + x) * 0.04;
    at(c, x + 6, y + 5, () => {
      for (const [turn, len, col] of [[-1.3, 6.4, K.palmDark], [1.3, 6.4, K.palmDark], [-0.7, 7.2, K.palm], [0.7, 7.2, K.palm], [0, 6, K.palm]]) {
        at(c, 0, 0, () => { shape(c, `M0 0Q${-len * 0.22} ${-len * 0.6} 0 ${-len}Q${len * 0.25} ${-len * 0.55} 0 0z`, col); line(c, `M0 0V${-len + 1}`, 'rgba(255,255,255,0.18)', 0.25); }, { turn: turn + sway * 2 });
      }
    });
    line(c, `M${x + 6} ${y + 12.6}V${y + 5}`, K.trunk, 1.6);
    for (const yy of [7, 9.6]) line(c, `M${x + 5.2} ${y + yy}h1.6`, K.woodDark, 0.35);
    c.fillStyle = down(c, y + 12, y + 20, K.brassLight, K.brassDark); c.fill(new Path2D(`M${x + 1.2} ${y + 12.4}h9.6q-.4 4.2 -3 5.2v1.6h1.2v.8h-6v-.8h1.2v-1.6q-2.6 -1 -3 -5.2z`));
    box(c, x + 0.8, y + 12, 10.4, 1.4, 0.6, K.brassLight); line(c, `M${x + 2.6} ${y + 15}h6.8`, K.brassDark, 0.4);
  }

  /** A crystal chandelier: gold arms, three candles whose flames take the stage colour, drops that glint. */
  function lamp(c, x, light, t = 0) {
    V.lampGlow(c, x, 31, light);
    line(c, `M${x} 22V29.6`, K.goldDark, 0.6); oval(c, x, 29.6, 1.4, 0.8, K.gold);
    line(c, `M${x - 5} 29.6Q${x - 5} 32.4 ${x} 32Q${x + 5} 32.4 ${x + 5} 29.6`, K.gold, 0.7);
    oval(c, x, 32.2, 2.6, 1, K.goldDark);
    for (const cx of [x - 5, x, x + 5]) {
      const top = cx === x ? 26.6 : 27.6;
      oval(c, cx, top + 2.6, 1.1, 0.4, K.gold); box(c, cx - 0.5, top, 1, 2.6, 0.3, K.candle);
      if (light) {
        const f = 1 + Math.sin(t / 120 + cx) * 0.18;
        soft(c, cx, top - 1, 2.6, 2.6, '255,230,170', 0.7 * Math.max(0, light.strength));
        c.fillStyle = down(c, top - 2.4 * f, top, '#ffffff', mix(light.color, '#ffffff', 0.4));
        c.beginPath(); c.moveTo(cx - 0.5, top); c.quadraticCurveTo(cx - 0.6, top - 1, cx, top - 2.2 * f); c.quadraticCurveTo(cx + 0.6, top - 1, cx + 0.5, top); c.closePath(); c.fill();
      }
    }
    const drop = light ? mix(K.crystal, light.color, 0.3) : K.crystalOff;
    for (const i of [-4.4, -2.6, -0.9, 0.9, 2.6, 4.4]) {
      const len = Math.abs(i) < 1 ? 3.8 : Math.abs(i) < 3 ? 3 : 2;
      line(c, `M${x + i} 32.6v${len}`, drop, 0.4); shape(c, `M${x + i} ${32.6 + len}l.6 .9l-.6 1l-.6 -1z`, K.crystalDark);
    }
    line(c, `M${x} 33v4.6`, drop, 0.45); shape(c, `M${x} 37.6l.8 1.1l-.8 1.2l-.8 -1.2z`, drop);
    if (!light) return;
    const g = Math.floor(t / 220 + x) % 9;
    if (g < 6) at(c, x - 4.4 + g * 1.76, 34.6, () => shape(c, 'M0 -1.2Q.15 -.15 1.2 0Q.15 .15 0 1.2Q-.15 .15 -1.2 0Q-.15 -.15 0 -1.2z', '#ffffff'));
  }

  /** A tufted red leather chair back with gold studs, behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 0.6, 9, 2.8, 0.35);
    box(c, x - 7, y - 16.4, 14, 11.4, 3.4, K.leatherDark);
    c.fillStyle = down(c, y - 16, y - 6, K.leatherLight, K.leather); c.beginPath(); c.roundRect(x - 6.2, y - 15.6, 12.4, 9.8, 2.8); c.fill();
    for (const [bx, by] of [[-3, -12.6], [1, -12.6], [-1, -10.2], [3, -10.2], [-3, -7.8], [1, -7.8], [5, -12.6], [-5, -10.2]]) {
      if (Math.abs(bx) > 4.6 && by < -11) continue;
      oval(c, x + bx, y + by, 0.5, 0.5, K.button); line(c, `M${x + bx - 1.4} ${y + by - 1.2}l1.4 1.2l1.4 -1.2`, 'rgba(74,13,20,0.45)', 0.3);
    }
    for (let i = -5.6; i <= 5.6; i += 1.4) oval(c, x + i, y - 16, 0.35, 0.35, K.gold);
  }

  /**
   * A card table: green felt in a padded leather rail, a stack of chips in the lens colour, a red and
   * black stack, a deck and a dealt card, and a banker's lamp with a green shade that lights while
   * someone works.
   */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.8, 19, 3.4, 0.45);
    for (const k of [-1, 1]) { c.fillStyle = down(c, y + 10, y + 14, K.wood, K.woodDark); c.fill(new Path2D(`M${x + k * 11.6 - 1.5} ${y + 10}h3l-.4 4h-2.2z`)); }
    c.fillStyle = down(c, y + 5, y + 11.4, K.woodLight, K.wood); c.beginPath(); c.roundRect(x - 14.6, y + 5, 29.2, 6.4, [0, 0, 1.4, 1.4]); c.fill();
    box(c, x - 14.6, y + 8.6, 29.2, 0.9, 0, K.gold); box(c, x - 14.6, y + 9.5, 29.2, 0.4, 0, K.goldDark);
    // The padded rail around the felt, seen from above.
    c.fillStyle = down(c, y - 4, y + 7, K.railLight, K.rail); c.beginPath(); c.roundRect(x - 15.8, y - 3.8, 31.6, 10.4, 3.6); c.fill();
    c.fillStyle = down(c, y - 2, y + 5, K.feltLight, K.felt); c.beginPath(); c.roundRect(x - 13.8, y - 2, 27.6, 6.8, 2.4); c.fill();
    c.strokeStyle = 'rgba(90,168,120,0.55)'; c.lineWidth = 0.35; c.beginPath(); c.ellipse(x, y - 1, 8, 4.4, 0, 0.25, Math.PI - 0.25); c.stroke();
    line(c, `M${x - 15} ${y - 3}q15 -1.2 30 0`, 'rgba(255,220,190,0.25)', 0.4);
    // Chips: a stack of the lens colour, a red and black one beside it.
    const pale = mix(accent, '#ffffff', 0.45);
    for (let i = 0; i < 4; i += 1) { oval(c, x - 10.4, y + 3 - i * 0.9, 2, 0.9, accent); line(c, `M${x - 11.6} ${y + 3 - i * 0.9 + 0.3}h0.8M${x - 9.8} ${y + 3 - i * 0.9 + 0.5}h0.8`, pale, 0.3); }
    oval(c, x - 10.4, y + 0.3, 2, 0.9, pale); oval(c, x - 10.4, y + 0.3, 1.1, 0.45, accent);
    for (let i = 0; i < 3; i += 1) oval(c, x - 6, y + 3.4 - i * 0.9, 1.5, 0.7, i % 2 ? K.chipBlack : K.chipRed);
    oval(c, x - 6, y + 1.6, 0.7, 0.3, '#f0ece0');
    // The deck and a dealt card face down.
    at(c, x - 3, y + 2.6, () => { box(c, -1.4, -1.2, 2.8, 2.6, 0.3, K.cardEdge); box(c, -1.4, -1.6, 2.8, 2.6, 0.3, K.card); }, { turn: -0.1 });
    at(c, x + 3.4, y + 3, () => { box(c, -1.3, -1.2, 2.6, 2.4, 0.3, K.cardBack); box(c, -0.9, -0.8, 1.8, 1.6, 0.2, 'rgba(255,255,255,0.35)'); }, { turn: 0.2 });
    // The banker's lamp: brass base and stem, green glass shade, a warm bulb under it while lit.
    if (lit) soft(c, x + 9.6, y - 1, 11, 5, '255,217,138', 0.4 + (Math.floor(t / 600) % 2) * 0.06);
    oval(c, x + 9.6, y + 0.4, 3.6, 1, K.brassDark); c.fillStyle = down(c, y - 1.4, y + 0.6, K.brassLight, K.brass); c.beginPath(); c.ellipse(x + 9.6, y - 0.2, 3.6, 1, 0, 0, TAU); c.fill();
    line(c, `M${x + 9.6} ${y - 0.4}V${y - 5}`, K.brassDark, 0.7);
    line(c, `M${x + 12.4} ${y - 5}v2.2`, K.brassLight, 0.4); oval(c, x + 12.4, y - 2.6, 0.4, 0.4, K.brassLight);
    if (lit) oval(c, x + 9.6, y - 5, 4.4, 1, K.lampOn);
    c.fillStyle = down(c, y - 9.4, y - 5, K.shadeLight, K.shadeDark); c.fill(new Path2D(`M${x + 4.4} ${y - 5}Q${x + 4.6} ${y - 9.4} ${x + 9.6} ${y - 9.4}Q${x + 14.6} ${y - 9.4} ${x + 14.8} ${y - 5}z`));
    box(c, x + 4.2, y - 5.6, 10.8, 0.8, 0.4, lit ? K.lampOn : K.lampOff);
    shape(c, `M${x + 6} ${y - 6}Q${x + 6.4} ${y - 8.6} ${x + 9} ${y - 8.8}L${x + 8.6} ${y - 8}Q${x + 7} ${y - 7.6} ${x + 6.8} ${y - 6}z`, 'rgba(255,255,255,0.35)');
  }

  /** The report: an oversized playing card with an invented gold-and-red emblem; read, it lies face down, greyed. */
  function luckyCard(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        at(c, 0, 0, () => {
          box(c, -3.6, -3.4, 7.2, 6.8, 0.8, '#d2ccc4');
          c.save(); c.beginPath(); c.rect(-3, -2.8, 6, 5.6); c.clip();
          c.strokeStyle = '#a69d96'; c.lineWidth = 0.35; c.beginPath();
          for (let k = -6; k <= 6; k += 1.4) { c.moveTo(k - 4, -3); c.lineTo(k + 4, 3); c.moveTo(k + 4, -3); c.lineTo(k - 4, 3); }
          c.stroke(); c.restore();
        }, { turn: 0.12 });
        return;
      }
      at(c, 0, 0, () => {
        box(c, -3.5, -4, 7, 8, 0.9, '#fbf6ea'); c.strokeStyle = '#c8c0ae'; c.lineWidth = 0.35; c.beginPath(); c.roundRect(-3.5, -4, 7, 8, 0.9); c.stroke();
        shape(c, 'M0 -2.6Q1.6 -.6 2 .2Q1.6 1 0 2.8Q-1.6 1 -2 .2Q-1.6 -.6 0 -2.6z', '#c41e3a');
        oval(c, 0, 0.1, 0.8, 0.9, '#e8b830'); oval(c, -0.25, -0.2, 0.25, 0.3, '#fff3c4');
        shape(c, 'M-2.7 -3.4l.6 .7l-.6 .7l-.6 -.7z', '#c41e3a'); shape(c, 'M2.7 2l.6 .7l-.6 .7l-.6 -.7z', '#c41e3a');
      }, { turn: -0.08 });
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  const W = {
    tux: '#1f1c26', tuxLight: '#34303e', satin: '#46415a', shirt: '#f4f2ee', stud: '#d4a73a', pocket: '#c0283a',
    vest: '#1a1418', bow: '#b01e2e', bowDark: '#7a1420', visor: 'rgba(60,190,100,0.75)', visorDark: '#1e7034',
  };

  /** The pit boss's black tuxedo: satin lapels, a white shirt front, gold studs, a bow tie, a red pocket square. */
  function tuxedo(c, { side, back }) {
    c.fillStyle = down(c, 2, 12, W.tuxLight, W.tux);
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.6, 4.2); else c.roundRect(-7.2, 2.2, 14.4, 9.4, 4.2);
    c.fill();
    if (back) { line(c, 'M0 6.4v5', '#0e0c12', 0.5); box(c, -2.4, 2.2, 4.8, 0.9, 0.4, W.shirt); return; }
    if (side) { shape(c, 'M2.6 2.4L5.2 5V8.4L2.2 4.6z', W.shirt); line(c, 'M2 3.4L4.4 8.8', W.satin, 0.8); shape(c, 'M4.2 2.6l1.4 -.6v1.6z', W.bow); return; }
    shape(c, 'M-2.6 2.4h5.2L1.6 11.2H-1.6z', W.shirt);
    shape(c, 'M-2.8 2.2L-.8 9.6L-2 10L-5 4.4z', W.satin); shape(c, 'M2.8 2.2L.8 9.6L2 10L5 4.4z', W.satin);
    for (const sy of [6.6, 8.6]) oval(c, 0, sy, 0.4, 0.4, W.stud);
    shape(c, 'M3.6 6.6l.8 -1l.8 1z', W.pocket); box(c, 3.4, 6.5, 2, 0.4, 0.2, W.pocket);
    shape(c, 'M0 3.6L-2.2 2.6V4.6zM0 3.6L2.2 2.6V4.6z', W.bow); oval(c, 0, 3.6, 0.6, 0.6, W.bowDark);
  }

  /** A croupier: a green visor, a bow tie, black waistcoat edges at the sides of the lens shirt, garters on the sleeves. */
  function croupier(c, { side, back, seated, walking, t }) {
    const step = walking ? Math.sin((t / 420) * TAU) * 0.5 : 0;
    if (!seated) {
      if (side) box(c, -3.6, 1, 1.2, 6, 0.5, W.vest);
      else { box(c, -4.5, 0.4, 1.2, 6.6, 0.5, W.vest); box(c, 3.3, 0.4, 1.2, 6.6, 0.5, W.vest); }
      if (!side) { box(c, -5, 3 + step, 2.2, 0.7, 0.3, W.vest); box(c, 2.8, 3 - step, 2.2, 0.7, 0.3, W.vest); }
      else box(c, -0.4, 3 + step, 2.2, 0.7, 0.3, W.vest);
    }
    if (!back) {
      if (side) shape(c, 'M2.4 .6l1.6 -.9v1.8zM2.4 .6l-1.4 -.9v1.8z', W.bow);
      else { shape(c, 'M0 .4L-2 -.6V1.4zM0 .4L2 -.6V1.4z', W.bow); oval(c, 0, 0.4, 0.55, 0.55, W.bowDark); }
    }
    // The visor: a dark band round the head, a green translucent brim at the front.
    line(c, side ? 'M-5.2 -8.4Q0 -10.2 5 -8.6' : back ? 'M-5.4 -8.6Q0 -7.4 5.4 -8.6' : 'M-5.6 -8.4Q0 -10.4 5.6 -8.4', W.visorDark, 0.9);
    if (back) return;
    if (side) shape(c, 'M2 -9.4Q6.4 -9.4 8.2 -7.6Q5 -7.8 2.4 -8.4z', W.visor);
    else shape(c, 'M-5.4 -8.6Q0 -10.6 5.4 -8.6Q5.8 -6.6 5 -6.4Q0 -8 -5 -6.4Q-5.8 -6.6 -5.4 -8.6z', W.visor);
  }

  // Willy as a little stage magician: top hat, purple waistcoat, a black cape lined with red, a wand.
  const M = {
    hat: '#1b1820', hatShine: '#45404f', band: '#b8202e', cape: '#221c2a', lining: '#c2283a', vest: '#5a2f7a', vestDark: '#3e1f56',
    shirt: '#f3f0ea', skin: '#f1c9a5', skinShade: '#d9a982', hair: '#5a3a24', pants: '#2a2630', glove: '#ffffff', wand: '#141216', star: '#ffe27a',
  };
  const EYE = '#1c1720';

  /** His top hat, with (0, 0) at the middle of its brim. */
  function topHat(c) {
    oval(c, 0, 0, 5.4, 1.3, M.hat);
    c.fillStyle = down(c, -8, 0, M.hatShine, M.hat); c.beginPath(); c.roundRect(-3.4, -8, 6.8, 8, [1, 1, 0.4, 0.4]); c.fill();
    oval(c, 0, -8, 3.4, 0.8, '#2a2632');
    box(c, -3.4, -2.6, 6.8, 1.6, 0, M.band);
    box(c, -2.4, -7.2, 0.9, 4, 0.45, 'rgba(255,255,255,0.18)');
  }
  /** The wand, held at (0, 0), its white tip twinkling now and then. */
  function wand(c, t, asleep) {
    line(c, 'M0 0L4 -3.4', M.wand, 0.7); line(c, 'M3.2 -2.7L4 -3.4', M.glove, 0.8);
    if (!asleep && Math.floor(t / 700) % 3 === 0) {
      const k = (t % 700) / 700;
      at(c, 4.6, -4, () => shape(c, 'M0 -2Q.25 -.25 2 0Q.25 .25 0 2Q-.25 .25 -2 0Q-.25 -.25 0 -2z', M.star), { scale: 0.4 + Math.sin(k * Math.PI) * 0.7, turn: k * 2 });
    }
  }

  function magician(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      // The cape behind him, swinging a little while he walks.
      const flare = swing * 0.6;
      if (!back) {
        if (side) shape(c, 'M1 -.6Q-4.6 -.6 -5.6 8.6Q-1 9.4 1.4 8z', M.lining);
        else { c.fillStyle = M.cape; c.beginPath(); c.moveTo(-4, -0.6); c.lineTo(-6.4 - flare, 8.6); c.quadraticCurveTo(0, 9.6, 6.4 - flare, 8.6); c.lineTo(4, -0.6); c.fill(); c.strokeStyle = M.lining; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-4.4, 0); c.lineTo(-6 - flare, 8.4); c.moveTo(4.4, 0); c.lineTo(6 - flare, 8.4); c.stroke(); }
      }
      if (!seated) V.legs(c, walking || angry, t, side, M.pants);
      const arm = (k) => at(c, k * (side ? 0.6 : 3.9), 1.4, () => {
        box(c, -1.1, 0, 2.2, 4.4, 1.1, M.cape); oval(c, 0, 4.6, 1.15, 1.1, M.glove);
        if (k > 0 && !carrying) at(c, 0, 4.6, () => wand(c, t, asleep), { turn: side ? 0 : 0.6 });
      }, { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : party ? -k * (2.5 + Math.sin(t / 110 + k) * 0.2) : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      const wide = side ? 3.5 : 4.4;
      if (back) {
        c.fillStyle = down(c, -1, 9, '#2e2638', M.cape); c.beginPath(); c.moveTo(-4.6, -0.8); c.lineTo(-6 - flare, 8.8); c.quadraticCurveTo(0, 9.8, 6 - flare, 8.8); c.lineTo(4.6, -0.8); c.closePath(); c.fill();
        line(c, 'M-4 -.4h8', M.hat, 1);
      } else {
        c.fillStyle = down(c, -1, 7, M.vest, M.vestDark); c.beginPath(); c.roundRect(-wide, -0.6, wide * 2, 7.8, 2.6); c.fill();
        if (side) { shape(c, 'M1.4 -.4h2v4l-2 -.6z', M.shirt); shape(c, 'M3.4 .2l1.2 -.8v1.6z', M.band); shape(c, 'M1 -.6Q-4.6 -.6 -4.4 7.4L-1.6 7.6Q-3 2 1 1z', M.cape); }
        else {
          shape(c, 'M-1.6 -.5h3.2L0 4z', M.shirt);
          shape(c, 'M0 .3L-1.8 -.6V1.2zM0 .3L1.8 -.6V1.2z', M.band);
          for (const by of [3.4, 5]) oval(c, -0.9, by, 0.35, 0.35, '#e8c35a');
          line(c, 'M-4.4 6.4h8.8', M.vestDark, 0.6);
        }
      }
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (side) {
          oval(c, 0, -3.6, 4.9, 4.7, M.hair); oval(c, 0.8, -3.3, 4.5, 4.4, M.skin); oval(c, 5, -2.8, 0.9, 0.7, M.skin);
          if (asleep) line(c, 'M2 -3.6q.8 .7 1.6 0', EYE, 0.55);
          else if (V.blinks(t, 9)) line(c, 'M2 -3.8h1.6', EYE, 0.6); else { oval(c, 2.8, -3.8, 0.75, 1, EYE); oval(c, 3, -4.1, 0.28, 0.28, '#fff'); }
          line(c, angry ? 'M2.4 -1q.9 -.6 1.9 0' : 'M2.4 -1.3q.9 .8 1.9 0', '#a8503f', 0.6); oval(c, 1.4, -2, 1, 0.65, angry ? 'rgba(232,84,72,0.75)' : 'rgba(240,140,140,0.6)');
          if (angry) line(c, 'M1.6 -5.6l2.2 .9', M.hair, 0.7);
          oval(c, -1.4, -3, 0.9, 1.3, M.skinShade);
        } else {
          for (const k of [-1, 1]) oval(c, k * 4.7, -3, 1, 1.3, M.skinShade);
          oval(c, 0, -3.8, 5, 4.7, M.hair);
          if (!back) {
            oval(c, 0, -3.2, 4.6, 4.2, M.skin);
            if (asleep) line(c, 'M-2.8 -3.2q.8 .8 1.6 0M1.2 -3.2q.8 .8 1.6 0', EYE, 0.6);
            else if (V.blinks(t, 9)) line(c, 'M-2.7 -3.4h1.5M1.2 -3.4h1.5', EYE, 0.6);
            else for (const k of [-1, 1]) { oval(c, k * 1.9, -3.6, 0.8, 1.05, EYE); oval(c, k * 1.9 + 0.25, -3.95, 0.28, 0.28, '#fff'); }
            if (asleep) oval(c, 0, -1, 0.6, 0.7, '#a8503f'); else line(c, angry ? 'M-1.3 -.7q1.3 -1.3 2.6 0' : 'M-1.2 -1.5q1.2 1.2 2.4 0', '#a8503f', 0.6);
            if (angry) line(c, 'M-3.3 -5.5L-1.1 -4.7M3.3 -5.5L1.1 -4.7', M.hair, 0.7);
            const cheek = angry ? 'rgba(232,84,72,0.75)' : 'rgba(240,140,140,0.6)';
            oval(c, -3.1, -1.9, 1.1, 0.7, cheek); oval(c, 3.1, -1.9, 1.1, 0.7, cheek);
          }
        }
        // The top hat rocks from side to side.
        at(c, side ? -0.3 : 0, -7.2, () => topHat(c), { turn: asleep ? 0.2 : Math.sin(t / 500) * 0.12 + swing * 0.05 });
      });
    }, { flip: dir === 'left' });
  }

  /** The magician flat on his cape: crossed-out eyes, his hat rolled off rocking, cards fluttering down. */
  function magicianFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 15, 3);
    at(c, x, y + 6.6, () => {
      // The cape spread under him, its red lining.
      shape(c, 'M3 -5.4Q-6 -7.4 -12.4 -4.4Q-13.6 0 -12.4 4.6Q-6 7.6 3 5.6z', M.lining);
      shape(c, 'M3 -4.8Q-6 -6.6 -11.6 -3.8Q-12.6 0 -11.6 4Q-6 6.8 3 5z', M.cape);
      for (const k of [-1, 1]) at(c, -5, k * 1.5, () => { box(c, -5, -1.2, 5.6, 2.4, 1.1, M.pants); oval(c, -5.2, 0, 1, 1.7, '#2b2233'); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      c.fillStyle = down(c, -3.6, 3.6, M.vest, M.vestDark); c.beginPath(); c.roundRect(-6, -3.6, 8.6, 7.2, 2.6); c.fill();
      shape(c, 'M2.6 -1.4L-1 0L2.6 1.4z', M.shirt); shape(c, 'M2.2 0l.8 -1v2z', M.band);
      for (const k of [-1, 1]) at(c, -1, k * 3.6, () => { box(c, -1, -1.1, 5.4, 2.2, 1.1, M.cape); oval(c, 4.6, 0, 1.1, 1.1, M.glove); }, { turn: k * 0.4 });
      oval(c, 5.4, -0.6, 4.7, 4.9, M.hair); oval(c, 5.9, 0, 4.3, 4.3, M.skin);
      line(c, 'M4.2 -2.3l1.6 1.6M5.8 -2.3l-1.6 1.6M7.4 -2.3l1.6 1.6M9 -2.3l-1.6 1.6', EYE, 0.6);
      oval(c, 6.6, 1.8, 0.9, 0.7, '#a8503f');
      // The wand dropped on the floor.
      line(c, 'M-8 6.4h6', M.wand, 0.7); line(c, 'M-2.6 6.4h.8', M.glove, 0.8);
      // The top hat rolled off on its side, rocking.
      at(c, 15.4, 3.4, () => topHat(c), { turn: 1.5 + Math.sin(t / 200) * 0.2, scale: 0.9 });
      // Cards spilled from his sleeve: one on the floor, two fluttering down in turn.
      at(c, -19, 5.4, () => { box(c, -1.4, -1, 2.8, 2, 0.3, K.card); shape(c, 'M0 -.6l.5 .6l-.5 .6l-.5 -.6z', K.cherry); }, { turn: 0.3 });
      for (const [ox, off, pip] of [[-4, 0, K.cherry], [6, 7, K.bar]]) {
        const k = ((t / 170) + off) % 9;
        const lx = ox + Math.sin(t / 240 + off) * 3, ly = -14 + k;
        at(c, lx, ly, () => {
          c.scale(Math.cos(t / 200 + off) || 0.01, 1);
          box(c, -1.3, -1.7, 2.6, 3.4, 0.3, K.card); c.strokeStyle = K.cardEdge; c.lineWidth = 0.25; c.beginPath(); c.roundRect(-1.3, -1.7, 2.6, 3.4, 0.3); c.stroke();
          shape(c, 'M0 -.8l.6 .8l-.6 .8l-.6 -.8z', pip);
        }, { turn: Math.sin(t / 300 + off) * 0.4 });
      }
    }, { flip: dir === 'left' });
  }

  V.addTheme('casino', {
    floor, wall, sun, rug, aquarium, lamps: [60, 120, 200, 262], lamp, plant, chair, desk, envelope: luckyCard, glow: '70,50,40',
    wear: {
      elephant: { body: tuxedo, sleeve: '#141219' },
      goldfish: { over: croupier },
      dunce: { draw: magician, drawFallen: magicianFallen },
    },
  });
}());

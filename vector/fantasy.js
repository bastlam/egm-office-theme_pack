// EGM Office theme pack: the « fantasy » room (themes/fantasy.js) drawn with smooth vector shapes: the hall of a school of magic, lecterns and floating candles.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const M = {
    stone: '#7d7a86', stoneLight: '#8d8a96', stoneDark: '#615e6b', mortar: '#4f4c58', beam: '#4a3020',
    glass: ['#a9b8c6', '#b8c4cf', '#9fb0c0', '#b8c4cf', '#8597b3', '#a98579', '#c2b282', '#a9b8c6'], lead: '#2b2233',
    carpet: '#7a2f3e', carpetEdge: '#d9a94a',
    wood: '#6b4226', woodLight: '#8a5a34', woodDark: '#432816', iron: '#3a3640',
    wax: '#efe6cf', flame: '#ffd35c', flameCore: '#fff6c9',
    book: '#efe3c3', bookLine: '#b8a67e', cover: '#5a2a3a', ink: '#2b2233',
    magic: '#7fe0d0', magicLight: '#d4fff6', rune: '#b48cf0', tapestry: '#3e2a5e', star: '#e0b45a', leaf: '#4f8a4a', bloom: '#b86fe0',
    banner: ['#3f5fb0', '#a0343a', '#2f7a4a', '#b8862f'],
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  /** A flame around (0, 0), its tip at y -h, flickering with t. */
  function flame(c, h, t, seed, colour = M.flame) {
    const f = Math.sin(t / 90 + seed) * 0.35 + Math.sin(t / 37 + seed * 2) * 0.15;
    c.fillStyle = colour;
    c.beginPath(); c.moveTo(0, 0.4); c.quadraticCurveTo(-1.3, -h * 0.35, f, -h); c.quadraticCurveTo(1.3, -h * 0.35, 0, 0.4); c.fill();
    c.fillStyle = M.flameCore;
    c.beginPath(); c.moveTo(0, 0.2); c.quadraticCurveTo(-0.6, -h * 0.3, f * 0.5, -h * 0.6); c.quadraticCurveTo(0.6, -h * 0.3, 0, 0.2); c.fill();
  }

  /** Worn flagstones, nearly plain with faint joints; a red carpet with gold edges up the aisle. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#8a8478', '#7f796e'); c.fillRect(0, top, w, h - top);
    for (let y = top, row = 0; y < h; y += 12, row += 1) {
      for (let x = row % 2 ? -10 : 0; x < w; x += 20) {
        const n = pick(x + 40, y) % 3;
        if (n) { c.fillStyle = n === 1 ? 'rgba(255,250,235,0.04)' : 'rgba(60,55,45,0.05)'; c.fillRect(x, y, 20, 12); }
        c.fillStyle = 'rgba(80,74,64,0.28)'; c.fillRect(x + 19.6, y, 0.4, 12);
      }
      c.fillStyle = 'rgba(80,74,64,0.28)'; c.fillRect(0, y + 11.6, w, 0.4);
    }
    c.fillStyle = down(c, top, top + 9, 'rgba(30,20,40,0.36)', 'rgba(30,20,40,0)'); c.fillRect(0, top, w, 9);
    // The carpet.
    c.fillStyle = down(c, top + 38, h, '#83334a', '#6e2a38'); c.fillRect(149, top + 38, 22, h - top - 38);
    c.fillStyle = 'rgba(30,10,15,0.3)'; c.fillRect(149, top + 38, 22, 0.8);
    box(c, 149.6, top + 38, 1, h - top - 38, 0, M.carpetEdge); box(c, 169.4, top + 38, 1, h - top - 38, 0, M.carpetEdge);
    for (let y = top + 43; y < h - 14; y += 10) shape(c, `M160 ${y - 1.4}l1.4 1.4l-1.4 1.4l-1.4 -1.4z`, M.carpetEdge);
    // The arched oak door in its stone frame, at the bottom edge.
    c.fillStyle = M.stoneDark; c.beginPath(); c.moveTo(142.6, h + 1); c.lineTo(142.6, h - 10); c.quadraticCurveTo(143, h - 20, 160, h - 21); c.quadraticCurveTo(177, h - 20, 177.4, h - 10); c.lineTo(177.4, h + 1); c.fill();
    for (const [x, y] of [[144, h - 6], [144.6, h - 12], [149, h - 17.4], [156, h - 19.6], [164, h - 19.6], [171, h - 17.4], [175.4, h - 12], [176, h - 6]]) oval(c, x, y, 1.6, 1.2, 'rgba(255,255,255,0.08)');
    c.fillStyle = down(c, h - 18, h, M.woodLight, M.wood);
    c.beginPath(); c.moveTo(146, h + 1); c.lineTo(146, h - 9); c.quadraticCurveTo(146.4, h - 17, 160, h - 17.6); c.quadraticCurveTo(173.6, h - 17, 174, h - 9); c.lineTo(174, h + 1); c.fill();
    for (let x = 150.6; x < 174; x += 4.6) box(c, x, h - 17, 0.5, 18, 0, 'rgba(50,28,14,0.55)');
    for (const y of [h - 12.4, h - 4.6]) { box(c, 146, y, 28, 1.4, 0.4, M.iron); for (const x of [148, 160, 172]) oval(c, x, y + 0.7, 0.45, 0.45, '#8a8696'); }
    c.strokeStyle = M.star; c.lineWidth = 0.7; c.beginPath(); c.arc(162.6, h - 8, 1.4, 0, TAU); c.stroke();
  }

  /** A pointed stained-glass window of pale panes between lead lines; darker at night, a star or two. */
  function stained(c, x, night) {
    const arch = new Path2D(`M${x} 28V15Q${x} 8 ${x + 14} 6Q${x + 28} 8 ${x + 28} 15V28z`);
    c.fillStyle = M.stoneDark; c.fill(new Path2D(`M${x - 2.4} 30V15Q${x - 2.4} 5.6 ${x + 14} 3.6Q${x + 30.4} 5.6 ${x + 30.4} 15V30z`));
    c.fillStyle = M.lead; c.fill(new Path2D(`M${x - 1} 29V15Q${x - 1} 7 ${x + 14} 5Q${x + 29} 7 ${x + 29} 15V29z`));
    c.save(); c.clip(arch);
    for (let gx = x, i = 0; gx < x + 28; gx += 7, i += 1) {
      for (let gy = 5, j = 0; gy < 28; gy += 5.6, j += 1) {
        const tone = M.glass[pick(gx, j) % M.glass.length];
        c.fillStyle = tone; c.fillRect(gx + 0.35, gy + 0.35, 6.3, 4.9);
        c.fillStyle = night ? 'rgba(14,18,48,0.72)' : 'rgba(255,255,255,0.12)'; c.fillRect(gx + 0.35, gy + 0.35, 6.3, 1.4);
      }
    }
    if (night) { c.fillStyle = 'rgba(14,18,48,0.55)'; c.fillRect(x, 5, 28, 23); if (x === 228) { oval(c, x + 4.4, 14.4, 0.45, 0.45, '#e8ecff'); oval(c, x + 22.4, 20.4, 0.45, 0.45, '#e8ecff'); } }
    else shape(c, `M${x + 4} 6h5l-9 22h-5z`, 'rgba(255,255,255,0.14)');
    c.restore();
    box(c, x + 13.2, 6, 1.6, 22, 0, M.lead);
    box(c, x - 3, 27.6, 34, 2.4, 0.8, M.stoneLight); box(c, x - 3, 29.4, 34, 0.6, 0.3, 'rgba(30,20,40,0.35)');
  }

  /** Stone wall under an oak beam: stained-glass windows and the banners of the four houses. */
  function wall(c, w, height, night) {
    c.fillStyle = down(c, 0, height, '#837f8c', '#76737f'); c.fillRect(0, 0, w, height);
    for (let y = 6, row = 0; y < height - 3; y += 6, row += 1) {
      for (let x = row % 2 ? -6 : 0; x < w; x += 12) {
        const n = pick(x + 12, y) % 4;
        if (n === 0) box(c, x + 0.4, y + 0.4, 11.2, 5.2, 0.8, pick(x, y) % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(40,30,50,0.1)');
        box(c, x, y + 5.5, 12, 0.5, 0, 'rgba(60,56,70,0.55)'); box(c, x + 11.5, y, 0.5, 5.5, 0, 'rgba(60,56,70,0.55)');
        box(c, x + 0.5, y + 0.3, 10.6, 0.4, 0.2, 'rgba(255,255,255,0.08)');
      }
    }
    c.fillStyle = down(c, 0, 6, '#5a3b27', M.beam); c.fillRect(0, 0, w, 6);
    box(c, 0, 5.4, w, 0.8, 0, M.woodDark);
    for (let x = 14; x < w; x += 40) { oval(c, x, 3, 0.6, 0.6, '#2b1d12'); line(c, `M${x - 10} 1.6h7M${x + 3} 4.2h8`, 'rgba(40,24,14,0.4)', 0.35); }
    for (const x of [24, 76, 228, 280]) stained(c, x, night);
    // Banners: a rod, a cloth with a swallowtail and a golden star.
    [8, 112, 204, 308].forEach((bx, i) => {
      box(c, bx - 5, 6.8, 11, 1.2, 0.6, M.woodDark); oval(c, bx - 5, 7.4, 0.8, 0.8, M.star); oval(c, bx + 6, 7.4, 0.8, 0.8, M.star);
      c.fillStyle = down(c, 8, 27, M.banner[i], 'rgba(0,0,0,0)');
      c.fillStyle = M.banner[i];
      c.beginPath(); c.moveTo(bx - 3.6, 8); c.lineTo(bx + 4.4, 8); c.lineTo(bx + 4.4, 26.4); c.lineTo(bx + 0.4, 23.6); c.lineTo(bx - 3.6, 26.4); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(bx + 2.4, 8, 2, 16.6);
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(bx - 3.6, 8, 1.2, 16.6);
      box(c, bx - 3.6, 9, 8, 0.6, 0, 'rgba(224,180,90,0.7)');
      shape(c, `M${bx + 0.4} 12l1 2.2l2.4 .3l-1.8 1.6l.5 2.4l-2.1 -1.2l-2.1 1.2l.5 -2.4l-1.8 -1.6l2.4 -.3z`, M.star);
    });
    c.fillStyle = down(c, height - 3, height, M.stoneDark, '#4f4c58'); c.fillRect(0, height - 3, w, 3);
  }

  /** Coloured light from the stained glass on the flagstones. */
  function sun(c) {
    for (const [x, rgb] of [[24, '200,210,255'], [76, '255,220,170'], [228, '210,200,255'], [280, '255,230,190']]) shape(c, `M${x + 3} 42h22l-10 28h-24z`, `rgba(${rgb},0.09)`);
  }

  /** The round tapestry in front of the lead desk: a gold star on deep purple. */
  function rug(c, x, y, w, h) {
    const cx = x + w / 2; const cy = y + h / 2 + 2;
    oval(c, cx + 0.6, cy + 1, w / 2 + 11, h / 2 + 7, 'rgba(30,20,40,0.25)');
    oval(c, cx, cy, w / 2 + 11, h / 2 + 7, M.carpetEdge);
    oval(c, cx, cy, w / 2 + 9.6, h / 2 + 5.8, '#4a3270');
    c.fillStyle = down(c, cy - h / 2, cy + h / 2, '#46306a', M.tapestry); c.beginPath(); c.ellipse(cx, cy, w / 2 + 8.6, h / 2 + 4.8, 0, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(217,169,74,0.55)'; c.lineWidth = 0.5; c.beginPath(); c.ellipse(cx, cy, w / 2 + 6.6, h / 2 + 3, 0, 0, TAU); c.stroke();
    at(c, cx, cy, () => {
      c.scale(1.5, 0.75);
      shape(c, 'M0 -8.4L2 -2L8.4 0L2 2L0 8.4L-2 2L-8.4 0L-2 -2z', M.star);
      shape(c, 'M0 -8.4L2 -2L8.4 0L0 0z M0 8.4L-2 2L-8.4 0L0 0z', 'rgba(255,240,190,0.35)');
      oval(c, 0, 0, 1.4, 1.4, '#f6d886');
    });
    for (const [dx, dy] of [[-22, -6], [20, -5], [-20, 7], [21, 6], [-9, -9], [10, 10]]) shape(c, `M${cx + dx} ${cy + dy - 1.2}l.4 .8l.8 .4l-.8 .4l-.4 .8l-.4 -.8l-.8 -.4l.8 -.4z`, M.magicLight);
  }

  /** The enchanted basin in a stone arch: glowing water, rising sparkles, a rune that pulses. */
  function aquarium(c, x, y, t) {
    const pulse = 0.5 + 0.5 * Math.sin(t / 600);
    soft(c, x + 20, y + 10, 32, 18, '127,224,208', 0.16 + pulse * 0.1);
    c.fillStyle = M.stoneDark; c.beginPath(); c.moveTo(x - 3, y + 23); c.lineTo(x - 3, y + 2); c.quadraticCurveTo(x - 2, y - 7, x + 20, y - 7.6); c.quadraticCurveTo(x + 42, y - 7, x + 43, y + 2); c.lineTo(x + 43, y + 23); c.fill();
    for (const [dx, dy] of [[-1.6, 6], [-1, -1.4], [5, -5.4], [13, -7], [27, -7], [35, -5.4], [41, -1.4], [41.6, 6]]) oval(c, x + dx, y + dy, 2, 1.3, 'rgba(255,255,255,0.08)');
    V.tank(c, x, y + 1, t, { tall: 19, water: ['#5f9fb0', '#2f5f80'], sand: ['#6b6878', '#5a5766'], stones: ['#7d7a86', '#8d8a96'], weeds: ['#3f7a5a', '#5f9a6a'], shine: 0.7 });
    c.save(); c.beginPath(); c.rect(x, y + 1, 40, 19); c.clip();
    c.globalAlpha = 0.18 + pulse * 0.16; c.fillStyle = down(c, y + 1, y + 20, M.magicLight, M.magic); c.fillRect(x, y + 1, 40, 19); c.globalAlpha = 1;
    for (let i = 0; i < 5; i += 1) {
      const k = ((t / 2200) + i / 5) % 1;
      const sx = x + 4 + ((i * 9 + 3) % 34); const sy = y + 19 - k * 17;
      c.globalAlpha = 1 - k * 0.7;
      soft(c, sx, sy, 1.6, 1.6, i % 2 ? '212,255,246' : '224,180,90', 0.8);
      oval(c, sx, sy, 0.45, 0.45, i % 2 ? M.magicLight : M.star);
      c.globalAlpha = 1;
    }
    c.restore();
    box(c, x, y + 1, 40, 0.6, 0, 'rgba(212,255,246,0.8)');
    c.fillStyle = down(c, y + 19, y + 23, M.stoneLight, M.stoneDark); c.beginPath(); c.roundRect(x - 3, y + 19.4, 46, 3.6, 1); c.fill();
    // The rune on the keystone.
    c.globalAlpha = 0.6 + 0.4 * Math.sin(t / 400);
    soft(c, x + 20, y - 4.4, 4, 3, '180,140,240', 0.7);
    line(c, `M${x + 20} ${y - 6.4}v4M${x + 18.4} ${y - 5.4}l3.2 2M${x + 21.6} ${y - 5.4}l-3.2 2`, M.rune, 0.6);
    c.globalAlpha = 1;
  }

  /** A floating candle, bobbing; its flame flickers, its glow takes the colour of the stage. */
  function lamp(c, x, light, t = 0) {
    const y = 28 + Math.sin(t / 700 + x) * 1.5;
    const rgb = light ? [1, 3, 5].map((i) => parseInt(light.color.slice(i, i + 2), 16)).join(',') : '255,211,92';
    const strength = light ? light.strength : 0.5;
    c.globalAlpha = Math.max(0, strength);
    soft(c, x, y - 2, 9, 8, rgb, 0.45);
    soft(c, x, 46, 14, 5, rgb, 0.22);
    c.globalAlpha = 1;
    c.fillStyle = down(c, y, y + 6, '#fbf5e4', '#d8cdb0'); c.beginPath(); c.roundRect(x - 1.3, y, 2.6, 6.4, [0.5, 0.5, 0.8, 0.8]); c.fill();
    oval(c, x - 0.6, y + 2, 0.4, 0.9, 'rgba(255,255,255,0.6)');
    oval(c, x + 0.9, y + 1.2, 0.4, 0.8, '#efe6cf');
    line(c, `M${x} ${y}v-.8`, M.ink, 0.35);
    at(c, x, y - 0.6, () => flame(c, 3.4, t, x, light ? light.color : M.flame));
  }

  /** A magical plant with glowing purple buds in a stone urn. */
  function plant(c, x, y, t) {
    shadow(c, x + 6, y + 17, 7, 2, 0.35);
    c.fillStyle = down(c, y + 11, y + 17.4, M.stoneLight, M.stoneDark);
    c.beginPath(); c.moveTo(x + 1.6, y + 11.6); c.quadraticCurveTo(x + 2.2, y + 16, x + 4, y + 16.4); c.lineTo(x + 8, y + 16.4); c.quadraticCurveTo(x + 9.8, y + 16, x + 10.4, y + 11.6); c.fill();
    box(c, x + 3.6, y + 16.2, 4.8, 1.2, 0.5, M.stoneDark);
    box(c, x + 0.8, y + 10.6, 10.4, 1.8, 0.8, M.stoneLight);
    const sway = Math.sin(t / 1300 + x) * 0.05;
    at(c, x + 6, y + 11, () => {
      line(c, 'M0 0Q.4 -5 0 -9.6', M.leaf, 0.8);
      for (const [dy, k, s] of [[-2.6, -1, 1.1], [-4.4, 1, 1], [-6.6, -1, 0.85]]) at(c, 0, dy, () => { oval(c, 2, 0, 2.3, 1, '#4f8a4a', -0.3); line(c, 'M.2 0l3.4 -.9', 'rgba(200,240,180,0.35)', 0.25); }, { flip: k < 0, scale: s });
      for (const [bx, by] of [[-4.4, -5.4], [4, -6.6], [0, -10.6]]) {
        const glow = 0.45 + 0.25 * Math.sin(t / 500 + bx);
        soft(c, bx, by, 3, 3, '200,130,240', glow);
        oval(c, bx, by, 1.2, 1.3, M.bloom); oval(c, bx - 0.3, by - 0.4, 0.4, 0.4, '#f0d4ff');
      }
    }, { turn: sway });
  }

  /** A high-backed wooden chair with a pointed top and a cushion with a star. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.3);
    c.fillStyle = down(c, y - 20, y - 2, M.woodLight, M.wood);
    c.beginPath(); c.moveTo(x - 6.6, y - 1.6); c.lineTo(x - 6.6, y - 14); c.quadraticCurveTo(x - 6, y - 18.6, x, y - 20.4); c.quadraticCurveTo(x + 6, y - 18.6, x + 6.6, y - 14); c.lineTo(x + 6.6, y - 1.6); c.fill();
    c.strokeStyle = 'rgba(50,28,14,0.5)'; c.lineWidth = 0.4; c.stroke();
    oval(c, x, y - 20.4, 0.9, 0.9, M.star);
    c.fillStyle = down(c, y - 15, y - 6, '#6e3448', M.cover); c.beginPath(); c.roundRect(x - 4, y - 15.6, 8, 9.6, 2); c.fill();
    shape(c, `M${x} ${y - 12.6}l.6 1.3l1.4 .2l-1 1l.3 1.4l-1.3 -.7l-1.3 .7l.3 -1.4l-1 -1l1.4 -.2z`, M.star);
  }

  /**
   * A wooden lectern: a candle burns while someone works (the screen of the office), an open spellbook,
   * a quill in its inkpot and a scroll tied with the lens colour.
   */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.45);
    c.fillStyle = down(c, y + 2, y + 14, M.wood, M.woodDark); c.beginPath(); c.roundRect(x - 15, y + 2, 30, 12, [0, 0, 2.4, 2.4]); c.fill();
    for (const k of [-1, 1]) { box(c, x + k * 8.6 - 4, y + 5.6, 8, 6, 1.4, 'rgba(30,16,8,0.28)'); box(c, x + k * 8.6 - 3.2, y + 6.4, 6.4, 4.4, 1, 'rgba(255,220,170,0.08)'); }
    oval(c, x, y + 8.6, 1.4, 1, M.star);
    box(c, x - 16, y - 2.6, 32, 8, 2.4, M.woodDark);
    c.fillStyle = down(c, y - 3.4, y + 4.2, '#a06d42', M.woodLight); c.beginPath(); c.roundRect(x - 16, y - 3.4, 32, 7.6, 2.4); c.fill();
    box(c, x - 14.4, y - 2.9, 28.8, 0.7, 0.35, 'rgba(255,230,190,0.35)');
    // The open spellbook, where the hands rest.
    at(c, x - 0.6, y + 1.4, () => {
      box(c, -6, -1.4, 12, 4.6, 0.8, M.cover);
      box(c, -5.4, -1.8, 5.2, 4.2, [1, 0, 0, 0.6], M.book); box(c, 0.2, -1.8, 5.2, 4.2, [0, 1, 0.6, 0], '#e8dbb8');
      box(c, -0.2, -1.8, 0.4, 4.2, 0, M.bookLine);
      for (const ly of [-0.8, 0.3, 1.4]) box(c, -4.6, ly, ly > 1 ? 2.4 : 3.8, 0.35, 0.15, M.bookLine);
      oval(c, 2.8, -0.2, 1.1, 1.1, 'rgba(180,140,240,0.35)'); line(c, 'M2.8 -1v1.6M2 -.2h1.6', M.rune, 0.35);
      box(c, 1, 1.4, 3.4, 0.35, 0.15, M.bookLine);
    });
    // Inkpot and quill.
    oval(c, x + 5.6, y + 1.8, 1.6, 1.4, M.ink); box(c, x + 4.8, y - 0.2, 1.6, 1, 0.3, '#4a4458');
    c.fillStyle = '#f4f0e6'; c.beginPath(); c.moveTo(x + 5.6, y + 0.4); c.quadraticCurveTo(x + 6.2, y - 3, x + 8.4, y - 5.6); c.quadraticCurveTo(x + 7.6, y - 2.6, x + 5.6, y + 0.4); c.fill();
    line(c, `M${x + 5.6} ${y + 0.4}Q${x + 6.6} ${y - 2.6} ${x + 8.2} ${y - 5.2}`, '#c9bfa8', 0.25);
    // The scroll tied with the lens colour.
    at(c, x - 11.2, y + 0.2, () => {
      box(c, -3.6, -1.6, 7.4, 4, 1.4, 'rgba(40,20,10,0.25)');
      box(c, -3.4, -2, 6.8, 4, 1.6, '#f1e4c0'); oval(c, -3.4, 0, 0.9, 2, '#d8ceb4'); oval(c, 3.4, 0, 0.9, 2, '#d8ceb4');
      box(c, -0.7, -2.1, 1.4, 4.2, 0.3, accent);
      line(c, 'M0 2l-1 1.4M0 2l1 1.4', accent, 0.6);
    }, { turn: -0.08 });
    // The candle on its iron holder.
    const cx = x + 10.6;
    oval(c, cx, y - 0.6, 3.2, 0.9, M.iron); oval(c, cx, y - 0.9, 2.4, 0.6, '#55505e');
    c.fillStyle = down(c, y - 8, y - 1, '#fbf5e4', '#d8cdb0'); c.beginPath(); c.roundRect(cx - 1.1, y - 7.8, 2.2, 7, 0.4); c.fill();
    oval(c, cx + 0.7, y - 6.6, 0.4, 0.9, '#efe6cf');
    line(c, `M${cx} ${y - 7.8}v-.8`, M.ink, 0.35);
    if (lit) {
      soft(c, cx, y - 10, 9, 8, '255,211,92', 0.4);
      soft(c, x, y + 1, 14, 5, '255,200,120', 0.15);
      at(c, cx, y - 8.4, () => flame(c, 3.6, t, x));
    }
  }

  /** The report: a rolled scroll with a purple ribbon and a wax seal; read, the parchment unrolled. */
  function sealedScroll(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        box(c, -4, -3.6, 8, 7.4, 0.4, '#e3d6b0');
        c.fillStyle = down(c, -4.6, -3, '#c9b680', '#b8a46e'); c.beginPath(); c.roundRect(-5, -4.4, 10, 1.6, 0.8); c.fill();
        c.fillStyle = down(c, 3, 4.6, '#c9b680', '#b8a46e'); c.beginPath(); c.roundRect(-5, 3, 10, 1.6, 0.8); c.fill();
        for (const [ly, wide] of [[-1.8, 5], [-0.4, 4], [1, 5.4]]) box(c, -2.8, ly, wide, 0.45, 0.2, '#9a8a6a');
        return;
      }
      c.fillStyle = down(c, -2.4, 2.4, '#f6ead0', '#e2cf9c'); c.beginPath(); c.roundRect(-4.6, -2.2, 9.2, 4.4, 1); c.fill();
      for (const k of [-1, 1]) { oval(c, k * 4.6, 0, 1.2, 2.8, '#d9c48a'); oval(c, k * 4.6, 0, 0.5, 1.3, '#b8a46e'); }
      box(c, -0.7, -2.3, 1.4, 4.6, 0.3, '#7a4fc0');
      oval(c, 0.1, 2.4, 1.6, 1.4, '#c0392b'); oval(c, -0.3, 2, 0.5, 0.4, '#e5484d');
    });
  }

  // ------------------------------------------------------------------------------- the costumes
  const K = { steel: '#b8c0cc', steelLight: '#e4e8ee', steelDark: '#7d8796', crown: '#f2c94c', crownDark: '#c99a2e',
    rag: '#7a5b3a', ragDark: '#5e4429', patchA: '#a0784a', patchB: '#5e7a4a', rope: '#c9b27a', felt: '#5a4632', feltDark: '#3f3022',
    skin: '#e8bf9a', skinShade: '#c99a76', stubble: '#8a7560', trousers: '#4e4a3c', eye: '#1c1720' };

  /** The Elephant's royal mantle: red velvet edged with ermine, a gold clasp. */
  function mantle(c, { side, back }) {
    c.save();
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.5, 4.2); else c.roundRect(-7, 2.4, 14, 9.1, 4);
    c.clip();
    c.fillStyle = down(c, 2, 12, '#a8344a', '#7a2236'); c.fillRect(-8, 1, 16, 12);
    if (!back && !side) { box(c, -1.6, 2, 3.2, 10, 0, '#f4f0e6'); for (const y of [4.4, 7.4, 10.2]) box(c, -0.4, y, 0.8, 1, 0.3, K.eye); }
    if (side) { box(c, 2.6, 2, 2.4, 10, 0, '#f4f0e6'); box(c, 3.4, 6, 0.8, 1, 0.3, K.eye); }
    c.restore();
    box(c, side ? -5 : -6.4, side ? 1.8 : 2.2, side ? 9.8 : 12.8, 2, 1, '#f4f0e6');
    for (const dx of side ? [-3, 0, 3] : [-4.4, -1.4, 1.6, 4.6]) box(c, dx - 0.3, 2.6, 0.6, 1, 0.3, K.eye);
    if (!back) oval(c, side ? 3 : 0, 3.6, 1.1, 1.1, K.crown);
  }

  /** The Elephant's crown: gold points, two gems, a light at the top. */
  function crown(c, { side, mode, t }) {
    const shine = mode === 'happy' ? 0.6 + 0.4 * Math.sin(t / 130) : 0.5 + 0.3 * Math.sin(t / 700);
    c.fillStyle = down(c, -5, 1.4, K.crown, K.crownDark);
    const wide = side ? 3.6 : 4.6;
    c.beginPath(); c.moveTo(-wide, 1.4); c.lineTo(-wide, -2.8); c.lineTo(-wide * 0.5, -0.8); c.lineTo(0, -4.6); c.lineTo(wide * 0.5, -0.8); c.lineTo(wide, -2.8); c.lineTo(wide, 1.4); c.fill();
    box(c, -wide, -0.2, wide * 2, 1.6, 0.5, K.crownDark);
    for (const dx of [-wide, 0, wide]) oval(c, dx, dx ? -2.9 : -4.7, 0.6, 0.6, '#fff6c9');
    oval(c, -wide * 0.45, 0.6, 0.6, 0.55, '#e5484d'); oval(c, wide * 0.45, 0.6, 0.6, 0.55, '#4f8fe8');
    soft(c, 0, -4.7, 2.4, 2.4, '255,246,200', shine);
  }

  /** A goldfish knight: a steel helmet with a plume, pauldrons, mail at the neck, greaves; the shirt is its tabard. */
  function armour(c, { side, back, seated, walking, t }) {
    const s = walking ? Math.sin((t / 420) * TAU) : 0;
    if (!seated && !side) for (const k of [-1, 1]) { const lift = Math.max(0, s * k) * 2.4; box(c, k * 2 - 1.35, 5.8, 2.7, 3.2 - lift, 0.8, K.steel); box(c, k * 2 - 1.35, 5.8, 0.8, 3.2 - lift, 0.4, K.steelLight); }
    // Mail at the neck, a belt on the tabard, pauldrons on the shoulders.
    box(c, side ? -2.6 : -3.4, -1, side ? 5.2 : 6.8, 1.6, 0.8, K.steelDark);
    for (let i = 0; i < 4; i += 1) oval(c, (side ? -1.8 : -2.4) + i * (side ? 1.2 : 1.6), -0.2, 0.4, 0.4, 'rgba(255,255,255,0.35)');
    box(c, side ? -3.4 : -4.2, 3.8, side ? 6.8 : 8.4, 1, 0.4, K.steelDark);
    for (const k of side ? [0] : [-1, 1]) {
      c.fillStyle = down(c, -1, 2.4, K.steelLight, K.steel);
      c.beginPath(); c.ellipse(k * 4.2, 0.6, side ? 2.6 : 2.2, 1.8, 0, Math.PI, TAU); c.lineTo(k * 4.2 + (side ? 2.6 : 2.2), 1.4); c.lineTo(k * 4.2 - (side ? 2.6 : 2.2), 1.4); c.fill();
    }
    // The helmet over the top of the head, above the eyes.
    const hx = side ? 0.4 : 0;
    at(c, hx + (side ? -1.6 : 0), -12, () => {
      c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(-0.6, 1.6); c.quadraticCurveTo(-1.4, -2.6, side ? -4.4 : 1.8, -3.2); c.quadraticCurveTo(0.8, -1, 0.8, 1.6); c.fill();
      line(c, side ? 'M0 1q-.8 -2.6 -3.2 -3.6' : 'M0 1q-.2 -2.4 1.4 -3.6', 'rgba(255,200,180,0.5)', 0.3);
    }, { turn: Math.sin(t / 300) * 0.1 });
    c.fillStyle = down(c, -11.4, -7, K.steelLight, K.steel);
    if (side) { c.beginPath(); c.moveTo(-5.8, -6.2); c.quadraticCurveTo(-5.6, -11.2, 0.2, -11.2); c.quadraticCurveTo(5, -11.2, 5.8, -7.6); c.lineTo(0.6, -7.8); c.lineTo(-1.4, -5.4); c.lineTo(-5.8, -5.4); c.fill(); }
    else if (back) { c.beginPath(); c.moveTo(-6.2, -3.4); c.quadraticCurveTo(-6.4, -11, 0, -11.2); c.quadraticCurveTo(6.4, -11, 6.2, -3.4); c.fill(); }
    else { c.beginPath(); c.moveTo(-6.2, -6.2); c.quadraticCurveTo(-6.2, -11.2, 0, -11.2); c.quadraticCurveTo(6.2, -11.2, 6.2, -6.2); c.lineTo(5.8, -8); c.quadraticCurveTo(0, -9.6, -5.8, -8); c.fill(); }
    if (!back) box(c, side ? -5 : -5.8, side ? -8.6 : -9.2, side ? 10.4 : 11.6, 0.8, 0.4, K.steelDark);
    oval(c, side ? -1.6 : -2.2, -10.2, 1.8, 0.5, 'rgba(255,255,255,0.6)', -0.2);
    for (const dx of side ? [-3.4, 3] : [-4, 0, 4]) oval(c, dx, side ? -9 : -9.6, 0.35, 0.35, K.steelDark);
  }

  // -------------------------------------------------------------- the vagabond, in place of Willy

  /** The vagabond's floppy felt hat, (0, 0) at the middle of its brim. */
  function feltHat(c, tilt) {
    at(c, 0, 0, () => {
      c.fillStyle = K.feltDark; c.beginPath(); c.ellipse(0, 0.2, 6, 1.4, 0, 0, TAU); c.fill();
      shape(c, 'M-6 0q-1.4 1.4 -1 2.4q1 -.8 2.4 -1.2z', K.feltDark);
      c.fillStyle = down(c, -5, 0, '#6a5440', K.felt); c.beginPath(); c.moveTo(-3.6, 0); c.quadraticCurveTo(-3.6, -4.4, -0.4, -4.8); c.quadraticCurveTo(2.2, -5.4, 2.6, -3.4); c.quadraticCurveTo(4, -2.6, 3.6, 0); c.fill();
      box(c, -3.6, -1.4, 7.2, 1.2, 0.4, K.ragDark);
      box(c, 0.6, -3.8, 1.6, 1.4, 0.3, K.patchB); line(c, 'M.6 -3.4h1.6M.8 -2.8h1.2', 'rgba(255,255,255,0.3)', 0.2);
    }, { turn: tilt });
  }

  /** A ragged vagabond in a patched tunic and a felt hat, barefoot, stubbly; same moves as Willy. */
  function vagabond(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) {
        // Trousers and bare feet, as V.legs moves them.
        const s = walking || angry ? Math.sin((t / 420) * TAU) : 0;
        for (const k of [-1, 1]) {
          const lift = side ? 0 : Math.max(0, s * k) * 2.4;
          at(c, side ? k * 0.5 : k * 2, 5.6, () => { box(c, -1.25, 0, 2.5, 4 - lift, 1.1, K.trousers); if (k > 0) box(c, -1.1, 0.8, 1.6, 1.4, 0.3, K.patchA); oval(c, side ? 0.7 : k * 0.2, 4 - lift, 1.6, 0.9, K.skinShade); }, { turn: side ? s * k * 0.8 : 0 });
        }
      }
      const arm = (k) => at(c, k * (side ? 0.6 : 3.9), 1.4, () => { box(c, -1.1, 0, 2.2, 4.4, 1.1, K.ragDark); oval(c, 0, 4.6, 1.1, 1.1, K.skin); },
        { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : party ? -k * 2.6 : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      // The patched tunic, its hem in rags, a rope belt.
      const wide = side ? 3.5 : 4.4;
      c.fillStyle = down(c, -1, 8, '#86663f', K.rag);
      c.beginPath(); c.moveTo(-wide, 1.4); c.quadraticCurveTo(-wide, -0.6, -wide + 2, -0.6); c.lineTo(wide - 2, -0.6); c.quadraticCurveTo(wide, -0.6, wide, 1.4);
      c.lineTo(wide, 7.4); for (let i = 0; i < 4; i += 1) { const x1 = wide - (i + 0.5) * (wide / 2); c.lineTo(x1, 8.4); c.lineTo(x1 - wide / 4, 7.2); } c.closePath(); c.fill();
      if (!back) { box(c, side ? -1.6 : -3, 0.8, 2.2, 2, 0.4, K.patchA); box(c, side ? 0.4 : 1, 4.8, 2, 1.8, 0.4, K.patchB); line(c, side ? 'M-1.6 1.4h2.2' : 'M-3 1.4h2.2', 'rgba(60,40,20,0.4)', 0.2); }
      else box(c, -1, 2, 2.4, 2, 0.4, K.patchA);
      box(c, -wide, 4, wide * 2, 0.9, 0.4, K.rope);
      if (!back) line(c, side ? 'M2.4 4.8l.6 2' : 'M1.6 4.8l-.4 2.2M2.2 4.8l.4 2', K.rope, 0.5);
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, M.wood); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      if (carrying && !side && !back) { oval(c, 0, 4.6, 4, 0.9, M.wood); at(c, -2.2, 1.2, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, nod, () => {
        if (side) {
          oval(c, -1.2, -3.2, 3.8, 4.2, '#6b4a35');
          oval(c, 0.8, -3.3, 4.5, 4.4, K.skin); oval(c, 5, -2.6, 0.9, 0.8, '#d9786a');
          if (asleep) line(c, 'M2 -3.8q.8 .7 1.6 0', K.eye, 0.6);
          else if (V.blinks(t, 9)) line(c, 'M2 -3.8h1.6', K.eye, 0.6);
          else { oval(c, 2.8, -3.8, 0.75, 1, K.eye); oval(c, 3, -4.1, 0.28, 0.28, '#fff'); }
          if (angry) line(c, 'M1.6 -5.6l2.2 .7', '#6b4a35', 0.6);
          oval(c, 2.6, -0.8, 2.6, 1.6, 'rgba(110,90,70,0.45)');
          line(c, angry ? 'M2.8 -1q.8 -.6 1.6 0' : 'M2.6 -1.2q.9 .6 1.8 0', '#8a4a3a', 0.5);
          oval(c, -1.4, -3, 0.9, 1.3, K.skinShade);
        } else {
          for (const k of [-1, 1]) oval(c, k * 4.6, -3, 1, 1.3, K.skinShade);
          oval(c, 0, -3.6, 4.8, 4.6, back ? '#6b4a35' : K.skin);
          if (!back) {
            oval(c, 0, -1.4, 3.4, 1.9, 'rgba(110,90,70,0.45)');
            if (asleep) line(c, 'M-2.8 -3.6q.8 .8 1.6 0M1.2 -3.6q.8 .8 1.6 0', K.eye, 0.6);
            else if (V.blinks(t, 9)) line(c, 'M-2.7 -3.8h1.5M1.2 -3.8h1.5', K.eye, 0.6);
            else for (const k of [-1, 1]) { oval(c, k * 1.9, -4, 0.75, 1, K.eye); oval(c, k * 1.9 + 0.25, -4.35, 0.28, 0.28, '#fff'); }
            if (angry) line(c, 'M-3.3 -5.8L-1.1 -5M3.3 -5.8L1.1 -5', '#6b4a35', 0.7);
            oval(c, 0, -2.5, 0.9, 0.75, '#d9786a');
            if (asleep) oval(c, 0, -0.9, 0.55, 0.6, '#8a4a3a'); else line(c, angry ? 'M-1.2 -.6q1.2 -1 2.4 0' : 'M-1.2 -1.2q1.2 .9 2.4 0', '#8a4a3a', 0.55);
            oval(c, -3, -2.2, 0.9, 0.6, angry ? 'rgba(232,84,72,0.7)' : 'rgba(220,120,110,0.4)'); oval(c, 3, -2.2, 0.9, 0.6, angry ? 'rgba(232,84,72,0.7)' : 'rgba(220,120,110,0.4)');
          } else for (const k of [-1, 1]) oval(c, k * 3.2, -1.6, 1.4, 1, '#5a3c2a');
        }
        at(c, side ? -0.3 : 0, -6.8, () => feltHat(c, 0), { turn: asleep ? 0.2 : Math.sin(t / 500) * 0.08 + swing * 0.05 });
      });
    }, { flip: dir === 'left' });
  }

  /** The vagabond after a fall: flat on his back, seeing stars, his hat rocking beside him. */
  function vagabondFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      for (const k of [-1, 1]) at(c, -5, k * 1.5, () => { box(c, -5, -1.2, 5.6, 2.4, 1.1, K.trousers); oval(c, -5.2, 0, 0.9, 1.5, K.skinShade); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      c.fillStyle = down(c, -4, 4, '#86663f', K.rag); c.beginPath(); c.roundRect(-6, -3.6, 8.6, 7.2, 2.4); c.fill();
      box(c, -4.6, -2.6, 2.2, 2, 0.4, K.patchA); box(c, -3, -3.6, 0.9, 7.2, 0.4, K.rope);
      oval(c, 5.4, -0.6, 4.7, 4.9, '#6b4a35'); oval(c, 5.9, 0, 4.3, 4.3, K.skin);
      oval(c, 7.4, 0.2, 1.8, 2.8, 'rgba(110,90,70,0.45)');
      line(c, 'M4.2 -2.3l1.6 1.6M5.8 -2.3l-1.6 1.6M4.2 1.3l1.6 1.6M5.8 1.3l-1.6 1.6', K.eye, 0.55);
      oval(c, 8.6, 0.2, 0.9, 0.8, '#d9786a');
      for (let i = 0; i < 3; i += 1) {
        const a = t / 220 + (i * TAU) / 3;
        at(c, 4 + Math.cos(a) * 3.4, -6.4 + Math.sin(a) * 1.4, () => shape(c, 'M0 -1.6L.5 -.5L1.6 -.4L.8 .3L1 1.4L0 .9L-1 1.4L-.8 .3L-1.6 -.4L-.5 -.5z', '#f2bd3f'), { turn: a });
      }
      at(c, 15, 3.4, () => feltHat(c, 0), { turn: Math.sin(t / 200) * 0.25, scale: 0.85 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('fantasy', {
    floor, wall, sun, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: sealedScroll, glow: '70,90,120',
    wear: {
      goldfish: { over: armour, hat: true },
      elephant: { body: mantle, sleeve: '#7a2236', head: crown },
      dunce: { draw: vagabond, drawFallen: vagabondFallen },
    },
  });
}());

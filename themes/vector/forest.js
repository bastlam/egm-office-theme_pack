// EGM Office theme pack: the « forest » room (themes/forest.js) drawn with smooth vector shapes: desks in a sunny clearing, a spring for the goldfish.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const F = {
    flower: ['#f2e35c', '#f6f6f0', '#e86fa8', '#a98ff0'], pebble: '#cbb58e',
    trunk: '#6b4a2e', trunkLight: '#84603e', bark: '#4e341e', ring: '#c49a64', ringDark: '#a87c4a', plank: '#b88a54', plankLight: '#cc9e66', plankLine: '#94693d',
    leaf: '#2f6e35', leafLight: '#4a9a45', leafDark: '#1f4f28', moss: '#3d7234',
    stone: '#a3a69a', stoneLight: '#bfc1b4', stoneDark: '#6b6e66', water: '#7cc8dc', foam: '#e2f6fb',
    stem: '#efe3c8', glow: '#f1f77e', glowDim: '#c9dc63', jarOff: '#34453a',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  /** Soft grass, almost plain; a winding dirt path from the arch of branches (the door) to the clearing. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#68a851', '#5b9846'); c.fillRect(0, top, w, h - top);
    // A few broad, faint patches of lighter and darker grass.
    for (let i = 0; i < 14; i += 1) {
      const x = pick(i, 3) % w; const y = top + 8 + pick(3, i) % (h - top - 10);
      soft(c, x, y, 26 + pick(i, 9) % 20, 9 + pick(9, i) % 6, i % 2 ? '120,180,90' : '60,110,45', 0.16);
    }
    // Rare tufts and flowers, small and pale enough to stay behind the characters.
    for (let i = 0; i < 46; i += 1) {
      const x = pick(i, 21) % w; const y = top + 6 + pick(21, i) % (h - top - 8);
      if (x > 140 && x < 180 && y > 74) continue;
      c.strokeStyle = 'rgba(140,200,100,0.45)'; c.lineWidth = 0.45; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 0.8, y); c.lineTo(x - 1.3, y - 1.8); c.moveTo(x, y); c.lineTo(x, y - 2.2); c.moveTo(x + 0.8, y); c.lineTo(x + 1.4, y - 1.6); c.stroke();
      if (i % 5 === 0) oval(c, x + 2.4, y - 0.6, 0.55, 0.55, F.flower[(i / 5) % 4 | 0]);
    }
    // The path, wavering a little, with darker edges and a few pebbles.
    const ys = []; for (let y = top + 34; y < h; y += 12) ys.push(y);
    let d = `M149 ${top + 34}`;
    for (const y of ys) d += `Q${147 - pick(y, 1) % 3} ${y + 6} ${148.5 - pick(y, 2) % 3} ${y + 12}`;
    d += `L148 ${h + 4}L172 ${h + 4}L171.5 ${ys[ys.length - 1] + 12}`;
    for (let i = ys.length - 1; i >= 0; i -= 1) d += `Q${173 + pick(ys[i], 4) % 3} ${ys[i] + 6} ${171.5 + pick(ys[i], 5) % 3} ${ys[i]}`;
    const p = new Path2D(`${d}z`);
    c.save(); c.translate(0, 0.8); c.fillStyle = 'rgba(70,90,40,0.28)'; c.fill(p); c.restore();
    c.fillStyle = down(c, top + 34, h, '#ae8655', '#9c7647'); c.fill(p);
    c.strokeStyle = 'rgba(110,80,44,0.45)'; c.lineWidth = 0.8; c.stroke(p);
    for (let i = 0; i < 16; i += 1) {
      const y = top + 40 + pick(i, 41) % (h - top - 44); const x = 152 + pick(41, i) % 16;
      oval(c, x, y + 0.3, 1.1, 0.6, 'rgba(90,64,36,0.35)'); oval(c, x, y, 1, 0.55, F.pebble);
    }
    c.fillStyle = down(c, top, top + 9, 'rgba(20,50,20,0.34)', 'rgba(20,50,20,0)'); c.fillRect(0, top, w, 9);
    // The arch of branches over the way in: two trunks bending to a leafy crown.
    for (const [x, k] of [[147, -1], [173, 1]]) {
      c.fillStyle = down(c, h - 14, h, F.trunkLight, F.trunk);
      c.fill(new Path2D(`M${x - 2.2} ${h + 1}L${x - 1.8 - k * 0.6} ${h - 13}L${x + 1.8 - k * 0.6} ${h - 13}L${x + 2.2} ${h + 1}z`));
      line(c, `M${x - k * 0.2} ${h - 11}v4M${x + 0.8} ${h - 5}v3`, F.bark, 0.5);
    }
    line(c, `M146 ${h - 12}Q160 ${h - 20} 174 ${h - 12}`, F.trunk, 2);
    for (let i = 0; i <= 9; i += 1) oval(c, 142 + i * 4, h - 12.4 - Math.sin((i / 9) * Math.PI) * 4.4, 3.4, 2.6, F.leafDark);
    for (let i = 0; i <= 9; i += 1) {
      const x = 142 + i * 4; const y = h - 13.6 - Math.sin((i / 9) * Math.PI) * 4.4;
      oval(c, x, y, 2.8, 2.2, i % 3 ? F.leaf : F.leafLight); oval(c, x - 0.8, y - 0.8, 1.2, 0.8, 'rgba(160,220,120,0.4)');
    }
    oval(c, 150, h - 17, 0.8, 0.8, F.flower[0]); oval(c, 166, h - 18.4, 0.8, 0.8, F.flower[2]); oval(c, 158.4, h - 19.6, 0.7, 0.7, F.flower[1]);
  }

  /** Edge of the forest: sky between the trunks, foliage above, a hedge below; stars, moon and fireflies at night. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, height, '#0d1330', '#1f2b4f') : down(c, 0, height, '#93d0ec', '#d2eef6');
    c.fillRect(0, 0, w, height);
    if (night) {
      for (let i = 0; i < 30; i += 1) oval(c, pick(i, 7) % w, 8 + pick(7, i) % 16, 0.3 + (i % 3) * 0.1, 0.3 + (i % 3) * 0.1, '#e8ecff');
      soft(c, 234, 15, 9, 9, '250,244,200', 0.35); oval(c, 234, 15, 3, 3, '#f6f2d2'); oval(c, 235.4, 14, 2.5, 2.5, '#18224a');
    } else {
      for (const [x, y] of [[36, 15], [134, 13], [222, 16], [278, 12]]) for (const [dx, dy, r] of [[0, 0, 2.4], [3, -0.8, 3], [6.4, 0, 2.2]]) oval(c, x + dx, y + dy, r * 1.3, r * 0.7, 'rgba(255,255,255,0.85)');
    }
    // Distant trees, round crowns in two depths.
    for (const [depth, colour, base] of [[0, night ? '#14322c' : '#6aa582', 27], [1, night ? '#0f2a24' : '#4f8f6a', 31]]) {
      c.fillStyle = colour;
      c.beginPath();
      for (let x = -4, i = 0; x < w + 8; i += 1) {
        const r = 4 + pick(i, 11 + depth) % 4;
        const cy = base - (pick(11, i + depth) % 5);
        c.moveTo(x + r, cy); c.arc(x, cy, r, 0, TAU);
        x += r * 1.3;
      }
      c.rect(0, base, w, height - base);
      c.fill();
    }
    // Trunks, lit from the right.
    for (const tx of [10, 58, 104, 198, 246, 296]) {
      const g = c.createLinearGradient(tx, 0, tx + 9, 0);
      g.addColorStop(0, F.bark); g.addColorStop(0.35, F.trunk); g.addColorStop(0.8, F.trunkLight); g.addColorStop(1, F.trunk);
      c.fillStyle = g; c.fillRect(tx, 0, 9, height);
      shape(c, `M${tx - 1.6} ${height}Q${tx + 0.4} ${height - 4} ${tx + 0.4} ${height - 9}L${tx + 8.6} ${height - 9}Q${tx + 8.6} ${height - 4} ${tx + 10.6} ${height}z`, F.trunk);
      line(c, `M${tx + 3} ${14 + (tx % 7)}q.5 2.5 0 5M${tx + 6} ${24 - (tx % 5)}q-.5 2 0 4M${tx + 4.6} ${9 + (tx % 3)}v2.4`, F.bark, 0.55);
      oval(c, tx + 5.4, 20 + (tx % 4), 1.1, 1.5, F.bark); oval(c, tx + 5.6, 20 + (tx % 4), 0.6, 0.9, '#3c2814');
    }
    // Foliage above, a ragged edge of leaf clumps.
    c.fillStyle = down(c, 0, 8, '#1a4322', F.leafDark); c.fillRect(0, 0, w, 5);
    for (let x = -2, i = 0; x < w + 6; x += 6.5, i += 1) oval(c, x, 5 + pick(i, 13) % 3, 4.6, 3.2 + pick(13, i) % 2, F.leafDark);
    for (let x = 1, i = 0; x < w + 6; x += 7, i += 1) {
      const y = 4.4 + pick(i, 17) % 3;
      oval(c, x, y, 3.8, 2.8, i % 3 ? F.leaf : F.leafLight);
      oval(c, x - 1, y - 1, 1.6, 1, 'rgba(170,220,120,0.35)');
    }
    // The hedge at the foot of the trees.
    for (let x = -3, i = 0; x < w + 6; x += 7, i += 1) oval(c, x, height - 4.6 + pick(i, 19) % 2, 5.2, 4.4, F.leafDark);
    for (let x = 0.5, i = 0; x < w + 6; x += 7, i += 1) { const y = height - 5.8 + pick(19, i) % 2; oval(c, x, y, 3.4, 2.4, F.leaf); oval(c, x - 0.8, y - 0.8, 1.4, 0.8, 'rgba(150,210,110,0.4)'); }
    box(c, 0, height - 2, w, 2, 0, '#26401f');
    if (night) for (let i = 0; i < 14; i += 1) { const x = pick(i, 31) % w; const y = 22 + pick(31, i) % 14; soft(c, x, y, 2.6, 2.6, '230,250,120', 0.6); oval(c, x, y, 0.45, 0.45, '#f4ffb0'); }
  }

  /** Daylight falling through the leaves, between the trunks. */
  function sun(c) {
    for (const x of [26, 80, 150, 216, 268]) shape(c, `M${x} 42h18l-10 36h-24z`, 'rgba(255,248,200,0.1)');
  }

  /** A clearing of moss in front of the lead desk, edged with small flowers. */
  function rug(c, x, y, w, h) {
    const blob = new Path2D(`M${x - 9} ${y + 4}Q${x - 12} ${y - 2} ${x + 4} ${y - 2}L${x + w - 4} ${y - 2}Q${x + w + 12} ${y - 2} ${x + w + 10} ${y + h / 2 + 2}Q${x + w + 12} ${y + h + 7} ${x + w - 6} ${y + h + 6}L${x + 6} ${y + h + 6}Q${x - 12} ${y + h + 7} ${x - 10} ${y + h / 2 + 2}z`);
    c.save(); c.translate(0.6, 1); c.fillStyle = 'rgba(20,50,20,0.25)'; c.fill(blob); c.restore();
    c.fillStyle = down(c, y - 2, y + h + 6, '#467f3a', F.moss); c.fill(blob);
    c.save(); c.clip(blob);
    for (let i = 0; i < 12; i += 1) oval(c, x - 6 + pick(i, 29) % (w + 12), y + pick(29, i) % (h + 4), 3 + pick(i, 30) % 3, 1.4, i % 2 ? 'rgba(110,170,80,0.35)' : 'rgba(30,70,30,0.3)');
    c.restore();
    c.strokeStyle = 'rgba(100,160,70,0.6)'; c.lineWidth = 0.8; c.stroke(blob);
    for (let i = 0; i < 13; i += 1) {
      const fx = x - 6 + i * ((w + 12) / 12);
      for (const [fy, k] of [[y - 0.8, 0], [y + h + 4.6, 2]]) {
        const colour = F.flower[(i + k) % 4];
        for (let p = 0; p < 4; p += 1) oval(c, fx + Math.cos(p * 1.57) * 0.7, fy + Math.sin(p * 1.57) * 0.5, 0.55, 0.45, colour);
        oval(c, fx, fy, 0.35, 0.3, '#f0c040');
      }
    }
  }

  /** A spring falling from the foliage into a basin of stones: the goldfish's home. */
  function aquarium(c, x, y, t) {
    // The falling water, its foam streaks running down.
    c.fillStyle = down(c, 0, y + 6, 'rgba(124,200,220,0.75)', F.water); c.fillRect(x + 17.6, 4, 4.8, y + 2);
    for (let i = 0; i < 5; i += 1) {
      const k = ((t / 600) + i / 5) % 1;
      box(c, x + 18.4 + (i % 3) * 1.1, 4 + k * (y + 1), 0.7, 2.2, 0.35, 'rgba(240,252,255,0.8)');
    }
    // The basin: dark stones behind, the pool, stones in front.
    box(c, x - 2, y + 1.6, 44, 21, 5, F.stoneDark);
    V.tank(c, x, y + 4, t, { tall: 15, water: ['#9ad9e8', '#3f9fbe'], sand: ['#a8996e', '#958760'], stones: ['#7f8278', '#9ea195'], weeds: [F.leaf, F.leafLight], shine: 0.8 });
    // Ripples where the water falls.
    for (let i = 0; i < 2; i += 1) {
      const k = ((t / 1400) + i / 2) % 1;
      c.globalAlpha = 1 - k;
      c.strokeStyle = F.foam; c.lineWidth = 0.5; c.beginPath(); c.ellipse(x + 20, y + 5.6, 2 + k * 7, 0.6 + k * 1.4, 0, 0, TAU); c.stroke();
      c.globalAlpha = 1;
    }
    box(c, x + 0.4, y + 4, 39.2, 0.6, 0.3, 'rgba(226,246,251,0.7)');
    // A lily pad and its flower.
    shape(c, `M${x + 27.8} ${y + 6.4}a3.2 1.3 0 1 0 6.4 0a3.2 1.3 0 1 0 -6.4 0z`, F.leafLight);
    shape(c, `M${x + 31} ${y + 6.4}l2.9 -.7l.3 .5z`, '#3d8a3a');
    for (let p = 0; p < 5; p += 1) oval(c, x + 30.4 + Math.cos(p * 1.26) * 0.8, y + 5.6 + Math.sin(p * 1.26) * 0.4, 0.7, 0.5, F.flower[2]);
    oval(c, x + 30.4, y + 5.5, 0.4, 0.3, '#f2e35c');
    // Rim stones, rounded and lit from above.
    for (let i = 0; i < 8; i += 1) {
      const sx = x - 1 + i * 6; const sy = y + 2.6 + pick(i, 19) % 2 * 0.5;
      oval(c, sx, sy + 0.5, 3.6, 2, F.stoneDark); oval(c, sx, sy, 3.4, 1.8, i % 2 ? F.stone : '#979a8e'); oval(c, sx - 0.8, sy - 0.6, 1.4, 0.6, 'rgba(255,255,255,0.3)');
    }
    for (let i = 0; i < 9; i += 1) {
      const sx = x - 2 + i * 5.5; const sy = y + 20.2 + pick(19, i) % 2 * 0.4;
      oval(c, sx, sy + 0.5, 3.2, 1.9, F.stoneDark); oval(c, sx, sy, 3, 1.7, i % 2 ? F.stoneLight : F.stone); oval(c, sx - 0.7, sy - 0.6, 1.2, 0.5, 'rgba(255,255,255,0.35)');
    }
    // Reeds at the edges.
    for (const [dx, tall, colour] of [[-1.4, 10, F.leafLight], [0.6, 8, F.leaf], [40.6, 9, F.leafLight]]) {
      const s = Math.sin(t / 900 + dx) * 0.5;
      c.strokeStyle = colour; c.lineWidth = 0.8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x + dx, y + 20); c.quadraticCurveTo(x + dx + s, y + 20 - tall / 2, x + dx + s * 2, y + 20 - tall); c.stroke();
    }
  }

  /** A lantern hanging from a vine; its glass takes the colour of the stage. Unlit, a firefly wanders around it. */
  function lamp(c, x, light, t = 0) {
    V.lampGlow(c, x, 33, light);
    line(c, `M${x} 8Q${x + 1.6} 16 ${x - 0.4} 22Q${x - 1.4} 27 ${x} 30`, F.leafDark, 0.7);
    for (const [dy, k] of [[13, 1], [19, -1], [25, 1]]) at(c, x + k * 0.4, dy, () => oval(c, 1.2, 0, 1.4, 0.7, F.leafLight, -0.4), { flip: k < 0 });
    shape(c, `M${x - 3} 31.2h6l-1 -1.4h-4z`, F.trunk);
    box(c, x - 2.6, 31.2, 5.2, 4.2, 0.6, F.bark);
    box(c, x - 1.9, 31.8, 3.8, 3, 0.4, light ? '#fff6cf' : F.glowDim);
    if (light) { c.globalAlpha = 0.55; box(c, x - 1.9, 31.8, 3.8, 3, 0.4, light.color); c.globalAlpha = 1; }
    box(c, x - 0.2, 31.4, 0.4, 3.8, 0, 'rgba(60,40,20,0.5)');
    box(c, x - 2, 35.4, 4, 0.9, 0.4, F.trunk);
    if (!light) {
      const fx = x + Math.sin(t / 700 + x) * 5; const fy = 30 + Math.cos(t / 500 + x) * 3;
      soft(c, fx, fy, 2.4, 2.4, '240,250,120', 0.6 + 0.3 * Math.sin(t / 230 + x)); oval(c, fx, fy, 0.45, 0.45, '#f4ffb0');
    }
  }

  /** A fern, a red mushroom at its foot. */
  function plant(c, x, y, t) {
    const sway = Math.sin(t / 1300 + x) * 0.05;
    shadow(c, x + 6.5, y + 16.4, 8, 2.2, 0.32);
    at(c, x + 6, y + 15.4, () => {
      for (const [turn, scale, colour] of [[-1.05, 0.8, F.leafDark], [1.05, 0.8, F.leafDark], [-0.55, 1, F.leaf], [0.55, 1, F.leaf], [0, 1.1, F.leafLight]]) {
        at(c, 0, 0, () => {
          line(c, 'M0 0Q.6 -7 0 -13', colour, 0.6);
          shape(c, 'M0 -2.4q-3 -.6 -3.2 .4q1.6 .6 3.2 .2zM0 -2.4q3 -.6 3.2 .4q-1.6 .6 -3.2 .2zM0 -5.2q-2.6 -.6 -2.8 .4q1.4 .6 2.8 .2zM0 -5.2q2.6 -.6 2.8 .4q-1.4 .6 -2.8 .2zM0 -8q-2 -.5 -2.2 .4q1.1 .5 2.2 .2zM0 -8q2 -.5 2.2 .4q-1.1 .5 -2.2 .2zM0 -10.6q-1.4 -.4 -1.5 .3q.8 .4 1.5 .2zM0 -10.6q1.4 -.4 1.5 .3q-.8 .4 -1.5 .2zM0 -13.2q-.6 1 0 1.6q.6 -.6 0 -1.6z', colour);
        }, { turn: turn + sway * (1 + Math.abs(turn)), scale });
      }
    });
    // The mushroom.
    shadow(c, x + 10.4, y + 16.6, 3, 0.9, 0.3);
    c.fillStyle = down(c, y + 12, y + 17, '#fbf3df', '#dccdb0'); c.beginPath(); c.roundRect(x + 9.4, y + 12.4, 2.2, 4.4, 0.8); c.fill();
    c.fillStyle = down(c, y + 9.6, y + 13, '#e65a4a', '#b8362c');
    c.beginPath(); c.moveTo(x + 7.4, y + 13); c.quadraticCurveTo(x + 7.6, y + 9.4, x + 10.5, y + 9.4); c.quadraticCurveTo(x + 13.4, y + 9.4, x + 13.6, y + 13); c.closePath(); c.fill();
    for (const [dx, dy, r] of [[9, 11, 0.55], [11.4, 10.6, 0.45], [12.4, 12, 0.4], [10.2, 12.2, 0.35]]) oval(c, x + dx, y + dy, r, r * 0.8, F.stem);
  }

  /** A log seat standing on end behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.3);
    const g = c.createLinearGradient(x - 6.6, 0, x + 6.6, 0);
    g.addColorStop(0, F.bark); g.addColorStop(0.4, F.trunk); g.addColorStop(0.8, F.trunkLight); g.addColorStop(1, F.trunk);
    c.fillStyle = g; c.beginPath(); c.roundRect(x - 6.6, y - 15, 13.2, 13.4, [0, 0, 3, 3]); c.fill();
    c.strokeStyle = F.bark; c.lineWidth = 0.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 3, y - 11); c.lineTo(x - 3, y - 5); c.moveTo(x + 2.4, y - 10); c.quadraticCurveTo(x + 2.8, y - 7.5, x + 2.4, y - 5); c.moveTo(x + 4.6, y - 7); c.lineTo(x + 4.6, y - 4); c.stroke();
    oval(c, x, y - 15, 6.6, 2.4, F.ringDark); oval(c, x, y - 15.2, 6, 2, F.ring);
    c.strokeStyle = 'rgba(140,100,60,0.55)'; c.lineWidth = 0.35;
    for (const r of [1.4, 2.8, 4.2]) { c.beginPath(); c.ellipse(x + 0.3, y - 15.2, r, r / 3, 0, 0, TAU); c.stroke(); }
    oval(c, x + 0.3, y - 15.2, 0.5, 0.2, F.ringDark);
  }

  /**
   * A plank table on two logs: a jar of fireflies glows while someone works (the screen of the office),
   * an open book in front, a note marked with the lens colour on the left.
   */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 13.6, 20, 4, 0.45);
    for (const k of [-1, 1]) {
      c.fillStyle = down(c, y + 3, y + 14, F.trunk, F.bark); c.beginPath(); c.roundRect(x + k * 10 - 3.4, y + 3, 6.8, 10.6, [0, 0, 2, 2]); c.fill();
      oval(c, x + k * 10, y + 13.4, 3.4, 0.9, '#3c2814');
    }
    c.fillStyle = down(c, y + 1, y + 7, F.plank, '#8f6438'); c.beginPath(); c.roundRect(x - 16, y + 1, 32, 6, [0, 0, 2, 2]); c.fill();
    box(c, x - 16, y + 3.6, 32, 0.4, 0, 'rgba(70,40,20,0.35)');
    for (const dx of [-12.6, 12.6]) oval(c, x + dx, y + 4.8, 0.55, 0.55, '#5a3a1e');
    c.fillStyle = down(c, y - 3.4, y + 1.6, F.plankLight, F.plank); c.beginPath(); c.roundRect(x - 16, y - 3.4, 32, 5, 1.6); c.fill();
    box(c, x - 16, y - 1.8, 32, 0.35, 0, F.plankLine); box(c, x - 16, y - 0.1, 32, 0.35, 0, F.plankLine);
    box(c, x - 14.6, y - 3.1, 29.2, 0.6, 0.3, 'rgba(255,236,196,0.45)');
    // The open book.
    at(c, x, y + 1.6, () => {
      box(c, -5.4, -0.6, 10.8, 3.4, 0.6, '#7a4a24');
      box(c, -5, -1, 4.9, 3.2, [0.8, 0, 0, 0.4], '#fbf6e8'); box(c, 0.1, -1, 4.9, 3.2, [0, 0.8, 0.4, 0], '#f4eedd');
      box(c, -0.15, -1, 0.3, 3.2, 0, '#c9c2b1');
      for (const ly of [-0.2, 0.7, 1.6]) { box(c, -4.2, ly, 3.4, 0.35, 0.15, '#c9c2b1'); box(c, 0.8, ly, ly > 1 ? 2.2 : 3.4, 0.35, 0.15, '#c9c2b1'); }
    });
    // The note with the lens colour, a leaf pinned on it.
    at(c, x - 11.6, y - 0.2, () => {
      box(c, -3.2, -2, 6.6, 5.2, 0.6, 'rgba(60,40,20,0.25)'); box(c, -3.3, -2.3, 6.4, 5, 0.6, '#fbf6e8');
      box(c, -3.3, -2.3, 6.4, 1.5, [0.6, 0.6, 0, 0], accent);
      box(c, -2.4, 0, 4.4, 0.4, 0.2, '#c9c2b1'); box(c, -2.4, 1.1, 3, 0.4, 0.2, '#c9c2b1');
      at(c, 2.4, 2, () => { oval(c, 0, 0, 1.6, 0.8, F.leafLight); line(c, 'M-1.4 0h2.6', F.leaf, 0.25); }, { turn: -0.6 });
    }, { turn: -0.07 });
    // The firefly jar.
    const jx = x + 9.6;
    if (lit) soft(c, jx, y - 5, 11, 9, '240,250,120', 0.4);
    shadow(c, jx, y, 5, 1, 0.3);
    c.fillStyle = lit ? down(c, y - 9, y, '#fbffc0', Math.floor(t / 300) % 2 ? F.glow : F.glowDim) : down(c, y - 9, y, '#4a5e4f', F.jarOff);
    c.beginPath(); c.roundRect(jx - 4, y - 8.4, 8, 8.6, [1.4, 1.4, 2, 2]); c.fill();
    c.strokeStyle = 'rgba(220,240,225,0.7)'; c.lineWidth = 0.45; c.stroke();
    if (lit) {
      for (let i = 0; i < 4; i += 1) {
        const fx = jx + Math.sin(t / 380 + i * 1.9) * 2.4; const fy = y - 4 + Math.cos(t / 450 + i * 2.6) * 2.6;
        soft(c, fx, fy, 1.6, 1.6, '255,255,220', 0.8); oval(c, fx, fy, 0.45, 0.45, '#fffde0');
      }
    } else oval(c, jx - 1.2, y - 3.4, 0.5, 0.5, '#8aa08e');
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.moveTo(jx - 2.8, y - 7.6); c.lineTo(jx - 1.6, y - 7.6); c.lineTo(jx - 2.2, y - 0.8); c.lineTo(jx - 3, y - 0.8); c.fill();
    box(c, jx - 4.4, y - 10, 8.8, 1.8, 0.6, F.trunk); box(c, jx - 4.4, y - 10, 8.8, 0.6, 0.3, F.trunkLight);
    c.strokeStyle = '#c9a76a'; c.lineWidth = 0.4; c.beginPath(); c.moveTo(jx - 4, y - 9); c.quadraticCurveTo(jx - 5.4, y - 7.6, jx - 4.4, y - 6); c.stroke();
  }

  /** The report: a folded leaf tied with twine and an acorn; read, the leaf lies open, written on. */
  function leafNote(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      const leaf = 'M-5.4 0Q-3.4 -3.8 1 -3.4Q4.6 -3 5.4 0Q4.6 3 1 3.4Q-3.4 3.8 -5.4 0z';
      line(c, 'M-5.2 0h-1.4', read ? '#8d7a5a' : '#6b4a2a', 0.6);
      if (read) {
        shape(c, leaf, '#bfcc9f');
        line(c, 'M-4.8 0Q0 .2 5 0', '#8d9a6e', 0.35);
        line(c, 'M-2.8 -1.4h3.6M-2.8 1.4h4.4M1.6 -1.4h1.6', '#5e5a4a', 0.4);
        line(c, 'M4.2 2.4q1.4 .6 2.6 1.6M4.4 3q.6 1 .4 1.8', '#c9a76a', 0.45);
        return;
      }
      c.fillStyle = down(c, -3.4, 3.4, '#74c25a', '#4e9a3e'); c.fill(new Path2D(leaf));
      line(c, 'M-4.8 0Q0 .2 5 0', '#3f8a35', 0.4);
      line(c, 'M-2.6 0l-1 -1.6M-.6 0l-.8 -2M1.6 0l-.4 -2M-2.6 0l-1 1.6M-.6 0l-.8 2M1.6 0l-.4 2', 'rgba(63,138,53,0.7)', 0.3);
      box(c, 0.2, -3.6, 0.9, 7.2, 0.3, '#c9a76a');
      at(c, 0.6, 0.4, () => { oval(c, 0, 0.5, 1.4, 1.6, '#a0682e'); oval(c, -0.4, 0.2, 0.4, 0.5, 'rgba(255,230,180,0.5)'); box(c, -1.7, -1.4, 3.4, 1.4, 0.7, '#5e3b1d'); box(c, -0.2, -2.2, 0.4, 0.9, 0.2, '#5e3b1d'); });
    });
  }

  // ------------------------------------------------------------------------------- the costumes
  const W = { hat: '#3f7d3a', hatDark: '#2c5a29', hatLight: '#559548', hood: '#4f7a3a', hoodDark: '#36572a', leather: '#7a4a24', leatherDark: '#5a3418',
    fletch: '#f2f2f2', feather: '#d9483b', fur: '#b5653a', furDark: '#8a4626', furLight: '#cc7d4c', belly: '#f0d2a8', tail: '#c97a45', tailDark: '#9a5530',
    acorn: '#a0682e', acornCap: '#5e3b1c', nose: '#3a2020', eye: '#1c1720' };

  /** The Elephant's outlaw jerkin: a collar cut in points, a leather belt. */
  function jerkin(c, { side, back }) {
    c.save();
    c.beginPath();
    if (side) c.roundRect(-6, 2, 11.4, 9.5, 4.2); else c.roundRect(-7, 2.4, 14, 9.1, 4);
    c.clip();
    c.fillStyle = down(c, 2, 12, W.hatLight, W.hatDark); c.fillRect(-8, 1, 16, 12);
    box(c, -8, 7.4, 16, 1.6, 0, W.leather); box(c, -8, 7.4, 16, 0.4, 0, 'rgba(255,220,170,0.3)');
    if (!side) line(c, back ? 'M-5 2.4L5 9' : 'M5 2.4L-5 9.6', W.leatherDark, 0.9);
    c.restore();
    if (side) shape(c, 'M-5 2.6h9.4l-.8 1.8l-1.2 -1l-1.2 1.6l-1.2 -1.4l-1.2 1.6l-1.2 -1.4l-1.2 1.6l-1.4 -1.6z', W.hatLight);
    else shape(c, 'M-6 2.8h12l-.8 1.8l-1.3 -1.1l-1.3 1.8l-1.3 -1.6l-1.3 1.8l-1.3 -1.6l-1.3 1.8l-1.3 -1.6l-1.3 1.8l-1.3 -1.4z', W.hatLight);
    if (!back) box(c, side ? 2.6 : -1.2, 7.3, 2.4, 1.8, 0.4, '#e8bd68');
  }

  /** The outlaw's peaked hat, a red feather swaying in its band. */
  function outlawHat(c, { side, t }) {
    const sway = Math.sin(t / 400) * 0.2;
    // The feather, behind the crown.
    at(c, side ? -2.4 : 2, -2.6, () => { shape(c, 'M0 0Q-1.4 -4 .4 -8Q1.6 -4 .6 0z', W.feather); line(c, 'M.3 -.4Q.2 -4 .4 -7.4', '#a8302a', 0.3); }, { turn: (side ? -0.5 : 0.35) + sway });
    if (side) {
      c.fillStyle = down(c, -5, 1, W.hatLight, W.hatDark);
      c.beginPath(); c.moveTo(-5.6, 0.8); c.quadraticCurveTo(-4.6, -4.4, 0.4, -4.8); c.quadraticCurveTo(4.6, -4.4, 8.4, -0.4); c.quadraticCurveTo(2, 1.6, -5.6, 0.8); c.fill();
      box(c, -5, -0.8, 9, 1.2, 0.5, W.hatDark);
      return;
    }
    oval(c, 0, 0.4, 7, 1.6, W.hatDark);
    c.fillStyle = down(c, -5, 1, W.hatLight, W.hat);
    c.beginPath(); c.moveTo(-4.8, 0.4); c.quadraticCurveTo(-4.4, -4.6, 0.6, -5); c.quadraticCurveTo(3.2, -4.6, 5.6, -2.4); c.quadraticCurveTo(4.6, -1, 4.8, 0.4); c.fill();
    box(c, -4.8, -1.2, 9.6, 1.3, 0.5, W.hatDark);
    oval(c, -1.6, -3.4, 1.8, 0.6, 'rgba(200,240,160,0.3)', -0.3);
  }

  /** A goldfish archer: a green hood around the face, a little cape, a belt and a quiver. */
  function hood(c, { side, back, t }) {
    const flutter = Math.sin(t / 300) * 0.06;
    const wide = side ? 3.9 : 4.9;
    // The cape on the shoulders, short so the shirt shows.
    c.fillStyle = down(c, -1, 2.4, W.hood, W.hoodDark);
    c.beginPath(); c.moveTo(-wide, -0.8); c.lineTo(wide, -0.8); c.quadraticCurveTo(wide + 0.4, 1.6, wide - 0.6, 2.2); c.quadraticCurveTo(0, back ? 3.6 : 1.4, -wide + 0.6, 2.2); c.quadraticCurveTo(-wide - 0.4, 1.6, -wide, -0.8); c.fill();
    box(c, -wide + 0.6, 4.2, wide * 2 - 1.2, 1, 0.4, W.leather);
    if (!back) box(c, side ? 0.6 : -0.7, 4.1, 1.4, 1.2, 0.3, '#e8bd68');
    // The quiver: on the back from behind, its feathers over the shoulder otherwise.
    if (back) {
      at(c, 1.6, 2, () => { box(c, -1.1, -2.6, 2.2, 6.4, 0.7, W.leather); shape(c, 'M-.5 -2.6l-.6 -1.8h1.2zM.6 -2.6l-.2 -2.2h1.1z', W.fletch); box(c, 0.2, -4.4, 0.8, 1, 0.3, W.feather); }, { turn: 0.25 });
    } else if (!side) {
      line(c, 'M-3.6 -.6L2.8 4', W.leatherDark, 0.6);
      at(c, -4.6, -1.4, () => { shape(c, 'M-.6 0l-.7 -2h1.2zM.5 0l.1 -2.2h1z', W.fletch); box(c, -1, -0.2, 2, 1, 0.4, W.leather); }, { turn: -0.3 });
    } else {
      at(c, -3.6, -0.8, () => { box(c, -1, -1, 2, 4, 0.6, W.leather); shape(c, 'M-.5 -1l-.6 -1.8h1.1zM.5 -1l.1 -2h1z', W.fletch); }, { turn: -0.5 });
    }
    // The hood's long tip, hanging behind.
    at(c, side ? -5.4 : 0, side ? -8 : -10.2, () => {
      if (side) shape(c, 'M0 0Q-3.4 1 -4.4 5.6Q-2.6 3.6 1.4 2.4z', W.hoodDark);
      else if (back) shape(c, 'M-2 1Q-1 6 -.2 11Q1 6 2 1z', W.hoodDark);
      else shape(c, 'M-2.4 1.2Q2 -3 5.2 -1.2Q3 -1 2.2 1.8z', W.hoodDark);
    }, { turn: flutter });
    // The hood over the head, open on the face.
    let outer; let opening = null;
    if (back) outer = 'M-6.5 -4.4a6.5 6.3 0 1 0 13 0a6.5 6.3 0 1 0 -13 0z';
    else if (side) { outer = 'M-6.6 -4.8a6.4 6 0 1 0 12.8 0a6.4 6 0 1 0 -12.8 0z'; opening = 'M-2.2 -4.2a4.6 4.4 0 1 0 9.2 0a4.6 4.4 0 1 0 -9.2 0z'; }
    else { outer = 'M-6.6 -4.8a6.6 6.3 0 1 0 13.2 0a6.6 6.3 0 1 0 -13.2 0z'; opening = 'M-4.9 -3.9a4.9 4.7 0 1 0 9.8 0a4.9 4.7 0 1 0 -9.8 0z'; }
    c.save();
    c.clip(new Path2D(outer));
    const p = new Path2D(opening ? outer + opening : outer);
    c.fillStyle = down(c, -11, 2, '#5f8c45', W.hoodDark);
    c.fill(p, 'evenodd');
    if (opening) { c.strokeStyle = 'rgba(30,50,20,0.55)'; c.lineWidth = 0.5; c.stroke(new Path2D(opening)); }
    c.restore();
    oval(c, side ? -1.4 : -2.2, -9.6, 1.8, 0.6, 'rgba(190,230,150,0.3)', -0.2);
  }

  // ---------------------------------------------------------------- the squirrel, in place of Willy

  /** The squirrel's bushy tail, its base at (0, 0), curling up and away to the right. */
  function tail(c, wag) {
    at(c, 0, 0, () => {
      shape(c, 'M0 0Q5.6 .6 6 -4.6Q6.2 -9 3 -11.6Q6.6 -13 8.6 -9.6Q10.6 -5.6 8.4 -1Q5.6 3.8 0 2.4z', W.tail);
      shape(c, 'M1.4 .4Q5.4 0 5.8 -4.4Q6 -8 4.4 -10Q7 -10 8 -7.2Q9.2 -3.2 6.8 0Q4.4 2.6 1.4 1.8z', W.tailDark);
      line(c, 'M6.6 -9.4q1 1 1.2 2.4M3.6 -11.2q1.4 -.6 2.6 0', 'rgba(255,220,180,0.45)', 0.5);
    }, { turn: wag });
  }

  /** An acorn standing at (0, 0). */
  function acorn(c) {
    oval(c, 0, 0.5, 1.3, 1.5, W.acorn); oval(c, -0.4, 0.2, 0.35, 0.5, 'rgba(255,230,180,0.5)');
    box(c, -1.5, -1.2, 3, 1.3, 0.6, W.acornCap); box(c, -0.2, -2, 0.4, 0.9, 0.2, W.acornCap);
  }

  /** Paws and feet: like V.legs, in fur. */
  function feet(c, moving, t, side) {
    const s = moving ? Math.sin((t / 420) * TAU) : 0;
    for (const k of [-1, 1]) {
      const lift = side ? 0 : Math.max(0, s * k) * 2.4;
      at(c, side ? k * 0.5 : k * 2, 5.6, () => { box(c, -1.25, 0, 2.5, 4 - lift, 1.1, W.furDark); oval(c, side ? 0.8 : k * 0.3, 4 - lift, 1.7, 0.9, W.furDark); }, { turn: side ? s * k * 0.8 : 0 });
    }
  }

  /** Willy as a squirrel: tufted ears, a bushy tail, an acorn in his paws; same moves as Willy. */
  function squirrel(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const wag = asleep ? 0 : Math.sin(t / 300) * (angry ? 0.25 : 0.1);
    const nod = asleep ? 0.7 + Math.sin(t / 1000) * 0.5 : 0;
    const blink = V.blinks(t, 9);
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!back) at(c, side ? -2.8 : 3.2, 5.6, () => tail(c, wag), { flip: side, turn: side ? 0 : 0.1 });
      if (!seated) feet(c, walking || angry, t, side);
      const arm = (k) => at(c, k * (side ? 0.6 : 3.7), 1.4, () => { box(c, -1.1, 0, 2.2, 4.2, 1.1, W.furDark); oval(c, 0, 4.4, 1.1, 1, W.fur); },
        { turn: angry ? -k * (0.75 + Math.sin(t / 60 + k) * 0.25) : party ? -k * 2.6 : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.14 + swing * 0.2 });
      if (side) arm(-1);
      const wide = side ? 3.5 : 4.2;
      c.fillStyle = down(c, -1, 7, W.furLight, W.fur); c.beginPath(); c.roundRect(-wide, -0.6, wide * 2, 7.8, 2.8); c.fill();
      if (!back) oval(c, side ? 1.4 : 0, 3.6, side ? 1.4 : 2, 2.8, W.belly);
      if (side) arm(1); else { arm(-1); arm(1); }
      // The acorn in his paws when he stands or sits still.
      if (!back && !walking && !angry && !party && !carrying && !asleep) at(c, side ? 2.6 : 0, 4.2, () => acorn(c));
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, '#8f5a30'); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      if (carrying && !side && !back) { oval(c, 0, 4.4, 4, 0.9, '#8f5a30'); at(c, -2.2, 1, () => V.coffeeCup(c, 0, 0, t)); }
      if (back) at(c, 0.4, 6, () => tail(c, wag), { turn: -0.55 });
      at(c, 0, nod, () => {
        // Ears with dark tufts.
        for (const k of side ? [-1] : [-1, 1]) {
          at(c, side ? -0.6 : k * 2.9, -7.2, () => {
            shape(c, 'M-1.8 .4Q-2.2 -3.4 .2 -5.6Q1.6 -3.4 1.8 .4z', W.fur);
            if (!back) shape(c, 'M-.9 0Q-1 -2.4 .2 -3.8Q.9 -2.2 .9 0z', '#e8b49a');
            shape(c, 'M-.6 -4.4Q.2 -7.4 1.2 -6.6Q.6 -5.4 .6 -4.6z', W.furDark);
          }, { flip: k < 0 && !side, turn: (side ? -0.15 : k * 0.22) + (asleep ? 0 : Math.sin(t / 500 + k) * 0.05) });
        }
        if (side) {
          c.fillStyle = down(c, -9, 1, W.furLight, W.fur); c.beginPath(); c.ellipse(0.4, -3.6, 4.6, 4.5, 0, 0, TAU); c.fill();
          oval(c, 3.4, -2, 2.2, 1.9, W.belly);
          oval(c, 5.4, -2.7, 0.8, 0.65, W.nose);
          if (asleep) line(c, 'M1.6 -4q.8 .7 1.6 0', W.eye, 0.6);
          else if (blink) line(c, 'M1.6 -4.2h1.8', W.eye, 0.6);
          else { oval(c, 2.6, -4.3, 0.85, 1.1, W.eye); oval(c, 2.85, -4.65, 0.3, 0.3, '#fff'); }
          if (angry) line(c, 'M1.4 -6.2l2.2 .8', W.furDark, 0.6);
          box(c, 4.4, -1.1, 0.9, 0.9, 0.2, '#fff');
          return;
        }
        c.fillStyle = down(c, -9, 1, W.furLight, W.fur); c.beginPath(); c.ellipse(0, -3.8, 4.9, 4.6, 0, 0, TAU); c.fill();
        if (back) { oval(c, 0, -5.4, 2.4, 1.2, 'rgba(255,220,180,0.2)'); return; }
        oval(c, 0, -1.8, 3, 2.2, W.belly);
        oval(c, -3.4, -2, 1, 0.7, angry ? 'rgba(232,84,72,0.7)' : 'rgba(240,140,140,0.45)'); oval(c, 3.4, -2, 1, 0.7, angry ? 'rgba(232,84,72,0.7)' : 'rgba(240,140,140,0.45)');
        if (asleep) line(c, 'M-2.8 -4q.8 .8 1.6 0M1.2 -4q.8 .8 1.6 0', W.eye, 0.6);
        else if (blink) line(c, 'M-2.7 -4.2h1.6M1.1 -4.2h1.6', W.eye, 0.6);
        else for (const k of [-1, 1]) { oval(c, k * 1.9, -4.3, 0.85, 1.1, W.eye); oval(c, k * 1.9 + 0.25, -4.65, 0.3, 0.3, '#fff'); }
        if (angry) line(c, 'M-3.3 -6.2L-1.1 -5.4M3.3 -6.2L1.1 -5.4', W.furDark, 0.7);
        shape(c, 'M-.8 -2.7h1.6q0 .9 -.8 1.1q-.8 -.2 -.8 -1.1z', W.nose);
        line(c, angry ? 'M-1.2 -.5q1.2 -.9 2.4 0' : 'M-1.2 -1.4q.6 .6 1.2 0q.6 .6 1.2 0', '#6a3a2a', 0.45);
        if (!angry && !asleep) box(c, -0.55, -1.2, 1.1, 0.9, 0.2, '#fff');
      });
    }, { flip: dir === 'left' });
  }

  /** The squirrel after a fall: on its back, seeing stars, tail spread, its acorn rocking away. */
  function squirrelFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 6.6, () => {
      at(c, -8.4, 0.6, () => tail(c, Math.sin(t / 200) * 0.06), { flip: true, turn: -1.25 });
      for (const k of [-1, 1]) at(c, -5, k * 1.5, () => { box(c, -4.6, -1.1, 5, 2.2, 1.1, W.furDark); oval(c, -4.8, 0, 0.9, 1.5, W.furDark); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.08) });
      c.fillStyle = down(c, -3.6, 3.6, W.furLight, W.fur); c.beginPath(); c.roundRect(-6, -3.6, 8.6, 7.2, 2.8); c.fill();
      oval(c, -1.6, 0, 2.8, 2.2, W.belly);
      for (const k of [-1, 1]) at(c, 4.2, k * 3.8, () => shape(c, 'M-1.6 0Q-.2 -2 2.4 -2.8Q1.2 -.4 1.6 .6z', W.fur), { flip: false, turn: k > 0 ? 0.6 : -0.6 });
      c.fillStyle = down(c, -4, 4, W.furLight, W.fur); c.beginPath(); c.ellipse(5.8, -0.2, 4.6, 4.6, 0, 0, TAU); c.fill();
      oval(c, 7.6, 0.2, 2, 2.6, W.belly);
      line(c, 'M4.2 -2.3l1.6 1.6M5.8 -2.3l-1.6 1.6M4.2 1.3l1.6 1.6M5.8 1.3l-1.6 1.6', W.eye, 0.55);
      oval(c, 9.2, 0.2, 0.7, 0.8, W.nose);
      for (let i = 0; i < 3; i += 1) {
        const a = t / 220 + (i * TAU) / 3;
        at(c, 3 + Math.cos(a) * 3.4, -6 + Math.sin(a) * 1.4, () => shape(c, 'M0 -1.6L.5 -.5L1.6 -.4L.8 .3L1 1.4L0 .9L-1 1.4L-.8 .3L-1.6 -.4L-.5 -.5z', '#f2bd3f'), { turn: a });
      }
      at(c, 14 + Math.sin(t / 200) * 1.2, 3.6, () => acorn(c), { turn: Math.sin(t / 200) * 0.6 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('forest', {
    floor, wall, sun, rug, aquarium, lamps: [64, 124, 196, 268], lamp, plant, chair, desk, envelope: leafNote, glow: '50,120,90',
    wear: {
      goldfish: { over: hood, hat: true },
      elephant: { body: jerkin, sleeve: '#2c5a29', head: outlawHat },
      dunce: { draw: squirrel, drawFallen: squirrelFallen },
    },
  });
}());

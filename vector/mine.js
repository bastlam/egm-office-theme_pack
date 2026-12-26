// EGM Office theme pack: the « mine » room (themes/mine.js) drawn with smooth vector shapes: a gallery deep underground.
// Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const K = {
    deep: '#140c0a', tunnel: '#120b09',
    rock: '#4d423c', rockDark: '#3a302b', rockLight: '#66584f', rockEdge: '#7d6c60', rockMid: '#5b4e46',
    rockNight: '#352d29', rockDarkNight: '#29211e', rockLightNight: '#463c36',
    pebble: '#5a4c42', pebbleLight: '#8e7e70',
    timber: '#8a5a32', timberDark: '#5e3b1f', timberLight: '#a8743f',
    rail: '#a2aab3', railDark: '#5f666e', sleeper: '#5e4128',
    lava: '#ff6a1a', lavaHot: '#ffd23f', lavaDark: '#c2310f', crust: '#3a1a12', crackEdge: '#2c1e19',
    gold: '#e8b830', goldLight: '#fff0a0', goldDark: '#b8860b', crystal: '#5fcde4', crystalLight: '#c4f2fb', crystalDark: '#2f8fae',
    cart: '#5d6670', cartDark: '#3e454d', cartLight: '#7d8790', rivet: '#b2bac3', wheel: '#29272b',
    water: '#3f97b8', waterDeep: '#2f7896', foam: '#bfe6f2',
    barrel: '#9a6a3c', barrelDark: '#6e4a28', barrelLight: '#b58250', hoop: '#4a4f57',
    plate: '#6a7179', plateInner: '#5a6068',
    lantern: '#33302c', glassOff: '#4a4740', chain: '#7a7f86',
    helmet: '#d9a521', helmetDark: '#a67a12', helmetLight: '#f5cf5c', leather: '#7a4b2a', leatherDark: '#58341c', leatherLight: '#94603a',
    lampRim: '#3e454d', lampLens: '#fff3b0', bandana: '#c23a2e', bandanaDark: '#8e2820',
    cap: '#5a4a40', capDark: '#40342d', capLight: '#6e5c50', candle: '#f2ead8', candleDark: '#c9bfa6', flame: '#ffb02e', flameHot: '#fff1a8', smoke: '#9a948c',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;

  // ------------------------------------------------------------------------------------ the room

  /** A short glowing fissure in the floor, from (x, y) to the right. */
  function fissure(c, x, y) {
    soft(c, x + 5, y + 1.6, 9, 3.4, '255,106,26', 0.35);
    const d = `M${x} ${y}L${x + 2.4} ${y + 1}L${x + 4} ${y + 0.8}L${x + 6} ${y + 2.2}L${x + 8} ${y + 2}L${x + 10} ${y + 3}`;
    line(c, d, K.crackEdge, 2.2);
    line(c, d, K.lava, 0.9);
    line(c, d, K.lavaHot, 0.35);
  }

  /** The way out at the bottom: a timbered gallery mouth, the rails running into the dark. */
  function gallery(c, h) {
    c.fillStyle = down(c, h - 13, h, '#2a1b14', K.tunnel); c.fillRect(147, h - 13, 26, 13);
    for (const sy of [h - 10, h - 5]) box(c, 149, sy, 22, 1, 0.3, 'rgba(94,65,40,0.6)');
    for (const rx of [152.4, 167]) box(c, rx, h - 13, 0.9, 13, 0, 'rgba(162,170,179,0.4)');
    for (const px of [144.4, 172.6]) { c.fillStyle = down(c, h - 15, h, K.timberLight, K.timber); c.beginPath(); c.roundRect(px, h - 15, 3, 15, 0.6); c.fill(); box(c, px + (px < 160 ? 2.2 : 0), h - 15, 0.8, 15, 0, K.timberDark); }
    box(c, 141.6, h - 17.6, 36.8, 3.4, 1, K.timberDark);
    c.fillStyle = down(c, h - 18, h - 14.6, K.timberLight, K.timber); c.beginPath(); c.roundRect(141.6, h - 18.2, 36.8, 3, 1); c.fill();
    for (const nx of [146, 174]) oval(c, nx, h - 16.6, 0.5, 0.5, '#3a3a40');
  }

  /** Dusty rock floor, almost plain; a few lava fissures, and a rail track from the exit up to the lead desk. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#6f6055', '#685a50'); c.fillRect(0, top, w, h - top);
    for (let i = 0; i < 24; i += 1) {
      const n = pick(i, 17);
      soft(c, (n * 6.1) % w, top + 6 + pick(17, i) % (h - top - 10), 12 + n % 10, 3 + n % 3, n % 2 ? '86,72,62' : '138,122,108', 0.3);
    }
    for (let i = 0; i < 50; i += 1) {
      const n = pick(i, 29);
      oval(c, n % w, top + 3 + pick(29, i) % (h - top - 5), 0.5 + (n % 3) * 0.2, 0.35, n % 3 ? 'rgba(80,66,56,0.5)' : 'rgba(150,134,120,0.45)');
    }
    c.fillStyle = down(c, top, top + 8, 'rgba(30,20,16,0.4)', 'rgba(30,20,16,0)'); c.fillRect(0, top, w, 8);
    for (const [fx, fy] of [[18, 126], [290, 128], [84, 176], [224, 174]]) fissure(c, fx, fy);
    // The track: sleepers, then two rails with their shine.
    const from = top + 36;
    for (let y = from; y < h; y += 5) { box(c, 150, y + 0.4, 20, 2, 0.5, 'rgba(40,26,16,0.35)'); box(c, 150, y, 20, 2, 0.5, K.sleeper); box(c, 150, y, 20, 0.5, 0.25, 'rgba(255,220,180,0.12)'); }
    for (const rx of [153, 165]) { box(c, rx, from, 2, h - from, 0.4, K.railDark); box(c, rx, from, 0.8, h - from, 0.3, K.rail); }
    gallery(c, h);
  }

  /** A cluster of crystals, its foot at (x, y). */
  function crystals(c, x, y, colour, s = 1) {
    at(c, x, y, () => {
      for (const [dx, tall, turn] of [[-2.4, 6, -0.3], [2.4, 5, 0.35], [0, 8, 0]]) {
        at(c, dx, 0, () => { shape(c, `M-1.2 0V${-tall + 1.4}L0 ${-tall}L1.2 ${-tall + 1.4}V0z`, colour); shape(c, `M0 0V${-tall}L1.2 ${-tall + 1.4}V0z`, K.crystalDark); shape(c, `M-.8 ${-tall + 1.6}L0 ${-tall + 0.6}V${-tall * 0.4}H-.8z`, K.crystalLight); }, { turn });
      }
    }, { scale: s });
  }

  /** The rock face of the gallery: the tunnel mouth and its ore cart, veins of gold and crystals, a lava fall and its pool, shoring and a pickaxe. */
  function wall(c, w, height, night) {
    const rock = night ? K.rockNight : K.rock, rockDark = night ? K.rockDarkNight : K.rockDark, rockLight = night ? K.rockLightNight : K.rockLight;
    c.fillStyle = down(c, 0, height, rockDark, rock); c.fillRect(0, 0, w, height);
    // Blocks of rock, staggered, with faint edges.
    for (let row = 0, y = 2; y < height - 4; row += 1, y += 5.6) {
      for (let x = row % 2 ? -5 : 0, i = 0; x < w; i += 1) {
        const n = pick(i + row * 50, 3);
        const bw = 9 + n % 7;
        box(c, x + 0.3, y + 0.3, bw - 0.6, 5, 1.6, n % 3 === 0 ? rockDark : n % 3 === 1 ? rock : rockLight);
        box(c, x + 1, y + 0.6, bw * 0.5, 0.5, 0.25, 'rgba(255,240,220,0.06)');
        x += bw;
      }
    }
    // The ceiling and its small stalactites.
    c.fillStyle = down(c, 0, 4, 'rgba(10,6,4,0.7)', 'rgba(10,6,4,0)'); c.fillRect(0, 0, w, 4);
    for (let x = 4; x < w; x += 23) { const sx = x + pick(x, 97) % 9; shape(c, `M${sx} 1.6h3.4l-1.5 ${2.6 + pick(97, x) % 2}z`, rockDark); }
    // The glow of the lava around the fall and the pool.
    soft(c, 231, 18, 20, 26, '255,106,26', night ? 0.45 : 0.35);
    soft(c, 231, 33, 32, 7, '255,106,26', night ? 0.5 : 0.4);
    // The lava fall from a crack in the ceiling, dark streaks running down it.
    shape(c, 'M224 0H238L235 3H227z', K.lavaDark);
    c.fillStyle = down(c, 0, 30, K.lava, '#ff7f24'); c.fillRect(228, 2, 6, 28.4);
    box(c, 229.8, 2, 2.2, 28.4, 1, K.lavaHot);
    for (let y = 4; y < 28; y += 5) box(c, 228.2 + (pick(y, 41) % 2) * 4.6, y + pick(y, 43) % 3, 0.9, 2.2, 0.45, K.lavaDark);
    // The pool, its crust and the splash.
    shape(c, 'M206 36Q208 30.4 214 30.2H248Q254 30.4 256 36z', K.lava);
    for (const [cx, cy, rx] of [[217, 33, 3.2], [245, 33.6, 4], [237, 31.2, 1.2]]) oval(c, cx, cy, rx, 0.9, K.crust);
    oval(c, 231, 30.4, 7, 1.4, K.lavaHot); oval(c, 211.6, 33.4, 0.5, 0.5, K.lavaHot); oval(c, 251.4, 32.4, 0.5, 0.5, K.lavaHot);
    // The tunnel mouth: a dark gallery in a timber frame, the rails going in, an ore cart on them.
    c.fillStyle = down(c, 11, height, '#060302', '#1c120d'); c.fillRect(22, 11, 30, height - 11);
    line(c, `M25 ${height - 5}L31 ${height - 15}M49 ${height - 5}L43 ${height - 15}`, K.railDark, 0.7);
    for (const [sy, sw] of [[height - 7, 22], [height - 11, 17]]) box(c, 37 - sw / 2, sy, sw, 0.9, 0.3, K.sleeper);
    shape(c, 'M31 25.4Q33 22.6 37 23.4Q41 22.4 43 25.6z', K.rockMid);
    for (const [gx, gy] of [[34.4, 24.8], [39, 25], [36.6, 24]]) oval(c, gx, gy, 0.7, 0.5, K.gold);
    c.fillStyle = down(c, 25, 35, K.cartLight, K.cart); c.beginPath(); c.moveTo(28.4, 25.4); c.lineTo(45.6, 25.4); c.lineTo(44, 34.6); c.lineTo(30, 34.6); c.fill();
    box(c, 28.2, 25.2, 17.6, 1, 0.4, K.cartLight); box(c, 30, 33.6, 14, 1, 0.3, K.cartDark);
    oval(c, 32.6, 29.6, 0.5, 0.5, K.rivet); oval(c, 41.4, 29.6, 0.5, 0.5, K.rivet);
    for (const wx of [32.4, 41.6]) { oval(c, wx, 35.6, 1.7, 1.7, K.wheel); oval(c, wx, 35.6, 0.5, 0.5, K.rivet); }
    for (const px of [18, 52]) { c.fillStyle = down(c, 10, height, K.timberLight, K.timber); c.fillRect(px, 10, 4, height - 10); box(c, px === 18 ? 21 : 52, 10, 1, height - 10, 0, K.timberDark); }
    box(c, 15, 7, 44, 4, 1, K.timber); box(c, 15, 7, 44, 1, 0.5, K.timberLight); box(c, 15, 10, 44, 1, 0, K.timberDark);
    for (const x of [17, 57]) oval(c, x, 9, 1, 1.4, '#b3834f');
    // Veins of gold and clusters of crystals in the rock.
    c.strokeStyle = night ? '#a8862a' : K.gold; c.lineWidth = 0.7; c.lineCap = 'round';
    c.beginPath(); for (let i = 0; i < 10; i += 1) { const gx = 66 + i * 6, gy = 12 + pick(i, 5) % 16; c.moveTo(gx, gy); c.lineTo(gx + 2.2, gy + 0.6); } c.stroke();
    for (let i = 0; i < 10; i += 2) oval(c, 67 + i * 6, 12.3 + pick(i, 5) % 16, 0.4, 0.4, K.goldLight);
    const glowCrystal = night ? '#8fe3f4' : K.crystal;
    for (const [cx, cy] of [[93, 30], [127, 16], [193, 20]]) { soft(c, cx, cy - 4, 8, 6, '95,205,228', night ? 0.5 : 0.25); crystals(c, cx, cy, glowCrystal); }
    // Shoring at the end of the gallery, a pickaxe leaning on the rock.
    for (const px of [276, 306]) { c.fillStyle = down(c, 7, height - 4, K.timberLight, K.timber); c.fillRect(px, 7, 3, height - 11); box(c, px + 2.2, 7, 0.8, height - 11, 0, K.timberDark); }
    box(c, 272, 4, 40, 3, 0.8, K.timber); box(c, 272, 4, 40, 0.8, 0.4, K.timberLight); box(c, 272, 6.2, 40, 0.8, 0, K.timberDark);
    at(c, 293, 26, () => {
      box(c, -0.9, -10, 1.8, 22, 0.8, K.timberLight); box(c, 0.2, -10, 0.7, 22, 0.3, K.timber);
      shape(c, 'M-6.4 -9.4Q0 -12.6 6.4 -9.4Q0 -11 -6.4 -9.4z', K.cartLight);
      shape(c, 'M-6.4 -9.4Q0 -12.6 6.4 -9.4L6.6 -8.6Q0 -10.4 -6.6 -8.6z', K.cart);
      box(c, -1.4, -11.4, 2.8, 2.6, 0.5, K.cartDark);
    }, { turn: 0.06 });
    // The ledge at the foot of the rock face, a few stones on it.
    c.fillStyle = down(c, height - 4, height, night ? '#5a4d45' : K.rockEdge, night ? '#463c36' : '#6a5a50'); c.fillRect(0, height - 4, w, 4);
    box(c, 0, height - 4, w, 0.6, 0, night ? '#6a5c52' : K.pebbleLight);
    for (let x = 0; x < w; x += 7) if (pick(x, 13) % 3 === 0) oval(c, x + 1.5, height - 1.6, 1.6, 0.7, rockDark);
  }

  /** A rail turntable in front of the lead desk: a riveted steel disc, rails across it. */
  function rug(c, x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2;
    oval(c, cx + 0.6, cy + 1, w / 2 + 6, h / 2 + 2, 'rgba(20,12,8,0.35)');
    c.fillStyle = down(c, y - 2, y + h + 2, '#7a828a', '#5e656d'); c.beginPath(); c.ellipse(cx, cy, w / 2 + 6, h / 2 + 2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = down(c, y, y + h, K.plateInner, '#4f555c'); c.beginPath(); c.ellipse(cx, cy, w / 2 + 2, h / 2 - 1, 0, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 18; i += 1) { const a = (i / 18) * Math.PI * 2; oval(c, cx + Math.cos(a) * (w / 2 + 4), cy + Math.sin(a) * (h / 2 + 0.6), 0.45, 0.4, K.rivet); }
    for (const dy of [-4, 3]) { box(c, cx - w / 2 - 3, cy + dy, w + 6, 1.1, 0.3, K.railDark); box(c, cx - w / 2 - 3, cy + dy, w + 6, 0.45, 0.2, K.rail); }
    for (const dx of [-6, 5]) { box(c, cx + dx, y + 1, 1.1, h - 2, 0.3, K.railDark); box(c, cx + dx, y + 1, 0.45, h - 2, 0.2, K.rail); }
    oval(c, cx, cy, 1.6, 1.4, K.cartDark); oval(c, cx - 0.3, cy - 0.3, 0.7, 0.6, K.rivet);
  }

  /** A flooded grotto in the rock: the Goldfish's home. Water drips from a stalactite and rings the surface. */
  function aquarium(c, x, y, t) {
    box(c, x - 2.4, y - 1.4, 44.8, 23.8, 3, K.rockDark);
    box(c, x - 1.6, y - 1.4, 43.2, 1, 0.5, K.rockEdge);
    V.tank(c, x, y, t, { tall: 20, water: ['#4ba6c6', K.waterDeep], sand: [K.pebble, '#4e4239'], stones: [K.rockMid, K.rockLight], weeds: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)'], shine: 0.7 });
    c.save(); c.beginPath(); c.roundRect(x, y - 0.4, 40, 20.4, 2); c.clip();
    c.fillStyle = down(c, y, y + 6, '#0b0605', '#22160f'); c.fillRect(x, y - 0.4, 40, 6.2);
    box(c, x, y + 5.8, 40, 0.6, 0, K.foam);
    const ripple = Math.floor(t / 300) % 3;
    box(c, x + 6 + ripple * 2, y + 7.8, 5, 0.5, 0.25, 'rgba(191,230,242,0.7)');
    shape(c, `M${x + 6} ${y - 0.4}h3.2l-1.6 3z`, K.rockMid); shape(c, `M${x + 27} ${y - 0.4}h4l-2 4.2z`, K.rockMid);
    // A drop forms, falls, and rings the surface.
    const phase = (t % 1800) / 1800;
    const dy = phase < 0.6 ? 0 : ((phase - 0.6) / 0.4) * 2;
    oval(c, x + 29, y + 4.2 + dy, 0.45, 0.6, K.foam);
    if (phase < 0.2) { c.globalAlpha = 1 - phase * 5; c.strokeStyle = K.crystalLight; c.lineWidth = 0.4; c.beginPath(); c.ellipse(x + 29, y + 6.2, 1 + phase * 14, 0.5 + phase * 2, 0, 0, Math.PI * 2); c.stroke(); c.globalAlpha = 1; }
    // Crystals and gold pebbles at the bottom, glowing through the water.
    soft(c, x + 5, y + 16, 6, 4, '95,205,228', 0.35);
    crystals(c, x + 5, y + 20, K.crystal, 0.8);
    crystals(c, x + 35, y + 20, K.crystal, 0.55);
    oval(c, x + 15.4, y + 18.6, 1.5, 0.7, K.gold); oval(c, x + 25, y + 19.2, 1, 0.5, K.gold);
    c.restore();
  }

  /** A miner's lantern on a chain; it takes the stage colour and its flame flickers a little. */
  function lamp(c, x, light, t = 0) {
    const flick = 0.85 + 0.15 * Math.sin(t / 130 + x);
    if (light) { c.globalAlpha = flick; V.lampGlow(c, x, 33, light); c.globalAlpha = 1; }
    at(c, x, 0, () => {
      for (let y = 24; y < 29; y += 1.2) oval(c, 0, y, 0.45, 0.6, y % 2.4 < 1.2 ? K.chain : K.railDark);
      shape(c, 'M-1.6 30L0 28.8L1.6 30z', K.cartDark);
      box(c, -2.4, 30, 4.8, 6.2, 0.8, K.lantern);
      box(c, -1.6, 30.8, 3.2, 4.6, 0.5, light ? light.color : K.glassOff);
      if (light) {
        c.globalAlpha = 0.7 * flick; at(c, 0, 34.4, () => shape(c, 'M0 -2.6Q1 -1 .7 0Q0 .6 -.7 0Q-1 -1 0 -2.6z', '#fff6d0'), { scale: flick }); c.globalAlpha = 1;
      }
      box(c, -0.25, 30.8, 0.5, 4.6, 0, 'rgba(51,48,44,0.6)');
      box(c, -2.8, 35.8, 5.6, 1, 0.4, K.cartDark);
    });
  }

  /** A pile of rocks with a crystal growing out of it, in a corner of the gallery. */
  function plant(c, x, y, t) {
    shadow(c, x + 6, y + 19, 8, 2, 0.45);
    const glint = 0.25 + 0.1 * Math.sin(t / 700 + x);
    soft(c, x + 10, y + 6, 6, 6, '95,205,228', glint);
    crystals(c, x + 10, y + 11, K.crystal, 0.9);
    shape(c, `M${x + 1.4} ${y + 13}Q${x + 2} ${y + 6} ${x + 5.6} ${y + 5.8}Q${x + 9} ${y + 6} ${x + 9.4} ${y + 13}z`, K.rockEdge);
    shape(c, `M${x + 6.6} ${y + 6.2}Q${x + 9} ${y + 6.6} ${x + 9.4} ${y + 13}H${x + 7}z`, K.rockMid);
    shape(c, `M${x - 0.6} ${y + 19.2}Q${x - 0.4} ${y + 12.4} ${x + 4} ${y + 11.8}Q${x + 10} ${y + 11} ${x + 12.6} ${y + 14}Q${x + 13} ${y + 17} ${x + 12.4} ${y + 19.2}z`, K.rockLight);
    shape(c, `M${x + 6.4} ${y + 13}Q${x + 11} ${y + 12.4} ${x + 12.6} ${y + 14.4}Q${x + 13} ${y + 17} ${x + 12.4} ${y + 19.2}H${x + 6}z`, K.rockMid);
    oval(c, x + 3, y + 12.6, 2, 0.5, 'rgba(255,240,220,0.25)');
    oval(c, x + 3.4, y + 15.6, 0.6, 0.5, K.gold); oval(c, x + 9.4, y + 16, 0.55, 0.45, K.gold);
  }

  /** A barrel behind the seated character. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.25);
    c.fillStyle = down(c, y - 16, y - 4, K.barrelLight, K.barrelDark);
    c.fill(new Path2D(`M${x - 6} ${y - 16}H${x + 6}Q${x + 7.6} ${y - 10.4} ${x + 6} ${y - 4.6}H${x - 6}Q${x - 7.6} ${y - 10.4} ${x - 6} ${y - 16}z`));
    for (const dx of [-3, 0, 3]) line(c, `M${x + dx} ${y - 15.8}Q${x + dx * 1.2} ${y - 10.4} ${x + dx} ${y - 4.8}`, 'rgba(70,44,22,0.45)', 0.4);
    for (const hy of [y - 14, y - 7]) { box(c, x - 6.8, hy, 13.6, 1.2, 0.5, K.hoop); box(c, x - 6.8, hy, 13.6, 0.4, 0.2, 'rgba(255,255,255,0.2)'); }
    oval(c, x, y - 16, 6, 0.9, K.barrelDark);
  }

  /** An ore cart with a plank across it: a lantern on the right lights up while the reviewer works, ore lumps on the left, the cart's plate in the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    shadow(c, x, y + 14, 20, 4, 0.45);
    for (const wx of [-8.6, 8.6]) { oval(c, x + wx, y + 12, 2.7, 2.7, K.wheel); oval(c, x + wx, y + 12, 1.3, 1.3, '#4a464c'); oval(c, x + wx, y + 12, 0.5, 0.5, K.rivet); }
    c.fillStyle = down(c, y + 1, y + 12, K.cartLight, K.cartDark); c.beginPath(); c.moveTo(x - 14.6, y + 1); c.lineTo(x + 14.6, y + 1); c.lineTo(x + 13, y + 11.6); c.lineTo(x - 13, y + 11.6); c.fill();
    at(c, x, y, () => {
      box(c, -14.6, 1.6, 29.2, 0.8, 0.3, 'rgba(255,255,255,0.2)');
      box(c, -13.6, 9, 27.2, 0.8, 0.3, 'rgba(20,24,30,0.35)');
      for (let i = 0; i < 5; i += 1) oval(c, -12 + i * 6, 3.8, 0.5, 0.5, K.rivet);
      // The plate on the cart's front, in the lens colour.
      box(c, -4, 5, 8, 4, 0.6, '#f6f1e4'); box(c, -4, 5, 8, 1.2, [0.6, 0.6, 0, 0], accent); box(c, -2, 7.2, 4, 0.6, 0.3, K.cartDark);
      // The plank across the cart.
      box(c, -16, -1.6, 32, 3.6, 0.8, K.timberDark);
      c.fillStyle = down(c, -2, 1.4, K.timberLight, K.timber); c.beginPath(); c.roundRect(-16, -2, 32, 3, 0.8); c.fill();
      line(c, 'M-12 -.6h6M3 0h5', 'rgba(70,44,22,0.4)', 0.3);
      for (const nx of [-14.6, 14.6]) oval(c, nx, -0.5, 0.35, 0.35, '#3a3a40');
      // Ore lumps on the left.
      shape(c, 'M-14 -1.6Q-13.6 -4.6 -11.4 -4.4Q-9.6 -5 -8.8 -3.4Q-7 -3.2 -7.2 -1.6z', K.rockMid);
      shape(c, 'M-10 -1.6Q-9.6 -3.4 -8.4 -3.2Q-7 -3 -7.2 -1.6z', K.rock);
      oval(c, -12, -2.8, 0.6, 0.5, K.gold); oval(c, -10.4, -3.6, 0.4, 0.35, K.goldLight);
    });
    // The lantern: its glass glows and flickers while lit.
    const flicker = Math.floor(t / 150) % 3;
    if (lit) soft(c, x + 8.5, y - 5, 11, 10, '255,140,60', 0.4 + 0.06 * Math.sin(t / 130));
    at(c, x + 8.5, y, () => {
      line(c, 'M-1.4 -10.8Q0 -12.4 1.4 -10.8', K.chain, 0.5);
      box(c, -2.6, -10.4, 5.2, 1.2, 0.5, K.cartDark);
      box(c, -3.4, -9.4, 6.8, 7.4, 1, K.lantern);
      box(c, -2.5, -8.5, 5, 5.6, 0.6, lit ? (flicker ? K.lava : K.lavaHot) : K.glassOff);
      if (lit) at(c, 0, -4, () => { shape(c, 'M0 -3Q1.1 -1.2 .8 -.1Q0 .6 -.8 -.1Q-1.1 -1.2 0 -3z', K.goldLight); }, { scale: flicker === 2 ? 0.8 : 1 });
      else shape(c, 'M-1.8 -8.2h1.4l-1.4 4.6z', 'rgba(255,255,255,0.12)');
      box(c, -0.3, -8.5, 0.6, 5.6, 0, 'rgba(51,48,44,0.7)');
      box(c, -4.4, -2.2, 8.8, 1.2, 0.5, K.cartDark);
    });
  }

  /** The report: a gold nugget with its paper tag tied on; read, the tag lies open and the nugget greys. */
  function assayTag(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      if (read) {
        box(c, -5, -2, 4.6, 4.6, 0.5, '#d3ccbd'); box(c, -4.2, -0.4, 3, 0.5, 0.2, '#a49c8c'); box(c, -4.2, 0.8, 2.2, 0.5, 0.2, '#a49c8c');
        line(c, 'M-.4 0Q.6 1 1.4 .2', '#8d8680', 0.4);
        shape(c, 'M1 .4Q1.4 -2 3.2 -2Q5 -1.8 5 .2Q5.2 2.2 3 2.4Q1 2.4 1 .4z', '#8d8680'); oval(c, 2.6, -0.8, 0.8, 0.5, '#aaa39b');
        return;
      }
      soft(c, 1.6, 0.4, 5, 4, '255,220,100', 0.4);
      shape(c, 'M-2 .6Q-1.6 -3 1.6 -3Q5 -3 5.2 .2Q5.4 3.2 1.8 3.4Q-2.2 3.4 -2 .6z', K.goldDark);
      shape(c, 'M-1.6 .4Q-1.2 -2.6 1.6 -2.6Q4.6 -2.6 4.8 .2Q4.8 2.6 1.8 2.8Q-1.6 2.8 -1.6 .4z', K.gold);
      oval(c, 0.6, -1.4, 1.4, 0.7, K.goldLight, -0.3); oval(c, 3.2, 1.2, 0.6, 0.4, K.goldDark);
      line(c, 'M-1.2 -1Q-2.4 -1.6 -3 -2.6', K.lavaDark, 0.4);
      at(c, -3.6, -2.6, () => { box(c, -1.8, -1.8, 3.6, 3.6, 0.4, '#f6f1e4'); oval(c, 0.8, -0.9, 0.35, 0.35, '#8a7e6a'); box(c, -1.2, 0, 2, 0.4, 0.2, '#b9b1a0'); }, { turn: -0.2 });
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The mine captain's red bandana, knotted at the neck (the knot behind, seen from the back). */
  function bandana(c, { side, back }) {
    if (side) { box(c, -5, 1.4, 9.6, 2.4, 1.2, K.bandana); box(c, -5, 2.8, 9.6, 0.8, 0.4, K.bandanaDark); shape(c, 'M-5 2L-7.4 3.6L-5.6 4.4z', K.bandana); return; }
    box(c, -5.6, 1.4, 11.2, 2.6, 1.3, K.bandana); box(c, -5.6, 3, 11.2, 0.8, 0.4, K.bandanaDark);
    if (back) { oval(c, 0, 4.2, 1.2, 1, K.bandana); shape(c, 'M-.6 4.6L-1.8 7.2L0 6.4L1.6 7.4L.6 4.6z', K.bandanaDark); }
    else shape(c, 'M-2.6 3.4H2.6L0 7.4z', K.bandana);
  }

  /** The mine captain's helmet: a yellow hard hat with a ridge, its headlamp in front. */
  function hardHat(c, { side, back }) {
    c.fillStyle = down(c, -5.6, 1.6, K.helmetLight, K.helmet);
    c.fill(new Path2D(side ? 'M-6 1.6Q-6.2 -5 0 -5.4Q6 -5 6.2 1.6z' : 'M-6.4 1.8Q-6.4 -5.4 0 -5.6Q6.4 -5.4 6.4 1.8z'));
    box(c, side ? -0.8 : -0.9, -5.4, side ? 1.6 : 1.8, 6.6, 0.8, 'rgba(166,122,18,0.55)');
    oval(c, -2.8, -3.4, 1.6, 0.7, 'rgba(255,255,255,0.35)', -0.4);
    box(c, side ? -6.8 : -8, 1, side ? 14.4 : 16, 1.8, 0.9, K.helmetDark);
    if (back) return;
    at(c, side ? 4.8 : 0, -1.4, () => { box(c, -1.8, -1.6, 3.6, 3.2, 1.2, K.lampRim); oval(c, side ? 0.6 : 0, 0, 1.1, 1.1, K.lampLens); oval(c, -0.3, -0.4, 0.4, 0.35, '#ffffff'); });
  }

  /** A leather miner's helmet with its lamp (the shirt keeps its lens colour). */
  function leatherHelmet(c, { side, back }) {
    const cx = side ? 0.2 : 0;
    at(c, cx, -8.6, () => {
      c.fillStyle = down(c, -4.4, 1, K.leatherLight, K.leather); c.fill(new Path2D('M-4.6 .6Q-4.8 -4 0 -4.4Q4.8 -4 4.6 .6z'));
      line(c, 'M-2 -3.8Q-2.6 -1.6 -2.6 .4M2 -3.8Q2.6 -1.6 2.6 .4', K.leatherDark, 0.4);
      box(c, -6.2, 0, 12.4, 1.4, 0.7, K.leatherDark);
      if (back) return;
      at(c, side ? 3.8 : 0, -2, () => { box(c, -1.3, -1.2, 2.6, 2.4, 0.9, K.lampRim); oval(c, side ? 0.4 : 0, 0, 0.85, 0.85, K.lampLens); });
    });
  }

  /** Willy's soft cap, without the candle. */
  function softCap(c) {
    c.fillStyle = down(c, -4, 1, K.capLight, K.cap); c.fill(new Path2D('M-5.2 .8Q-5.4 -3.6 0 -4Q5.4 -3.6 5.2 .8z'));
    box(c, -5.6, -0.4, 11.2, 1.4, 0.7, K.capDark);
    oval(c, -1.8, -2.8, 1.6, 0.6, 'rgba(255,255,255,0.15)', -0.3);
  }

  /** Willy's soft cap with a candle stuck on it, its flame flickering; fallen, the cap alone. */
  function candleCap(c, view) {
    if (view.fallen) return; // still on his head: drawn by `fallen`
    softCap(c);
    const t = view.t ?? 0;
    oval(c, 0, -4, 1.9, 0.9, K.capDark); oval(c, 0, -4.4, 1.5, 0.5, '#e6dcc4');
    box(c, -0.9, -8, 1.8, 4, 0.4, K.candle); box(c, 0.3, -8, 0.6, 4, 0.2, K.candleDark);
    line(c, 'M0 -8V-8.7', '#2b2233', 0.3);
    const flick = Math.sin(t / 120) * 0.5 + Math.sin(t / 47) * 0.15;
    soft(c, 0, -9.6, 3.4, 3.4, '255,190,80', 0.35);
    at(c, flick * 0.4, -8.6, () => {
      shape(c, 'M0 -2.8Q1.1 -1.2 .8 -.2Q.3 .5 0 .5Q-.3 .5 -.8 -.2Q-1.1 -1.2 0 -2.8z', K.flame);
      shape(c, 'M0 -1.6Q.5 -.7 .4 -.1Q0 .3 -.4 -.1Q-.5 -.7 0 -1.6z', K.flameHot);
    }, { scale: 1 + flick * 0.2, turn: flick * 0.2 });
  }

  V.addTheme('mine', {
    floor, wall, rug, aquarium, plant, lamp, lamps: [60, 120, 200, 262], chair, desk, envelope: assayTag, glow: '110,55,25',
    wear: {
      elephant: { body: bandana, head: hardHat },
      goldfish: { over: leatherHelmet, hat: true },
      dunce: {
        cap: candleCap,
        fallen: (c, t) => {
          at(c, 8.6, -0.6, () => softCap(c), { turn: Math.PI / 2, scale: 0.92 });
          // The candle rolled off beside him, blown out, a wisp of smoke rising from the wick.
          at(c, 4, 7.4, () => {
            box(c, -2.6, -0.9, 5.2, 1.8, 0.4, K.candle); box(c, -2.6, 0.3, 5.2, 0.6, 0.2, K.candleDark);
            line(c, 'M2.6 0H3.3', '#2b2233', 0.3);
            const puff = (t % 1200) / 1200;
            c.globalAlpha = 0.7 * (1 - puff);
            oval(c, 3.6 + Math.sin(t / 200) * 0.6, -1 - puff * 4, 0.6 + puff * 0.8, 0.5 + puff * 0.6, K.smoke);
            c.globalAlpha = 1;
          }, { turn: Math.sin(t / 200) * 0.05 });
        },
      },
    },
  });
}());

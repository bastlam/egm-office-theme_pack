// Draws each declared theme as EGM Office would (decor, characters, reports) into docs/<id>.png,
// with no browser and no dependency: a small canvas stand-in fills a pixel buffer, then zlib
// writes the PNG. EGM Office's media folder: EGM_OFFICE_MEDIA or ../egm-vscode-copilot/office/media.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { deflateSync } from 'node:zlib';

const root = resolve(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const source = `${pkg.publisher}.${pkg.name}`;
const media = process.env.EGM_OFFICE_MEDIA ?? resolve(root, '..', 'egm-vscode-copilot', 'office', 'media');
const W = 320, H = 184, SCALE = 3;

/** A canvas 2D context that knows fillRect, fillStyle (#rrggbb, rgb()) and globalAlpha. */
function canvas() {
  const px = new Float64Array(W * H * 3);
  let colour = [0, 0, 0];
  const ctx = {
    globalAlpha: 1,
    set fillStyle(c) {
      const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c) ?? /^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/.exec(c);
      if (!m) throw new Error(`colour ${c}`);
      colour = c.startsWith('#') ? [1, 2, 3].map((i) => parseInt(m[i], 16)) : [1, 2, 3].map((i) => Number(m[i]));
    },
    fillRect(x, y, w, h) {
      const a = Math.max(0, Math.min(1, ctx.globalAlpha));
      const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
      const x1 = Math.min(W, Math.round(x + w)), y1 = Math.min(H, Math.round(y + h));
      for (let yy = y0; yy < y1; yy += 1) for (let xx = x0; xx < x1; xx += 1) {
        const i = (yy * W + xx) * 3;
        for (let k = 0; k < 3; k += 1) px[i + k] = px[i + k] * (1 - a) + colour[k] * a;
      }
    },
  };
  return { ctx, px };
}

/** PNG (RGB, 8 bits) of the buffer, each pixel scaled up SCALE times. */
function png(px) {
  const w = W * SCALE, h = H * SCALE;
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y += 1) {
    raw[y * (w * 3 + 1)] = 0;
    for (let x = 0; x < w; x += 1) {
      const i = (Math.floor(y / SCALE) * W + Math.floor(x / SCALE)) * 3;
      for (let k = 0; k < 3; k += 1) raw[y * (w * 3 + 1) + 1 + x * 3 + k] = Math.round(px[i + k]);
    }
  }
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc(body), body.length + 4);
    return out;
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const window = {};
for (const file of ['sprites.js', join('themes', 'kit.js')]) runInNewContext(readFileSync(join(media, file), 'utf8'), { window, Math });
window.EGMThemeSource = source;
for (const theme of pkg.egmOffice.themes) runInNewContext(readFileSync(join(root, theme.file), 'utf8'), { window, Math });
window.EGMThemeSource = undefined;
const S = window.EGMSprites;

const LENS = ['#4f8fe8', '#b35fe0', '#2fb5a3', '#e0524f', '#e0a03c', '#e86fb4', '#5bb34a', '#6f7de0'];
const DESKS = [[48, 104], [112, 104], [208, 104], [272, 104], [48, 150], [112, 150], [208, 150], [272, 150]];
const WORKING = [0, 2, 5, 7];
const t = 2400;

mkdirSync(join(root, 'docs'), { recursive: true });
const only = process.argv[2];
for (const theme of pkg.egmOffice.themes.filter((th) => !only || th.id === only)) {
  S.setTheme(`${source}/${theme.id}`);
  const D = S.decor();
  const { ctx, px } = canvas();
  const light = { color: '#f5b83d', strength: 1 };
  D.floor(ctx, W, H, 40); D.wall(ctx, W, 40, 0);
  D.aquarium(ctx, 140, 10, t);
  for (const x of [60, 120, 200, 262]) D.lamp(ctx, x, light, t);
  D.rug(ctx, 136, 52, 48, 26);
  D.plant(ctx, 4, 42); D.plant(ctx, W - 16, 42); D.plant(ctx, 4, H - 22); D.plant(ctx, W - 16, H - 22);
  D.door(ctx, 148, 174);
  D.chair(ctx, 160, 64); S.elephant(ctx, 160, 62, 'typing', t); D.desk(ctx, 160, 62, S.P.gold, true, t);
  DESKS.forEach(([x, y], i) => {
    D.chair(ctx, x, y);
    const busy = WORKING.includes(i);
    if (busy) S.goldfish(ctx, x, y - 2, LENS[i], 'down', false, true, t, 1);
    D.desk(ctx, x, y, LENS[i], busy, t);
    if (!busy) S.envelope(ctx, x - 4, y - 4, i % 3 === 0, t);
  });
  S.goldfish(ctx, 84, 128, LENS[1], 'right', true, false, t, 1);
  S.goldfish(ctx, 236, 128, LENS[3], 'left', true, false, t + 300, 1);
  S.dunce(ctx, 30, 92, 'down', false, false, t);
  S.dunceFallen(ctx, 236, 76, 'right', t);
  const file = join(root, 'docs', `${theme.id}.png`);
  writeFileSync(file, png(px));
  console.log(file);
}

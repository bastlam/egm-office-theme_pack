// Checks every theme declared in package.json against EGM Office's sprites.js and themes/kit.js,
// as EGM Office's own engine/themes.test.ts checks its rooms. EGM Office's media folder comes from
// EGM_OFFICE_MEDIA, or a checkout of egm-vscode-copilot next to this repository.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const source = `${pkg.publisher}.${pkg.name}`;
const media = process.env.EGM_OFFICE_MEDIA ?? resolve(root, '..', 'egm-vscode-copilot', 'office', 'media');
// EGM_THEME=<id> checks that theme alone (handy while writing it).
const declared = pkg.egmOffice.themes.filter((t) => !process.env.EGM_THEME || t.id === process.env.EGM_THEME);
const LENS = '#4f8fe8';

/** Loads EGM Office's sprites and kit, then this pack's themes as the panel does. */
function load() {
  const window = {};
  for (const file of ['sprites.js', join('themes', 'kit.js')]) runInNewContext(readFileSync(join(media, file), 'utf8'), { window });
  window.EGMThemeSource = source;
  for (const theme of declared) runInNewContext(readFileSync(join(root, theme.file), 'utf8'), { window });
  window.EGMThemeSource = undefined;
  return window.EGMSprites;
}

/** A canvas context that records the colours drawn. */
function recorder() {
  const colours = new Set();
  const ctx = { globalAlpha: 1, set fillStyle(c) { colours.add(c); }, fillRect() {} };
  return { ctx, colours };
}

test('EGM Office media folder found', () => {
  assert.ok(existsSync(join(media, 'sprites.js')), `set EGM_OFFICE_MEDIA (looked in ${media})`);
});

test('the declaration follows the contract (themesApi 1)', () => {
  assert.equal(pkg.egmOffice.themesApi, 1);
  assert.equal(pkg.configurationDefaults, undefined);
  assert.equal(pkg.main, undefined, 'no code: EGM Office reads the manifest');
  assert.deepEqual(pkg.extensionKind, ['workspace']);
  assert.ok(declared.length > 0);
  for (const theme of declared) {
    assert.match(theme.id, /^[a-z0-9][a-z0-9-]{0,39}$/);
    assert.ok(existsSync(join(root, theme.file)), theme.file);
    for (const lang of ['en', 'fr', 'es', 'de']) assert.ok(theme.label[lang], `${theme.id}: label ${lang}`);
  }
});

test('each theme is filed under the extension id and draws every piece', () => {
  const S = load();
  for (const { id } of declared) {
    const name = `${source}/${id}`;
    assert.equal(S.setTheme(name), name, `${id} calls S.addTheme('${id}', …)`);
    const D = S.decor();
    const { ctx, colours } = recorder();
    D.floor(ctx, 320, 184, 40); D.wall(ctx, 320, 40, 0); D.wall(ctx, 320, 40, 0.5); D.wall(ctx, 320, 40, 1);
    D.aquarium(ctx, 140, 10, 1234); D.aquarium(ctx, 140, 10, 1700);
    D.plant(ctx, 4, 42); D.door(ctx, 148, 174); D.chair(ctx, 48, 104);
    D.desk(ctx, 48, 104, LENS, true, 500); D.desk(ctx, 48, 104, LENS, false, 500); D.rug(ctx, 136, 52, 48, 26);
    D.lamp(ctx, 60, null, 0); D.lamp(ctx, 60, { color: '#b35fe0', strength: 1 }, 0);
    assert.equal(ctx.globalAlpha, 1, `${id}: the alpha is restored`);
    assert.ok(colours.has(LENS), `${id}: the desk shows the lens colour`);
    assert.match(D.night, /^#[0-9a-f]{6}$/);
    assert.ok(colours.size > 10, id);
    S.setTheme('classic');
    const office = recorder();
    S.decor().floor(office.ctx, 320, 184, 40);
    assert.notDeepEqual([...colours].sort(), [...office.colours].sort());
  }
});

test('each theme dresses the characters and keeps the lens colour', () => {
  const S = load();
  const drawn = (name) => {
    S.setTheme(name);
    const { ctx, colours } = recorder();
    for (const dir of ['down', 'up', 'left', 'right']) {
      S.elephant(ctx, 40, 40, 'idle', 1000, { dir, moving: true });
      S.goldfish(ctx, 60, 40, LENS, dir, true, false, 1000, 1);
      S.dunce(ctx, 80, 40, dir, true, false, 1000);
      S.dunceFallen(ctx, 100, 40, dir, 1000);
    }
    for (const mode of ['typing', 'sleep', 'happy']) S.elephant(ctx, 40, 40, mode, 1000);
    S.goldfish(ctx, 60, 40, LENS, 'down', false, true, 1000, 0.5);
    S.dunce(ctx, 80, 40, 'down', false, true, 1000, true);
    assert.equal(ctx.globalAlpha, 1, `${name}: the alpha is restored`);
    return colours;
  };
  const classic = drawn('classic');
  for (const { id } of declared) {
    const colours = drawn(`${source}/${id}`);
    assert.ok([...colours].some((c) => !classic.has(c)), `${id} draws a costume`);
    assert.ok(colours.has(LENS), `${id}: the Goldfish keep their lens colour`);
  }
});

test('each theme leaves a report of its own on the desks', () => {
  const S = load();
  const drawn = (name) => {
    S.setTheme(name);
    const { ctx, colours } = recorder();
    for (const read of [false, true]) for (const t of [0, 450, 2700]) S.envelope(ctx, 20, 20, read, t);
    assert.equal(ctx.globalAlpha, 1, name);
    return [...colours].sort().join();
  };
  const seen = new Set(Object.keys(S.THEMES).filter((n) => !n.startsWith(`${source}/`)).map(drawn));
  for (const { id } of declared) {
    const own = drawn(`${source}/${id}`);
    assert.ok(!seen.has(own), `${id} draws its own report`);
    seen.add(own);
  }
});

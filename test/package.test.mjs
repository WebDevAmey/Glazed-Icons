import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { glaze, search, labelFor, glazeSvg, theme, icons, optical, toOklch } from '../dist/index.js';
import { optionsFrom, renderGlazeIcon } from '../dist/element.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const top = (q, n = 1) => search(q).slice(0, n).map((h) => h.name);

test('meaning search: intent words find the right tile first', () => {
  assert.equal(top('delete')[0], 'trash');
  assert.equal(top('remove')[0], 'trash');
  assert.equal(top('settings')[0], 'settings');
  assert.equal(top('log in')[0], 'sign-in');
  assert.ok(top('money', 3).some((n) => ['wallet', 'cash', 'coin'].includes(n)));
  assert.ok(top('celebrate', 3).includes('confetti'));
});

test('meaning search: plurals, typos, misses and every word must match', () => {
  assert.equal(top('files')[0], 'file');
  assert.equal(top('deleet')[0], 'trash');
  assert.deepEqual(search('qwxz'), []);
  assert.deepEqual(search(''), []);
  assert.ok(top('cloud upload', 1)[0] === 'cloud-upload');
  assert.equal(search('delete')[0].why, 'intent');
  assert.ok(search('calm', { limit: 500 }).every((h) => ['sky', 'teal', 'cyan', 'emerald', 'blue'].includes(icons.find((i) => i.name === h.name).hue) || h.why !== 'mood'));
});

test('labels: every icon has one, reviewed ones win', () => {
  assert.equal(labelFor('trash'), 'Delete');
  assert.equal(labelFor('circle-x'), 'Cancel');
  assert.equal(labelFor('device-laptop'), 'Laptop');
  assert.ok(icons.every((i) => typeof i.label === 'string' && i.label.length > 0));
});

test('optical sizes: 32px and up unchanged, small tiles simplified, explicit options respected', () => {
  assert.equal(optical(32), null);
  assert.equal(optical(28), null);
  const fileSvg = fs.readFileSync(path.join(root, 'svg', 'rocket.svg'), 'utf8').trim();
  assert.equal(glaze('rocket'), fileSvg);
  const small = glaze('rocket', { size: 16 });
  assert.ok(!small.includes('feDropShadow'), 'no glyph shadow at 16px');
  assert.ok(small.includes('stroke-width="0.5"'), 'hairline rim at 16px');
  assert.ok(glaze('rocket', { size: 16, shadow: 0.6 }).includes('feDropShadow'), 'explicit shadow kept');
  const plain = (svg) => svg.replace(/width="\d+" height="\d+"/, '').replace(/glz-rocket-\w+/g, 'id');
  assert.equal(plain(glaze('rocket', { size: 16, optical: false })), plain(glaze('rocket', { size: 32 })));
});

test('glazeSvg: stroke icons stay stroked and are scaled into the tile', () => {
  const out = glazeSvg('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>', { hue: 'teal' });
  assert.match(out, /^<svg /);
  assert.ok(out.includes('#00d5be'), 'teal gradient');
  assert.ok(out.includes('fill="none" stroke="#fff"'), 'stroked white glyph');
  const big = glazeSvg('<svg viewBox="0 0 512 512"><path fill="#000" d="M0 0h512v512H0z"/></svg>');
  assert.ok(big.includes('scale(0.04688)'), '512 grid scaled to 24');
  assert.ok(big.includes('fill="#fff"'), 'black becomes the ink');
});

test('glazeSvg: strips scripts, handlers and external links; keeps ids unique', () => {
  const evil = '<svg viewBox="0 0 24 24"><script>alert(1)</script><path onload="alert(1)" d="M0 0"/><use href="https://x.example/a.svg#b"/><a href="javascript:alert(1)"><path d="M1 1"/></a></svg>';
  const out = glazeSvg(evil);
  assert.ok(!/script|onload|javascript|x\.example/i.test(out));
  const a = glazeSvg('<svg viewBox="0 0 24 24"><defs><linearGradient id="g"/></defs><path fill="url(#g)" d="M0 0"/></svg>');
  const b = glazeSvg('<svg viewBox="0 0 24 24"><defs><linearGradient id="g"/></defs><path fill="url(#g)" d="M1 1"/></svg>');
  const idA = a.match(/id="(custom-[^"]+-g)"/)[1];
  const idB = b.match(/id="(custom-[^"]+-g)"/)[1];
  assert.notEqual(idA, idB);
  assert.ok(a.includes(`url(#${idA})`));
  assert.throws(() => glazeSvg('not an svg'));
});

test('theme: ink by lightness, five harmony colours, modes', () => {
  assert.equal(theme('#ffe14d').options.ink, '#141414');
  assert.equal(theme('#1d4ed8').options.ink, '#ffffff');
  const t = theme('#0ea5e9');
  assert.equal(new Set(t.harmony).size, 5);
  assert.equal(t.colorFor('settings'), t.options.color, 'primary actions use the brand');
  assert.ok(t.harmony.includes(t.colorFor('rocket')));
  assert.equal(t.colorFor('rocket'), theme('#0ea5e9').colorFor('rocket'), 'stable per icon');
  const mono = theme('#0ea5e9', { mode: 'mono' });
  assert.ok(icons.every((i) => mono.colorFor(i.name) === mono.options.color));
  assert.match(t.css, /--glaze-brand: #[0-9a-f]{6};/);
  const [L] = toOklch('#ffffff');
  assert.ok(Math.abs(L - 1) < 0.001);
  assert.ok(glaze('rocket', { ...t.options }).startsWith('<svg'));
});

test('element: attributes become options and render', () => {
  const attrs = { name: 'rocket', size: '40', 'rim-style': 'gold', radius: '12', gloss: 'x' };
  const get = (a) => attrs[a] ?? null;
  assert.deepEqual(optionsFrom(get), { size: 40, rimStyle: 'gold', radius: 12 });
  assert.equal(renderGlazeIcon(get), glaze('rocket', { size: 40, rimStyle: 'gold', radius: 12 }));
  assert.equal(renderGlazeIcon((a) => (a === 'name' ? 'nope' : null)), '');
});

test('idPrefix: two copies of one tile share no ids, and the default output is unchanged', () => {
  const ids = (svg) => [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  const a = glaze('rocket', { idPrefix: 'a' }), b = glaze('rocket', { idPrefix: ':b"<' });
  assert.ok(ids(a).length > 2);
  assert.equal(ids(a).filter((i) => ids(b).includes(i)).length, 0);
  assert.ok(ids(b).every((i) => /^[\w-]+$/.test(i)), 'unsafe characters are dropped');
  for (const [, ref] of a.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids(a).includes(ref), ref);
  assert.equal(a.replaceAll('a-glz-', 'glz-'), glaze('rocket'));
});

test('straight-line glyphs keep a full-tile shadow area, so the filter cannot hide them', () => {
  const area = /<filter[^>]*filterUnits="userSpaceOnUse"/;
  for (const n of ['minus', 'exclamation-mark', 'separator', 'antenna-bars-1']) assert.match(glaze(n), area, n);
  assert.match(glazeSvg('<svg viewBox="0 0 24 24" fill="none" stroke="#000"><path d="M12 4v16"/></svg>'), area);
  assert.doesNotMatch(glaze('rocket'), area);
});

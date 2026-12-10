import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { glaze, icons } from '../dist/index.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const smallDir = path.join(root, 'src', 'glyphs', 'small');
const swapped = fs.readdirSync(smallDir).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));

test('small glyphs: every file names a stroke icon and ships in the data', () => {
  assert.ok(swapped.length > 0);
  for (const n of swapped) {
    const ic = icons.find((i) => i.name === n);
    assert.ok(ic, `unknown icon ${n}`);
    assert.equal(ic.style, 'stroke');
    assert.equal(typeof ic.small, 'string');
  }
});

test('small glyphs: used below 20px on a 16 grid with a matching line weight', () => {
  for (const n of swapped) {
    const ic = icons.find((i) => i.name === n);
    const s16 = glaze(n, { size: 16 });
    assert.ok(s16.includes(ic.small), `${n} uses its small glyph at 16px`);
    assert.ok(!s16.includes(ic.body), `${n} drops the full glyph at 16px`);
    assert.ok(s16.includes(`scale(${(20 / 16).toFixed(4)})`), `${n} scales the 16 grid`);
    assert.ok(s16.includes('stroke-width="1.6"'), `${n} keeps 2.4 on the 24 grid = 1.6 on the 16 grid`);
    assert.ok(glaze(n, { size: 18 }).includes(ic.small));
    assert.ok(glaze(n, { size: 20 }).includes(ic.body), `${n} uses the full glyph from 20px`);
    assert.ok(glaze(n, { size: 16, optical: false }).includes(ic.body), 'optical: false keeps the full glyph');
  }
});

test('small glyphs: 32px and default output stay byte-identical', () => {
  for (const n of swapped) {
    const file = fs.readFileSync(path.join(root, 'svg', `${n}.svg`), 'utf8').trim();
    assert.equal(glaze(n), file);
    assert.equal(glaze(n, { size: 32 }), file);
    assert.ok(!glaze(n, { size: 48 }).includes(icons.find((i) => i.name === n).small));
  }
});

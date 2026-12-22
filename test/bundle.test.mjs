// One icon must cost one icon. Bundles a single import with esbuild and fails if the rest of the
// set comes along, which is how the package once shipped 640 KB for one tile.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { icons, glaze, tile } from '../dist/index.js';
import { iconNames, loadIcon } from '../dist/dynamic.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, 'dist', f), 'utf8');
const LIMIT = 16 * 1024;
const trash = icons.find((i) => i.name === 'trash').body;

async function bundle(contents, extra = {}) {
  const r = await build({
    stdin: { contents, resolveDir: path.join(root, 'test') }, bundle: true, minify: true, format: 'esm', write: false, outdir: 'out',
    external: ['react', 'vue', 'solid-js', '@solidjs/web'], ...extra,
  });
  return r.outputFiles;
}

for (const target of ['react', 'vue', 'solid']) {
  test(`${target}: importing one icon bundles one icon`, async () => {
    const [{ text }] = await bundle(`import { RocketIcon } from 'glaze-icons/${target}'; console.log(RocketIcon);`);
    assert.ok(text.length < LIMIT, `${text.length} bytes`);
    assert.ok(!text.includes(trash), 'no other glyph comes along');
  });
}

test('plain JS: glaze-icons/icons/<name> with glaze-icons/tile stays small', async () => {
  const [{ text }] = await bundle(`import rocket from 'glaze-icons/icons/rocket'; import { tile } from 'glaze-icons/tile'; console.log(tile(rocket));`);
  assert.ok(text.length < LIMIT, `${text.length} bytes`);
});

test('dynamic: each icon is its own chunk, and unknown names resolve to null', async () => {
  assert.equal(iconNames.length, icons.length);
  const icon = await loadIcon('rocket');
  assert.equal(tile(icon, { size: 40 }), glaze('rocket', { size: 40 }));
  assert.equal(await loadIcon('nope'), null);
  assert.equal(await loadIcon('constructor'), null);
  assert.match(read('dynamic.js'), /'rocket': \(\) => import\('\.\/icons\/rocket\.js'\)/);
});

test('react: server components can render tiles; hooks live behind use client', () => {
  for (const f of ['react.js', 'react-base.js', 'react-tile.js']) assert.doesNotMatch(read(f), /\buse(State|Effect|Ref|LayoutEffect)\b/, f);
  for (const f of ['react-auto.js', 'react-morph.js', 'react-dynamic.js']) assert.match(read(f), /^'use client';/, f);
});

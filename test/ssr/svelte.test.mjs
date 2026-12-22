// Svelte ships as .svelte source, so this test does what an app's bundler does: compiles the
// components with the installed svelte/compiler (server mode) and renders them with svelte/server.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineIcon } from '../../dist/tile.js';
import { load, checkMarkup, PROPS } from './helpers.mjs';

const mods = await load('svelte/compiler', 'svelte/server');
const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'dist', 'svelte');

async function compileAll(compile, names) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'glaze-svelte-'));
  for (const n of names) {
    const { js, warnings } = compile(fs.readFileSync(path.join(src, `${n}.svelte`), 'utf8'), { generate: 'server', filename: `${n}.svelte` });
    assert.deepEqual(warnings.map((w) => w.code), [], `${n}.svelte compiles without warnings`);
    const code = js.code
      .replace(/from ['"](svelte[^'"]*)['"]/g, (_, s) => `from '${import.meta.resolve(s)}'`)
      .replace(/from ['"]\.\.\/([\w/-]+\.js)['"]/g, (_, f) => `from '${pathToFileURL(path.join(src, '..', f))}'`)
      .replace(/from ['"]\.\/(\w+)\.svelte['"]/g, "from './$1.js'");
    fs.writeFileSync(path.join(dir, `${n}.js`), code);
  }
  return dir;
}

test('svelte: RocketIcon server-renders the glaze() tile', { skip: !mods && 'svelte not installed' }, async () => {
  const [{ compile }, { render }] = mods;
  const dir = await compileAll(compile, ['Tile', 'GlazeIcon', 'RocketIcon', 'TrashIcon']);
  const { default: RocketIcon } = await import(pathToFileURL(path.join(dir, 'RocketIcon.js')));
  const { default: TrashIcon } = await import(pathToFileURL(path.join(dir, 'TrashIcon.js')));
  const strip = (html) => html.replace(/<!--[^>]*-->/g, '');
  const html = strip(render(RocketIcon, { props: { ...PROPS, class: 'brand' } }).body);
  checkMarkup(html);
  assert.match(html, /class="brand"/);
  const plain = strip(render(TrashIcon, { props: {} }).body);
  assert.match(plain, /aria-hidden="true"/);
  assert.match(plain, /width:32px/);
  const { default: GlazeIcon } = await import(pathToFileURL(path.join(dir, 'GlazeIcon.js')));
  checkMarkup(strip(render(GlazeIcon, { props: { ...PROPS, name: 'rocket' } }).body));
  assert.equal(strip(render(GlazeIcon, { props: { name: 'nope' } }).body).trim(), '');
  const { default: GlazeTile } = await import(pathToFileURL(path.join(dir, 'Tile.js')));
  assert.match(render(GlazeTile, { props: { icon: defineIcon('acme', '<svg viewBox="0 0 24 24"><path d="M2 2h20v20z"/></svg>', { hue: 'teal' }), cssVars: true } }).body, /glz-acme-[\s\S]*--glaze-from[\s\S]*M2 2h20v20z/);
  const index = fs.readFileSync(path.join(src, 'index.js'), 'utf8');
  assert.match(index, /export \{ default as RocketIcon \} from '\.\/RocketIcon\.svelte';/);
});

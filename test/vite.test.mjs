import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import glazeIcons, { optionsFromQuery } from '../dist/vite.js';
import { glazeSvg } from '../dist/index.js';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'glaze-vite-'));
const file = path.join(dir, 'logo.svg');
const SRC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>';
fs.writeFileSync(file, SRC);
const evalDefault = (code) => JSON.parse(code.match(/^export default (".*");$/m)[1]);

test('vite: ?glaze&hue=blue loads the tile SVG as the default export', async () => {
  const plugin = glazeIcons();
  assert.equal(plugin.name, 'glaze-icons');
  assert.equal(plugin.enforce, 'pre');
  const code = await plugin.load.call({ addWatchFile() {} }, `${file}?glaze&hue=blue`);
  const svg = evalDefault(code);
  assert.equal(svg, glazeSvg(SRC, { hue: 'blue', name: 'logo' }));
  assert.match(svg, /^<svg /);
  assert.ok(svg.includes('stroke="#fff"'));
});

test('vite: ids without ?glaze are left to vite', async () => {
  const plugin = glazeIcons();
  assert.equal(await plugin.load(file), null);
  assert.equal(await plugin.load(`${file}?raw`), null);
  assert.equal(await plugin.load(`${file}?url&glazed`), null);
});

test('vite: query options are typed, plugin defaults apply underneath', async () => {
  assert.deepEqual(optionsFromQuery('glaze&size=48&radius=round&gloss=0.2&color=0ea5e9&rimStyle=gold&optical=false&keepColors'), {
    size: 48, radius: 'round', gloss: 0.2, color: '#0ea5e9', rimStyle: 'gold', optical: false, keepColors: true,
  });
  assert.deepEqual(optionsFromQuery('glaze&radius=6&ink=%23141414'), { radius: 6, ink: '#141414' });
  const plugin = glazeIcons({ hue: 'teal', size: 64 });
  const svg = evalDefault(await plugin.load(`${file}?glaze`));
  assert.ok(svg.includes('#00d5be'), 'teal default');
  assert.ok(svg.includes('width="64"'));
  const over = evalDefault(await plugin.load(`${file}?glaze&hue=rose`));
  assert.ok(!over.includes('#00d5be'), 'query beats plugin default');
});

test('vite: &react returns a component module', async () => {
  const code = await glazeIcons().load(`${file}?glaze&hue=blue&react`);
  assert.match(code, /from 'react'/);
  assert.match(code, /export default /);
  assert.match(code, /dangerouslySetInnerHTML/);
  assert.ok(code.includes('width=\\"100%\\"'), 'fluid svg inside the component');
});

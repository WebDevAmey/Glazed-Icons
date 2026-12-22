import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { icons } from '../dist/index.js';

const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('the readme and package.json give the real icon counts', () => {
  const total = icons.length.toLocaleString('en');
  const readme = read('README.md');
  assert.ok(readme.includes(`${total} glossy app-tile icons`), `README should say ${total}`);
  assert.ok(JSON.parse(read('package.json')).description.startsWith(total), `package.json should say ${total}`);
  const listed = [...readme.split('## Categories')[1].split('\n## ')[0].matchAll(/^- (.+): (\d+)$/gm)].map((m) => [m[1], +m[2]]);
  const real = {};
  for (const i of icons) real[i.category] = (real[i.category] ?? 0) + 1;
  assert.deepEqual(Object.fromEntries(listed), real);
});

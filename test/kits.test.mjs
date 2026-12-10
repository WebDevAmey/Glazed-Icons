import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { kits, kit } from '../dist/kits.js';
import { icons, glaze } from '../dist/index.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('kits: six kits, each with a name, a description and real icons', () => {
  assert.equal(kits.length, 6);
  const names = new Set(icons.map((i) => i.name));
  for (const k of kits) {
    assert.ok(k.id && k.name && k.description);
    assert.ok(k.icons.length > 0);
    for (const n of k.icons) assert.ok(names.has(n), `${k.id}: ${n}`);
    assert.doesNotThrow(() => k.icons.map((n) => glaze(n)));
  }
});

test('kits: looked up by id', () => {
  assert.equal(kit('settings').name, 'Settings');
  assert.ok(kit('settings').icons.includes('bell'));
  assert.equal(kit('nope'), undefined);
});

test('kits: exported as glaze-icons/kits', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.exports['./kits'].default, './dist/kits.js');
  assert.ok(fs.existsSync(path.join(root, 'dist', 'kits.d.ts')));
});

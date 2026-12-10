import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const run = (...a) => execFileSync(process.execPath, [path.join(root, 'scripts', 'coverage.mjs'), ...a]).toString();

test('coverage: every surface is listed with a percentage and its missing names', () => {
  const rows = JSON.parse(run('--json'));
  assert.ok(rows.length >= 17, 'all surfaces parsed');
  const names = new Set(JSON.parse(fs.readFileSync(path.join(root, 'src', 'data.json'), 'utf8')).icons.map((i) => i.name));
  for (const r of rows) {
    assert.equal(r.covered + r.missing.length, r.total);
    assert.equal(r.percent, Math.round((r.covered / r.total) * 100));
    for (const m of r.missing) assert.ok(!names.has(m), `${m} is listed missing but exists`);
  }
  assert.equal(rows.find((r) => r.surface === 'Settings').percent, 100);
  assert.equal(rows.find((r) => r.surface === 'Auth').percent, 100);
});

test('coverage: a name filter narrows the report', () => {
  const rows = JSON.parse(run('auth', '--json'));
  assert.deepEqual(rows.map((r) => r.surface), ['Auth']);
});

test('catalog: new categories carry at least four tags per icon', () => {
  const fresh = new Set(['Settings', 'Auth', 'Finance', 'Travel', 'Health', 'Education', 'Weather', 'Food', 'Sports', 'Accessibility']);
  const icons = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data.json'), 'utf8')).icons;
  for (const ic of icons.filter((i) => fresh.has(i.category))) assert.ok(ic.tags.length >= 4, `${ic.name} has ${ic.tags.length} tags`);
});

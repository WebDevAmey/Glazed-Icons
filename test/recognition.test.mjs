import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { icons } from '../dist/index.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const results = JSON.parse(fs.readFileSync(path.join(root, 'research', 'recognition', 'results.json'), 'utf8'));

test('recognition results: an array of well-formed entries for known icons', () => {
  assert.ok(Array.isArray(results));
  const known = new Set(icons.map((i) => i.name));
  for (const r of results) {
    assert.ok(known.has(r.name), `unknown icon ${r.name}`);
    assert.ok(Number.isInteger(r.score) && r.score >= 0 && r.score <= 100, `${r.name}: score`);
    assert.ok(Number.isInteger(r.n) && r.n >= 1, `${r.name}: n`);
    assert.match(r.date, /^\d{4}-\d{2}-\d{2}$/, `${r.name}: date`);
    if (r.picked !== undefined) assert.ok(Number.isInteger(r.picked) && r.picked >= 0 && r.picked <= 100);
  }
});

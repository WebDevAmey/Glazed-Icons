import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isoWeek, topRequests, renderDrop, nextMinor } from '../scripts/drop.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const fixture = path.join(root, 'test', 'fixtures', 'requests.json');
const issues = JSON.parse(fs.readFileSync(fixture, 'utf8'));

test('drop: iso week numbers, including the year edges', () => {
  assert.equal(isoWeek(new Date('2026-12-10T12:00:00Z')), '2026-50');
  assert.equal(isoWeek(new Date('2026-01-01T12:00:00Z')), '2026-01');
  assert.equal(isoWeek(new Date('2027-01-01T12:00:00Z')), '2026-53');
  assert.equal(isoWeek(new Date('2024-12-30T12:00:00Z')), '2025-01');
});

test('drop: top requests skip pull requests and closed issues, sort by votes then age', () => {
  const top = topRequests(issues, 10);
  assert.deepEqual(top.map((r) => r.number), [2, 1, 3, 6]);
  assert.deepEqual(top[0], { number: 2, name: 'oven', use: 'recipe app', example: 'https://example.com/oven', votes: 9, url: 'https://github.com/WebDevAmey/Glazed-Icons/issues/2' });
  assert.equal(top[2].name, 'passkey', 'falls back to the title without the prefix');
  assert.equal(topRequests(issues, 2).length, 2);
});

test('drop: next minor version per drop', () => {
  assert.equal(nextMinor('0.2.0'), '0.3.0');
  assert.equal(nextMinor('1.4.7'), '1.5.0');
});

test('drop: renders a checklist the drawer can work through', () => {
  const md = renderDrop(topRequests(issues, 10), { week: '2026-50', version: '0.3.0' });
  assert.match(md, /^# Drop 2026-50 \(target 0\.3\.0\)/);
  assert.match(md, /- \[ \] \*\*oven\*\* · 9 votes · \[#2\]\(https:\/\/github\.com\/WebDevAmey\/Glazed-Icons\/issues\/2\)/);
  assert.match(md, /recipe app/);
  assert.match(md, /\\\[ \\\] tricky \\\| name/, 'markdown in names is escaped');
  assert.match(md, /1 vote ·/);
  assert.ok(!md.includes('Make the docs darker'));
  assert.ok(!md.includes('robot vacuum'));
  const empty = renderDrop([], { week: '2026-50', version: '0.3.0' });
  assert.match(empty, /No open requests/);
});

test('drop: cli writes drops/YYYY-WW.md from a file, offline', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'glaze-drop-'));
  const log = execFileSync(process.execPath, [path.join(root, 'scripts', 'drop.mjs'), '--from', fixture, '--out', out, '--week', '2026-50'], { encoding: 'utf8' });
  const file = path.join(out, '2026-50.md');
  assert.ok(fs.existsSync(file), log);
  const md = fs.readFileSync(file, 'utf8');
  const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.ok(md.includes(`target ${nextMinor(version)}`), 'the next minor after the current version');
  assert.equal((md.match(/^- \[ \]/gm) || []).length, 4 + 3, 'four requests plus the release steps');
});

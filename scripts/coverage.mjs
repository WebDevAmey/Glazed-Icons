#!/usr/bin/env node
// Prints how much of each product surface in research/surfaces.md the catalog covers.
//
//   node scripts/coverage.mjs            one row per surface, missing names listed
//   node scripts/coverage.mjs settings   only surfaces whose name contains "settings"
//   node scripts/coverage.mjs --json     machine-readable
//
// Reads src/data.json, so run `python3 scripts/extract.py` first after editing the catalog.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const names = new Set(JSON.parse(fs.readFileSync(path.join(root, 'src', 'data.json'), 'utf8')).icons.map((i) => i.name));

/** Parses `## Surface` headings and their `Icons:` lines into [{ surface, needs: [['a','b'], ...] }]. */
export function parseSurfaces(md) {
  const out = [];
  let cur = null;
  for (const line of md.split('\n')) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) { cur = { surface: h[1], needs: [] }; out.push(cur); continue; }
    const m = line.match(/^Icons:\s*(.+)$/);
    if (m && cur) cur.needs.push(...m[1].split(',').map((s) => s.trim()).filter(Boolean).map((s) => s.split('/')));
  }
  return out.filter((s) => s.needs.length);
}

const args = process.argv.slice(2);
const json = args.includes('--json');
const filter = args.find((a) => !a.startsWith('--'))?.toLowerCase();
const surfaces = parseSurfaces(fs.readFileSync(path.join(root, 'research', 'surfaces.md'), 'utf8'))
  .filter((s) => !filter || s.surface.toLowerCase().includes(filter));

const rows = surfaces.map(({ surface, needs }) => {
  const missing = needs.filter((alts) => !alts.some((n) => names.has(n))).map((alts) => alts[0]);
  const covered = needs.length - missing.length;
  return { surface, covered, total: needs.length, percent: Math.round((covered / needs.length) * 100), missing };
});

if (json) {
  console.log(JSON.stringify(rows, null, 2));
} else {
  const w = Math.max(...rows.map((r) => r.surface.length), 7);
  for (const r of rows) {
    const bar = '#'.repeat(Math.round(r.percent / 5)).padEnd(20, '.');
    console.log(`${r.surface.padEnd(w)}  ${bar}  ${String(r.percent).padStart(3)}%  ${r.covered}/${r.total}${r.missing.length ? '  missing: ' + r.missing.join(', ') : ''}`);
  }
  const need = rows.reduce((a, r) => a + r.total, 0), have = rows.reduce((a, r) => a + r.covered, 0);
  console.log(`\n${names.size} icons in the catalog; ${have}/${need} surface needs covered (${Math.round((have / need) * 100)}%).`);
}

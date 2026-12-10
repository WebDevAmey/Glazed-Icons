// Search coverage audit: runs search() on common words people type when looking for an icon
// (research/search-words.txt, one per line) and lists the words that find nothing.
// Exits 1 when more than 5% miss. Needs a fresh `npm run build` (reads dist/).
//
//   node scripts/search-audit.mjs          misses and the miss rate
//   node scripts/search-audit.mjs --top    also the first hit for every word

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIMIT = 0.05;

export function readWords(file = path.join(root, 'research', 'search-words.txt')) {
  return fs.readFileSync(file, 'utf8').split('\n').map((l) => l.trim().toLowerCase()).filter((l) => l && !l.startsWith('#'));
}

/** Returns { words, misses, rate } for the given search function. */
export function audit(search, words = readWords()) {
  const misses = words.filter((w) => search(w, { limit: 1 }).length === 0);
  return { words, misses, rate: misses.length / words.length };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { search } = await import(path.join(root, 'dist', 'index.js'));
  const { words, misses, rate } = audit(search);
  if (process.argv.includes('--top')) for (const w of words) console.log(`${w.padEnd(16)} ${search(w, { limit: 1 })[0]?.name ?? '-'}`);
  if (misses.length) console.log(`no hit (${misses.length}):\n  ${misses.join('\n  ')}`);
  const pct = (rate * 100).toFixed(1);
  console.log(`${words.length} words, ${misses.length} misses, ${pct}% (limit ${LIMIT * 100}%)`);
  process.exit(rate > LIMIT ? 1 : 0);
}

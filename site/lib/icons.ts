// The full icon set and its search. Large: client components should load it with import() on demand.
import data from './generated/data.json';
import { makeSearch } from './generated/meaning.mjs';
import synonyms from './generated/synonyms.json';
import aliases from './generated/aliases.json';
import type { Icon } from './tile';

export * from './tile';
export const ICONS = data as Icon[];
export { aliases };
const byName = new Map(ICONS.map((i) => [i.name, i]));
export const getIcon = (name: string) => byName.get(name);
export const icon = (name: string) => byName.get(name)!;

/** Search: name beats tag beats colour or category. Every word must match something. */
const meaning = makeSearch(ICONS, { ...synonyms, aliases });

/** Meaning search, shared with the package: "delete" finds Trash, "money" finds Wallet. */
export function search(list: Icon[], q: string): Icon[] {
  if (!q.trim()) return list;
  const allowed = list === ICONS ? null : new Set(list.map((i) => i.name));
  return meaning(q, { limit: 400 })
    .filter((h) => !allowed || allowed.has(h.name))
    .map((h) => byName.get(h.name)!);
}

/** Why a search matched, for showing under a result: "matches delete". */
export function matchReason(name: string, q: string): string | null {
  const hit = meaning(q, { limit: 400 }).find((h) => h.name === name);
  return hit && hit.why !== 'name' && hit.via ? `matches “${hit.via}”` : null;
}

/** Raw meaning-search hits with their reason, e.g. to skip typo-only guesses. */
export const searchHits = (q: string, limit = 8) => meaning(q, { limit }) as { name: string; score: number; why: string; via?: string }[];
// --- plan 05: recommended visible labels, same rule as the package's labelFor() ---
import reviewedLabels from './generated/labels.json';
const LABEL_DROP = new Set(['device', 'player', 'circle']);
/** labelFor('trash') -> 'Delete'; otherwise the name in sentence case without filler words. */
export function labelFor(name: string): string {
  const own = (reviewedLabels as Record<string, string>)[name];
  if (own) return own;
  const w = name.split('-').filter((p) => !LABEL_DROP.has(p));
  const s = (w.length ? w : name.split('-')).join(' ');
  return s[0].toUpperCase() + s.slice(1);
}
import recognitionResults from './generated/recognition.json';
export interface Recognition { name: string; score: number; n: number; date: string; picked?: number; size?: number; panel?: string }
/** Fewer people than this and the page shows nothing. */
export const RECOGNITION_MIN_N = 20;
/** The latest real recognition result for an icon (research/recognition/results.json), or null. Never estimated. */
export function recognitionFor(name: string): Recognition | null {
  const hits = (recognitionResults as Recognition[]).filter((r) => r.name === name && r.n >= RECOGNITION_MIN_N);
  return hits.sort((a, b) => b.date.localeCompare(a.date))[0] ?? null;
}
/** Sizes the icon page shows side by side, to show optical sizing at work. */
export const STRIP_SIZES = [16, 20, 24, 32, 48, 64];

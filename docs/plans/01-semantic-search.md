# 01 · Search that understands meaning

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first. Work phase by phase; each
> phase ends with a commit and its acceptance checks passing.

**Goal:** a person types what they *mean* ("delete", "money", "log out", "slow", "a party") and
gets the right tile first, in the package, on the site and in the CLI.

**Novelty:** most libraries match the drawing's name. Glazed matches three layers: the drawing
(tags), the job (intents like *remove*, *pay*, *celebrate*) and the mood (*calm*, *urgent*,
*playful*, from hue and collection). Every result says *why* it matched, so search teaches the set.

**Status:** Phase 1 built (`src/meaning.mjs`, `src/synonyms.json`, `search()` export, tests). Phase 2 built except the `/requests` link, which waits for plan 08. Phase 3 built (coverage audit, 4.8% misses). Phases 4 and 5 not started.

**Owns:** `src/meaning.mjs`, `src/synonyms.json`, `test/search.test.mjs`,
`site/lib/icons.ts` (`search` only), `site/components/SearchPalette.tsx`.

## Interfaces

```ts
// dist/index.d.ts
export interface SearchHit { name: GlazeIconName; score: number; why: 'name' | 'tag' | 'intent' | 'mood' | 'fuzzy'; via?: string }
export declare function search(query: string, opts?: { limit?: number; category?: string }): SearchHit[];
```

Scoring, highest first: exact name 100 · name prefix 80 · intent word 70 · tag exact 60 ·
category 40 · mood 30 · fuzzy (one edit away, words of 4+ letters) 20. Multi-word queries add the
scores of each word; an icon must match every word to rank above single-word matches.

## Phase 1 · Intent table and ranked search (package) ✅

- [x] `src/synonyms.json`: `{ intents: { word: [iconName...] }, moods: { word: [hue...] } }`,
  150+ intent words covering CRUD (add, create, new, remove, delete, erase, edit, change, save,
  undo), money, auth, status, people, time, files, media, navigation, weather, food, celebration.
- [x] `src/meaning.mjs`: `makeSearch(icons, table)` returns `search(query, opts)`; normalises
  case, strips plurals (`-s`, `-es`, `-ies`), splits on space, hyphen and underscore.
- [x] `scripts/build.mjs` inlines the table and exports `search` from `dist/index.js`.
- [x] `test/search.test.mjs`: `delete → trash` first, `money → wallet|cash|coin` in top 3,
  `log in → key` first (spaced words are also tried joined), `xyz → []`, `deleet` fuzzy finds `trash`.

**Accept:** `npm test` passes; `search('delete')[0].name === 'trash'`.

## Phase 2 · Site search on the same engine ✅

- [x] `site/scripts/sync.mjs`: also copy `src/meaning.mjs` and `src/synonyms.json` into
  `site/lib/generated/`.
- [x] `site/lib/icons.ts`: replace the local `search(list, q)` with one built on `makeSearch`,
  keeping its signature `search(list: Icon[], q: string): Icon[]` so callers do not change.
- [x] `SearchPalette.tsx`: under each result show the `why` in muted text
  ("matches *delete*"). No animation on open or close: ⌘K is a 100+/day action (animate skill).
- [x] Empty state (GitHub issue link for now): "No tile for “{q}” yet. Ask for it" linking to `/requests?q=` (plan 08). Until
  08 ships, link to a prefilled GitHub issue.

**Accept:** typing "remove" in ⌘K lists Trash first with "matches remove"; build passes.

## Phase 3 · Coverage audit ✅

- [x] Script `scripts/search-audit.mjs` (`npm run search:audit`): for each of 771 common English UI
  verbs and nouns (list kept in `research/search-words.txt`), run `search` and print the words
  with no hit; exits 1 over 5%. `--top` prints the first hit for every word.
- [x] Each miss became either an intent entry in `src/synonyms.json` or an icon request in
  `research/search-gaps.md` (for plans 08 and 03). Top hits for key words checked by eye;
  `stem` no longer reads "news" as "new".
- [x] Target: under 5% of the list returns nothing (now 37 of 771, 4.8%), guarded by
  `test/search.test.mjs`.

## Phase 4 · Embeddings, offline (stretch) · not started

- [ ] At build time, embed every icon's `name + tags + label + intents` with a small open model
  (e.g. `all-MiniLM-L6-v2` via `@xenova/transformers` as a dev dependency) and ship the vectors
  quantised to int8 in `dist/vectors.bin` (342 × 384 bytes ≈ 130 KB), loaded only by
  `glaze-icons/semantic`.
- [ ] `semanticSearch(query)` embeds the query in the browser with the same model, lazily.
- [ ] Keep the plain `search()` as the default: zero downloads, instant.

## Phase 5 · Sketch search (frontier) · not started

- [ ] On the site, a small canvas in ⌘K: draw a shape, get tiles. Rasterise every glyph at 28 px
  once at build time, compare by a 7×7 Hu-moment or downsampled-bitmap distance; no server.
- [ ] Ship only if the top-5 hit rate on 50 hand-drawn test sketches is over 60%.

## Skills to use

- `mattpocock-skills:tdd` for phases 1 and 3.
- `emil-design-eng` for the palette: no open animation, instant results, keyboard first.

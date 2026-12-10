# 03 · Coverage and brand tiles

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first.

**Goal:** enough icons that a whole product can use only Glazed: 1,000+ general icons, a tech and
brand set, and the underserved categories nobody draws well (empty states, onboarding, success).

**Novelty:** coverage is grown *by job*, not alphabetically. Each drop fills one product surface
completely (every icon a settings page needs, every icon an empty state needs), so a team never
hits a gap mid-screen. Brand tiles are redrawn as glazed tiles in the brand's own colour, under
each brand's rules.

**Owns:** `src/catalog.py`, `src/glyphs/**`, `src/brands/**`, `scripts/extract.py`,
`scripts/coverage.mjs`.

## Phase 1 · Coverage map ✅

- [x] `research/surfaces.md`: list the icons each surface needs. Surfaces: settings, auth,
  onboarding, empty states, success and error, feature grid (SaaS), app launcher, docs sidebar,
  e-commerce, dashboards, editors, chat, maps, health, finance, education, travel.
- [x] `scripts/coverage.mjs`: reads the surface lists and the catalog, prints % covered per
  surface. Target per drop: one surface to 100%.

## Phase 2 · General icons to 1,000 ✅

- [x] Add Tabler glyphs to `src/catalog.py` surface by surface, 60 to 100 per drop, with tags and
  a hue that follows the existing colour logic (actions blue, danger red, money green, time amber).
- [x] Every new line gets at least 4 tags and, where useful, intent words in `src/synonyms.json`
  (coordinate with plan 01; only add, never rename).
- [x] New categories: Settings, Auth, Commerce+, Travel, Health, Education, Weather, Food,
  Sports, Accessibility. (Commerce+ grew the existing Commerce category; Finance was added as
  its own category.)

Status: 1,008 icons in 29 categories; all 23 surfaces in `research/surfaces.md` at 100%.

## Phase 3 · Brand and tech tiles

- [x] `src/brands/LICENSES.md`: for each candidate (GitHub, GitLab, Figma, Slack, Discord, Notion,
  Linear, Vercel, Stripe, npm, Docker, Kubernetes, React, Vue, Svelte, TypeScript, Python, Rust,
  Go, Node, Tailwind, Postgres, Redis, AWS, Google Cloud, Azure, OpenAI, Anthropic, X, YouTube,
  LinkedIn, Instagram), link its brand guideline and record: allowed / allowed with rules / not
  allowed. Ship only the first two.

Status: research done, brand tiles **blocked pending review**. No brand's guidelines were found
to clearly allow a recoloured mark in a glossy tile (GitHub, Figma, Discord, npm, PostgreSQL
forbid it; Rust is closest under CC-BY with disclosure). See `src/brands/LICENSES.md`.
- [ ] Glyphs from Simple Icons (CC0) where the brand allows; the tile fill is the brand colour via
  `color`, never a Tailwind hue; `category: 'Brands'`.
- [ ] Separate entry point `glaze-icons/brands` so the main bundle stays brand-free.
- [ ] README section: "Brand tiles follow each brand's guidelines. Check them before use in ads."

## Phase 4 · Original collections

Own glyphs keep the Glazed identity (like Abstract and Blossom).

- [ ] **Moments**: 40 empty-state and success glyphs drawn for Glazed in `scripts/moments.py`
  (empty inbox, no results, all done, first project, offline, saved, sent, upgraded). Larger
  glyph (22) with two-tone ink, built for 64–128 px.
- [ ] **Signals**: 30 status glyphs designed to read at 16 px first (plan 05), drawn on a 16 grid.

## Acceptance per drop

- `python3 scripts/extract.py && npm run build && npm test` pass.
- `node scripts/coverage.mjs` shows the target surface at 100%.
- README counts and `package.json` description updated.

## Skills to use

- `design-skills:design-systems` for naming and categories; `impeccable` for the Moments style.

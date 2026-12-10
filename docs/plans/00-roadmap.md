# Glazed Icons: the roadmap

> **For agentic workers:** each numbered plan in this folder is a separate workstream. Pick one,
> read this file first for the shared rules, then work through that plan's phases in order with
> superpowers:executing-plans or superpowers:subagent-driven-development. Steps use `- [ ]` checkboxes.

**Goal:** make Glazed the icon library people use for whole projects, not one more pack. It should
find the right icon from a vague word, cover anything (by glazing other people's glyphs), look right
at 16 px and at 128 px, take on a brand from one colour, and install one icon at a time.

**The idea that runs through everything:** other libraries ship *drawings*. Glazed ships a
*recipe* (tile, gloss, rim, glyph) that can be applied to any drawing at any size in any colour.
Every workstream below grows the recipe, not just the drawing count. Nothing here is copied from
another library: Lucide, Phosphor and others are sources of glyph *shapes* (licence permitting),
never of their site, API or look.

## Where things stand (December 2026)

| Area | Today |
| --- | --- |
| Icons | 1,008 in 29 categories (Tabler glyphs, 60 own Abstract, 68 own Blossom) |
| Package | `glaze-icons`: plain JS `glaze()`, React components, SVG files, `icons.json` |
| Tile options | size, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, title |
| Site | Next.js 16 static export in `site/`, icon pages, studio, ⌘K search |
| Build | `src/catalog.py` → `scripts/extract.py` → `src/data.json` → `scripts/build.mjs` → `dist/`, `svg/` |

## The workstreams

Each plan owns its files. Two plans never edit the same file in the same phase; where they meet,
the meeting point is a contract in the table below, owned by one plan.

| # | Plan | What people get | Owns |
| --- | --- | --- | --- |
| 01 | [Search that understands meaning](01-semantic-search.md) | "delete" finds the bin; "money" finds the wallet | `src/meaning.mjs`, `src/synonyms.json`, site search |
| 02 | [Glaze any icon](02-glaze-any-icon.md) | Paste any SVG or pick a Lucide glyph, get a Glazed tile | `src/glaze-any.mjs`, site `/glaze` page |
| 03 | [Coverage and brand tiles](03-coverage-and-brands.md) | 1,000+ icons, tech brand tiles, empty-state set | `src/catalog.py`, `src/glyphs/*`, `src/brands/*` |
| 04 | [Every framework, one icon at a time](04-frameworks-and-cli.md) | Vue, Svelte, web component, `npx glaze-icons add` | `scripts/build.mjs` targets, `bin/`, `src/element.mjs` |
| 05 | [Optical sizes and labels](05-optical-sizes-and-labels.md) | Tiles that stay crisp at 16 px; a label and recognition score per icon | `src/core.mjs` (size logic), `src/labels.json`, `research/` |
| 06 | [A brand theme from one colour](06-themes.md) | Pick one colour, get the whole set, CSS tokens and a Figma file | `src/theme.mjs`, site theme page |
| 07 | [Living tiles](07-motion.md) | Hover sheen, state morphs, animated success and loading tiles | `src/motion.css`, `src/motion.mjs` |
| 08 | [Request board and weekly drops](08-requests-and-drops.md) | Vote for missing icons; a small drop of the winners every week | `site/app/requests`, `CHANGELOG.md`, drop tooling |
| 09 | [Kits and a calmer site](09-kits-and-site.md) | Ready-made feature grids, launchers, onboarding, settings; presets before sliders | `site/components/*`, `src/kits/*` |
| 10 | [Styles: glass, flat, outline tile, duotone](10-styles.md) | One icon, four finishes, same name | `src/core.mjs` (`finish` option) |

## Phases across all plans

Phases are calendar-free. A phase is done when its acceptance checks pass.

| Phase | Theme | Plans that have work in it |
| --- | --- | --- |
| **1. Recipe core** | Search, small sizes, glaze-any, theme and CLI in the package | 01, 02, 04, 05, 06 (phase 1 of each) |
| **2. Reach** | Frameworks, more icons, brand tiles, the site surfaces for phase 1 | 01, 02, 03, 04, 06, 09 |
| **3. Return** | Request board, weekly drops, changelog, recognition tests | 05, 08 |
| **4. Expression** | Living tiles, finishes, kits | 07, 09, 10 |
| **5. Frontier** | Sketch search, Figma plugin, image-to-icon | 01, 02, 06 |

Phase 1 is already built in this commit range (see each plan's "Status" line).

## Running plans in parallel

- One git worktree per plan (`superpowers:using-git-worktrees`), branch `plan-NN-short-name`.
- Merge order inside a phase does not matter, except: **05 before 10** (finishes reuse the optical
  size table) and **01 before 08** (the request board searches before letting someone ask).
- `npm run build` and `npm test` must pass on every branch before merging.
- Never hand-edit `dist/`, `svg/` or `icons.json`; they are rebuilt.

## Shared contracts

These names are stable. Change them only in the owning plan, and update every reader.

| Contract | Shape | Owner |
| --- | --- | --- |
| Icon record | `{ name, category, hue, tags, style, body, ink?, glyph?, multi?, shadow?, palette?, label? }` | 03 |
| `toSvg(icon, hues, opts)` | returns an SVG string; `opts` as in the README table, plus `optical` and `finish` | 05 (size), 10 (finish) |
| `search(query, opts?)` | `→ { name, score, why }[]` best first | 01 |
| `glazeSvg(svg, opts?)` | any SVG string → tile SVG string | 02 |
| `theme(color, opts?)` | `→ { options, css, tokens }` | 06 |
| `labelFor(name)` | `→ string`, the recommended visible label | 05 |
| CLI | `glaze-icons add <name...> [--react\|--vue\|--svelte\|--svg] [--out dir]` | 04 |

## Global rules

- MIT, no sign-up, no watermark, no paywall, ever. Say so on the home page and in the README.
- Zero runtime dependencies in the package. Dev dependencies are fine.
- Default output for an existing icon at 32 px stays byte-identical unless a plan says otherwise
  and bumps the minor version.
- Node 20+, React 17+ peer, ESM only.
- Brand logos: check each brand's trademark guidelines first and record the result in
  `src/brands/LICENSES.md`. Ship only marks whose guidelines allow redistribution in icon sets.
- Motion: follow the animate skill. Only `transform`, `opacity` and `clip-path`; strong ease-out
  `cubic-bezier(0.23, 1, 0.32, 1)`; under 300 ms for UI; `prefers-reduced-motion` ships with it.
- Site design: follow impeccable (Operate mode for the browser and studio, Persuade for the home
  page). No gradient text, no violet-on-white AI look, presets before sliders.
- Commits: short, lowercase, plain ("added meaning search"). No prefixes, no bodies.

## Research behind this

| Finding | Source | Plan |
| --- | --- | --- |
| People search by intent ("delete"), not by drawing ("trash") | r/reactjs, Height forum, Iconfinder on synonyms | 01 |
| "Icons for all tech tools" | r/webdev | 03 |
| One consistent library per project; coverage is the gap | r/UXDesign | 02, 03 |
| Libraries dropped for lagging on React 19 | r/UI_Design (iconoir) | 04 |
| Hundreds of custom icons, Figma-to-code handoff | r/reactjs, Figma forum | 02, 06 |
| "What icons are missing?" | Phosphor on X | 08 |
| Almost no icon is universal; keep labels and test recognition | NN/g Icon Usability, NN/g Icon Testing | 05 |
| Fine detail breaks at small sizes | NN/g Icon Usability | 05 |
| Animated icons trending; visual search being tried | X | 07, 01 |
| Friction-free licensing | freeicon.com blog | all |

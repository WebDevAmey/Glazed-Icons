# 10 · Finishes: glass, flat, outline tile, duotone

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first. Starts after plan 05
> phase 1 (finishes reuse the optical table).

**Goal:** one icon name, several finishes, so a product can use the glossy tile in a feature grid
and a quieter version of the *same* icon in a dense toolbar, and stay one consistent family.

**Novelty:** other libraries vary the *line* (thin, bold, fill). Glazed varies the *material* and
keeps the drawing. Because every finish is a recipe, finishes also work on glazed custom icons
(plan 02) and on themes (plan 06) for free.

**Owns:** the `finish` branch in `src/core.mjs` `toSvg`, `test/finish.test.mjs`, the finish
switch on the site.

## The finishes

| `finish` | Tile | Glyph | Use |
| --- | --- | --- | --- |
| `glass` (default) | gradient, gloss, rim | white, soft shadow | feature grids, launchers |
| `flat` | solid hue 500, no gloss, no rim | white | dense UI, print |
| `outline` | no fill, 1.5 px border in the hue | glyph in the hue | toolbars, nav at 16–24 px |
| `duotone` | hue at 14% on transparent | glyph in hue 600 | sidebars, tags, light UI |
| `bare` | nothing | glyph in the hue 500 | inline with text |

## Phase 1 · `finish` option ✅

- [x] Write failing tests: `glaze('rocket', { finish: 'flat' })` has no gloss gradient;
  `outline` has `fill="none"` on the tile rect and a stroke in the hue; default output unchanged.
- [x] Implement in `toSvg` as a switch before the layer assembly; each finish chooses which layers
  to emit, reusing `resolve()` so optical sizes, `color`, themes apply.
- [x] Types: `finish?: 'glass' | 'flat' | 'outline' | 'duotone' | 'bare'`.

## Phase 2 · Site and docs ✅

- [x] A finish switch in the browser toolbar, next to the hue picker; the grid re-renders.
- [x] Docs page "Finishes" with all five side by side at 16, 24, 40 px.

## Phase 3 · Dark mode pairs ✅

- [x] `duotone` and `outline` pick lighter shades (hue 300/400) when `scheme: 'dark'` is passed,
  and the React components read `prefers-color-scheme` when `scheme="auto"`.

## Skills to use

- `mattpocock-skills:tdd`, `better-ui` for optical alignment in `outline`.

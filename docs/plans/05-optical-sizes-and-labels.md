# 05 · Optical sizes and labels

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first.

**Goal:** every tile reads clearly at 16, 20, 24 and 32 px, ships with a tested visible label, and
shows how well people recognise it.

**Novelty:** the tile *re-draws itself for its size*, like optical sizes in type: less gloss,
thinner rim, no glyph shadow and a larger glyph when small; full gloss when large. And each icon
page shows a **recognition score** from real tests, which no icon library publishes (NN/g found
almost no icon is universal, so the label is part of the icon).

**Status:** Phase 1 built (optical sizing in `src/core.mjs`, `labelFor()`, `src/labels.json`).

**Owns:** the size logic in `src/core.mjs` (`optical()`), `src/labels.json`, `labelFor`,
`research/recognition/*`, the size row on icon pages.

## The optical table

At `size` below 32 the defaults change. An option the caller sets is never overridden, and
`optical: false` turns this off.

| Size (px) | glyph (32 grid) | gloss | rim | rimStyle | glyph shadow | stroke |
| --- | --- | --- | --- | --- | --- | --- |
| ≤ 16 | +3 | ×0.35 | ×0.5 | hairline | 0 | 2.4 |
| 17–20 | +2 | ×0.55 | ×0.7 | default | 0 | 2.2 |
| 21–27 | +1 | ×0.8 | ×0.9 | default | ×0.6 | default |
| ≥ 28 | 0 | default | default | default | default | default |

Default output at 32 px is unchanged byte for byte.

## Phase 1 · Optical sizes and labels in the package ✅

- [x] `optical(o, size)` in `src/core.mjs` applied inside `resolve()` only to options the caller
  did not set.
- [x] `src/labels.json`: a recommended label for every icon whose name is not already a good
  label (`circle-x → "Close"`, `trash → "Delete"`, `eye-off → "Hide"`). `labelFor(name)` falls
  back to the name in sentence case without the category words.
- [x] `icons.json` gains `label` per icon.
- [x] Tests: 32 px output identical to before; 16 px output has no glyph filter and a hairline rim;
  explicit `gloss` at 16 px is respected.

## Phase 2 · Show it ✅

- [x] Icon page: a size strip at 16 / 20 / 24 / 32 / 48 / 64 on light and dark grounds
  (`site/components/SizeStrip.tsx`, real package SVGs so the optical redraw is visible), with the
  recommended label and a `<GlazeLabel>` preview.
- [x] `<GlazeLabel icon="trash">` React component (generated in `scripts/build.mjs`) and element
  `<glaze-label>` (`src/label-element.mjs`, exported as `glaze-icons/label`): tile plus caption,
  gap 8 px, label from `labelFor` (overridable with `label`), `layout` row or column, tile
  `aria-hidden`, caption hidden visually only with `hideLabel` (stays as the accessible name).
- [x] Docs: "Pair icons with labels" section in the README with a link to NN/g.

## Phase 3 · Recognition tests (tooling built, no test run yet)

- [x] `research/recognition/protocol.md`: show the tile alone at 32 px, ask "What would happen if
  you clicked this?" (free text), then show 4 labels and ask to pick. 20 valid people per icon,
  run on a cheap panel or the site itself as an opt-in game (plan 08 shares the account-free
  voting backend).
- [x] Score = % correct in the free-text step, coded by two reviewers against the label and its
  intents. Stored in `research/recognition/results.json` as an array of
  `{ name, score, n, date, picked?, size?, panel?, confusions? }` (schema in
  `results.schema.json`, checked by `test/recognition.test.mjs`). It ships empty.
- [x] Icon pages show "Recognised by 82% of 20 people without a label." and the advice "Use it
  with a label." under 80%, only for icons with a real entry and `n >= 20`; otherwise nothing.
- [ ] Run the first round: the 60 most-used icons first (telemetry-free proxy: site page views).
  No scores exist until this is done; never fill them in by estimate.

## Phase 4 · Small-size glyph swaps

- [ ] Where a glyph still fails at 16 px, draw a simplified 16-grid variant in
  `src/glyphs/small/<name>.svg`; `toSvg` uses it when `size <= 18`.

## Skills to use

- `design-skills:ux-research` for the protocol, `mattpocock-skills:tdd` for the table.

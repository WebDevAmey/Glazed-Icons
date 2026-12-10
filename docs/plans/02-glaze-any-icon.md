# 02 · Glaze any icon

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first.

**Goal:** paste any SVG (your own, a Figma export, a Lucide or Tabler glyph) and get it back as a
Glazed tile with every option the built-in icons have.

**Novelty:** this turns Glazed from a fixed set into a *finish* you apply to anything. It closes
the coverage gap overnight and solves "we have 300 custom icons": they keep their drawings and
gain the look. No other icon library offers its style as a function.

**Status:** Phases 1 and 2 built, Phase 3 Vite plugin built (CLI `glaze` left to plan 04).

**Owns:** `src/glaze-any.mjs`, `test/glaze-any.test.mjs`, `site/app/glaze/*`,
`site/components/GlazeAny*.tsx`, `bin/` subcommand `glaze` (with plan 04).

## Interfaces

```ts
export declare function glazeSvg(svg: string, opts?: GlazeOptions & { name?: string; hue?: GlazeHue }): string;
```

Rules the function follows:

1. Read `viewBox` (fallback `width`/`height`, then 24×24). Scale the content into the 24-unit
   glyph box, centred, keeping aspect ratio.
2. Decide paint: stroke if the root has `stroke` set and `fill="none"`, else fill.
3. Replace `currentColor`, `#000`, `#000000` and `black` with the ink; keep other colours only
   when `keepColors: true` (for multi-colour sources).
4. Strip `<script>`, `on*=` attributes, `<foreignObject>`, external `href`s and `<style>` blocks
   (safety: input is untrusted).
5. Prefix every `id` and `url(#…)` reference so two glazed icons on one page never clash.
6. Hand the result to `toSvg` as a synthetic icon record, so optical sizes, themes and finishes
   apply with no extra code.

## Phase 1 · The function ✅

- [x] `src/glaze-any.mjs` with `glazeSvg(svg, opts)` following the six rules.
- [x] Tests: a Lucide-style stroke icon becomes a stroked tile; a 512-unit fill icon is scaled to
  the 24 box; `<script>` and `onload` are removed; two calls produce distinct ids.

**Accept:** `glazeSvg('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14"/></svg>', { hue: 'teal' })`
returns a tile with a teal gradient and a white stroked path.

## Phase 2 · The `/glaze` page ✅

Operate mode (impeccable): a tool, not a landing page.

- [x] Drop zone + textarea + "Pick a glyph" tab. Uses Tabler outline glyphs (MIT, already a dev
  dependency) instead of Lucide: `site/scripts/sync.mjs` writes `public/glyphs/tabler-outline.json`
  (about 220 KB gzipped), fetched only when the tab opens. The notice is in the page footer and in
  zips that contain picked glyphs.
- [x] Live 16 / 24 / 32 / 64 px previews in a row (plan 05 optical sizes show here).
- [x] Presets row first (Glass, Flat, Chrome, Gold, Cream), sliders under "Advanced" (plan 09).
- [x] Export: SVG, PNG @1×/2×/3×, React component, and "Copy as code".
- [x] Batch: drop up to 500 files, download a zip with a generated `index.ts`.
- [x] Drop feedback: the tile presses to `scale(0.97)` for 160 ms on drop; no other motion.

## Phase 3 · CLI and build plugin (Vite ✅)

- [ ] `npx glaze-icons glaze ./icons --out ./src/glazed --react` (shared with plan 04).
- [x] A Vite plugin `glaze-icons/vite`: `import Logo from './logo.svg?glaze&hue=blue'` (default export is
  the tile SVG string; `&react` returns a component). Types for the imports in `glaze-icons/vite-client`.

## Phase 4 · Figma (frontier)

- [ ] A Figma plugin: select vector layers, press Glaze, get tile components with variants by hue.
  Uses the same `glazeSvg` bundled for the plugin sandbox.

## Skills to use

- `mattpocock-skills:tdd` for the parser rules; `security-review` once on the sanitiser.
- `impeccable` (Operate) and `emil-design-eng` for the page.

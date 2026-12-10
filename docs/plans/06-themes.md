# 06 · A brand theme from one colour

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first.

**Goal:** pick one brand colour and get the whole set as a matching theme, as JS options, CSS
variables, design tokens and a Figma library.

**Novelty:** a theme is not "make every tile the brand colour". It derives a *harmony*: the brand
hue for primary actions, its analogous neighbours for the rest, ink chosen by contrast, and a rim
that suits the brand's lightness. The whole set stays colourful but unmistakably yours.

**Status:** Phases 1 to 4 built: `theme()` (with a `tailwind` block), the `/theme` page with exports, a Figma SVG sheet and theme-from-a-logo.

**Owns:** `src/theme.mjs`, `test/theme.test.mjs`, `site/app/theme/*`.

## Interfaces

```ts
export interface GlazeTheme {
  /** Options for glaze(): the brand colour and a readable ink. */
  options: Pick<GlazeOptions, 'color' | 'ink' | 'rimStyle'>;
  /** Per-icon colour: the brand colour for 'brand' mode, a harmony colour otherwise. */
  colorFor(name: GlazeIconName): string;
  /** CSS custom properties: --glaze-brand, --glaze-ink, --glaze-1 … --glaze-5. */
  css: string;
  /** W3C design tokens (DTCG JSON). */
  tokens: Record<string, unknown>;
}
export declare function theme(color: string, opts?: { mode?: 'brand' | 'harmony' | 'mono'; spread?: number }): GlazeTheme;
```

- `mono`: every tile the brand colour.
- `brand` (default): primary-action icons (category Interface, Navigation) in the brand colour,
  others in 5 harmony colours spread ±`spread`° (default 40) around it in OKLCH, same lightness.
- Ink: white unless the brand colour's OKLCH lightness is above 0.78, then `#141414`.
- Rim: `gold`/`chrome` never chosen automatically; `hairline` for very light brands.

## Phase 1 · `theme()` ✅

- [x] OKLCH conversion in `src/theme.mjs` (no dependency), harmony generation, ink rule, CSS and
  DTCG token output, `colorFor` hashing the icon's own hue to a harmony slot so the same icon
  always gets the same slot.
- [x] Tests: `theme('#ffe14d').options.ink === '#141414'`; 5 distinct harmony colours; `mono`
  returns the brand for every name.

## Phase 2 · Theme page ✅

- [x] `/theme`: one colour input (hex, plus an eyedropper where supported), three modes, the whole
  catalog re-rendering live (virtualised grid, render on idle, no animation per tile).
- [x] Export: `glaze.theme.json`, CSS, Tailwind v4 `@theme` block (`theme().tailwind`), DTCG tokens, a zip of SVGs.
- [x] "Use in my project": shows `npx glaze-icons add --theme '#0ea5e9' rocket` (plan 04 reads
  the theme into `glaze.config.json`).

## Phase 3 · Figma ✅

- [x] Export a Figma-importable SVG sheet with layer names `Glazed/<category>/<name>` and the theme
  colours as named swatches (`glaze/brand`, `glaze/ink`, `glaze/harmony-1` … 5). An SVG cannot carry
  a Figma variables collection; the DTCG tokens export covers that via a tokens plugin.
- [ ] Later, the Figma plugin from plan 02 phase 4 reads `glaze.theme.json`.

## Phase 4 · Theme from a logo (frontier) ✅

- [x] Drop a logo image on `/theme`; quantise colours in a worker (median cut, 5 colours), pick the
  most saturated as the brand colour, show the others as alternatives.

## Skills to use

- `ckm:design-system` for the token format; `impeccable` (Operate) for the page.

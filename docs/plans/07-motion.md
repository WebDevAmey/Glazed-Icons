# 07 · Living tiles

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first. Every motion decision here
> follows the `animate` and `emil-design-eng` skills; read them before starting.

**Goal:** tiles that respond and celebrate, in a way that fits the glossy material, without
turning into a gimmick.

**Novelty:** the motion comes from the material. A glazed tile has a gloss and a rim, so it moves
like glass catching light: a sheen sweeps across on hover, the gloss dips when pressed, and state
changes *morph* the glyph inside a still tile. No bouncing cartoons.

**Owns:** `src/motion.css`, `src/motion.mjs`, `glaze-icons/motion` entry, `site/app/motion/*`.

## The gate (from the animate skill)

| Interaction | Frequency | Decision |
| --- | --- | --- |
| Hover on a tile in a feature grid | tens a day | sheen only, 600 ms, `ease`, once per hover, pointer-fine only |
| Press on a tile button | tens a day | `scale(0.97)` 160 ms `cubic-bezier(0.23,1,0.32,1)`, gloss dips |
| Icon in a toolbar or nav | 100+ a day | **no motion** |
| Success / sent / saved | occasional | glyph morph, 300 ms |
| Loading | while waiting | rim light orbits, linear, 1.2 s loop, stops on done |
| Onboarding / first project | rare | delight allowed: tile assembles (fill, gloss, rim, glyph), 70 ms stagger |

All of it: `transform`, `opacity`, `clip-path` only. `prefers-reduced-motion`: sheen and morph
become a 150 ms opacity crossfade; loading becomes a static rim. Hover gated by
`@media (hover: hover) and (pointer: fine)`.

## Phase 1 · CSS layer ✅

- [x] `src/motion.css` (exported as `glaze-icons/motion.css`): `.glaze-live` adds a masked
  pseudo-element sheen; `[data-pressable]` adds press; tokens `--glaze-ease-out:
  cubic-bezier(0.23, 1, 0.32, 1)`.
- [x] The React components and `<glaze-icon>` accept `live` (boolean) which sets the class.
- [x] A demo page `/motion` with each behaviour and a "reduce motion" toggle.

## Phase 2 · State morphs ✅

- [x] `src/motion.mjs`: `morph(el, toName)` crossfades two glyph groups inside the same tile with
  `opacity` and `filter: blur(2px)` mid-way (blur masks the crossfade), 250 ms, using WAAPI.
- [x] Pairs worth shipping: copy→check, send→circle-check, play↔pause, eye↔eye-off, lock↔unlock,
  bell→bell-ringing, heart→heart-filled.
  *Shipped:* morph uses CSS transitions (interruptible) at 200 ms with opacity, scale 0.9 and a
  size-scaled blur. lock↔unlock is waiting on a `lock-open` icon in the catalog. The catalog heart
  is already filled, so the pair is `heart-outline`→`heart` (outline is a motion-only variant).
- [x] React: `<MorphIcon from="copy" to="circle-check" active={copied} />`.

## Phase 3 · Loading and success ✅

- [x] `<glaze-icon loading>`: a conic highlight on the rim rotating with `transform: rotate` on a
  masked layer, linear 1.2 s; on `loading` removal the highlight fades in 200 ms.
- [x] `success` attribute: one sheen pass plus the morph to a check, then holds.

## Phase 4 · Animated SVG export ✅

- [x] For Lottie-free environments (email, slides), export the sheen and morph as SMIL inside the
  SVG (`glaze('rocket', { animate: 'sheen' })`), off by default.
  *Shipped as* `toAnimatedSvg(name, { animate: 'sheen' | 'morph', to, loop, every })` in
  `glaze-icons/motion`, so `glaze()` and the default SVGs stay byte-identical.

## Acceptance

- Review with `review-animations` / `impeccable-motion-reviewer` returns no blocking findings.
- Frame-step the sheen in DevTools at 4× slow; no visible seam at the tile edge.

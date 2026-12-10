# 09 · Kits and a calmer site

> **For agentic workers:** read [00-roadmap.md](00-roadmap.md) first. Run
> `/impeccable` setup (`impeccable context`) before any site edit, and read its craft floor.

**Goal:** own the expressive places Lucide does not try to: feature grids, app launchers,
onboarding, settings menus, docs sidebars and empty states. Ship them as ready-made kits, and make
the site get people to the right icon faster with presets before sliders.

**Novelty:** a kit is not a template. It is a *named set of icons with roles* (primary, secondary,
status) plus the layout that uses them, so `npx glaze-icons add --kit settings` gives you the
icons and a copy-paste component that already looks finished in your theme (plan 06).

**Owns:** `src/kits/*.json`, `site/app/kits/*`, `site/components/Kit*.tsx`, the studio's
`Controls.tsx` and `IconStudio.tsx` layout, home page copy.

## Kits

| Kit | Icons | Layout |
| --- | --- | --- |
| Feature grid | 6–12 product feature tiles | 3-column grid, tile 40 px, title, one line |
| App launcher | 12–24 apps | 4–6 column dock, tile 56 px, label under |
| Onboarding | 4 steps | vertical steps, tile 48 px, connector line |
| Settings | 10–16 sections | list rows, tile 28 px (optical), label, chevron |
| Docs sidebar | 8–12 sections | tile 20 px (optical), label |
| Empty states | 6 states | tile 96 px (Moments collection, plan 03) |

`src/kits/<id>.json`: `{ id, title, icons: [{ name, role, label }], sizes }`.

## Phase 1 · Presets before sliders ✅

- [x] Studio: a row of 6 named presets (Glass, Flat, Soft, Chrome, Gold, Cream) as tile buttons;
  all sliders move into a closed "Advanced" disclosure. Presets are option objects in
  `site/lib/presets.ts`.
- [x] Remember the last preset in `localStorage`.
- [x] Every control press: `scale(0.97)` 160 ms; disclosure open uses `grid-template-rows` 200 ms
  (the accordion exception), reduced motion instant.

## Phase 2 · Kits ✅

- [x] Six kit JSON files; `/kits` page shows each kit rendered live in the current preset and
  theme, with React, HTML and Tailwind code tabs (reuse `CodeTabs.tsx`).
- [x] Package entry `glaze-icons/kits` exporting the JSON; CLI `add --kit <id>` (plan 04, not done here).
- Built as `{ id, name, description, icons: string[] }` (roles and sizes live in the site's layout map, `site/lib/kits.ts`). The /kits page has React, JS and CLI tabs plus a zip download of the SVGs.

## Phase 3 · Home page says it loudly ✅

Persuade mode (impeccable), run `design-taste-frontend` checks.

- [x] First screen: what it is ("Glossy app-tile icons for the places people look"), the hard fact
  ("342 icons, MIT, no sign-up"), one action (Install), the hero is a live kit, not a mood.
- [x] A "Glaze anything" section with the paste demo (plan 02).
- [x] A licence line in plain words: "Free for commercial use. No sign-up, no watermark, no
  paywall. MIT."
- [x] Remove gradient text the detector flagged in `globals.css`.

## Phase 4 · Docs ✅

- [x] Docs restructured: Get started → Search → Options → Optical sizes and labels → Themes →
  Glaze any icon → Frameworks → CLI → Kits → Licence. Motion waits for plan 07.
- [x] Each page has a runnable snippet and a live tile.

## Skills to use

- `impeccable` (polish, layout, clarify), `design-taste-frontend` for the home page,
  `emil-design-eng` for controls, `break-ui` on kits with long labels.

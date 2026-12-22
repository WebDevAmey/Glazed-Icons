# Changelog

Every notable change to `glaze-icons`. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## How releases work

- **One minor version per drop.** Each weekly drop of new icons ships as the next minor
  (`0.3.0`, `0.4.0`, …). `npm run drop` (or `node scripts/drop.mjs --from issues.json` offline) writes the drop's checklist to
  `drops/YYYY-WW.md` from the most-voted open
  [icon requests](https://github.com/WebDevAmey/Glazed-Icons/issues?q=is%3Aissue+is%3Aopen+label%3Aicon-request).
- **Every release lists the icons it adds, by name**, under "Added".
- **Nothing is removed or renamed without warning.** A renamed icon keeps its old name as a
  deprecated alias for one major version, and the change is listed under "Deprecated".
- **Default output stays byte-identical** for an existing icon at 32 px. A release that changes
  it says so under "Changed" and bumps at least the minor version.
- Patch versions are for fixes only.

## 0.3.0

### Added

- `configure()`: one look for every tile in an app, with your own hue names.
- `cssVars`: restyle tiles from CSS with `--glaze-from`, `--glaze-to`, `--glaze-base`, `--glaze-ink`,
  `--glaze-gloss` and `--glaze-rim`.
- `defineIcon()` and `createIcon()`: your own SVG as a component, in React, Vue and Solid. Svelte has
  `GlazeTile`, Angular has `GlazeCustomIconComponent`.
- `glaze-icons/package.json` is exported.
- 1,741 icons since 0.2.0, for 2,083 in 29 categories. Every name is in
  [`icons.json`](icons.json).
- `glaze-icons/icons/<name>` and `glaze-icons/tile`: one icon and the function that draws it, so
  plain JavaScript no longer has to ship the set.
- `DynamicIcon` and `glaze-icons/dynamic`: load one icon by name at run time.
- Search, the CLI and `resolveName()` understand over 1,500 names from Material Symbols, Heroicons
  and Lucide.
- `idPrefix`, for showing the same tile twice on one page. React does it by itself.
- App icon maker on the site: favicon, Apple, maskable, App Store and Android files in one zip.
- A shadcn registry (`/r/<name>.json`), `llms.txt` and a plain list of every icon name.
- Select several icons on the site, then download them or copy one import.
- Icon request form on GitHub (label `icon-request`), linked from the README, the site footer
  and the ⌘K "no result" state.
- `/requests` on the site: search first, then the open requests sorted by 👍, each with the
  closest tile Glazed already has.
- `scripts/drop.mjs` for weekly drops, and this changelog.

### Changed

- One React icon now adds about 4 KB gzipped, down from about 129 KB: the set is split into one
  constant per icon.
- React tiles render in server components.
- Some searches rank better. `save` finds the disk, `log in` finds `sign-in`.

### Fixed

- 15 icons, such as `divide` and `percentage-25`, kept white details when the glyph colour changed.
- An invalid `color`, `hue` or `ink` falls back to the icon's own instead of black or broken markup.
- SVGs from Inkscape and Illustrator glaze correctly: linked shapes, layers and CSS colours.
- `minus`, `separator` and other straight-line glyphs came out as empty tiles.

## 0.2.0 - 2026-12-10

### Added

- `search(query, opts?)`: search by meaning. Matches names, tags, 150+ intent words and moods,
  tolerates typos and plurals, and returns why each result matched
  (`search('delete')` finds `trash`).
- `labelFor(name)`: a reviewed, recommended visible label for every icon.
- Optical sizes: below 28 px a tile redraws itself with less gloss, a lighter rim, no glyph
  shadow, a bigger glyph and a firmer line; at 16 px the rim becomes a hairline. `optical(size)`
  exposes the table.
- `glazeSvg(svg, opts?)`: turn any SVG string into a Glazed tile. Stroke icons stay stroked, any
  viewBox is fitted, colours become the ink (or stay with `keepColors: true`), and scripts,
  event handlers and outside links are stripped.
- `theme(color, opts?)`: a brand theme from one colour, in `brand`, `harmony` or `mono` mode,
  returning tile options, CSS custom properties and W3C design tokens.
- `<glaze-icon>` web component at `glaze-icons/element`, for plain HTML, Vue, Svelte, Angular,
  Solid and React 19.
- `glaze-icons` CLI: `add <name...>` copies standalone icons into a project as SVG, React, Vue,
  Svelte or HTML; `list <query>` searches by meaning.
- `engines.node >= 20`.

### Changed

- Tiles smaller than 28 px now use optical sizing by default. Pass `optical: false` for the
  0.1.0 output. Tiles at 28 px and up are unchanged.
- The site's ⌘K search and icon browser rank by meaning and show why a result matched.

## 0.1.0 - 2026-12-09

### Added

- 342 glossy app-tile icons in 19 categories and 19 hues: Tabler glyphs, the Abstract collection
  (60 original geometric glyphs in dark ink) and the Blossom collection (68 original
  multi-colour flowers).
- `glaze(name, opts)` for plain JS, tree-shakable React components (`glaze-icons/react`), one SVG
  file per icon in `svg/`, and `icons.json`.
- Tile options: `size`, `hue`, `color`, `ink`, `colors` (Blossom repainting), `radius`, `glyph`,
  `gloss`, `rim`, `rimStyle` (`glass`, `hairline`, `double`, `bevel`, `pressed`, `chrome`,
  `gold`, `tint`, `none`), `shadow`, `stroke` and `title`.
- Typed names and options.

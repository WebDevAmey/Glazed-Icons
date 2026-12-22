# Glaze Icons

2,083 glossy app-tile icons. Every icon is a coloured tile with a soft gradient,
an inset highlight ring and a white glyph, the look of a polished app dock, ready to drop
into buttons, feature lists, docs and landing pages.

- 2,083 icons in 29 categories, 19 hues
- The Abstract collection: 60 original geometric glyphs in dark ink
- The Blossom collection: 68 original multi-colour flowers
- Plain SVG, framework-free JS, and tree-shakable React components
- Recolour any icon to any hue, four corner radii, any size
- Typed names and options
- Search by meaning: `search('delete')` finds the bin
- Glaze any SVG: your own icons, a Figma export or a Lucide glyph become Glazed tiles
- A brand theme from one colour
- Optical sizes: tiles redraw themselves to stay crisp at 16 and 20 px
- A visible label for every icon, because almost no icon is understood without one
- A `<glaze-icon>` web component for any framework, and a CLI that copies single icons into your project
- **MIT. Free for commercial use. No sign-up, no watermark, no paywall.**

## Install

<!-- install:begin -->
```bash
npm i github:WebDevAmey/Glazed-Icons
```

This installs from GitHub until the first npm release. Import it as `glaze-icons`.
<!-- install:end -->

Nothing to install? Link to a hosted file, or copy a tile into a shadcn project:

```html
<img src="https://cdn.jsdelivr.net/gh/WebDevAmey/Glazed-Icons@main/svg/rocket.svg" width="40" height="40" alt="">
```

```bash
npx shadcn@latest add https://glazed-icons.vercel.app/r/rocket.json
```

Working with an AI agent? Point it at [llms.txt](https://glazed-icons.vercel.app/llms.txt), which
has the import rules and links to every icon name.

## React

```jsx
import { RocketIcon, SparklesIcon } from 'glaze-icons/react';

<RocketIcon size={40} />
<SparklesIcon size={40} hue="pink" radius="round" title="New" />
<HeartIcon size={48} color="#ff2d55" gloss={0.9} glyph={18} />
```

Every option works as a React prop and as a `glaze()` option:

| Option | Values | Default |
| --- | --- | --- |
| `size` | px | 32 |
| `hue` | one of the 19 hues below | the icon's own |
| `color` | any hex; light and dark shades are derived from it | none |
| `ink` | glyph colour as a hex | white; near-black for Abstract |
| `colors` | Blossom only: new glyph colours, as an array in palette order or a map from old hex to new | the flower's own |
| `radius` | `sharp`, `soft`, `round`, `circle`, or 0 to 16 | `soft` (8) |
| `glyph` | glyph size on the 32 grid, 8 to 26 | 17; 20 for Abstract |
| `gloss` | top light, 0 to 1 | 0.6 |
| `rim` | how strong the rim is, 0 to 1 | 0.7 |
| `rimStyle` | `glass`, `hairline`, `double`, `bevel`, `pressed`, `chrome`, `gold`, `tint` or `none` | glass |
| `shadow` | glyph shadow, 0 to 1 | 0.6; 0 for dark ink |
| `stroke` | line weight for outline glyphs, 1 to 3 | 2 |
| `title` | accessible name; without it the icon is decorative | none |
| `finish` | the material: `glass`, `flat` (solid tile), `outline` (1.5 px border, glyph in the hue), `duotone` (hue at 14%, glyph in the dark shade) or `bare` (glyph only) | glass |
| `scheme` | `light` or `dark`; dark lifts `outline`, `duotone` and `bare` to lighter shades. React also takes `auto`, which follows `prefers-color-scheme` | light |
| `cssVars` | read colours from CSS custom properties, see [Make it yours](#make-it-yours) | `false` |

Hues: red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose, cream and ink. All but cream come from the Tailwind CSS v4 palette.

## Plain JS

```js
import { glaze } from 'glaze-icons';
el.innerHTML = glaze('database', { size: 48, hue: 'orange' });
```

### Ship only what you use

`glaze('database')` accepts any name at run time, so it has to bring the whole set with it. That is
fine on a server. In the browser, import the icon:

```js
import database from 'glaze-icons/icons/database';
import { tile } from 'glaze-icons/tile';
el.innerHTML = tile(database, { size: 48, hue: 'orange' });
```

| What you import | Minified and gzipped |
| --- | --- |
| one icon from `glaze-icons/react` | 4.1 KB |
| one icon from `glaze-icons/vue` or `/solid` | 3.9 KB |
| one icon from `glaze-icons/icons/*` with `tile()` | 3.5 KB |

React tiles have no client code, so they render in server components as they are. `MorphIcon`,
`GlazeLabel` and `DynamicIcon` run in the browser.

When the name comes from a database or a CMS, `DynamicIcon` loads just that icon:

```jsx
import { DynamicIcon } from 'glaze-icons/react';
<DynamicIcon name={item.icon} size={40} fallback={<span />} />
```

React gives every tile its own SVG ids. When you build strings yourself and show the same icon
twice, pass a different `idPrefix` to each.

## Make it yours

**One look for the whole app.** Call `configure()` once, before the first render. It works in every
framework, and an option on a single tile still wins.

```js
import { configure, theme } from 'glaze-icons';

configure({ radius: 'round', rimStyle: 'gold', hues: { brand: '#0ea5e9' } });
configure(theme('#0ea5e9').options); // or: the whole set in one brand colour
```

`hues` adds names of your own, so `hue="brand"` works everywhere. For TypeScript, declare them:

```ts
declare module 'glaze-icons' { interface GlazeCustomHues { brand: true } }
```

In Next.js, call it from a module that both the root layout and your client components import. The
look is shared by every request on a server, so use it for your brand, not for a user's choice.

**Restyle from CSS.** With `cssVars`, tiles read custom properties, so a hover, a dark theme or a
Tailwind class can repaint them with no JavaScript:

```jsx
<RocketIcon cssVars className="tile" />
```

```css
.tile:hover { --glaze-from: #f472b6; --glaze-to: #db2777; }
.dark .tile { --glaze-gloss: 0.4; }
```

| Property | Paints |
| --- | --- |
| `--glaze-from`, `--glaze-to` | the top and bottom of the gradient |
| `--glaze-base` | the flat, outline, duotone and bare finishes |
| `--glaze-ink` | the glyph |
| `--glaze-gloss`, `--glaze-rim` | how much of the gloss and rim shows, 0 to 1 |

**Your own glyphs as components.** `defineIcon()` turns any SVG into an icon that takes every option:

```jsx
import { defineIcon } from 'glaze-icons/tile';
import { createIcon } from 'glaze-icons/react'; // also /vue and /solid

export const AcmeIcon = createIcon(defineIcon('acme', logoSvg, { hue: 'teal' }), 'AcmeIcon');
<AcmeIcon size={40} finish="flat" />
```

Svelte has `<GlazeTile {icon} />` and Angular has `<glaze-custom-icon-ng [icon]="acme" />`.

## Search by meaning

People look for what an icon *does*, not what it shows. `search()` matches the name, the tags,
150+ intent words and moods, and says why each result matched.

```js
import { search } from 'glaze-icons';
search('delete');  // [{ name: 'trash', why: 'intent', via: 'delete' }, { name: 'x', ... }, ...]
search('money');   // wallet, cash, coin, credit-card
search('calm');    // tiles in sky, teal, cyan, emerald and blue
```

Coming from another set? Search, the CLI and `resolveName()` know over 1,500 names from Material
Symbols, Heroicons and Lucide.

```js
import { resolveName } from 'glaze-icons';
resolveName('magnifying-glass'); // 'search'
```

## Pair icons with labels

Keep a visible text label next to the icon. Nielsen Norman Group's research found that almost
no icon is understood the same way by everyone, and that a label is what makes an icon usable
([Icon Usability, NN/g](https://www.nngroup.com/articles/icon-usability/)). Hiding the text and
relying on a tooltip makes people guess. So every icon carries a recommended label: the word for
what it *does*, not what it shows.

```js
import { labelFor } from 'glaze-icons';
labelFor('trash');     // 'Delete'
labelFor('circle-x');  // 'Cancel'
```

`<GlazeLabel>` puts the tile and its label together, 8 px apart. The tile is decorative
(`aria-hidden`), and the text is the accessible name, so a screen reader says "Delete", not
"trash".

```jsx
import { GlazeLabel } from 'glaze-icons/react';

<GlazeLabel icon="trash" />                              // [tile] Delete
<GlazeLabel icon="trash" label="Remove file" />          // your own words
<GlazeLabel icon="settings" layout="column" size={48} /> // tile above the text
<GlazeLabel icon="x" hideLabel />                        // text hidden visually, still read out
```

It takes every tile option (`size`, `hue`, `radius`, ...) plus `label`, `layout` (`row` or
`column`), `gap` and `hideLabel`. Use `hideLabel` only where the meaning is already obvious from
the context, such as a close button in a dialog's corner.

Without React:

```html
<script type="module">import 'glaze-icons/label';</script>
<glaze-label icon="trash"></glaze-label>
<glaze-label icon="settings" layout="column" size="48" label="Preferences"></glaze-label>
```

## Optical sizes

Below 28 px a tile redraws itself, the way type has optical sizes: less gloss, a lighter rim,
no glyph shadow, a bigger glyph and a firmer line. At 16 px the rim becomes a hairline. Options
you set yourself are never changed, and `optical: false` turns it off. At 28 px and up the output
is exactly what it always was.

Below 20 px, icons whose detail would turn to mush (cpu, fingerprint, snowflake, target,
user-circle, building-store, robot, printer, coffee, sofa) switch to a simpler glyph drawn on a
16 grid, from `src/glyphs/small/`.

## Glaze any icon

Give `glazeSvg()` any SVG string and get a Glazed tile back, with every option above. Stroke icons
stay stroked, any viewBox is scaled to fit, colours become the ink (or keep them with
`keepColors: true`), and scripts, event handlers and outside links are removed.

```js
import { glazeSvg } from 'glaze-icons';
glazeSvg(mySvgString, { hue: 'teal', size: 48 });
```

## A brand theme from one colour

```js
import { theme, glaze } from 'glaze-icons';
const t = theme('#0ea5e9');                 // mode: 'brand' (default), 'harmony' or 'mono'
glaze('settings', { ...t.options });        // the brand colour, a readable ink
glaze('rocket', { ...t.options, color: t.colorFor('rocket') }); // a harmony colour
t.css;    // :root { --glaze-brand: ...; --glaze-ink: ...; --glaze-1 ... --glaze-5 }
t.tokens; // W3C design tokens
```

Primary actions take the brand colour; everything else gets five neighbours at the same
lightness, so the set stays colourful but reads as yours. Light brands get dark ink.

## Web component

Works in plain HTML, Vue, Svelte, Angular, Solid and React 19.

```html
<script type="module">import 'glaze-icons/element';</script>
<glaze-icon name="rocket" size="40" hue="pink" rim-style="gold" title="Launch"></glaze-icon>
```

## Motion

Opt-in, and only `transform`, `opacity` and `clip-path`. Reduced motion gets gentle crossfades.

```js
import 'glaze-icons/motion.css';
import { MorphIcon } from 'glaze-icons/react';
import { morph, toAnimatedSvg } from 'glaze-icons/motion';

<RocketIcon live />                                    // sheen on hover (mouse and trackpad only)
<button data-pressable><HeartIcon /></button>          // press: scale(0.97), the gloss dips
<MorphIcon from="copy" to="check" active={copied} />   // the glyph changes, the tile stays
morph(el, 'check');                                    // the same on any rendered tile
toAnimatedSvg('rocket', { animate: 'sheen' });         // SMIL, for slides and web pages
```

```html
<glaze-icon name="send" live loading></glaze-icon>     <!-- a highlight orbits the rim -->
<glaze-icon name="send" success></glaze-icon>          <!-- one sheen, then a check that holds -->
```

Gmail and Outlook drop inline SVG, so use a PNG in email. Every icon page on the site has a PNG
download.

Keep `live` off in toolbars and navigation: an icon seen a hundred times a day should not move.

## App icons

The [app icon maker](https://glazed-icons.vercel.app/app-icon/) turns any tile, or your own logo,
into a favicon, an Apple touch icon, maskable web app icons, an App Store icon and Android adaptive
icons. One zip, made in your browser.

## Copy single icons into your project

<!-- cli:begin -->
Once the package is installed, `npx glaze-icons` runs its CLI. To use the CLI on its own, write
`npx github:WebDevAmey/Glazed-Icons` instead.
<!-- cli:end -->

```bash
npx glaze-icons add rocket sparkles --react --out src/icons
npx glaze-icons add trash --vue --hue rose
npx glaze-icons list delete
```

Each file stands alone: no import from `glaze-icons`, nothing to keep in sync, edit it freely.
Formats: `--svg` (default), `--react`, `--vue`, `--svelte`, `--html`.

<!-- plan 04: frameworks and cli -->
The first `add` saves `glaze.config.json` (file type, folder, theme) and records every file, so
later calls need only names. `--theme '#0ea5e9'` paints icons with `theme()`, `--kit <id>` adds a
whole kit, and `upgrade` re-renders recorded files with the current recipe, rewriting only the
`/* glaze:begin */ … /* glaze:end */` block so your edits stay.

```bash
npx glaze-icons add rocket --react --out src/icons --theme '#0ea5e9'
npx glaze-icons add trash sparkles          # same type, folder and theme
npx glaze-icons upgrade
npx glaze-icons glaze ./my-svgs --out src/glazed --react   # glaze a whole folder
```

## Vue, Svelte, Solid and Angular

Same props as the React components (`size`, `hue`, `color`, `radius`, `rimStyle`, `optical`,
`title`…). Tested versions are in [COMPATIBILITY.md](COMPATIBILITY.md).

```js
import { RocketIcon } from 'glaze-icons/vue';     // <RocketIcon :size="40" hue="pink" />
import { RocketIcon } from 'glaze-icons/svelte';  // Svelte 5, shipped as .svelte source
import { RocketIcon } from 'glaze-icons/solid';   // Solid 2
import { RocketIcon } from 'glaze-icons/angular'; // <glaze-rocket-icon [size]="40" hue="pink" />
```
<!-- /plan 04 -->

## SVG files

Every icon ships as `svg/<name>.svg` in its default colour. Use it as an `<img>`,
a CSS background, or paste it into Figma.

## The tile recipe

| Layer | Value |
| --- | --- |
| Fill | vertical gradient, hue 400 to 600 |
| Gloss | white light from the top edge, gone by the middle |
| Edge | hairline of black at 10% |
| Rim | 1px glass line just inside the edge, brightest at the top |
| Glyph | white, 17 of 32 units, short soft shadow |
| Shadow (CSS) | `drop-shadow(0 6px 10px rgb(0 0 0/.12))` |

## The Abstract collection

A collection exploring abstract geometry, spatial forms, organic patterns, movement and
unconventional silhouettes: fans, arches, crescents, petals, waves, orbits, spirals and weaves. The 60
glyphs are drawn for Glazed in `scripts/abstract.py` from exact circles, rings, sectors and
curves, and sit in dark ink on bright and cream tiles.

```jsx
import { OrbitIcon, BloomIcon } from 'glaze-icons/react';

<OrbitIcon size={48} />
<BloomIcon size={48} hue="cream" />
```

## The Blossom collection

68 flowers drawn in layers, each with a cream outline, coloured petals and a bright centre:
lotuses, dahlias, marigolds, pinwheels, rangoli and kolam patterns, plus side views of tulips,
lavender, snowdrops and thistles. They paint their own
colours, so `ink` does not apply; `hue` changes the tile behind them, which is dark by default.
The glyphs are built in `scripts/blossom.py`.

```jsx
import { KamalIcon, MarigoldIcon } from 'glaze-icons/react';

<KamalIcon size={48} />
<MarigoldIcon size={48} hue="cream" />
```

Every flower lists its colours in `palette` (in `icons.json`), outline first. Recolour any of
them with `colors`, slot by slot (`null` keeps a slot) or by hex:

```jsx
<KamalIcon colors={[null, '#ff2d55', '#ffb3c7']} />
<KamalIcon colors={{ '#ffc21a': '#ff2d55' }} />
```

### Rim types

The rim is the line just inside the tile's edge. `rimStyle` picks its kind and `rim` sets
its strength, so `rimStyle: 'gold', rim: 0.5` gives a soft gold edge.

| Type | Looks like |
| --- | --- |
| `glass` | white line, brightest at the top (default) |
| `hairline` | a fine, even white line |
| `double` | two thin lines, like a frame |
| `bevel` | light top left, shade bottom right, so the tile looks raised |
| `pressed` | the reverse of bevel, so the tile looks pressed in |
| `chrome` | polished silver |
| `gold` | polished gold |
| `tint` | a lighter shade of the tile's own colour |
| `none` | no rim |

```jsx
<RocketIcon rimStyle="gold" />
glaze('rocket', { rimStyle: 'bevel', rim: 1 })
```

## Categories

- Development: 85
- Cloud & Data: 34
- AI & Magic: 22
- Security: 56
- Communication: 84
- Time & Alerts: 85
- Analytics: 50
- Media: 92
- Files: 123
- Design: 136
- Navigation: 134
- Interface: 175
- Commerce: 91
- Nature: 55
- People: 61
- Devices: 82
- Everyday: 78
- Settings: 69
- Auth: 30
- Finance: 72
- Travel: 70
- Health: 62
- Education: 46
- Accessibility: 11
- Sports: 67
- Weather: 29
- Food: 56
- Abstract: 60
- Blossom: 68

## Missing an icon? Ask for it

[Open an icon request](https://github.com/WebDevAmey/Glazed-Icons/issues/new?template=icon-request.yml)
or give an existing one a 👍. The board at [/requests](https://glazed-icons.vercel.app/requests/)
lists open requests by votes, and the most-voted ones ship in the next drop (see
[`CHANGELOG.md`](CHANGELOG.md)).

## Contributing

Icons are listed in `src/catalog.py`, one line each: name, glyph source, category, hue and search tags.

```bash
npm install
python3 scripts/abstract.py   # draws the Abstract glyphs into src/glyphs/abstract
python3 scripts/blossom.py    # draws the Blossom flowers into src/glyphs/blossom
npm run icons:extract   # catalog -> src/data.json
npm run build           # data -> svg/, dist/, icons.json
npm test                # build, then run the tests
npm run test:pack       # install the packed package in an empty project and use it
npm run coverage        # how much of each product surface the set covers
```

The catalog grows by product surface (settings, auth, checkout, chat, maps and so on). The
icons each surface needs are listed in [`research/surfaces.md`](research/surfaces.md).

The roadmap and the plans for each workstream are in [`docs/plans`](docs/plans/00-roadmap.md).

Add a line, run both steps, open a pull request. `src/core.mjs` holds the tile recipe. See
[`CONTRIBUTING.md`](https://github.com/WebDevAmey/Glazed-Icons/blob/main/CONTRIBUTING.md).

## Website

The site in `site/` is a Next.js app exported as static HTML: a landing page, a browser
for every icon, a page per icon, docs, a sitemap and share images.

```bash
cd site
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in site/out
```

To deploy on Vercel, import the repo and set the root directory to `site`. Set
`NEXT_PUBLIC_SITE_URL` to your domain so canonical links and the sitemap point at it.

## Credits

Glyphs come from [Tabler Icons](https://tabler.io/icons) (MIT). See `NOTICE`.

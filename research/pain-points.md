# What icon library users struggle with

Researched 2026-12-22. Reaction counts are 👍 on that day, from the GitHub API. Every outside claim links
to its owner. "Tested here" means run against the `dist/` in commit `02d8bf7`. The package
was being rebuilt while this was written, so re-test the four faults below before acting on them.

## Fix first: four faults in Glazed itself

These are the same faults people complain about most in other libraries. All four were tested here.

1. **`npm i glaze-icons` fails.** The npm registry returns 404 for `glaze-icons`. The install line in the
   README, `npx glaze-icons`, and any npm-based CDN link cannot work until it is published.
2. **One React icon ships the whole set.** `import { RocketIcon } from 'glaze-icons/react'` bundles to
   **640 KB minified, 129 KB gzipped** (React excluded; Next's own webpack and terser). Two icons cost the same.
   `make('rocket')` calls `glaze(name)`, which looks the name up in one array holding all 1,008 icons, so
   no bundler can drop the rest. The README says "tree-shakable"; today it is not. Vue, Solid and Angular import `glaze`
   from the same file, so they should behave the same (read in the source, not measured).
3. **React icons fail in server components.** `dist/react.js` uses `useState` and `useEffect` with no
   `'use client'`. Built with the `react-server` condition it reports both exports missing, and rendering
   `RocketIcon` throws. `test/ssr/react.test.mjs` misses this because it only uses `react-dom/server`.
   Not tested inside a real Next.js app.
4. **Icons go blank when an identical one is hidden.** Two tiles with the same name and options share
   gradient and filter IDs. When the first sits in a `display:none` parent (a mobile menu, a closed tab), the
   second loses its fill, gloss and glyph; only the hairline edge is left. Reproduced in Chromium with two
   `glaze('rocket', { size: 96 })` tiles. Safari and Firefox not tested.

**Update, same day.** The uncommitted rebuild of `dist/` already fixes 2 and 3 for React: one icon is 9.6 KB minified,
4 KB gzipped, and `RocketIcon` renders under the `react-server` condition. Faults 1 and 4 are still open: that build has no `idPrefix` or `useId`.
"Glazed today" below describes commit `02d8bf7`.

## Ranked needs

Ranked by strength of evidence, then by how badly Glazed misses it. The order is a judgement.

| # | Need | Evidence | Glazed today | What to build |
| --- | --- | --- | --- | --- |
| 1 | Pay only for the icons you import, with a fast dev server | Tabler "Vite dev mode loads all icon chunks" [217](https://github.com/tabler/tabler-icons/issues/1233); react-icons "Imports everything" [75, 165 comments](https://github.com/react-icons/react-icons/issues/154); Lucide dynamic import slows Next [29](https://github.com/lucide-icons/lucide/issues/1576); lucide-svelte 10× slower reloads [15, open](https://github.com/lucide-icons/lucide/issues/2806). Vercel measured lucide-react at [5.8 s → 3 s](https://vercel.com/blog/how-we-optimized-package-imports-in-next-js) once barrel imports were optimised | **No.** 129 KB gzip for one icon | One module per icon holding its own data; components call `toSvg(iconData)`, not `glaze(name)`. Add `glaze-icons/react/rocket` paths and a bundle-size test. Document `optimizePackageImports`, since Glazed is not on [Next's default list](https://nextjs.org/docs/app/api-reference/config/next-config-js/optimizePackageImports) |
| 2 | Icons that work in server components and new framework versions | Phosphor RSC [20](https://github.com/phosphor-icons/react/issues/54) and [16](https://github.com/phosphor-icons/react/issues/32); Heroicons React 19 [30](https://github.com/tailwindlabs/heroicons/issues/1240); react-icons React 19 types [28](https://github.com/react-icons/react-icons/issues/1006); Lucide with react-email [2, open](https://github.com/lucide-icons/lucide/issues/4245) | **No** for RSC; React 19 yes | Hook-free default icon. Put `scheme="auto"`, `MorphIcon` and anything else with hooks in a `'use client'` file. Add an RSC test |
| 3 | Gradient IDs that never clash | SVGR "unique ids across instances of the same svg" [24](https://github.com/gregberge/svgr/issues/322), "ID collisions" [7](https://github.com/gregberge/svgr/issues/150). Flat libraries avoid this; every Glazed tile depends on it | **Partly.** IDs differ by name and options, not by copy | An `idPrefix` option; `useId()` in React and the equivalent in each wrapper; a counter in the web component. Keep the fixed ID as the default in `glaze()` so output stays byte-identical |
| 4 | Social and brand logos | Heroicons social icons [74 votes](https://github.com/tailwindlabs/heroicons/discussions/491) and [40](https://github.com/tailwindlabs/heroicons/issues/184); Phosphor Bluesky [44, open](https://github.com/phosphor-icons/homepage/issues/446). Lucide's "no new brand icons" post drew [274 reactions](https://github.com/lucide-icons/lucide/issues/670), and [v1 removed them](https://lucide.dev/guide/react/migration) | **No.** Searching github, google or instagram finds nothing. `src/brands/LICENSES.md` records why | Do not ship logos. For a brand search, say why and link to [Simple Icons](https://simpleicons.org) and `/glaze`. Add generic stand-ins (code host, social post, video channel) |
| 5 | Filled as well as outline glyphs | Lucide "Fill icons" [176 votes, its top discussion](https://github.com/lucide-icons/lucide/discussions/458); Tabler "Filled Variations" [21](https://github.com/tabler/tabler-icons/issues/22) | **Partly.** Finishes change the tile, not the glyph | A `variant="filled"` option where Tabler has a filled twin |
| 6 | Everyday missing glyphs | Floppy or save [87 votes](https://github.com/tailwindlabs/heroicons/discussions/476); spinner [66](https://github.com/tailwindlabs/heroicons/issues/131); pin [41](https://github.com/tailwindlabs/heroicons/discussions/454); quote [34](https://github.com/tailwindlabs/heroicons/discussions/506) | **Mostly.** Loader, pin and quote exist. `search('save')` gives bookmark, download and cloud-upload; there is no disk | Add `device-floppy` with the tags save and disk |
| 7 | Clear types and predictable names | Heroicons typing [49](https://github.com/tailwindlabs/heroicons/issues/64); rename table for v2 [21](https://github.com/tailwindlabs/heroicons/issues/750); Lucide renamed icon not found [16](https://github.com/lucide-icons/lucide/issues/3336); auto-import pollution [14](https://github.com/lucide-icons/lucide/issues/1830) | **Mostly.** `GlazeIconName` type, `Icon` suffix on every component, alias policy | Add "did you mean" to the unknown-icon error |
| 8 | An icon chosen by name at run time (CMS, database) | Lucide [29](https://github.com/lucide-icons/lucide/issues/1576); Tabler [10](https://github.com/tabler/tabler-icons/issues/998). Lucide [advises against its own version](https://lucide.dev/guide/react/advanced/dynamic-icon-component): slower builds, more requests, flashing | **Yes, at full size.** `glaze(name)` and `<glaze-icon>` load everything | Keep `glaze(name)` for servers. Add `loadIcon(name)`, one small file per icon, with a `fallback` |
| 9 | React Native | Lucide [24](https://github.com/lucide-icons/lucide/issues/2703), [17](https://github.com/lucide-icons/lucide/issues/2713), [13, open](https://github.com/lucide-icons/lucide/issues/2450) | **No** | A `react-native-svg` target. Check filter support first; the glyph shadow uses `feDropShadow` |
| 10 | A full app icon and favicon set from one design | Current platform docs ask for at least six different files (below). Issue demand is thin: Next favicon build failure [14](https://github.com/vercel/next.js/issues/48603), "Favicon problem" [9, 35 comments](https://github.com/vercel/next.js/issues/4414) | **No.** The studio exports one PNG | `/app-icon` page and `glaze-icons app-icon <name>`. The closest fit to what Glazed looks like, so worth more than its rank |
| 11 | Icons that coding agents can find and install | No upvoted requests found. Supply is strong: [Lucide](https://lucide.dev/llms.txt) and [Tabler](https://tabler.io/llms.txt) publish `llms.txt`; an npm search for "icons mcp" lists over a dozen icon MCP servers, several from this month | **No.** `/llms.txt` returns 404; no registry | `llms.txt`, a `.md` page per icon, and a shadcn registry. shadcn's MCP server then [works with no extra code](https://ui.shadcn.com/docs/registry/mcp). Skip a custom MCP server for now |
| 12 | PNG files and hosted links for email, slides and READMEs | Little issue demand: Tabler PNGs missing [0](https://github.com/tabler/tabler-icons/issues/1280). The platform limits are real (below) | **Partly.** PNG on the site only; nothing in the CLI, no hosted link | "Copy link", "Copy for README" and "Copy for email" buttons; ready-made PNGs at 64, 128 and 512 |

Also seen:

- **Ad blockers hide `fingerprint` files**: Lucide [21](https://github.com/lucide-icons/lucide/issues/2398). Glazed has a `fingerprint` icon,
  so avoid that word in per-icon file names when doing need 1.
- **Accessibility** has little issue demand (Lucide [1, 10 comments](https://github.com/lucide-icons/lucide/issues/477)). Glazed already matches
  [Lucide's advice](https://lucide.dev/guide/react/advanced/accessibility): hidden by default, named on request, label the button.
- **Icons inside inputs** in shadcn: [61](https://github.com/shadcn-ui/ui/issues/1562). A good first registry block.
- **Maintenance**: Phosphor "Any update on the next icon release?" [10](https://github.com/orgs/phosphor-icons/discussions/1058). Weekly drops answer this.
- **Iconify** issues are low-volume; the top one is server rendering in Next, [6](https://github.com/iconify/iconify/issues/234).

## App icon and favicon specs

| File | Exact requirement | Source |
| --- | --- | --- |
| `favicon.ico` | Next: `.ico` only, top level of `app/`, cannot be generated by code. Emits `<link rel="icon" href="/favicon.ico" sizes="any">` | [Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons) |
| Favicon for Google Search | Square, at least 8×8, larger than 48×48 recommended. BMP, GIF, ICO, PNG, JPEG, PPM or TIFF. **SVG is not listed** | [Google](https://developers.google.com/search/docs/appearance/favicon-in-search) |
| `icon.svg` / `icon.png` | Next: `.ico .jpg .jpeg .png .svg`, anywhere in `app/`; or `icon.tsx` | [Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons) |
| `apple-touch-icon.png` | PNG in the site root, or a `<link>`. Sizes shown: 180 (iPhone), 167 and 152 (iPad). This is an archived Apple page. Next: `apple-icon` as `.jpg .jpeg .png`, no SVG | [Apple](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html) |
| Manifest icons | 512×512 if only one; 192, 384 and 1024 also recommended. Square and opaque for best compatibility | [web.dev](https://web.dev/learn/pwa/web-app-manifest) |
| Maskable icon | At least 512×512. Keep the logo in a centred circle with radius 40% of the width; the outer 10% may be cropped. Use a separate file: `"any maskable"` is advised against | [web.dev](https://web.dev/articles/maskable-icon), [size](https://web.dev/learn/pwa/web-app-manifest) |
| Manifest fields | Only `src` is required. Optional: `sizes`, `type`, `purpose` (`any`, `maskable`, `monochrome`; default `any`) | [MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/icons) |
| iOS, iPadOS, macOS | 1024×1024, **square and unmasked**. Appearances: default, dark, clear light/dark, tinted light/dark; the system makes any you leave out | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/app-icons) |
| watchOS / visionOS / tvOS | 1088×1088 / 1024×1024 / 800×480 | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/app-icons) |
| Icon Composer layers | SVG preferred. Remove blurs, shadows, specular, opacity, background colours and gradients. No canvas mask | [Apple](https://developer.apple.com/documentation/xcode/creating-your-app-icon-using-icon-composer) |
| Xcode asset catalog variants | Dark: transparent background. Tinted: grayscale | [Apple](https://developer.apple.com/documentation/xcode/configuring-your-app-icon) |
| Android adaptive icon | Foreground and background layers, 108×108 dp each, optional monochrome layer. Logo 48 to 66 dp; the outer 18 dp per side is reserved. No mask or outline shadow | [Android](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive) |
| Google Play listing | 512×512, 32-bit PNG, sRGB, 1024 KB max, full square. Play adds the 30% corner radius and the shadow | [Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) |

**What this means for Glazed.** A normal tile is wrong for the stores: rounded corners, rim and shadow are what the
platforms add themselves. An app-icon export needs a full-bleed mode:

- radius 0, no rim, no hairline edge, no outer shadow;
- the glyph's farthest corner inside the 40% circle: on the 32 grid that is a radius of 12.8, so a square glyph
  box can be at most 18.1 units (the default 17 fits, Abstract's 20 may not);
- for Apple, the glyph alone as an SVG layer plus the background colour as a value to enter in Icon Composer.

Suggested files: `favicon.ico`, `icon.svg`, `apple-icon.png` (180), `icon-192.png`, `icon-512.png`,
`icon-maskable-512.png`, `manifest.webmanifest`, `ios-1024.png`, `ios-1024-dark.png`, `ios-1024-tinted.png`,
`play-512.png`, and Android foreground, background and monochrome layers. This list is a proposal, not one platform's rule.

## shadcn registry specs

Sources: [registry.json](https://ui.shadcn.com/docs/registry/registry-json), [registry-item.json](https://ui.shadcn.com/docs/registry/registry-item-json), and the
schemas for [registry](https://ui.shadcn.com/schema/registry.json) and [item](https://ui.shadcn.com/schema/registry-item.json).

**`registry.json`**

- Required in the root file: `name`, `homepage`, and at least one of `items` or `include`.
- `include` lists relative paths to other `registry.json` files. Item names must be unique across all of them.

**`registry-item.json`**

- Required: `name`, `type`. A `registry:font` item also needs `font`.
- `type`: `registry:` + `lib`, `block`, `component`, `ui`, `hook`, `theme`, `page`, `file`, `style`, `base`, `font` or `item`.
- Each entry in `files` needs `path` and `type`. `registry:page` and `registry:file` also need `target`.
- Optional: `title`, `description`, `author`, `dependencies`, `devDependencies`, `registryDependencies`, `files`, `cssVars`, `css`,
  `envVars`, `meta`, `docs`, `categories`, `tailwind` (deprecated). `iconLibrary`, `style`, `baseColor` and `theme` are for `registry:base` only.
- `target` may start with `@components/`, `@ui/`, `@lib/`, `@hooks/`, or `~/` for the project root.

A Glazed item as served at `/r/rocket.json`:

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "rocket",
  "type": "registry:ui",
  "title": "Rocket",
  "description": "Glossy rocket tile. Use for launch, deploy, ship.",
  "categories": ["development"],
  "files": [
    {
      "path": "registry/rocket.tsx",
      "type": "registry:ui",
      "target": "@ui/glaze/rocket.tsx",
      "content": "..."
    }
  ]
}
```

**Ways to install**

- Direct: `npx shadcn@latest add https://glazed-icons.vercel.app/r/rocket.json`
- Namespace, in the user's `components.json`: `"registries": { "@glaze": "https://glazed-icons.vercel.app/r/{name}.json" }`,
  then `npx shadcn@latest add @glaze/rocket` ([docs](https://ui.shadcn.com/docs/registry/namespace)).
- From GitHub with no hosting: a root `registry.json` allows `npx shadcn@latest add WebDevAmey/Glazed-Icons/rocket` ([docs](https://ui.shadcn.com/docs/registry/github)).

**MCP.** shadcn's server needs the index at `/r/registry.json` ([docs](https://ui.shadcn.com/docs/registry/mcp)).

**Directory listing.** Add an entry to shadcn's `directory.json` by pull request. The registry must be open source, public, valid and
flat, and `files` in the index must not contain `content` ([docs](https://ui.shadcn.com/docs/registry/registry-index)).

## llms.txt spec

From [llmstxt.org](https://llmstxt.org/), v2.1, modified 2026-11-28. Sections go in this order:

1. `# Name` (the only required part)
2. `> One-paragraph summary`
3. Optional `Base URL: https://…/`
4. Any text, lists or H3s (H1 and H2 are reserved)
5. `## Section` headings, each with a list of `- [name](url): notes`

Links should go to Markdown versions: `/docs/page.md`, and `/docs/index.md` for a folder. Pages should carry
`<link rel="alternate" type="text/markdown">` for their Markdown copy and `<link rel="describedby">` for the `llms.txt`. The file should be small enough
to fit in context, so link to an icon index instead of listing 1,008 icons.

## Where SVG works and where PNG is needed

| Place | What the source says | Use |
| --- | --- | --- |
| Email, inline `<svg>` | Unsupported in Gmail, Outlook and Yahoo; works in Apple Mail on iOS. Most tests date from 2020 ([caniemail](https://www.caniemail.com/features/html-svg/)) | Never inline. The README suggests `toAnimatedSvg` for email; that needs a warning |
| Email, `<img src="x.svg">` | Gmail shows it turned into a PNG (tested 2026-09); Outlook, Apple Mail and Yahoo support it; Mail.ru does not ([caniemail](https://www.caniemail.com/features/image-svg/)) | Hosted PNG is safest |
| GitHub | Displays SVG and PNG. No scripts or animation in SVG; "SVGs on GitHub may not render" in Firefox ([files](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files)). Relative paths advised for images in the repo ([syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)) | Static SVG or PNG |
| Notion | SVG, PNG, ICO and WEBP are supported file types ([help](https://www.notion.com/help/images-files-and-media)) | Either |
| Google Slides API | PNG, JPEG or GIF only, under 50 MB and 25 megapixels ([docs](https://developers.google.com/workspace/slides/api/guides/add-image)) | PNG |
| PowerPoint, Word, Excel | Microsoft 365 inserts and edits SVG ([support](https://support.microsoft.com/en-us/office/graphics-visuals/edit-svg-images-in-microsoft-365)) | SVG |

**Hosted links.** jsDelivr's patterns are `/npm/package@version/file` and `/gh/user/repo@version/file` ([README](https://github.com/jsdelivr/jsdelivr)).
The GitHub form works today: `https://cdn.jsdelivr.net/gh/WebDevAmey/Glazed-Icons@main/svg/rocket.svg` returned 200.
Pin a tag instead of `main` for links that must not change. The npm form needs the package published.

## Could not verify

- Slides' upload dialog: Google's API page is clear, but the rule for the app itself was found only in community threads.
- How Glazed's gradients and `feDropShadow` look in Notion, PowerPoint, Gmail's converted PNG or React Native.
- Whether the server component failure shows the same error inside a real Next.js build.
- Whether an official MCP server exists for Lucide or Iconify. Only third-party ones turned up
  (such as [this one](https://github.com/lucide-icons/lucide/discussions/4250)); absence was not proven.
- GitHub reactions favour older issues and people who file issues. They say little about designers.

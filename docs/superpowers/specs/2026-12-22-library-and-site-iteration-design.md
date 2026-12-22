# Library and site iteration

**Goal:** make Glazed Icons easier to find, install and use, and give people more to do with a tile.

## What people struggle with, and what we do

| Problem | Answer |
| --- | --- |
| The icon they need is missing | 2,083 icons in 29 categories, up from 342 |
| They know the name from another set | Search, CLI and `resolveName()` accept Material Symbols, Heroicons and Lucide names |
| The install command fails | Install from GitHub until the first npm release. The commands live in `SITE` in `site/lib/tile.ts`; the README, docs text and `llms.txt` in `sync.mjs` also name it |
| Icons make the bundle large | One constant per icon: about 4 KB gzipped for one React icon |
| They need several icons at once | "Select several" on the icons page: download, copy import, copy command |
| They want to own the code | shadcn registry at `/r/<name>.json` |
| AI agents guess names | `llms.txt` and `icons.txt` |
| They need a favicon and app icons | App icon maker at `/app-icon/`: web, iOS and Android in one zip |
| They look for brand logos | A plain answer that points to Simple Icons and the glaze page |

## Rules for the site

- Only the main navbar stays on screen while scrolling.
- Every action takes one click. Download buttons sit with the preview they act on.
- Pages load the full icon set only when they need it; `site/lib/featured.ts` serves the rest.

## How it is built

- `site/scripts/sync.mjs` writes the generated data, registry and text files on every build.
- `site/lib/appicon.ts` draws every app icon file in the browser. Nothing is uploaded.
- `src/glaze-any.mjs` turns exports from drawing apps into plain SVG, then removes unsafe parts.

## Not included

- Brand logos: they belong to their owners.
- React Native components.
- An npm release: it needs the owner's npm account.

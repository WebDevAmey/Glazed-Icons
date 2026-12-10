# Brand tiles: what each brand allows

Status: **research only. No brand tiles ship yet.** Brand tiles are blocked until a person
reviews this file and, where needed, asks the brand for permission.

Researched December 2026 by reading each brand's public guideline page. This is a working note,
not legal advice. Guidelines change; check the linked page again before shipping anything.

## Why the Glazed treatment is the hard part

A Glazed tile is not the logo on its own. It puts the glyph in a rounded tile, adds a gradient,
a gloss, a rim and a drop shadow, and draws the glyph in white (or a chosen ink). Most brand
guidelines allow a logo to be shown *as supplied* to refer to the product, and forbid exactly
these changes: recolouring, adding effects such as gradients or shadows, and combining the mark
with other design elements. So "the brand lets people link to it" is not enough. A brand counts
as allowed here only if its rules permit a modified or recoloured mark inside a container.

The glyph source would be [Simple Icons](https://simpleicons.org). Its SVG paths are CC0, but its
own disclaimer is that the CC0 covers the drawings only: the marks stay the brands' trademarks.
Simple Icons is not installed in this repo yet.

## Legend

- **allowed**: the guidelines permit a modified, recoloured mark in a tile. (None found yet.)
- **allowed with rules**: modification is permitted under stated conditions; still needs review.
- **not allowed**: the guidelines forbid recolouring, effects, containers or any modification,
  or require written permission for any use.
- **not verified**: the guideline page was not read in this pass (link from Simple Icons data
  where available). Treat as not allowed until read.

## Findings

| Brand | Guideline | Verdict | What the page says |
| --- | --- | --- | --- |
| GitHub | [brand.github.com/foundations/logo](https://brand.github.com/foundations/logo) | not allowed | Logo may link to a profile or show an integration, but no colour changes, no effects such as shadows or gradients, no combining with other design elements. |
| Figma | [figma.com/using-the-figma-brand](https://www.figma.com/using-the-figma-brand/) | not allowed | May identify Figma or show compatibility; the marks must not be modified in any way. |
| Discord | [discord.com/branding](https://discord.com/branding) | not allowed | Logo only in colour, black or white; recolouring and reconfiguring are explicitly forbidden; other uses need permission. |
| npm | [docs.npmjs.com/policies/logos-and-usage](https://docs.npmjs.com/policies/logos-and-usage) | not allowed | Every use of the npm logos needs permission from npm, Inc. |
| PostgreSQL | [postgresql.org/about/policies/trademarks](https://www.postgresql.org/about/policies/trademarks/) | not allowed | Logo use outside recognised community events and groups needs approval; no modification; not shown alongside other logos. |
| Python | [python.org/community/logos](https://www.python.org/community/logos/) | not allowed (ask first) | Unmodified logo may show Python support without permission; derived versions need PSF approval (psf-trademarks@python.org). A good candidate to ask. |
| TypeScript | [typescriptlang.org/branding](https://www.typescriptlang.org/branding) | not allowed | Do not modify the shape; a one-colour variant is supplied, but arbitrary recolouring is not addressed. |
| Tailwind CSS | [tailwindcss.com/brand](https://tailwindcss.com/brand) | not verified for tiles | Mark offered for articles and tutorials; modification and recolouring are not addressed, so not clearly allowed. |
| Rust | [Rust Foundation logo policy](https://rustfoundation.org/policies/logo-policy-and-media-guide/) | allowed with rules | Artwork is CC-BY (credit, link, state changes); trademark policy allows referential use; modified marks must be disclosed and must not look official. Closest to allowed; still needs review. |
| Go | [go.dev/brand](https://go.dev/brand) | not verified | Logo is copyright the Go authors, usage in the brand book (not read). The gopher is CC-BY 4.0, but it is a mascot, not the logo. |
| Node.js | [nodejs.org/en/about/branding](https://nodejs.org/en/about/branding) | not verified | Branding page defers to the OpenJS Foundation trademark policy (a PDF, not read in this pass). |
| Vue | [vuejs/art README](https://github.com/vuejs/art) | not allowed for this package | Simple Icons records the artwork licence as CC-BY-NC-SA-4.0; non-commercial and share-alike do not fit an MIT package. |
| X | [about.x.com brand toolkit](https://about.x.com/en/who-we-are/brand-toolkit) | not verified | Page refused automated reading (HTTP 403). |
| GitLab | [GitLab trademark guidelines](https://about.gitlab.com/handbook/marketing/corporate-marketing/brand-activation/trademark-guidelines/) | not verified | |
| Docker | [Docker media resources](https://www.docker.com/company/newsroom/media-resources/) | not verified | |
| Redis | [brand.redis.io](https://brand.redis.io/) | not verified | |
| Vercel | [vercel.com/geist/brands](https://vercel.com/geist/brands) | not verified | |
| YouTube | [YouTube brand resources](https://www.youtube.com/howyoutubeworks/resources/brand-resources/#logos-icons-and-colors) | not verified | |
| Instagram | [Meta brand resources](https://about.meta.com/brand/resources/instagram) | not verified | |
| Slack | none found | not verified | No entry found in Simple Icons data in this pass. |
| Notion | none listed | not verified | Simple Icons lists no guideline link. |
| Linear | none listed | not verified | Simple Icons lists no guideline link. |
| Stripe | none listed | not verified | Simple Icons lists no guideline link. |
| Svelte | none listed | not verified | Simple Icons lists no guideline link. |
| React | none listed | not verified | Simple Icons lists no guideline link. |
| Kubernetes | none listed | not verified | Simple Icons lists no guideline link. |
| Google Cloud | none listed | not verified | Simple Icons lists no guideline link. |
| OpenAI | none found | not verified | No entry found in Simple Icons data in this pass. |
| Anthropic | none listed | not verified | In Simple Icons with no guideline link. |
| AWS | n/a | not available | Simple Icons' contributing guide lists Amazon / AWS among brands it will not add. |
| Azure | n/a | not available | Removed from Simple Icons in v13 with other Microsoft icons; Microsoft is on its "will not add" list. |
| LinkedIn | n/a | not available | Removed from Simple Icons in v14; listed under Microsoft on its "will not add" list. |

Brand colours recorded by Simple Icons (for later, if a brand allows tiles): GitHub `#181717`,
GitLab `#FC6D26`, Figma `#F24E1E`, Discord `#5865F2`, Docker `#6172FF`, Go `#00ADD8`,
Instagram `#FF0069`, Kubernetes `#326CE5`, Linear `#5E6AD2`, Node.js `#5FA04E`, Notion `#000000`,
npm `#CB3837`, PostgreSQL `#4169E1`, Python `#3776AB`, React `#61DAFB`, Redis `#FF4438`,
Rust `#000000`, Stripe `#635BFF`, Svelte `#FF3E00`, Tailwind CSS `#06B6D4`, TypeScript `#3178C6`,
Vercel `#000000`, Vue.js `#4FC08D`, X `#000000`, YouTube `#FF0000`, Anthropic `#191919`.

## What would unblock brand tiles

1. A person reads the "not verified" pages and fills in their verdicts.
2. For brands that forbid modification but allow referential use (GitHub, Figma, Discord,
   Python, TypeScript), choose one of:
   - ask the brand for written permission for the glazed treatment (Python and Rust are the
     most likely to say yes), or
   - offer a different, compliant treatment: the unmodified mark in its own colour on a plain,
     neutral tile with no gloss, gradient or shadow on the mark itself, and check that this is
     acceptable to each brand.
3. Only then install `simple-icons` as a dev dependency, add a separate `glaze-icons/brands`
   entry point (so the main bundle stays brand-free), use the brand colour via `color`, set
   `category: 'Brands'`, and add the README line: "Brand tiles follow each brand's guidelines.
   Check them before use in ads."

# Framework compatibility

Every wrapper is server-rendered by `test/ssr/*.test.mjs` and must produce exactly the SVG that
`glaze()` returns. `.github/workflows/framework-canary.yml` runs the same tests every Monday
against each framework's `latest` and `next` dist-tags. It opens an issue when one fails and
refreshes the table below when `latest` passes.

**Release rule:** a new major of any framework below gets a tested Glazed release within 7 days.

## Tested versions

<!-- canary:begin -->
| Framework | Tested with | Server render |
| --- | --- | --- |
| React | `react@19.3.1`, `react-dom@19.3.1` | react-dom/server renderToStaticMarkup |
| Vue | `vue@3.5.47` | vue/server-renderer renderToString |
| Svelte | `svelte@5.60.2` | svelte/compiler (server) + svelte/server render |
| Solid | `solid-js@2.0.5`, `@solidjs/web@2.0.5` | @solidjs/web renderToString |
| Angular | `@angular/core@22.3.3`, `@angular/common@22.3.3`, `@angular/compiler@22.3.3`, `@angular/compiler-cli@22.3.3`, `@angular/platform-browser@22.3.3`, `@angular/platform-server@22.3.3` | Angular linker + @angular/platform-server renderApplication |

Node 22.23.1, 2026-12-10.
<!-- canary:end -->

Also passed on the `next` channel (2026-12-10): `@angular/*@22.4.0-next.1`. The other
frameworks had no `next` tag newer than `latest` that day.

## How each wrapper ships

| Entry | Ships as | Peer range declared | Notes |
| --- | --- | --- | --- |
| `glaze-icons/react` | ESM, `forwardRef` components | `react >=17` | |
| `glaze-icons/vue` | ESM, `defineComponent` + `h` render functions | `vue >=3.3` | `class`, `style` and listeners fall through. |
| `glaze-icons/solid` | ESM, `createComponent(Dynamic, …)`, no JSX | `solid-js >=2`, `@solidjs/web >=2` | Solid 2 only (`solid-js/web` became `@solidjs/web`). |
| `glaze-icons/svelte` | `.svelte` sources behind the `svelte` export condition | `svelte >=5` | Compiled by your app's Svelte, so never pinned to the internals of the compiler we built with. Uses runes (`$props`, `$derived`). |
| `glaze-icons/angular` | ESM in Angular's partial-compilation format (`ɵɵngDeclareComponent`) | `@angular/core >=17.1` | Linked by the Angular CLI like any ng-packagr library. Standalone components with signal inputs: `<glaze-rocket-icon [size]="40" hue="pink" />` or `<glaze-icon-ng name="rocket" />`. |
| `glaze-icons/element` | Custom element | none | Any framework, plain HTML. |

Only the versions in the table are tested. The lower bounds of the peer ranges are the first
releases with the APIs each wrapper uses, not tested versions.

Known difference: Angular's server DOM writes `<feDropShadow>` as `<fedropshadow>`. Browsers
restore SVG tag case when they parse the page, so the rendered tile is identical.

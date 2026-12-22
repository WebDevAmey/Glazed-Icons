// Copies the icon data and the tile recipe from the library into the site,
// so the site always renders exactly what the package ships.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(site, '..', 'src');
const lib = path.join(site, 'lib', 'generated');
fs.mkdirSync(lib, { recursive: true });

const data = JSON.parse(fs.readFileSync(path.join(src, 'data.json'), 'utf8'));
data.icons = data.icons.map(({ name, category, hue, tags, style, body, ink, glyph, multi, shadow, palette, thin }) => ({ name, category, hue, tags, style, body, ...(ink && { ink }), ...(glyph && { glyph }), ...(multi && { multi }), ...(shadow !== undefined && { shadow }), ...(palette && { palette }), ...(thin && { thin }) }));
// plan 05: simplified 16-grid glyphs for tiles under 20px, same as scripts/build.mjs
const smallDir = path.join(src, 'glyphs', 'small');
for (const f of fs.existsSync(smallDir) ? fs.readdirSync(smallDir).filter((x) => x.endsWith('.svg')) : []) {
  const ic = data.icons.find((i) => i.name === f.slice(0, -4));
  if (ic) ic.small = fs.readFileSync(path.join(smallDir, f), 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').trim();
}
// The icons and the hues are separate files: most components only need the hues.
const write = (f, v) => fs.writeFileSync(path.join(lib, f), JSON.stringify(v));
write('data.json', data.icons);
write('hues.json', data.hues);
write('meta.json', { count: data.icons.length, categories: [...new Set(data.icons.map((i) => i.category))] });
for (const f of ['core.mjs', 'meaning.mjs', 'synonyms.json', 'aliases.json', 'install.json']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
// plan 05: recommended labels for the size strip and label preview
fs.copyFileSync(path.join(src, 'labels.json'), path.join(lib, 'labels.json'));
fs.copyFileSync(path.join(site, '..', 'research', 'recognition', 'results.json'), path.join(lib, 'recognition.json'));
// Kits (plan 09): every src/kits/*.json in one file, plus the reviewed labels they show.
const kitDir = path.join(src, 'kits');
const kits = fs.existsSync(kitDir) ? fs.readdirSync(kitDir).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(kitDir, f), 'utf8'))) : [];
write('kits.json', kits);
// Icons shown by parts that must stay light (kits, demos, toasts). See lib/featured.ts.
const FEATURED = ['flower', 'rocket', 'sparkles', 'home', 'search', 'bell', 'mail', 'calendar', 'settings', 'user', 'heart', 'star', 'camera', 'map-pin', 'lock', 'folder', 'chart-pie', 'cloud', 'shopping-cart', 'message', 'bolt', 'package', 'download', 'copy', 'check', 'palette', 'leaf', 'flame', 'music', 'coffee', 'ghost', 'planet', 'brain', 'wallet', 'compass', 'orbit', 'kamal', 'marigold', 'book', 'diamond'];
const wanted = new Set([...FEATURED, ...kits.flatMap((k) => k.icons.map((i) => (typeof i === 'string' ? i : i.name)))]);
write('featured.json', Object.fromEntries(data.icons.filter((i) => wanted.has(i.name)).map((i) => [i.name, i])));
// The docs render live examples of these with the real library code.
for (const f of ['theme.mjs', 'glaze-any.mjs']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
// Motion (plan 07): motion.mjs imports glaze() from './index.js', so give it a small one.
for (const f of ['motion.mjs', 'motion.css']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
fs.writeFileSync(path.join(lib, 'index.js'), `import icons from './data.json';
import hues from './hues.json';
import { toSvg, RADII, radiusPercent } from './core.mjs';
export { RADII, radiusPercent };
const byName = new Map(icons.map((i) => [i.name, i]));
export function glaze(name, opts) {
  const icon = byName.get(name);
  if (!icon) throw new Error('glaze-icons: unknown icon "' + name + '"');
  return toSvg(icon, hues, opts);
}
`);
console.log(`synced ${data.icons.length} icons`);

// --- glaze any (plan 02): the glazeSvg recipe, plus Tabler outline glyphs for the /glaze picker.
// The glyphs are written to public/ and fetched only when the picker opens, so the page stays light.
const tabler = path.join(site, '..', 'node_modules', '@tabler', 'icons');
const glyphsOut = path.join(site, 'public', 'glyphs');
fs.mkdirSync(glyphsOut, { recursive: true });
if (fs.existsSync(path.join(tabler, 'icons', 'outline'))) {
  const dir = path.join(tabler, 'icons', 'outline');
  const glyphs = {};
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort()) {
    const inner = /<svg[^>]*>([\s\S]*)<\/svg>/.exec(fs.readFileSync(path.join(dir, f), 'utf8'))?.[1] ?? '';
    glyphs[f.slice(0, -4)] = inner.replace(/<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*\/>/, '').replace(/\s*\n\s*/g, '').replace(/\s+\/>/g, '/>');
  }
  const { version } = JSON.parse(fs.readFileSync(path.join(tabler, 'package.json'), 'utf8'));
  const license = fs.readFileSync(path.join(tabler, 'LICENSE'), 'utf8');
  fs.writeFileSync(path.join(glyphsOut, 'tabler-outline.json'), JSON.stringify({ source: 'Tabler Icons', version, license, glyphs }));
  console.log(`synced ${Object.keys(glyphs).length} tabler glyphs`);
} else {
  fs.writeFileSync(path.join(glyphsOut, 'tabler-outline.json'), JSON.stringify({ source: 'Tabler Icons', version: null, license: '', glyphs: {} }));
  console.warn('tabler icons not installed; the /glaze picker will be empty');
}

// --- files for other tools: the shadcn registry, llms.txt and a plain icon index ---
// Written to public/, so they are served as they are and never imported by a page.
const { toSvg } = await import('../../src/core.mjs');
const pub = path.join(site, 'public');
const URL_ = (process.env.NEXT_PUBLIC_SITE_URL || 'https://glazed-icons.vercel.app').replace(/\/$/, '');
const REPO = 'https://github.com/WebDevAmey/Glazed-Icons';
const pascal = (n) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
const source = JSON.parse(fs.readFileSync(path.join(src, 'install.json'), 'utf8'));
const labels = JSON.parse(fs.readFileSync(path.join(src, 'labels.json'), 'utf8'));
const words = (n) => n.replace(/-/g, ' ');

/** One icon as a component the reader owns. useId keeps the SVG's ids apart when it is used twice. */
function registryFile(ic) {
  const C = `${pascal(ic.name)}Icon`;
  const svg = toSvg(ic, data.hues, { size: 32 }).replace(' width="32" height="32"', ' width="100%" height="100%"');
  const id = svg.match(/id="(glz-[^"]+)-f"/)[1];
  return `import { useId, type ComponentProps } from "react"

// ${words(ic.name)}, from Glazed Icons (MIT). Yours to edit: it imports nothing from the library.
const SVG = ${JSON.stringify(svg.replaceAll(id, '__ID__'))}

export function ${C}({ size = 32, title, style, ...props }: ComponentProps<"span"> & { size?: number }) {
  const id = useId().replace(/[^\\w-]/g, "")
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ display: "inline-flex", width: size, height: size, lineHeight: 0, ...style }}
      {...props}
      dangerouslySetInnerHTML={{ __html: SVG.replaceAll("__ID__", "glz-" + id) }}
    />
  )
}
`;
}
const rDir = path.join(pub, 'r');
fs.rmSync(rDir, { recursive: true, force: true });
fs.mkdirSync(rDir, { recursive: true });
const items = data.icons.map((ic) => ({
  name: ic.name,
  type: 'registry:component',
  title: labels[ic.name] ?? words(ic.name),
  description: `Glossy ${words(ic.name)} tile. ${ic.category}: ${ic.tags.join(', ')}.`,
  categories: [ic.category],
  files: [{ path: `registry/icons/${ic.name}-icon.tsx`, type: 'registry:component', target: `components/icons/${ic.name}-icon.tsx` }],
}));
items.forEach((item, i) => {
  const files = [{ ...item.files[0], content: registryFile(data.icons[i]) }];
  fs.writeFileSync(path.join(rDir, `${item.name}.json`), JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item, files }));
});
fs.writeFileSync(path.join(rDir, 'registry.json'), JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'glazed-icons', homepage: URL_, items }));

const byCat = new Map();
for (const i of data.icons) byCat.set(i.category, [...(byCat.get(i.category) ?? []), i]);
fs.writeFileSync(path.join(pub, 'icons.txt'), `# Glazed Icons: every icon name, by category, with search tags\n\n${[...byCat].map(([c, list]) => `## ${c}\n${list.map((i) => `${i.name}: ${i.tags.join(' ')}`).join('\n')}`).join('\n\n')}\n`);
fs.copyFileSync(path.join(site, '..', 'README.md'), path.join(pub, 'docs.md'));
fs.writeFileSync(path.join(pub, 'llms.txt'), `# Glazed Icons

> ${data.icons.length} glossy app-tile icons (MIT). Each one is a finished, full-colour tile: gradient, gloss, rim and glyph. Use them for feature grids, launchers, onboarding, settings and empty states. Use a line icon set for dense toolbars and tables.

Install: \`${source.install}\`. The package name is \`glaze-icons\`.

- React: \`import { RocketIcon } from 'glaze-icons/react'\`, then \`<RocketIcon size={40} />\`. The component name is the icon name in PascalCase plus \`Icon\`. Tiles render in server components.
- Any other JavaScript: \`import rocket from 'glaze-icons/icons/rocket'; import { tile } from 'glaze-icons/tile'; tile(rocket, { size: 40 })\` returns an SVG string.
- Vue, Solid, Svelte and Angular: \`glaze-icons/vue\`, \`/solid\`, \`/svelte\`, \`/angular\`, with the same component names.
- No install: \`https://cdn.jsdelivr.net/gh/WebDevAmey/Glazed-Icons@main/svg/rocket.svg\`
- shadcn: \`npx shadcn@latest add ${URL_}/r/rocket.json\`
- Options: size, hue (${Object.keys(data.hues).join(', ')}), color (any hex), radius (sharp, soft, round, circle), finish (glass, flat, outline, duotone, bare), scheme (light, dark, auto), title.
- One look for the app: \`configure({ radius: 'round', hues: { brand: '#0ea5e9' } })\` from \`glaze-icons\`, once, before the first render.
- Restyle from CSS: pass \`cssVars\`, then set --glaze-from, --glaze-to, --glaze-base, --glaze-ink, --glaze-gloss or --glaze-rim.
- Your own SVG as a component: \`createIcon(defineIcon('acme', svg, { hue: 'teal' }))\`, with \`createIcon\` from \`glaze-icons/react\` and \`defineIcon\` from \`glaze-icons/tile\`.
- Check that a name exists in the icon list before using it. \`resolveName('magnifying-glass')\` turns Material Symbols, Heroicons and Lucide names into names from this set.
- Brand logos are not included. Use Simple Icons for the glyph and \`glazeSvg(svg)\` for the tile.

## Docs

- [Documentation](${URL_}/docs.md): every option, framework and CLI command
- [Icon list](${URL_}/icons.txt): all names by category, with search tags
- [shadcn registry](${URL_}/r/registry.json): one component per icon

## Optional

- [Source](${REPO}): catalog, recipe and tests
- [Changelog](${REPO}/blob/main/CHANGELOG.md): what changed in each version
`);
console.log(`wrote ${items.length} registry items, icons.txt, docs.md and llms.txt`);

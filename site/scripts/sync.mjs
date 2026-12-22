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
fs.writeFileSync(path.join(lib, 'data.json'), JSON.stringify(data));
for (const f of ['core.mjs', 'meaning.mjs', 'synonyms.json', 'aliases.json']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
// plan 05: recommended labels for the size strip and label preview
fs.copyFileSync(path.join(src, 'labels.json'), path.join(lib, 'labels.json'));
fs.copyFileSync(path.join(site, '..', 'research', 'recognition', 'results.json'), path.join(lib, 'recognition.json'));
// Kits (plan 09): every src/kits/*.json in one file, plus the reviewed labels they show.
const kitDir = path.join(src, 'kits');
const kits = fs.existsSync(kitDir) ? fs.readdirSync(kitDir).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(kitDir, f), 'utf8'))) : [];
fs.writeFileSync(path.join(lib, 'kits.json'), JSON.stringify(kits));
// The docs render live examples of these with the real library code.
for (const f of ['theme.mjs', 'glaze-any.mjs']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
// Motion (plan 07): motion.mjs imports glaze() from './index.js', so give it a small one.
for (const f of ['motion.mjs', 'motion.css']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
fs.writeFileSync(path.join(lib, 'index.js'), `import data from './data.json';
import { toSvg, RADII, radiusPercent } from './core.mjs';
export { RADII, radiusPercent };
const byName = new Map(data.icons.map((i) => [i.name, i]));
export function glaze(name, opts) {
  const icon = byName.get(name);
  if (!icon) throw new Error('glaze-icons: unknown icon "' + name + '"');
  return toSvg(icon, data.hues, opts);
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

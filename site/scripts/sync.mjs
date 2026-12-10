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
data.icons = data.icons.map(({ name, category, hue, tags, style, body, ink, glyph, multi, shadow, palette }) => ({ name, category, hue, tags, style, body, ...(ink && { ink }), ...(glyph && { glyph }), ...(multi && { multi }), ...(shadow !== undefined && { shadow }), ...(palette && { palette }) }));
// plan 05: simplified 16-grid glyphs for tiles under 20px, same as scripts/build.mjs
const smallDir = path.join(src, 'glyphs', 'small');
for (const f of fs.existsSync(smallDir) ? fs.readdirSync(smallDir).filter((x) => x.endsWith('.svg')) : []) {
  const ic = data.icons.find((i) => i.name === f.slice(0, -4));
  if (ic) ic.small = fs.readFileSync(path.join(smallDir, f), 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').trim();
}
fs.writeFileSync(path.join(lib, 'data.json'), JSON.stringify(data));
for (const f of ['core.mjs', 'meaning.mjs', 'synonyms.json']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
// plan 05: recommended labels for the size strip and label preview
fs.copyFileSync(path.join(src, 'labels.json'), path.join(lib, 'labels.json'));
fs.copyFileSync(path.join(site, '..', 'research', 'recognition', 'results.json'), path.join(lib, 'recognition.json'));
// Kits (plan 09): every src/kits/*.json in one file, plus the reviewed labels they show.
const kitDir = path.join(src, 'kits');
const kits = fs.existsSync(kitDir) ? fs.readdirSync(kitDir).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(kitDir, f), 'utf8'))) : [];
fs.writeFileSync(path.join(lib, 'kits.json'), JSON.stringify(kits));
fs.copyFileSync(path.join(src, 'labels.json'), path.join(lib, 'labels.json'));
// The docs render live examples of these with the real library code.
for (const f of ['theme.mjs', 'glaze-any.mjs']) fs.copyFileSync(path.join(src, f), path.join(lib, f));
console.log(`synced ${data.icons.length} icons`);

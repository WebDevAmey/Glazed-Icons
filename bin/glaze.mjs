#!/usr/bin/env node
// glaze-icons add rocket sparkles --react --out src/icons
// glaze-icons list money
// glaze-icons glaze ./my-svgs --out src/glazed --react
// Copies single icons into your project as files you own: no runtime import, fully editable.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { glaze, glazeSvg, icons, search, labelFor, resolveName, theme } from '../dist/index.js';

const HELP = `glaze-icons

  add <names...>   write icons into your project as files you own
                   names from Material, Heroicons and Lucide work too
      --kit <id>       add every icon of a kit, e.g. --kit settings
      --svg | --react | --vue | --svelte | --html   file type (default svg)
      --out <dir>      where to write (default ./glaze-icons)
      --hue <hue>      tile hue, e.g. pink
      --color <hex>    any brand colour instead of a hue
      --size <px>      default size (default 32)
      --radius <r>     sharp | soft | round | circle | 0-16
      --theme <hex>    a brand theme from one colour (saved in glaze.config.json)
      -y, --yes        do not ask questions on the first run
                   the first add saves glaze.config.json (file type, folder, theme) and
                   records every file, so later adds need only names
  upgrade          re-render every recorded file with the current recipe; your edits
                   outside the /* glaze:begin */ ... /* glaze:end */ block are kept
  list [words]     find icons by meaning, e.g. "list delete" or "list money"
  glaze <dir>      glaze every SVG in a folder (your own icons, Lucide, Figma exports)
      --out <dir>      where to write (default ./glazed)
      takes the same file type and tile options as add
`;

const FORMATS = ['svg', 'react', 'vue', 'svelte', 'html'];
// Component files keep the tile in a marked block; `upgrade` rewrites only that block.
const BEGIN = '/* glaze:begin */', END = '/* glaze:end */';
const BLOCK = /\/\* glaze:begin \*\/[\s\S]*?\/\* glaze:end \*\//;
export const CONFIG = 'glaze.config.json';
const pascal = (n) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
const names = new Set(icons.map((i) => i.name));

function parse(argv) {
  const args = { _: [], opts: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (FORMATS.includes(a.slice(2)) && a.startsWith('--')) args.format = a.slice(2);
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--theme') args.theme = argv[++i];
    else if (a === '--kit' || a === '--all-kit') (args.kits ??= []).push(argv[++i]);
    else if (['--hue', '--color', '--radius', '--size'].includes(a)) {
      const v = argv[++i];
      const k = a.slice(2);
      args.opts[k] = k === 'size' || (k === 'radius' && /^\d+$/.test(v)) ? Number(v) : v;
    } else if (a === '-y' || a === '--yes') args.yes = true;
    else if (a === '-h' || a === '--help') args.help = true;
    else args._.push(a);
  }
  return args;
}

/**
 * One file in one format: [file name, contents]. `render(opts)` returns the tile SVG, so the same
 * templates serve built-in icons and glazed SVGs.
 */
export function fileFrom({ slug, label, render }, format, opts = {}) {
  const C = pascal(slug) + 'Icon';
  const size = opts.size ?? 32;
  if (format === 'svg') return [`${slug}.svg`, render({ ...opts, size }) + '\n'];
  const svg = render({ ...opts, size: 32 }).replace(/ width="32" height="32"/, ' width="100%" height="100%"');
  const lit = JSON.stringify(svg);
  if (format === 'html') return [`${slug}.html`, `<span class="glaze-icon" role="img" aria-label="${label}" style="display:inline-flex;width:${size}px;height:${size}px;line-height:0">${svg}</span>\n`];
  if (format === 'react') return [`${C}.jsx`, `// ${label}: Glazed Icons (MIT). Edit freely; this file has no runtime dependency.
${BEGIN}
const SVG = ${lit};
${END}

export function ${C}({ size = ${size}, title, style, ...props }) {
  return (
    <span
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ display: 'inline-flex', width: size, height: size, lineHeight: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: SVG }}
      {...props}
    />
  );
}

export default ${C};
`];
  if (format === 'vue') return [`${C}.vue`, `<!-- ${label}: Glazed Icons (MIT). Edit freely; this file has no runtime dependency. -->
<script setup>
defineProps({ size: { type: Number, default: ${size} }, title: String });
${BEGIN}
const svg = ${lit};
${END}
</script>

<template>
  <span :role="title ? 'img' : undefined" :aria-label="title" :aria-hidden="title ? undefined : true"
    :style="{ display: 'inline-flex', width: size + 'px', height: size + 'px', lineHeight: 0 }" v-html="svg" />
</template>
`];
  if (format === 'svelte') return [`${C}.svelte`, `<!-- ${label}: Glazed Icons (MIT). Edit freely; this file has no runtime dependency. -->
<script>
  let { size = ${size}, title, ...rest } = $props();
  ${BEGIN}
  const svg = ${lit};
  ${END}
</script>

<span role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}
  style="display:inline-flex;width:{size}px;height:{size}px;line-height:0" {...rest}>{@html svg}</span>
`];
  throw new Error('unknown format ' + format);
}

/** The file for one built-in icon in one format: [file name, contents]. */
export function fileFor(name, format, opts = {}) {
  return fileFrom({ slug: name, label: labelFor(name), render: (o) => glaze(name, o) }, format, themed(name, opts));
}

/** { theme: '#hex' } becomes that brand theme's colour, ink and rim for this icon. hue and color win. */
function themed(name, { theme: hex, ...opts }) {
  if (!hex || opts.hue || opts.color) return opts;
  const t = theme(hex);
  return { ...t.options, color: t.colorFor(name), ...opts };
}

/** Every .svg under a folder, depth first, sorted so output is stable. */
function svgFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...svgFiles(p));
    else if (e.isFile() && e.name.toLowerCase().endsWith('.svg')) out.push(p);
  }
  return out;
}
const slugOf = (file) => path.basename(file, path.extname(file)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/^(\d)/, 'icon-$1') || 'icon';
const labelOf = (slug) => { const s = slug.replace(/-/g, ' '); return s[0].toUpperCase() + s.slice(1); };

function glazeFolder(args) {
  const [dir] = args._;
  if (!dir || !fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) { console.error('Name a folder of SVGs, e.g. glaze-icons glaze ./icons --out ./src/glazed'); return 1; }
  const files = svgFiles(dir);
  if (!files.length) { console.error(`No .svg files in ${dir}.`); return 1; }
  if (args.theme) theme(args.theme);
  const out = args.out ?? 'glazed';
  fs.mkdirSync(out, { recursive: true });
  const seen = new Set();
  let failed = 0;
  for (const f of files) {
    let slug = slugOf(f);
    for (let n = 2; seen.has(slug); n++) slug = `${slugOf(f)}-${n}`;
    seen.add(slug);
    try {
      const src = fs.readFileSync(f, 'utf8');
      const [file, text] = fileFrom({ slug, label: labelOf(slug), render: (o) => glazeSvg(src, { ...o, name: slug }) }, args.format ?? 'svg', themed(slug, { ...args.opts, theme: args.theme }));
      fs.writeFileSync(path.join(out, file), text);
      console.log('glazed', path.join(out, file));
    } catch (e) {
      failed++;
      console.error(`Skipped ${f}: ${e.message}`);
    }
  }
  return failed ? 1 : 0;
}

// ---- kits (plan 09): { id, name|title, icons: (string | { name })[] } ----

const pkgRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Every kit this install knows: the glaze-icons/kits export, then src/kits/*.json. */
async function allKits() {
  const found = new Map();
  const put = (k) => { if (k && typeof k.id === 'string' && Array.isArray(k.icons) && !found.has(k.id)) found.set(k.id, k); };
  const entry = path.join(pkgRoot, 'dist', 'kits.js');
  if (fs.existsSync(entry)) {
    const mod = await import(pathToFileURL(entry).href);
    const list = mod.kits ?? mod.default ?? mod;
    for (const k of Array.isArray(list) ? list : Object.values(list)) put(k);
  }
  // GLAZE_KITS_DIR points at a folder of kit JSON files (used by the tests).
  for (const dir of [process.env.GLAZE_KITS_DIR, path.join(pkgRoot, 'src', 'kits')]) {
    if (!dir || !fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
      try { put({ id: f.slice(0, -5), ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }); } catch { /* not a kit */ }
    }
  }
  return found;
}

/** The icon names of a kit, or an Error that says what kits exist. */
async function kitIcons(id) {
  const kits = await allKits();
  const kit = kits.get(id);
  if (!kit) {
    return new Error(kits.size
      ? `No kit called "${id}". Kits: ${[...kits.keys()].join(', ')}`
      : `No kit called "${id}": this version of glaze-icons ships no kits yet. Name icons instead, e.g. glaze-icons add rocket`);
  }
  return kit.icons.map((i) => (typeof i === 'string' ? i : i?.name)).filter(Boolean);
}

// ---- glaze.config.json: remembers framework, folder and theme, and every file added ----

function readConfig(cwd) {
  const file = path.join(cwd, CONFIG);
  if (!fs.existsSync(file)) return null;
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { throw new Error(`${CONFIG} is not valid JSON (${e.message}). Fix or delete it.`); }
}
const writeConfig = (cwd, config) => fs.writeFileSync(path.join(cwd, CONFIG), JSON.stringify(config, null, 2) + '\n');

/** First run in a terminal: ask the two questions the config remembers. */
async function ask(args) {
  const { createInterface } = await import('node:readline/promises');
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    if (!args.format) {
      const a = (await rl.question(`File type? (${FORMATS.join(' / ')}) [svg] `)).trim().toLowerCase();
      if (a && !FORMATS.includes(a)) throw new Error(`Unknown file type "${a}".`);
      args.format = a || 'svg';
    }
    if (!args.out) args.out = (await rl.question('Folder for icons? [glaze-icons] ')).trim() || 'glaze-icons';
  } finally {
    rl.close();
  }
}

/** Writes one built-in icon and records it in the config. */
function writeIcon(cwd, config, name, format, out, options) {
  const [file, text] = fileFor(name, format, options);
  const dest = path.join(out, file);
  fs.mkdirSync(path.resolve(cwd, out), { recursive: true });
  fs.writeFileSync(path.resolve(cwd, dest), text);
  const rel = path.relative(cwd, path.resolve(cwd, dest)).split(path.sep).join('/');
  config.files = (config.files || []).filter((f) => f.file !== rel);
  config.files.push({ file: rel, name, format, ...(Object.keys(options).length && { options }) });
  console.log('added', dest);
}

async function add(args, cwd) {
  for (const id of args.kits ?? []) {
    const list = await kitIcons(id);
    if (list instanceof Error) { console.error(list.message); return 1; }
    for (const n of list) if (!args._.includes(n)) args._.push(n);
  }
  if (!args._.length) { console.error('Name at least one icon, e.g. glaze-icons add rocket'); return 1; }
  // Names from Material, Heroicons and Lucide work too: "add magnifying-glass" adds search.
  args._ = [...new Set(args._.map((n) => {
    const ours = names.has(n) ? n : resolveName(n);
    if (ours && ours !== n) console.log(`${n} is called ${ours} here`);
    return ours ?? n;
  }))];
  const unknown = args._.filter((n) => !names.has(n));
  if (unknown.length) {
    for (const n of unknown) {
      const close = search(n, { limit: 3 }).map((h) => h.name);
      console.error(`No icon called "${n}".${close.length ? ' Try: ' + close.join(', ') : ''}`);
    }
    return 1;
  }
  let config = readConfig(cwd);
  if (!config) {
    if (process.stdin.isTTY && process.stdout.isTTY && !args.yes && (!args.format || !args.out)) await ask(args);
    config = { framework: args.format ?? 'svg', out: args.out ?? 'glaze-icons', ...(args.theme && { theme: args.theme }), files: [] };
    console.log(`saved ${CONFIG}: later adds need only names`);
  }
  const format = args.format ?? config.framework ?? 'svg';
  const out = args.out ?? config.out ?? 'glaze-icons';
  const brand = args.theme ?? config.theme;
  if (brand) theme(brand); // fail on a bad colour before anything is written
  for (const n of args._) writeIcon(cwd, config, n, format, out, { ...args.opts, ...(brand && { theme: brand }) });
  writeConfig(cwd, config);
  return 0;
}

/** Re-renders every recorded file with the current recipe; edits outside the block are kept. */
function upgrade(cwd) {
  const config = readConfig(cwd);
  if (!config?.files?.length) { console.error(`Nothing to upgrade: no icons recorded in ${CONFIG}. Add some with glaze-icons add.`); return 1; }
  let problems = 0;
  for (const entry of config.files) {
    const dest = path.resolve(cwd, entry.file);
    if (!names.has(entry.name)) { problems++; console.error(`${entry.file}: icon "${entry.name}" no longer exists, skipped`); continue; }
    if (!fs.existsSync(dest)) { console.log(`${entry.file}: missing, skipped`); continue; }
    const [, fresh] = fileFor(entry.name, entry.format, entry.options || {});
    const now = fs.readFileSync(dest, 'utf8');
    let next = fresh;
    if (BLOCK.test(fresh)) {
      if (!BLOCK.test(now)) { problems++; console.error(`${entry.file}: no glaze:begin/glaze:end block, skipped`); continue; }
      next = now.replace(BLOCK, () => fresh.match(BLOCK)[0]);
    }
    if (next === now) console.log(`${entry.file}: up to date`);
    else { fs.writeFileSync(dest, next); console.log(`${entry.file}: upgraded`); }
  }
  return problems ? 1 : 0;
}

async function main(argv, cwd = process.cwd()) {
  const [cmd, ...rest] = argv;
  const args = parse(rest);
  if (!cmd || args.help || ['help', '-h', '--help'].includes(cmd)) { process.stdout.write(HELP); return 0; }
  if (cmd === 'list') {
    const hits = args._.length ? search(args._.join(' '), { limit: 30 }) : icons.map((i) => ({ name: i.name }));
    for (const h of hits) console.log(h.why ? `${h.name.padEnd(22)} ${h.why}${h.via ? ': ' + h.via : ''}` : h.name);
    return hits.length ? 0 : 1;
  }
  if (cmd === 'glaze') return glazeFolder(args);
  if (cmd === 'add') return add(args, cwd);
  if (cmd === 'upgrade') return upgrade(cwd);
  console.error(`Unknown command "${cmd}".\n`);
  process.stdout.write(HELP);
  return 1;
}

const isMain = (() => { try { return fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url); } catch { return false; } })();
if (isMain) {
  main(process.argv.slice(2)).then((code) => { process.exitCode = code; }, (e) => { console.error(e.message); process.exitCode = 1; });
}

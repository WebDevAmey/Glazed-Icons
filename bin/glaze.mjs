#!/usr/bin/env node
// glaze-icons add rocket sparkles --react --out src/icons
// glaze-icons list money
// Copies single icons into your project as files you own: no runtime import, fully editable.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { glaze, icons, search, labelFor } from '../dist/index.js';

const HELP = `glaze-icons

  add <names...>   write icons into your project as files you own
      --svg | --react | --vue | --svelte | --html   file type (default svg)
      --out <dir>      where to write (default ./glaze-icons)
      --hue <hue>      tile hue, e.g. pink
      --color <hex>    any brand colour instead of a hue
      --size <px>      default size (default 32)
      --radius <r>     sharp | soft | round | circle | 0-16
  list [words]     find icons by meaning, e.g. "list delete" or "list money"
`;

const pascal = (n) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
const names = new Set(icons.map((i) => i.name));

function parse(argv) {
  const args = { _: [], format: 'svg', out: 'glaze-icons', opts: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (['--svg', '--react', '--vue', '--svelte', '--html'].includes(a)) args.format = a.slice(2);
    else if (a === '--out') args.out = argv[++i];
    else if (['--hue', '--color', '--radius', '--size'].includes(a)) {
      const v = argv[++i];
      const k = a.slice(2);
      args.opts[k] = k === 'size' || (k === 'radius' && /^\d+$/.test(v)) ? Number(v) : v;
    } else if (a === '-h' || a === '--help') args.help = true;
    else args._.push(a);
  }
  return args;
}

/** The file for one icon in one format: [file name, contents]. */
export function fileFor(name, format, opts = {}) {
  const C = pascal(name) + 'Icon';
  const size = opts.size ?? 32;
  const label = labelFor(name);
  if (format === 'svg') return [`${name}.svg`, glaze(name, { ...opts, size }) + '\n'];
  const svg = glaze(name, { ...opts, size: 32 }).replace(/ width="32" height="32"/, ' width="100%" height="100%"');
  const lit = JSON.stringify(svg);
  if (format === 'html') return [`${name}.html`, `<span class="glaze-icon" role="img" aria-label="${label}" style="display:inline-flex;width:${size}px;height:${size}px;line-height:0">${svg}</span>\n`];
  if (format === 'react') return [`${C}.jsx`, `// ${label}: Glazed Icons (MIT). Edit freely; this file has no runtime dependency.
const SVG = ${lit};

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
const svg = ${lit};
</script>

<template>
  <span :role="title ? 'img' : undefined" :aria-label="title" :aria-hidden="title ? undefined : true"
    :style="{ display: 'inline-flex', width: size + 'px', height: size + 'px', lineHeight: 0 }" v-html="svg" />
</template>
`];
  if (format === 'svelte') return [`${C}.svelte`, `<!-- ${label}: Glazed Icons (MIT). Edit freely; this file has no runtime dependency. -->
<script>
  let { size = ${size}, title, ...rest } = $props();
  const svg = ${lit};
</script>

<span role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}
  style="display:inline-flex;width:{size}px;height:{size}px;line-height:0" {...rest}>{@html svg}</span>
`];
  throw new Error('unknown format ' + format);
}

function main(argv) {
  const [cmd, ...rest] = argv;
  const args = parse(rest);
  if (!cmd || args.help || cmd === 'help') { process.stdout.write(HELP); return 0; }
  if (cmd === 'list') {
    const hits = args._.length ? search(args._.join(' '), { limit: 30 }) : icons.map((i) => ({ name: i.name }));
    for (const h of hits) console.log(h.why ? `${h.name.padEnd(22)} ${h.why}${h.via ? ': ' + h.via : ''}` : h.name);
    return hits.length ? 0 : 1;
  }
  if (cmd === 'add') {
    if (!args._.length) { console.error('Name at least one icon, e.g. glaze-icons add rocket'); return 1; }
    const unknown = args._.filter((n) => !names.has(n));
    if (unknown.length) {
      for (const n of unknown) {
        const close = search(n, { limit: 3 }).map((h) => h.name);
        console.error(`No icon called "${n}".${close.length ? ' Try: ' + close.join(', ') : ''}`);
      }
      return 1;
    }
    fs.mkdirSync(args.out, { recursive: true });
    for (const n of args._) {
      const [file, text] = fileFor(n, args.format, args.opts);
      fs.writeFileSync(path.join(args.out, file), text);
      console.log('added', path.join(args.out, file));
    }
    return 0;
  }
  console.error(`Unknown command "${cmd}".\n`);
  process.stdout.write(HELP);
  return 1;
}

const isMain = (() => { try { return fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url); } catch { return false; } })();
if (isMain) process.exitCode = main(process.argv.slice(2));

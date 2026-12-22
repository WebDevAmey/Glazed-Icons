// Installs the packed tarball in an empty project and uses it the way a new user would:
// ESM imports, server rendering, the CLI, and TypeScript in both module resolution modes.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'glaze-pack-'));
const run = (cmd, args, cwd = dir) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
const write = (f, s) => fs.writeFileSync(path.join(dir, f), s);

try {
  const [{ filename }] = JSON.parse(run('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', dir], root));
  write('package.json', '{ "name": "app", "private": true, "type": "module" }');
  run('npm', ['i', '--no-audit', '--no-fund', `./${filename}`, 'react@19', 'react-dom@19', '@types/react@19', 'typescript@5']);

  write('use.mjs', `
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { glaze, search, icons, version } from 'glaze-icons';
import { configure, defineIcon, tile } from 'glaze-icons/tile';
import rocket from 'glaze-icons/icons/rocket';
import { RocketIcon, createIcon } from 'glaze-icons/react';
import { kit } from 'glaze-icons/kits';
import { loadIcon } from 'glaze-icons/dynamic';
import { renderGlazeIcon } from 'glaze-icons/element';
import { renderGlazeLabel } from 'glaze-icons/label';
import { toAnimatedSvg } from 'glaze-icons/motion';
import vite from 'glaze-icons/vite';
import meta from 'glaze-icons/icons.json' with { type: 'json' };
import pkg from 'glaze-icons/package.json' with { type: 'json' };
assert.equal(version, pkg.version);
assert.equal(meta.icons.length, icons.length);
assert.equal(tile(rocket), glaze('rocket'));
assert.equal(search('delete')[0].name, 'trash');
assert.match(renderToStaticMarkup(createElement(RocketIcon, { size: 40 })), /<svg/);
const Logo = createIcon(defineIcon('logo', '<svg viewBox="0 0 24 24"><path d="M2 2h20v20z"/></svg>'));
assert.match(renderToStaticMarkup(createElement(Logo)), /<svg/);
assert.ok(kit('settings') && await loadIcon('rocket') && vite().name);
assert.match(renderGlazeIcon((a) => (a === 'name' ? 'rocket' : null)), /<svg/);
assert.match(renderGlazeLabel((a) => (a === 'icon' ? 'trash' : null)), /Delete/);
assert.match(toAnimatedSvg('rocket'), /<animate/);
configure({ radius: 'circle' });
assert.match(glaze('rocket'), /rx="16"/);
`);
  run('node', ['use.mjs']);

  write('use.tsx', `
import { configure, defineIcon, glaze, type GlazeIconName, type GlazeLook } from 'glaze-icons';
import { tile } from 'glaze-icons/tile';
import rocket from 'glaze-icons/icons/rocket';
import { RocketIcon, DynamicIcon, createIcon, type GlazeIconProps } from 'glaze-icons/react';
declare module 'glaze-icons' { interface GlazeCustomHues { brand: true } }
const look: GlazeLook = { radius: 'round', hues: { brand: '#0ea5e9' } };
configure(look);
const Logo = createIcon(defineIcon('logo', '<svg/>', { hue: 'brand' }));
const props: GlazeIconProps = { hue: 'brand', cssVars: true };
const name: GlazeIconName = 'rocket';
export const all = <><RocketIcon {...props} /><Logo size={40} /><DynamicIcon name={name} /></>;
export const text: string = glaze(name) + tile(rocket, { hue: 'pink' });
// @ts-expect-error unknown names are caught
glaze('not-an-icon');
// @ts-expect-error unknown hues are caught
glaze('rocket', { hue: 'nope' });
`);
  for (const [module, resolution] of [['nodenext', 'nodenext'], ['esnext', 'bundler']]) {
    run('npx', ['tsc', '--noEmit', '--strict', '--jsx', 'react-jsx', '--target', 'es2022', '--module', module, '--moduleResolution', resolution, 'use.tsx']);
  }

  run('npx', ['glaze-icons', 'add', 'magnifying-glass', '--react', '--out', 'icons']);
  if (!fs.readdirSync(path.join(dir, 'icons')).some((f) => f.startsWith('Search'))) throw new Error('the CLI wrote no file');
  console.log(`${filename}: imports, server rendering, types and CLI work`);
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}

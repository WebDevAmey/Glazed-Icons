#!/usr/bin/env node
// Framework canary helpers (plan 04, phase 3).
//   node scripts/canary.mjs specs <latest|next>   prints the npm install specs for a channel
//   node scripts/canary.mjs table [--write]       prints (or writes into COMPATIBILITY.md) the
//                                                 versions installed in node_modules right now
// "next" uses each framework's next dist-tag when it is newer than latest, else latest.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const GROUPS = {
  React: ['react', 'react-dom'],
  Vue: ['vue'],
  Svelte: ['svelte'],
  Solid: ['solid-js', '@solidjs/web'],
  Angular: ['@angular/core', '@angular/common', '@angular/compiler', '@angular/compiler-cli', '@angular/platform-browser', '@angular/platform-server'],
};
const SSR = { React: 'react-dom/server renderToStaticMarkup', Vue: 'vue/server-renderer renderToString', Svelte: 'svelte/compiler (server) + svelte/server render', Solid: '@solidjs/web renderToString', Angular: 'Angular linker + @angular/platform-server renderApplication' };

const npmView = (spec, field) => {
  try { return JSON.parse(execFileSync('npm', ['view', spec, field, '--json'], { encoding: 'utf8' }) || 'null'); } catch { return null; }
};
const newer = (a, b) => {
  const p = (v) => v.split(/[.+-]/).slice(0, 3).map(Number);
  const [x, y] = [p(a), p(b)];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false; // same core version: a prerelease is never newer than its release
};

function specs(channel) {
  const out = [];
  for (const pkgs of Object.values(GROUPS)) {
    const tags = npmView(pkgs[0], 'dist-tags') || {};
    const version = channel === 'next' && tags.next && newer(tags.next, tags.latest) ? tags.next : tags.latest;
    for (const p of pkgs) out.push(`${p}@${version}`);
    if (pkgs[0] === '@angular/core') {
      const ts = npmView(`@angular/compiler-cli@${version}`, 'peerDependencies')?.typescript;
      if (ts) out.push(`typescript@${ts}`);
    }
  }
  return out;
}

const installed = (p) => {
  try { return JSON.parse(fs.readFileSync(path.join(root, 'node_modules', p, 'package.json'), 'utf8')).version; } catch { return null; }
};

function table() {
  const rows = Object.entries(GROUPS).map(([name, pkgs]) => `| ${name} | ${pkgs.map((p) => `\`${p}@${installed(p) ?? 'missing'}\``).join(', ')} | ${SSR[name]} |`);
  return `| Framework | Tested with | Server render |\n| --- | --- | --- |\n${rows.join('\n')}\n\nNode ${process.versions.node}, ${new Date().toISOString().slice(0, 10)}.`;
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === 'specs') console.log(specs(arg || 'latest').join('\n'));
else if (cmd === 'table') {
  const t = table();
  if (arg !== '--write') console.log(t);
  else {
    const file = path.join(root, 'COMPATIBILITY.md');
    const md = fs.readFileSync(file, 'utf8');
    fs.writeFileSync(file, md.replace(/<!-- canary:begin -->[\s\S]*<!-- canary:end -->/, `<!-- canary:begin -->\n${t}\n<!-- canary:end -->`));
  }
} else {
  console.error('usage: node scripts/canary.mjs specs <latest|next> | table [--write]');
  process.exitCode = 1;
}

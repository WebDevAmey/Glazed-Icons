// The glaze-icons CLI, run as a child process in a fresh temp project for every test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(root, 'bin', 'glaze.mjs');
const project = () => fs.mkdtempSync(path.join(os.tmpdir(), 'glaze-cli-'));
/** Runs the CLI in `cwd`; returns { code, out, err }. */
const run = (cwd, ...args) => {
  const r = spawnSync(process.execPath, [bin, ...args], { cwd, encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr };
};
const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');

test('add writes self-contained files; unknown names suggest matches', () => {
  const dir = project();
  execFileSync(process.execPath, [bin, 'add', 'rocket', 'trash', '--react', '--hue', 'pink', '--out', dir], { cwd: dir });
  const react = read(dir, 'RocketIcon.jsx');
  assert.ok(!react.includes("from 'glaze-icons'"));
  assert.ok(react.includes('export function RocketIcon'));
  assert.ok(react.includes('#fb64b6'), 'pink tile');
  assert.ok(fs.existsSync(path.join(dir, 'TrashIcon.jsx')));
  execFileSync(process.execPath, [bin, 'add', 'rocket', '--svg', '--out', dir], { cwd: dir });
  assert.ok(read(dir, 'rocket.svg').startsWith('<svg'));
  for (const f of ['--vue', '--svelte', '--html']) execFileSync(process.execPath, [bin, 'add', 'rocket', f, '--out', dir], { cwd: dir });
  assert.ok(fs.existsSync(path.join(dir, 'RocketIcon.vue')) && fs.existsSync(path.join(dir, 'RocketIcon.svelte')));
  const alias = run(dir, 'add', 'magnifying-glass', '--svg', '--out', dir);
  assert.match(alias.out, /magnifying-glass is called search here/);
  assert.ok(fs.existsSync(path.join(dir, 'search.svg')));
  const miss = run(dir, 'add', 'throw-away', '--out', dir);
  assert.equal(miss.code, 1);
  assert.match(miss.err, /No icon called "throw-away"\. Try: /);
  assert.match(run(dir, 'list', 'money').out, /^wallet/);
});

test('glaze <dir> glazes every SVG in a folder, nested ones too', () => {
  const dir = project();
  const src = path.join(dir, 'raw');
  fs.mkdirSync(path.join(src, 'nested'), { recursive: true });
  fs.writeFileSync(path.join(src, 'Arrow Right.svg'), '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>');
  fs.writeFileSync(path.join(src, 'nested', 'logo.svg'), '<svg viewBox="0 0 512 512"><path fill="#000" d="M0 0h512v512H0z"/></svg>');
  fs.writeFileSync(path.join(src, 'notes.txt'), 'ignored');
  const r = run(dir, 'glaze', 'raw', '--out', 'out', '--hue', 'teal');
  assert.equal(r.code, 0, r.err);
  assert.deepEqual(fs.readdirSync(path.join(dir, 'out')).sort(), ['arrow-right.svg', 'logo.svg']);
  const arrow = read(dir, 'out', 'arrow-right.svg');
  assert.ok(arrow.includes('#00d5be') && arrow.includes('fill="none" stroke="#fff"'), 'teal stroked tile');
  const react = run(dir, 'glaze', 'raw', '--out', 'components', '--react');
  assert.equal(react.code, 0);
  const jsx = read(dir, 'components', 'LogoIcon.jsx');
  assert.ok(jsx.includes('export function LogoIcon') && jsx.includes('glz-logo-'));
});

test('glaze reports bad files and missing folders', () => {
  const dir = project();
  fs.mkdirSync(path.join(dir, 'raw'));
  fs.writeFileSync(path.join(dir, 'raw', 'broken.svg'), 'not an svg');
  fs.writeFileSync(path.join(dir, 'raw', 'ok.svg'), '<svg viewBox="0 0 24 24"><path d="M0 0"/></svg>');
  const r = run(dir, 'glaze', 'raw', '--out', 'out');
  assert.equal(r.code, 1);
  assert.match(r.err, /Skipped .*broken\.svg/);
  assert.ok(fs.existsSync(path.join(dir, 'out', 'ok.svg')));
  assert.equal(run(dir, 'glaze', 'nowhere').code, 1);
});

test('first add saves glaze.config.json; later adds need only names', () => {
  const dir = project();
  assert.equal(run(dir, 'add', 'rocket', '--svelte', '--out', 'src/icons').code, 0);
  const config = JSON.parse(read(dir, 'glaze.config.json'));
  assert.equal(config.framework, 'svelte');
  assert.equal(config.out, 'src/icons');
  assert.equal(run(dir, 'add', 'trash', '--hue', 'pink').code, 0);
  assert.ok(fs.existsSync(path.join(dir, 'src/icons/TrashIcon.svelte')), 'reuses framework and folder');
  const again = JSON.parse(read(dir, 'glaze.config.json'));
  assert.deepEqual(again.files, [
    { file: 'src/icons/RocketIcon.svelte', name: 'rocket', format: 'svelte' },
    { file: 'src/icons/TrashIcon.svelte', name: 'trash', format: 'svelte', options: { hue: 'pink' } },
  ]);
  run(dir, 'add', 'rocket', '--radius', 'round');
  const files = JSON.parse(read(dir, 'glaze.config.json')).files;
  assert.equal(files.filter((f) => f.name === 'rocket').length, 1, 're-adding replaces the record');
});

test('add --theme paints icons with theme() and the config remembers it', async () => {
  const { theme, glaze } = await import('../dist/index.js');
  const dir = project();
  assert.equal(run(dir, 'add', 'settings', 'rocket', '--theme', '#0ea5e9', '--svg', '--out', 'i').code, 0);
  const t = theme('#0ea5e9');
  assert.equal(read(dir, 'i', 'settings.svg'), glaze('settings', { ...t.options, color: t.colorFor('settings') }) + '\n');
  assert.equal(read(dir, 'i', 'rocket.svg'), glaze('rocket', { ...t.options, color: t.colorFor('rocket') }) + '\n');
  assert.equal(JSON.parse(read(dir, 'glaze.config.json')).theme, '#0ea5e9');
  run(dir, 'add', 'trash');
  assert.equal(read(dir, 'i', 'trash.svg'), glaze('trash', { ...t.options, color: t.colorFor('trash') }) + '\n', 'theme reused');
  run(dir, 'add', 'cash', '--hue', 'pink');
  assert.ok(read(dir, 'i', 'cash.svg').includes('#fb64b6'), 'an explicit hue wins over the theme');
  const bad = run(project(), 'add', 'rocket', '--theme', 'blue');
  assert.equal(bad.code, 1);
  assert.match(bad.err, /needs a hex colour/);
});

test('add --kit adds every icon of a kit; unknown kits say what exists', () => {
  const kits = project();
  fs.writeFileSync(path.join(kits, 'starter.json'), JSON.stringify({ id: 'starter', name: 'Starter', icons: ['rocket', 'trash'] }));
  // plan 09's richer shape: icons as { name, role, label }
  fs.writeFileSync(path.join(kits, 'money.json'), JSON.stringify({ id: 'money', title: 'Money', icons: [{ name: 'wallet', role: 'primary' }, { name: 'cash' }] }));
  const env = { ...process.env, GLAZE_KITS_DIR: kits };
  const dir = project();
  const add = (...a) => spawnSync(process.execPath, [bin, 'add', ...a], { cwd: dir, env, encoding: 'utf8' });
  assert.equal(add('--kit', 'starter', '--out', 'i').status, 0);
  assert.deepEqual(fs.readdirSync(path.join(dir, 'i')).sort(), ['rocket.svg', 'trash.svg']);
  assert.equal(add('sparkles', '--kit', 'money').status, 0);
  assert.deepEqual(fs.readdirSync(path.join(dir, 'i')).sort(), ['cash.svg', 'rocket.svg', 'sparkles.svg', 'trash.svg', 'wallet.svg']);
  const miss = add('--kit', 'nope');
  assert.equal(miss.status, 1);
  assert.match(miss.stderr, /No kit called "nope"\. Kits: .*money, starter/);
  const none = spawnSync(process.execPath, [bin, 'add', '--kit', 'nope'], { cwd: dir, env: { ...process.env, GLAZE_KITS_DIR: project() }, encoding: 'utf8' });
  assert.equal(none.status, 1);
  assert.match(none.stderr, /No kit called "nope"/);
});

test('upgrade rewrites only the glaze block and keeps edits around it', () => {
  const dir = project();
  run(dir, 'add', 'rocket', 'trash', '--react', '--out', 'icons');
  run(dir, 'add', 'sparkles', '--svg', '--out', 'icons');
  const file = path.join(dir, 'icons', 'RocketIcon.jsx');
  const original = fs.readFileSync(file, 'utf8');
  assert.match(original, /\/\* glaze:begin \*\/\nconst SVG = .*\n\/\* glaze:end \*\//);
  const mine = original.replace('export default RocketIcon;', 'export default RocketIcon; // mine');
  // the user edits the component, and the block holds an older recipe
  fs.writeFileSync(file, mine.replace(/const SVG = .*/, 'const SVG = "<svg>old</svg>";'));
  fs.writeFileSync(path.join(dir, 'icons', 'sparkles.svg'), 'old');
  fs.rmSync(path.join(dir, 'icons', 'TrashIcon.jsx'));
  const r = run(dir, 'upgrade');
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /RocketIcon\.jsx: upgraded/);
  assert.match(r.out, /TrashIcon\.jsx: missing, skipped/);
  assert.equal(fs.readFileSync(file, 'utf8'), mine);
  assert.ok(read(dir, 'icons', 'sparkles.svg').startsWith('<svg'));
  assert.match(run(dir, 'upgrade').out, /RocketIcon\.jsx: up to date/);
  fs.writeFileSync(file, 'export const RocketIcon = () => null;\n');
  const broken = run(dir, 'upgrade');
  assert.equal(broken.code, 1);
  assert.match(broken.err, /no glaze:begin\/glaze:end block/);
  assert.equal(run(project(), 'upgrade').code, 1, 'nothing recorded');
});

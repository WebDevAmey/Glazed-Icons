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
  const miss = run(dir, 'add', 'delete', '--out', dir);
  assert.equal(miss.code, 1);
  assert.match(miss.err, /No icon called "delete"\. Try: trash/);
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

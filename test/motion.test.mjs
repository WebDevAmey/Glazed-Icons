import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as motion from '../dist/motion.js';
import { STATES } from '../dist/element.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const css = fs.readFileSync(path.join(dist, 'motion.css'), 'utf8');

// react.js with 'react' swapped for a tiny stub, so components can be called without React.
async function loadReact() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'glaze-motion-'));
  fs.writeFileSync(path.join(dir, 'react-stub.js'), `
export const createElement = (type, props) => ({ type, props });
export const forwardRef = (fn) => (props) => fn(props, null);
export const useRef = (v) => ({ current: v });
export const useEffect = () => {};
export const useLayoutEffect = () => {};
`);
  const src = fs.readFileSync(path.join(dist, 'react.js'), 'utf8')
    .replace("from 'react'", "from './react-stub.js'")
    .replace(/from '\.\/(\w+)\.js'/g, (_, m) => `from '${pathToFileURL(path.join(dist, m + '.js')).href}'`);
  fs.writeFileSync(path.join(dir, 'react.js'), src);
  return import(pathToFileURL(path.join(dir, 'react.js')).href);
}

test('package exports motion and motion.css', () => {
  assert.equal(pkg.exports['./motion'].default, './dist/motion.js');
  assert.equal(pkg.exports['./motion.css'], './dist/motion.css');
  assert.ok(fs.existsSync(path.join(dist, 'motion.d.ts')));
});

test('radiusPercent maps glaze radii to tile percentages', () => {
  assert.equal(motion.radiusPercent(), '25%');
  assert.equal(motion.radiusPercent('soft'), '25%');
  assert.equal(motion.radiusPercent('circle'), '50%');
  assert.equal(motion.radiusPercent('sharp'), '12.5%');
  assert.equal(motion.radiusPercent(40), '50%');
  assert.equal(motion.radiusPercent('nonsense'), '25%');
});

test('motion.css: sheen is hover-gated, press uses the strong ease, reduced motion is handled', () => {
  assert.match(css, /--glaze-ease-out: cubic-bezier\(0\.23, 1, 0\.32, 1\)/);
  assert.match(css, /@media \(hover: hover\) and \(pointer: fine\) \{\s*\.glaze-live:hover::after/);
  assert.ok(!/^\s*\.glaze-live:hover/m.test(css.split('@media (hover: hover)')[0]), 'no ungated hover before the gate');
  assert.match(css, /\[data-pressable\]:active \{\s*transform: scale\(0\.97\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /\[data-reduce-motion\] \.glaze-live::after/);
  assert.ok(!/transition:\s*all/.test(css), 'no transition: all');
  // only transform, opacity and clip-path are ever transitioned
  for (const [, list] of css.matchAll(/transition:\s*([^;]+);/g)) {
    for (const part of list.split(',')) assert.match(part.trim(), /^(transform|opacity|clip-path)\b/, part);
  }
});

test('react: live adds the glaze-live class and the corner radius', async () => {
  const { RocketIcon } = await loadReact();
  const plain = RocketIcon({ size: 40 });
  assert.equal(plain.props.className, undefined);
  const live = RocketIcon({ size: 40, live: true, radius: 'circle', className: 'x' });
  assert.equal(live.props.className, 'x glaze-live');
  assert.equal(live.props.style['--glaze-radius'], '50%');
  assert.equal(live.props.live, undefined, 'live is not passed to the span');
});

test('element observes the motion states', () => {
  assert.ok(STATES.includes('live'));
});

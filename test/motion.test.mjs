import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as motion from '../dist/motion.js';
import { STATES } from '../dist/element.js';
import { glaze } from '../dist/index.js';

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
export const useState = (v) => [v, () => {}];
`);
  const parts = ['react', 'react-base', 'react-tile', 'react-auto', 'react-morph', 'react-dynamic'];
  for (const f of parts) {
    const src = fs.readFileSync(path.join(dist, `${f}.js`), 'utf8')
      .replaceAll("from 'react'", "from './react-stub.js'")
      .replace(/from '\.\/([\w-]+)\.js'/g, (m, dep) => (parts.includes(dep) || dep === 'react-stub' ? m : `from '${pathToFileURL(path.join(dist, dep + '.js')).href}'`));
    fs.writeFileSync(path.join(dir, `${f}.js`), src);
  }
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

// ---------- phase 2: morphs ----------

test('splitTile: head + glyph rebuild the tile exactly', () => {
  for (const [name, opts] of [['rocket', {}], ['copy', { size: 16 }], ['trash', { shadow: 0, rimStyle: 'gold' }]]) {
    const svg = glaze(name, opts);
    const { head, glyph, filter, id } = motion.splitTile(svg);
    assert.equal(head + glyph + '</svg>', svg);
    assert.match(glyph, /^<g/);
    assert.ok(id.startsWith(`glz-${name}-`));
    assert.equal(Boolean(filter), opts.shadow !== 0 && opts.size !== 16, 'shadow filter only when the glyph has a shadow');
  }
  assert.throws(() => motion.splitTile('<svg></svg>'));
});

test('morph pairs: every shipped glyph renders, heart-outline strokes the heart tile', () => {
  for (const pair of motion.MORPHS) for (const n of pair) assert.match(motion.renderTile(n), /^<svg/);
  const outline = motion.splitTile(motion.renderTile('heart-outline', { stroke: 2.5 }));
  assert.match(outline.glyph, /fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/);
  assert.ok(outline.glyph.endsWith('</g></g>'));
  assert.equal(outline.head, motion.splitTile(glaze('heart', { stroke: 2.5 })).head, 'same tile underneath');
});

test('glyphMarkup wraps the glyph in a named group with its shadow filter', () => {
  const { group, filter } = motion.glyphMarkup('check', { size: 48 });
  assert.match(group, /^<g class="glaze-glyph" data-glyph="check"><g/);
  assert.match(filter, /^<filter id="glz-check-[^"]+-s"/);
  assert.ok(motion.glyphMarkup('a"b<c', {}, () => glaze('check')).group.includes('data-glyph="abc"'), 'name is sanitised');
});

test('glyph styles: opacity, small scale and a blur scaled to size; reduced is opacity only', () => {
  const full = motion.glyphStyles({ size: 32 });
  assert.deepEqual(full.hidden, { opacity: '0', transform: 'scale(0.9)', filter: 'blur(2px)' });
  assert.deepEqual(full.shown, { opacity: '1', transform: 'scale(1)', filter: 'blur(0px)' });
  assert.equal(motion.glyphStyles({ size: 64 }).hidden.filter, 'blur(1px)');
  assert.equal(motion.glyphStyles({ blur: false }).hidden.filter, 'none');
  assert.deepEqual(motion.glyphStyles({ reduce: true }).hidden, { opacity: '0', transform: 'none', filter: 'none' });
  assert.equal(motion.glyphTransition(200), 'opacity 200ms cubic-bezier(0.23, 1, 0.32, 1), transform 200ms cubic-bezier(0.23, 1, 0.32, 1), filter 200ms cubic-bezier(0.23, 1, 0.32, 1)');
  assert.equal(motion.glyphTransition(0), 'none');
});

test('morph without a DOM or a tile is a safe no-op', () => {
  assert.equal(motion.morph(null, 'check'), null);
  assert.equal(motion.morph({ querySelector: () => null }, 'check'), null);
  assert.equal(motion.prefersReducedMotion({ closest: (s) => (s === '[data-reduce-motion]' ? {} : null) }), true);
  assert.equal(motion.prefersReducedMotion(null), false);
});

test('react: MorphIcon renders the from tile and passes through props', async () => {
  const { MorphIcon } = await loadReact();
  const el = MorphIcon({ from: 'copy', to: 'check', active: false, size: 40, live: true, 'data-x': 1 });
  assert.equal(el.props.dangerouslySetInnerHTML.__html, glaze('copy', { size: 40 }));
  assert.equal(el.props.className, 'glaze-live');
  assert.equal(el.props['data-x'], 1);
  assert.equal(el.props.from, undefined);
});

// ---------- phase 3: loading and success ----------

test('successGlyph: attribute value, else the icon pair, else check', () => {
  assert.equal(motion.successGlyph('copy'), 'check');
  assert.equal(motion.successGlyph('send'), 'circle-check');
  assert.equal(motion.successGlyph('circle-plus', ''), 'circle-check');
  assert.equal(motion.successGlyph('rocket', 'true'), 'check');
  assert.equal(motion.successGlyph('rocket', 'heart'), 'heart');
  assert.equal(motion.successGlyph(null), 'check');
});

// a host element just big enough for setLoading
function fakeHost() {
  const attrs = new Map();
  const host = { children: [], setAttribute: (k, v) => attrs.set(k, v), removeAttribute: (k) => attrs.delete(k), getAttribute: (k) => attrs.get(k) ?? null, attrs };
  host.insertAdjacentHTML = (where, html) => {
    assert.equal(where, 'beforeend');
    assert.equal(html, motion.ORBIT);
    const a = new Map();
    host.children.push({ classList: { contains: (c) => c === 'glaze-orbit' }, setAttribute: (k, v) => a.set(k, v), removeAttribute: (k) => a.delete(k), getAttribute: (k) => a.get(k) ?? null, remove() { host.children.splice(host.children.indexOf(this), 1); } });
  };
  return host;
}

test('setLoading adds one orbit, marks busy, then fades and removes it', async () => {
  const host = fakeHost();
  motion.setLoading(host, true);
  motion.setLoading(host, true);
  assert.equal(host.children.length, 1, 'idempotent');
  assert.equal(host.getAttribute('aria-busy'), 'true');
  motion.setLoading(host, false);
  assert.equal(host.children[0].getAttribute('data-state'), 'done');
  assert.equal(host.getAttribute('aria-busy'), null);
  await new Promise((r) => setTimeout(r, 230));
  assert.equal(host.children.length, 0);
});

test('orbit markup and css: rotate via transform only, linear 1.2s, static under reduced motion', () => {
  assert.match(motion.ORBIT, /class="glaze-orbit" aria-hidden="true"/);
  assert.match(css, /animation: glaze-orbit 1\.2s linear infinite/);
  assert.match(css, /@keyframes glaze-orbit \{\s*to \{ transform: rotate\(1turn\); \}/);
  assert.match(css, /\.glaze-orbit\[data-state="done"\] \{\s*opacity: 0/);
  assert.match(css, /\.glaze-orbit > span \{\s*animation: none/);
  assert.ok(STATES.includes('loading') && STATES.includes('success'));
});

// ---------- phase 4: animated SVG export ----------

const tags = (s) => (s.match(/<[a-zA-Z]/g) || []).length;
const closes = (s) => (s.match(/<\/[a-zA-Z]+>|\/>/g) || []).length;

test('toAnimatedSvg sheen: SMIL band clipped to the tile, looping by default', () => {
  const svg = motion.toAnimatedSvg('rocket', { size: 48 });
  assert.match(svg, /^<svg[^>]*width="48"/);
  assert.ok(svg.endsWith('</svg>'));
  assert.equal(tags(svg), closes(svg), 'balanced tags');
  assert.match(svg, /<clipPath id="glz-rocket-[^"]+-c"><rect width="32" height="32" rx="8"\/>/);
  assert.match(svg, /<animateTransform attributeName="transform" type="translate" dur="3000ms" calcMode="spline" values="-32 0;32 0;32 0" keyTimes="0;0.2;1"[^>]*repeatCount="indefinite"/);
  assert.ok(svg.indexOf('-sh)') < svg.lastIndexOf('<g'), 'band sits under the glyph');
  const once = motion.toAnimatedSvg('rocket', { loop: false, radius: 'circle' });
  assert.match(once, /fill="freeze"/);
  assert.match(once, /rx="16"\/><\/clipPath>/);
  assert.ok(!once.includes('repeatCount'));
});

test('toAnimatedSvg morph: both glyphs, opposite opacity, scale around the centre', () => {
  const svg = motion.toAnimatedSvg('copy', { animate: 'morph', to: 'check' });
  assert.equal(tags(svg), closes(svg), 'balanced tags');
  assert.match(svg, /values="1;1;0;0;1" keyTimes="0;0.4;0.5;0.9;1"/);
  assert.match(svg, /values="0;0;1;1;0"/);
  assert.match(svg, /type="scale" values="0.9;0.9;1;1;0.9"/);
  assert.match(svg, /<filter id="glz-check-/, 'brings the check glyph shadow');
  assert.match(svg, /translate\(16 16\)/);
  const once = motion.toAnimatedSvg('send', { animate: 'morph', loop: false });
  assert.match(once, /values="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.23 1 0.32 1" dur="300ms" fill="freeze"/);
  assert.throws(() => motion.toAnimatedSvg('rocket', { animate: 'spin' }), /unknown animation/);
});

test('animated export leaves the default tile untouched', () => {
  const plain = glaze('rocket');
  motion.toAnimatedSvg('rocket');
  assert.equal(glaze('rocket'), plain);
  assert.equal(fs.readFileSync(path.join(root, 'svg', 'rocket.svg'), 'utf8'), plain + '\n');
});

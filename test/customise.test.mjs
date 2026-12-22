// The three ways to make the set your own: one look for the app, CSS variables, and your own glyphs.
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { configure, defineIcon, glaze, glazeSvg, icons, radiusPercent, tile, FINISHES } from '../dist/index.js';
import { RocketIcon, createIcon } from '../dist/react.js';
import { renderGlazeIcon } from '../dist/element.js';

afterEach(() => configure());
const LOGO = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4"><path d="M4 4h40"/></svg>';

test('configure: one look reaches every entry point, and a tile can still override it', () => {
  const round = glaze('rocket', { radius: 'circle', gloss: 0 });
  configure({ radius: 'circle', gloss: 0 });
  assert.equal(glaze('rocket'), round);
  assert.ok(renderToStaticMarkup(createElement(RocketIcon)).includes('rx="16"'));
  assert.ok(renderGlazeIcon((a) => (a === 'name' ? 'rocket' : null)).includes('rx="16"'));
  assert.ok(glazeSvg(LOGO).includes('rx="16"'));
  assert.equal(radiusPercent(), '50%');
  assert.ok(glaze('rocket', { radius: 'sharp' }).includes('rx="4"'));
  assert.ok(glaze('rocket', { radius: undefined }).includes('rx="16"'), 'undefined is not an override');
});

test('configure: hues can be recoloured or added, and a hue on a tile beats the app colour', () => {
  const plain = glaze('rocket');
  configure({ color: '#112233', hues: { brand: ['#aaaaaa', '#bbbbbb', '#cccccc'], blue: '#0ea5e9' } });
  assert.notEqual(glaze('rocket'), plain);
  assert.ok(glaze('rocket', { hue: 'brand' }).includes('#cccccc'));
  assert.ok(glaze('rocket', { hue: 'blue', finish: 'flat' }).includes('#0ea5e9'));
  configure();
  assert.equal(glaze('rocket'), plain, 'configure() resets');
});

test('cssVars: colours read custom properties and fall back to the same values', () => {
  for (const finish of FINISHES) {
    const out = glaze('rocket', { finish, cssVars: true });
    assert.match(out, /var\(--glaze-(from|base|to|ink),#[0-9a-f]{3,6}\)/, finish);
    assert.doesNotMatch(out, /<[^>]*\sstyle="[^"]*"[^>]*\sstyle="/, `${finish}: one style per element`);
  }
  assert.ok(!glaze('rocket').includes('var('), 'off by default');
  assert.notEqual(glaze('rocket').match(/id="([^"]+)/)[1], glaze('rocket', { cssVars: true }).match(/id="([^"]+)/)[1], 'ids never collide with plain tiles');
  assert.ok(renderGlazeIcon((a) => ({ name: 'rocket', 'css-vars': '' })[a] ?? null).includes('--glaze-from'));
});

test('defineIcon: your own glyph takes the same options as a built-in one', () => {
  const logo = defineIcon('my logo', LOGO, { hue: 'teal' });
  const out = tile(logo, { ink: '#123456' });
  assert.ok(out.includes('color="#123456"') && out.includes('stroke="currentColor"'), out);
  assert.ok(out.includes('stroke-width="4"'), 'line weight is corrected for the source grid');
  assert.ok(tile(logo).includes('glz-my-logo-'));
  assert.throws(() => defineIcon('', LOGO), /needs a name/);
  const Logo = createIcon(logo, 'Logo');
  assert.equal(Logo.displayName, 'Logo');
  assert.match(renderToStaticMarkup(createElement(Logo, { size: 40, title: 'Acme' })), /role="img" aria-label="Acme"/);
});

test('ink reaches the small solid details of line icons', () => {
  const divide = icons.find((i) => i.name === 'divide');
  assert.ok(divide.body.includes('fill="#fff"'));
  assert.ok(!tile(divide, { finish: 'bare' }).includes('fill="#fff"'));
});

test('bad values never break the markup', () => {
  const plain = glaze('rocket');
  assert.equal(glaze('rocket', { ink: '"><script>' }), plain);
  assert.equal(glaze('rocket', { color: 'nope' }), plain);
  assert.equal(glaze('rocket', { hue: 'constructor' }), plain);
  assert.ok(glaze('rocket', { title: 'Q&A <b>' }).includes('<title>Q&amp;A &lt;b></title>'));
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { glaze, glazeSvg } from '../dist/index.js';
import { optionsFrom, renderGlazeIcon } from '../dist/element.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = (name) => fs.readFileSync(path.join(root, 'svg', `${name}.svg`), 'utf8').trim();
// rocket is red: 400 #ff6467, 500 #fb2c36, 600 #e7000b

test('finish: glass is the default and stays byte-identical', () => {
  assert.equal(glaze('rocket', { finish: 'glass' }), file('rocket'));
  assert.equal(glaze('rocket', { finish: 'nonsense' }), file('rocket'));
  assert.equal(glaze('rocket', { size: 16, finish: 'glass' }), glaze('rocket', { size: 16 }));
});

test('finish flat: solid 500 tile, white glyph, no gloss, rim or shadow', () => {
  const svg = glaze('rocket', { finish: 'flat' });
  assert.match(svg, /^<svg /);
  assert.ok(svg.includes('<rect width="32" height="32" rx="8" fill="#fb2c36"/>'));
  assert.ok(!svg.includes('linearGradient'), 'no gradient at all');
  assert.ok(!svg.includes('feDropShadow'));
  assert.ok(svg.includes('stroke="#fff"'));
});

test('finish outline: unfilled tile with a 1.5px border and glyph in the hue', () => {
  const svg = glaze('rocket', { finish: 'outline' });
  const tile = (s) => s.match(/<rect [^>]*\/>/)[0];
  assert.ok(tile(svg).includes('fill="none"'), 'tile has no fill');
  assert.ok(tile(svg).includes('stroke="#fb2c36"'), 'border in the hue');
  assert.ok(tile(svg).includes('stroke-width="1.5"'), '1.5px at 32px');
  assert.ok(svg.includes('fill="none" stroke="#fb2c36" stroke-width="2"'), 'glyph stroked in the hue');
  assert.ok(!svg.includes('linearGradient') && !svg.includes('feDropShadow'));
  // the border stays 1.5 real pixels: 3 grid units at 16px, 1 at 48px
  assert.ok(tile(glaze('rocket', { finish: 'outline', size: 16 })).includes('stroke-width="3"'));
  assert.ok(tile(glaze('rocket', { finish: 'outline', size: 48 })).includes('stroke-width="1"'));
  // dark-ink icons follow the hue too, unless the caller sets ink
  assert.ok(!glaze('fan', { finish: 'outline' }).includes('#141414'));
  assert.ok(glaze('rocket', { finish: 'outline', ink: '#111111' }).includes('stroke="#111111"'));
});

test('finish duotone: hue at 14% behind a glyph in the 600 shade', () => {
  const svg = glaze('rocket', { finish: 'duotone' });
  assert.ok(svg.includes('<rect width="32" height="32" rx="8" fill="#fb2c36" fill-opacity="0.14"/>'));
  assert.ok(svg.includes('stroke="#e7000b"'), 'glyph in 600');
  assert.ok(!svg.includes('linearGradient') && !svg.includes('feDropShadow'));
  assert.ok(glaze('rocket', { finish: 'duotone', color: '#0ea5e9' }).includes('fill="#0ea5e9" fill-opacity="0.14"'), 'custom colour applies');
});

test('finish bare: no tile, just the glyph in the 500 shade, filling the box', () => {
  const svg = glaze('rocket', { finish: 'bare' });
  assert.ok(!svg.includes('<rect'), 'no tile');
  assert.ok(svg.includes('stroke="#fb2c36"'));
  assert.ok(svg.includes('translate(4 4) scale(1.0000)'), 'glyph fills 24 of 32 units like a plain icon');
  assert.ok(glaze('rocket', { finish: 'bare', glyph: 20 }).includes('translate(6 6)'), 'explicit glyph respected');
  assert.ok(glaze('rocket', { finish: 'bare', title: 'Launch' }).includes('<title>Launch</title>'));
});

test('finishes keep optical sizing from the shared table', () => {
  for (const finish of ['flat', 'duotone']) {
    assert.ok(glaze('rocket', { finish, size: 16 }).includes('stroke-width="2.4"'), `${finish} 16px firmer line`);
    assert.ok(glaze('rocket', { finish, size: 16 }).includes('translate(6 6)'), `${finish} 16px larger glyph`);
  }
  assert.ok(glaze('heart', { finish: 'flat' }).includes('fill="#fff" stroke="none"'), 'fill glyphs stay filled');
});

test('finish reaches glazeSvg, <glaze-icon finish> and the React components', () => {
  const custom = glazeSvg('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14"/></svg>', { hue: 'teal', finish: 'outline' });
  assert.ok(custom.match(/<rect [^>]*\/>/)[0].includes('fill="none"'));
  const attrs = { name: 'rocket', finish: 'duotone' };
  const get = (a) => attrs[a] ?? null;
  assert.deepEqual(optionsFrom(get), { finish: 'duotone' });
  assert.equal(renderGlazeIcon(get), glaze('rocket', { finish: 'duotone' }));
  // react is an optional peer and not installed here, so check the generated source passes it on
  const react = fs.readFileSync(path.join(root, 'dist', 'react-tile.js'), 'utf8');
  assert.match(react, /tile\(icon, \{[^}]*\bfinish\b/);
  const types = fs.readFileSync(path.join(root, 'dist', 'index.d.ts'), 'utf8');
  assert.ok(types.includes("finish?: 'glass' | 'flat' | 'outline' | 'duotone' | 'bare';"));
});

test("scheme 'dark': outline and duotone switch to lighter shades, the rest stay put", () => {
  const outline = glaze('rocket', { finish: 'outline', scheme: 'dark' });
  assert.ok(outline.match(/<rect [^>]*\/>/)[0].includes('stroke="#ff6467"'), 'border in 400');
  assert.ok(outline.includes('fill="none" stroke="#ff6467" stroke-width="2"'), 'glyph in 400');
  const duo = glaze('rocket', { finish: 'duotone', scheme: 'dark' });
  assert.ok(duo.includes('fill="#ff6467" fill-opacity="0.16"'), 'tile tint from 400');
  assert.ok(duo.includes('stroke="#ff9a9c"'), 'glyph a 300 shade: 400 lifted 35% toward white');
  assert.ok(glaze('rocket', { finish: 'bare', scheme: 'dark' }).includes('stroke="#ff6467"'));
  assert.equal(glaze('rocket', { finish: 'flat', scheme: 'dark' }), glaze('rocket', { finish: 'flat' }));
  assert.equal(glaze('rocket', { scheme: 'dark' }), file('rocket'), 'glass ignores scheme');
  assert.equal(glaze('rocket', { finish: 'outline', scheme: 'light' }), glaze('rocket', { finish: 'outline' }));
  const attrs = { name: 'rocket', finish: 'outline', scheme: 'dark' };
  assert.deepEqual(optionsFrom((a) => attrs[a] ?? null), { finish: 'outline', scheme: 'dark' });
});

test("React components take scheme, and 'auto' follows prefers-color-scheme", () => {
  const react = fs.readFileSync(path.join(root, 'dist', 'react-tile.js'), 'utf8');
  assert.match(react, /tile\(icon, \{[^}]*\bscheme\b/);
  assert.ok(fs.readFileSync(path.join(root, 'dist', 'react-auto.js'), 'utf8').includes('(prefers-color-scheme: dark)'));
  const types = fs.readFileSync(path.join(root, 'dist', 'index.d.ts'), 'utf8');
  assert.ok(types.includes("scheme?: 'light' | 'dark';"));
  assert.ok(fs.readFileSync(path.join(root, 'dist', 'react.d.ts'), 'utf8').includes("scheme?: 'light' | 'dark' | 'auto'"));
});

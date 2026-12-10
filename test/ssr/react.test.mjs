import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, checkMarkup, PROPS } from './helpers.mjs';

const mods = await load('react', 'react-dom/server', '../../dist/react.js');

test('react: RocketIcon server-renders the glaze() tile', { skip: !mods && 'react not installed' }, () => {
  const [{ createElement }, { renderToStaticMarkup }, { RocketIcon }] = mods;
  const html = renderToStaticMarkup(createElement(RocketIcon, { ...PROPS, className: 'brand' }));
  checkMarkup(html);
  assert.match(html, /class="brand"/);
});

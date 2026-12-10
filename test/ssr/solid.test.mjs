import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, checkMarkup, PROPS } from './helpers.mjs';

const mods = await load('solid-js', '@solidjs/web', '../../dist/solid.js');

test('solid: RocketIcon server-renders the glaze() tile', { skip: !mods && 'solid-js not installed' }, () => {
  const [{ createComponent }, { renderToString }, { RocketIcon, TrashIcon }] = mods;
  const html = renderToString(() => createComponent(RocketIcon, { ...PROPS, class: 'brand' }));
  checkMarkup(html);
  assert.match(html, /class="brand"/);
  assert.doesNotMatch(html, /hue=|radius=/, 'options are not leaked as attributes');
  const plain = renderToString(() => createComponent(TrashIcon, { style: { opacity: 0.5 } }));
  assert.match(plain, /aria-hidden="true"/);
  assert.match(plain, /width:32px/);
  assert.match(plain, /opacity:0.5/, 'user style merges in');
});

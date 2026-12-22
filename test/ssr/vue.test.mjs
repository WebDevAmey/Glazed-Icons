import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, checkMarkup, PROPS } from './helpers.mjs';

const mods = await load('vue', 'vue/server-renderer', '../../dist/vue.js');

test('vue: RocketIcon server-renders the glaze() tile', { skip: !mods && 'vue not installed' }, async () => {
  const [{ createSSRApp, h }, { renderToString }, { RocketIcon, TrashIcon }] = mods;
  const html = await renderToString(createSSRApp({ render: () => h(RocketIcon, { ...PROPS, class: 'brand' }) }));
  checkMarkup(html);
  assert.match(html, /class="brand"/, 'class falls through');
  const plain = await renderToString(createSSRApp({ render: () => h(TrashIcon) }));
  assert.match(plain, /aria-hidden="true"/);
  assert.match(plain, /width:32px/);
  const flat = await renderToString(createSSRApp({ render: () => h(TrashIcon, { finish: 'outline', scheme: 'dark' }) }));
  assert.match(flat, /data-finish="outline"/, 'finish reaches the tile');
  assert.doesNotMatch(flat.slice(0, flat.indexOf('<svg')), /finish|scheme/, 'and is not left on the span');
});

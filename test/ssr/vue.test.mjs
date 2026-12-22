import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defineIcon } from '../../dist/tile.js';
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

test('vue: createIcon renders an icon of your own', { skip: !mods && 'vue not installed' }, async () => {
  const [{ createSSRApp, h }, { renderToString }, { createIcon }] = mods;
  const Acme = createIcon(defineIcon('acme', '<svg viewBox="0 0 24 24"><path d="M2 2h20v20z"/></svg>', { hue: 'teal' }), 'AcmeIcon');
  assert.match(await renderToString(createSSRApp({ render: () => h(Acme, { size: 40, cssVars: true }) })), /glz-acme-[\s\S]*--glaze-from[\s\S]*M2 2h20v20z/);
});

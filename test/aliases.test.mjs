// Names people already know from other icon sets must land on the right tile.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aliases, icons, resolveName, search } from '../dist/index.js';

const EXPECT = {
  // Material Symbols
  account_circle: 'user-circle', close: 'x', expand_more: 'chevron-down', visibility: 'eye', delete: 'trash',
  shopping_cart: 'shopping-cart', arrow_back: 'arrow-left', more_vert: 'dots-vertical', save: 'device-floppy', logout: 'sign-out',
  // Heroicons
  'magnifying-glass': 'search', 'x-mark': 'x', 'cog-6-tooth': 'settings', 'bars-3': 'menu', envelope: 'mail', TrashIcon: 'trash',
  // Lucide
  'trash-2': 'trash', LogOut: 'sign-out', 'circle-alert': 'alert-circle', Ellipsis: 'dots', 'monitor-check': 'device-desktop-check', 'message-square-x': 'message-x',
};

test('resolveName: names from other sets, in any casing', () => {
  for (const [q, name] of Object.entries(EXPECT)) assert.equal(resolveName(q), name, q);
  assert.equal(resolveName('constructor'), null);
  assert.equal(resolveName('zzqqxx'), null);
});

test('search: a name from another set comes back first', () => {
  for (const [q, name] of Object.entries(EXPECT)) assert.equal(search(q, { limit: 1 })[0]?.name, name, q);
  assert.equal(search('magnifying-glass')[0].why, 'alias');
});

test('aliases: every target exists and none hides a real icon', () => {
  const known = new Set(icons.map((i) => i.name));
  for (const [a, n] of Object.entries(aliases)) { assert.ok(known.has(n), a); assert.ok(!known.has(a), a); }
});

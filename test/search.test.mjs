import { test } from 'node:test';
import assert from 'node:assert/strict';
import { search } from '../dist/index.js';
import { audit } from '../scripts/search-audit.mjs';

const first = (q) => search(q, { limit: 1 })[0]?.name;

test('coverage audit: under 5% of common UI words find nothing', () => {
  const { words, misses, rate } = audit(search);
  assert.ok(words.length >= 500, `word list has ${words.length} words`);
  assert.ok(rate < 0.05, `${misses.length} misses (${(rate * 100).toFixed(1)}%): ${misses.join(', ')}`);
});

test('coverage audit: key words find the fitting tile first', () => {
  const expect = {
    delete: 'trash', share: 'share', upload: 'upload', settings: 'settings', profile: 'user',
    notification: 'notification', cart: 'shopping-cart', invoice: 'file-invoice', calendar: 'calendar', map: 'map',
    chat: 'message', camera: 'camera', money: 'wallet', pay: 'credit-card', help: 'help-circle',
    warning: 'alert-triangle', location: 'location', table: 'table', news: 'news',
    accept: 'check', retry: 'refresh', appointment: 'calendar-event', leaderboard: 'trophy', parcel: 'package',
  };
  for (const [q, name] of Object.entries(expect)) assert.equal(first(q), name, q);
});

test('stem keeps words that only look plural', () => {
  assert.notEqual(first('news'), 'plus');
});

test('forgiving: filler words, pasted component names, and closest matches instead of nothing', () => {
  assert.equal(first('delete my account'), 'trash');
  assert.equal(first('ArrowLeftIcon'), 'arrow-left');
  assert.ok(search('rocket zzqqxx').some((h) => h.name === 'rocket'), 'falls back to any word');
  assert.deepEqual(search('zzqqxx'), []);
});

test('speed: a query stays far below one frame, whatever the set size', () => {
  const t = performance.now();
  for (let i = 0; i < 20; i++) search('shoping cart');
  const each = (performance.now() - t) / 20;
  assert.ok(each < 16, `${each.toFixed(1)}ms per query`);
});

test('a plain name comes before longer names that share the word', () => {
  const top = search('arrow').slice(0, 8).map((h) => h.name);
  for (const n of ['arrow-left', 'arrow-right', 'arrow-up', 'arrow-down']) assert.ok(top.includes(n), `${n} missing from ${top}`);
});

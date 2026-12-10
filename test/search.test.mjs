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
    notification: 'bell', cart: 'shopping-cart', invoice: 'file-invoice', calendar: 'calendar', map: 'map',
    chat: 'message', camera: 'camera', money: 'wallet', pay: 'credit-card', help: 'help-circle',
    warning: 'alert-triangle', location: 'map-pin', table: 'layout-grid', news: 'file-text',
    accept: 'check', retry: 'refresh', appointment: 'calendar-event', leaderboard: 'trophy', parcel: 'package',
  };
  for (const [q, name] of Object.entries(expect)) assert.equal(first(q), name, q);
});

test('stem keeps words that only look plural', () => {
  assert.notEqual(first('news'), 'plus');
});

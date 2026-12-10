import test from 'node:test';
import assert from 'node:assert/strict';
import { theme } from '../dist/index.js';

test('theme: tailwind v4 @theme block names every colour', () => {
  const t = theme('#0ea5e9');
  assert.match(t.tailwind, /^@theme \{\n/);
  assert.ok(t.tailwind.includes(`  --color-glaze-brand: ${t.options.color};`));
  assert.ok(t.tailwind.includes(`  --color-glaze-ink: ${t.options.ink};`));
  t.harmony.forEach((c, i) => assert.ok(t.tailwind.includes(`  --color-glaze-${i + 1}: ${c};`)));
  assert.ok(t.tailwind.trimEnd().endsWith('}'));
});

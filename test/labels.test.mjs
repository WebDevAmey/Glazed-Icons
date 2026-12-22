import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { glaze } from '../dist/index.js';
import { GlazeLabel } from '../dist/react.js';
import { renderGlazeLabel, labelText } from '../dist/label-element.js';

/** React tiles carry a per-instance id prefix; take it off to compare with glaze(). */
const plain = (html) => html.replace(/(id="|url\(#)[\w-]+?-(?=glz-)/g, '$1');
const getter = (attrs) => (a) => attrs[a] ?? null;

test('GlazeLabel: tile is decorative, caption comes from labelFor', () => {
  const html = renderToStaticMarkup(createElement(GlazeLabel, { icon: 'trash' }));
  assert.match(html, /^<span style="display:inline-flex;position:relative;align-items:center;flex-direction:row;gap:8px">/);
  assert.match(html, /<span aria-hidden="true"[^>]*><svg /);
  assert.ok(html.endsWith('<span>Delete</span></span>'));
  assert.ok(plain(html).includes(glaze('trash', { size: 32 })));
});

test('GlazeLabel: label override, column layout, hidden caption stays in the markup', () => {
  const html = renderToStaticMarkup(createElement(GlazeLabel, { icon: 'trash', label: 'Remove file', layout: 'column', hideLabel: true, size: 16, hue: 'red' }));
  assert.ok(html.includes('flex-direction:column'));
  assert.match(html, /<span style="position:absolute;width:1px;[^"]*">Remove file<\/span>/);
  assert.ok(plain(html).includes(glaze('trash', { size: 16, hue: 'red' })));
});

test('glaze-label: renders tile and escaped caption from attributes', () => {
  const out = renderGlazeLabel(getter({ icon: 'trash', size: '20' }));
  assert.ok(out.startsWith('<span aria-hidden="true"'));
  assert.ok(out.includes(glaze('trash', { size: 20 })));
  assert.ok(out.endsWith('<span part="label">Delete</span>'));
  assert.equal(labelText(getter({ icon: 'trash', label: 'Bin <it>' })), 'Bin <it>');
  assert.ok(renderGlazeLabel(getter({ icon: 'trash', label: 'Bin <it>' })).includes('Bin &lt;it&gt;'));
  assert.ok(renderGlazeLabel(getter({ icon: 'trash', 'hide-label': '' })).includes('position:absolute'));
  assert.equal(renderGlazeLabel(getter({ icon: 'nope' })), '');
});

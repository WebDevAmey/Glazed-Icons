import { test } from 'node:test';
import assert from 'node:assert/strict';
import { glazeSvg } from '../dist/index.js';
import { sanitize } from '../dist/glaze-any.js';

test('sanitize: handlers after a slash are removed', () => {
  const out = sanitize('<g/onmouseover="alert(1)"><path/onclick=alert(1) d="M0 0"/></g>');
  assert.ok(!/on(mouseover|click)/i.test(out), out);
});

test('sanitize: external urls in styles are removed, local ones kept', () => {
  const out = sanitize('<path style="fill:url(https://x.example/t.png)" d="M0 0"/><path fill="url(#g)" d="M1 1"/><path style="fill:url(\'#h\')" d="M2 2"/>');
  assert.ok(!out.includes('x.example'), out);
  assert.ok(out.includes('url(#g)'));
  assert.ok(out.includes("url('#h')"), 'quoted local reference kept');
});

test('glazeSvg: a slash-separated handler never reaches the tile', () => {
  const out = glazeSvg('<svg viewBox="0 0 24 24"><path/onload="alert(1)" d="M5 12h14"/></svg>');
  assert.ok(!/onload/i.test(out));
});

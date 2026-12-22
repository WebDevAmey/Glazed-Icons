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

test('glazeSvg: namespaced names from drawing apps leave valid XML', () => {
  const out = glazeSvg('<svg xmlns:xlink="x" xmlns:inkscape="y" viewBox="0 0 24 24"><sodipodi:namedview id="n"><inkscape:grid/></sodipodi:namedview><defs><path id="a" d="M2 2h9"/></defs><g inkscape:label="Layer 1"><use xlink:href="#a"/><use href="#a" xlink:href="#a"/></g></svg>');
  assert.ok(!/xlink:|inkscape:|sodipodi:/.test(out), out);
  assert.equal(out.match(/<use href="#[^"]*-a"\/>/g)?.length, 2, out);
});

test('glazeSvg: colours from a style block or attribute are kept or repainted', () => {
  const svg = '<svg viewBox="0 0 24 24"><style>/* x */ @media print{.b{fill:#00f}} .b,.c{fill:#f00;font:x}</style><path class="b" fill="#0f0" d="M2 2h9"/><path style="fill:#abcdef;mix-blend-mode:normal" d="M3 3h9"/></svg>';
  const kept = glazeSvg(svg, { keepColors: true });
  assert.ok(kept.includes('d="M2 2h9" fill="#f00"/>'), kept);
  assert.ok(kept.includes('fill="#abcdef"') && kept.includes('mix-blend-mode'), kept);
  assert.ok(!/#f00|#abcdef/.test(glazeSvg(svg)));
  assert.ok(!glazeSvg('<svg viewBox="0 0 24 24"><style>.a{fill:url(https://x.example/a)}</style><path class="a" d="M1 1h2"/></svg>', { keepColors: true }).includes('x.example'));
});

test('glazeSvg: a slash-separated handler never reaches the tile', () => {
  const out = glazeSvg('<svg viewBox="0 0 24 24"><path/onload="alert(1)" d="M5 12h14"/></svg>');
  assert.ok(!/onload/i.test(out));
});

// Shared checks for the server-render tests. Each framework renders <RocketIcon size={40}
// hue="pink" title="Launch" /> and the result must hold exactly glaze('rocket', ...) in an
// accessible span.
import assert from 'node:assert/strict';
import { glaze } from '../../dist/index.js';

export const PROPS = { size: 40, hue: 'pink', radius: 'round', title: 'Launch' };
export const expected = () => glaze('rocket', { size: 40, hue: 'pink', radius: 'round' });

/** Loads a framework, or returns null so the test can skip when it is not installed. */
export async function load(...specs) {
  try {
    return await Promise.all(specs.map((s) => import(s)));
  } catch (e) {
    if (e.code === 'ERR_MODULE_NOT_FOUND') return null;
    throw e;
  }
}

/**
 * Serialisers differ on `<stop/>` vs `<stop></stop>`, and Angular's server DOM (domino) writes
 * `<fedropshadow>`; browsers restore SVG tag case when parsing, so compare case-insensitively.
 */
const expand = (html) => html.replace(/<([a-zA-Z]+)([^<>]*?)\s*\/>/g, '<$1$2></$1>').toLowerCase();

/** Wrappers prefix the SVG's ids per instance; take that off before comparing with glaze(). */
const unprefix = (html) => html.replace(/(id="|url\(#)[\w-]+?-(?=glz-)/g, '$1');

export function checkMarkup(raw, { decorative = false } = {}) {
  const html = unprefix(raw);
  assert.match(raw, /id="[\w-]+-glz-/, 'ids are unique to this tile');
  assert.ok(expand(html).includes(expand(expected())), 'renders the same SVG as glaze()');
  assert.match(html, /^<[a-z-]+[^>]*display:\s*inline-flex/, 'inline-flex wrapper');
  assert.match(html, /width:\s*40px/);
  if (decorative) assert.match(html, /aria-hidden="true"/);
  else {
    assert.match(html, /role="img"/);
    assert.match(html, /aria-label="Launch"/);
    assert.doesNotMatch(html.slice(0, html.indexOf('<svg')), /aria-hidden/);
  }
}

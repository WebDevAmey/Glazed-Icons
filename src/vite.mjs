// glaze-icons/vite: import any SVG as a Glazed tile at build time.
//   import logo from './logo.svg?glaze&hue=blue'        -> the tile SVG string
//   import Logo from './logo.svg?glaze&hue=blue&react'  -> a React component
// Built into dist/vite.js, where './index.mjs' becomes the package entry './index.js'.
import { readFile } from 'node:fs/promises';
import { glazeSvg } from './index.mjs';

const NUMBERS = ['size', 'glyph', 'gloss', 'rim', 'shadow', 'stroke'];
const STRINGS = ['hue', 'ink', 'rimStyle'];
const RADIUS_NAMES = ['sharp', 'soft', 'round', 'circle'];
const hex = (v) => (v.startsWith('#') ? v : `#${v}`);

/** Turns a query string like `glaze&hue=blue&size=48` into glazeSvg options. */
export function optionsFromQuery(query) {
  const q = new URLSearchParams(query);
  const out = {};
  for (const k of NUMBERS) if (q.has(k) && Number.isFinite(+q.get(k))) out[k] = +q.get(k);
  if (q.has('radius')) { const r = q.get('radius'); out.radius = RADIUS_NAMES.includes(r) ? r : +r; }
  for (const k of STRINGS) if (q.get(k)) out[k] = k === 'ink' ? hex(q.get(k)) : q.get(k);
  if (q.get('color')) out.color = hex(q.get('color'));
  if (q.has('optical')) out.optical = q.get('optical') !== 'false';
  if (q.has('keepColors')) out.keepColors = q.get('keepColors') !== 'false';
  return out;
}

const nameOf = (file) => file.split(/[\\/]/).pop().replace(/\.svg$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'icon';

function reactModule(svg, size) {
  const fluid = svg.replace(/^<svg([^>]*?) width="[\d.]+" height="[\d.]+"/, '<svg$1 width="100%" height="100%"');
  return `import { createElement, forwardRef } from 'react';
export const svg = ${JSON.stringify(fluid)};
const GlazedIcon = forwardRef(function GlazedIcon({ size = ${size}, title, style, ...rest }, ref) {
  return createElement('span', {
    ref, role: title ? 'img' : undefined, 'aria-label': title, 'aria-hidden': title ? undefined : true,
    style: { display: 'inline-flex', width: size, height: size, lineHeight: 0, ...style },
    dangerouslySetInnerHTML: { __html: svg }, ...rest,
  });
});
export default GlazedIcon;
`;
}

/**
 * The plugin. Options given here are defaults for every `?glaze` import; the query wins.
 * @param {import('./index').GlazeOptions & { keepColors?: boolean }} [defaults]
 */
export default function glazeIcons(defaults = {}) {
  return {
    name: 'glaze-icons',
    enforce: 'pre',
    async load(id) {
      const at = id.indexOf('?');
      if (at < 0) return null;
      const query = id.slice(at + 1);
      const q = new URLSearchParams(query);
      if (!q.has('glaze')) return null;
      const file = id.slice(0, at);
      this?.addWatchFile?.(file);
      const source = await readFile(file, 'utf8');
      const svg = glazeSvg(source, { name: nameOf(file), ...defaults, ...optionsFromQuery(query) });
      if (q.has('react')) return reactModule(svg, Number(q.get('size') ?? defaults.size) || 32);
      return `export default ${JSON.stringify(svg)};`;
    },
  };
}

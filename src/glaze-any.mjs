// Glaze any icon: turns any SVG (your own, a Figma export, a Lucide or Tabler glyph) into a
// Glazed tile, with every option a built-in icon has. The input is treated as untrusted.
import { toSvg, resolve } from './core.mjs';

const hash = (str) => { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36).slice(0, 6); };
const BLACK = /^(currentcolor|black|#000|#000000|#000000ff)$/i;

/** Removes anything that can run code or fetch from elsewhere. */
export function sanitize(body) {
  return body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|foreignObject|iframe|object|embed|audio|video)\b[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<(script|style|foreignObject|iframe|object|embed|audio|video|image)\b[^>]*\/?>/gi, '')
    .replace(/[\s/]+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, ' ')
    .replace(/\s+(?:xlink:)?href\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*')/gi, '')
    .replace(/url\(\s*(?!['"]?\s*#)[^)]*\)/gi, 'none')
    .replace(/javascript:/gi, '');
}

function readAttrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) out[m[1].toLowerCase()] = m[3] ?? m[4];
  return out;
}

/**
 * Parses an SVG into a 24-grid glyph record that toSvg can tile.
 * @returns {{ name: string, style: 'fill'|'stroke', body: string, hue: string, category: string, tags: string[], strokeWidth?: number, scale: number }}
 */
export function parseSvg(svg, { name, keepColors = false, ink = '#fff' } = {}) {
  const m = /<svg\b([^>]*)>([\s\S]*)<\/svg\s*>/i.exec(String(svg));
  if (!m) throw new Error('glaze-icons: glazeSvg needs an <svg> element');
  const a = readAttrs(m[1]);
  let [x, y, w, h] = (a.viewbox || '').trim().split(/[\s,]+/).map(Number);
  if (![x, y, w, h].every(Number.isFinite) || w <= 0 || h <= 0) {
    x = 0; y = 0; w = parseFloat(a.width) || 24; h = parseFloat(a.height) || 24;
  }
  const isStroke = a.stroke && a.stroke !== 'none' && a.fill === 'none';
  const id = name || 'custom-' + hash(String(svg));
  let body = sanitize(m[2]);
  // keep ids unique on a page that shows many glazed icons
  body = body
    .replace(/\bid\s*=\s*"([^"]+)"/g, `id="${id}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${id}-$1)`)
    .replace(/((?:xlink:)?href)\s*=\s*"#([^"]+)"/g, `$1="#${id}-$2"`);
  // paint every glyph colour with the ink, unless the caller wants the source colours
  body = body.replace(/\b(fill|stroke)\s*=\s*"([^"]+)"/g, (all, attr, v) => {
    if (v === 'none' || v.startsWith('url(')) return all;
    return keepColors && !BLACK.test(v) ? all : `${attr}="${ink}"`;
  });
  const s = 24 / Math.max(w, h);
  const tx = (24 - w * s) / 2 - x * s, ty = (24 - h * s) / 2 - y * s;
  const strokeWidth = parseFloat(a['stroke-width']);
  return {
    name: id,
    style: isStroke ? 'stroke' : 'fill',
    hue: 'blue',
    category: 'Custom',
    tags: [],
    scale: s,
    thin: true, // the shape is unknown, so never size the shadow from it
    ...(Number.isFinite(strokeWidth) && { strokeWidth }),
    body: `<g transform="translate(${+tx.toFixed(3)} ${+ty.toFixed(3)}) scale(${+s.toFixed(5)})">${body}</g>`,
  };
}

/** glazeSource(svg, hues, opts): any SVG string to a Glazed tile SVG string. */
export function glazeSource(svg, hues, opts = {}) {
  const { name, keepColors, ...rest } = opts;
  const ink = rest.ink || '#fff';
  const icon = parseSvg(svg, { name, keepColors, ink });
  if (icon.style === 'stroke') {
    // the tile sets stroke width on the 24 grid; undo the source's scale so weight stays even
    const o = resolve(icon, hues, rest);
    const inner = +(o.stroke / icon.scale).toFixed(4);
    icon.body = icon.body.replace(/^<g /, `<g stroke-width="${inner}" `);
  }
  return toSvg(icon, hues, { hue: 'blue', ...rest });
}

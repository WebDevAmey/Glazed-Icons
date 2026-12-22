// Glaze core: turns an icon record into a standalone glossy tile SVG.
//
// The tile, on a 32-unit grid:
//   fill   a vertical gradient from the hue's 400 shade to its 600 shade
//   gloss  white light falling from the top edge, fading out by the middle
//   edge   a hairline of black at 10%, so the tile holds its shape on any ground
//   rim    a line just inside the edge; glass by default, brightest at the top,
//          or one of the other RIM_STYLES (hairline, double, bevel, chrome, gold...)
//   glyph  white (or the icon's own ink), with a short soft shadow on light glyphs
// Every layer has a knob, so the same recipe goes from flat to very glossy.

export const RADII = { sharp: 4, soft: 8, round: 11, circle: 16 };
export const DEFAULTS = { size: 32, radius: 'soft', glyph: 17, gloss: 0.6, rim: 0.7, rimStyle: 'glass', shadow: 0.6, stroke: 2 };
/** Every rim type, in the order the site shows them. `rim` sets how strong it is. */
export const RIM_STYLES = ['glass', 'hairline', 'double', 'bevel', 'pressed', 'chrome', 'gold', 'tint', 'none'];

let look = {};
/**
 * One look for every tile an app draws: configure({ radius: 'round', rimStyle: 'gold' }).
 * Options set on a single tile still win. `hues` recolours built-in hues or adds your own, each as
 * one hex or a [light, base, dark] triple. Every call replaces the last; configure() resets.
 */
export function configure(options = {}) {
  const { size: _size, title: _title, idPrefix: _id, hues, ...rest } = options;
  look = defined(rest);
  if (hues) look.hues = Object.fromEntries(Object.entries(hues).map(([name, v]) => [name, Array.isArray(v) ? v : shadesFrom(v)]));
}
const defined = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
/** The tile's own options over the app's look. A hue on the tile also beats a colour in the look. */
function withLook(opts) {
  if (!Object.keys(look).length) return opts;
  const own = defined(opts);
  const { color, ...rest } = look;
  return { ...rest, ...(color && !own.hue && { color }), ...own };
}

/** A glaze() radius as a CSS percentage of the tile, for --glaze-radius: 'soft' -> '25%'. */
export function radiusPercent(radius = look.radius) {
  const r = typeof radius === 'number' && Number.isFinite(radius)
    ? Math.min(16, Math.max(0, radius))
    : RADII[radius ?? 'soft'] ?? RADII.soft;
  return `${+((r / 32) * 100).toFixed(3)}%`;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

function hexToRgb(hex) {
  const h = String(hex).replace('#', '');
  const f = h.length < 6 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(f.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const toHex = (rgb) => '#' + rgb.map((c) => Math.round(clamp(c, 0, 255)).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => a.map((c, i) => c + (b[i] - c) * t);
const hash = (str) => { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36).slice(0, 6); };

const isHex = (v) => typeof v === 'string' && /^#?([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(v.trim());
/** A CSS colour that is safe inside an attribute, else undefined. */
const cssColor = (v) => (typeof v === 'string' && /^[#\w\s(),.%/+-]+$/.test(v) ? v : undefined);
const escapeText = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Light, base and dark shades from any hex colour. */
export function shadesFrom(hex) {
  const base = hexToRgb(hex);
  return [toHex(mix(base, [255, 255, 255], 0.26)), toHex(base), toHex(mix(base, [0, 0, 0], 0.16))];
}

/**
 * Recolours a multi-colour glyph. `colors` is either an array matching the icon's
 * palette slot by slot (null or '' keeps a slot) or a map from original hex to new hex.
 */
export function repaint(icon, colors) {
  if (!colors || !icon.palette) return icon.body;
  const map = {};
  if (Array.isArray(colors)) icon.palette.forEach((c, i) => { if (colors[i]) map[c.toLowerCase()] = colors[i]; });
  else for (const [k, v] of Object.entries(colors)) if (v) map[k.toLowerCase()] = v;
  if (!Object.keys(map).length) return icon.body;
  return icon.body.replace(/(fill|stroke)="(#[0-9a-fA-F]{3,8})"/g, (m, attr, hex) => {
    const to = map[hex.toLowerCase()];
    return to && /^#[0-9a-fA-F]{3,8}$/.test(to) ? `${attr}="${to}"` : m;
  });
}

/** True when a glyph colour is dark enough that a drop shadow would muddy it. */
export function isDarkInk(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/**
 * Optical sizes: a small tile redraws itself so it stays readable, like optical sizes in type.
 * Less gloss, a lighter rim, no glyph shadow, a larger glyph and a firmer line. At 28px and up
 * nothing changes. Only options the caller did not set are adjusted.
 */
export const OPTICAL = [
  // [max px, glyph +units, gloss x, rim x, rim style, shadow x, stroke]
  [16, 3, 0.35, 0.5, 'hairline', 0, 2.4],
  [20, 2, 0.55, 0.7, null, 0, 2.2],
  [27, 1, 0.8, 0.9, null, 0.6, null],
];
export function optical(size) {
  const row = OPTICAL.find(([max]) => size <= max);
  if (!row) return null;
  const [, glyph, gloss, rim, rimStyle, shadow, stroke] = row;
  return { glyph, gloss, rim, rimStyle, shadow, stroke };
}

/** Resolves options to concrete numbers on the 32-unit grid. */
export function resolve(icon, hues, options = {}) {
  const opts = withLook(options);
  const shades = (h) => (look.hues && Object.hasOwn(look.hues, h) ? look.hues[h] : Object.hasOwn(hues, h) ? hues[h] : undefined);
  const colors = isHex(opts.color) ? shadesFrom(opts.color.trim()) : shades(opts.hue ?? icon.hue) ?? shades(icon.hue) ?? hues.blue;
  const r = typeof opts.radius === 'number' ? clamp(opts.radius, 0, 16) : RADII[opts.radius ?? DEFAULTS.radius] ?? RADII.soft;
  const ink = cssColor(opts.ink) || icon.ink || '#fff';
  const dark = isDarkInk(ink);
  const size = num(opts.size, DEFAULTS.size);
  const t = opts.optical === false ? null : optical(size);
  const set = (k) => typeof opts[k] === 'number' && Number.isFinite(opts[k]);
  const baseGlyph = num(icon.glyph, DEFAULTS.glyph);
  const baseShadow = num(icon.shadow, dark ? 0 : DEFAULTS.shadow);
  const rimStyle = RIM_STYLES.includes(opts.rimStyle) ? opts.rimStyle : (t?.rimStyle ?? 'glass');
  return {
    ink,
    ...(opts.colors && { colors: opts.colors }),
    size,
    colors,
    r,
    glyph: clamp(set('glyph') ? opts.glyph : baseGlyph + (t?.glyph ?? 0), 8, 26),
    gloss: clamp(set('gloss') ? opts.gloss : DEFAULTS.gloss * (t?.gloss ?? 1), 0, 1),
    rim: clamp(set('rim') ? opts.rim : DEFAULTS.rim * (t?.rim ?? 1), 0, 1),
    // only recorded when it differs, so default tiles keep their exact output
    ...(rimStyle !== 'glass' && { rimStyle }),
    shadow: clamp(set('shadow') ? opts.shadow : baseShadow * (t?.shadow ?? 1), 0, 1),
    stroke: clamp(set('stroke') ? opts.stroke : (t?.stroke ?? DEFAULTS.stroke), 1, 3),
  };
}

const f3 = (v) => +v.toFixed(3);
const ring = (inset, r, attrs) => `<rect x="${inset}" y="${inset}" width="${32 - 2 * inset}" height="${32 - 2 * inset}" rx="${Math.max(r - inset, 0)}" ${attrs}/>`;
const stops = (list, k) => list.map(([at, color, op]) => `<stop offset="${at}" stop-color="${color}" stop-opacity="${f3(op * k)}"/>`).join('');
const METALS = {
  chrome: [[0, '#ffffff', 1], [0.3, '#a7aebb', 1], [0.52, '#f4f6f9', 1], [0.78, '#6b7280', 1], [1, '#e2e5ea', 1]],
  gold: [[0, '#fff4c7', 1], [0.3, '#d6a21c', 1], [0.52, '#fff0b0', 1], [0.78, '#a07400', 1], [1, '#f2d36b', 1]],
};

/** The rim layer for a resolved tile: [defs, shapes]. */
function rim(o, id) {
  const style = o.rimStyle || 'glass';
  const k = o.rim;
  if (k <= 0 || style === 'none') return ['', ''];
  const grad = (dir, list) => `<linearGradient id="${id}-r" ${dir} gradientUnits="userSpaceOnUse">${stops(list, k)}</linearGradient>`;
  const down = 'x1="16" y1="1" x2="16" y2="31"', diag = 'x1="2" y1="2" x2="30" y2="30"';
  switch (style) {
    case 'hairline':
      return ['', ring(1.25, o.r, `stroke="#fff" stroke-opacity="${f3(0.5 * k)}" stroke-width="0.5"`)];
    case 'double':
      return ['', ring(1.25, o.r, `stroke="#fff" stroke-opacity="${f3(0.55 * k)}" stroke-width="0.6"`)
        + ring(3, o.r, `stroke="#fff" stroke-opacity="${f3(0.3 * k)}" stroke-width="0.5"`)];
    case 'bevel':
      return [grad(diag, [[0, '#fff', 0.75], [0.5, '#fff', 0.08], [0.5, '#000', 0], [1, '#000', 0.3]]), ring(1.5, o.r, `stroke="url(#${id}-r)" stroke-width="1.6"`)];
    case 'pressed':
      return [grad(diag, [[0, '#000', 0.32], [0.5, '#000', 0], [0.5, '#fff', 0.06], [1, '#fff', 0.6]]), ring(1.5, o.r, `stroke="url(#${id}-r)" stroke-width="1.6"`)];
    case 'chrome':
    case 'gold':
      return [grad(down, METALS[style]), ring(1.25, o.r, `stroke="url(#${id}-r)" stroke-width="1.5"`)];
    case 'tint': {
      const light = toHex(mix(hexToRgb(o.colors[0]), [255, 255, 255], 0.55));
      return [grad(down, [[0, light, 1], [1, light, 0.55]]), ring(1.25, o.r, `stroke="url(#${id}-r)" stroke-width="1.5"`)];
    }
    default: // glass: kept byte-for-byte as it has always been written
      return [`<linearGradient id="${id}-r" x1="16" y1="1" x2="16" y2="31" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity="${(0.6 * k).toFixed(3)}"/><stop offset="0.5" stop-color="#fff" stop-opacity="${(0.16 * k).toFixed(3)}"/><stop offset="1" stop-color="#fff" stop-opacity="${(0.28 * k).toFixed(3)}"/></linearGradient>`,
        ring(1.5, o.r, `stroke="url(#${id}-r)"`)];
  }
}

// ---- finishes (plan 10) ------------------------------------------------------
/** Every material, in the order the site shows them. `glass` is the default tile above. */
export const FINISHES = ['glass', 'flat', 'outline', 'duotone', 'bare'];

/**
 * Writes one colour. With cssVars on, it reads a custom property and falls back to the colour, so
 * a stylesheet can repaint tiles that are already on the page: --glaze-from, --glaze-base,
 * --glaze-to and --glaze-ink, plus --glaze-gloss and --glaze-rim from 0 to 1.
 */
const painter = (cssVars) => (attr, name, value) => (cssVars ? `style="${attr}:var(--glaze-${name},${value})"` : `${attr}="${value}"`);
/** The attributes of the group around a glyph. Icons from defineIcon() are drawn in currentColor. */
function paintGlyph(icon, paint, name, ink, stroke) {
  const own = icon.custom ? `${paint('color', name, ink)} ` : '';
  const main = (attr) => (icon.custom ? `${attr}="currentColor"` : paint(attr, name, ink));
  return own + (icon.style === 'fill'
    ? `${main('fill')} stroke="none"`
    : `fill="none" ${main('stroke')} stroke-width="${icon.custom ? f3(stroke / icon.scale) : stroke}" stroke-linecap="round" stroke-linejoin="round"`);
}
/** Some line icons carry small solid details drawn in white; they follow the ink like the lines do. */
function inked(icon, body, ink, cssVars) {
  if (icon.multi || icon.custom || (ink === '#fff' && !cssVars)) return body;
  return body.replace(/fill="#fff"/g, cssVars ? `style="fill:var(--glaze-ink,${ink})"` : `fill="${ink}"`);
}

/**
 * The quieter finishes keep the drawing and swap the material. Each case picks its layers
 * before one shared assembly; resolve() still supplies the optical glyph size and stroke.
 */
function finished(icon, o, opts, finish) {
  const [c4, c5, c6] = o.colors;
  // On a dark ground the tinted finishes step up a shade: 400 for lines, a 300 for the duotone glyph.
  const dark = opts.scheme === 'dark';
  const line = dark ? c4 : c5;
  const paint = painter(opts.cssVars);
  // which variable drives the line and the glyph, when the caller asks for CSS variables
  const lineVar = dark ? 'from' : 'base';
  let inkVar = 'ink';
  let tile = '', ink = o.ink, glyph = o.glyph;
  switch (finish) {
    case 'flat':
      tile = `<rect width="32" height="32" rx="${o.r}" ${paint('fill', 'base', c5)}/>`;
      break;
    case 'outline': {
      // 1.5 real pixels at any size, drawn inside the tile edge
      const w = f3(clamp(48 / o.size, 0.5, 3));
      tile = ring(f3(w / 2), o.r, `fill="none" ${paint('stroke', lineVar, line)} stroke-width="${w}"`);
      ink = line; inkVar = lineVar;
      // a thick border at small sizes eats into the tile; give the glyph that room back
      if (typeof opts.glyph !== 'number') glyph = f3(glyph - Math.max(0, w - 1.5));
      break;
    }
    case 'duotone':
      tile = dark
        ? `<rect width="32" height="32" rx="${o.r}" ${paint('fill', 'from', c4)} fill-opacity="0.16"/>`
        : `<rect width="32" height="32" rx="${o.r}" ${paint('fill', 'base', c5)} fill-opacity="0.14"/>`;
      ink = dark ? toHex(mix(hexToRgb(c4), [255, 255, 255], 0.35)) : c6;
      inkVar = dark ? 'from' : 'to';
      break;
    case 'bare':
      // no tile to sit in, so the glyph takes the whole 24-unit live area, like a plain icon
      ink = line; inkVar = lineVar;
      if (typeof opts.glyph !== 'number') glyph = 24;
      break;
  }
  if (cssColor(opts.ink)) ink = opts.ink;
  const off = (32 - glyph) / 2;
  const k = (glyph / 24).toFixed(4);
  const glyphPaint = paintGlyph(icon, paint, cssColor(opts.ink) ? 'ink' : inkVar, ink, o.stroke);
  const title = opts.title ? `<title>${escapeText(opts.title)}</title>` : '';
  const a11y = opts.title ? 'role="img"' : 'aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.size}" height="${o.size}" viewBox="0 0 32 32" fill="none" ${a11y} data-finish="${finish}">${title}`
    + tile
    + `<g transform="translate(${off} ${off}) scale(${k})" ${glyphPaint}>${inked(icon, repaint(icon, opts.colors), ink, opts.cssVars)}</g>`
    + `</svg>`;
}
/** Tiles smaller than this use an icon's simplified 16-grid glyph (`icon.small`) when it has one. */
export const SMALL_BELOW = 20;

export function toSvg(icon, hues, options = {}) {
  const opts = withLook(options);
  const paint = painter(opts.cssVars);
  if (opts.finish && opts.finish !== 'glass' && FINISHES.includes(opts.finish)) return finished(icon, resolve(icon, hues, opts), opts, opts.finish);
  const o = resolve(icon, hues, opts);
  const [c4, , c6] = o.colors;
  const { ink: _ink, ...plain } = o;
  // Browsers resolve url(#id) to the first match on the page, so two tiles that share ids break when
  // the first one is hidden. Wrappers pass a unique idPrefix; plain strings stay stable without one.
  const pre = opts.idPrefix ? String(opts.idPrefix).replace(/[^\w-]/g, '') + '-' : '';
  const id = `${pre}glz-${icon.name}-${opts.cssVars ? 'v' : ''}${hash(JSON.stringify(o.ink === '#fff' ? plain : o))}`;
  // Optical sizes, part two: below 20px an icon with a simplified 16-grid glyph uses it.
  const small = typeof icon.small === 'string' && o.size < SMALL_BELOW && opts.optical !== false;
  const body = small ? icon.small : inked(icon, repaint(icon, opts.colors), o.ink, opts.cssVars);
  const off = (32 - o.glyph) / 2;
  let [rimDefs, rimShape] = rim(o, id);
  if (opts.cssVars && rimShape) rimShape = `<g style="opacity:var(--glaze-rim,1)">${rimShape}</g>`;
  const k = (o.glyph / (small ? 16 : 24)).toFixed(4);
  const line = small ? f3(o.stroke * 16 / 24) : o.stroke;
  const glyphPaint = paintGlyph(icon, paint, 'ink', o.ink, line);
  const title = opts.title ? `<title>${escapeText(opts.title)}</title>` : '';
  const a11y = opts.title ? 'role="img"' : 'aria-hidden="true"';
  // A straight line has a zero-width box, and a filter sized from that box hides it. Give those the whole tile.
  const area = icon.thin ? 'filterUnits="userSpaceOnUse" x="0" y="0" width="32" height="32"' : 'x="-50%" y="-50%" width="200%" height="200%"';
  const shadow = o.shadow > 0
    ? `<filter id="${id}-s" ${area} color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="${(0.4 + 0.6 * o.shadow).toFixed(2)}" stdDeviation="${(0.35 + 0.55 * o.shadow).toFixed(2)}" flood-color="#000" flood-opacity="${(0.32 * o.shadow).toFixed(3)}"/></filter>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.size}" height="${o.size}" viewBox="0 0 32 32" fill="none" ${a11y}>${title}<defs>`
    + `<linearGradient id="${id}-f" x1="16" y1="0" x2="16" y2="32" gradientUnits="userSpaceOnUse"><stop ${paint('stop-color', 'from', c4)}/><stop offset="1" ${paint('stop-color', 'to', c6)}/></linearGradient>`
    + `<linearGradient id="${id}-g" x1="16" y1="0" x2="16" y2="18" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity="${(0.42 * o.gloss).toFixed(3)}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
    + rimDefs
    + shadow + `</defs>`
    + `<rect width="32" height="32" rx="${o.r}" fill="url(#${id}-f)"/>`
    + (o.gloss > 0 ? `<rect width="32" height="32" rx="${o.r}" fill="url(#${id}-g)"${opts.cssVars ? ' style="opacity:var(--glaze-gloss,1)"' : ''}/>` : '')
    + rimShape
    + `<rect x="0.5" y="0.5" width="31" height="31" rx="${Math.max(o.r - 0.5, 0)}" stroke="#000" stroke-opacity="0.1"/>`
    + `<g${o.shadow > 0 ? ` filter="url(#${id}-s)"` : ''}><g transform="translate(${off} ${off}) scale(${k})" ${glyphPaint}>${body}</g></g>`
    + `</svg>`;
}

// glaze-icons/motion: living tiles. Pairs with glaze-icons/motion.css.
// Nothing here touches the DOM at import time, so it is safe to import on a server.
import { glaze, RADII } from './index.js';

/** The strong ease-out every tile motion uses. Matches --glaze-ease-out in motion.css. */
export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

/** A glaze() radius as a CSS percentage of the tile, for --glaze-radius: 'soft' -> '25%'. */
export function radiusPercent(radius) {
  const r = typeof radius === 'number' && Number.isFinite(radius)
    ? Math.min(16, Math.max(0, radius))
    : RADII[radius ?? 'soft'] ?? RADII.soft;
  return `${+((r / 32) * 100).toFixed(3)}%`;
}

// ---------- glyph morphs ----------

/** Glyph pairs worth morphing between. Any two names work with morph(); these are the shipped ones. */
export const MORPHS = [
  ['copy', 'check'],
  ['send', 'circle-check'],
  ['player-play', 'player-pause'],
  ['eye', 'eye-off'],
  ['bell', 'bell-ringing'],
  ['heart-outline', 'heart'],
];

// Motion-only glyphs drawn on another icon's tile. The catalog's heart is filled, so the
// "not liked yet" state is Tabler's outline heart (MIT), stroked like any outline glyph.
const VARIANTS = {
  'heart-outline': ['heart', (glyph, opts) => glyph.replace(/fill="([^"]+)" stroke="none">[\s\S]*<\/g><\/g>$/, (_, ink) =>
    `fill="none" stroke="${ink}" stroke-width="${typeof opts.stroke === 'number' ? Math.min(3, Math.max(1, opts.stroke)) : 2}" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" /></g></g>`)],
};

/** glaze() for a name, including the motion-only variants such as 'heart-outline'. */
export function renderTile(name, opts = {}, render = glaze) {
  const variant = VARIANTS[name];
  if (!variant) return render(name, opts);
  const { head, glyph } = splitTile(render(variant[0], opts));
  return head + variant[1](glyph, opts) + '</svg>';
}

const EDGE = /<rect x="0\.5" y="0\.5"[^>]*\/>/;

/**
 * Splits a glaze() SVG string into the still tile and the glyph that sits on it.
 * `head` is everything up to and including the edge hairline, `glyph` runs to </svg>,
 * `filter` is the glyph shadow definition ('' when the tile has none), `id` the tile's id prefix.
 */
export function splitTile(svg) {
  const m = EDGE.exec(svg);
  const end = svg.lastIndexOf('</svg>');
  if (!m || end < 0) throw new Error('glaze-icons: not a glaze() tile');
  const at = m.index + m[0].length;
  return {
    head: svg.slice(0, at),
    glyph: svg.slice(at, end),
    filter: (svg.match(/<filter id="[^"]+-s"[\s\S]*?<\/filter>/) || [''])[0],
    id: (svg.match(/id="(glz-[^"]+)-f"/) || [])[1] || '',
  };
}

const attr = (v) => String(v).replace(/[^\w-]/g, '');

/** The markup morph() inserts for a glyph: the glyph wrapped in a group it can fade and scale. */
export function glyphMarkup(name, opts = {}, render = glaze) {
  const { glyph, filter } = splitTile(renderTile(name, opts, render));
  return { group: `<g class="glaze-glyph" data-glyph="${attr(name)}">${glyph}</g>`, filter };
}

/**
 * The two resting states of a morphing glyph, as inline styles. Opacity plus a small scale,
 * with a blur that hides the moment both glyphs overlap. Reduced motion keeps only opacity.
 */
export function glyphStyles({ reduce = false, blur = true, size = 32 } = {}) {
  // the blur is in the tile's own units (a 32 grid), so scale it to stay ~2 screen px at any size
  const px = +((2 * 32) / (size || 32)).toFixed(3);
  const soft = blur && !reduce;
  return {
    shown: { opacity: '1', transform: reduce ? 'none' : 'scale(1)', filter: soft ? 'blur(0px)' : 'none' },
    hidden: { opacity: '0', transform: reduce ? 'none' : 'scale(0.9)', filter: soft ? `blur(${px}px)` : 'none' },
  };
}

/** The CSS transition morph() sets on each glyph. */
export function glyphTransition(duration) {
  return duration > 0 ? ['opacity', 'transform', 'filter'].map((p) => `${p} ${duration}ms ${EASE_OUT}`).join(', ') : 'none';
}

/** True when the element should get the gentle variant: an ancestor opts in, or the OS asks. */
export function prefersReducedMotion(el) {
  if (el?.closest?.('[data-reduce-motion]')) return true;
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const SVGNS = 'http://www.w3.org/2000/svg';
const glyphsOf = (svg) => [...svg.children].filter((c) => c.classList?.contains('glaze-glyph'));
const apply = (g, styles) => Object.assign(g.style, styles);
// once a glyph has faded out and nothing has called it back, it leaves the DOM
function dropWhenHidden(g) {
  if (g.__glazeDrop) return;
  g.__glazeDrop = (e) => { if (e.propertyName === 'opacity' && g.getAttribute('data-state') === 'out') g.remove(); };
  g.addEventListener('transitionend', g.__glazeDrop);
}

/**
 * Crossfades the glyph inside a rendered tile to another icon's glyph. The tile itself stays.
 * Uses CSS transitions, so calling it again mid-way retargets from where it is.
 *
 *   morph(el, 'check')                    // el contains a glaze() SVG, or is a <glaze-icon>
 *   morph(el, 'copy', { duration: 0 })    // jump without animating
 *
 * opts: duration (ms, default 200; 150 when reduced), blur (default true), reduce (default:
 * prefers-reduced-motion or a [data-reduce-motion] ancestor), options (glaze() options for the
 * new glyph; a <glaze-icon> supplies its own), from (name of the glyph showing before the first
 * morph; a <glaze-icon> supplies its name). Returns the glyph group now showing, or null.
 */
export function morph(el, toName, opts = {}) {
  const svg = el?.querySelector?.('svg');
  if (!svg) return null;
  const options = { ...(el.glazeOptions?.() ?? {}), ...opts.options };
  const reduce = opts.reduce ?? prefersReducedMotion(el);
  const duration = opts.duration ?? (reduce ? 150 : 200);
  const size = Number(svg.getAttribute('width')) || options.size || 32;
  const { shown, hidden } = glyphStyles({ reduce, blur: opts.blur !== false, size });

  // first morph: wrap the glyph glaze() drew, so it fades like the ones we add
  if (!glyphsOf(svg).length) {
    const original = svg.lastElementChild;
    if (!original || original.tagName.toLowerCase() !== 'g') return null;
    const wrap = document.createElementNS(SVGNS, 'g');
    wrap.setAttribute('class', 'glaze-glyph');
    wrap.setAttribute('data-glyph', attr(opts.from ?? el.getAttribute?.('name') ?? ''));
    svg.insertBefore(wrap, original);
    wrap.appendChild(original);
  }

  let target = glyphsOf(svg).find((g) => g.getAttribute('data-glyph') === toName);
  if (!target) {
    let markup;
    try { markup = glyphMarkup(toName, options, opts.render); } catch { return null; }
    const tmp = document.createElementNS(SVGNS, 'svg');
    tmp.innerHTML = markup.group + (markup.filter ? `<defs>${markup.filter}</defs>` : '');
    target = tmp.querySelector('.glaze-glyph');
    const filter = tmp.querySelector('filter');
    if (filter && ![...svg.querySelectorAll('filter')].some((f) => f.id === filter.id)) svg.querySelector('defs')?.appendChild(filter);
    target.style.transformOrigin = '16px 16px';
    target.style.transition = 'none';
    apply(target, hidden);
    svg.appendChild(target);
    target.getBoundingClientRect(); // commit the hidden state so the transition runs from it
  }

  const transition = glyphTransition(duration);
  for (const g of glyphsOf(svg)) {
    const on = g === target;
    g.style.transformOrigin = '16px 16px';
    g.style.transition = transition;
    g.setAttribute('data-state', on ? 'in' : 'out');
    apply(g, on ? shown : hidden);
    if (on) continue;
    if (duration > 0) dropWhenHidden(g);
    else g.remove();
  }
  return target;
}

// ---------- loading and success ----------

/** The loading layer: a ring-shaped mask (still) holding a conic highlight (turning). */
export const ORBIT = '<span class="glaze-orbit" aria-hidden="true"><span></span></span>';

/**
 * Which glyph a success state shows: the attribute's value when it names one, else the
 * icon's own pair when it ends in a check (send -> circle-check), else 'check'.
 */
export function successGlyph(name, value) {
  if (value && value !== 'true') return value;
  const pair = MORPHS.find(([a]) => a === name);
  if (pair && pair[1].includes('check')) return pair[1];
  return String(name ?? '').startsWith('circle') ? 'circle-check' : 'check';
}

/** Starts or stops the rim orbit on a tile host. Stopping fades the highlight out over 200ms. */
export function setLoading(el, on) {
  const orbit = [...el.children].find((c) => c.classList?.contains('glaze-orbit'));
  if (on) {
    el.setAttribute('aria-busy', 'true');
    if (orbit) orbit.removeAttribute('data-state');
    else el.insertAdjacentHTML('beforeend', ORBIT);
    return;
  }
  el.removeAttribute('aria-busy');
  if (!orbit || orbit.getAttribute('data-state') === 'done') return;
  orbit.setAttribute('data-state', 'done');
  setTimeout(() => { if (orbit.getAttribute('data-state') === 'done') orbit.remove(); }, 200);
}

/**
 * Success: one sheen pass, then the glyph morphs to a check (300ms) and holds. Turning it off
 * morphs back. opts: to (glyph), from (the resting glyph), instant (no motion, e.g. first paint).
 */
export function setSuccess(el, on, opts = {}) {
  const from = opts.from ?? el.getAttribute?.('name') ?? '';
  const duration = opts.instant ? 0 : prefersReducedMotion(el) ? 150 : 300;
  if (on) {
    // park the sheen first and let styles settle, so "run" transitions instead of appearing done
    if (!opts.instant && el.getAttribute('data-glaze-sheen') !== '') {
      el.setAttribute('data-glaze-sheen', '');
      if (typeof getComputedStyle === 'function') getComputedStyle(el, '::after').transform;
    }
    el.setAttribute('data-glaze-sheen', 'run');
    return morph(el, opts.to ?? successGlyph(from), { from, duration });
  }
  if (el.hasAttribute?.('data-glaze-sheen')) el.setAttribute('data-glaze-sheen', '');
  return morph(el, from, { from, duration });
}

// ---------- animated SVG export (SMIL) ----------

const EASE = '0.25 0.1 0.25 1'; // CSS ease
const OUT = '0.23 1 0.32 1'; // --glaze-ease-out
const HOLD = '0 0 1 1';
const ms = (v) => `${Math.round(v)}ms`;
const t3 = (v) => +v.toFixed(4);

/**
 * A self-contained animated tile, for places with no CSS or JS (email, slides, README files).
 * The motion is SMIL inside the SVG, so it plays in an <img> tag.
 *
 *   toAnimatedSvg('rocket', { animate: 'sheen' })            // light crosses every 3s
 *   toAnimatedSvg('copy', { animate: 'morph', to: 'check' })  // copy <-> check, every 3s
 *   toAnimatedSvg('copy', { animate: 'morph', to: 'check', loop: false })  // once, then holds
 *
 * opts: animate ('sheen' | 'morph'), to (morph target, default from successGlyph), loop (default
 * true), duration (the move itself; sheen 600ms, morph 300ms), every (loop period, default 3000ms),
 * plus every glaze() option. SMIL cannot see prefers-reduced-motion; use loop: false where that matters.
 */
export function toAnimatedSvg(name, opts = {}) {
  const { animate = 'sheen', to, loop = true, duration, every = 3000, render = glaze, ...glazeOpts } = opts;
  const tile = splitTile(renderTile(name, glazeOpts, render));
  const rx = (tile.head.match(/<rect width="32" height="32" rx="([\d.]+)"/) || [])[1] ?? '8';
  const id = tile.id || 'glz-anim';
  const close = (defs, layer) => tile.head.replace('</defs>', defs + '</defs>') + layer + '</svg>';

  if (animate === 'sheen') {
    const d = duration ?? 600;
    const period = loop ? Math.max(every, d) : d;
    const k = t3(d / period);
    const timing = loop
      ? `values="-32 0;32 0;32 0" keyTimes="0;${k};1" keySplines="${EASE};${HOLD}" repeatCount="indefinite"`
      : `values="-32 0;32 0" keyTimes="0;1" keySplines="${EASE}" fill="freeze"`;
    const defs = `<linearGradient id="${id}-sh" x1="0" y1="0" x2="32" y2="8" gradientUnits="userSpaceOnUse"><stop offset="0.3" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.42"/><stop offset="0.7" stop-color="#fff" stop-opacity="0"/></linearGradient>`
      + `<clipPath id="${id}-c"><rect width="32" height="32" rx="${rx}"/></clipPath>`;
    const band = `<g clip-path="url(#${id}-c)"><rect width="32" height="32" fill="url(#${id}-sh)" transform="translate(-32 0)">`
      + `<animateTransform attributeName="transform" type="translate" dur="${ms(period)}" calcMode="spline" ${timing}/></rect></g>`;
    // the band passes under the glyph, as on the live tile
    return close(defs, band + tile.glyph);
  }

  if (animate === 'morph') {
    const target = to ?? successGlyph(name);
    const next = splitTile(renderTile(target, glazeOpts, render));
    const d = duration ?? 300;
    const period = loop ? Math.max(every, 4 * d) : d;
    // loop: hold A, cross to B by the middle, hold B, cross back by the end
    const a = t3((period / 2 - d) / period), b = t3((period - d) / period);
    const keys = loop ? { times: `0;${a};0.5;${b};1`, splines: `${HOLD};${OUT};${HOLD};${OUT}` } : { times: '0;1', splines: OUT };
    const anim = (attr, type) => (vals) => `<${type} attributeName="${attr}"${type === 'animateTransform' ? ' type="scale"' : ''} values="${vals}" keyTimes="${keys.times}" calcMode="spline" keySplines="${keys.splines}" dur="${ms(period)}" ${loop ? 'repeatCount="indefinite"' : 'fill="freeze"'}/>`;
    const opacity = anim('opacity', 'animate');
    const scale = anim('transform', 'animateTransform');
    const layer = (glyph, ops, scales) => `<g opacity="${ops.split(';')[0]}">${opacity(ops)}<g transform="translate(16 16)"><g>${scale(scales)}<g transform="translate(-16 -16)">${glyph}</g></g></g></g>`;
    const out = loop ? ['1;1;0;0;1', '1;1;0.9;0.9;1'] : ['1;0', '1;0.9'];
    const into = loop ? ['0;0;1;1;0', '0.9;0.9;1;1;0.9'] : ['0;1', '0.9;1'];
    const defs = next.filter && !tile.head.includes(next.filter.match(/id="[^"]+"/)[0]) ? next.filter : '';
    return close(defs, layer(tile.glyph, ...out) + layer(next.glyph, ...into));
  }

  throw new Error(`glaze-icons: unknown animation "${animate}" (use 'sheen' or 'morph')`);
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toSvg } from '../src/core.mjs';
import { writeTargets } from './targets.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const here = path.join(root, 'src');
const { hues, icons } = JSON.parse(fs.readFileSync(path.join(here, 'data.json'), 'utf8'));
const out = root;
for (const d of ['svg', 'dist']) {
  fs.rmSync(path.join(out, d), { recursive: true, force: true });
  fs.mkdirSync(path.join(out, d), { recursive: true });
}

const pascal = (n) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
const VERSION = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;
const synonyms = JSON.parse(fs.readFileSync(path.join(here, 'synonyms.json'), 'utf8'));
const labels = JSON.parse(fs.readFileSync(path.join(here, 'labels.json'), 'utf8'));

// Every intent must point at icons that exist, or search quietly finds nothing.
const known = new Set(icons.map((i) => i.name));
for (const [word, list] of Object.entries(synonyms.intents)) for (const n of list) if (!known.has(n)) throw new Error(`synonyms.json: "${word}" names unknown icon "${n}"`);
for (const n of Object.keys(labels)) if (!known.has(n)) throw new Error(`labels.json: unknown icon "${n}"`);

// A visible label for every icon: the reviewed one, else the name in sentence case.
const DROP = new Set(['device', 'player', 'circle']);
const autoLabel = (n) => { const w = n.split('-').filter((p) => !DROP.has(p)); const s = (w.length ? w : n.split('-')).join(' '); return s[0].toUpperCase() + s.slice(1); };
for (const ic of icons) ic.label = labels[ic.name] || autoLabel(ic.name);

// --- plan 05: simplified 16-grid glyphs for tiles under 20px (src/glyphs/small/<name>.svg) ---
const smallDir = path.join(here, 'glyphs', 'small');
for (const f of fs.existsSync(smallDir) ? fs.readdirSync(smallDir).filter((x) => x.endsWith('.svg')) : []) {
  const ic = icons.find((i) => i.name === f.slice(0, -4));
  if (!ic || ic.style !== 'stroke') throw new Error(`glyphs/small/${f}: needs a stroke icon of the same name`);
  ic.small = fs.readFileSync(path.join(smallDir, f), 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').trim();
}
// --- end plan 05 ---

// 1. Standalone SVGs, one per icon, in its own colour.
for (const ic of icons) fs.writeFileSync(path.join(out, 'svg', `${ic.name}.svg`), toSvg(ic, hues) + '\n');

// 2. Metadata
const meta = icons.map(({ body, source, small: _small, ...m }) => ({ ...m, component: pascal(m.name) + 'Icon' }));
fs.writeFileSync(path.join(out, 'icons.json'), JSON.stringify({ version: VERSION, hues, icons: meta }, null, 2));

// 3. Core ESM: the recipe modules copied as they are, plus the data and the entry points.
for (const m of ['core', 'meaning', 'glaze-any', 'theme']) {
  const src = fs.readFileSync(path.join(here, `${m}.mjs`), 'utf8').replace(/from '\.\/(\w[\w-]*)\.mjs'/g, "from './$1.js'");
  fs.writeFileSync(path.join(out, 'dist', `${m}.js`), src);
}
fs.writeFileSync(path.join(out, 'dist', 'element.js'), fs.readFileSync(path.join(here, 'element.mjs'), 'utf8'));
const data = icons.map(({ name, hue, style, body, category, tags, label, ink, glyph, multi, shadow, palette, small }) => ({ name, hue, style, body, category, tags, label, ...(ink && { ink }), ...(glyph && { glyph }), ...(multi && { multi }), ...(shadow !== undefined && { shadow }), ...(palette && { palette }), ...(small && { small }) }));
fs.writeFileSync(path.join(out, 'dist', 'index.js'),
`export * from './core.js';
import { toSvg } from './core.js';
import { makeSearch } from './meaning.js';
import { glazeSource } from './glaze-any.js';
import { makeTheme } from './theme.js';
export { toOklch, fromOklch } from './theme.js';
export const version = ${JSON.stringify(VERSION)};
export const hues = ${JSON.stringify(hues)};
export const icons = ${JSON.stringify(data)};
export const synonyms = ${JSON.stringify(synonyms)};
const byName = Object.fromEntries(icons.map((i) => [i.name, i]));
/** glaze('rocket', { size: 48, hue: 'violet', radius: 'round' }) -> SVG string */
export function glaze(name, opts) {
  const icon = byName[name];
  if (!icon) throw new Error('glaze-icons: unknown icon "' + name + '"');
  return toSvg(icon, hues, opts);
}
/** search('delete') -> [{ name: 'trash', score, why: 'intent', via: 'delete' }, ...] best first */
export const search = /*#__PURE__*/ makeSearch(icons, synonyms);
/** The recommended visible label: labelFor('trash') -> 'Delete'. */
export function labelFor(name) {
  return byName[name]?.label ?? name;
}
/** Any SVG string -> a Glazed tile SVG string, with every glaze() option. */
export function glazeSvg(svg, opts) {
  return glazeSource(svg, hues, opts);
}
/** A brand theme from one colour: theme('#0ea5e9') -> { options, colorFor, harmony, css, tokens } */
export function theme(color, opts) {
  return makeTheme(icons, color, opts);
}
`);

// 4. React components, one named export per icon, tree-shakable.
fs.writeFileSync(path.join(out, 'dist', 'react.js'),
`import { createElement, forwardRef, useEffect, useState } from 'react';
import { glaze } from './index.js';
const DARK = '(prefers-color-scheme: dark)';
/** scheme="auto" follows the OS; it renders light on the server and settles after mount. */
function useScheme(scheme) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (scheme !== 'auto' || typeof matchMedia === 'undefined') return;
    const mq = matchMedia(DARK);
    const on = () => setDark(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [scheme]);
  return scheme === 'auto' ? (dark ? 'dark' : 'light') : scheme;
}
import { radiusPercent } from './motion.js';
function make(name, displayName) {
  const C = forwardRef(function GlazeIcon({ size = 32, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, finish, scheme: schemeProp, title, className, style, live, ...rest }, ref) {
    const scheme = useScheme(schemeProp);
    if (live) { className = className ? className + ' glaze-live' : 'glaze-live'; style = { '--glaze-radius': radiusPercent(radius), ...style }; }
    return createElement('span', {
      ref, className, role: title ? 'img' : undefined, 'aria-label': title, 'aria-hidden': title ? undefined : true,
      style: { display: 'inline-flex', width: size, height: size, lineHeight: 0, filter: 'drop-shadow(0 6px 10px rgb(0 0 0 / 0.12)) drop-shadow(0 2px 3px rgb(0 0 0 / 0.08))', ...style },
      dangerouslySetInnerHTML: { __html: glaze(name, { size, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, finish, scheme }) }, ...rest,
    });
  });
  C.displayName = displayName;
  return C;
}
${icons.map((i) => `export const ${pascal(i.name)}Icon = /*#__PURE__*/ make('${i.name}', '${pascal(i.name)}Icon');`).join('\n')}
`);

// 5. Types
const hueUnion = Object.keys(hues).map((h) => `'${h}'`).join(' | ');
const nameUnion = icons.map((i) => `'${i.name}'`).join(' | ');
const optsType = `export type GlazeHue = ${hueUnion};
export type GlazeRadius = 'sharp' | 'soft' | 'round' | 'circle' | number;
export type GlazeRimStyle = 'glass' | 'hairline' | 'double' | 'bevel' | 'pressed' | 'chrome' | 'gold' | 'tint' | 'none';
export interface GlazeOptions {
  /** Pixel size of the tile. Default 32. */
  size?: number;
  /** One of the 18 built-in hues. Default: the icon's own. */
  hue?: GlazeHue;
  /** Any hex colour; the light and dark shades are derived from it. Overrides hue. */
  color?: string;
  /** Glyph colour as a hex. Default white; Abstract icons default to near-black ink. */
  ink?: string;
  /** Multi-colour icons only: new colours for the glyph's palette slots, as an array in slot order or a map from original hex to new hex. */
  colors?: (string | null)[] | Record<string, string>;
  /** sharp | soft | round | circle, or 0 to 16 on the 32-unit grid. Default soft (8). */
  radius?: GlazeRadius;
  /** Glyph size on the 32-unit grid, 8 to 26. Default 17. */
  glyph?: number;
  /** Top light, 0 to 1. Default 0.6. */
  gloss?: number;
  /** How strong the rim is, 0 to 1. Default 0.7. */
  rim?: number;
  /** The kind of rim: glass, hairline, double, bevel, pressed, chrome, gold, tint or none. Default glass. */
  rimStyle?: GlazeRimStyle;
  /** Glyph shadow, 0 to 1. Default 0.6. */
  shadow?: number;
  /** Line weight for outline glyphs, 1 to 3. Default 2. */
  stroke?: number;
  /** Optical sizing: below 28px the tile lightens its gloss and rim and enlarges its glyph. Default true. */
  optical?: boolean;
  /** The material: glass (default), flat, outline, duotone or bare. The drawing stays the same. */
  finish?: 'glass' | 'flat' | 'outline' | 'duotone' | 'bare';
  /** The ground the icon sits on. 'dark' lifts outline, duotone and bare to lighter shades. Default light. */
  scheme?: 'light' | 'dark';
  /** Accessible name. Without it the icon is decorative. */
  title?: string;
}
export type GlazeIconName = ${nameUnion};`;
fs.writeFileSync(path.join(out, 'dist', 'index.d.ts'), `${optsType}
export declare const RADII: Record<'sharp' | 'soft' | 'round' | 'circle', number>;
export declare const DEFAULTS: Required<Pick<GlazeOptions, 'size' | 'glyph' | 'gloss' | 'rim' | 'shadow' | 'stroke'>> & { radius: 'soft'; rimStyle: 'glass' };
export declare const RIM_STYLES: GlazeRimStyle[];
export declare const FINISHES: NonNullable<GlazeOptions['finish']>[];
export declare function shadesFrom(hex: string): [string, string, string];
export declare const hues: Record<GlazeHue, [string, string, string]>;
export declare const icons: { name: GlazeIconName; hue: GlazeHue; style: 'fill' | 'stroke'; body: string; category: string; tags: string[]; label: string; ink?: string; multi?: boolean; palette?: string[]; small?: string }[];
export declare function repaint(icon: { body: string; palette?: string[] }, colors?: GlazeOptions['colors']): string;
export declare function isDarkInk(hex: string): boolean;
export declare function glaze(name: GlazeIconName, opts?: GlazeOptions): string;
export declare const version: string;
/** Tiles below this size use an icon's simplified 16-grid glyph when it has one. */
export declare const SMALL_BELOW: number;
export declare const OPTICAL: [number, number, number, number, GlazeRimStyle | null, number, number | null][];
export declare function optical(size: number): { glyph: number; gloss: number; rim: number; rimStyle: GlazeRimStyle | null; shadow: number; stroke: number | null } | null;
export interface SearchHit { name: GlazeIconName; score: number; why: 'name' | 'intent' | 'tag' | 'label' | 'category' | 'mood' | 'fuzzy'; via?: string }
/** Finds icons by meaning: search('delete')[0].name === 'trash'. */
export declare function search(query: string, opts?: { limit?: number; category?: string }): SearchHit[];
export declare const synonyms: { intents: Record<string, GlazeIconName[]>; moods: Record<string, GlazeHue[]> };
/** The recommended visible label for an icon: labelFor('trash') === 'Delete'. */
export declare function labelFor(name: GlazeIconName): string;
/** Any SVG string to a Glazed tile. Colours become the ink unless keepColors is true. */
export declare function glazeSvg(svg: string, opts?: GlazeOptions & { name?: string; keepColors?: boolean }): string;
export interface GlazeTheme {
  options: { color: string; ink: string; rimStyle: GlazeRimStyle };
  colorFor(name: GlazeIconName | string): string;
  harmony: string[];
  css: string;
  /** Tailwind v4 @theme block: --color-glaze-brand, --color-glaze-ink, --color-glaze-1 … 5. */
  tailwind: string;
  tokens: Record<string, unknown>;
}
/** A brand theme from one colour. */
export declare function theme(color: string, opts?: { mode?: 'brand' | 'harmony' | 'mono'; spread?: number }): GlazeTheme;
export declare function toOklch(hex: string): [number, number, number];
export declare function fromOklch(l: number, c: number, h: number): string;
`);
fs.writeFileSync(path.join(out, 'dist', 'element.d.ts'), `export declare const ATTRIBUTES: string[];
export declare function optionsFrom(get: (attr: string) => string | null): import('./index').GlazeOptions;
export declare function renderGlazeIcon(get: (attr: string) => string | null): string;
export declare class GlazeIconElement extends HTMLElement {}
declare global { interface HTMLElementTagNameMap { 'glaze-icon': GlazeIconElement } }
`);
fs.writeFileSync(path.join(out, 'dist', 'react.d.ts'), `import type { ForwardRefExoticComponent, HTMLAttributes, RefAttributes } from 'react';
import type { GlazeOptions } from './index';
export interface GlazeIconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'title' | 'color'>, Omit<GlazeOptions, 'title' | 'scheme'> {
  title?: string;
  /** 'auto' follows prefers-color-scheme. */
  scheme?: 'light' | 'dark' | 'auto';
  /** Adds the glaze-live class: a sheen on hover. Needs glaze-icons/motion.css. */
  live?: boolean;
}
type C = ForwardRefExoticComponent<GlazeIconProps & RefAttributes<HTMLSpanElement>>;
${icons.map((i) => `export declare const ${pascal(i.name)}Icon: C;`).join('\n')}
`);

// --- plan 05: icon + visible label (React <GlazeLabel>, element <glaze-label>) ---
fs.appendFileSync(path.join(out, 'dist', 'react.js'), `
import { labelFor } from './index.js';
const HIDDEN = { position: 'absolute', width: 1, height: 1, margin: -1, padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 };
/** <GlazeLabel icon="trash" /> -> tile + "Delete". The tile is decorative; the text is the accessible name. */
export const GlazeLabel = /*#__PURE__*/ forwardRef(function GlazeLabel({ icon, label, layout = 'row', hideLabel = false, gap = 8, size = 32, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, className, style, ...rest }, ref) {
  const text = label ?? labelFor(icon);
  return createElement('span', {
    ref, className, ...rest,
    style: { display: 'inline-flex', position: 'relative', alignItems: 'center', flexDirection: layout === 'column' ? 'column' : 'row', gap, ...style },
  },
    createElement('span', {
      'aria-hidden': true,
      style: { display: 'inline-flex', flex: 'none', width: size, height: size, lineHeight: 0 },
      dangerouslySetInnerHTML: { __html: glaze(icon, { size, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical }) },
    }),
    createElement('span', { style: hideLabel ? HIDDEN : undefined }, text));
});
`);
fs.appendFileSync(path.join(out, 'dist', 'react.d.ts'), `
import type { GlazeIconName } from './index';
export interface GlazeLabelProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'title' | 'color'>, Omit<GlazeOptions, 'title'> {
  /** The icon to show. */
  icon: GlazeIconName;
  /** Visible text. Default: labelFor(icon), e.g. trash -> "Delete". */
  label?: string;
  /** Tile beside the text (row, default) or above it (column). */
  layout?: 'row' | 'column';
  /** Hide the text visually; it stays the accessible name. Default false. */
  hideLabel?: boolean;
  /** Space between tile and text in px. Default 8. */
  gap?: number;
}
export declare const GlazeLabel: ForwardRefExoticComponent<GlazeLabelProps & RefAttributes<HTMLSpanElement>>;
`);
fs.writeFileSync(path.join(out, 'dist', 'label-element.js'), fs.readFileSync(path.join(here, 'label-element.mjs'), 'utf8'));
fs.writeFileSync(path.join(out, 'dist', 'label-element.d.ts'), `export declare const LABEL_ATTRIBUTES: string[];
export declare const VISUALLY_HIDDEN: string;
/** The caption: the label attribute, else labelFor(icon). */
export declare function labelText(get: (attr: string) => string | null): string;
/** Inner markup for <glaze-label>: a decorative tile and the caption. '' for an unknown icon. */
export declare function renderGlazeLabel(get: (attr: string) => string | null): string;
export declare class GlazeLabelElement extends HTMLElement {}
declare global { interface HTMLElementTagNameMap { 'glaze-label': GlazeLabelElement } }
`);
// --- end plan 05 ---
// --- kits (plan 09): named sets of icons, validated against the catalog ---
const kitDir = path.join(here, 'kits');
const kits = fs.existsSync(kitDir) ? fs.readdirSync(kitDir).filter((f) => f.endsWith('.json')).sort().map((f) => {
  const k = JSON.parse(fs.readFileSync(path.join(kitDir, f), 'utf8'));
  const where = `src/kits/${f}`;
  if (k.id !== f.replace(/\.json$/, '')) throw new Error(`${where}: id "${k.id}" must match the file name`);
  for (const key of ['name', 'description']) if (typeof k[key] !== 'string' || !k[key].trim()) throw new Error(`${where}: "${key}" must be a non-empty string`);
  if (!Array.isArray(k.icons) || !k.icons.length) throw new Error(`${where}: "icons" must be a non-empty array`);
  for (const n of k.icons) if (!known.has(n)) throw new Error(`${where}: unknown icon "${n}"`);
  if (new Set(k.icons).size !== k.icons.length) throw new Error(`${where}: an icon is listed twice`);
  return { id: k.id, name: k.name, description: k.description, icons: k.icons };
}) : [];
fs.writeFileSync(path.join(out, 'dist', 'kits.js'),
`/** Ready-made sets of icons: kits[0] -> { id, name, description, icons: ['bell', ...] } */
export const kits = ${JSON.stringify(kits, null, 2)};
const byId = Object.fromEntries(kits.map((k) => [k.id, k]));
/** kit('settings') -> the kit, or undefined */
export function kit(id) {
  return byId[id];
}
`);
fs.writeFileSync(path.join(out, 'dist', 'kits.d.ts'), `import type { GlazeIconName } from './index';
export type GlazeKitId = ${kits.map((k) => `'${k.id}'`).join(' | ') || 'never'};
export interface GlazeKit { id: GlazeKitId; name: string; description: string; icons: GlazeIconName[] }
export declare const kits: GlazeKit[];
export declare function kit(id: GlazeKitId | string): GlazeKit | undefined;
`);
// --- end kits ---
// --- glaze-icons/vite (plan 02): `import logo from './logo.svg?glaze&hue=blue'`
fs.writeFileSync(path.join(out, 'dist', 'vite.js'), fs.readFileSync(path.join(here, 'vite.mjs'), 'utf8').replace(/from '\.\/(\w[\w-]*)\.mjs'/g, "from './$1.js'"));
fs.writeFileSync(path.join(out, 'dist', 'vite.d.ts'), `import type { GlazeOptions } from './index';
export type GlazeViteOptions = Omit<GlazeOptions, 'title'> & { keepColors?: boolean };
export interface GlazeVitePlugin { name: 'glaze-icons'; enforce: 'pre'; load(id: string): Promise<string | null> }
/** Vite plugin: \`import logo from './logo.svg?glaze&hue=blue'\` gives the tile SVG string; add \`&react\` for a component. */
export default function glazeIcons(defaults?: GlazeViteOptions): GlazeVitePlugin;
export declare function optionsFromQuery(query: string): GlazeViteOptions;
`);
fs.writeFileSync(path.join(out, 'dist', 'vite-client.d.ts'), `// Add "glaze-icons/vite-client" to compilerOptions.types to type ?glaze imports.
declare module '*?glaze' { const svg: string; export default svg; }
declare module '*&glaze' { const svg: string; export default svg; }
declare module '*&react' {
  import type { ForwardRefExoticComponent, HTMLAttributes, RefAttributes } from 'react';
  const Icon: ForwardRefExoticComponent<HTMLAttributes<HTMLSpanElement> & { size?: number; title?: string } & RefAttributes<HTMLSpanElement>>;
  export const svg: string;
  export default Icon;
}
`);
// 6. Motion (plan 07): glaze-icons/motion and glaze-icons/motion.css.
fs.writeFileSync(path.join(out, 'dist', 'motion.js'), fs.readFileSync(path.join(here, 'motion.mjs'), 'utf8'));
fs.copyFileSync(path.join(here, 'motion.css'), path.join(out, 'dist', 'motion.css'));
fs.writeFileSync(path.join(out, 'dist', 'motion.d.ts'), `import type { GlazeRadius, GlazeOptions, GlazeIconName } from './index';
export declare const EASE_OUT: string;
/** A glaze() radius as a CSS percentage for --glaze-radius: radiusPercent('soft') === '25%'. */
export declare function radiusPercent(radius?: GlazeRadius): string;
export type MorphName = GlazeIconName | 'heart-outline';
/** The shipped glyph pairs: copy -> check, send -> circle-check, play <-> pause, eye <-> eye-off, bell -> bell-ringing, heart-outline -> heart. */
export declare const MORPHS: [MorphName, MorphName][];
export interface MorphOptions {
  /** Milliseconds. Default 200, or 150 under reduced motion. 0 jumps. */
  duration?: number;
  /** Blur the glyphs while they cross. Default true. */
  blur?: boolean;
  /** Force the gentle variant. Default: prefers-reduced-motion or a [data-reduce-motion] ancestor. */
  reduce?: boolean;
  /** glaze() options for the incoming glyph. A <glaze-icon> supplies its own. */
  options?: GlazeOptions;
  /** Name of the glyph showing before the first morph. A <glaze-icon> supplies its name. */
  from?: MorphName;
}
/** Crossfades the glyph inside a rendered tile to another icon's glyph; the tile stays still. Interruptible. */
export declare function morph(el: Element, to: MorphName, opts?: MorphOptions): SVGGElement | null;
/** glaze() that also knows the motion-only variants such as 'heart-outline'. */
export declare function renderTile(name: MorphName, opts?: GlazeOptions): string;
/** Splits a glaze() SVG string into the still tile and its glyph. */
export declare function splitTile(svg: string): { head: string; glyph: string; filter: string; id: string };
export declare function glyphMarkup(name: MorphName, opts?: GlazeOptions): { group: string; filter: string };
export declare function glyphStyles(opts?: { reduce?: boolean; blur?: boolean; size?: number }): { shown: Record<string, string>; hidden: Record<string, string> };
export declare function glyphTransition(duration: number): string;
export declare function prefersReducedMotion(el?: Element | null): boolean;
/** The loading layer markup. */
export declare const ORBIT: string;
/** The glyph a success state shows: successGlyph('send') === 'circle-check', otherwise 'check'. */
export declare function successGlyph(name?: string | null, value?: string | null): MorphName;
/** Starts or stops the rim orbit on a tile host (what <glaze-icon loading> does). */
export declare function setLoading(el: Element, on: boolean): void;
/** One sheen pass and a morph to a check that holds (what <glaze-icon success> does). */
export declare function setSuccess(el: Element, on: boolean, opts?: { to?: MorphName; from?: MorphName; instant?: boolean }): SVGGElement | null;
export interface AnimatedSvgOptions extends GlazeOptions {
  /** sheen: light crosses the tile. morph: the glyph crossfades to \`to\`. Default sheen. */
  animate?: 'sheen' | 'morph';
  /** Morph target. Default: the icon's check pair, else 'check'. */
  to?: MorphName;
  /** Repeat forever (default) or play once and hold. */
  loop?: boolean;
  /** Milliseconds for the move itself. Sheen 600, morph 300. */
  duration?: number;
  /** Loop period in milliseconds. Default 3000. */
  every?: number;
}
/** A self-contained animated SVG string (SMIL), for email, slides and READMEs. */
export declare function toAnimatedSvg(name: MorphName, opts?: AnimatedSvgOptions): string;
`);
fs.appendFileSync(path.join(out, 'dist', 'element.d.ts'), `/** Motion attributes: live (hover sheen), loading (rim orbit), success (sheen + morph to a check, or to the glyph it names). */
export declare const STATES: ['live', 'loading', 'success'];
`);
fs.appendFileSync(path.join(out, 'dist', 'react.js'), `
// Motion: <MorphIcon from="copy" to="check" active={copied} />
import { useRef, useLayoutEffect } from 'react';
import { morph, renderTile } from './motion.js';
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export const MorphIcon = /*#__PURE__*/ forwardRef(function MorphIcon({ from, to, active = false, duration, size = 32, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, title, className, style, live, ...rest }, ref) {
  const node = useRef(null);
  const last = useRef(null);
  const opts = { size, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical };
  const html = renderTile(from, opts);
  useIsoLayoutEffect(() => {
    if (!node.current) return;
    // a fresh render (first paint, or new options) starts on the from glyph: jump, don't animate
    const fresh = last.current !== html;
    last.current = html;
    if (fresh && !active) return;
    morph(node.current, active ? to : from, { from, options: opts, duration: fresh ? 0 : duration });
  }, [active, from, to, html]);
  if (live) { className = className ? className + ' glaze-live' : 'glaze-live'; style = { '--glaze-radius': radiusPercent(radius), ...style }; }
  return createElement('span', {
    ref: (n) => { node.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n; },
    className, role: title ? 'img' : undefined, 'aria-label': title, 'aria-hidden': title ? undefined : true,
    style: { display: 'inline-flex', width: size, height: size, lineHeight: 0, filter: 'drop-shadow(0 6px 10px rgb(0 0 0 / 0.12)) drop-shadow(0 2px 3px rgb(0 0 0 / 0.08))', ...style },
    dangerouslySetInnerHTML: { __html: html }, ...rest,
  });
});
MorphIcon.displayName = 'MorphIcon';
`);
fs.appendFileSync(path.join(out, 'dist', 'react.d.ts'), `
import type { MorphName } from './motion';
export interface MorphIconProps extends GlazeIconProps {
  /** The glyph at rest. The tile's colour comes from this icon. */
  from: MorphName;
  /** The glyph shown while active. */
  to: MorphName;
  active?: boolean;
  /** Milliseconds. Default 200, or 150 under reduced motion. */
  duration?: number;
}
export declare const MorphIcon: ForwardRefExoticComponent<MorphIconProps & RefAttributes<HTMLSpanElement>>;
`);
// 6. Framework wrappers: Vue, Solid, Svelte, Angular (plan 04, see scripts/targets.mjs).
writeTargets({ out, icons, pascal });

console.log('built', icons.length, 'icons');

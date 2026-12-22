// Everything about drawing a tile that does not need the icon data. Client components import from
// here, so a page only downloads the full set (lib/icons.ts) when it really searches or lists it.
import HUE_DATA from './generated/hues.json';
import meta from './generated/meta.json';
// Plain ESM copied from the library by scripts/sync.mjs
import { toSvg as coreToSvg, shadesFrom, isDarkInk, repaint as coreRepaint, DEFAULTS as CORE_DEFAULTS, RIM_STYLES as CORE_RIM_STYLES } from './generated/core.mjs';

export type Hue = keyof typeof HUE_DATA;
export type Radius = 'sharp' | 'soft' | 'round' | 'circle';
export type RimStyle = 'glass' | 'hairline' | 'double' | 'bevel' | 'pressed' | 'chrome' | 'gold' | 'tint' | 'none';
export const RIM_STYLES = CORE_RIM_STYLES as RimStyle[];
export const RIM_LABELS: Record<RimStyle, string> = { glass: 'Glass', hairline: 'Hairline', double: 'Double', bevel: 'Bevel', pressed: 'Pressed', chrome: 'Chrome', gold: 'Gold', tint: 'Tint', none: 'None' };
export interface Icon {
  name: string;
  category: string;
  hue: Hue;
  tags: string[];
  style: 'fill' | 'stroke';
  body: string;
  /** Glyph colour when it is not white (the Abstract collection is drawn in dark ink). */
  ink?: string;
  /** Default glyph size on the 32 grid when it differs from the library default. */
  glyph?: number;
  /** The glyph paints its own colours (the Blossom collection), so ink does not apply. */
  multi?: boolean;
  /** Default glyph shadow when it differs from the library default. */
  shadow?: number;
  /** Multi-colour icons: the glyph's colours in order, outline first. */
  palette?: string[];
  /** Straight-line glyphs whose shadow needs the whole tile. */
  thin?: boolean;
}

/** Everything a tile can be told, shared by the site, the SVG export and the code snippets. */
export interface TileOptions {
  hue?: Hue;
  color?: string;
  ink?: string;
  /** Multi-colour icons: original hex to new hex. */
  colors?: Record<string, string>;
  radius?: Radius | number;
  glyph?: number;
  gloss?: number;
  rim?: number;
  rimStyle?: RimStyle;
  shadow?: number;
  stroke?: number;
}

export const HUES = HUE_DATA as unknown as Record<Hue, [string, string, string]>;
export const HUE_NAMES = Object.keys(HUES) as Hue[];
export const RADII: Record<Radius, number> = { sharp: 4, soft: 8, round: 11, circle: 16 };
export const RADIUS_NAMES: Radius[] = ['sharp', 'soft', 'round', 'circle'];
export const DEFAULTS = CORE_DEFAULTS as { size: number; radius: 'soft'; glyph: number; gloss: number; rim: number; shadow: number; stroke: number };
export const CATEGORIES = meta.categories as string[];

export const SITE = {
  name: 'Glazed Icons',
  pkg: 'glaze-icons',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://glazed-icons.vercel.app').replace(/\/$/, ''),
  repo: 'https://github.com/WebDevAmey/Glazed-Icons',
  /** Ready to print: "2,083". */
  count: meta.count.toLocaleString('en'),
  // The package is not on npm yet, so these install from GitHub. Once it is published,
  // change them to 'npm i glaze-icons' and 'npx glaze-icons'; every page reads them from here.
  install: 'npm i github:WebDevAmey/Glazed-Icons',
  npx: 'npx github:WebDevAmey/Glazed-Icons',
  cdn: 'https://cdn.jsdelivr.net/gh/WebDevAmey/Glazed-Icons@main/svg',
};

export const pascal = (n: string) => n.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
export const component = (n: string) => `${pascal(n)}Icon`;
export const label = (n: string) => n.replace(/-/g, ' ');

export function shades(ic: Icon, opts: TileOptions = {}): [string, string, string] {
  if (opts.color) return shadesFrom(opts.color) as [string, string, string];
  return HUES[opts.hue ?? ic.hue];
}

/** The glyph body with any recoloured palette slots applied. */
export const bodyOf = (ic: Icon, opts: TileOptions = {}) => coreRepaint(ic, opts.colors) as string;

export function toSvg(ic: Icon, opts: TileOptions & { size?: number; finish?: 'glass' | 'flat' | 'outline' | 'duotone' | 'bare'; scheme?: 'light' | 'dark' } = {}): string {
  return coreToSvg(ic, HUES, opts);
}

const round = (n: number) => Math.round(n * 100) / 100;

export const WHITE = '#fff';
export const INK = '#141414';
export const inkOf = (ic: Icon, opts: TileOptions = {}) => opts.ink || ic.ink || WHITE;
export const darkInk = (hex: string) => isDarkInk(hex) as boolean;
export const glyphOf = (ic: Icon) => ic.glyph ?? DEFAULTS.glyph;
export const shadowOf = (ic: Icon, opts: TileOptions = {}) => ic.shadow ?? (darkInk(inkOf(ic, opts)) ? 0 : DEFAULTS.shadow);

/** Only the options that differ from the defaults, so snippets stay short. */
export function changed(ic: Icon, opts: TileOptions) {
  const out: [string, string | number | Record<string, string>][] = [];
  if (opts.color) out.push(['color', opts.color]);
  else if (opts.hue && opts.hue !== ic.hue) out.push(['hue', opts.hue]);
  if (opts.radius !== undefined && opts.radius !== 'soft' && opts.radius !== RADII.soft) out.push(['radius', opts.radius]);
  if (opts.ink && opts.ink !== (ic.ink || WHITE) && !ic.multi) out.push(['ink', opts.ink]);
  if (opts.colors) {
    const diff = Object.fromEntries(Object.entries(opts.colors).filter(([k, v]) => v && v.toLowerCase() !== k.toLowerCase()));
    if (Object.keys(diff).length) out.push(['colors', diff]);
  }
  if (opts.glyph !== undefined && opts.glyph !== glyphOf(ic)) out.push(['glyph', opts.glyph]);
  if (opts.gloss !== undefined && round(opts.gloss) !== DEFAULTS.gloss) out.push(['gloss', round(opts.gloss)]);
  if (opts.rimStyle && opts.rimStyle !== 'glass') out.push(['rimStyle', opts.rimStyle]);
  if (opts.rim !== undefined && round(opts.rim) !== DEFAULTS.rim && opts.rimStyle !== 'none') out.push(['rim', round(opts.rim)]);
  if (opts.shadow !== undefined && round(opts.shadow) !== shadowOf(ic, opts)) out.push(['shadow', round(opts.shadow)]);
  if (ic.style === 'stroke' && opts.stroke !== undefined && opts.stroke !== DEFAULTS.stroke) out.push(['stroke', opts.stroke]);
  return out;
}

export function snippets(ic: Icon, opts: TileOptions = {}, size = 40) {
  const diff = changed(ic, opts);
  const obj = (v: Record<string, string>) => `{ ${Object.entries(v).map(([a, b]) => `'${a}': '${b}'`).join(', ')} }`;
  const jsxProps = [`size={${size}}`, ...diff.map(([k, v]) => (typeof v === 'object' ? `${k}={${obj(v)}}` : typeof v === 'number' ? `${k}={${v}}` : `${k}="${v}"`))];
  const jsOpts = [`size: ${size}`, ...diff.map(([k, v]) => (typeof v === 'object' ? `${k}: ${obj(v)}` : typeof v === 'number' ? `${k}: ${v}` : `${k}: '${v}'`))];
  const hue = opts.hue ?? ic.hue;
  const r = typeof opts.radius === 'number' ? opts.radius : RADII[opts.radius ?? 'soft'];
  const rc = r >= 16 ? 'rounded-full' : `rounded-[${Math.round(r)}px]`;
  const grad = opts.color
    ? `from-[${shadesFrom(opts.color)[0]}] to-[${shadesFrom(opts.color)[2]}]`
    : hue === 'ink' ? 'from-neutral-600 to-neutral-900' : `from-${hue}-400 to-${hue}-600`;
  const textInk = darkInk(inkOf(ic, opts)) ? 'text-neutral-950' : 'text-white';
  const paint = ic.style === 'fill'
    ? 'fill="currentColor"'
    : `fill="none" stroke="currentColor" stroke-width="${opts.stroke ?? 2}" stroke-linecap="round" stroke-linejoin="round"`;
  return {
    react: `import { ${component(ic.name)} } from '${SITE.pkg}/react';\n\n<${component(ic.name)} ${jsxProps.join(' ')} />`,
    js: `import { glaze } from '${SITE.pkg}';\n\nel.innerHTML = glaze('${ic.name}', { ${jsOpts.join(', ')} });`,
    svg: toSvg(ic, { ...opts, size }),
    html: `<!-- Hosted file, original look. Nothing to install. -->\n<img src="${SITE.cdn}/${ic.name}.svg" width="${size}" height="${size}" alt="">`,
    shadcn: `${diff.length ? '# Adds the original look. For your changes, use the React or SVG tab.\n' : ''}npx shadcn@latest add ${SITE.url}/r/${ic.name}.json\n\n// then\nimport { ${component(ic.name)} } from '@/components/icons/${ic.name}-icon';\n\n<${component(ic.name)} size={${size}} />`,
    tailwind: `<div class="relative flex size-8 items-center justify-center overflow-hidden ${rc} bg-linear-to-b ${grad} shadow-[inset_0_0_0_1px_rgb(0_0_0/.1),inset_0_0_0_2px_rgb(255_255_255/.22)] before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-linear-to-b before:from-white/25 before:to-transparent">\n  <svg class="relative size-[${glyphOf(ic)}px] ${textInk}${textInk === 'text-white' ? ' drop-shadow-[0_1px_1px_rgb(0_0_0/.3)]' : ''}" viewBox="0 0 24 24" ${paint}>${bodyOf(ic, opts).replace(/#fff"/g, 'currentColor"')}</svg>\n</div>`,
  };
}
export type SnippetKind = keyof ReturnType<typeof snippets>;
export const SNIPPET_LABELS: Record<SnippetKind, string> = { react: 'React', shadcn: 'shadcn', js: 'JS', html: 'HTML', svg: 'SVG', tailwind: 'Tailwind' };

// Shared logic for the /glaze page: presets, option merging, names and code generation.
// Every SVG string that reaches the screen or a download comes out of glazeSvg, which sanitises
// its input. Raw user SVG is never injected anywhere.
import { glazeSource, sanitize, parseSvg } from '@/lib/generated/glaze-any.mjs';
import { DEFAULTS, HUES, SITE, pascal, type Hue, type RimStyle } from '@/lib/icons';

export { sanitize };

/** True when the source is drawn with lines, so the line weight control applies. */
export const isStroke = (svg: string) => { try { return parseSvg(svg).style === "stroke"; } catch { return false; } };

export interface GlazeOpts {
  hue?: Hue;
  color?: string;
  ink?: string;
  radius?: number;
  glyph?: number;
  gloss?: number;
  rim?: number;
  rimStyle?: RimStyle;
  shadow?: number;
  stroke?: number;
  keepColors?: boolean;
}

export type PresetName = 'glass' | 'flat' | 'chrome' | 'gold' | 'cream';

/** Presets are just bundles of the options toSvg already takes. */
export const PRESETS: { name: PresetName; label: string; opts: GlazeOpts }[] = [
  { name: 'glass', label: 'Glass', opts: {} },
  { name: 'flat', label: 'Flat', opts: { gloss: 0, rimStyle: 'none', rim: 0, shadow: 0 } },
  { name: 'chrome', label: 'Chrome', opts: { rimStyle: 'chrome', rim: 1, gloss: 0.75 } },
  { name: 'gold', label: 'Gold', opts: { rimStyle: 'gold', rim: 1, gloss: 0.7 } },
  { name: 'cream', label: 'Cream', opts: { color: '#efe6d2', ink: '#3b3026', rimStyle: 'hairline', rim: 0.8, gloss: 0.5, shadow: 0 } },
];

export const presetOpts = (p: PresetName) => PRESETS.find((x) => x.name === p)!.opts;

/** The value a control shows: what the person set, else the preset's, else the library default. */
export function current<K extends keyof GlazeOpts>(k: K, preset: PresetName, over: GlazeOpts): GlazeOpts[K] | undefined {
  return over[k] ?? presetOpts(preset)[k] ?? (DEFAULTS as Record<string, unknown>)[k] as GlazeOpts[K];
}

/**
 * Only explicit choices are passed on, so optical sizing still adapts the small previews.
 * A hue or colour picked by the person replaces a preset's own colour (Cream) and its ink.
 */
export function merge(preset: PresetName, hue: Hue | null, color: string | null, over: GlazeOpts): GlazeOpts {
  const base = { ...presetOpts(preset) };
  if (hue || color) { delete base.color; delete base.ink; }
  return { ...base, ...(color ? { color } : hue ? { hue } : base.color ? {} : { hue: 'blue' as Hue }), ...over };
}

export function glaze(svg: string, opts: GlazeOpts & { size?: number; name?: string }): string {
  return glazeSource(svg, HUES, opts) as string;
}

/** Safe for <img src>: images never run scripts, a second wall behind the sanitiser. */
export const dataUrl = (svg: string) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

export function slug(file: string): string {
  const s = file.replace(/\.svg$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return !s ? 'icon' : /^\d/.test(s) ? `icon-${s}` : s;
}

export function uniqueName(name: string, taken: Set<string>): string {
  let n = name, i = 2;
  while (taken.has(n)) n = `${name}-${i++}`;
  return n;
}

export const componentName = (name: string) => `${pascal(name)}Icon`;
/** A template literal holding any string verbatim. */
const tpl = (s: string) => '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
const camel = (name: string) => name.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());

/** Code for the options that differ from the preset defaults, for the glazeSvg snippet. */
function optsLiteral(opts: GlazeOpts & { size: number }) {
  const parts = Object.entries(opts)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${typeof v === 'string' ? `'${v}'` : typeof v === 'number' ? +v.toFixed(2) : v}`);
  return `{ ${parts.join(', ')} }`;
}

export function reactCode(name: string, svg: string): string {
  const fluid = svg.replace(/^<svg([^>]*?) width="[\d.]+" height="[\d.]+"/, '<svg$1 width="100%" height="100%"');
  return `import type { HTMLAttributes } from 'react';

const svg = ${tpl(fluid)};

export function ${componentName(name)}({ size = 32, title, style, ...rest }: { size?: number; title?: string } & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ display: 'inline-flex', width: size, height: size, lineHeight: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: svg }}
      {...rest}
    />
  );
}
`;
}

export function jsCode(source: string, opts: GlazeOpts & { size: number }): string {
  return `import { glazeSvg } from '${SITE.pkg}';

const source = ${tpl(source.trim())};

el.innerHTML = glazeSvg(source, ${optsLiteral(opts)});
`;
}

/** index.ts for the zip: one string constant per icon, so it works in any framework. */
export function indexTs(items: { name: string; svg: string }[]): string {
  const lines = items.map((it) => `/** ${it.name} */\nexport const ${camel(it.name)}Svg = ${tpl(it.svg)};`);
  return `// Generated by ${SITE.url}/glaze/ with ${SITE.pkg}. Each constant is a full SVG string.\n\n${lines.join('\n\n')}\n`;
}

export const tablerSvg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export interface TablerSet { source: string; version: string | null; license: string; glyphs: Record<string, string> }
let tabler: Promise<TablerSet> | null = null;
/** Fetched the first time the picker opens; about 220 KB gzipped. */
export function loadTabler(): Promise<TablerSet> {
  tabler ??= fetch('/glyphs/tabler-outline.json').then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json() as Promise<TablerSet>;
  }).catch((e) => { tabler = null; throw e; });
  return tabler;
}

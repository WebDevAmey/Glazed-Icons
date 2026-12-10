// The theme page's data layer: the package's own theme() recipe plus every export it offers.
// Everything here is plain functions of (colour, mode, spread), so the page and the downloads
// always agree.
import { makeTheme, toOklch } from '@/lib/generated/theme.mjs';
import { CATEGORIES, ICONS, SITE, toSvg, type Icon, type RimStyle } from '@/lib/icons';

export type Mode = 'brand' | 'harmony' | 'mono';
export interface ThemeInput { color: string; mode: Mode; spread: number }
export interface Theme {
  options: { color: string; ink: string; rimStyle: RimStyle };
  colorFor(name: string): string;
  harmony: string[];
  css: string;
  tailwind: string;
  tokens: Record<string, unknown>;
}

export const DEFAULT_INPUT: ThemeInput = { color: '#0ea5e9', mode: 'brand', spread: 40 };
export const MODES: { value: Mode; label: string; note: string }[] = [
  { value: 'brand', label: 'Brand', note: 'Your colour on interface and navigation icons, its neighbours on the rest.' },
  { value: 'harmony', label: 'Harmony', note: 'Every icon on one of five neighbours of your colour.' },
  { value: 'mono', label: 'Mono', note: 'Every icon in your colour.' },
];
export const SPREADS = [
  { value: 20, label: 'Tight' },
  { value: 40, label: 'Balanced' },
  { value: 70, label: 'Wide' },
];
/** Starting points, picked to cover light, dark, warm and cool brands. */
export const STARTERS = [
  { name: 'Sky', hex: '#0ea5e9' },
  { name: 'Indigo', hex: '#4f46e5' },
  { name: 'Emerald', hex: '#059669' },
  { name: 'Coral', hex: '#ff6b4a' },
  { name: 'Rose', hex: '#e11d48' },
  { name: 'Sun', hex: '#ffd23f' },
  { name: 'Graphite', hex: '#334155' },
];

/** '#0EA5E9', '0ea5e9' or '#0ae' -> '#0ea5e9'; anything else -> null. */
export function normalHex(v: string): string | null {
  const h = v.trim().replace(/^#/, '').toLowerCase();
  if (/^[0-9a-f]{3}$/.test(h)) return '#' + h.split('').map((c) => c + c).join('');
  if (/^[0-9a-f]{6}$/.test(h)) return '#' + h;
  return null;
}

export const build = ({ color, mode, spread }: ThemeInput) => makeTheme(ICONS, color, { mode, spread }) as Theme;
export const lightness = (hex: string) => (toOklch(hex) as number[])[0];

/** The options a single tile gets in this theme. Multi-colour glyphs keep their own paint. */
export const tileOpts = (t: Theme, ic: Icon) => ({
  color: t.colorFor(ic.name),
  ...(!ic.multi && { ink: t.options.ink }),
  ...(t.options.rimStyle !== 'glass' && { rimStyle: t.options.rimStyle }),
});

export const svgFor = (t: Theme, ic: Icon, size = 64) => toSvg(ic, { ...tileOpts(t, ic), size });

/** glaze.theme.json: the inputs (enough to rebuild it) plus the results, for tools that only read. */
export function themeJson(input: ThemeInput, t: Theme) {
  return JSON.stringify({
    color: input.color,
    mode: input.mode,
    spread: input.spread,
    options: t.options,
    harmony: t.harmony,
    icons: Object.fromEntries(ICONS.map((ic) => [ic.name, t.colorFor(ic.name)])),
  }, null, 2) + '\n';
}

export type ExportKind = 'css' | 'tailwind' | 'tokens' | 'json';
export const EXPORTS: Record<ExportKind, { label: string; file: string; type: string }> = {
  css: { label: 'CSS', file: 'glaze-theme.css', type: 'text/css' },
  tailwind: { label: 'Tailwind', file: 'glaze-theme.tailwind.css', type: 'text/css' },
  tokens: { label: 'Tokens', file: 'glaze.tokens.json', type: 'application/json' },
  json: { label: 'Theme', file: 'glaze.theme.json', type: 'application/json' },
};
export function exportText(kind: ExportKind, input: ThemeInput, t: Theme) {
  if (kind === 'css') return t.css;
  if (kind === 'tailwind') return t.tailwind;
  if (kind === 'tokens') return JSON.stringify(t.tokens, null, 2) + '\n';
  return themeJson(input, t);
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/**
 * One SVG sheet for Figma: drop it on a canvas and every tile arrives as its own group named
 * Glazed/<category>/<name> (Figma names layers from ids), ready for "Create multiple components".
 * The theme colours sit at the top as named swatches, glaze/brand, glaze/ink, glaze/harmony-1 …
 */
export function figmaSheet(input: ThemeInput, t: Theme) {
  const PAD = 48, COLS = 12, CELL = 96, TILE = 64, FONT = 'Inter, Helvetica, Arial, sans-serif';
  const W = PAD * 2 + COLS * CELL;
  const out: string[] = [];
  let y = PAD;
  out.push(`<text x="${PAD}" y="${y + 22}" font-family="${FONT}" font-size="24" font-weight="600" fill="#131316">Glazed Icons · ${input.color} · ${input.mode}</text>`);
  y += 56;

  const swatches = [['brand', t.options.color], ['ink', t.options.ink], ...t.harmony.map((c, i) => [`harmony-${i + 1}`, c])];
  out.push('<g id="Glazed/Colours">');
  swatches.forEach(([name, hex], i) => {
    const x = PAD + i * 152;
    out.push(`<rect id="glaze/${name}" x="${x}" y="${y}" width="136" height="72" rx="14" fill="${hex}" stroke="#000" stroke-opacity="0.1"/>`);
    out.push(`<text x="${x}" y="${y + 92}" font-family="${FONT}" font-size="12" font-weight="600" fill="#131316">glaze/${name}</text>`);
    out.push(`<text x="${x}" y="${y + 108}" font-family="${FONT}" font-size="12" fill="#74747f">${hex}</text>`);
  });
  out.push('</g>');
  y += 148;

  for (const cat of CATEGORIES) {
    const list = ICONS.filter((i) => i.category === cat);
    out.push(`<text x="${PAD}" y="${y + 16}" font-family="${FONT}" font-size="15" font-weight="600" fill="#131316">${esc(cat)}</text>`);
    y += 32;
    out.push(`<g id="${esc(`Glazed/${cat}`)}">`);
    list.forEach((ic, i) => {
      const x = PAD + (i % COLS) * CELL + (CELL - TILE) / 2;
      const top = y + Math.floor(i / COLS) * CELL;
      const inner = svgFor(t, ic, 32).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      out.push(`<g id="${esc(`Glazed/${cat}/${ic.name}`)}" transform="translate(${x} ${top}) scale(${TILE / 32})">${inner}</g>`);
    });
    out.push('</g>');
    list.forEach((ic, i) => {
      const cx = PAD + (i % COLS) * CELL + CELL / 2;
      const top = y + Math.floor(i / COLS) * CELL;
      out.push(`<text x="${cx}" y="${top + TILE + 16}" text-anchor="middle" font-family="${FONT}" font-size="10" fill="#74747f">${esc(ic.name)}</text>`);
    });
    y += Math.ceil(list.length / COLS) * CELL + 24;
  }
  const H = y + PAD;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">`
    + `<rect id="Background" width="${W}" height="${H}" fill="#ffffff"/>${out.join('')}</svg>\n`;
}

export const LICENSE = 'Glazed Icons, MIT License. Glyphs from Tabler Icons (MIT), Copyright (c) 2020-2024 Pawel Kuna.\n';

export const projectCommand = (color: string, name = 'rocket') => `npx ${SITE.pkg} add --theme '${color}' ${name}`;

export { CATEGORIES, ICONS };

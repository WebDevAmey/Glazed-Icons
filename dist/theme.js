// A brand theme from one colour. Not "paint every tile the brand colour": the brand colour goes
// to primary actions and the rest of the set gets a harmony of neighbours at the same lightness,
// so the set stays colourful but reads as one brand.

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const hexToRgb = (hex) => {
  const h = String(hex).replace('#', '');
  const f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6);
  if (!/^[0-9a-f]{6}$/i.test(f)) throw new Error(`glaze-icons: theme() needs a hex colour, got "${hex}"`);
  const n = parseInt(f, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toLin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const toSrgb = (c) => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

/** sRGB hex to OKLCH [L 0..1, C, H degrees]. */
export function toOklch(hex) {
  const [r, g, b] = hexToRgb(hex).map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}

function lchToRgb(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** OKLCH to the nearest sRGB hex, lowering chroma until it fits the gamut. */
export function fromOklch(L, C, H) {
  let c = C, rgb = lchToRgb(L, c, H);
  while (c > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) { c -= 0.005; rgb = lchToRgb(L, Math.max(c, 0), H); }
  return '#' + rgb.map((v) => Math.round(clamp(toSrgb(clamp(v, 0, 1)), 0, 255)).toString(16).padStart(2, '0')).join('');
}

const PRIMARY = new Set(['Interface', 'Navigation']);
const slot = (name, n) => { let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0; return h % n; };

/**
 * theme('#0ea5e9') -> { options, colorFor, css, tailwind, tokens, harmony }
 * mode: 'brand' (default) brand colour on primary actions, harmony elsewhere;
 *       'harmony' every icon on a harmony colour; 'mono' every icon the brand colour.
 * spread: how far, in hue degrees, the harmony reaches either side of the brand (default 40).
 */
export function makeTheme(icons, color, { mode = 'brand', spread = 40 } = {}) {
  const [L, C, H] = toOklch(color);
  const brand = fromOklch(L, C, H);
  const steps = [-1, -0.5, 0.5, 1, 1.5];
  const harmony = steps.map((k) => fromOklch(L, Math.max(C, 0.06), (H + k * spread + 360) % 360));
  const ink = L > 0.78 ? '#141414' : '#ffffff';
  const rimStyle = L > 0.85 ? 'hairline' : 'glass';
  const byName = new Map(icons.map((i) => [i.name, i]));
  const colorFor = (name) => {
    if (mode === 'mono') return brand;
    const ic = byName.get(name);
    if (mode === 'brand' && (!ic || PRIMARY.has(ic.category))) return brand;
    return harmony[slot(ic ? ic.hue + ic.name : name, harmony.length)];
  };
  const vars = { '--glaze-brand': brand, '--glaze-ink': ink, ...Object.fromEntries(harmony.map((c, i) => [`--glaze-${i + 1}`, c])) };
  return {
    options: { color: brand, ink, rimStyle },
    colorFor,
    harmony,
    css: `:root {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}\n`,
    // Tailwind v4: bg-glaze-brand, text-glaze-ink, bg-glaze-1 ... bg-glaze-5
    tailwind: `@theme {\n${Object.entries(vars).map(([k, v]) => `  --color-${k.slice(2)}: ${v};`).join('\n')}\n}\n`,
    tokens: {
      glaze: {
        brand: { $type: 'color', $value: brand },
        ink: { $type: 'color', $value: ink },
        ...Object.fromEntries(harmony.map((c, i) => [`harmony-${i + 1}`, { $type: 'color', $value: c }])),
      },
    },
  };
}

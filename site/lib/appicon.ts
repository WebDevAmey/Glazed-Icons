// Builds every file an app needs for its icon, from one tile, in the browser.
//
// Web icons keep the full look: rounded corners, rim and a transparent outside. Icons that a
// platform cuts to its own shape (Apple, Android, maskable) are drawn edge to edge instead, with
// no rim or corners to clash with the mask, and the glyph inside the safe circle.
import { optical } from './generated/core.mjs';
import { glazeSource, parseSvg } from './generated/glaze-any.mjs';
import { DEFAULTS, HUES, RADII, SITE, glyphOf, toSvg, type Hue, type Icon, type Radius } from './tile';

export interface AppIcon {
  /** An icon from the set, or the reader's own SVG. */
  source: Icon | { name: string; svg: string };
  hue: Hue;
  color: string | null;
  /** 1 is the icon's normal glyph size. */
  scale: number;
  gloss: number;
  radius: Radius;
  app: string;
  /** Own SVGs only: leave their colours alone. */
  keepColors: boolean;
}

const isIcon = (s: AppIcon['source']): s is Icon => 'body' in s;
const baseGlyph = (a: AppIcon) => (isIcon(a.source) ? glyphOf(a.source) : DEFAULTS.glyph);
/** Maskable icons only promise a centred circle 80% wide, so the glyph's box must fit inside it. */
const SAFE_GLYPH = 18.1;

function render(a: AppIcon, size: number, opts: Record<string, unknown>): string {
  const o = { hue: a.color ? undefined : a.hue, color: a.color ?? undefined, gloss: a.gloss, size, ...opts };
  return isIcon(a.source) ? toSvg(a.source, o) : (glazeSource(a.source.svg, HUES, { ...o, name: a.source.name, keepColors: a.keepColors }) as string);
}

/** The rounded tile, for browser tabs and the web. */
export const webSvg = (a: AppIcon, size: number) => render(a, size, { radius: RADII[a.radius], glyph: Math.min(26, (baseGlyph(a) + Number(optical(size)?.glyph ?? 0)) * a.scale) });

/** Edge to edge, for platforms that cut their own shape. */
export function bleedSvg(a: AppIcon, size: number): string {
  const svg = render(a, size, { radius: 0, rim: 0, rimStyle: 'none', optical: false, glyph: Math.min(SAFE_GLYPH, baseGlyph(a) * a.scale) });
  // The hairline edge outlines the tile's own shape, which a mask is about to replace.
  return svg.replace(/<rect [^>]*stroke="#000" stroke-opacity="0\.1"\/>/, '');
}

/** The Android foreground: the glyph alone, over a transparent ground. */
function glyphOnly(a: AppIcon, size: number, ink?: string): string {
  return render(a, size, { finish: 'bare', optical: false, glyph: Math.min(SAFE_GLYPH, baseGlyph(a) * a.scale), ink: ink ?? ((isIcon(a.source) && a.source.ink) || '#ffffff') });
}
/** The Android background: the tile with its glyph removed. */
const tileOnly = (a: AppIcon, size: number) => bleedSvg(a, size).replace(/<g[ >][\s\S]*<\/g>(?=<\/svg>)/, '');

/** False for a file with no vector shapes, such as a photo wrapped in an SVG. */
export function drawable(svg: string): boolean {
  try { return /<(path|rect|circle|ellipse|line|polyline|polygon|use|text)\b/i.test(parseSvg(svg).body); } catch { return false; }
}

export const dataUrl = (svg: string) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

function draw(svg: string, px: number): Promise<CanvasRenderingContext2D> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = px;
      const g = c.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(img, 0, 0, px, px);
      resolve(g);
    };
    img.onerror = () => reject(new Error('This browser could not draw the icon.'));
    img.src = dataUrl(svg);
  });
}

async function png(svg: string, px: number): Promise<Uint8Array> {
  const g = await draw(svg, px);
  const blob = await new Promise<Blob | null>((r) => g.canvas.toBlob(r, 'image/png'));
  if (!blob) throw new Error('This browser could not save a PNG.');
  return new Uint8Array(await blob.arrayBuffer());
}

/** An RGB PNG with no alpha channel. App Store Connect refuses an icon that has one, even fully opaque. */
async function opaquePng(svg: string, px: number): Promise<Uint8Array> {
  const { crc32 } = await import('./zip');
  const { data } = (await draw(svg, px)).getImageData(0, 0, px, px);
  const row = px * 3 + 1;
  const raw = new Uint8Array(row * px);
  for (let y = 0; y < px; y++) {
    // Filter 2 (up): each byte minus the one above. A vertical gradient then packs very well.
    raw[y * row] = 2;
    for (let x = 0; x < px; x++) for (let c = 0; c < 3; c++) {
      const i = (y * px + x) * 4 + c;
      raw[y * row + 1 + x * 3 + c] = data[i] - (y ? data[i - px * 4] : 0);
    }
  }
  const packed = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
  const chunk = (type: string, body: Uint8Array) => {
    const out = new Uint8Array(12 + body.length);
    const v = new DataView(out.buffer);
    v.setUint32(0, body.length);
    for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(body, 8);
    v.setUint32(8 + body.length, crc32(out.subarray(4, 8 + body.length)));
    return out;
  };
  const head = new Uint8Array(13);
  const hv = new DataView(head.buffer);
  hv.setUint32(0, px); hv.setUint32(4, px);
  head[8] = 8; head[9] = 2;
  return join([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', packed), chunk('IEND', new Uint8Array())]);
}

function join(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

/** An .ico holding one PNG per size. */
function ico(images: { px: number; data: Uint8Array }[]): Uint8Array {
  const head = new Uint8Array(6 + images.length * 16);
  const v = new DataView(head.buffer);
  v.setUint16(2, 1, true);
  v.setUint16(4, images.length, true);
  let offset = head.length;
  images.forEach(({ px, data }, i) => {
    const at = 6 + i * 16;
    head[at] = head[at + 1] = px >= 256 ? 0 : px;
    v.setUint16(at + 4, 1, true);
    v.setUint16(at + 6, 32, true);
    v.setUint32(at + 8, data.length, true);
    v.setUint32(at + 12, offset, true);
    offset += data.length;
  });
  return join([head, ...images.map((i) => i.data)]);
}

export const HEAD = `<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon.svg" sizes="any" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">`;

export const NEXT = `app/favicon.ico      from web/favicon.ico
app/icon.svg         from web/icon.svg
app/apple-icon.png   from web/apple-touch-icon.png

Next.js adds the tags for you. Put the rest of web/ in
public/ and link the manifest from your metadata:

export const metadata = { manifest: '/manifest.webmanifest' };`;

export const manifest = (app: string) => JSON.stringify({
  name: app,
  short_name: app,
  icons: [
    { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    { src: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    { src: '/icon-maskable-512.png', type: 'image/png', sizes: '512x512', purpose: 'maskable' },
  ],
  start_url: '/',
  display: 'standalone',
}, null, 2);

/** What the zip holds, in the words the page uses for it. */
export const CONTENTS: [folder: string, files: [name: string, use: string][]][] = [
  ['Web', [['favicon.ico', '16, 32 and 48 px'], ['icon.svg', 'sharp at any size'], ['apple-touch-icon.png', '180 px, iPhone home screen'], ['icon-192, icon-512', 'installable web apps'], ['icon-maskable-512.png', 'Android home screen'], ['manifest.webmanifest', 'with your app name'], ['head.html', 'tags to paste']]],
  ['iOS and macOS', [['AppIcon-1024.png', 'square, no transparency']]],
  ['Android', [['play-store-512.png', 'Google Play listing'], ['res/', 'adaptive icon: foreground, background and themed']]],
];

const ADAPTIVE = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
    <monochrome android:drawable="@mipmap/ic_launcher_monochrome" />
</adaptive-icon>
`;

export async function buildPack(a: AppIcon): Promise<Blob> {
  const { zip } = await import('./zip');
  const small = await Promise.all([16, 32, 48].map(async (px) => ({ px, data: await png(webSvg(a, px), px) })));
  // Android's 108dp canvas at the densest screens (4x).
  const DP108 = 432;
  const [i192, i512, apple, mask, store, play, fg, bg, mono] = await Promise.all([
    png(webSvg(a, 192), 192), png(webSvg(a, 512), 512),
    opaquePng(bleedSvg(a, 180), 180), opaquePng(bleedSvg(a, 512), 512),
    opaquePng(bleedSvg(a, 1024), 1024), opaquePng(bleedSvg(a, 512), 512),
    png(glyphOnly(a, DP108), DP108), opaquePng(tileOnly(a, DP108), DP108), png(glyphOnly(a, DP108, '#ffffff'), DP108),
  ]);
  const app = a.app.trim() || 'My app';
  return zip([
    { name: 'web/favicon.ico', data: ico(small) },
    { name: 'web/icon.svg', text: webSvg(a, 64) + '\n' },
    { name: 'web/apple-touch-icon.png', data: apple },
    { name: 'web/icon-192.png', data: i192 },
    { name: 'web/icon-512.png', data: i512 },
    { name: 'web/icon-maskable-512.png', data: mask },
    { name: 'web/manifest.webmanifest', text: manifest(app) + '\n' },
    { name: 'web/head.html', text: HEAD + '\n' },
    { name: 'ios/AppIcon-1024.png', data: store },
    { name: 'android/play-store-512.png', data: play },
    { name: 'android/res/mipmap-anydpi-v26/ic_launcher.xml', text: ADAPTIVE },
    // Many launchers with round icons read this name instead.
    { name: 'android/res/mipmap-anydpi-v26/ic_launcher_round.xml', text: ADAPTIVE },
    { name: 'android/res/mipmap-xxxhdpi/ic_launcher_background.png', data: bg },
    { name: 'android/res/mipmap-xxxhdpi/ic_launcher_foreground.png', data: fg },
    { name: 'android/res/mipmap-xxxhdpi/ic_launcher_monochrome.png', data: mono },
    { name: 'README.txt', text: `${app}: app icons made with ${SITE.name} (${SITE.url}/app-icon/)

web/      Copy into your site's public root, then paste head.html into <head>.
          Next.js: put favicon.ico and icon.svg in app/, and apple-touch-icon.png there as apple-icon.png.
ios/      Drag AppIcon-1024.png onto AppIcon in your Xcode asset catalog. Xcode makes the rest.
android/  Merge res/ into app/src/main/res. Upload play-store-512.png to Google Play.

${isIcon(a.source) ? 'Glyph: Glazed Icons (MIT), drawn on Tabler Icons (MIT). Free for commercial use.' : 'Glyph: your own SVG.'}
` },
  ]);
}

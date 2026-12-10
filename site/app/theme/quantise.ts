// Median cut colour quantisation, no dependencies. Runs in a Web Worker (quantise.worker.ts).
// Transparent, near-white and near-black pixels are skipped: they are the logo's background
// and outline, not its brand colour.

export interface Swatch { hex: string; share: number }

type Box = Uint32Array; // packed 0xRRGGBB per pixel

const R = (p: number) => (p >> 16) & 255;
const G = (p: number) => (p >> 8) & 255;
const B = (p: number) => p & 255;
const CH = [R, G, B];

function ranges(box: Box) {
  const lo = [255, 255, 255], hi = [0, 0, 0];
  for (let i = 0; i < box.length; i++) {
    for (let c = 0; c < 3; c++) {
      const v = CH[c](box[i]);
      if (v < lo[c]) lo[c] = v;
      if (v > hi[c]) hi[c] = v;
    }
  }
  return hi.map((h, c) => h - lo[c]);
}

function split(box: Box): [Box, Box] {
  const r = ranges(box);
  const c = r.indexOf(Math.max(...r));
  const sorted = box.slice().sort((a, b) => CH[c](a) - CH[c](b));
  const mid = sorted.length >> 1;
  return [sorted.subarray(0, mid), sorted.subarray(mid)];
}

const hex = (r: number, g: number, b: number) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

/** RGBA bytes -> up to `k` colours, most common first. */
export function quantise(rgba: Uint8ClampedArray, k = 5): Swatch[] {
  const keep = new Uint32Array(rgba.length / 4);
  let n = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2], a = rgba[i + 3];
    if (a < 128) continue; // transparent
    if (Math.min(r, g, b) > 232) continue; // near-white
    if (Math.max(r, g, b) < 28) continue; // near-black
    keep[n++] = (r << 16) | (g << 8) | b;
  }
  if (!n) return [];
  const boxes: Box[] = [keep.subarray(0, n)];
  while (boxes.length < k) {
    // split the box that spans the most colour, weighted by how many pixels it holds
    let best = -1, score = 0;
    boxes.forEach((b, i) => {
      if (b.length < 2) return;
      const s = Math.max(...ranges(b)) * Math.sqrt(b.length);
      if (s > score) { score = s; best = i; }
    });
    if (best < 0) break;
    boxes.splice(best, 1, ...split(boxes[best]));
  }
  // A box's colour is the average of its most common 5-bit bin, not of the whole box: logos are
  // flat colours, and anti-aliased edges would otherwise pull every swatch towards mud.
  const out = boxes.map((b) => {
    const bins = new Map<number, number>();
    let top = 0, topN = 0;
    for (let i = 0; i < b.length; i++) {
      const key = ((R(b[i]) >> 3) << 10) | ((G(b[i]) >> 3) << 5) | (B(b[i]) >> 3);
      const n = (bins.get(key) ?? 0) + 1;
      bins.set(key, n);
      if (n > topN) { topN = n; top = key; }
    }
    let r = 0, g = 0, bl = 0, m = 0;
    for (let i = 0; i < b.length; i++) {
      const key = ((R(b[i]) >> 3) << 10) | ((G(b[i]) >> 3) << 5) | (B(b[i]) >> 3);
      if (key !== top) continue;
      r += R(b[i]); g += G(b[i]); bl += B(b[i]); m++;
    }
    return { rgb: [r / m, g / m, bl / m], count: b.length };
  });
  // merge colours that came out almost the same
  const merged: typeof out = [];
  for (const s of out.sort((a, b) => b.count - a.count)) {
    const twin = merged.find((m) => Math.hypot(...m.rgb.map((v, i) => v - s.rgb[i])) < 18);
    if (twin) twin.count += s.count;
    else merged.push(s);
  }
  return merged.map((s) => ({ hex: hex(s.rgb[0], s.rgb[1], s.rgb[2]), share: s.count / n }));
}

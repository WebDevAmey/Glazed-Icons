// Quantises a logo's pixels off the main thread, so the page stays responsive on big images.
import { quantise } from './quantise';

self.onmessage = (e: MessageEvent<{ id: number; pixels: ArrayBuffer }>) => {
  const { id, pixels } = e.data;
  self.postMessage({ id, swatches: quantise(new Uint8ClampedArray(pixels), 5) });
};

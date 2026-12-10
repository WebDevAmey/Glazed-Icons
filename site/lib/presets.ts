import { useEffect, useState } from 'react';
import { shadowOf, type Icon, type RimStyle } from './icons';

/** A finish: a bundle of the existing tile options. Colour stays with the icon (or the picker). */
export interface Preset {
  id: PresetId;
  name: string;
  /** One short line for the button title. */
  note: string;
  opts: { radius: number; gloss: number; rim: number; rimStyle: RimStyle; shadow: number; ink?: string };
}
export type PresetId = 'glass' | 'flat' | 'soft' | 'chrome' | 'gold' | 'cream';

export const PRESETS: Preset[] = [
  { id: 'glass', name: 'Glass', note: 'The default: top light and a glass rim', opts: { radius: 8, gloss: 0.6, rim: 0.7, rimStyle: 'glass', shadow: 0.6 } },
  { id: 'flat', name: 'Flat', note: 'No gloss, no rim, no glyph shadow', opts: { radius: 8, gloss: 0, rim: 0, rimStyle: 'none', shadow: 0 } },
  { id: 'soft', name: 'Soft', note: 'Rounder, a hairline rim and a gentle light', opts: { radius: 11, gloss: 0.3, rim: 0.5, rimStyle: 'hairline', shadow: 0.3 } },
  { id: 'chrome', name: 'Chrome', note: 'A polished metal rim and strong light', opts: { radius: 8, gloss: 0.8, rim: 1, rimStyle: 'chrome', shadow: 0.7 } },
  { id: 'gold', name: 'Gold', note: 'A gold rim and warm light', opts: { radius: 8, gloss: 0.7, rim: 1, rimStyle: 'gold', shadow: 0.6 } },
  { id: 'cream', name: 'Cream', note: 'A cream glyph and a tinted rim', opts: { radius: 11, gloss: 0.4, rim: 0.8, rimStyle: 'tint', shadow: 0.35, ink: '#fdf3dc' } },
];
export const DEFAULT_PRESET: PresetId = 'glass';
export const presetById = (id: string | null | undefined) => PRESETS.find((p) => p.id === id);

/**
 * A preset's options for one icon. Icons drawn in their own ink (Abstract) or their own
 * colours (Blossom) keep them, and a glyph that has no shadow by default stays shadowless.
 */
export function presetOpts(p: Preset, ic: Icon): { radius: number; gloss: number; rim: number; rimStyle: RimStyle; shadow: number; ink?: string } {
  const own = shadowOf(ic);
  const ink = p.opts.ink && !ic.ink && !ic.multi ? p.opts.ink : undefined;
  const shadow = own === 0 ? 0 : p.id === 'glass' ? own : p.opts.shadow;
  return { radius: p.opts.radius, gloss: p.opts.gloss, rim: p.opts.rim, rimStyle: p.opts.rimStyle, shadow, ...(ink && { ink }) };
}

const KEY = 'glazed:preset';
const EVENT = 'glazed:preset';

export function readPreset(): PresetId {
  try {
    return presetById(localStorage.getItem(KEY))?.id ?? DEFAULT_PRESET;
  } catch {
    return DEFAULT_PRESET;
  }
}

export function savePreset(id: PresetId) {
  try { localStorage.setItem(KEY, id); } catch { /* private mode: remember for this page only */ }
  window.dispatchEvent(new CustomEvent<PresetId>(EVENT, { detail: id }));
}

/**
 * The last chosen preset, shared by every studio on the page and remembered between visits.
 * Starts at the default on the server and on first paint, then reads storage.
 */
export function usePreset(): [PresetId, (id: PresetId) => void, boolean] {
  const [id, setId] = useState<PresetId>(DEFAULT_PRESET);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setId(readPreset());
    setReady(true);
    const on = (e: Event) => setId((e as CustomEvent<PresetId>).detail);
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) setId(readPreset()); };
    window.addEventListener(EVENT, on);
    window.addEventListener('storage', onStorage);
    return () => { window.removeEventListener(EVENT, on); window.removeEventListener('storage', onStorage); };
  }, []);
  return [id, savePreset, ready];
}

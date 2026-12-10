'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_PRESET, presetById, type PresetId } from './presets';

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

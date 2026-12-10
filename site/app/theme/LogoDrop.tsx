'use client';

import { useEffect, useRef, useState } from 'react';
import { toOklch } from '@/lib/generated/theme.mjs';
import type { Swatch } from './quantise';

type State =
  | { kind: 'idle' }
  | { kind: 'working' }
  | { kind: 'done'; name: string; url: string; swatches: Swatch[] }
  | { kind: 'empty'; name: string; url: string }
  | { kind: 'error' };

const chroma = (hex: string) => (toOklch(hex) as number[])[1];
const MAX = 160; // pixels on the long side: plenty for five colours, quick to scan

/** Draws an image file to a small canvas and returns its RGBA bytes. SVG logos work too. */
async function pixelsOf(url: string): Promise<ArrayBuffer> {
  const img = new Image();
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = url;
  });
  const w0 = img.naturalWidth || MAX, h0 = img.naturalHeight || MAX;
  const k = Math.min(1, MAX / Math.max(w0, h0));
  const w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);
  return ctx.getImageData(0, 0, w, h).data.buffer;
}

/**
 * Theme from a logo: drop an image anywhere on the page (or choose one), its colours are
 * quantised in a worker, the most saturated becomes the brand colour and the rest stay as swatches.
 */
export function LogoDrop({ value, onPick }: { value: string; onPick: (hex: string) => void }) {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [over, setOver] = useState(false);
  const worker = useRef<Worker | null>(null);
  const job = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const pick = useRef(onPick);
  pick.current = onPick;

  const read = async (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) {
      if (file) setState({ kind: 'error' });
      return;
    }
    const id = ++job.current;
    setState({ kind: 'working' });
    const url = URL.createObjectURL(file);
    try {
      const pixels = await pixelsOf(url);
      worker.current ??= new Worker(new URL('./quantise.worker.ts', import.meta.url), { type: 'module' });
      const swatches = await new Promise<Swatch[]>((resolve, reject) => {
        const w = worker.current!;
        w.onmessage = (e: MessageEvent<{ id: number; swatches: Swatch[] }>) => { if (e.data.id === id) resolve(e.data.swatches); };
        w.onerror = reject;
        w.postMessage({ id, pixels }, [pixels]);
      });
      if (id !== job.current) return;
      if (!swatches.length) return setState({ kind: 'empty', name: file.name, url });
      setState({ kind: 'done', name: file.name, url, swatches });
      const best = swatches.reduce((a, b) => (chroma(b.hex) > chroma(a.hex) ? b : a));
      pick.current(best.hex);
    } catch {
      if (id === job.current) setState({ kind: 'error' });
    }
  };
  const readRef = useRef(read);
  readRef.current = read;

  // Accept a drop anywhere on the page, not only on the target.
  useEffect(() => {
    let depth = 0;
    const hasFile = (e: DragEvent) => !!e.dataTransfer && [...e.dataTransfer.types].includes('Files');
    const enter = (e: DragEvent) => { if (hasFile(e)) { depth++; setOver(true); } };
    const leave = (e: DragEvent) => { if (hasFile(e) && --depth <= 0) { depth = 0; setOver(false); } };
    const overFn = (e: DragEvent) => { if (hasFile(e)) e.preventDefault(); };
    const drop = (e: DragEvent) => {
      if (!hasFile(e)) return;
      e.preventDefault();
      depth = 0;
      setOver(false);
      readRef.current(e.dataTransfer!.files[0]);
    };
    addEventListener('dragenter', enter);
    addEventListener('dragleave', leave);
    addEventListener('dragover', overFn);
    addEventListener('drop', drop);
    return () => {
      removeEventListener('dragenter', enter);
      removeEventListener('dragleave', leave);
      removeEventListener('dragover', overFn);
      removeEventListener('drop', drop);
      worker.current?.terminate();
    };
  }, []);

  // Free the preview image when it is replaced.
  const shown = state.kind === 'done' || state.kind === 'empty' ? state.url : null;
  useEffect(() => () => { if (shown) URL.revokeObjectURL(shown); }, [shown]);

  return (
    <div className="th-logo" data-over={over} data-state={state.kind}>
      <button type="button" className="th-logo-target" onClick={() => input.current?.click()} aria-describedby="th-logo-status">
        {shown ? (
          <img src={shown} alt="" className="th-logo-img" />
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><circle cx="9" cy="9.5" r="1.6" /><path d="m20.5 15-4.2-4.2a1.5 1.5 0 0 0-2.1 0L5 20" /></svg>
        )}
        <span className="th-logo-copy">
          <strong>{over ? 'Drop to read its colours' : shown ? 'Try another logo' : 'Theme from a logo'}</strong>
          <span id="th-logo-status" aria-live="polite">
            {state.kind === 'working' && 'Reading colours…'}
            {state.kind === 'idle' && !over && 'Drop an image anywhere, or choose one'}
            {state.kind === 'done' && state.name}
            {state.kind === 'empty' && 'Only black, white or transparent here'}
            {state.kind === 'error' && 'That file did not open. Try a PNG, JPG or SVG.'}
          </span>
        </span>
      </button>
      <input ref={input} type="file" accept="image/*" className="visually-hidden" tabIndex={-1} aria-hidden="true" onChange={(e) => { read(e.target.files?.[0]); e.target.value = ''; }} />
      {state.kind === 'done' && (
        <div className="swatches th-logo-swatches" role="radiogroup" aria-label="Colours from your logo">
          {state.swatches.map((s) => (
            <button key={s.hex} type="button" role="radio" className="swatch" aria-checked={value === s.hex} aria-label={`${s.hex}, ${Math.round(s.share * 100)}% of the logo`} title={`${s.hex} · ${Math.round(s.share * 100)}%`} style={{ background: s.hex }} onClick={() => onPick(s.hex)} />
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { useId, useState, type ReactNode } from 'react';
import { HUES, HUE_NAMES, RADIUS_NAMES, type Hue, type Icon, type Radius, type TileOptions } from '@/lib/icons';
import { PRESETS, presetOpts, type PresetId } from '@/lib/presets';
import { Seg } from './Seg';
import { Tile } from './Tile';

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export function HuePicker({ value, onChange, allowOwn = true, label = 'Colour', custom, onCustom }: {
  value: Hue | null; onChange: (h: Hue | null) => void; allowOwn?: boolean; label?: string;
  custom?: string | null; onCustom?: (hex: string) => void;
}) {
  return (
    <div className="swatches" role="radiogroup" aria-label={label}>
      {allowOwn && (
        <button type="button" role="radio" className="swatch swatch-own" aria-checked={value === null && !custom} aria-label="Each icon's own colour" title="Own colour" onClick={() => onChange(null)} />
      )}
      {HUE_NAMES.map((h) => (
        <button
          key={h}
          type="button"
          role="radio"
          className="swatch"
          aria-checked={value === h && !custom}
          aria-label={cap(h)}
          title={cap(h)}
          style={{ background: `linear-gradient(180deg, ${HUES[h][0]}, ${HUES[h][2]})` }}
          onClick={() => onChange(h)}
        />
      ))}
      {onCustom && (
        <label className="swatch swatch-custom" data-on={!!custom} title="Pick any colour" style={custom ? { background: custom } : undefined}>
          <span className="visually-hidden">Custom colour</span>
          <input type="color" value={custom ?? '#ff2d55'} onChange={(e) => onCustom(e.target.value)} />
          {!custom && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12" /></svg>}
        </label>
      )}
    </div>
  );
}

export function RadiusPicker({ value, onChange }: { value: Radius; onChange: (r: Radius) => void }) {
  return <Seg label="Corners" value={value} onChange={onChange} options={RADIUS_NAMES.map((r) => ({ value: r, label: cap(r) }))} />;
}

/** Six finishes as tile buttons, each drawn with the icon it will change. */
export function PresetPicker({ icon, value, onChange, opts = {}, size = 44, label = 'Finish' }: {
  icon: Icon; value: PresetId | null; onChange: (id: PresetId) => void; opts?: TileOptions; size?: number; label?: string;
}) {
  return (
    <div className="presets" role="radiogroup" aria-label={label}>
      {PRESETS.map((p) => (
        <button key={p.id} type="button" role="radio" aria-checked={value === p.id} className="preset" title={p.note} onClick={() => onChange(p.id)}>
          <Tile icon={icon} {...opts} {...presetOpts(p, icon)} size={size} />
          <span>{p.name}</span>
        </button>
      ))}
    </div>
  );
}

/** A closed-by-default section. Opens by growing its row from 0fr to 1fr, so no height is measured. */
export function Disclosure({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="disclosure" data-open={open}>
      <button type="button" className="disclosure-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div className="disclosure-body" id={id} inert={!open}>
        <div className="disclosure-inner">{children}</div>
      </div>
    </div>
  );
}

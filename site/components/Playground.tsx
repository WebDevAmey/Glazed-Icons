'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RADII, type Hue, type Radius } from '@/lib/tile';
import { icon } from '@/lib/featured';
import { presetById, presetOpts } from '@/lib/presets';
import { usePreset } from '@/lib/usePreset';
import { Tile } from './Tile';
import { Disclosure, HuePicker, PresetPicker, RadiusPicker } from './Controls';

const SET = ['home', 'search', 'bell', 'mail', 'calendar', 'settings', 'user', 'heart', 'star', 'camera', 'map-pin', 'lock', 'folder', 'chart-pie', 'cloud', 'shopping-cart', 'message', 'bolt'];
const SAMPLE = icon('sparkles');

export function Playground() {
  const [hue, setHue] = useState<Hue | null>(null);
  const [preset, setPreset] = usePreset();
  const [radius, setRadius] = useState<Radius | null>(null);
  const p = presetById(preset)!;
  const shownRadius: Radius = radius ?? ((Object.keys(RADII) as Radius[]).find((r) => RADII[r] === p.opts.radius) ?? 'soft');
  return (
    <div className="panel play">
      <div className="play-grid">
        {SET.map((n) => (
          <Link key={n} href={`/icons/${n}/`} aria-label={`${n.replace(/-/g, ' ')} icon`} style={{ borderRadius: 14 }}>
            <Tile icon={icon(n)} hue={hue ?? undefined} {...presetOpts(p, icon(n))} radius={shownRadius} size={52} />
          </Link>
        ))}
      </div>
      <div>
        <span className="control-label">Finish</span>
        <PresetPicker icon={SAMPLE} value={preset} onChange={(id) => { setPreset(id); setRadius(null); }} opts={{ hue: hue ?? undefined }} size={36} label="Finish for the sample set" />
      </div>
      <div>
        <span className="control-label" id="pg-colour">Colour</span>
        <HuePicker value={hue} onChange={setHue} label="Colour for the sample set" />
      </div>
      <Disclosure title="Advanced">
        <div>
          <span className="control-label">Corners</span>
          <RadiusPicker value={shownRadius} onChange={setRadius} />
        </div>
      </Disclosure>
    </div>
  );
}

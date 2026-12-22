'use client';

import Link from 'next/link';
import { icon } from '@/lib/featured';
import { presetById, presetOpts } from '@/lib/presets';
import { usePreset } from '@/lib/usePreset';
import { KITS, copyFor } from '@/lib/kits';
import { Tile } from './Tile';
import { PresetPicker } from './Controls';

const LAUNCHER = KITS.find((k) => k.id === 'launcher')!;

/** The hero: the launcher kit as a real home screen, with the six finishes underneath to try. */
export function KitHero() {
  const [presetId, setPreset] = usePreset();
  const preset = presetById(presetId)!;
  return (
    <div className="kit-hero" data-enter="4">
      <div className="kit-hero-screen">
        <ul className="kit-hero-apps" aria-label="The App launcher kit">
          {LAUNCHER.icons.map((n) => (
            <li key={n}>
              <Link href={`/icons/${n}/`} aria-label={`${copyFor(LAUNCHER.id, n)[0]} icon`}>
                <Tile icon={icon(n)} {...presetOpts(preset, icon(n))} size={60} />
              </Link>
              <span aria-hidden="true">{copyFor(LAUNCHER.id, n)[0]}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="kit-hero-foot">
        <PresetPicker icon={icon('sparkles')} value={presetId} onChange={setPreset} size={32} label="Try a finish" />
        <Link className="link" href="/kits/">See all {KITS.length} kits</Link>
      </div>
    </div>
  );
}

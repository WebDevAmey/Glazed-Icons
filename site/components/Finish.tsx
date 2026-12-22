import type { KeyboardEvent } from 'react';
import { toSvg, type Icon, type TileOptions } from '@/lib/tile';
import { icon } from '@/lib/featured';

/** The materials from the package's `finish` option, in the order the site shows them. */
export type Finish = 'glass' | 'flat' | 'outline' | 'duotone' | 'bare';
export const FINISHES: Finish[] = ['glass', 'flat', 'outline', 'duotone', 'bare'];
export const FINISH_LABELS: Record<Finish, string> = { glass: 'Glass', flat: 'Flat', outline: 'Outline', duotone: 'Duotone', bare: 'Bare' };
export const FINISH_USE: Record<Finish, string> = {
  glass: 'Feature grids, launchers',
  flat: 'Dense UI, print',
  outline: 'Toolbars and nav at 16–24 px',
  duotone: 'Sidebars, tags, light UI',
  bare: 'Inline with text',
};

/**
 * A tile drawn by the package itself, for the finishes the CSS twin does not cover.
 * Sized by `--s` like `.tile`, so grids and hover effects treat it the same.
 */
export function FinishTile({ icon: ic, size = 48, finish, scheme, ...opts }: TileOptions & { icon: Icon; size?: number; finish: Finish; scheme?: 'light' | 'dark' }) {
  return (
    <span
      className="tile tile-finish"
      data-finish={finish}
      style={{ ['--s' as string]: `${size}px` }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: toSvg(ic, { ...opts, size, finish, scheme }) }}
    />
  );
}

/** Five small previews of one icon; arrow keys move between them like a segmented control. */
export function FinishPicker({ value, onChange, scheme }: { value: Finish; onChange: (f: Finish) => void; scheme?: 'light' | 'dark' }) {
  const sample = icon('rocket');
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = FINISHES[(FINISHES.indexOf(value) + step + FINISHES.length) % FINISHES.length];
    onChange(next);
    e.currentTarget.querySelector<HTMLElement>(`[data-value="${next}"]`)?.focus();
  };
  return (
    <div className="finishes" role="radiogroup" aria-label="Finish" onKeyDown={onKey}>
      {FINISHES.map((f) => (
        <button
          key={f}
          type="button"
          role="radio"
          data-value={f}
          aria-checked={value === f}
          aria-label={FINISH_LABELS[f]}
          title={`${FINISH_LABELS[f]}: ${FINISH_USE[f].toLowerCase()}`}
          tabIndex={value === f ? 0 : -1}
          className="finish-opt"
          onClick={() => onChange(f)}
        >
          <FinishTile icon={sample} hue="blue" finish={f} size={24} scheme={scheme} />
        </button>
      ))}
    </div>
  );
}

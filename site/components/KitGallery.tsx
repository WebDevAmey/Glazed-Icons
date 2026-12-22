'use client';

import { useState } from 'react';
import { icon } from '@/lib/featured';
import type { Hue } from '@/lib/tile';
import { presetById, presetOpts, type Preset } from '@/lib/presets';
import { usePreset } from '@/lib/usePreset';
import { KITS, KIT_SNIPPET_LABELS, copyFor, kitSnippets, kitSvgs, layoutOf, type Kit, type KitSnippetKind } from '@/lib/kits';
import { copyText, downloadBlob, toast } from '@/lib/client';
import { zip } from '@/lib/zip';
import { Tile } from './Tile';
import { HuePicker, PresetPicker } from './Controls';
import { Seg } from './Seg';

const SAMPLE = icon('sparkles');

/** Every kit, drawn live in the remembered preset and the chosen colour. */
export function KitGallery() {
  const [presetId, setPreset] = usePreset();
  const [hue, setHue] = useState<Hue | null>(null);
  const preset = presetById(presetId)!;
  return (
    <>
      <div className="panel kit-controls">
        <div>
          <span className="control-label">Finish</span>
          <PresetPicker icon={SAMPLE} value={presetId} onChange={setPreset} opts={{ hue: hue ?? undefined }} size={36} label="Finish for every kit" />
        </div>
        <div>
          <span className="control-label">Colour</span>
          <HuePicker value={hue} onChange={setHue} label="Colour for every kit" />
        </div>
      </div>
      {KITS.map((k) => <KitSection key={k.id} kit={k} preset={preset} hue={hue} />)}
    </>
  );
}

function KitSection({ kit, preset, hue }: { kit: Kit; preset: Preset; hue: Hue | null }) {
  const [tab, setTab] = useState<KitSnippetKind>('react');
  const code = kitSnippets(kit, preset)[tab];
  const download = () => {
    const files = kitSvgs(kit, preset).map((f) => ({ name: `${kit.id}/${f.name}`, text: f.svg }));
    downloadBlob(`glaze-${kit.id}-${preset.id}.zip`, zip(files));
    toast(`${kit.name} kit downloaded`, kit.icons[0]);
  };
  return (
    <section className="kit" aria-labelledby={`kit-${kit.id}`} id={kit.id}>
      <div className="kit-head">
        <div>
          <h2 id={`kit-${kit.id}`} className="h2">{kit.name}</h2>
          <p className="body">{kit.description}</p>
        </div>
        <div className="kit-actions">
          <button type="button" className="btn btn-quiet btn-sm" onClick={download}>Download {kit.icons.length} SVGs</button>
        </div>
      </div>
      <div className="kit-body">
        <div className="kit-stage" data-layout={layoutOf(kit).layout}>
          <KitPreview kit={kit} preset={preset} hue={hue} />
        </div>
        <div className="code-card">
          <div className="code-bar">
            <Seg kind="tab" label={`${kit.name} code format`} value={tab} onChange={setTab} options={(Object.keys(KIT_SNIPPET_LABELS) as KitSnippetKind[]).map((v) => ({ value: v, label: KIT_SNIPPET_LABELS[v] }))} />
            <button type="button" className="code-copy" onClick={() => copyText(code, `${KIT_SNIPPET_LABELS[tab]} copied`, kit.icons[0])}>Copy</button>
          </div>
          <pre role="tabpanel" tabIndex={0} aria-label={`${kit.name} ${KIT_SNIPPET_LABELS[tab]} code`}><code>{code}</code></pre>
        </div>
      </div>
    </section>
  );
}

function KitPreview({ kit, preset, hue }: { kit: Kit; preset: Preset; hue: Hue | null }) {
  const { layout, size } = layoutOf(kit);
  const tile = (n: string, s = size) => <Tile icon={icon(n)} hue={hue ?? undefined} {...presetOpts(preset, icon(n))} size={s} />;
  if (layout === 'list') {
    return (
      <ul className="kit-list">
        {kit.icons.map((n) => (
          <li key={n}>
            {tile(n)}
            <span className="kit-label">{copyFor(kit.id, n)[0]}</span>
            <svg className="kit-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </li>
        ))}
      </ul>
    );
  }
  if (layout === 'steps') {
    return (
      <ol className="kit-steps">
        {kit.icons.map((n, i) => {
          const [title, line] = copyFor(kit.id, n);
          return (
            <li key={n}>
              {tile(n)}
              <div><span className="kit-step-n">Step {i + 1}</span><strong>{title}</strong>{line && <p>{line}</p>}</div>
            </li>
          );
        })}
      </ol>
    );
  }
  if (layout === 'grid' || layout === 'empty') {
    return (
      <ul className={layout === 'grid' ? 'kit-grid' : 'kit-empty'}>
        {kit.icons.map((n) => {
          const [title, line] = copyFor(kit.id, n);
          return <li key={n}>{tile(n)}<strong>{title}</strong>{line && <p>{line}</p>}</li>;
        })}
      </ul>
    );
  }
  return (
    <ul className={layout === 'dock' ? 'kit-dock' : 'kit-shelf'}>
      {kit.icons.map((n) => <li key={n}>{tile(n)}<span className="kit-label">{copyFor(kit.id, n)[0]}</span></li>)}
    </ul>
  );
}

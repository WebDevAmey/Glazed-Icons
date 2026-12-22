'use client';

import { memo, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Tile } from '@/components/Tile';
import { Seg } from '@/components/Seg';
import { Slider } from '@/components/Slider';
import { copyText, downloadBlob, toast } from '@/lib/client';
import { label } from '@/lib/tile';
import { LogoDrop } from './LogoDrop';
import {
  CATEGORIES, DEFAULT_INPUT, EXPORTS, ICONS, LICENSE, MODES, SPREADS, STARTERS,
  build, exportText, figmaSheet, normalHex, projectCommand, svgFor, themeJson, tileOpts,
  type ExportKind, type Mode, type Theme, type ThemeInput,
} from './lib';

type Ground = 'light' | 'dark';
type EyeDropperCtor = new () => { open(): Promise<{ sRGBHex: string }> };

const BY_CATEGORY = CATEGORIES.map((c) => ({ name: c, icons: ICONS.filter((i) => i.category === c) }));

/** The whole set in the theme. Memoised on the theme object, so typing elsewhere never re-renders it. */
const ThemeGrid = memo(function ThemeGrid({ t }: { t: Theme }) {
  return (
    <div className="th-cats">
      {BY_CATEGORY.map((cat) => (
        <section key={cat.name} className="th-cat" aria-label={cat.name}>
          <h3 className="th-cat-name">{cat.name}<span>{cat.icons.length}</span></h3>
          <ul className="th-tiles">
            {cat.icons.map((ic) => (
              <li key={ic.name} title={`${label(ic.name)} · ${t.colorFor(ic.name)}`}>
                <Tile icon={ic} size={44} {...tileOpts(t, ic)} />
                <span>{ic.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
});

function readUrl(): Partial<ThemeInput> {
  const p = new URLSearchParams(location.search);
  const color = normalHex(p.get('color') ?? '');
  const mode = p.get('mode') as Mode | null;
  const spread = Number(p.get('spread'));
  return {
    ...(color && { color }),
    ...(mode && MODES.some((m) => m.value === mode) && { mode }),
    ...(Number.isFinite(spread) && spread >= 0 && spread <= 90 && p.has('spread') && { spread }),
  };
}

export function ThemeStudio() {
  const [input, setInput] = useState<ThemeInput>(DEFAULT_INPUT);
  const [hexText, setHexText] = useState(DEFAULT_INPUT.color);
  const [hexBad, setHexBad] = useState(false);
  const [dropper, setDropper] = useState(false);
  const [ground, setGround] = useState<Ground>('light');
  const [drawn, setDrawn] = useState(false);
  useEffect(() => setDrawn(true), []);
  const [tab, setTab] = useState<ExportKind>('css');

  // The palette and code follow the input at once; the tile grid follows when the browser is free.
  const t = useMemo(() => build(input), [input]);
  const later = useDeferredValue(input);
  const gridTheme = useMemo(() => build(later), [later]);

  useEffect(() => {
    const from = readUrl();
    if (Object.keys(from).length) {
      setInput((p) => ({ ...p, ...from }));
      if (from.color) setHexText(from.color);
    }
    setDropper('EyeDropper' in window);
    if (document.documentElement.dataset.theme === 'dark') setGround('dark');
  }, []);

  // Keep the URL shareable without adding history entries.
  useEffect(() => {
    const u = new URL(location.href);
    u.searchParams.set('color', input.color.slice(1));
    input.mode !== DEFAULT_INPUT.mode ? u.searchParams.set('mode', input.mode) : u.searchParams.delete('mode');
    input.spread !== DEFAULT_INPUT.spread ? u.searchParams.set('spread', String(input.spread)) : u.searchParams.delete('spread');
    history.replaceState(null, '', u);
  }, [input]);

  const setColor = (hex: string) => {
    const h = normalHex(hex);
    if (!h) return;
    setInput((p) => ({ ...p, color: h }));
    setHexText(h);
    setHexBad(false);
  };
  const onHexType = (v: string) => {
    setHexText(v);
    const h = normalHex(v);
    setHexBad(!h && v.trim().length >= 3);
    if (h) setInput((p) => ({ ...p, color: h }));
  };
  const pickFromScreen = async () => {
    try {
      const { sRGBHex } = await new (window as unknown as { EyeDropper: EyeDropperCtor }).EyeDropper().open();
      setColor(sRGBHex);
    } catch { /* closed with Escape */ }
  };

  const code = exportText(tab, input, t);
  const mode = MODES.find((m) => m.value === input.mode)!;
  const cmd = projectCommand(input.color);

  const zip = async () => {
    const { default: JSZip } = await import('jszip');
    const z = new JSZip();
    const dir = z.folder('svg')!;
    ICONS.forEach((ic) => dir.file(`${ic.name}.svg`, svgFor(t, ic, 64)));
    z.file('glaze.theme.json', themeJson(input, t));
    z.file('glaze-theme.css', t.css);
    z.file('LICENSE.txt', LICENSE);
    downloadBlob(`glazed-icons-${input.color.slice(1)}.zip`, await z.generateAsync({ type: 'blob' }));
    toast(`Downloaded ${ICONS.length} themed SVGs`, 'download');
  };

  const figma = () => {
    downloadBlob(`glazed-figma-${input.color.slice(1)}.svg`, new Blob([figmaSheet(input, t)], { type: 'image/svg+xml' }));
    toast('Figma sheet downloaded', 'download');
  };

  return (
    <div className="th">
      <aside className="th-panel panel" aria-label="Theme settings">
        <div className="th-group">
          <span className="control-label" id="th-colour-label">Brand colour</span>
          <div className="th-colour" role="group" aria-labelledby="th-colour-label">
            <label className="th-well" style={{ background: input.color }}>
              <span className="visually-hidden">Open the colour picker</span>
              <input type="color" value={input.color} onChange={(e) => setColor(e.target.value)} />
            </label>
            <input
              className="th-hex"
              value={hexText}
              onChange={(e) => onHexType(e.target.value)}
              onBlur={() => { if (!normalHex(hexText)) { setHexText(input.color); setHexBad(false); } }}
              aria-label="Hex colour"
              aria-invalid={hexBad}
              aria-describedby={hexBad ? 'th-hex-err' : undefined}
              spellCheck={false}
              autoComplete="off"
              maxLength={7}
            />
            {dropper && (
              <button type="button" className="th-tool" onClick={pickFromScreen} aria-label="Pick a colour from the screen" title="Pick from the screen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m11 7 6 6" /><path d="M4 16 15.7 4.3a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4L8 20H4v-4Z" /></svg>
              </button>
            )}
          </div>
          {hexBad && <p className="th-error" id="th-hex-err" role="alert">Use a hex colour, like #0ea5e9.</p>}
          <div className="swatches th-starters" role="radiogroup" aria-label="Starting colours">
            {STARTERS.map((s) => (
              <button key={s.hex} type="button" role="radio" className="swatch" aria-checked={input.color === s.hex} aria-label={s.name} title={`${s.name} ${s.hex}`} style={{ background: s.hex }} onClick={() => setColor(s.hex)} />
            ))}
          </div>
          <LogoDrop value={input.color} onPick={setColor} />
        </div>

        <div className="th-group">
          <span className="control-label">Mode</span>
          <Seg label="Mode" value={input.mode} onChange={(m) => setInput((p) => ({ ...p, mode: m }))} options={MODES} />
          <p className="th-note">{mode.note}</p>
        </div>

        <div className="th-group">
          <span className="control-label">Palette</span>
          <ul className="th-palette">
            {[{ k: 'Brand', v: t.options.color }, { k: 'Glyph', v: t.options.ink }, ...t.harmony.map((v, i) => ({ k: `Harmony ${i + 1}`, v }))].map(({ k, v }) => (
              <li key={k}>
                <button type="button" onClick={() => copyText(v, `${k} ${v} copied`)} aria-label={`Copy ${k} colour ${v}`}>
                  <i style={{ background: v }} aria-hidden="true" />
                  <span>{k}</span>
                  <code>{v}</code>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <details className="th-adv">
          <summary>Advanced</summary>
          <div className="th-adv-body">
            <div className="th-spreads" role="group" aria-label="Harmony spread presets">
              {SPREADS.map((s) => (
                <button key={s.value} type="button" className="chip" aria-pressed={input.spread === s.value} onClick={() => setInput((p) => ({ ...p, spread: s.value }))}>{s.label}</button>
              ))}
            </div>
            <Slider label="Spread" value={input.spread} min={0} max={90} step={5} onChange={(v) => setInput((p) => ({ ...p, spread: v }))} format={(v) => `±${v}°`} hint="How far the harmony reaches either side of your hue" />
            {input.mode === 'mono' && <p className="th-note">Mono uses only your colour, so spread has no effect.</p>}
          </div>
        </details>
      </aside>

      <div className="th-main">
        <div className="th-preview panel" data-ground={ground}>
          <div className="th-bar">
            <span aria-live="polite">{ICONS.length} icons · {mode.label}</span>
            <Seg label="Preview background" value={ground} onChange={setGround} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
          </div>
          <div className="th-scroll" tabIndex={0} aria-label="Every icon in your theme" data-stale={later !== input}>
            {/* 2,000 tiles: drawn in the browser, not sent as HTML. The frame has a fixed height, so nothing moves. */}
            {drawn ? <ThemeGrid t={gridTheme} /> : <p className="th-note" role="status">Drawing {ICONS.length} icons…</p>}
          </div>
        </div>

        <section className="th-export" aria-labelledby="th-export-title">
          <div className="th-export-head">
            <h2 id="th-export-title" className="h2">Take it with you</h2>
            <p className="body">The same theme as variables, a Tailwind block, design tokens or a file your tools can read.</p>
          </div>
          <div className="code-card">
            <div className="code-bar">
              <Seg kind="tab" label="Export format" value={tab} onChange={setTab} options={(Object.keys(EXPORTS) as ExportKind[]).map((k) => ({ value: k, label: EXPORTS[k].label }))} />
              <div className="th-code-actions">
                <button type="button" className="code-copy" onClick={() => downloadBlob(EXPORTS[tab].file, new Blob([code], { type: EXPORTS[tab].type }))}>Download</button>
                <button type="button" className="code-copy" onClick={() => copyText(code, `${EXPORTS[tab].label} copied`)}>Copy</button>
              </div>
            </div>
            <pre role="tabpanel" tabIndex={0} aria-label={`${EXPORTS[tab].label} export`}><code>{code}</code></pre>
            <div className="code-out"><span>{EXPORTS[tab].file}</span></div>
          </div>

          <div className="th-downloads">
            <div className="actions">
              <button type="button" className="btn btn-primary" onClick={zip}>Download {ICONS.length} SVGs</button>
              <button type="button" className="btn btn-quiet" onClick={figma}>Download Figma sheet</button>
            </div>
            <p className="th-note">Drop the sheet onto a Figma canvas. Each tile arrives as its own layer named <code>Glazed/&lt;category&gt;/&lt;name&gt;</code>, with your colours as named swatches at the top. Select the tiles and choose Create multiple components.</p>
          </div>

          <div className="th-use">
            <h3 className="h3">Use in my project</h3>
            <p className="body">Add icons already painted in your theme, one at a time.</p>
            <button type="button" className="install" onClick={() => copyText(cmd, 'Command copied', 'terminal')} aria-label={`Copy command: ${cmd}`}>
              <span><span className="prompt">$ </span>{cmd}</span>
              <span className="copy-dot" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
              </span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

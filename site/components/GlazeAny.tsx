'use client';

import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULTS, INK, RIM_LABELS, RIM_STYLES, WHITE, type Hue, type RimStyle } from '@/lib/icons';
import { copyText, downloadBlob, svgToPng, toast } from '@/lib/client';
import { HuePicker } from './Controls';
import { Seg } from './Seg';
import { Slider } from './Slider';
import { GlazeAnyPicker } from './GlazeAnyPicker';
import {
  PRESETS, current, dataUrl, isStroke, glaze, indexTs, jsCode, merge, reactCode, slug, tablerSvg, uniqueName, componentName, loadTabler,
  type GlazeOpts, type PresetName,
} from './GlazeAnyLib';

interface Source { name: string; svg: string; from: 'file' | 'paste' | 'tabler' }
type InputTab = 'drop' | 'paste' | 'pick';
type CodeTab = 'react' | 'js' | 'svg';

const MAX_FILES = 500;
const MAX_BYTES = 512 * 1024;
const PREVIEW_SIZES = [16, 24, 32, 64];
const EXPORT_SIZES = [24, 32, 48, 64, 128, 256].map((n) => ({ value: String(n), label: String(n) }));
const SAMPLE: Source = {
  name: 'rocket',
  from: 'tabler',
  svg: tablerSvg('<path d="M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3"/><path d="M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3"/><path d="M15 9m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>'),
};
const pct = (v: number) => `${Math.round(v * 100)}%`;
const tryGlaze = (svg: string, opts: Parameters<typeof glaze>[1]) => { try { return glaze(svg, opts); } catch { return null; } };

/** The /glaze tool: bring any SVG, pick a finish, take it away as SVG, PNG, React or a zip. */
export function GlazeAny() {
  const [items, setItems] = useState<Source[]>([SAMPLE]);
  const [sel, setSel] = useState(0);
  const [tab, setTab] = useState<InputTab>('drop');
  const [paste, setPaste] = useState('');
  const [pasteError, setPasteError] = useState<string | null>(null);
  const [preset, setPreset] = useState<PresetName>('glass');
  const [hue, setHue] = useState<Hue | null>('blue');
  const [color, setColor] = useState<string | null>(null);
  const [over, setOver] = useState<GlazeOpts>({});
  const [size, setSize] = useState(64);
  const [codeTab, setCodeTab] = useState<CodeTab>('react');
  const [dragging, setDragging] = useState(false);
  const [pressed, setPressed] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fileInput = useRef<HTMLInputElement>(null);

  const item = items[Math.min(sel, items.length - 1)];
  const opts = useMemo(() => merge(preset, hue, color, over), [preset, hue, color, over]);
  const trayOpts = useDeferredValue(opts);
  const at = (px: number) => (item ? tryGlaze(item.svg, { ...opts, size: px, name: item.name }) : null);
  const big = at(176);
  const out = at(size);
  const set = <K extends keyof GlazeOpts>(k: K, v: GlazeOpts[K]) => setOver((p) => ({ ...p, [k]: v }));
  const val = <K extends keyof GlazeOpts>(k: K) => current(k, preset, over);
  const dirty = Object.keys(over).length > 0;

  const [ground, setGround] = useState<"light" | "dark">("light");
  useEffect(() => { if (document.documentElement.dataset.theme === "dark") setGround("dark"); return () => clearTimeout(pressTimer.current); }, []);

  /** The one bit of motion on this page: the tile presses in when something lands on it. */
  const press = () => {
    clearTimeout(pressTimer.current);
    setPressed(true);
    pressTimer.current = setTimeout(() => setPressed(false), 160);
  };

  async function addFiles(list: FileList | File[]) {
    const files = [...list].filter((f) => /\.svg$/i.test(f.name) || f.type === 'image/svg+xml');
    if (!files.length) return toast('Only .svg files can be glazed');
    const room = MAX_FILES - items.length;
    if (room <= 0) return toast(`The batch is full at ${MAX_FILES} icons`);
    const taken = new Set(items.map((i) => i.name));
    const added: Source[] = [];
    let skipped = 0;
    for (const f of files.slice(0, room)) {
      if (f.size > MAX_BYTES) { skipped++; continue; }
      const svg = await f.text();
      if (!tryGlaze(svg, {})) { skipped++; continue; }
      const name = uniqueName(slug(f.name), taken);
      taken.add(name);
      added.push({ name, svg, from: 'file' });
    }
    if (files.length > room) skipped += files.length - room;
    if (!added.length) return toast(skipped ? 'Those files had no readable <svg>' : 'Nothing to add');
    setItems((prev) => {
      const base = prev.length === 1 && prev[0] === SAMPLE ? [] : prev;
      setSel(base.length);
      return [...base, ...added];
    });
    press();
    if (skipped) toast(`Added ${added.length}, skipped ${skipped} that were not usable SVGs or over 512 KB`);
  }

  function onPaste(text: string) {
    setPaste(text);
    if (!text.trim()) return setPasteError(null);
    if (!tryGlaze(text, {})) return setPasteError('That is not an SVG yet. Paste markup that starts with <svg and ends with </svg>.');
    setPasteError(null);
    setItems((prev) => {
      const base = prev.filter((p) => p.from !== 'paste' && p !== SAMPLE);
      const name = uniqueName('pasted', new Set(base.map((p) => p.name)));
      setSel(base.length);
      return [...base, { name, svg: text, from: 'paste' }];
    });
  }

  function onPick(name: string, body: string) {
    setItems((prev) => {
      const base = prev.filter((p) => p !== SAMPLE);
      const found = base.findIndex((p) => p.from === 'tabler' && p.name === name);
      if (found >= 0) { setSel(found); return base; }
      if (base.length >= MAX_FILES) { toast(`The batch is full at ${MAX_FILES} icons`); return prev; }
      setSel(base.length);
      return [...base, { name: uniqueName(name, new Set(base.map((p) => p.name))), svg: tablerSvg(body), from: 'tabler' }];
    });
    press();
  }

  function remove(i: number) {
    setItems((prev) => prev.filter((_, j) => j !== i));
    setSel((s) => (s > i ? s - 1 : Math.min(s, items.length - 2)));
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
    else {
      const text = e.dataTransfer.getData('text/plain');
      if (text.includes('<svg')) { setTab('paste'); onPaste(text); press(); }
    }
  };

  const exportOpts = { ...opts, size };
  const code = !item || !out ? '' : codeTab === 'react' ? reactCode(item.name, out) : codeTab === 'js' ? jsCode(item.svg, exportOpts) : out;
  const fromTabler = items.some((i) => i.from === 'tabler');

  async function downloadPng(k: number) {
    if (!item || !out) return;
    downloadBlob(`${item.name}@${k}x.png`, await svgToPng(out, size * k));
    toast(`PNG @${k}× downloaded`);
  }

  async function downloadZip() {
    const { default: JSZip } = await import('jszip');
    const zip = new JSZip();
    const done = items.map((it) => ({ name: it.name, svg: tryGlaze(it.svg, { ...opts, size, name: it.name }) })).filter((x): x is { name: string; svg: string } => !!x.svg);
    for (const it of done) {
      zip.file(`svg/${it.name}.svg`, it.svg + '\n');
      zip.file(`react/${componentName(it.name)}.tsx`, reactCode(it.name, it.svg));
    }
    zip.file('index.ts', indexTs(done));
    if (fromTabler) {
      const set = await loadTabler().catch(() => null);
      zip.file('LICENSE-tabler.txt', `Some glyphs in this folder come from Tabler Icons (https://tabler.io/icons), used under the MIT licence:\n\n${set?.license ?? 'MIT License. Copyright (c) 2020-2024 Paweł Kuna.'}`);
    }
    downloadBlob('glazed-icons.zip', await zip.generateAsync({ type: 'blob' }));
    toast(`Zip with ${done.length} icon${done.length === 1 ? '' : 's'} downloaded`);
  }

  return (
    <div className="studio glz" onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={(e) => { if (e.currentTarget === e.target) setDragging(false); }} onDrop={onDrop}>
      <div className="studio-stage glz-stage" data-ground={ground} data-dragging={dragging}>
        <div className="studio-ground" aria-hidden="true" />
        <div className="glz-hero" data-pressed={pressed}>
          {big ? <img src={dataUrl(big)} width={176} height={176} alt={item ? `${item.name}, glazed` : ''} /> : <p className="glz-note">Drop an SVG to start</p>}
        </div>
        <div className="glz-sizes" aria-label="Preview at real sizes">
          {PREVIEW_SIZES.map((px) => {
            const s = at(px);
            return (
              <figure key={px}>
                <div style={{ width: 64, height: 64 }}>{s && <img src={dataUrl(s)} width={px} height={px} alt="" />}</div>
                <figcaption>{px}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="studio-side">
        <section className="panel customise" aria-labelledby="src-title">
          <div className="customise-head">
            <h2 id="src-title" className="h3">Your icons</h2>
            {items.length > 1 && <button type="button" className="text-btn" onClick={() => { setItems([]); setSel(0); }}>Clear all</button>}
          </div>
          <Seg kind="tab" label="Add icons" value={tab} onChange={setTab} options={[{ value: 'drop', label: 'Drop files' }, { value: 'paste', label: 'Paste SVG' }, { value: 'pick', label: 'Pick a glyph' }]} />

          <div role="tabpanel">
            {tab === 'drop' && (
              <button type="button" className="glz-drop" data-dragging={dragging} onClick={() => fileInput.current?.click()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" /></svg>
                <span><strong>Drop SVG files</strong> anywhere on this tool, or choose them</span>
                <span className="glz-note">Up to {MAX_FILES} at once. Files stay in your browser.</span>
              </button>
            )}
            <input ref={fileInput} type="file" accept=".svg,image/svg+xml" multiple hidden onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }} />
            {tab === 'paste' && (
              <div className="glz-paste">
                <label htmlFor="glz-paste" className="visually-hidden">SVG markup</label>
                <textarea id="glz-paste" value={paste} onChange={(e) => onPaste(e.target.value)} placeholder={'<svg viewBox="0 0 24 24" …>…</svg>'} spellCheck={false} rows={6} aria-invalid={!!pasteError} aria-describedby="glz-paste-msg" />
                <p id="glz-paste-msg" className="glz-note" data-error={!!pasteError}>{pasteError ?? 'Scripts, event handlers and outside links are stripped before anything renders.'}</p>
              </div>
            )}
            {tab === 'pick' && <GlazeAnyPicker onPick={onPick} />}
          </div>

          {items.length > 0 ? (
            <ul className="glz-tray" aria-label="Icons in this batch">
              {items.map((it, i) => {
                const s = tryGlaze(it.svg, { ...trayOpts, size: 40, name: it.name });
                return (
                  <li key={`${it.from}-${it.name}`} data-on={i === sel}>
                    <button type="button" className="glz-tray-pick" aria-pressed={i === sel} title={it.name} onClick={() => setSel(i)}>
                      {s && <img src={dataUrl(s)} width={40} height={40} alt="" />}
                      <span>{it.name}</span>
                    </button>
                    <button type="button" className="glz-tray-x" aria-label={`Remove ${it.name}`} onClick={() => remove(i)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="glz-note">No icons yet. Drop files, paste markup or pick a glyph.</p>
          )}
        </section>

        <section className="panel customise" aria-labelledby="style-title">
          <div className="customise-head">
            <h2 id="style-title" className="h3">Finish</h2>
            <button type="button" className="text-btn" onClick={() => setOver({})} disabled={!dirty}>Reset</button>
          </div>

          <div className="rim-picker glz-presets" role="radiogroup" aria-label="Preset">
            {PRESETS.map((p) => {
              const s = item && tryGlaze(item.svg, { ...merge(p.name, p.name === 'cream' ? null : hue, p.name === 'cream' ? null : color, {}), size: 40, name: item.name });
              return (
                <button key={p.name} type="button" role="radio" aria-checked={preset === p.name} className="rim-option" onClick={() => { setPreset(p.name); setOver({}); if (p.name === 'cream') { setHue(null); setColor(null); } }}>
                  {s ? <img src={dataUrl(s)} width={40} height={40} alt="" /> : <span style={{ width: 40, height: 40 }} />}
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>

          <div>
            <span className="control-label">Colour</span>
            <HuePicker value={color ? null : hue} allowOwn={false} onChange={(h) => { setHue(h ?? 'blue'); setColor(null); }} custom={color} onCustom={(hex) => setColor(hex)} />
          </div>

          <details className="glz-advanced">
            <summary>Advanced</summary>
            <div className="glz-advanced-body">
              <div className="glz-row">
                <div>
                  <span className="control-label">Glyph colour</span>
                  <Seg label="Glyph colour" value={(val('ink') ?? WHITE) === WHITE ? 'white' : 'ink'} onChange={(v) => set('ink', v === 'white' ? WHITE : INK)} options={[{ value: 'white', label: 'White' }, { value: 'ink', label: 'Ink' }]} />
                </div>
                <label className="glz-check">
                  <input type="checkbox" checked={!!over.keepColors} onChange={(e) => set('keepColors', e.target.checked || undefined)} />
                  Keep the source&rsquo;s own colours
                </label>
              </div>
              <div>
                <span className="control-label" id="glz-rim">Rim</span>
                <div className="glz-chips" role="radiogroup" aria-labelledby="glz-rim">
                  {RIM_STYLES.map((r) => (
                    <button key={r} type="button" role="radio" className="chip" aria-checked={val('rimStyle') === r} onClick={() => setOver((p) => ({ ...p, rimStyle: r as RimStyle, ...(r !== 'none' && (val('rim') ?? 0) === 0 && { rim: DEFAULTS.rim }) }))}>
                      {RIM_LABELS[r]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sliders">
                <Slider label="Corners" value={typeof val('radius') === 'number' ? val('radius')! : 8} min={0} max={16} step={0.5} onChange={(v) => set('radius', v)} format={(v) => (v >= 16 ? 'Circle' : `${v}`)} />
                <Slider label="Glyph" value={val('glyph') ?? DEFAULTS.glyph} min={10} max={26} step={0.5} onChange={(v) => set('glyph', v)} format={(v) => `${Math.round((v / 32) * 100)}%`} />
                <Slider label="Gloss" value={val('gloss') ?? DEFAULTS.gloss} min={0} max={1} step={0.01} onChange={(v) => set('gloss', v)} format={pct} />
                <Slider label="Rim strength" value={val('rimStyle') === 'none' ? 0 : val('rim') ?? DEFAULTS.rim} min={0} max={1} step={0.01} onChange={(v) => setOver((p) => ({ ...p, rim: v, ...(val('rimStyle') === 'none' && v > 0 && { rimStyle: 'glass' as RimStyle }) }))} format={pct} />
                <Slider label="Shadow" value={val('shadow') ?? DEFAULTS.shadow} min={0} max={1} step={0.01} onChange={(v) => set('shadow', v)} format={pct} />
                {item && isStroke(item.svg) && <Slider label="Line weight" value={val('stroke') ?? DEFAULTS.stroke} min={1} max={3} step={0.25} onChange={(v) => set('stroke', v)} format={(v) => `${v}`} />}
              </div>
            </div>
          </details>
        </section>

        <div className="code-card">
          <div className="code-bar">
            <Seg kind="tab" label="Code format" value={codeTab} onChange={setCodeTab} options={[{ value: 'react', label: 'React' }, { value: 'js', label: 'JS' }, { value: 'svg', label: 'SVG' }]} />
            <button type="button" className="code-copy" disabled={!code} onClick={() => copyText(code, `${codeTab === 'react' ? 'React component' : codeTab === 'js' ? 'Code' : 'SVG'} copied`)}>Copy as code</button>
          </div>
          <pre role="tabpanel" tabIndex={0} aria-label="Code"><code>{code || 'Add an icon to see its code.'}</code></pre>
        </div>

        <div className="glz-export">
          <div>
            <span className="control-label">Export size, px</span>
            <Seg label="Export size" value={String(size)} onChange={(v) => setSize(+v)} options={EXPORT_SIZES} />
          </div>
          <div className="actions">
            <button type="button" className="btn btn-primary" disabled={!out} onClick={() => { if (item && out) { downloadBlob(`${item.name}.svg`, new Blob([out + '\n'], { type: 'image/svg+xml' })); toast('SVG downloaded'); } }}>Download SVG</button>
            {[1, 2, 3].map((k) => (
              <button key={k} type="button" className="btn btn-quiet" disabled={!out} onClick={() => downloadPng(k)}>PNG @{k}×</button>
            ))}
          </div>
          <div className="actions">
            <button type="button" className="btn btn-quiet" disabled={!items.length} onClick={downloadZip}>
              Download all as zip <span className="glz-count">{items.length}</span>
            </button>
          </div>
          <p className="glz-note">The zip holds every icon as SVG and as a React component, plus an <code>index.ts</code> that exports each SVG as a string.{fromTabler ? ' It includes the Tabler licence for picked glyphs.' : ''}</p>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { DEFAULTS, label, type Hue, type Icon } from '@/lib/tile';
import { featured, icon } from '@/lib/featured';
import { CONTENTS, HEAD, NEXT, bleedSvg, buildPack, dataUrl, webSvg, type AppIcon } from '@/lib/appicon';
import { copyText, downloadBlob, toast } from '@/lib/client';
import { HuePicker, RadiusPicker } from './Controls';
import { Seg } from './Seg';
import { Slider } from './Slider';
import { Tile } from './Tile';

type Lib = typeof import('@/lib/icons');
const STARTERS = ['rocket', 'sparkles', 'bolt', 'heart', 'leaf', 'flame', 'music', 'camera', 'compass', 'book', 'ghost', 'planet', 'brain', 'wallet', 'coffee', 'orbit', 'marigold', 'kamal'].map(icon);
const MAX_SVG = 200_000;
type Setup = 'html' | 'next';

export function AppIconMaker() {
  const wanted = useSearchParams().get('icon');
  const [lib, setLib] = useState<Lib | null>(null);
  const [q, setQ] = useState('');
  const [own, setOwn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [setup, setSetup] = useState<Setup>('html');
  const [a, setA] = useState<AppIcon>({ source: icon('rocket'), hue: icon('rocket').hue, color: null, scale: 1, gloss: DEFAULTS.gloss, radius: 'soft', app: '', keepColors: false });
  const set = (p: Partial<AppIcon>) => setA((x) => ({ ...x, ...p }));
  const file = useRef<HTMLInputElement>(null);

  // The full set only loads once it is needed: on the first search, or for an icon named in the link.
  const load = async () => {
    if (lib) return lib;
    const m = await import('@/lib/icons');
    setLib(m);
    return m;
  };
  const pick = (ic: Icon) => { setOwn(false); setError(null); set({ source: ic, hue: ic.hue }); };
  useEffect(() => {
    if (!wanted) return;
    const known = featured(wanted);
    if (known) pick(known);
    else load().then((m) => { const ic = m.getIcon(wanted); if (ic) pick(ic); }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wanted]);

  const shown = useMemo(() => (q.trim() && lib ? lib.search(lib.ICONS, q).slice(0, 18) : STARTERS), [q, lib]);

  const readOwn = async (f?: File) => {
    if (!f) return;
    if (!/svg/i.test(f.type) && !/\.svg$/i.test(f.name)) return setError('That is not an SVG. Export your logo as SVG and try again.');
    if (f.size > MAX_SVG) return setError('That file is over 200 KB. Simplify the drawing and try again.');
    const source = { name: f.name.replace(/\.svg$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'logo', svg: await f.text() };
    try { webSvg({ ...a, source }, 64); } catch { return setError('That SVG has no shapes to draw. Outline any text and try again.'); }
    setError(null); setOwn(true); set({ source });
  };

  const art = useMemo(() => ({ tab: dataUrl(webSvg(a, 16)), web: dataUrl(webSvg(a, 128)), full: dataUrl(bleedSvg(a, 256)) }), [a]);
  const name = a.app.trim() || 'My app';
  const code = setup === 'html' ? HEAD : NEXT;

  const download = async () => {
    setBusy(true);
    try {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'app';
      downloadBlob(`${slug}-icons.zip`, await buildPack(a));
      toast('App icons downloaded', 'download');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'The icons could not be made. Try again.');
    } finally { setBusy(false); }
  };

  return (
    <>
      <div className="studio ai">
        <div className="studio-main">
        <div className="ai-stage" aria-label="Preview" role="group">
          <div className="ai-tab">
            <img src={art.tab} width={16} height={16} alt="" />
            <span>{name}</span>
          </div>
          <div className="ai-devices">
            <figure><img className="ai-ios" src={art.full} width={120} height={120} alt="" /><figcaption>iPhone</figcaption></figure>
            <figure><img className="ai-android" src={art.full} width={120} height={120} alt="" /><figcaption>Android</figcaption></figure>
            <figure><img src={art.web} width={120} height={120} alt="" /><figcaption>Web app</figcaption></figure>
          </div>
        </div>
        <div className="ai-get">
          <button type="button" className="btn btn-primary btn-lg" onClick={download} disabled={busy}>{busy ? 'Making your icons…' : 'Download app icons'}</button>
          <p className="ai-note">One zip for web, iOS, macOS and Android.</p>
        </div>
        </div>

        <div className="studio-side">
          <section className="panel customise" aria-label="App icon settings">
            <div className="ai-field">
              <label className="control-label" htmlFor="ai-name">App name</label>
              <input id="ai-name" className="ai-input" value={a.app} onChange={(e) => set({ app: e.target.value })} placeholder="My app" maxLength={45} autoComplete="off" />
            </div>

            <div className="ai-field">
              <span className="control-label">Glyph</span>
              <label className="search">
                <span className="visually-hidden">Search icons</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <input type="search" value={q} onFocus={() => load().catch(() => {})} onChange={(e) => { setQ(e.target.value); load().catch(() => setError('The icon set could not load. Check your connection and type again.')); }} placeholder="Search every icon" autoComplete="off" spellCheck={false} />
              </label>
              <div className="ai-picks" role="group" aria-label="Icons">
                {shown.map((ic) => (
                  <button key={ic.name} type="button" className="ai-pick" aria-pressed={!own && a.source.name === ic.name} aria-label={`${label(ic.name)} icon`} title={ic.name} onClick={() => pick(ic)}><Tile icon={ic} size={36} /></button>
                ))}
                {shown.length === 0 && <p className="ai-note">No icon matches “{q}”. Try another word, or use your own SVG.</p>}
              </div>
              <input ref={file} type="file" accept=".svg,image/svg+xml" hidden onChange={(e) => { readOwn(e.target.files?.[0]); e.target.value = ''; }} />
              <div className="ai-own">
                <button type="button" className="btn btn-quiet btn-sm" onClick={() => file.current?.click()}>Use your own SVG</button>
                {own && <label className="ai-check"><input type="checkbox" checked={a.keepColors} onChange={(e) => set({ keepColors: e.target.checked })} />Keep its colours</label>}
              </div>
              {error && <p className="ai-note" data-error="true" role="alert">{error}</p>}
            </div>

            <div>
              <span className="control-label">Colour</span>
              <HuePicker value={a.color ? null : a.hue} allowOwn={false} onChange={(h) => set({ hue: h as Hue, color: null })} custom={a.color} onCustom={(color) => set({ color })} />
            </div>
            <div className="sliders">
              <Slider label="Glyph size" value={a.scale} min={0.6} max={1.4} step={0.05} onChange={(scale) => set({ scale })} format={(v) => `${Math.round(v * 100)}%`} hint="Platform icons stop growing at the edge of the safe area" />
              <Slider label="Gloss" value={a.gloss} min={0} max={1} step={0.05} onChange={(gloss) => set({ gloss })} format={(v) => `${Math.round(v * 100)}%`} />
            </div>
            <div>
              <span className="control-label">Corners on the web</span>
              <RadiusPicker value={a.radius} onChange={(radius) => set({ radius })} />
              <p className="ai-note">Phones cut their own shape, so those files are full squares.</p>
            </div>
          </section>
        </div>
      </div>

      <section className="section ai-more" aria-labelledby="ai-in">
        <div className="ai-contents">
          <h2 id="ai-in" className="h2">What’s in the zip</h2>
          {CONTENTS.map(([folder, files]) => (
            <div key={folder}>
              <h3 className="h3">{folder}</h3>
              <dl>{files.map(([n, use]) => <div key={n}><dt><code>{n}</code></dt><dd>{use}</dd></div>)}</dl>
            </div>
          ))}
        </div>
        <div>
          <h2 className="h2">Add it to your site</h2>
          <div className="code-card ai-code">
            <div className="code-bar">
              <Seg kind="tab" label="Setup" value={setup} onChange={setSetup} options={[{ value: 'html', label: 'HTML' }, { value: 'next', label: 'Next.js' }]} />
              <button type="button" className="code-copy" onClick={() => copyText(code, 'Copied')}>Copy</button>
            </div>
            <pre role="tabpanel" tabIndex={0} aria-label="Setup code"><code>{code}</code></pre>
          </div>
        </div>
      </section>
    </>
  );
}

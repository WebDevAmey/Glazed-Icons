'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES, ICONS, RADII, getIcon, icon, label, search, toSvg, type Hue, type Radius } from '@/lib/icons';
import { SITE, component } from '@/lib/tile';
import { copyText, downloadBlob, toast } from '@/lib/client';
import { brandIn } from '@/lib/brands';
import { Tile } from './Tile';
import { HuePicker, RadiusPicker } from './Controls';
import { Slider } from './Slider';
import { FINISHES, FINISH_LABELS, FinishPicker, FinishTile, type Finish } from './Finish';
import { useDark } from './ThemeToggle';

const ALL = 'All icons';

/** Each category is introduced by one of its own icons. */
const COVER: Record<string, string> = {
  [ALL]: 'apps', Development: 'code', 'Cloud & Data': 'database', 'AI & Magic': 'sparkles', Security: 'shield-check',
  Communication: 'message-circle', 'Time & Alerts': 'bell', Analytics: 'chart-pie', Media: 'player-play', Files: 'folder',
  Design: 'palette', Navigation: 'compass', Interface: 'settings', Commerce: 'shopping-cart', Nature: 'leaf',
  People: 'user', Devices: 'device-mobile', Everyday: 'coffee', Abstract: 'orbit', Blossom: 'kamal',
};

/** Category list: a highlight slides to the chosen category, and each row carries its own tile. */
function Categories({ items, value, onChange, counts }: { items: string[]; value: string; onChange: (c: string) => void; counts: Record<string, number> }) {
  const list = useRef<HTMLDivElement>(null);
  const [mark, setMark] = useState<{ y: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = list.current?.querySelector<HTMLElement>(`[data-cat="${CSS.escape(value)}"]`);
    if (el) setMark({ y: el.offsetTop, h: el.offsetHeight });
  }, [value]);
  return (
    <div className="cats-list" ref={list} role="radiogroup" aria-label="Category">
      {mark && <span className="cats-mark" aria-hidden="true" style={{ transform: `translateY(${mark.y}px)`, height: mark.h }} />}
      {items.map((c) => {
        const cover = getIcon(COVER[c] ?? '') ?? ICONS.find((i) => i.category === c)!;
        return (
          <button key={c} type="button" role="radio" aria-checked={value === c} data-cat={c} className="cat-item" onClick={() => onChange(c)}>
            <Tile icon={cover} size={22} />
            <span className="cat-label">{c}</span>
            <span className="cat-count">{counts[c]}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Browser() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [cat, setCat] = useState(() => {
    const c = params.get('category');
    return c && CATEGORIES.includes(c) ? c : ALL;
  });
  const [hue, setHue] = useState<Hue | null>(null);
  const [radius, setRadius] = useState<Radius>('soft');
  const [size, setSize] = useState(48);
  const [finish, setFinish] = useState<Finish>('glass');
  const scheme = useDark() ? 'dark' : 'light';
  const [open, setOpen] = useState(true);
  const input = useRef<HTMLInputElement>(null);
  const [picking, setPicking] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  // Remember the look between visits.
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('glazed-browser') || '{}');
      if (s.hue !== undefined) setHue(s.hue);
      if (s.radius) setRadius(s.radius);
      if (s.size) setSize(s.size);
      if (FINISHES.includes(s.finish)) setFinish(s.finish);
      if (s.open === false && innerWidth >= 1024) setOpen(false);
      if (innerWidth < 1024) setOpen(false);
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem('glazed-browser', JSON.stringify({ hue, radius, size, open, finish })); } catch {}
  }, [hue, radius, size, open, finish]);

  // Keep the URL shareable without adding history entries.
  useEffect(() => {
    const u = new URL(location.href);
    q ? u.searchParams.set('q', q) : u.searchParams.delete('q');
    cat !== ALL ? u.searchParams.set('category', cat) : u.searchParams.delete('category');
    history.replaceState(null, '', u);
  }, [q, cat]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !/input|textarea|select/i.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const list = useMemo(() => search(ICONS.filter((i) => cat === ALL || i.category === cat), q), [q, cat]);
  const brand = useMemo(() => brandIn(q), [q]);
  const counts = useMemo(() => ({ [ALL]: ICONS.length, ...Object.fromEntries(CATEGORIES.map((c) => [c, ICONS.filter((i) => i.category === c).length])) }), []);

  const zip = async (icons: typeof list) => {
    const { default: JSZip } = await import('jszip');
    const z = new JSZip();
    icons.forEach((ic) => z.file(`${ic.name}.svg`, toSvg(ic, { size: 64, hue: hue ?? ic.hue, radius, finish })));
    z.file('LICENSE.txt', 'Glazed Icons, MIT License. Glyphs from Tabler Icons (MIT), Copyright (c) 2020-2024 Pawel Kuna.\n');
    downloadBlob('glazed-icons.zip', await z.generateAsync({ type: 'blob' }));
    toast(`Downloaded ${icons.length} ${icons.length === 1 ? 'SVG' : 'SVGs'}`, 'download');
  };

  const main = useRef<HTMLDivElement>(null);
  const pick = (c: string) => {
    setCat(c);
    if (innerWidth < 1024) setOpen(false);
    // The filters scroll with the page, so bring the results back into view.
    requestAnimationFrame(() => {
      const el = main.current;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
    });
  };

  return (
    <div className="explorer" data-open={open}>
      <aside className="sidebar" aria-label="Filters">
        <button type="button" className="sidebar-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="sidebar-panel" aria-label={open ? 'Hide filters' : 'Show filters'}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3" /><path d="M9.5 4.5v15" /></svg>
          <span className="sidebar-toggle-label">Filters</span>
        </button>
        <div className="sidebar-panel" id="sidebar-panel" inert={!open}>
          <div className="sidebar-scroll">
            <p className="sidebar-title">Categories</p>
            <Categories items={[ALL, ...CATEGORIES]} value={cat} onChange={pick} counts={counts} />
            <div className="sidebar-style">
              <p className="sidebar-title">Style</p>
              <div>
                <span className="control-label">Colour</span>
                <HuePicker value={hue} onChange={setHue} />
              </div>
              <div>
                <span className="control-label">Finish <span className="control-value">{FINISH_LABELS[finish]}</span></span>
                <FinishPicker value={finish} onChange={setFinish} scheme={scheme} />
              </div>
              <div>
                <span className="control-label">Corners</span>
                <RadiusPicker value={radius} onChange={setRadius} />
              </div>
              <Slider label="Size" value={size} min={32} max={80} step={4} onChange={setSize} format={(v) => `${v}px`} />
            </div>
          </div>
        </div>
      </aside>

      <div className="explorer-main" ref={main}>
        <div className="explorer-bar">
          <label className="search">
            <span className="visually-hidden">Search icons</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: chart, secure, pink…" autoComplete="off" spellCheck={false} />
            <kbd aria-hidden="true">/</kbd>
          </label>
        </div>
        <div className="grid-meta">
          <span aria-live="polite">{cat === ALL ? '' : `${cat}: `}{list.length} {list.length === 1 ? 'icon' : 'icons'}</span>
          <div className="grid-actions">
            <button type="button" className="text-btn" aria-pressed={picking} onClick={() => setPicking((p) => !p)}>{picking ? 'Done' : picked.length ? `Show ${picked.length} selected` : 'Select several'}</button>
            {list.length > 0 && !picking && <button type="button" className="text-btn" onClick={() => zip(list)}>Download {list.length === ICONS.length ? 'all' : 'these'} as ZIP</button>}
          </div>
        </div>
        {picking && (
          <div className="tray" role="group" aria-label="Selected icons">
            {picked.length === 0 ? (
              <p className="tray-hint">Click icons to add them here. Your selection stays while you search and change category.</p>
            ) : (
              <>
                <ul className="tray-list">
                  {picked.map((n) => (
                    <li key={n}>
                      <button type="button" onClick={() => toggle(n)} aria-label={`Remove ${label(n)}`} title={`Remove ${n}`}><Tile icon={icon(n)} hue={hue ?? undefined} radius={RADII[radius]} size={32} /></button>
                    </li>
                  ))}
                </ul>
                <div className="tray-actions">
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => zip(picked.map(icon))}>Download {picked.length} {picked.length === 1 ? 'SVG' : 'SVGs'}</button>
                  <button type="button" className="btn btn-quiet btn-sm" onClick={() => copyText(`import { ${picked.map(component).join(', ')} } from '${SITE.pkg}/react';`, `React import copied${hue || radius !== 'soft' || finish !== 'glass' ? '. Set this look with props' : ''}`)}>Copy React import</button>
                  <button type="button" className="btn btn-quiet btn-sm" onClick={() => copyText(`${SITE.npx} add ${picked.join(' ')}${hue ? ` --hue ${hue}` : ''}${radius !== 'soft' ? ` --radius ${radius}` : ''}`, finish === 'glass' ? 'Command copied' : 'Command copied. It adds the Glass finish')}>Copy CLI command</button>
                  <button type="button" className="text-btn" onClick={() => setPicked([])}>Clear</button>
                </div>
              </>
            )}
          </div>
        )}
        {brand && (
          <p className="brand-note">
            Brand logos aren’t in this set. Get the {brand.name} logo from <a className="link" href={`https://simpleicons.org/?q=${encodeURIComponent(brand.name)}`} target="_blank" rel="noopener">Simple Icons</a>, then drop it on the <Link className="link" href="/glaze/">glaze page</Link> to turn it into a tile.
          </p>
        )}
        <div key={`${cat}|${q}`} className="icon-grid grid-in" style={{ ['--ts' as string]: `${size}px`, ['--cell' as string]: `${Math.max(104, size + 56)}px` }}>
          {list.map((ic, i) => {
            const tile = finish === 'glass'
              ? <Tile icon={ic} hue={hue ?? undefined} radius={RADII[radius]} size={size} />
              : <FinishTile icon={ic} hue={hue ?? undefined} radius={RADII[radius]} size={size} finish={finish} scheme={scheme} />;
            const style = { ['--i' as string]: Math.min(i, 24) };
            return picking ? (
              <button key={ic.name} type="button" className="cell" aria-pressed={picked.includes(ic.name)} aria-label={`${label(ic.name)} icon`} style={style} onClick={() => toggle(ic.name)}>
                {tile}
                <span aria-hidden="true">{ic.name}</span>
              </button>
            ) : (
              <Link key={ic.name} href={`/icons/${ic.name}/`} prefetch={false} className="cell" aria-label={`${label(ic.name)} icon`} style={style}>
                {tile}
                <span aria-hidden="true">{ic.name}</span>
              </Link>
            );
          })}
          {list.length === 0 && (
            <div className="empty">
              <Tile icon={icon('search')} hue="ink" size={48} />
              <p style={{ margin: 0 }}>No icon matches “{q}”{cat !== ALL ? ` in ${cat}` : ''}.</p>
              <button type="button" className="btn btn-quiet" onClick={() => { setQ(''); setCat(ALL); input.current?.focus(); }}>Clear search</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

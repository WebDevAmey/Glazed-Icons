'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SITE } from '@/lib/tile';
import { brandIn } from '@/lib/brands';
import { Tile } from './Tile';

type Lib = typeof import('@/lib/icons');
/** The icon set is large, so it loads the first time someone reaches for search, not with every page. */
let loading: Promise<Lib> | undefined;
const load = () => (loading ??= import('@/lib/icons').catch((e) => { loading = undefined; throw e; }));

/** ⌘K / Ctrl K quick search. Arrow keys move, Enter opens the icon's page. */
export function SearchPalette() {
  const router = useRouter();
  const dlg = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [mac, setMac] = useState(true);
  const [lib, setLib] = useState<Lib | null>(null);
  const [failed, setFailed] = useState(false);

  const brand = useMemo(() => brandIn(q), [q]);
  const results = useMemo(() => {
    if (!lib) return [];
    const found = lib.search(lib.ICONS, q);
    // For a brand, only icons that carry the word itself: near spellings would pass for the logo.
    const word = brand?.name.toLowerCase();
    return (word ? found.filter((i) => i.tags.includes(word) || i.name.split('-').includes(word)) : found).slice(0, 8);
  }, [lib, q, brand]);

  const open = () => {
    setQ(''); setSel(0); setFailed(false);
    load().then(setLib, () => setFailed(true));
    dlg.current?.showModal();
    requestAnimationFrame(() => input.current?.focus());
  };

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.current?.open ? dlg.current.close() : open(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const go = (name: string) => { dlg.current?.close(); router.push(`/icons/${name}/`); };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[sel]) go(results[sel].name);
      else { dlg.current?.close(); router.push(`/icons/?q=${encodeURIComponent(q)}`); }
    }
  };

  return (
    <>
      <button type="button" className="nav-search" onClick={open} onPointerEnter={() => load().catch(() => {})} aria-label="Search icons" aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span className="nav-search-text">Search</span>
        <kbd aria-hidden="true">{mac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>
      <dialog ref={dlg} className="palette" aria-label="Search icons" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        <div className="palette-in">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={onKey}
            placeholder="Search by name or by what it does"
            aria-label="Search icons"
            aria-controls="palette-list"
            aria-activedescendant={results[sel] ? `pal-${results[sel].name}` : undefined}
            role="combobox"
            aria-expanded="true"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd aria-hidden="true">Esc</kbd>
        </div>
        {results.length ? (
          <ul id="palette-list" role="listbox" aria-label="Matching icons">
            {results.map((ic, i) => (
              <li key={ic.name} role="presentation">
                <a
                  id={`pal-${ic.name}`}
                  role="option"
                  aria-selected={i === sel}
                  href={`/icons/${ic.name}/`}
                  onMouseMove={() => setSel(i)}
                  onClick={(e) => { e.preventDefault(); go(ic.name); }}
                >
                  <Tile icon={ic} size={32} />
                  <strong>{ic.name}</strong>
                  <small>{lib!.matchReason(ic.name, q) ?? ic.category}</small>
                </a>
              </li>
            ))}
          </ul>
        ) : !lib ? (
          <p className="none" role="status">{failed ? 'Search could not load. Check your connection, then close and open it again.' : 'Loading icons…'}</p>
        ) : brand ? null : (
          <p className="none">
            No tile for “{q}” yet.{' '}
            <a href={`https://github.com/WebDevAmey/Glazed-Icons/issues/new?template=icon-request.yml&title=${encodeURIComponent('Icon request: ' + q)}&name=${encodeURIComponent(q)}`} target="_blank" rel="noreferrer">Ask for it</a>
          </p>
        )}
        {lib && brand && (
          <p className="none">
            Brand logos aren’t in this set. Get the {brand.name} logo from <a href={`https://simpleicons.org/?q=${encodeURIComponent(brand.name)}`} target="_blank" rel="noreferrer">Simple Icons</a>, then <a href="/glaze/">glaze it</a>.
          </p>
        )}
        <div className="palette-foot"><span>↑ ↓ to move, Enter to open</span><span>{SITE.count} icons</span></div>
      </dialog>
    </>
  );
}

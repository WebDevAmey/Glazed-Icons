'use client';

import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { loadTabler, sanitize, type TablerSet } from './GlazeAnyLib';

const LIMIT = 120;

/** Searchable grid of Tabler outline glyphs. The set is fetched the first time this mounts. */
export function GlazeAnyPicker({ onPick }: { onPick: (name: string, body: string) => void }) {
  const [set, setSet] = useState<TablerSet | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const dq = useDeferredValue(q.trim().toLowerCase());

  useEffect(() => {
    let live = true;
    loadTabler().then((s) => live && setSet(s)).catch(() => live && setFailed(true));
    return () => { live = false; };
  }, []);

  const names = useMemo(() => Object.keys(set?.glyphs ?? {}), [set]);
  const hits = useMemo(() => {
    if (!dq) return names;
    const words = dq.split(/\s+/);
    return names.filter((n) => words.every((w) => n.includes(w))).sort((a, b) => (a.startsWith(dq) ? 0 : 1) - (b.startsWith(dq) ? 0 : 1) || a.length - b.length);
  }, [names, dq]);

  if (failed) return <p className="glz-note">The glyph library did not load. Check your connection and open this tab again.</p>;
  if (!set) return <p className="glz-note" aria-live="polite">Loading Tabler glyphs…</p>;
  if (!names.length) return <p className="glz-note">This build of the site has no glyph library. Drop or paste an SVG instead.</p>;

  return (
    <div className="glz-picker">
      <label className="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span className="visually-hidden">Search glyphs</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${names.length.toLocaleString()} glyphs: arrow, cloud, user…`} autoComplete="off" spellCheck={false} />
      </label>
      <div className="glz-glyphs" role="list">
        {hits.slice(0, LIMIT).map((n) => (
          <button key={n} type="button" role="listitem" className="glz-glyph" title={n} aria-label={`Add ${n.replace(/-/g, ' ')}`} onClick={() => onPick(n, set.glyphs[n])}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sanitize(set.glyphs[n]) }} />
          </button>
        ))}
      </div>
      <p className="glz-note">
        {hits.length ? `${Math.min(hits.length, LIMIT)} of ${hits.length.toLocaleString()} shown. ` : 'No glyph has that name. '}
        Outline glyphs from <a href="https://tabler.io/icons" target="_blank" rel="noopener">Tabler Icons</a>{set.version ? ` ${set.version}` : ''}, MIT licence.
      </p>
    </div>
  );
}

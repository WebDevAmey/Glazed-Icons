'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ICONS, SITE, search, searchHits, getIcon, label, type Icon } from '@/lib/icons';
import { Tile } from './Tile';

const API = 'https://api.github.com/repos/WebDevAmey/Glazed-Icons/issues?labels=icon-request&state=open&per_page=100';
const FORM = `${SITE.repo}/issues/new?template=icon-request.yml`;
const LIST = `${SITE.repo}/issues?q=is%3Aissue+is%3Aopen+label%3Aicon-request+sort%3Areactions-%2B1-desc`;
const CACHE = 'glazed:requests';
const FRESH_MS = 5 * 60 * 1000;

export interface Request {
  number: number;
  title: string;
  name: string;
  use: string | null;
  url: string;
  votes: number;
  comments: number;
  drawing: boolean;
  created: string;
}

type GhIssue = {
  number: number; title: string; body: string | null; html_url: string; comments: number; created_at: string;
  reactions?: { '+1'?: number }; labels?: ({ name?: string } | string)[]; pull_request?: unknown;
};

type State =
  | { kind: 'loading' }
  | { kind: 'ready'; items: Request[]; at: number }
  | { kind: 'error'; reason: 'rate' | 'offline' | 'http'; reset?: number; status?: number };

/** "Icon request: Kanban board" → "Kanban board"; the form's own name field wins when present. */
function nameOf(title: string, body: string | null) {
  const field = body?.match(/###\s*Icon name\s*\n+([^\n#]+)/i)?.[1]?.trim();
  if (field && field !== '_No response_') return field;
  return title.replace(/^\s*icon request\s*[:\-–]\s*/i, '').trim() || title;
}

function useOf(body: string | null) {
  const v = body?.match(/###\s*What is it for\??\s*\n+([^\n#]+)/i)?.[1]?.trim();
  return v && v !== '_No response_' ? v : null;
}

export function toRequests(issues: GhIssue[]): Request[] {
  return issues
    .filter((i) => !i.pull_request)
    .map((i) => ({
      number: i.number,
      title: i.title,
      name: nameOf(i.title, i.body),
      use: useOf(i.body),
      url: i.html_url,
      votes: i.reactions?.['+1'] ?? 0,
      comments: i.comments,
      drawing: (i.labels ?? []).some((l) => (typeof l === 'string' ? l : l.name) === 'drawing'),
      created: i.created_at,
    }))
    .sort((a, b) => b.votes - a.votes || a.created.localeCompare(b.created));
}

/** The closest tile Glazed already has, so a request is something you can see today. */
function closest(name: string): Icon | null {
  if (!name.trim()) return null;
  // A typo-only match ("oven" → "open-book") is a guess too far; show the neutral tile instead.
  const hit = searchHits(name, 1)[0];
  return hit && hit.why !== 'fuzzy' ? getIcon(hit.name) ?? null : null;
}

function readCache(): { items: Request[]; at: number } | null {
  try {
    const raw = sessionStorage.getItem(CACHE);
    if (!raw) return null;
    const v = JSON.parse(raw);
    return Array.isArray(v.items) && typeof v.at === 'number' ? v : null;
  } catch { return null; }
}

const Search = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
const Up = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 11v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3a4 4 0 0 0 4-4V6a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1-2 2h-7a3 3 0 0 1-3-3" /></svg>
);
const Out = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

function Blank() {
  return (
    <span className="req-blank" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 7v10M7 12h10" /></svg>
    </span>
  );
}

export function RequestBoard() {
  const [q, setQ] = useState('');
  const [state, setState] = useState<State>({ kind: 'loading' });

  const load = useCallback(async (force = false) => {
    const cached = readCache();
    if (!force && cached && Date.now() - cached.at < FRESH_MS) { setState({ kind: 'ready', ...cached }); return; }
    setState({ kind: 'loading' });
    try {
      const res = await fetch(API, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) {
        const left = res.headers.get('x-ratelimit-remaining');
        const reset = Number(res.headers.get('x-ratelimit-reset')) * 1000 || undefined;
        if ((res.status === 403 || res.status === 429) && (left === '0' || res.status === 429)) {
          // Show the last list we had rather than nothing, but say it is old.
          if (cached) { setState({ kind: 'ready', ...cached }); return; }
          setState({ kind: 'error', reason: 'rate', reset });
        } else setState({ kind: 'error', reason: 'http', status: res.status });
        return;
      }
      const items = toRequests(await res.json());
      const at = Date.now();
      try { sessionStorage.setItem(CACHE, JSON.stringify({ items, at })); } catch {}
      setState({ kind: 'ready', items, at });
    } catch {
      if (cached) { setState({ kind: 'ready', ...cached }); return; }
      setState({ kind: 'error', reason: 'offline' });
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const query = q.trim();
  const exact = query ? getIcon(query.toLowerCase().replace(/\s+/g, '-')) : undefined;
  const found = useMemo(() => (query ? search(ICONS, query).slice(0, 6) : []), [query]);
  const items = state.kind === 'ready' ? state.items : [];
  const shown = useMemo(() => {
    if (!query) return items;
    const words = query.toLowerCase().split(/\s+/);
    return items.filter((r) => words.every((w) => `${r.name} ${r.use ?? ''}`.toLowerCase().includes(w)));
  }, [items, query]);
  const ask = `${FORM}&title=${encodeURIComponent(`Icon request: ${query}`)}&name=${encodeURIComponent(query)}`;

  return (
    <div className="req">
      <label className="search req-search">
        <span className="visually-hidden">Search icons and requests</span>
        <Search />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search before you ask: kanban, oven, passkey…" autoComplete="off" spellCheck={false} autoFocus />
      </label>

      {query && (
        <section className="req-found" aria-live="polite" aria-label="Icons Glazed already has">
          {found.length ? (
            <>
              <p className="req-note">
                {exact ? <>Glazed already has <strong>{exact.name}</strong>.</> : <>Already in Glazed, by name or meaning:</>}
              </p>
              <ul className="req-hits">
                {found.map((ic) => (
                  <li key={ic.name}>
                    <Link href={`/icons/${ic.name}/`} className="req-hit" aria-label={`${label(ic.name)} icon`}>
                      <Tile icon={ic} size={32} />
                      <span>{ic.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {!exact && <p className="req-note">None of these? <a className="link" href={ask} target="_blank" rel="noopener">Ask for “{query}”</a></p>}
            </>
          ) : (
            <p className="req-note">No tile for “{query}” yet. <a className="link" href={ask} target="_blank" rel="noopener">Ask for it on GitHub</a></p>
          )}
        </section>
      )}

      <div className="req-bar">
        <h2 className="req-h">Open requests{state.kind === 'ready' && <span className="n">{query ? `${shown.length} of ${items.length}` : items.length}</span>}</h2>
        <div className="req-bar-end">
          {state.kind === 'ready' && <span className="req-meta">Updated {new Date(state.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>}
          <a className="btn btn-primary btn-sm" href={FORM} target="_blank" rel="noopener">Ask for an icon</a>
        </div>
      </div>

      {state.kind === 'loading' && (
        <ul className="req-list" aria-busy="true" aria-label="Loading requests">
          {[0, 1, 2, 3].map((i) => <li key={i} className="req-row req-skel" aria-hidden="true"><span className="req-blank" /><span className="bar" /><span className="bar short" /></li>)}
        </ul>
      )}

      {state.kind === 'error' && (
        <div className="req-empty" role="alert">
          <p className="req-empty-h">
            {state.reason === 'rate' ? 'GitHub is asking us to slow down.' : state.reason === 'offline' ? 'Could not reach GitHub.' : `GitHub answered with an error (${state.status}).`}
          </p>
          <p className="req-note">
            {state.reason === 'rate'
              ? <>Your browser has used its 60 GitHub requests for this hour{state.reset ? <>; it resets at {new Date(state.reset).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</> : null}. The list is still on GitHub.</>
              : state.reason === 'offline' ? 'Check your connection, or read the list on GitHub.' : 'Try again in a moment, or read the list on GitHub.'}
          </p>
          <div className="req-actions">
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => load(true)}>Try again</button>
            <a className="btn btn-quiet btn-sm" href={LIST} target="_blank" rel="noopener">Open on GitHub<Out /></a>
          </div>
        </div>
      )}

      {state.kind === 'ready' && items.length === 0 && (
        <div className="req-empty">
          <p className="req-empty-h">No open requests.</p>
          <p className="req-note">Nobody has asked for anything yet, or the last drop shipped every request. Search above first, then ask.</p>
          <div className="req-actions"><a className="btn btn-quiet btn-sm" href={FORM} target="_blank" rel="noopener">Ask for an icon<Out /></a></div>
        </div>
      )}

      {state.kind === 'ready' && items.length > 0 && shown.length === 0 && (
        <p className="req-note req-none">No open request matches “{query}”.</p>
      )}

      {shown.length > 0 && (
        <ol className="req-list">
          {shown.map((r) => {
            const guess = closest(r.name);
            return (
              <li key={r.number} className="req-row">
                {guess ? <Tile icon={guess} size={36} /> : <Blank />}
                <div className="req-main">
                  <a className="req-title" href={r.url} target="_blank" rel="noopener">{r.name}</a>
                  <span className="req-sub">
                    {r.use && <span className="req-use">{r.use}</span>}
                    <span>#{r.number}</span>
                    {guess && <span>closest today: <Link href={`/icons/${guess.name}/`}>{guess.name}</Link></span>}
                    {r.drawing && <span className="req-tag">drawing</span>}
                  </span>
                </div>
                <span className="req-votes" aria-label={`${r.votes} ${r.votes === 1 ? 'vote' : 'votes'}`}><Up />{r.votes}</span>
                <a className="req-vote" href={r.url} target="_blank" rel="noopener" aria-label={`Vote for ${r.name} on GitHub`}>Vote on GitHub<Out /></a>
              </li>
            );
          })}
        </ol>
      )}

      <p className="req-foot">
        Requests are GitHub issues with the <code>icon-request</code> label, and a vote is a thumbs-up reaction on the issue. We cannot vote for you, so the button opens the issue. The ten most-voted ship in the next drop.
      </p>
    </div>
  );
}

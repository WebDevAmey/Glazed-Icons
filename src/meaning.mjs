// Meaning search: finds a tile by what someone means, not only by what it shows.
//
// Names from other icon sets resolve first. Then three layers, best first: the drawing (name and tags), the job (intent words such as
// "delete" or "pay", from synonyms.json) and the mood ("calm", "urgent", matched by hue).
// Every hit says why it matched, so the search teaches the set as it is used.

const SCORE = { name: 100, prefix: 80, intent: 70, tag: 60, label: 55, category: 40, mood: 30, fuzzy: 20 };

// Words that end in s but are not plurals, where cutting the s would land on another word.
const KEEP = new Set(['news', 'status', 'canvas', 'bus', 'gas', 'lens']);

/** Lower-case singular form: "files" -> "file", "categories" -> "category". */
export function stem(word) {
  const w = String(word).toLowerCase();
  if (KEEP.has(w)) return w;
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

/** True when a and b are at most one insert, delete, swap or change apart. */
function near(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.slice(i + 1) === b.slice(i + 1)) return true; // change
  if (a.slice(i + 1) === b.slice(i)) return true; // delete from a
  if (a.slice(i) === b.slice(i + 1)) return true; // insert into a
  return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); // swap
}

// Words people type around the thing they want: "delete my account", "trash icon".
const FILLER = new Set(['a', 'an', 'the', 'my', 'your', 'of', 'to', 'for', 'and', 'or', 'with', 'icon', 'button']);
/** Component names as people paste them: "ArrowLeftIcon" -> "Arrow Left Icon". */
const split = (q) => String(q).replace(/([a-z\d])([A-Z])/g, '$1 $2');
const words = (q) => String(q).toLowerCase().split(/[\s_\-/,]+/).filter(Boolean);

/**
 * Builds a search function over a list of icons.
 * @param {{ name: string, category: string, hue: string, tags: string[], label?: string }[]} icons
 * @param {{ intents?: Record<string, string[]>, moods?: Record<string, string[]>, aliases?: Record<string, string> }} table
 */
export function makeSearch(icons, table = {}) {
  const intents = new Map(Object.entries(table.intents || {}).map(([k, v]) => [stem(k), v]));
  const moods = new Map(Object.entries(table.moods || {}).map(([k, v]) => [stem(k), new Set(v)]));
  const aliases = table.aliases || {}; // another library's name -> ours
  const order = new Map(icons.map((ic, i) => [ic.name, i]));
  const docs = icons.map((ic) => ({
    ic,
    parts: words(ic.name).map(stem),
    tags: new Set((ic.tags || []).map(stem)),
    label: ic.label ? words(ic.label).map(stem) : [],
    cats: words(ic.category).map(stem),
  }));

  // Every distinct word on any tile, so prefix and typo matching run once per query word, not per icon.
  const vocab = new Set(docs.flatMap((d) => [...d.parts, ...d.tags]));

  /** Everything about one query word that does not depend on the icon being scored. */
  function lookup(w) {
    const rank = (list = []) => new Map(list.map((n, i) => [n, i]).reverse());
    const starts = new Set(), typos = new Set(), typoIntents = new Map();
    if (w.length >= 3) for (const v of vocab) if (v.startsWith(w)) starts.add(v);
    if (w.length >= 4) {
      for (const v of vocab) if (v.length >= 4 && near(v, w)) typos.add(v);
      for (const [k, list] of intents) if (k.length >= 4 && near(k, w)) list.forEach((n, i) => { if (!typoIntents.has(n)) typoIntents.set(n, i); });
    }
    return { w, intent: rank(intents.get(w)), mood: moods.get(w), starts, typos, typoIntents };
  }
  const anyIn = (list, set) => { if (set.size) for (const x of list) if (set.has(x)) return true; return false; };

  function scoreWord(d, q) {
    const ic = d.ic, w = q.w;
    if (ic.name === w || d.parts.length === 1 && d.parts[0] === w) return [SCORE.name, 'name'];
    const intentRank = q.intent.get(ic.name) ?? -1;
    // the first icon listed for an intent is the one people most often mean
    if (intentRank === 0) return [SCORE.intent + 16, 'intent'];
    if (d.parts.includes(w)) return [SCORE.prefix + 5, 'name'];
    if (w.length >= 2 && ic.name.startsWith(w)) return [SCORE.prefix, 'name'];
    if (intentRank > 0) return [SCORE.intent - intentRank, 'intent'];
    if (d.tags.has(w)) return [SCORE.tag, 'tag'];
    if (d.label.includes(w)) return [SCORE.label, 'label'];
    if (anyIn(d.tags, q.starts)) return [SCORE.tag - 10, 'tag'];
    if (d.cats.includes(w)) return [SCORE.category, 'category'];
    if (ic.hue === w) return [SCORE.mood + 5, 'mood'];
    if (q.mood?.has(ic.hue)) return [SCORE.mood, 'mood'];
    if (anyIn(d.parts, q.typos) || anyIn(d.tags, q.typos)) return [SCORE.fuzzy, 'fuzzy'];
    if (q.typoIntents.has(ic.name)) return [SCORE.fuzzy - q.typoIntents.get(ic.name), 'fuzzy'];
    return [0, null];
  }

  /** Ties between name matches: "arrow" means arrow-left before chart-arrows or arrow-up-right. */
  const looseness = (d, w) => (d.ic.name === w || d.ic.name.startsWith(`${w}-`) ? 0 : 10) + d.parts.length;

  /** Scores every icon against the words. `need` is how many words must match. */
  function run(ws, opts, into, need = ws.length) {
    const qs = ws.map(lookup);
    docs.forEach((d, order) => {
      if (opts.category && d.ic.category !== opts.category) return;
      let total = 0, best = 0, why = null, via, matched = 0;
      for (const q of qs) {
        const [s, kind] = scoreWord(d, q);
        if (!s) { if (need === ws.length) return; continue; }
        matched++;
        total += s;
        if (s > best) { best = s; why = kind; via = q.w; }
      }
      if (matched < need) return;
      const prev = into.get(d.ic.name);
      if (!prev || total > prev.score) into.set(d.ic.name, { name: d.ic.name, score: total, why, via, order, loose: why === 'name' ? looseness(d, via) : 0 });
    });
  }

  /**
   * search('delete') -> [{ name: 'trash', score: 86, why: 'intent', via: 'delete' }, ...]
   * Scores add up, best first; ties go to the plainest name, then catalog order. Every word must match; when nothing matches
   * them all, icons matching any word are returned instead of an empty list.
   * "log in" is also tried as "login", so spaced and joined spellings both work.
   * Names from Material Symbols, Heroicons and Lucide resolve too: search('magnifying-glass').
   */
  return function search(query, opts = {}) {
    const raw = words(split(query));
    const key = raw.join('-');
    const all = raw.map(stem);
    const said = all.filter((w) => !FILLER.has(w));
    const ws = said.length ? said : all;
    if (!ws.length) return [];
    const found = new Map();
    run(ws, opts, found);
    if (ws.length > 1) run([stem(raw.join(''))], opts, found);
    if (!found.size && ws.length > 1) run(ws, opts, found, 1);
    // A plain word we already know the meaning of ("remove", "money") keeps that meaning.
    const plain = raw.length === 1 && intents.has(all[0]);
    const twin = !plain && Object.hasOwn(aliases, key) ? order.get(aliases[key]) : undefined;
    if (twin !== undefined && !(opts.category && icons[twin].category !== opts.category)) {
      const top = Math.max(0, ...[...found.values()].map((h) => h.score));
      found.set(aliases[key], { name: aliases[key], score: Math.max(top + 1, SCORE.name), why: 'alias', via: key, order: twin, loose: 0 });
    }
    const hits = [...found.values()].sort((a, b) => b.score - a.score || a.loose - b.loose || a.order - b.order);
    return hits.slice(0, opts.limit ?? 50).map(({ order, loose, ...h }) => h);
  };
}

// Meaning search: finds a tile by what someone means, not only by what it shows.
//
// Three layers, best first: the drawing (name and tags), the job (intent words such as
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

const words = (q) => String(q).toLowerCase().split(/[\s_\-/,]+/).filter(Boolean);

/**
 * Builds a search function over a list of icons.
 * @param {{ name: string, category: string, hue: string, tags: string[], label?: string }[]} icons
 * @param {{ intents?: Record<string, string[]>, moods?: Record<string, string[]> }} table
 */
export function makeSearch(icons, table = {}) {
  const intents = new Map(Object.entries(table.intents || {}).map(([k, v]) => [stem(k), v]));
  const moods = new Map(Object.entries(table.moods || {}).map(([k, v]) => [stem(k), new Set(v)]));
  const docs = icons.map((ic) => ({
    ic,
    parts: words(ic.name).map(stem),
    tags: new Set((ic.tags || []).map(stem)),
    label: ic.label ? words(ic.label).map(stem) : [],
    cats: words(ic.category).map(stem),
  }));

  function scoreWord(d, w) {
    const ic = d.ic;
    if (ic.name === w || d.parts.length === 1 && d.parts[0] === w) return [SCORE.name, 'name'];
    const viaIntent = intents.get(w);
    const intentRank = viaIntent ? viaIntent.indexOf(ic.name) : -1;
    // the first icon listed for an intent is the one people most often mean
    if (intentRank === 0) return [SCORE.intent + 15, 'intent'];
    if (d.parts.includes(w)) return [SCORE.prefix + 5, 'name'];
    if (w.length >= 2 && ic.name.startsWith(w)) return [SCORE.prefix, 'name'];
    if (intentRank > 0) return [SCORE.intent - intentRank, 'intent'];
    if (d.tags.has(w)) return [SCORE.tag, 'tag'];
    if (d.label.includes(w)) return [SCORE.label, 'label'];
    if (w.length >= 3 && [...d.tags].some((t) => t.startsWith(w))) return [SCORE.tag - 10, 'tag'];
    if (d.cats.includes(w)) return [SCORE.category, 'category'];
    if (ic.hue === w) return [SCORE.mood + 5, 'mood'];
    if (moods.get(w)?.has(ic.hue)) return [SCORE.mood, 'mood'];
    if (w.length >= 4) {
      if (d.parts.some((p) => p.length >= 4 && near(p, w)) || [...d.tags].some((t) => t.length >= 4 && near(t, w))) return [SCORE.fuzzy, 'fuzzy'];
      for (const [k, list] of intents) if (k.length >= 4 && near(k, w) && list.includes(ic.name)) return [SCORE.fuzzy - list.indexOf(ic.name), 'fuzzy'];
    }
    return [0, null];
  }

  /**
   * search('delete') -> [{ name: 'trash', score: 85, why: 'intent', via: 'delete' }, ...]
   * Every word must match; scores add up, best first; ties keep catalog order.
   */
  function run(ws, opts, into) {
    docs.forEach((d, order) => {
      if (opts.category && d.ic.category !== opts.category) return;
      let total = 0, best = 0, why = null, via;
      for (const w of ws) {
        const [s, kind] = scoreWord(d, w);
        if (!s) return;
        total += s;
        if (s > best) { best = s; why = kind; via = w; }
      }
      const prev = into.get(d.ic.name);
      if (!prev || total > prev.score) into.set(d.ic.name, { name: d.ic.name, score: total, why, via, order });
    });
  }

  /**
   * search('delete') -> [{ name: 'trash', score: 85, why: 'intent', via: 'delete' }, ...]
   * Every word must match; scores add up, best first; ties keep catalog order.
   * "log in" is also tried as "login", so spaced and joined spellings both work.
   */
  return function search(query, opts = {}) {
    const ws = words(query).map(stem);
    if (!ws.length) return [];
    const found = new Map();
    run(ws, opts, found);
    if (ws.length > 1) run([stem(words(query).join(''))], opts, found);
    const hits = [...found.values()].sort((a, b) => b.score - a.score || a.order - b.order);
    return hits.slice(0, opts.limit ?? 50).map(({ order, ...h }) => h);
  };
}

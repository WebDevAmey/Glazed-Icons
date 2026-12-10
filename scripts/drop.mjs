#!/usr/bin/env node
// Weekly drop: take the most-voted open icon requests and write drops/YYYY-WW.md,
// a checklist for whoever draws this week's icons.
//
//   node scripts/drop.mjs                      # read open requests from GitHub
//   node scripts/drop.mjs --from issues.json   # offline, from a saved API response
//   options: --limit 10  --week 2026-50  --out drops  --repo owner/name
//
// GITHUB_TOKEN is used when set (higher rate limit); it is never required.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = 'WebDevAmey/Glazed-Icons';

/** ISO 8601 week, "YYYY-WW". The week belongs to the year that holds its Thursday. */
export function isoWeek(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  const week = Math.ceil(((d - start) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-${String(week).padStart(2, '0')}`;
}

/** Every drop is a minor release: 0.2.0 → 0.3.0. */
export function nextMinor(version) {
  const [major, minor] = version.split('.').map(Number);
  return `${major}.${minor + 1}.0`;
}

const field = (body, label) => {
  const m = body?.match(new RegExp(`###\\s*${label}\\s*\\n+([^\\n]+)`, 'i'));
  const v = m?.[1]?.trim();
  return v && v !== '_No response_' ? v : null;
};

/** Open icon-request issues (not pull requests), most 👍 first, oldest first on a tie. */
export function topRequests(issues, limit = 10) {
  return issues
    .filter((i) => !i.pull_request && (i.state ?? 'open') === 'open')
    .map((i) => ({
      number: i.number,
      name: field(i.body, 'Icon name') ?? (i.title.replace(/^\s*icon request\s*[:\-–]\s*/i, '').trim() || i.title),
      use: field(i.body, 'What is it for\\??'),
      example: field(i.body, 'Example'),
      votes: i.reactions?.['+1'] ?? 0,
      url: i.html_url,
      created: i.created_at ?? '',
    }))
    .sort((a, b) => b.votes - a.votes || a.created.localeCompare(b.created) || a.number - b.number)
    .slice(0, limit)
    .map(({ created, ...r }) => r);
}

const esc = (s) => String(s).replace(/([\\`*_[\]|<>#])/g, '\\$1');

export function renderDrop(requests, { week, version }) {
  const lines = [
    `# Drop ${week} (target ${version})`,
    '',
    requests.length
      ? `The ${requests.length === 1 ? 'one' : requests.length} most-voted open icon ${requests.length === 1 ? 'request' : 'requests'} this week. Draw each one, add it to\n\`src/catalog.py\`, and tick it off. A vote is a 👍 on the issue.`
      : 'Open icon requests, most-voted first. A vote is a 👍 on the issue.',
    '',
    '## Icons',
    '',
  ];
  if (!requests.length) lines.push('No open requests this week. Nothing to draw.', '');
  for (const r of requests) {
    lines.push(`- [ ] **${esc(r.name)}** · ${r.votes} ${r.votes === 1 ? 'vote' : 'votes'} · [#${r.number}](${r.url})`);
    if (r.use) lines.push(`  - for: ${esc(r.use)}`);
    if (r.example) lines.push(`  - example: <${r.example}>`);
  }
  if (requests.length) lines.push('');
  lines.push(
    '## Release',
    '',
    `- [ ] \`npm run icons:extract && npm test\` pass and \`git diff --stat svg/\` shows only new files`,
    `- [ ] \`CHANGELOG.md\` has a \`${version}\` entry listing every icon added by name`,
    `- [ ] bump to \`${version}\`, publish, then close each shipped issue with a comment naming \`${version}\``,
    '',
  );
  return lines.join('\n');
}

async function fetchIssues(repo) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'glaze-icons-drop' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const all = [];
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(`https://api.github.com/repos/${repo}/issues?labels=icon-request&state=open&per_page=100&page=${page}`, { headers });
    if (!res.ok) {
      const hint = res.headers.get('x-ratelimit-remaining') === '0' ? ' (rate limited; set GITHUB_TOKEN or use --from)' : '';
      throw new Error(`GitHub answered ${res.status}${hint}`);
    }
    const batch = await res.json();
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all;
}

function args(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    out[a.slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
  }
  return out;
}

async function main() {
  const opt = args(process.argv.slice(2));
  const week = typeof opt.week === 'string' ? opt.week : isoWeek();
  if (!/^\d{4}-\d{2}$/.test(week)) throw new Error(`--week must look like 2026-50, got ${week}`);
  const limit = Number(opt.limit) || 10;
  const issues = typeof opt.from === 'string'
    ? JSON.parse(fs.readFileSync(opt.from, 'utf8'))
    : await fetchIssues(typeof opt.repo === 'string' ? opt.repo : REPO);
  if (!Array.isArray(issues)) throw new Error('expected a JSON array of GitHub issues');
  const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const requests = topRequests(issues, limit);
  const dir = path.resolve(typeof opt.out === 'string' ? opt.out : path.join(root, 'drops'));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${week}.md`);
  fs.writeFileSync(file, renderDrop(requests, { week, version: nextMinor(version) }));
  const rel = path.relative(process.cwd(), file);
  console.log(`wrote ${rel.startsWith('..') ? file : rel} with ${requests.length} ${requests.length === 1 ? 'request' : 'requests'}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(`drop: ${e.message}`); process.exit(1); });
}

import kitData from './generated/kits.json';
import labels from './generated/labels.json';
import { DEFAULTS, RADII, component, toSvg, SITE, type Icon } from './tile';
import { icon } from './featured';
import { presetOpts, type Preset } from './presets';

export interface Kit { id: string; name: string; description: string; icons: string[] }
export type KitLayout = 'grid' | 'dock' | 'steps' | 'list' | 'shelf' | 'empty';

/** The kits as the package ships them, in the order the page shows them. */
const ORDER = ['feature-grid', 'launcher', 'onboarding', 'settings', 'commerce', 'empty-states'];
const all = kitData as Kit[];
export const KITS = [...ORDER.flatMap((id) => all.filter((k) => k.id === id)), ...all.filter((k) => !ORDER.includes(k.id))];

/** How each kit is laid out on the page, and the tile size it is drawn at. */
export const LAYOUT: Record<string, { layout: KitLayout; size: number }> = {
  'feature-grid': { layout: 'grid', size: 40 },
  launcher: { layout: 'dock', size: 56 },
  onboarding: { layout: 'steps', size: 48 },
  settings: { layout: 'list', size: 28 },
  commerce: { layout: 'shelf', size: 44 },
  'empty-states': { layout: 'empty', size: 96 },
};
export const layoutOf = (k: Kit) => LAYOUT[k.id] ?? { layout: 'grid' as KitLayout, size: 40 };

/**
 * Demo copy for the page only: what each tile says in this kit's layout.
 * The package's kits are just names; the reviewed label is the fallback.
 */
const COPY: Record<string, Record<string, [string, string?]>> = {
  'feature-grid': {
    bolt: ['Instant', 'Pages load before you finish the click.'],
    'shield-lock': ['Private', 'Your data is encrypted at rest and in transit.'],
    refresh: ['Always in sync', 'Every device sees the same thing, live.'],
    'chart-bar': ['Insights', 'See what changed this week at a glance.'],
    users: ['Built for teams', 'Invite people and share by link.'],
    'message-chatbot': ['Assistant', 'Ask a question, get a straight answer.'],
    cloud: ['Cloud backup', 'Nothing is lost when a laptop is.'],
    api: ['API', 'Everything in the app, from your own code.'],
    sparkles: ['Smart defaults', 'Good settings before you touch a thing.'],
  },
  launcher: { 'chart-line': ['Stocks'], 'file-text': ['Notes'], messages: ['Messages'], book: ['Books'] },
  onboarding: {
    'user-plus': ['Create your account', 'An email address is all it takes.'],
    plug: ['Connect your tools', 'Bring in calendars, files and chat.'],
    adjustments: ['Make it yours', 'Pick a theme and what you want to hear about.'],
    rocket: ['You are ready', 'Start your first project.'],
  },
  settings: { lock: ['Privacy'], 'shield-check': ['Security'], wifi: ['Wi-Fi'], 'device-mobile': ['Devices'], 'credit-card': ['Billing'] },
  commerce: { tag: ['Prices'], 'shopping-cart': ['Cart'], 'credit-card': ['Checkout'] },
  'empty-states': {
    search: ['No results', 'Try a shorter word or check the spelling.'],
    inbox: ['Inbox zero', 'Nothing new. Enjoy the quiet.'],
    'circle-check': ['All done', 'Every task on the list is finished.'],
    cloud: ['You are offline', 'Changes will sync when you reconnect.'],
    'alert-triangle': ['Something went wrong', 'Reload the page to try again.'],
    'cloud-upload': ['Nothing uploaded yet', 'Drop files here to add them.'],
  },
};
export const labelFor = (name: string) => (labels as Record<string, string>)[name] ?? name.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
export const copyFor = (kitId: string, name: string): [string, string?] => COPY[kitId]?.[name] ?? [labelFor(name)];

/** The preset as options that differ from the package defaults, for code snippets. */
export function finishOf(p: Preset): [string, string | number][] {
  const o = p.opts;
  const out: [string, string | number][] = [];
  if (o.radius !== RADII.soft) out.push(['radius', o.radius]);
  if (o.gloss !== DEFAULTS.gloss) out.push(['gloss', o.gloss]);
  if (o.rimStyle !== 'glass') out.push(['rimStyle', o.rimStyle]);
  if (o.rim !== DEFAULTS.rim && o.rimStyle !== 'none') out.push(['rim', o.rim]);
  if (o.shadow !== DEFAULTS.shadow) out.push(['shadow', o.shadow]);
  if (o.ink) out.push(['ink', o.ink]);
  return out;
}

const val = (v: string | number) => (typeof v === 'number' ? String(v) : `'${v}'`);

export function kitSnippets(k: Kit, p: Preset) {
  const { size } = layoutOf(k);
  const fin = finishOf(p);
  const finObj = fin.length ? `{ ${fin.map(([a, b]) => `${a}: ${val(b)}`).join(', ')} }` : '{}';
  const names = k.icons.map(component);
  const react = `import { ${names.join(', ')} } from '${SITE.pkg}/react';\n\n`
    + (fin.length ? `const finish = ${finObj};\n\n` : '')
    + names.map((c, i) => `<${c} size={${size}}${fin.length ? ' {...finish}' : ''} title="${copyFor(k.id, k.icons[i])[0]}" />`).join('\n');
  const js = `import { glaze } from '${SITE.pkg}';\nimport { kit } from '${SITE.pkg}/kits';\n\n`
    + `const tiles = kit('${k.id}').icons.map((name) =>\n  glaze(name, { size: ${size}${fin.length ? ', ' + fin.map(([a, b]) => `${a}: ${val(b)}`).join(', ') : ''} })\n);`;
  const cli = `${SITE.npx} add ${k.icons.join(' ')}`;
  return { react, js, cli };
}
export type KitSnippetKind = keyof ReturnType<typeof kitSnippets>;
export const KIT_SNIPPET_LABELS: Record<KitSnippetKind, string> = { react: 'React', js: 'JS', cli: 'CLI' };

/** One standalone SVG per icon, in the preset, at the kit's size (at least 64 for a usable file). */
export function kitSvgs(k: Kit, p: Preset): { name: string; svg: string }[] {
  const size = Math.max(64, layoutOf(k).size);
  return k.icons.map((n) => {
    const ic: Icon = icon(n);
    return { name: `${n}.svg`, svg: toSvg(ic, { ...presetOpts(p, ic), size }) + '\n' };
  });
}

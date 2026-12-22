import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { HUES, HUE_NAMES, ICONS, SITE, aliases, icon, search, toSvg, type Icon, type RimStyle } from '@/lib/icons';
import { FINISHES, FINISH_LABELS, FINISH_USE, FinishTile } from '@/components/Finish';
import { KITS, labelFor } from '@/lib/kits';
// The real library modules, copied in by scripts/sync.mjs, so every example below is rendered by the code it shows.
import { makeTheme } from '@/lib/generated/theme.mjs';
import { defineIcon, glazeSource } from '@/lib/generated/glaze-any.mjs';

export const metadata: Metadata = {
  title: 'Docs',
  description: `Install ${SITE.name}, search by meaning, set options, theme from one colour, glaze any SVG, and use it in React, Vue, Svelte, plain HTML or from the CLI.`,
  alternates: { canonical: '/docs/' },
};

const SECTIONS = [
  ['get-started', 'Get started'],
  ['search', 'Search'],
  ['options', 'Options'],
  ['customise', 'Make it yours'],
  ['optical', 'Optical sizes and labels'],
  ['finishes', 'Finishes'],
  ['themes', 'Themes'],
  ['glaze', 'Glaze any icon'],
  ['frameworks', 'Frameworks'],
  ['cli', 'CLI'],
  ['app-icons', 'App icons'],
  ['kits', 'Kits'],
  ['licence', 'Licence'],
] as const;

const P = SITE.pkg;
const SAMPLES = ['rocket', 'bell'];

/** A snippet and what it renders, side by side. `out` is built at export time by the same code. */
function Example({ code, children, caption }: { code: string; children: ReactNode; caption: string }) {
  return (
    <figure className="doc-example">
      <pre><code>{code}</code></pre>
      <div className="doc-out">
        <div className="doc-tiles">{children}</div>
        <figcaption>{caption}</figcaption>
      </div>
    </figure>
  );
}
const Svg = ({ svg, label }: { svg: string; label?: string }) => (
  <span className="doc-tile">
    <span className="doc-svg" dangerouslySetInnerHTML={{ __html: svg }} />
    {label && <span className="doc-label">{label}</span>}
  </span>
);

// Live results, computed when the site is built.
const found = search(ICONS, 'delete').slice(0, 3);
const money = search(ICONS, 'money').slice(0, 3);
const brand = makeTheme(ICONS, '#0ea5e9');
const themed = ['settings', 'rocket', 'chart-pie', 'bell'];
const OWN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>';
const ACME = defineIcon('acme', '<svg viewBox="0 0 24 24"><path d="M12 3 21.5 20h-6L12 13.5 8.5 20h-6z"/></svg>', { hue: 'teal' }) as unknown as Icon;
const settingsKit = KITS.find((k) => k.id === 'settings')!;

export default function Docs() {
  return (
    <div className="container">
      <div className="page-head">
        <h1 className="display">Docs</h1>
        <p className="lede">Everything you need to put a Glazed icon on screen. Each example below is drawn by the code next to it.</p>
      </div>
      <div className="docs">
        <nav className="docs-nav" aria-label="On this page">
          {SECTIONS.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        </nav>
        <article className="prose">
          <h2 id="get-started">Get started</h2>
          <pre><code>{SITE.install}</code></pre>
          <p>{SITE.onNpm ? '' : <>This installs from GitHub while the package waits for its first npm release. You import it as <code>{P}</code>. </>}pnpm, yarn and bun work the same way. React is an optional peer dependency, so the core package works without it.</p>
          <Example caption="glaze() returns an SVG string" code={`import { glaze } from '${P}';

el.innerHTML = glaze('rocket', { size: 48 });`}>
            <Svg svg={toSvg(icon('rocket'), { size: 48 })} />
          </Example>
          <p>There are {SITE.count} icons. Browse them all on the <Link className="link" href="/icons/">icons page</Link>; every icon page has sliders for each option and writes the code for you.</p>

          <p><strong>Without installing.</strong> Link to a hosted file, or copy the tile into a shadcn project as a component you own.</p>
          <pre><code>{`<img src="${SITE.cdn}/rocket.svg" width="40" height="40" alt="">

npx shadcn@latest add ${SITE.url}/r/rocket.json`}</code></pre>
          <p><strong>Coding with an AI agent?</strong> Point it at <a className="link" href="/llms.txt">llms.txt</a>. It has the import rules and links to <a className="link" href="/icons.txt">every icon name</a>, so the agent doesn&apos;t guess.</p>

          <h2 id="search">Search</h2>
          <p>People look for what an icon does, not what it shows. <code>search()</code> matches names, tags, intent words and moods, and says why each result matched.</p>
          <Example caption="The top three results, live" code={`import { search } from '${P}';

search('delete'); // ${found.map((i) => i.name).join(', ')}, …
search('money');  // ${money.map((i) => i.name).join(', ')}, …`}>
            {found.map((i) => <Svg key={i.name} svg={toSvg(i, { size: 40 })} label={i.name} />)}
          </Example>
          <p>The ⌘K search on this site uses the same function.</p>

          <p><strong>Coming from another set?</strong> Search, the CLI and <code>resolveName()</code> know {Object.keys(aliases).length.toLocaleString('en')} names from Material Symbols, Heroicons and Lucide.</p>
          <pre><code>{`import { resolveName } from '${P}';

resolveName('magnifying-glass'); // 'search'`}</code></pre>

          <h2 id="options">Options</h2>
          <p>Every option works as a React prop, a <code>glaze()</code> option and a web component attribute.</p>
          <Example caption="Pink, round, a gold rim" code={`<SparklesIcon size={48} hue="pink" radius="round" rimStyle="gold" rim={1} />

glaze('sparkles', { size: 48, hue: 'pink', radius: 'round', rimStyle: 'gold', rim: 1 });`}>
            <Svg svg={toSvg(icon('sparkles'), { size: 48, hue: 'pink', radius: 'round', rimStyle: 'gold', rim: 1 })} />
          </Example>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Option</th><th>Values</th><th>Default</th></tr></thead>
              <tbody>
                <tr><td><code>size</code></td><td>number, in px</td><td>32</td></tr>
                <tr><td><code>hue</code></td><td>one of the {HUE_NAMES.length} hues</td><td>the icon&apos;s own</td></tr>
                <tr><td><code>color</code></td><td>any hex; light and dark shades are derived</td><td>none</td></tr>
                <tr><td><code>ink</code></td><td>glyph colour as a hex</td><td>white; near-black for Abstract; Blossom paints its own</td></tr>
                <tr><td><code>colors</code></td><td>Blossom only: new glyph colours, by slot or by hex</td><td>the flower&apos;s own</td></tr>
                <tr><td><code>radius</code></td><td><code>sharp</code>, <code>soft</code>, <code>round</code>, <code>circle</code> or 0 to 16</td><td><code>soft</code> (8)</td></tr>
                <tr><td><code>glyph</code></td><td>glyph size on the 32 grid, 8 to 26</td><td>17; 20 for Abstract</td></tr>
                <tr><td><code>gloss</code></td><td>top light, 0 to 1</td><td>0.6</td></tr>
                <tr><td><code>rim</code></td><td>how strong the rim is, 0 to 1</td><td>0.7</td></tr>
                <tr><td><code>rimStyle</code></td><td><code>glass</code>, <code>hairline</code>, <code>double</code>, <code>bevel</code>, <code>pressed</code>, <code>chrome</code>, <code>gold</code>, <code>tint</code> or <code>none</code></td><td>glass</td></tr>
                <tr><td><code>shadow</code></td><td>glyph shadow, 0 to 1</td><td>0.6; 0 for dark ink</td></tr>
                <tr><td><code>stroke</code></td><td>line weight for outline glyphs, 1 to 3</td><td>2</td></tr>
                <tr><td><code>finish</code></td><td>the material: <code>glass</code>, <code>flat</code>, <code>outline</code>, <code>duotone</code> or <code>bare</code></td><td>glass</td></tr>
                <tr><td><code>scheme</code></td><td><code>light</code>, <code>dark</code> or <code>auto</code>; dark lifts outline, duotone and bare to lighter shades</td><td>light</td></tr>
                <tr><td><code>cssVars</code></td><td>read colours from CSS custom properties, see <a className="link" href="#customise">Make it yours</a></td><td>off</td></tr>
                <tr><td><code>optical</code></td><td>redraw small tiles to stay crisp</td><td>true</td></tr>
                <tr><td><code>title</code></td><td>the accessible name</td><td>none, so the icon is decorative</td></tr>
              </tbody>
            </table>
          </div>
          <p>Hues: {HUE_NAMES.join(', ')}. All but cream come from the Tailwind palette. Any other React prop, such as <code>className</code> or <code>onClick</code>, passes to the wrapping <code>span</code>.</p>

          <h2 id="customise">Make it yours</h2>
          <p><strong>One look for the whole app.</strong> Call <code>configure()</code> once, before the first render. An option on a single tile still wins.</p>
          <Example caption="Every tile round with a gold rim, plus a hue of your own" code={`import { configure } from '${P}';

configure({ radius: 'round', rimStyle: 'gold', hues: { brand: '#0f766e' } });

<RocketIcon size={48} />
<BellIcon size={48} />
<HeartIcon size={48} hue="brand" />`}>
            <Svg svg={toSvg(icon('rocket'), { size: 48, radius: 'round', rimStyle: 'gold' })} />
            <Svg svg={toSvg(icon('bell'), { size: 48, radius: 'round', rimStyle: 'gold' })} />
            <Svg svg={toSvg(icon('heart'), { size: 48, radius: 'round', rimStyle: 'gold', color: '#0f766e' })} />
          </Example>
          <p>In Next.js, call it from a module that both the root layout and your client components import. A server shares the look between requests, so use it for your brand, not for a user&apos;s choice.</p>
          <p><strong>Restyle from CSS.</strong> With <code>cssVars</code>, a tile reads <code>--glaze-from</code>, <code>--glaze-to</code>, <code>--glaze-base</code>, <code>--glaze-ink</code>, <code>--glaze-gloss</code> and <code>--glaze-rim</code>. A hover, a dark theme or a Tailwind class can repaint it with no JavaScript.</p>
          <Example caption="Hover the tile" code={`<RocketIcon size={48} cssVars className="tile" />

.tile:hover { --glaze-from: #f472b6; --glaze-to: #db2777; }`}>
            <span className="css-vars-demo"><Svg svg={toSvg(icon('rocket'), { size: 48, cssVars: true })} /></span>
          </Example>
          <p><strong>Your own glyphs as components.</strong> <code>defineIcon()</code> turns any SVG into an icon that takes every option.</p>
          <Example caption="A custom mark, in glass and flat" code={`import { defineIcon } from '${P}/tile';
import { createIcon } from '${P}/react';

const AcmeIcon = createIcon(defineIcon('acme', logoSvg, { hue: 'teal' }));

<AcmeIcon size={48} />
<AcmeIcon size={48} finish="flat" hue="ink" />`}>
            <Svg svg={toSvg(ACME, { size: 48 })} />
            <Svg svg={toSvg(ACME, { size: 48, finish: 'flat', hue: 'ink' })} />
          </Example>
          <p>Vue and Solid export <code>createIcon</code> too. Svelte has <code>{'<GlazeTile {icon} />'}</code>, Angular has <code>glaze-custom-icon-ng</code>.</p>

          <h2 id="optical">Optical sizes and labels</h2>
          <p>Below 28 px a tile redraws itself, the way type has optical sizes: less gloss, a lighter rim, no glyph shadow, a bigger glyph and a firmer line. Options you set yourself are never changed, and <code>optical: false</code> turns it off.</p>
          <Example caption="16, 20, 28 and 48 px, each drawn for its size" code={`glaze('bell', { size: 16 });
glaze('bell', { size: 20 });
glaze('bell', { size: 28 });
glaze('bell', { size: 48 });`}>
            {[16, 20, 28, 48].map((s) => <Svg key={s} svg={toSvg(icon('bell'), { size: s })} label={`${s}px`} />)}
          </Example>
          <p>Almost no icon is understood without a word next to it, so every icon carries a recommended visible label.</p>
          <Example caption="The label each icon recommends" code={`import { labelFor } from '${P}';

labelFor('trash');    // '${labelFor('trash')}'
labelFor('circle-x'); // '${labelFor('circle-x')}'
labelFor('bell');     // '${labelFor('bell')}'`}>
            {['trash', 'circle-x', 'bell'].map((n) => <Svg key={n} svg={toSvg(icon(n), { size: 36 })} label={labelFor(n)} />)}
          </Example>

          <h2 id="finishes">Finishes</h2>
          <p>One name, five materials. <code>finish</code> swaps the tile and keeps the drawing, so a feature grid can use the glossy tile while a dense toolbar uses a quieter version of the same icon. Small sizes still get the optical adjustments.</p>
          <pre><code>{`<RocketIcon size={24} finish="outline" />
glaze('rocket', { size: 16, finish: 'duotone', scheme: 'dark' })`}</code></pre>
          <p>On a dark ground pass <code>scheme: &apos;dark&apos;</code>: outline, duotone and bare step up to lighter shades so they keep their contrast. React components also take <code>scheme=&quot;auto&quot;</code>, which follows the system setting.</p>
          <div className="table-scroll"><table className="finish-table">
            <thead><tr><th>Finish</th><th>16 px</th><th>24 px</th><th>40 px</th></tr></thead>
            <tbody>
              {FINISHES.map((f) => (
                <tr key={f}>
                  <td><span className="finish-name">{FINISH_LABELS[f]}</span><span className="finish-use">{FINISH_USE[f]}</span></td>
                  {[16, 24, 40].map((px) => (
                    <td key={px}>
                      <span className="finish-sizes">
                        {SAMPLES.map((n) => (f === 'glass'
                          // glass ignores scheme; one copy keeps its gradient ids unique on the page
                          ? <FinishTile key={n} icon={icon(n)} finish={f} size={px} />
                          : (['light', 'dark'] as const).map((scheme) => (
                            <span key={n + scheme} className={`on-${scheme}`}><FinishTile icon={icon(n)} finish={f} size={px} scheme={scheme} /></span>
                          ))))}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table></div>

          <h2 id="themes">Themes</h2>
          <p>Pick one colour and get the whole set. Primary actions take the brand colour; everything else gets neighbours at the same lightness, so the set stays colourful but reads as yours. Light brands get dark ink.</p>
          <Example caption="theme('#0ea5e9'), live" code={`import { theme, glaze } from '${P}';

const t = theme('#0ea5e9');
glaze('settings', { ...t.options });
glaze('rocket', { ...t.options, color: t.colorFor('rocket') });
t.css;    // :root { --glaze-brand: …; --glaze-ink: … }
t.tokens; // W3C design tokens`}>
            {themed.map((n) => <Svg key={n} svg={toSvg(icon(n), { ...brand.options, rimStyle: brand.options.rimStyle as RimStyle, color: brand.colorFor(n), size: 40 })} />)}
          </Example>

          <h2 id="glaze">Glaze any icon</h2>
          <p>Give <code>glazeSvg()</code> any SVG string, your own drawing, a Figma export or a glyph from another set, and get a Glazed tile back with every option above. Stroke icons stay stroked, any viewBox is scaled to fit, and scripts, event handlers and outside links are removed.</p>
          <Example caption="A plain SVG in, a tile out" code={`import { glazeSvg } from '${P}';

glazeSvg(mySvg, { hue: 'teal', size: 48 });`}>
            <Svg svg={OWN_SVG.replace('<svg ', '<svg width="36" height="36" class="doc-raw" ')} label="before" />
            <Svg svg={glazeSource(OWN_SVG, HUES, { hue: 'teal', size: 48 })} label="after" />
          </Example>
          <p>Or paste one on the <Link className="link" href="/glaze/">glaze page</Link>.</p>

          <h2 id="frameworks">Frameworks</h2>
          <p><strong>React.</strong> Every icon is a named export ending in <code>Icon</code>, and your bundler keeps only the ones you import.</p>
          <Example caption="Two React icons" code={`import { RocketIcon, SparklesIcon } from '${P}/react';

<RocketIcon size={40} />
<SparklesIcon size={40} hue="pink" title="New" />`}>
            <Svg svg={toSvg(icon('rocket'), { size: 40 })} />
            <Svg svg={toSvg(icon('sparkles'), { size: 40, hue: 'pink' })} />
          </Example>
          <p><strong>Bundle size.</strong> One React icon adds about 4 KB gzipped, and tiles render in server components with no client JavaScript. <code>glaze(&apos;rocket&apos;)</code> takes any name at run time, so it has to ship the whole set. In the browser, import the icon instead:</p>
          <pre><code>{`import rocket from '${P}/icons/rocket';
import { tile } from '${P}/tile';

el.innerHTML = tile(rocket, { size: 40 });`}</code></pre>
          <p><strong>A name you only know at run time.</strong> <code>DynamicIcon</code> loads one icon when it is needed, for names that come from a database or a CMS.</p>
          <pre><code>{`import { DynamicIcon } from '${P}/react';

<DynamicIcon name={item.icon} size={40} fallback={<span />} />`}</code></pre>
          <p><strong>Email.</strong> Gmail and Outlook drop inline SVG. Use a PNG: every icon page has a PNG download.</p>
          <p><strong>Web component.</strong> Works in plain HTML, Vue, Svelte, Angular, Solid and React 19.</p>
          <Example caption="<glaze-icon> with a gold rim" code={`<script type="module">import '${P}/element';</script>
<glaze-icon name="rocket" size="40" hue="pink" rim-style="gold"></glaze-icon>`}>
            <Svg svg={toSvg(icon('rocket'), { size: 40, hue: 'pink', rimStyle: 'gold' })} />
          </Example>
          <p><strong>SVG files.</strong> Every icon ships as <code>svg/&lt;name&gt;.svg</code> in its own colour, for an <code>img</code> tag, a CSS background, Figma or slides.</p>
          <pre><code>{`<img src="/node_modules/${P}/svg/cloud.svg" width="40" height="40" alt="">`}</code></pre>
          <p><strong>Tailwind.</strong> The tile is plain Tailwind, so you can wrap any glyph from any set. Every icon page has a Tailwind tab with the exact classes.</p>
          <p><strong>Accessibility.</strong> Without a <code>title</code>, an icon is hidden from screen readers, which is right when a text label sits next to it. Give a <code>title</code> when the icon stands alone.</p>

          <h2 id="cli">CLI</h2>
          <p>Copy single icons into your project as files you own: no import from {P}, nothing to keep in sync, edit them freely. Formats: <code>--svg</code> (default), <code>--react</code>, <code>--vue</code>, <code>--svelte</code>, <code>--html</code>.</p>
          <Example caption="What add rocket --hue pink writes" code={`${SITE.npx} add rocket sparkles --react --out src/icons
${SITE.npx} add rocket --hue pink
${SITE.npx} list delete`}>
            <Svg svg={toSvg(icon('rocket'), { size: 40, hue: 'pink' })} label="rocket.svg" />
          </Example>

          <p>A name from another set works too: <code>add magnifying-glass</code> gives you <code>search</code>. To pick icons by eye, choose Select several on the <Link className="link" href="/icons/">icons page</Link> and copy the command.</p>

          <h2 id="app-icons">App icons</h2>
          <p>The <Link className="link" href="/app-icon/">app icon maker</Link> turns a tile or your own logo into a favicon, an Apple touch icon, maskable web app icons, an App Store icon and Android adaptive icons, in one zip.</p>

          <h2 id="kits">Kits</h2>
          <p>Kits are named sets of icons for one kind of screen: {KITS.map((k) => k.name.toLowerCase()).join(', ')}. See them in every finish on the <Link className="link" href="/kits/">kits page</Link>.</p>
          <Example caption={`The ${settingsKit.name.toLowerCase()} kit`} code={`import { kit } from '${P}/kits';
import { glaze } from '${P}';

kit('settings').icons.map((name) => glaze(name, { size: 28 }));`}>
            {settingsKit.icons.slice(0, 6).map((n) => <Svg key={n} svg={toSvg(icon(n), { size: 28 })} />)}
          </Example>

          <h2 id="licence">Licence</h2>
          <p>Free for commercial use. No sign-up, no watermark, no paywall. MIT, the same as the Tabler glyphs it draws on.</p>
          <p>Missing an icon? Each one is a line in <code>src/catalog.py</code>; add it and open a pull request on <a className="link" href={SITE.repo} target="_blank" rel="noopener">GitHub</a>.</p>
        </article>
      </div>
    </div>
  );
}

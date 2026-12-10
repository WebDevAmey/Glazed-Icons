import type { Metadata } from 'next';
import Link from 'next/link';
import { HUE_NAMES, SITE, icon } from '@/lib/icons';
import { FINISHES, FINISH_LABELS, FINISH_USE, FinishTile } from '@/components/Finish';

export const metadata: Metadata = {
  title: 'Docs',
  description: `Install ${SITE.name} and use it in React, plain JavaScript, HTML or Tailwind. Props, options, colours and corners.`,
  alternates: { canonical: '/docs/' },
};

const SECTIONS = [
  ['install', 'Install'],
  ['react', 'React'],
  ['javascript', 'JavaScript'],
  ['svg', 'SVG files'],
  ['tailwind', 'Tailwind'],
  ['colours', 'Colours and corners'],
  ['finishes', 'Finishes'],
  ['accessibility', 'Accessibility'],
  ['contributing', 'Contributing'],
] as const;

const SAMPLES = ['rocket', 'bell'];

export default function Docs() {
  return (
    <div className="container">
      <div className="page-head">
        <h1 className="display">Docs</h1>
        <p className="lede">Everything you need to put a Glazed icon on screen. It takes about a minute.</p>
      </div>
      <div className="docs">
        <nav className="docs-nav" aria-label="On this page">
          {SECTIONS.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        </nav>
        <article className="prose">
          <h2 id="install">Install</h2>
          <pre><code>npm i {SITE.pkg}</code></pre>
          <p>pnpm, yarn and bun work the same way. React is an optional peer dependency, so the core package works without it.</p>

          <h2 id="react">React</h2>
          <pre><code>{`import { RocketIcon, SparklesIcon } from '${SITE.pkg}/react';

export function Launch() {
  return (
    <>
      <RocketIcon size={40} />
      <SparklesIcon size={40} hue="pink" radius="round" title="New" />
    </>
  );
}`}</code></pre>
          <p>Every icon is a named export ending in <code>Icon</code>. Your bundler keeps only the ones you import. Every icon page has sliders for these options and writes the code for you.</p>
          <table>
            <thead><tr><th>Prop</th><th>Type</th><th>Default</th></tr></thead>
            <tbody>
              <tr><td><code>size</code></td><td>number, in px</td><td>32</td></tr>
              <tr><td><code>hue</code></td><td>one of the {HUE_NAMES.length} hues</td><td>the icon&apos;s own</td></tr>
              <tr><td><code>color</code></td><td>any hex; light and dark shades are derived</td><td>none</td></tr>
              <tr><td><code>ink</code></td><td>glyph colour as a hex</td><td>white; near-black for the Abstract collection; Blossom icons paint their own colours</td></tr>
              <tr><td><code>radius</code></td><td><code>sharp</code>, <code>soft</code>, <code>round</code>, <code>circle</code> or 0 to 16</td><td><code>soft</code> (8)</td></tr>
              <tr><td><code>glyph</code></td><td>glyph size on the 32 grid, 8 to 26</td><td>17; 20 for Abstract</td></tr>
              <tr><td><code>gloss</code></td><td>top light, 0 to 1</td><td>0.6</td></tr>
              <tr><td><code>rim</code></td><td>how strong the rim is, 0 to 1</td><td>0.7</td></tr>
              <tr><td><code>rimStyle</code></td><td>the kind of rim: <code>glass</code>, <code>hairline</code>, <code>double</code>, <code>bevel</code>, <code>pressed</code>, <code>chrome</code>, <code>gold</code>, <code>tint</code> or <code>none</code></td><td>glass</td></tr>
              <tr><td><code>shadow</code></td><td>glyph shadow, 0 to 1</td><td>0.6</td></tr>
              <tr><td><code>stroke</code></td><td>line weight for outline glyphs, 1 to 3</td><td>2</td></tr>
              <tr><td><code>finish</code></td><td>the material: <code>glass</code>, <code>flat</code>, <code>outline</code>, <code>duotone</code> or <code>bare</code></td><td>glass</td></tr>
              <tr><td><code>scheme</code></td><td><code>light</code>, <code>dark</code> or <code>auto</code>; dark lifts outline, duotone and bare to lighter shades</td><td>light</td></tr>
              <tr><td><code>title</code></td><td>string, the accessible name</td><td>none, so the icon is decorative</td></tr>
            </tbody>
          </table>
          <p>Any other prop, such as <code>className</code> or <code>onClick</code>, passes to the wrapping <code>span</code>.</p>

          <h2 id="javascript">JavaScript</h2>
          <pre><code>{`import { glaze, icons } from '${SITE.pkg}';

button.innerHTML = glaze('database', { size: 48, hue: 'orange' });
console.log(icons.length); // ${SITE.count}`}</code></pre>
          <p><code>glaze(name, options)</code> returns an SVG string, so it works in Vue, Svelte, Astro, emails and on a server. It takes the same options as the React props.</p>

          <h2 id="svg">SVG files</h2>
          <p>Every icon ships as <code>svg/&lt;name&gt;.svg</code> in its own colour. Use it in an <code>img</code> tag, as a CSS background, or drop it into Figma or Keynote. Any icon page on this site also downloads an SVG or a 512px PNG in the colour and corners you pick.</p>
          <pre><code>{`<img src="/node_modules/${SITE.pkg}/svg/cloud.svg" width="40" height="40" alt="">`}</code></pre>

          <h2 id="tailwind">Tailwind</h2>
          <p>The tile is plain Tailwind, so you can wrap any glyph from any set. Every icon page has a Tailwind tab with the exact classes.</p>
          <pre><code>{`<div class="relative flex size-8 items-center justify-center overflow-hidden
  rounded-[8px] bg-linear-to-b from-pink-400 to-pink-600
  shadow-[inset_0_0_0_1px_rgb(0_0_0/.1),inset_0_0_0_2px_rgb(255_255_255/.22)]
  before:absolute before:inset-x-0 before:top-0 before:h-1/2
  before:bg-linear-to-b before:from-white/25 before:to-transparent">
  <svg class="relative size-[17px] text-white drop-shadow-[0_1px_1px_rgb(0_0_0/.3)]">…</svg>
</div>`}</code></pre>

          <h2 id="colours">Colours and corners</h2>
          <p>Hues: {HUE_NAMES.join(', ')}. Each uses its Tailwind 400, 500 and 600 shades; <code>ink</code> is a neutral near-black. Corners are 4, 8, 11 or 16 on a 32-unit tile, or any number in between. Pass <code>color</code> with any hex to go beyond the palette.</p>

          <h2 id="finishes">Finishes</h2>
          <p>One name, five materials. <code>finish</code> swaps the tile and keeps the drawing, so a feature grid can use the glossy tile while a dense toolbar uses a quieter version of the same icon. Small sizes still get the optical adjustments.</p>
          <pre><code>{`<RocketIcon size={24} finish="outline" />
glaze('rocket', { size: 16, finish: 'duotone', scheme: 'dark' })`}</code></pre>
          <p>On a dark ground pass <code>scheme: &apos;dark&apos;</code>: outline, duotone and bare step up to lighter shades so they keep their contrast. React components also take <code>scheme=&quot;auto&quot;</code>, which follows the system setting.</p>
          <table className="finish-table">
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
          </table>

          <h2 id="accessibility">Accessibility</h2>
          <p>Without a <code>title</code>, an icon is hidden from screen readers, which is right when a text label sits next to it. Give a <code>title</code> when the icon stands alone, and give icon-only buttons an <code>aria-label</code>.</p>

          <h2 id="contributing">Contributing</h2>
          <p>Each icon is one line in <code>src/catalog.py</code>: its name, glyph, category, hue and search tags.</p>
          <pre><code>{`npm install
npm run icons:extract
npm run build`}</code></pre>
          <p>Then open a pull request on <a className="link" href={SITE.repo} target="_blank" rel="noopener">GitHub</a>. Or browse the <Link className="link" href="/icons/">full set</Link> first to check it isn&apos;t there already.</p>
        </article>
      </div>
    </div>
  );
}

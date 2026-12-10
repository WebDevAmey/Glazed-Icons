'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Seg } from '@/components/Seg';
// The package's own modules, copied by scripts/sync.mjs, so the demo runs what ships.
import { glaze } from '@/lib/generated/index.js';
import { radiusPercent, morph, renderTile, MORPHS, setLoading, setSuccess, toAnimatedSvg } from '@/lib/generated/motion.mjs';
import '@/lib/generated/motion.css';

type Mode = 'full' | 'reduced';
const radius = (r = 'soft') => ({ '--glaze-radius': radiusPercent(r) }) as CSSProperties;
const dataUri = (s: string) => `data:image/svg+xml,${encodeURIComponent(s)}`;
const svg = (name: string, size = 64, opts: Record<string, unknown> = {}) => ({ __html: glaze(name, { size, ...opts }) as string });

function Card({ title, note, code, children }: { title: string; note: string; code: string; children: ReactNode }) {
  return (
    <section className="ml-card panel">
      <div className="ml-stage">{children}</div>
      <div className="ml-copy">
        <h2 className="h3">{title}</h2>
        <p className="small">{note}</p>
        <pre className="ml-code"><code>{code}</code></pre>
      </div>
    </section>
  );
}

/** One pair from MORPHS: click to swap the glyph inside a tile that stays still. */
function MorphTile({ from, to }: { from: string; to: string }) {
  const [on, setOn] = useState(false);
  const tile = useRef<HTMLSpanElement>(null);
  const [html] = useState(() => ({ __html: renderTile(from, { size: 64 }) as string }));
  const moved = useRef(false);
  useEffect(() => {
    if (!tile.current || (!moved.current && !on)) return;
    moved.current = true;
    morph(tile.current, on ? to : from, { from, options: { size: 64 } });
  }, [on, from, to]);
  return (
    <button type="button" className="ml-press" data-pressable="" style={radius()} aria-pressed={on} aria-label={`${from} to ${to}`} onClick={() => setOn((v) => !v)}>
      <span ref={tile} className="ml-tile" dangerouslySetInnerHTML={html} />
    </button>
  );
}

type Phase = 'idle' | 'loading' | 'done';

/** Loading then success, with the same helpers <glaze-icon loading> and <glaze-icon success> use. */
function SendDemo() {
  const [phase, setPhase] = useState<Phase>('idle');
  const tiles = useRef<(HTMLSpanElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const names = ['send', 'cloud-upload', 'copy'];
  const [html] = useState(() => names.map((n) => svg(n)));
  useEffect(() => () => clearTimeout(timer.current), []);
  const each = (fn: (el: HTMLSpanElement, name: string) => void) => tiles.current.forEach((el, i) => el && fn(el, names[i]));
  const run = () => {
    clearTimeout(timer.current);
    if (phase === 'done') {
      each((el, n) => setSuccess(el, false, { from: n }));
      setPhase('idle');
      return;
    }
    each((el) => setLoading(el, true));
    setPhase('loading');
    timer.current = setTimeout(() => {
      each((el, n) => { setLoading(el, false); setSuccess(el, true, { from: n }); });
      setPhase('done');
    }, 1800);
  };
  return (
    <>
      <div className="ml-row">
        {names.map((n, i) => (
          <span key={n} ref={(el) => { tiles.current[i] = el; }} className="ml-tile" style={radius()} dangerouslySetInnerHTML={html[i]} />
        ))}
      </div>
      <button type="button" className="btn btn-quiet ml-btn" onClick={run} disabled={phase === 'loading'}>
        {phase === 'idle' ? 'Send' : phase === 'loading' ? 'Sending…' : 'Reset'}
      </button>
    </>
  );
}

export function MotionLab() {
  const [mode, setMode] = useState<Mode>('full');

  return (
    <div className="ml" data-reduce-motion={mode === 'reduced' ? '' : undefined}>
      <div className="ml-bar">
        <Seg<Mode>
          label="Motion"
          value={mode}
          onChange={setMode}
          options={[{ value: 'full', label: 'Full motion' }, { value: 'reduced', label: 'Reduce motion' }]}
        />
        <p className="small">Reduce motion shows what people with <code>prefers-reduced-motion</code> see: gentle crossfades, nothing that travels.</p>
      </div>

      <div className="ml-grid">
        <Card
          title="Sheen on hover"
          note="Light crosses the glass once per hover, 600ms. Mouse and trackpad only, since a tap would fire a false hover."
          code={`import 'glaze-icons/motion.css';\n\n<RocketIcon size={64} live />\n<glaze-icon name="rocket" live></glaze-icon>`}
        >
          {['rocket', 'sparkles', 'camera', 'music'].map((n) => (
            <span key={n} className="ml-tile glaze-live" style={radius()} dangerouslySetInnerHTML={svg(n)} />
          ))}
        </Card>

        <Card
          title="Press"
          note="In by 3% over 160ms on a strong ease-out, and the top light dims as if the glass moved away from it."
          code={`<button data-pressable>\n  <HeartIcon size={64} />\n</button>`}
        >
          {['heart', 'bell', 'send', 'lock'].map((n) => (
            <button key={n} type="button" className="ml-press" data-pressable="" style={radius()} aria-label={n}>
              <span className="ml-tile" dangerouslySetInnerHTML={svg(n)} />
            </button>
          ))}
        </Card>

        <Card
          title="Glyph morphs"
          note="The tile stays; only the glyph changes. Opacity, a 10% scale and a brief blur over 200ms. Click quickly: it reverses from wherever it is."
          code={`import { MorphIcon } from 'glaze-icons/react';\n\n<MorphIcon from="copy" to="check" active={copied} />\n\n// or anywhere: morph(el, 'check') from 'glaze-icons/motion'`}
        >
          {(MORPHS as [string, string][]).map(([a, b]) => <MorphTile key={a} from={a} to={b} />)}
        </Card>

        <Card
          title="Loading and success"
          note="While waiting, a highlight orbits the rim, linear, 1.2s a turn. When it is done the light fades, one sheen crosses the tile and the glyph becomes a check, then holds."
          code={`<glaze-icon name="send" loading></glaze-icon>\n\n// done:\nel.removeAttribute('loading');\nel.setAttribute('success', '');   // or success="circle-check"`}
        >
          <SendDemo />
        </Card>

        <Card
          title="Animated SVG"
          note="For email, slides and READMEs, where there is no CSS or JS: the sheen or the morph runs as SMIL inside the file, so it plays in a plain img tag. Off by default."
          code={`import { toAnimatedSvg } from 'glaze-icons/motion';\n\ntoAnimatedSvg('rocket', { animate: 'sheen' });\ntoAnimatedSvg('copy', { animate: 'morph', to: 'check' });`}
        >
          {/* plain <img> on purpose: this is what an email client gets */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ml-tile" width={64} height={64} alt="Rocket tile with a looping sheen" src={dataUri(toAnimatedSvg('rocket', { size: 64 }))} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ml-tile" width={64} height={64} alt="Copy tile morphing to a check" src={dataUri(toAnimatedSvg('copy', { size: 64, animate: 'morph', to: 'check' }))} />
        </Card>

        <Card
          title="Toolbars stay still"
          note="An icon you pass a hundred times a day should not move. Leave live off in navigation and toolbars."
          code={`<SettingsIcon size={24} /> {/* no live */}`}
        >
          <div className="ml-toolbar" aria-hidden="true">
            {['home', 'search', 'settings', 'user'].map((n) => (
              <span key={n} className="ml-tile" dangerouslySetInnerHTML={svg(n, 32)} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

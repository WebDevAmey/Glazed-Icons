'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import { Seg } from '@/components/Seg';
// The package's own modules, copied by scripts/sync.mjs, so the demo runs what ships.
import { glaze } from '@/lib/generated/index.js';
import { radiusPercent } from '@/lib/generated/motion.mjs';
import '@/lib/generated/motion.css';

type Mode = 'full' | 'reduced';
const radius = (r = 'soft') => ({ '--glaze-radius': radiusPercent(r) }) as CSSProperties;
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

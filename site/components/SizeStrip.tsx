import { STRIP_SIZES, labelFor, recognitionFor, toSvg, type Icon } from '@/lib/icons';

/**
 * The icon at the sizes it ships at, on both grounds. Each tile is the package's own SVG, so
 * what you see below 28 px is the optical redraw (lighter gloss, hairline rim, bigger glyph),
 * not a scaled-down 64.
 */
export function SizeStrip({ icon }: { icon: Icon }) {
  const word = labelFor(icon.name);
  const seen = recognitionFor(icon.name);
  const grounds = [
    { key: 'light', name: 'On light' },
    { key: 'dark', name: 'On dark' },
  ] as const;
  return (
    <section className="section" style={{ paddingBottom: 0 }} aria-labelledby="size-title">
      <div className="section-head" style={{ marginBottom: 20 }}>
        <h2 id="size-title" className="h2" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>At every size</h2>
        <p className="body">
          Below 28 px the tile redraws itself so the glyph stays clear: less gloss, a lighter rim, no
          glyph shadow and a slightly bigger glyph. These are real pixels, not zoomed.
        </p>
      </div>

      <div className="panel sizes">
        {grounds.map((g) => (
          <div key={g.key} className="size-ground" data-ground={g.key}>
            <span className="size-ground-name">{g.name}</span>
            <ul className="size-row" aria-label={`${icon.name} at six sizes, ${g.name.toLowerCase()} background`}>
              {STRIP_SIZES.map((px) => (
                <li key={px} className="size-cell">
                  <span className="size-tile" dangerouslySetInnerHTML={{ __html: toSvg(icon, { size: px }) }} />
                  <span className="size-px">{px}<span aria-hidden="true"> px</span><span className="visually-hidden"> pixels</span></span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="size-label">
          <div className="size-label-copy">
            <h3 className="h3">Recommended label: “{word}”</h3>
            {seen && (
              <p className="recognition">
                Recognised by {seen.score}% of {seen.n} people without a label.
                {seen.score < 80 && <strong> Use it with a label.</strong>}
              </p>
            )}
            <p className="small">
              Almost no icon is understood without words, so show this next to it.{' '}
              <code>{`<GlazeLabel icon="${icon.name}" />`}</code> renders both, with the text as the accessible name.
            </p>
          </div>
          <div className="size-label-demo" aria-hidden="true">
            <span className="label-pair">
              <span className="size-tile" dangerouslySetInnerHTML={{ __html: toSvg(icon, { size: 20 }) }} />
              <span>{word}</span>
            </span>
            <span className="label-pair label-pair-col">
              <span className="size-tile" dangerouslySetInnerHTML={{ __html: toSvg(icon, { size: 40 }) }} />
              <span>{word}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

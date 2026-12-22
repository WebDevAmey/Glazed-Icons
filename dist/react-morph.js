'use client';
// Motion: <MorphIcon from="copy" to="check" active={copied} />
import { createElement, forwardRef, useEffect, useRef, useLayoutEffect } from 'react';
import { morph, renderTile, radiusPercent } from './motion.js';
import { useId } from './react-tile.js';
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export const MorphIcon = /*#__PURE__*/ forwardRef(function MorphIcon({ from, to, active = false, duration, size = 32, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, cssVars, title, className, style, live, ...rest }, ref) {
  const node = useRef(null);
  const last = useRef(null);
  const opts = { size, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, cssVars, idPrefix: useId() };
  const html = renderTile(from, opts);
  useIsoLayoutEffect(() => {
    if (!node.current) return;
    // a fresh render (first paint, or new options) starts on the from glyph: jump, don't animate
    const fresh = last.current !== html;
    last.current = html;
    if (fresh && !active) return;
    morph(node.current, active ? to : from, { from, options: opts, duration: fresh ? 0 : duration });
  }, [active, from, to, html]);
  if (live) { className = className ? className + ' glaze-live' : 'glaze-live'; style = { '--glaze-radius': radiusPercent(radius), ...style }; }
  return createElement('span', {
    ref: (n) => { node.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n; },
    className, role: title ? 'img' : undefined, 'aria-label': title, 'aria-hidden': title ? undefined : true,
    style: { display: 'inline-flex', width: size, height: size, lineHeight: 0, filter: 'drop-shadow(0 6px 10px rgb(0 0 0 / 0.12)) drop-shadow(0 2px 3px rgb(0 0 0 / 0.08))', ...style },
    dangerouslySetInnerHTML: { __html: html }, ...rest,
  });
});
MorphIcon.displayName = 'MorphIcon';

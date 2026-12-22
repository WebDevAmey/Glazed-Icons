import * as React from 'react';
import { tile } from './tile.js';
import { radiusPercent } from './core.js';
// React 17 has no useId; its tiles keep shared ids. useId is the one hook server components allow.
export const useId = React['useId'] ?? (() => undefined);
/** The span every React tile renders. Works on the server and the client. */
export function renderTile({ icon, tileRef, size = 32, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, finish, scheme, cssVars, title, className, style, live, ...rest }) {
  if (live) { className = className ? className + ' glaze-live' : 'glaze-live'; style = { '--glaze-radius': radiusPercent(radius), ...style }; }
  const idPrefix = useId();
  return React.createElement('span', {
    ref: tileRef, className, role: title ? 'img' : undefined, 'aria-label': title, 'aria-hidden': title ? undefined : true,
    style: { display: 'inline-flex', width: size, height: size, lineHeight: 0, filter: 'drop-shadow(0 6px 10px rgb(0 0 0 / 0.12)) drop-shadow(0 2px 3px rgb(0 0 0 / 0.08))', ...style },
    dangerouslySetInnerHTML: { __html: tile(icon, { size, hue, color, ink, colors, radius, glyph, gloss, rim, rimStyle, shadow, stroke, optical, finish, scheme, cssVars, idPrefix }) }, ...rest,
  });
}

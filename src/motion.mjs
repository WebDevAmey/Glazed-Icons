// glaze-icons/motion: living tiles. Pairs with glaze-icons/motion.css.
// Nothing here touches the DOM at import time, so it is safe to import on a server.
import { RADII } from './index.js';

/** The strong ease-out every tile motion uses. Matches --glaze-ease-out in motion.css. */
export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

/** A glaze() radius as a CSS percentage of the tile, for --glaze-radius: 'soft' -> '25%'. */
export function radiusPercent(radius) {
  const r = typeof radius === 'number' && Number.isFinite(radius)
    ? Math.min(16, Math.max(0, radius))
    : RADII[radius ?? 'soft'] ?? RADII.soft;
  return `${+((r / 32) * 100).toFixed(3)}%`;
}

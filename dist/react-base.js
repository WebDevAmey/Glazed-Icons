import { createElement, forwardRef } from 'react';
import { renderTile } from './react-tile.js';
import { AutoTile } from './react-auto.js';
export function make(icon, displayName = 'GlazeIcon') {
  const C = forwardRef(function GlazeIcon(props, ref) {
    const all = { ...props, icon, tileRef: ref };
    return props.scheme === 'auto' ? createElement(AutoTile, all) : renderTile(all);
  });
  C.displayName = displayName;
  return C;
}

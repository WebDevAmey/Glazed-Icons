'use client';
import { useEffect, useState } from 'react';
import { renderTile } from './react-tile.js';
const DARK = '(prefers-color-scheme: dark)';
/** scheme="auto" follows the OS; it renders light on the server and settles after mount. */
export function AutoTile(props) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (typeof matchMedia === 'undefined') return;
    const mq = matchMedia(DARK);
    const on = () => setDark(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return renderTile({ ...props, scheme: dark ? 'dark' : 'light' });
}

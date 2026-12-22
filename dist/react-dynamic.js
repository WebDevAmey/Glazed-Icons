'use client';
import { createElement, forwardRef, useEffect, useState } from 'react';
import { loadIcon } from './dynamic.js';
import { make } from './react-base.js';
const ready = new Map();
/** <DynamicIcon name={row.icon} size={24} />: fetches only that icon. Holds its space while loading. */
export const DynamicIcon = /*#__PURE__*/ forwardRef(function DynamicIcon({ name, fallback = null, ...props }, ref) {
  const [, settle] = useState(null);
  useEffect(() => {
    let live = true;
    if (!ready.has(name)) loadIcon(name).then((icon) => { ready.set(name, icon && make(icon, 'DynamicIcon')); if (live) settle(name); });
    return () => { live = false; };
  }, [name]);
  const Icon = ready.get(name);
  if (Icon) return createElement(Icon, { ...props, ref });
  const { size = 32, className, style } = props;
  return createElement('span', { ref, className, 'aria-hidden': true, style: { display: 'inline-flex', width: size, height: size, ...style } }, fallback);
});

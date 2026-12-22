import type { GlazeOptions } from './index.js';
export type GlazeViteOptions = Omit<GlazeOptions, 'title'> & { keepColors?: boolean };
export interface GlazeVitePlugin { name: 'glaze-icons'; enforce: 'pre'; load(id: string): Promise<string | null> }
/** Vite plugin: `import logo from './logo.svg?glaze&hue=blue'` gives the tile SVG string; add `&react` for a component. */
export default function glazeIcons(defaults?: GlazeViteOptions): GlazeVitePlugin;
export declare function optionsFromQuery(query: string): GlazeViteOptions;

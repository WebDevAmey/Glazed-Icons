import type { GlazeIconName, GlazeIconData } from './index.js';
export declare const iconNames: GlazeIconName[];
/** Fetches one icon's data on demand; null for an unknown name. */
export declare function loadIcon(name: GlazeIconName | (string & {})): Promise<GlazeIconData | null>;

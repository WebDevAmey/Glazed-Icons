import type { GlazeIconName } from './index.js';
export type GlazeKitId = 'commerce' | 'empty-states' | 'feature-grid' | 'launcher' | 'onboarding' | 'settings';
export interface GlazeKit { id: GlazeKitId; name: string; description: string; icons: GlazeIconName[] }
export declare const kits: GlazeKit[];
export declare function kit(id: GlazeKitId | string): GlazeKit | undefined;

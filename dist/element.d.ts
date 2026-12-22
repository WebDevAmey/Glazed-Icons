export declare const ATTRIBUTES: string[];
export declare function optionsFrom(get: (attr: string) => string | null): import('./index.js').GlazeOptions;
export declare function renderGlazeIcon(get: (attr: string) => string | null, idPrefix?: string): string;
export declare const nextId: () => string;
export declare class GlazeIconElement extends HTMLElement {}
declare global { interface HTMLElementTagNameMap { 'glaze-icon': GlazeIconElement } }
/** Motion attributes: live (hover sheen), loading (rim orbit), success (sheen + morph to a check, or to the glyph it names). */
export declare const STATES: ['live', 'loading', 'success'];

export declare const LABEL_ATTRIBUTES: string[];
export declare const VISUALLY_HIDDEN: string;
/** The caption: the label attribute, else labelFor(icon). */
export declare function labelText(get: (attr: string) => string | null): string;
/** Inner markup for <glaze-label>: a decorative tile and the caption. '' for an unknown icon. */
export declare function renderGlazeLabel(get: (attr: string) => string | null, idPrefix?: string): string;
export declare class GlazeLabelElement extends HTMLElement {}
declare global { interface HTMLElementTagNameMap { 'glaze-label': GlazeLabelElement } }

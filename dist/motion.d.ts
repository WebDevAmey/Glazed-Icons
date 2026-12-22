import type { GlazeRadius, GlazeOptions, GlazeIconName } from './index.js';
export declare const EASE_OUT: string;
/** A glaze() radius as a CSS percentage for --glaze-radius: radiusPercent('soft') === '25%'. */
export declare function radiusPercent(radius?: GlazeRadius): string;
export type MorphName = GlazeIconName | 'heart-outline';
/** The shipped glyph pairs: copy -> check, send -> circle-check, play <-> pause, eye <-> eye-off, bell -> bell-ringing, heart-outline -> heart. */
export declare const MORPHS: [MorphName, MorphName][];
export interface MorphOptions {
  /** Milliseconds. Default 200, or 150 under reduced motion. 0 jumps. */
  duration?: number;
  /** Blur the glyphs while they cross. Default true. */
  blur?: boolean;
  /** Force the gentle variant. Default: prefers-reduced-motion or a [data-reduce-motion] ancestor. */
  reduce?: boolean;
  /** glaze() options for the incoming glyph. A <glaze-icon> supplies its own. */
  options?: GlazeOptions;
  /** Name of the glyph showing before the first morph. A <glaze-icon> supplies its name. */
  from?: MorphName;
}
/** Crossfades the glyph inside a rendered tile to another icon's glyph; the tile stays still. Interruptible. */
export declare function morph(el: Element, to: MorphName, opts?: MorphOptions): SVGGElement | null;
/** glaze() that also knows the motion-only variants such as 'heart-outline'. */
export declare function renderTile(name: MorphName, opts?: GlazeOptions): string;
/** Splits a glaze() SVG string into the still tile and its glyph. */
export declare function splitTile(svg: string): { head: string; glyph: string; filter: string; id: string };
export declare function glyphMarkup(name: MorphName, opts?: GlazeOptions): { group: string; filter: string };
export declare function glyphStyles(opts?: { reduce?: boolean; blur?: boolean; size?: number }): { shown: Record<string, string>; hidden: Record<string, string> };
export declare function glyphTransition(duration: number): string;
export declare function prefersReducedMotion(el?: Element | null): boolean;
/** The loading layer markup. */
export declare const ORBIT: string;
/** The glyph a success state shows: successGlyph('send') === 'circle-check', otherwise 'check'. */
export declare function successGlyph(name?: string | null, value?: string | null): MorphName;
/** Starts or stops the rim orbit on a tile host (what <glaze-icon loading> does). */
export declare function setLoading(el: Element, on: boolean): void;
/** One sheen pass and a morph to a check that holds (what <glaze-icon success> does). */
export declare function setSuccess(el: Element, on: boolean, opts?: { to?: MorphName; from?: MorphName; instant?: boolean }): SVGGElement | null;
export interface AnimatedSvgOptions extends GlazeOptions {
  /** sheen: light crosses the tile. morph: the glyph crossfades to `to`. Default sheen. */
  animate?: 'sheen' | 'morph';
  /** Morph target. Default: the icon's check pair, else 'check'. */
  to?: MorphName;
  /** Repeat forever (default) or play once and hold. */
  loop?: boolean;
  /** Milliseconds for the move itself. Sheen 600, morph 300. */
  duration?: number;
  /** Loop period in milliseconds. Default 3000. */
  every?: number;
}
/** A self-contained animated SVG string (SMIL), for email, slides and READMEs. */
export declare function toAnimatedSvg(name: MorphName, opts?: AnimatedSvgOptions): string;

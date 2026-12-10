// <glaze-icon name="rocket" size="40" hue="pink" rim-style="gold"></glaze-icon>
// A framework-free custom element: works in plain HTML, Vue, Svelte, Angular, Solid and React 19.
import { glaze, glazeSvg } from './index.js';

const NUMERIC = new Set(['size', 'glyph', 'gloss', 'rim', 'shadow', 'stroke']);
export const ATTRIBUTES = ['name', 'src', 'size', 'hue', 'color', 'ink', 'radius', 'glyph', 'gloss', 'rim', 'rim-style', 'shadow', 'stroke', 'title', 'optical',
  // plan 10: finishes, and scheme="dark" | "auto" for the lighter dark-mode shades
  'finish', 'scheme'];

/** Turns element attributes into glaze() options. Exported for tests and SSR. */
export function optionsFrom(get) {
  const opts = {};
  for (const attr of ATTRIBUTES) {
    const v = get(attr);
    if (v == null || v === '' || attr === 'name' || attr === 'src') continue;
    const key = attr.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (NUMERIC.has(attr)) { const n = Number(v); if (Number.isFinite(n)) opts[key] = n; }
    else if (attr === 'radius') opts.radius = /^\d+(\.\d+)?$/.test(v) ? Number(v) : v;
    else if (attr === 'optical') opts.optical = v !== 'false';
    else if (attr === 'scheme') opts.scheme = v === 'auto' ? (globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : v;
    else opts[key] = v;
  }
  return opts;
}

/** Renders the element's markup from an attribute getter; '' when the name is unknown. */
export function renderGlazeIcon(get) {
  const opts = optionsFrom(get);
  try {
    if (get('src')) return glazeSvg(get('src'), opts);
    return glaze(get('name'), opts);
  } catch {
    return '';
  }
}

const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

export class GlazeIconElement extends Base {
  static get observedAttributes() { return ATTRIBUTES; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const title = this.getAttribute('title');
    this.style.display ||= 'inline-flex';
    this.style.lineHeight = '0';
    if (title) { this.setAttribute('role', 'img'); this.setAttribute('aria-label', title); this.removeAttribute('aria-hidden'); }
    else { this.removeAttribute('role'); this.removeAttribute('aria-label'); this.setAttribute('aria-hidden', 'true'); }
    this.innerHTML = renderGlazeIcon((a) => this.getAttribute(a));
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('glaze-icon')) {
  customElements.define('glaze-icon', GlazeIconElement);
}

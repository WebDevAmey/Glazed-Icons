// <glaze-icon name="rocket" size="40" hue="pink" rim-style="gold"></glaze-icon>
// A framework-free custom element: works in plain HTML, Vue, Svelte, Angular, Solid and React 19.
import { glaze, glazeSvg } from './index.js';
// motion: live / loading / success states (glaze-icons/motion.css styles them)
import { radiusPercent, setLoading, setSuccess, successGlyph } from './motion.js';
export const STATES = ['live', 'loading', 'success'];

const NUMERIC = new Set(['size', 'glyph', 'gloss', 'rim', 'shadow', 'stroke']);
export const ATTRIBUTES = ['name', 'src', 'size', 'hue', 'color', 'ink', 'radius', 'glyph', 'gloss', 'rim', 'rim-style', 'shadow', 'stroke', 'title', 'optical',
  // plan 10: finishes, and scheme="dark" | "auto" for the lighter dark-mode shades
  'finish', 'scheme',
  // css-vars: read colours from --glaze-from, --glaze-to, --glaze-ink ...
  'css-vars'];

/** Turns element attributes into glaze() options. Exported for tests and SSR. */
export function optionsFrom(get) {
  const opts = {};
  for (const attr of ATTRIBUTES) {
    const v = get(attr);
    if (v == null || (v === '' && attr !== 'css-vars') || attr === 'name' || attr === 'src') continue;
    const key = attr.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (NUMERIC.has(attr)) { const n = Number(v); if (Number.isFinite(n)) opts[key] = n; }
    else if (attr === 'radius') opts.radius = /^\d+(\.\d+)?$/.test(v) ? Number(v) : v;
    else if (attr === 'css-vars') opts.cssVars = v !== 'false';
    else if (attr === 'optical') opts.optical = v !== 'false';
    else if (attr === 'scheme') opts.scheme = v === 'auto' ? (globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : v;
    else opts[key] = v;
  }
  return opts;
}

/** Renders the element's markup from an attribute getter; '' when the name is unknown. */
export function renderGlazeIcon(get, idPrefix) {
  const opts = { ...optionsFrom(get), ...(idPrefix && { idPrefix }) };
  try {
    if (get('src')) return glazeSvg(get('src'), opts);
    return glaze(get('name'), opts);
  } catch {
    return '';
  }
}

let count = 0;
/** A page-unique prefix for one element's SVG ids. */
export const nextId = () => 'el' + (++count).toString(36);
const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

export class GlazeIconElement extends Base {
  static get observedAttributes() { return [...ATTRIBUTES, ...STATES]; }
  connectedCallback() { this.render(); }
  attributeChangedCallback(attr) {
    if (!this.isConnected) return;
    if (STATES.includes(attr)) this.applyStates();
    else this.render();
  }
  /** The glaze() options this element renders with. */
  glazeOptions() { return optionsFrom((a) => this.getAttribute(a)); }
  /** Motion states live outside the SVG, so changing them never re-renders the tile. */
  applyStates(fresh = false) {
    const has = (a) => this.hasAttribute(a);
    this.classList.toggle('glaze-live', has('live'));
    if (has('live') || has('loading') || has('success')) this.style.setProperty('--glaze-radius', radiusPercent(this.glazeOptions().radius));
    setLoading(this, has('loading'));
    // a fresh render shows the resting glyph, so a held success is re-applied without motion
    if (fresh) this._success = false;
    if (has('success') !== Boolean(this._success)) {
      this._success = has('success');
      setSuccess(this, this._success, { to: successGlyph(this.getAttribute('name'), this.getAttribute('success')), instant: fresh });
    }
  }
  render() {
    const title = this.getAttribute('title');
    this.style.display ||= 'inline-flex';
    this.style.lineHeight = '0';
    if (title) { this.setAttribute('role', 'img'); this.setAttribute('aria-label', title); this.removeAttribute('aria-hidden'); }
    else { this.removeAttribute('role'); this.removeAttribute('aria-label'); this.setAttribute('aria-hidden', 'true'); }
    this.innerHTML = renderGlazeIcon((a) => this.getAttribute(a), this._id ??= nextId());
    this.applyStates(true);
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('glaze-icon')) {
  customElements.define('glaze-icon', GlazeIconElement);
}

// <glaze-label icon="trash"></glaze-label>  ->  [tile] Delete
// An icon with its visible text label. The tile is decorative (aria-hidden); the text is the
// accessible name, so screen readers say "Delete", not "trash". NN/g: keep text labels.
import { glaze, labelFor } from './index.js';
import { nextId, optionsFrom } from './element.js';

export const LABEL_ATTRIBUTES = ['icon', 'label', 'layout', 'hide-label', 'gap', 'size', 'hue', 'color', 'ink', 'radius', 'glyph', 'gloss', 'rim', 'rim-style', 'shadow', 'stroke', 'optical'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Hidden visually, still read out. */
export const VISUALLY_HIDDEN = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0';

/** The label text for an attribute getter: the label attribute, else labelFor(icon). */
export function labelText(get) {
  const own = get('label');
  if (own != null && own !== '') return own;
  const icon = get('icon');
  return icon ? labelFor(icon) : '';
}

/** Inner markup: a decorative tile, then the caption. '' when the icon is unknown. */
export function renderGlazeLabel(get, idPrefix) {
  const { title: _title, ...opts } = optionsFrom(get);
  let svg;
  try { svg = glaze(get('icon'), { ...opts, ...(idPrefix && { idPrefix }) }); } catch { return ''; }
  const hidden = get('hide-label');
  const textStyle = hidden != null && hidden !== 'false' ? ` style="${VISUALLY_HIDDEN}"` : '';
  return `<span aria-hidden="true" style="display:inline-flex;line-height:0;flex:none">${svg}</span>`
    + `<span part="label"${textStyle}>${esc(labelText(get))}</span>`;
}

const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

export class GlazeLabelElement extends Base {
  static get observedAttributes() { return LABEL_ATTRIBUTES; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const gap = Number(this.getAttribute('gap'));
    const s = this.style;
    s.display ||= 'inline-flex';
    s.alignItems = 'center';
    s.position ||= 'relative';
    s.flexDirection = this.getAttribute('layout') === 'column' ? 'column' : 'row';
    s.gap = `${Number.isFinite(gap) && this.hasAttribute('gap') ? gap : 8}px`;
    this.innerHTML = renderGlazeLabel((a) => this.getAttribute(a), this._id ??= nextId());
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('glaze-label')) {
  customElements.define('glaze-label', GlazeLabelElement);
}

import { toSvg } from './core.js';
export { configure } from './core.js';
export { defineIcon } from './glaze-any.js';
export const hues = {"red":["#ff6467","#fb2c36","#e7000b"],"orange":["#ff8904","#ff6900","#f54900"],"amber":["#ffb900","#fe9a00","#e17100"],"yellow":["#fdc700","#f0b100","#d08700"],"lime":["#9ae600","#7ccf00","#5ea500"],"green":["#05df72","#00c950","#00a63e"],"emerald":["#00d492","#00bc7d","#009966"],"teal":["#00d5be","#00bba7","#009689"],"cyan":["#00d3f2","#00b8db","#0092b8"],"sky":["#00bcff","#00a6f4","#0084d1"],"blue":["#51a2ff","#2b7fff","#155dfc"],"indigo":["#7c86ff","#615fff","#4f39f6"],"violet":["#a684ff","#8e51ff","#7f22fe"],"purple":["#c27aff","#ad46ff","#9810fa"],"fuchsia":["#ed6bff","#e12afb","#c800de"],"pink":["#fb64b6","#f6339a","#e60076"],"rose":["#ff637e","#ff2056","#ec003f"],"cream":["#fffaf0","#f6ecd9","#ead9bb"],"ink":["#525252","#262626","#171717"]};
/** tile(rocket, { size: 48 }) -> SVG string, for an icon imported from glaze-icons/icons/rocket. */
export function tile(icon, opts) {
  return toSvg(icon, hues, opts);
}

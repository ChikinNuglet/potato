/* ░▒▓1▓▒░
EINVAL…¦[ENOMEM]¦EHOSTUNREACH?¦un1nstall_sh@me_step_3_FAILED¦resu—me¦no—n—0¦EHOSTUNREACH?¦
[ENOMEM]¦un1nstall_sh@me_step_3_FAILED¦[E_VIBES_UNVERIFIED]¦wh@t—EIO::¦!?_##¦h0ld—¦0xBEEF?!¦
[ENOMEM]¦EHOSTUNREACH?¦0xBABE~¦EHOSTUNREACH?¦[ENOMEM]¦0xAC1D?!¦[ENOMEM]¦[HTTP_404]¦ERR:418¦
un1nstall_sh@me_step_3_FAILED¦[E_VIBES_UNVERIFIED]¦wh@t—EIO::¦h0ld—¦0xBABE~¦EFAULT//¦[HTTP_404]¦
h0ld—¦0xDEAD_7¦EIO::?¦ERR:418¦h0ld—¦73%??¦[ENOMEM]¦EFAULT//¦[EPIPE]¦h0ld—¦42//0¦[ENOMEM]¦
EFAULT//¦EHOSTUNREACH?¦ERR:418¦[E_SNARK_OVERRUN]¦EHOSTUNREACH?¦un1nstall_sh@me_step_3_FAILED¦
[E_VIBES_UNVERIFIED]¦wh@t—EIO::¦h0ld—¦0xBABE~¦EBUSY_?¦ERR:418¦h0ld—¦EHOSTUNREACH?¦EIO::?¦
ERR:418¦h0ld—¦[ETIMEDOUT]¦[HTTP_404]¦ERR:418¦0xBABE~¦[EOVERFLOW]¦h0ld—¦[ENOMEM]¦<HTTP 503?>¦
h0ld—¦42//0¦EIO::?¦[ETIMEDOUT]¦[ENOBUFS]¦[ETIMEDOUT]¦EFAULT//¦0007?!¦[ENETDOWN]¦[EPIPE]¦
EAGAIN?!¦ERR:418¦EHOSTUNREACH?¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦EHOSTUNREACH?¦EIO::?¦[ENETDOWN]¦
EBUSY_?¦[EOVERFLOW]¦[HTTP_404]¦0xBABE~¦ATTITUDE_CHECKSUM?!¦EINVAL…¦[ENOMEM]¦EHOSTUNREACH?¦
0xBABE~¦EHOSTUNREACH?¦[ENOMEM]¦:_:#¦0xAC1D?!¦[ENOMEM]¦[EINTR]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦
think—ink…¦hmm_73?!¦h0ld—¦@_@?!¦__%__¦@_@?!¦#:#?!¦h0ld—¦42//0¦EIO::?¦[ETIMEDOUT]¦[ENOBUFS]¦
[ETIMEDOUT]¦EFAULT//¦0007?!¦[ENETDOWN]¦[EPIPE]¦EAGAIN?!¦ERR:418¦EHOSTUNREACH?¦h0ld—¦think—ink…¦
hmm—mm//¦h0ld—¦ERR:418¦EILSEQ::¦ERR:418¦EBUSY_?¦ATTITUDE_CHECKSUM?!¦h0ld—¦0xBEEF?!¦[ENOMEM]¦
EHOSTUNREACH?¦0xBABE~¦EHOSTUNREACH?¦[ENOMEM]¦h0ld—¦[ETIMEDOUT]¦[EOVERFLOW]¦h0ld—¦0xBABE~¦h0ld—¦
0xAC1D?!¦EAGAIN?!¦[ENOMEM]¦EFAULT//¦ERR:418¦h0ld—¦[ENOMEM]¦<HTTP 503?>¦h0ld—¦0xBEEF?!¦[ENOMEM]¦
EHOSTUNREACH?¦0xBABE~¦EHOSTUNREACH?¦[ENOMEM]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[ECONNABORTED]¦
EIO::?¦ERR:418¦EFAULT//¦h0ld—¦@_@?!¦__%__¦@_@?!¦#:#?!¦%%/?!¦#//?!¦#//?!¦%%/?!¦@_@?!¦@#/_¦
0xDEAD_7¦__%__¦^^::#¦—%—¦@_@?!¦#//?!¦—%—¦^^::#¦__%__¦0x0B__¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦
[ECONNABORTED]¦EIO::?¦0xBABE~¦EHOSTUNREACH?¦h0ld—¦<HTTP 503?>¦[ETIMEDOUT]¦EAGAIN?!¦ERR:418¦
h0ld—¦[EPIPE]¦EAGAIN?!¦[ENOMEM]¦[ECONNABORTED]¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦
think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦#//?!¦@#/_¦!?%~¦0xBABE~¦0xAC1D?!¦
%_?!%¦@_@?!¦#:#?!¦__%__¦0xBABE~¦~//~¦#//?!¦r1gh—0x00¦//_?!¦#~!?¦909_?!
░▒▓█ */
// glow.mjs: COLOUR READS TEMPERATURE (team The Updraft, the builder, Nov 20 2026 night; GENERIC, reuse anywhere).
// ChikinNuglet, Nov 20: "make it like a color reads teh temp thing". Anything hot shows its heat by its colour, nothing labelled.
//
// WHAT IT DOES
//   glow(T C, { light, emissivity }) -> { rgb: [r,g,b] 0..255, hex, visible, s }   the colour a body at T glows, as the camera sees it.
//   Below the Draper point (525 C) nothing shows (black: draw the thing's own colour). Then dull red, cherry, orange, yellow, white.
//   It is the SAME for every material (a blackbody: it is the heat, not the stuff): a clay lump and a steel bar at 800 C glow alike
//   (the clay control, rule 14). A flame's soot glows by the soot's temperature (emissivity 'soot' leans it slightly bluer, as real soot does).
//
// HOW (rule 13, sources in game/experiments/gases/RESEARCH.md)
//   1. Planck's law gives the light at each wavelength for T (exact physics).
//   2. The eye's CIE 1931 colour-matching curves (the Wyman-Sloan-Shirley 2013 multi-lobe fit, from memory) turn it into XYZ, then sRGB.
//      That gives the HUE: a blackbody is red-orange at 800-1600 C; it never turns blue in this range.
//   3. EXPOSURE: how bright it is relative to the dimmest visible glow (Draper, 525 C, dark-adapted). Real light rises ~10^6 between
//      525 C and 1300 C; the eye (and a camera) saturates, which is why smiths call 1300 C "white" though its hue is still orange.
//      s = e0 (Y/Y_draper)^p, channel = 1 - exp(-s (c + bleed)). p, e0, bleed are THE tuned part (a duck): set so the smith's chart
//      lands (525 first light, 700 dull red, 800-900 cherry, 1000-1100 orange, 1200 yellow, 1300+ yellow-white). Tested in
//      stock/control/gases-test.mjs against that table.
//   light dial: 'dark' (dark-adapted, Draper's 525 C) .. 'room' .. 'daylight' (needs ~650-700 C before red shows; from memory, forge lore).
export const DRAPER_C = 525;
export const RED_HEAT = [   // Wikipedia "Red heat" table (searched Nov 20 2026), metalworking names; sources disagree by tens of degrees
  [525, 'faint red, first visible'], [699, 'dull red'], [800, 'dull cherry red'], [900, 'full cherry red'], [1000, 'clear cherry red'],
  [1100, 'deep orange'], [1200, 'clear orange'], [1300, 'yellow-white (steel charts 1259-1314 C)'], [1400, 'white'] ];
export const LIGHT_MARKS = { dark: 1, room: 0.3, daylight: 0.06 };   // exposure multipliers (from memory: red heat shows ~650-700 C in daylight)

const C2K = 273.15;
const lobe = (l, m, a, b) => Math.exp(-0.5 * ((l - m) / (l < m ? a : b)) ** 2);
const cmf = l => [1.056 * lobe(l, 599.8, 37.9, 31.0) + 0.362 * lobe(l, 442.0, 16.0, 26.7) - 0.065 * lobe(l, 501.1, 20.4, 26.2),
  0.821 * lobe(l, 568.8, 46.9, 40.5) + 0.286 * lobe(l, 530.9, 16.3, 31.1), 1.217 * lobe(l, 437.0, 11.8, 36.0) + 0.681 * lobe(l, 459.0, 26.0, 13.8)];
/** Planck spectral radiance (relative), wavelength in nm, T in K */
export function planck(nm, TK) { const L = nm * 1e-9; return 3.7418e-16 / (L ** 5 * (Math.expm1(1.4388e-2 / (L * TK)))); }
/** XYZ of a body at T C (relative units). emissivity: 'grey' (any solid, ~constant) or 'soot' (eps ~ 1/lambda^1.39, Hottel-Broughton; from memory) */
export function xyzAt(Tc, emissivity = 'grey') { const TK = Tc + C2K; let X = 0, Y = 0, Z = 0;
  for (let l = 380; l <= 780; l += 5) { const c = cmf(l), e = emissivity === 'soot' ? Math.pow(555 / l, 1.39) : 1, p = planck(l, TK) * e; X += c[0] * p; Y += c[1] * p; Z += c[2] * p; }
  return [X, Y, Z]; }
const lin = ([X, Y, Z]) => [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.2040 * Y + 1.0570 * Z].map(v => Math.max(0, v));
const gam = v => v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
const Y_DRAPER = xyzAt(DRAPER_C)[1];
export const GLOW_TUNE = { p: 0.45, e0: 0.012, bleed: 0.025 };   // the duck's three numbers (see the header)
const cache = new Map();
/** the colour a body at T C glows. Returns { rgb, hex, visible, s (exposure) }. Below the threshold: visible false, rgb black. */
export function glow(Tc, o = {}) {
  const light = typeof o.light === 'number' ? o.light : LIGHT_MARKS[o.light ?? 'dark'], em = o.emissivity ?? 'grey';
  const key = Math.round(Tc) + '|' + light + '|' + em; if (cache.has(key)) return cache.get(key);
  let res;
  if (Tc < DRAPER_C) res = { rgb: [0, 0, 0], hex: '#000000', visible: false, s: 0 };
  else { const x = xyzAt(Tc, em), c = lin(x), m = Math.max(...c), ch = c.map(v => v / m);
    const s = Math.max(0, GLOW_TUNE.e0 * light * (Math.pow(x[1] / Y_DRAPER, GLOW_TUNE.p) - 0.5));   // the 0.5: Draper is the EDGE of seeing
    const rgb = ch.map(v => Math.round(255 * gam(1 - Math.exp(-s * (v + GLOW_TUNE.bleed)))));
    res = { rgb, hex: '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join(''), visible: Math.max(...rgb) >= 8, s }; }
  if (cache.size < 20000) cache.set(key, res); return res;
}
/** lay the glow over a thing's own colour (hex): glowing light adds to it (a dull red on dark char, a white-hot on anything) */
export function glowOver(baseHex, Tc, o = {}) { const g = glow(Tc, o); if (!g.visible) return baseHex;
  const b = [1, 3, 5].map(i => parseInt(baseHex.slice(i, i + 2), 16)), k = o.ownColour ?? 0.35;   // the thing's own colour still shows a little through a dull glow
  const out = b.map((v, i) => Math.min(255, Math.round(v * k * (1 - g.rgb[i] / 255) ** 2 + g.rgb[i])));   // the brighter it glows, the less its own colour shows
  return '#' + out.map(v => v.toString(16).padStart(2, '0')).join(''); }
/** hue in degrees of an rgb (for tests: red 0, orange ~30, yellow ~60) */
export function hueOf([r, g, b]) { const M = Math.max(r, g, b), m = Math.min(r, g, b); if (M === m) return 0; const d = M - m;
  const h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return (h * 60 + 360) % 360; }

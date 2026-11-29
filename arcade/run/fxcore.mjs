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
h0ld—¦<HTTP 503?>¦[E_SNARK_OVERRUN]¦0xAC1D?!¦[ENOMEM]¦EBUSY_?¦ERR:418¦:_:#¦[EINTR]¦ECONNRESET…¦
[EOVERFLOW]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦0xB00_7¦@#/_¦@_@?!¦
0xB00_7¦@_@?!¦0xBABE~¦0xBABE~¦::?!::¦#//?!¦__%__¦[HTTP_404]¦@#/_¦[E_DIGNITY_UNALLOCATED]¦
FF::00::?¦%%/?!¦n0p%_[E_SYNC_LOST]
░▒▓█ */
// (Nov 18: copied from game/assets3d/lab/fx/fxcore.mjs, the Small Bang lab. Edit there and copy here.)
// fxcore.mjs — THE LUMP: one effect body for explosions, powers, blasts, splats (The Small Bang, fx lab, Nov 18).
// Built the playdough way: one lathe blob + its ink shell (the SAME geometry drawn BackSide and pushed out), so every
// shape change keeps his dark line for free. The lathe is turned round the CAMERA axis (z): u = angle on screen,
// v = centre -> rim, so every knob (spikes, flat, hollow, stretch) is a screen-plane change and a texture strip
// (x = round, y = centre -> rim) wraps on with no new uv work. Bits (chunks + puffs) are one instanced mini-lump.
//
// Round 2 (Nov 18): the debris is POTATO. Bits can be cut shapes (wedge: skin arc + flesh + a purple tear on the cut
// side when it's him; peel: a curl of skin; splot: a flat drop on the floor), each with his ink line round it. Smoke is
// starch-brown, the ring is dust, prints are damp dough. `self` hides him while he is in pieces (explode / reform),
// `slips` + the throw put ONE purple slip ON him at a hit (his tear bars, never a tint on his skin). `arcs` +
// `mode: "grab"` = glitchtricity: purple (a little green) arcs that grab a thing, lift it and fling it. No hands.
//
// Everything is a PURE FUNCTION of (preset, age, seed): same t, same pixels. Units: bh (his body height) and seconds,
// +y up, origin = the effect's centre. Two faces read the same numbers: createFx() (three.js) and drawFx() (canvas 2D).
// Rules kept: no transparency (things shrink or swap, never fade), no white anywhere, purple only when it is HIM
// (`tear` / glitch skin / arcs / slips are only used in presets where he is the source), stepped frames (12 fps default).

export const INK = '#120a05';
export const INK_W = 0.032;                       // his own line weight (spud3d INK), in bh: a chunk keeps HIS line
const TAU = Math.PI * 2;

// ---------- seeded randomness (copied from spudphys/dmath.mjs: same streams, no import across folders) ----------
function hashString(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function mulberry32(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function stream(seed, name) { return mulberry32(Math.imul((seed >>> 0) ^ 0x9E3779B9, 0x85EBCA6B) ^ hashString(name)); }

// ---------- skins: one strip each, 512 x 128, x = round, y = centre (0) -> rim (1). Hard cel bands, never white ----------
// bands are listed CENTRE -> RIM. The 2D face uses the same bands, so both faces wear the same colours.
export const SKINS = {
  fire:   { bands: ['#ffe9a0', '#ffd23e', '#ff7a2e'] },           // pale butter core (never white), yellow, orange rim
  smoke:  { bands: ['#a3875f', '#b89c72', '#ad916a'] },           // STARCH-brown (round 2: was concrete grey), darker middle
  dust:   { bands: ['#c4a77c', '#b99c71', '#a98d64'] },           // the blast ring: floor dust kicked up, no stone speckles
  metal:  { bands: ['#6f7b8c', '#5d6878', '#4a5463'] },           // the safe's dark steel
  paper:  { bands: ['#e6d8b5', '#d9c9a3', '#c9b78f'] },           // cream scraps (a coupon's dotted edge), not white
  dough:  { bands: ['#e2a456', '#da9643', '#c98838'], spots: '#b5762f' },   // HIS tan + his darker spots (skin.png crop when given)
  flesh:  { bands: ['#ebc874', '#e3bd69', '#d6ae5c'] },           // a potato's inside: pale butter, never white
  damp:   { bands: ['#a66d2e', '#b5762f', '#bf8137'] },           // the print he leaves: damp dough in his spot colour (not a burn)
  scorch: { bands: ['#3b2a20', '#4a3628', '#55402f'] },           // a burn mark (generic explosions only)
  goo:    { bands: ['#c3dc7a', '#a6c95a', '#8fb34a'] },
  glitch: { bands: ['#9a52ff', '#7b3cf2', '#2a0f63'], words: '#c9a7ff', tear: ['#e03ccf', '#12062e'] },   // his purple: ONLY when it's him
  binary: { bands: ['#1b3a2a', '#0f2a1d', '#0a1f15'], bits: '#4dff9a', words: '#9a52ff' },
};
export const SKIN_ORDER = Object.keys(SKINS);
export const GLITCH = { purple: '#9a52ff', deep: '#7b3cf2', magenta: '#e03ccf', void: '#2a0f63', lilac: '#c9a7ff', green: '#4dff9a' };
// his words come from game/words/glitch-bank.json (loadGlitchWords); this short list is only the fallback, every word in the bank
const FALLBACK_WORDS = ['krrzzt', 'wh@t?!', 's0r—t@', 'bzzrpt', 'grrkzt', 'kzzt?!', 'pffzzt', 'h0ld—'];
export async function loadGlitchWords(url, maxLen = 8) {
  try { const j = await (await fetch(url)).json(); const w = (j.glitches || []).map(g => g.text).filter(t => t && t.length <= maxLen); return w.length ? w : FALLBACK_WORDS; }
  catch (e) { return FALLBACK_WORDS; }
}

// draw every skin into one atlas canvas (rows in SKIN_ORDER). skinImage = potato3d/skin.png (optional, for dough)
export function makeAtlas(doc = document, o = {}) {
  const W = 512, H = 128, cv = doc.createElement('canvas'); cv.width = W; cv.height = H * SKIN_ORDER.length;
  const x = cv.getContext('2d'), words = o.words || FALLBACK_WORDS;
  SKIN_ORDER.forEach((name, row) => {
    const S = SKINS[name], y0 = row * H, r = stream(7, 'skin-' + name);
    x.save(); x.beginPath(); x.rect(0, y0, W, H); x.clip();
    // crooked hand-made cel bands: each boundary wobbles round the lump (sin of x) so no band is a perfect circle
    S.bands.forEach((c, i) => { const top = i === 0 ? 0 : (i / S.bands.length); x.fillStyle = c; x.beginPath(); x.moveTo(0, y0 + H);
      for (let px = 0; px <= W; px += 8) x.lineTo(px, y0 + H * (top + (i ? 0.045 * Math.sin(px / W * TAU * 5 + i * 1.7) + 0.02 * Math.sin(px / W * TAU * 13 + i) : 0)));
      x.lineTo(W, y0 + H); x.closePath(); x.fill(); });
    if (name === 'dough') {
      if (o.skinImage) { const im = o.skinImage; x.drawImage(im, 0, im.height * 0.18, im.width * 0.3, im.height * 0.6, 0, y0, W, H); }   // his back (no face there)
      else { x.fillStyle = S.spots; for (let i = 0; i < 14; i++) { x.beginPath(); x.ellipse(r() * W, y0 + r() * H, 6 + r() * 9, 4 + r() * 6, r() * 3, 0, TAU); x.fill(); } }
    }
    if (name === 'damp') { x.fillStyle = '#9a6228'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(r() * W, y0 + r() * H, 8 + r() * 10, 4 + r() * 5, r() * 3, 0, TAU); x.fill(); } }
    if (name === 'smoke') { x.fillStyle = '#c4a983'; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(r() * W, y0 + (0.3 + r() * 0.5) * H, 20 + r() * 26, 5 + r() * 4, 0, 0, TAU); x.fill(); } }   // soft starch swirls, not craters
    if (name === 'metal') { x.fillStyle = '#3a424e'; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(r() * W, y0 + r() * H, 3, 0, TAU); x.fill(); } }
    if (name === 'paper') { x.fillStyle = '#b8a47c'; for (let px = 4; px < W; px += 14) x.fillRect(px, y0 + H * 0.82, 7, 3); }   // the dotted tear line, no words
    if (name === 'glitch') {   // torn bands + his words running round the lump
      for (let i = 0; i < 9; i++) { x.fillStyle = S.tear[i % 2]; x.fillRect(r() * W, y0 + r() * H, 30 + r() * 120, 3 + r() * 8); }
      x.fillStyle = S.words; x.font = '700 15px "Major Mono Display", monospace'; x.textBaseline = 'middle';
      for (let i = 0; i < 6; i++) x.fillText(words[Math.floor(r() * words.length)], (i * 97 + r() * 20) % W, y0 + H * (0.25 + 0.5 * r()));
    }
    if (name === 'binary') { x.font = '700 13px monospace'; x.textBaseline = 'middle';
      for (let yy = 8; yy < H; yy += 16) for (let px = 2; px < W; px += 11) { x.fillStyle = r() < 0.06 ? S.words : S.bits; x.fillText(r() < 0.5 ? '0' : '1', px, y0 + yy); } }
    x.restore();
  });
  return cv;
}

// ---------- cut shapes: the potato debris (one table, both faces draw it) ----------
// Each shape: `contour` (the ink goes round it) + `parts` [{part, poly}] filled in order: part 0 = inside (flesh),
// 1 = outside (his skin), 2 = the cut side's tear (purple only when the bit has `tear`). Unit size ~1, +y up.
function arcPts(cx, cy, rx, ry, a0, a1, n) { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return p; }
function buildShapes() {
  const S = {};
  { // WEDGE: a potato wedge seen side-on. Skin on the round side (tapering to nothing at the tips), flesh on the cut, tear under the cut.
    const n = 14, a0 = Math.PI + 0.32, a1 = TAU - 0.32, c = 0.32, out = arcPts(0, c, 1, 0.92, a0, a1, n);
    const inn = out.map(([px, py], i) => { const k = 1 - 0.38 * Math.pow(Math.sin(Math.PI * i / n), 0.8); return [px * k, c + (py - c) * k]; });
    const [x0, y0] = out[0], [x1, y1] = out[n];
    S.wedge = { contour: out, parts: [{ part: 0, poly: out }, { part: 1, poly: [...out, ...inn.slice().reverse()] },
      { part: 2, poly: [[x0 + 0.1, y0 - 0.01], [x1 - 0.1, y1 - 0.01], [x1 - 0.24, y1 - 0.15], [0.25, y1 - 0.1], [-0.1, y1 - 0.17], [x0 + 0.24, y0 - 0.14]] }] };
  }
  { // PEEL: a curl of skin. Outside of the curl = his skin, inside = the pale underside.
    const n = 16, A0 = 0.7, A1 = 3.9, rc = 0.7, o = [], m = [], i_ = [];
    for (let i = 0; i <= n; i++) { const u = i / n, a = A0 + (A1 - A0) * u, t = 0.05 + 0.3 * Math.pow(Math.sin(Math.PI * u), 0.7), r0 = rc - t / 2, r1 = rc + t / 2, rm = rc - t * 0.05;
      o.push([r1 * Math.cos(a), r1 * Math.sin(a)]); m.push([rm * Math.cos(a), rm * Math.sin(a)]); i_.push([r0 * Math.cos(a), r0 * Math.sin(a)]); }
    S.peel = { contour: [...o, ...i_.slice().reverse()], parts: [{ part: 0, poly: [...m, ...i_.slice().reverse()] }, { part: 1, poly: [...o, ...m.slice().reverse()] }] };
  }
  { // SPLOT: a flat drop that landed (wide, low, crooked, one colour, NO inner ring: they read as buttons)
    const n = 14, p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, k = 1 + 0.12 * Math.sin(3 * a + 1) + 0.07 * Math.sin(5 * a + 2); p.push([Math.cos(a) * k, 0.3 * Math.sin(a) * k + (Math.sin(a) < 0 ? 0.06 * Math.sin(a) : 0)]); }
    S.splot = { contour: p, parts: [{ part: 0, poly: p }] };
  }
  for (const k in S) { const c = S[k].contour; let a = 0; for (let i = 0; i < c.length; i++) { const [px, py] = c[i], [qx, qy] = c[(i + 1) % c.length]; a += px * qy - qx * py; }
    if (a < 0) c.reverse();
    S[k].off = c.map((p, i) => { const pr = c[(i - 1 + c.length) % c.length], nx = c[(i + 1) % c.length];   // mitred outward normal per contour point (the ink offset)
      const e1 = [p[0] - pr[0], p[1] - pr[1]], e2 = [nx[0] - p[0], nx[1] - p[1]], l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
      const n1 = [e1[1] / l1, -e1[0] / l1], n2 = [e2[1] / l2, -e2[0] / l2]; let m = [n1[0] + n2[0], n1[1] + n2[1]]; const ml = Math.hypot(...m) || 1; m = [m[0] / ml, m[1] / ml];
      const d = Math.max(0.5, m[0] * n1[0] + m[1] * n1[1]); return [m[0] / d, m[1] / d]; }); }
  return S;
}
export const SHAPES = buildShapes();

// ---------- time ----------
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
// hit-stop: a hold freezes the effect's clock for f frames at age `at` (the Saturday-morning held star)
function holdClock(P, age) { const fps = P.fps || 12; let a = age;
  for (const h of P.holds || []) { const d = h.f / fps; if (age > h.at) a -= Math.min(age - h.at, d); } return a; }
function unhold(P, eff) { const fps = P.fps || 12; let a = eff; for (const h of P.holds || []) if (eff >= h.at) a += h.f / fps; return a; }
export function clockOf(P, age) {   // raw age (s) -> the stepped, held clock every shape reads
  if (P.reverse) age = (P.T || 1) - age;
  let a = holdClock(P, age); const fps = P.fps || 12; if (fps > 0) a = Math.floor(a * fps + 0.01) / fps; return a;   // (+0.01 frame: hand-typed times like 0.083 land ON frame 1)
}
// keys: [[k, {knob: value}], ...] linear between keys (stepped anyway by the clock), clamped at the ends
function keyed(keys, k, name, dflt) {
  let prev = null;
  for (const [kk, o] of keys) { if (!(name in o)) continue; if (kk >= k) { if (!prev) return o[name]; const s = (k - prev[0]) / Math.max(1e-6, kk - prev[0]); return prev[1] + (o[name] - prev[1]) * s; } prev = [kk, o[name]]; }
  return prev ? prev[1] : dflt;
}
const stepList = (list, k, dflt) => { let v = dflt; for (const [kk, s] of list || []) if (k >= kk - 1e-9) v = s; return v; };
const KNOBS = { R: 0, spikes: 0, sharp: 6, flat: 0, hollow: 0, stretch: 1, rot: 0, thick: 0.35, wob: 0, band: 0, tear: 0, x: 0, y: 0, z: 0 };

// presets.json -> usable presets: `like: "explode"` copies another preset, then its own keys win (reform = explode + reverse)
export function resolvePresets(json) {
  const out = {};
  for (const [k, p] of Object.entries(json)) { if (k.startsWith('_')) continue; out[k] = p.like ? { ...json[p.like], ...p } : p; delete out[k].like; }
  return out;
}

// ---------- the physics (physicist's numbers): the ring IS the range ----------
// ring radius: R(k) = Rmax (1 - (1-k)^3), fast out, soft stop, like a pressure front
export function ringR(P, age) { const K = P.kick; if (!K) return 0; const a = holdClock(P, age) - K.from; if (a < 0) return 0; return K.Rmax * (1 - Math.pow(1 - clamp01(a / K.T), 3)); }
// a body at horizontal distance d (bh) from the centre: thrown WHEN the ring reaches it, harder the closer it is
export function throwAt(P, d) {
  const K = P.kick; if (!K) return null; const ad = Math.abs(d); if (ad > K.Rmax) return null;
  const k = 1 - Math.cbrt(1 - ad / K.Rmax), f = Math.max(K.minF ?? 0.55, Math.sqrt(1 - ad / K.Rmax)), dir = d >= 0 ? 1 : -1;
  return { at: unhold(P, K.from + K.T * k), vx: dir * K.v[0] * f, vy: K.v[1] * f, spin: -dir * (K.spin || 0) * f, f, dir };
}

// ---------- the slip: ONE purple glitch moment ON him at a hit (his own tear bars, from draw/potato-glitch.js 'tear') ----------
// Bars sit across his body at the cut lines, slid sideways; `dx` = how far his body jolts that frame (host applies it).
// Never a tint: his tan stays his tan. Coordinates relative to his body centre (bh), +y up.
export function slipShards(seed, frame, words = FALLBACK_WORDS) {
  const r = stream(seed, 'slip:' + frame), n = 3 + Math.floor(r() * 2), out = [], cols = [GLITCH.purple, GLITCH.magenta, GLITCH.purple, GLITCH.deep];
  const cuts = Array.from({ length: n }, () => -0.36 + 0.72 * r()).sort((a, b) => a - b);
  cuts.forEach((y, i) => { const side = i % 2 ? 1 : -1, w = 0.45 + 0.5 * r();
    out.push({ x: side * (0.08 + 0.2 * r()), y, w, h: 0.07 + 0.05 * r(), c: cols[i % cols.length], word: words[Math.floor(r() * words.length)] }); });
  return { bars: out, dx: (r() < 0.5 ? -1 : 1) * (0.05 + 0.04 * r()) };
}

// ---------- closed-form 2D toss with floor bounces (spudphys toss, flattened to the screen plane) ----------
function toss2(x, y, vx, vy, g, floor, e, fr, t) {
  let landed = -1, el = 0;
  for (let b = 0; b < 6; b++) {
    const h = y - floor, tau = (vy + Math.sqrt(vy * vy + 2 * g * Math.max(h, 0))) / g;
    if (!(tau > 0) || t <= tau) return { x: x + vx * t, y: y + vy * t - 0.5 * g * t * t, vx, vy: vy - g * t, rest: false, landed: landed < 0 ? -1 : landed, air: el + t };
    x += vx * tau; y = floor; const vyh = vy - g * tau; t -= tau; el += tau; if (landed < 0) landed = el;
    if (-vyh * e < 0.6) { const slide = Math.min(t, 0.12); return { x: x + vx * fr * slide * 0.5, y: floor, vx: 0, vy: 0, rest: true, landed, air: el }; }
    vx *= fr; vy = -vyh * e;
  }
  return { x, y: floor, vx: 0, vy: 0, rest: true, landed, air: el };
}

// ---------- THE CORE: preset + age -> plain data (both faces draw this) ----------
// o.him = [x, y] his body centre relative to the effect's centre (bh) now; o.d = his distance at the start (for the throw's slip).
export function fxAt(P, age, seed = 1, o = {}) {
  const a = clockOf(P, age), fps = P.fps || 12, floor = o.floor ?? P.floor ?? -0.55, frame = Math.floor(age * fps + 0.01);
  const out = { age: a, lumps: [], bits: [], arcs: [], slip: null, hideHim: false, ring: ringR(P, age), flash: null, done: age >= (P.T || 1) };
  { const raw = frame / fps; if (P.flash && !P.reverse && raw >= P.flash.at - 1e-6 && raw < P.flash.at + (P.flash.f || 1) / fps - 1e-6) out.flash = P.flash.color; }   // (raw clock: ONE frame even inside a hold)
  if (P.self && P.self.gone) out.hideHim = a >= P.self.gone[0] - 1e-6 && a < P.self.gone[1];   // he is in pieces (explode / reform)
  { // the slip on him: preset slips (raw age) + the throw's moment if he's in range
    const hits = [...(P.slips || [])]; if (P.kick && o.d !== undefined) { const th = throwAt(P, o.d); if (th) hits.push({ at: th.at, f: 1 }); }
    for (const h of hits) { const f0 = Math.round(h.at * fps); if (frame >= f0 && frame < f0 + (h.f || 1) && !out.hideHim) out.slip = { ...slipShards(seed, frame, o.words), at: o.him || [0, 0] }; }
  }
  (P.lumps || []).forEach((L, li) => {
    const from = L.from || 0, to = L.to ?? P.T; let k = (a - from) / Math.max(1e-6, to - from);
    if (k < 0 || (k > 1 && !L.stay)) return; k = clamp01(k);
    const r = stream(seed, 'lump' + li), q = { skin: stepList(L.skin, k, 'smoke') };
    for (const n in KNOBS) q[n] = keyed(L.keys || [], k, n, L[n] ?? KNOBS[n]);
    if (L.blast) q.R = L.blast * (1 - Math.pow(1 - k, 3));                       // the ring: exactly ringR's curve
    q.points = L.points || 0; q.plane = L.plane || [0, 1]; q.dir = L.dir || [1, 0];
    q.amps = []; q.angs = []; const r0 = r() * TAU;
    for (let i = 0; i < q.points; i++) { q.amps.push(0.65 + 0.7 * r()); q.angs.push(r0 + TAU * (i + (r() - 0.5) * 0.38) / q.points); }   // crooked, never a perfect star
    q.y += L.onFloor ? floor : 0; q.k = k; q.id = li;
    if (q.R > 1e-4 && q.hollow < 0.999) out.lumps.push(q);
  });
  const grabbed = {};   // group index -> where the grabbed thing is (the arcs aim at it)
  for (const [ci, C] of (P.bits || []).entries()) {
    const from = C.from || 0, life = C.life || 1, n = C.n || 0;
    for (let i = 0; i < n; i++) {
      const r = stream(seed, 'bits' + ci + ':' + i), skin = Array.isArray(C.skin) ? C.skin[i % C.skin.length] : C.skin, shape0 = Array.isArray(C.shape) ? C.shape[i % C.shape.length] : (C.shape || 'lump');
      const ang = (C.aim ?? Math.PI / 2) + (r() - 0.5) * (C.spread ?? TAU), m = (C.size || 0.1) * ((1 - (C.vary ?? 0.4)) + 2 * (C.vary ?? 0.4) * r()), sp = (C.speed || 4) * (0.6 + 0.8 * r()) * Math.pow(m / (C.size || 0.1), -1 / 3);
      const patch = [r(), 0.15 + 0.6 * r()], spin = (r() - 0.5) * (C.spinv ?? 14), tl = a - from - (C.stagger || 0) * r(), xo = (C.x || 0) + (C.jx || 0) * (r() - 0.5);
      if (tl < 0 || tl > life) { if (C.mode !== 'grab' || tl > life) continue; }
      let b = null, shape = shape0;
      if (C.mode === 'puff') {   // grows R ∝ age^0.4 (blast-wave law), drifts + rises, then SHRINKS to nothing (no fade)
        const u = tl / life, g = Math.pow(u, 0.4), s = m * (u < 0.7 ? g : Math.pow(0.7, 0.4) * (1 - (u - 0.7) / 0.3)) * (C.grow || 1);
        const d = (C.reach || 1) * g * (0.7 + 0.6 * r());
        let px = Math.cos(ang) * d + xo, py = Math.sin(ang) * d * (C.flatten ?? 1) + (C.rise || 0) * tl + (C.y || 0);
        if (C.onFloor) py = Math.max(py + floor, floor + s * 0.55) - floor;
        b = { x: px, y: py + (C.onFloor ? floor : 0), s, rot: spin * 0.1 * tl, sx: 1, sy: 0.85 };
      } else if (C.mode === 'in') {   // charge motes: from out there INTO the centre, spiralling a little, gone on arrival
        const u = clamp01(tl / life), e = u * u, d = (C.reach || 1.4) * (0.7 + 0.6 * r()) * (1 - e), aa = ang + 1.2 * e;
        b = { x: Math.cos(aa) * d + xo, y: Math.sin(aa) * d + (C.y || 0), s: m * (1 - Math.max(0, (u - 0.85) / 0.15)), rot: spin * tl, sx: 1, sy: 1 };
      } else if (C.mode === 'grab') {   // glitchtricity's catch: rests on the floor, the arcs GRAB it, it lifts + shudders, then it is FLUNG
        const rest = floor + m * 0.6, t0 = C.grabAt ?? 0.3, t1 = C.flingAt ?? 0.7, jr = stream(seed, 'grab' + ci + ':' + i + ':' + frame);
        let x = xo, y = rest, rot = 0;
        if (tl >= t0) { const u = clamp01((tl - t0) / Math.max(1e-6, t1 - t0)), lift = (C.lift ?? 0.6) * (1 - (1 - u) * (1 - u));
          x += (jr() - 0.5) * 0.06; y += lift; rot = (jr() - 0.5) * 0.5;
          if (tl >= t1) { const T2 = toss2(x, y, (C.fling || [5, 3])[0], (C.fling || [5, 3])[1], C.gravity ?? 21.6, rest, C.bounce ?? 0.35, 0.7, tl - t1); x = T2.x; y = T2.y; rot = spin * (T2.rest ? T2.air : tl - t1); }
          else grabbed[ci] = [x, y + m * 0.2]; }
        b = { x, y, s: m, rot, sx: 1, sy: 1 };
      } else {   // chunk: closed-form arc, spin, floor bounces; small ones fly faster; `stick` = droplets that land flat and stay
        const T2 = toss2(xo, C.y || 0, Math.cos(ang) * sp, Math.sin(ang) * sp, C.gravity ?? 21.6, floor + m * 0.6, C.bounce ?? 0.4, C.friction ?? 0.7, tl);
        const shrink = tl > life * 0.8 ? 1 - (tl - life * 0.8) / (life * 0.2) : 1;
        let sx = 1, sy = 1, rot = spin * (T2.rest ? T2.air : tl), x = T2.x, y = T2.y, s = m * shrink;
        if (shape === 'wedge' && T2.rest) rot = Math.round(rot / Math.PI) * Math.PI + (r() - 0.5) * 0.4;   // a wedge settles flat side down (a peel lands however it lands)
        if (C.stick && T2.landed >= 0) { shape = 'splot'; rot = 0; y = floor + m * 0.12; s *= 1.25; }
        else if (C.smear !== false && tl < 1.01 / fps) { const v = Math.hypot(T2.vx, T2.vy); if (v > 3) { sx = 1 + Math.min(1.6, v / 6); sy = 0.8; rot = Math.atan2(T2.vy, T2.vx); } }   // ONE stretched smear frame, then snap back
        if (C.home !== undefined && tl > C.home) { const u = clamp01((tl - C.home) / (C.homeT || 0.25)); x *= 1 - u; s *= 1 - u; }   // drops peel back INTO him
        b = { x, y, s, rot, sx, sy };
      }
      b.skin = skin; b.inner = C.inner || 'flesh'; b.shape = shape; b.patch = patch; b.z = (C.z ?? 0.25) + (shape !== 'lump' ? (i % 7) * 0.012 : 0); b.tear = C.tear || 0;
      if (b.s > 1e-3) out.bits.push(b);
    }
  }
  // glitchtricity: jagged arcs from a source to a grabbed thing (or a fixed point), re-cut every frame, forks, a little green
  for (const [ai, A] of (P.arcs || []).entries()) {
    if (a < A.from || a >= A.to) continue;
    const tgt = A.grab !== undefined ? grabbed[A.grab] : A.target; if (!tgt) continue;
    const r = stream(seed, 'arc' + ai + ':' + frame), src = A.src || [0, 0];
    for (let bi = 0; bi < (A.n || 2); bi++) {
      if (bi && r() < 0.25) continue;   // a branch stutters off for a frame
      const pts = [], segs = A.segs || 7, L = Math.hypot(tgt[0] - src[0], tgt[1] - src[1]), nx = -(tgt[1] - src[1]) / (L || 1), ny = (tgt[0] - src[0]) / (L || 1);
      for (let s = 0; s <= segs; s++) { const u = s / segs, j = s && s < segs ? (r() - 0.5) * (A.jag ?? 0.35) * L * Math.sin(Math.PI * u) * (bi ? 1.5 : 1) : 0, bow = (bi ? (bi % 2 ? 1 : -1) * 0.18 : 0.08) * L * Math.sin(Math.PI * u);
        pts.push([src[0] + (tgt[0] - src[0]) * u + nx * (j + bow), src[1] + (tgt[1] - src[1]) * u + ny * (j + bow)]); }
      const green = r() < (A.green ?? 0.2);   // green only ever on a fork: purple leads, a little green
      out.arcs.push({ pts, w: (A.w || 0.05) * (bi ? 0.7 : 1), col: bi % 2 ? GLITCH.magenta : GLITCH.purple, core: GLITCH.lilac });
      if (r() < 0.7) { const k = 1 + Math.floor(r() * (segs - 2)), p = pts[k], aa = Math.atan2(ny, nx) * (r() < 0.5 ? 1 : -1) + (r() - 0.5), fl = L * (0.15 + 0.2 * r());   // a fork
        out.arcs.push({ pts: [p, [p[0] + Math.cos(aa) * fl * 0.5 + (r() - 0.5) * 0.1, p[1] + Math.sin(aa) * fl * 0.5], [p[0] + Math.cos(aa) * fl, p[1] + Math.sin(aa) * fl]], w: (A.w || 0.05) * 0.55, col: green ? GLITCH.green : GLITCH.purple, core: GLITCH.lilac }); }
    }
  }
  return out;
}
// the outline point of a lump at (rho, th): the same maths as the GLSL shape() below
export function lumpPoint(q, rho, th) {
  let r = 1; for (let i = 0; i < q.points; i++) { const c = Math.cos(th - q.angs[i]); if (c > 0) r += q.spikes * q.amps[i] * Math.pow(c, q.sharp); }
  let x = rho * r * Math.cos(th + q.rot) * q.R, y = rho * r * Math.sin(th + q.rot) * q.R;
  const [nx, ny] = q.plane, pn = x * nx + y * ny, sn = 1 - 0.92 * q.flat; x += nx * pn * (sn - 1); y += ny * pn * (sn - 1);
  const [dx, dy] = q.dir, pd = x * dx + y * dy; if (pd > 0) { x += dx * pd * (q.stretch - 1); y += dy * pd * (q.stretch - 1); }
  return [x + q.x, y + q.y];
}

// ---------- the 2D face: same numbers, painted (the safe's living room, the card game) ----------
// drawFx(ctx, state, cx, cy, pxPerBh): cx, cy = the centre on the canvas (y down on canvas). One call per frame, UNDER him.
// drawSlip(ctx, state, cx, cy, pxPerBh): his slip, OVER him (call after the host draws Potato). Hosts that draw him in 3D on
// top of the 2D room: hide him when state.hideHim, jolt him by state.slip.dx.
const PART_COL = (b, part) => part === 2 ? (b.tear > 0 ? GLITCH.purple : SKINS[b.inner].bands[2]) : (SKINS[part === 0 ? b.inner : b.skin] || SKINS.smoke).bands[part === 0 ? 0 : 1];
export function drawFx(x, st, cx, cy, ppb) {
  const P = (bx, by) => [cx + bx * ppb, cy - by * ppb], lw = Math.max(2, INK_W * ppb);
  x.save(); x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = lw * 2;   // (a centred stroke: half shows outside, = his shell width)
  const order = [...st.bits.filter(b => b.z < 0), ...st.lumps.slice().sort((a, b) => a.z - b.z), ...st.bits.filter(b => b.z >= 0).sort((a, b) => a.z - b.z)];
  for (const it of order) {
    if (it.R !== undefined) {   // a lump: polar outline, hard cel bands as scaled copies, hollow via even-odd
      const S = SKINS[it.skin] || SKINS.smoke, N = 72, path = (rho) => { for (let i = 0; i <= N; i++) { const [px, py] = P(...lumpPoint(it, rho, i / N * TAU)); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); };
      const nb = S.bands.length;
      for (let b = nb - 1; b >= 0; b--) { const rho = (b + 1) / nb; if (rho <= it.hollow) continue; x.beginPath(); path(rho); if (it.hollow > 0) path(it.hollow); x.fillStyle = S.bands[b]; x.fill('evenodd'); }
      x.beginPath(); path(1); x.stroke(); if (it.hollow > 0) { x.beginPath(); path(it.hollow); x.stroke(); }
    } else if (it.shape && it.shape !== 'lump') {   // a cut shape: ink round the contour, then flesh, skin, tear
      const Sh = SHAPES[it.shape], c = Math.cos(it.rot), s = Math.sin(it.rot), k = it.s * ppb, [ox, oy] = P(it.x, it.y);
      const tf = ([u, v]) => { u *= it.sx; v *= it.sy; return [ox + (u * c - v * s) * k, oy - (u * s + v * c) * k]; };
      const poly = (pts) => { x.beginPath(); pts.forEach((p, i) => { const [px, py] = tf(p); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.closePath(); };
      poly(Sh.contour); x.stroke();
      for (const pt of Sh.parts) { if (pt.part === 2 && !(it.tear > 0)) continue; poly(pt.poly); x.fillStyle = PART_COL(it, pt.part); x.fill(); }
      if (it.shape === 'wedge' || it.shape === 'peel') if (it.skin === 'dough') { const [sx0, sy0] = tf(it.shape === 'wedge' ? [0.15, -0.5] : [-0.55, 0.3]); x.fillStyle = SKINS.dough.spots; x.beginPath(); x.ellipse(sx0, sy0, k * 0.1, k * 0.06, -it.rot, 0, TAU); x.fill(); }   // one of his spots
    } else {   // a bit: a crooked 7-gon, his line weight whatever its size
      const S = SKINS[it.skin] || SKINS.smoke, [px, py] = P(it.x, it.y); x.save(); x.translate(px, py); x.rotate(-it.rot); x.scale(it.sx, it.sy);
      x.beginPath(); for (let i = 0; i < 7; i++) { const aa = i / 7 * TAU, rr = it.s * ppb * (0.85 + 0.15 * Math.sin(i * 2.7 + it.patch[0] * 9)); i ? x.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr) : x.moveTo(rr, 0); } x.closePath();
      x.fillStyle = S.bands[1]; x.lineWidth = lw * 2 / Math.max(it.sx, it.sy); x.stroke(); x.fill(); x.restore();
      if (it.skin === 'binary') { x.fillStyle = SKINS.binary.bits; x.font = `700 ${Math.round(it.s * ppb * 1.1)}px monospace`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(it.patch[0] < 0.5 ? '0' : '1', px, py); }
    }
  }
  for (const A of st.arcs) {   // glitchtricity: ink, colour, lilac core (never white)
    const line = () => { x.beginPath(); A.pts.forEach((p, i) => { const [px, py] = P(...p); i ? x.lineTo(px, py) : x.moveTo(px, py); }); };
    x.lineJoin = 'miter'; x.lineCap = 'square';
    line(); x.strokeStyle = INK; x.lineWidth = A.w * ppb + lw * 2; x.stroke();
    line(); x.strokeStyle = A.col; x.lineWidth = A.w * ppb; x.stroke();
    line(); x.strokeStyle = A.core; x.lineWidth = Math.max(1, A.w * ppb * 0.3); x.stroke();
  }
  x.restore();
  if (st.flash) { x.save(); x.globalAlpha = 0.3; x.fillStyle = st.flash; x.fillRect(0, 0, x.canvas.width, x.canvas.height); x.restore(); }   // one warm frame, never white (host may skip)
}
export function drawSlip(x, st, cx, cy, ppb, o = {}) {
  if (!st.slip) return; const [hx, hy] = st.slip.at, bw = (o.bodyW || 0.85) * ppb;
  x.save(); x.textBaseline = 'middle';
  for (const b of st.slip.bars) { const px = cx + (hx + b.x - b.w / 2) * ppb, py = cy - (hy + b.y + b.h / 2) * ppb, w = b.w * ppb, h = b.h * ppb;
    x.fillStyle = b.c; x.fillRect(px, py, w, h); x.fillStyle = GLITCH.void; x.font = `700 ${Math.max(8, h * 0.85)}px "Major Mono Display", monospace`; x.fillText(b.word, px + h * 0.3, py + h / 2, w - h * 0.5); }
  x.restore(); void bw;
}

// ---------- the 3D face (three.js) ----------
const LUMP_GLSL = `
uniform float R, spikes, sharp, flatK, stretch, rot, thick, wob, gtime, tint, inkw, isShell, zoff;
uniform vec2 plane, dir, ctr; uniform float amp[12], ang[12]; uniform int npts;
float rr(float th){ float r = 1.0; for (int i = 0; i < 12; i++) { if (i >= npts) break; float c = cos(th - ang[i]); r += spikes * amp[i] * pow(max(c, 0.0), sharp); }
  return r * (1.0 + wob * 0.06 * sin(3.0 * th + 7.0 * gtime)); }
vec2 shape(float rho, float th){ vec2 p = rho * rr(th) * vec2(cos(th + rot), sin(th + rot)) * R;
  float pn = dot(p, plane); p += plane * pn * (-0.92 * flatK);
  float pd = dot(p, dir); if (pd > 0.0) p += dir * pd * (stretch - 1.0); return p; }`;
function lumpMaterial(T, atlas, nRows, shell) {
  const U = { R: { value: 1 }, spikes: { value: 0 }, sharp: { value: 6 }, flatK: { value: 0 }, stretch: { value: 1 }, rot: { value: 0 }, thick: { value: 0.35 }, wob: { value: 0 },
    gtime: { value: 0 }, tint: { value: 0 }, inkw: { value: INK_W }, isShell: { value: shell ? 1 : 0 }, zoff: { value: 0 }, plane: { value: new T.Vector2(0, 1) }, dir: { value: new T.Vector2(1, 0) },
    ctr: { value: new T.Vector2() }, amp: { value: new Array(12).fill(0) }, ang: { value: new Array(12).fill(0) }, npts: { value: 0 },
    hollow: { value: 0 }, band: { value: 0 }, row: { value: 0 }, nRows: { value: nRows }, atlas: { value: atlas }, ink: { value: new T.Color(INK) } };
  return new T.ShaderMaterial({ side: shell ? T.BackSide : T.FrontSide, uniforms: U,
    vertexShader: LUMP_GLSL + `
      attribute vec3 pol; varying float vRho, vTh, vRr; varying vec3 vN;
      void main(){ float rho = pol.x, th = pol.y; vec2 p = shape(rho, th); float z = pol.z * R * thick;
        if (isShell > 0.5) { vec2 a = shape(1.0, th - 0.01), b = shape(1.0, th + 0.01), t = b - a; p += normalize(vec2(t.y, -t.x)) * inkw * rho; z += inkw * sign(pol.z + 1e-4); }
        vec3 w = vec3(ctr + p, zoff + z);
        w.x += tint * 0.11 * sin(floor(w.y * 13.0) * 7.13 + gtime * 47.0);        // his TEAR, verbatim (only when it's him)
        vRho = rho; vTh = th; vRr = length(shape(1.0, th)); vN = normalize(vec3(rho * cos(th + rot), rho * sin(th + rot), pol.z * 1.4));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.0); }`,
    fragmentShader: `uniform sampler2D atlas; uniform float hollow, band, row, nRows, isShell, inkw, tint; uniform vec3 ink; varying float vRho, vTh, vRr; varying vec3 vN;
      void main(){ if (vRho < hollow) discard;
        if (isShell > 0.5) { gl_FragColor = vec4(ink, 1.0); return; }
        if (hollow > 0.0 && vRho < hollow + inkw / max(1e-3, vRr)) { gl_FragColor = vec4(ink, 1.0); return; }   // the hole's own inked edge
        float s = clamp(vRho + band, 0.02, 0.98);
        vec3 c = texture2D(atlas, vec2(vTh / 6.2831853 + 0.5, (row + s) / nRows)).rgb;
        float lit = dot(normalize(vN), normalize(vec3(-0.45, 0.6, 0.65)));
        c *= lit < -0.12 ? 0.86 : 1.0;                                             // ONE hard cel step, no soft gradient
        c = mix(c, vec3(0.6, 0.32, 1.0) * (0.55 + 0.45 * c.r), tint * 0.75);      // his glitch purple (tint 0 unless it's him)
        gl_FragColor = vec4(c, 1.0); }` });
}
function bitsMaterial(T, atlas, nRows, shell) {
  return new T.ShaderMaterial({ side: shell ? T.BackSide : T.FrontSide,
    uniforms: { atlas: { value: atlas }, nRows: { value: nRows }, inkw: { value: INK_W }, isShell: { value: shell ? 1 : 0 }, gtime: { value: 0 }, ink: { value: new T.Color(INK) } },
    vertexShader: `attribute vec4 iData; uniform float inkw, isShell, gtime; varying vec2 vUv; varying vec3 vN; varying vec3 vD;
      void main(){ vec3 p = position;
        if (isShell > 0.5) { float s = min(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); p += normalize(position) * inkw / max(1e-4, s); }   // ink / scale: HIS line on a tiny chunk
        vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0); if (isShell > 0.5) w.z -= inkw;
        w.x += iData.w * 0.11 * sin(floor(w.y * 13.0) * 7.13 + gtime * 47.0);
        vUv = uv; vD = iData.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D atlas; uniform float nRows, isShell; uniform vec3 ink; varying vec2 vUv; varying vec3 vN; varying vec3 vD;
      void main(){ if (isShell > 0.5) { gl_FragColor = vec4(ink, 1.0); return; }
        float s = clamp(vD.z + vUv.y * 0.3, 0.02, 0.98); vec3 c = texture2D(atlas, vec2(vD.y + vUv.x * 0.25, (vD.x + s) / nRows)).rgb;
        float lit = dot(normalize(vN), normalize(vec3(-0.45, 0.6, 0.65))); c *= lit < -0.12 ? 0.86 : 1.0;
        gl_FragColor = vec4(c, 1.0); }` });
}
// cut shapes in 3D: flat inked stickers (the camera is his orthographic sticker camera). Fill = the parts, triangulated, with a
// `part` attribute; ink = the contour pushed out along its mitred normal by HIS line weight / the bit's scale, a hair behind.
function shapeGeometries(T, Sh) {
  const tri = (poly) => T.ShapeUtils.triangulateShape(poly.map(([x, y]) => new T.Vector2(x, y)), []);
  const fp = [], fpart = [], fidx = []; let base = 0;
  for (const pt of Sh.parts) { for (const [x, y] of pt.poly) { fp.push(x, y, 0); fpart.push(pt.part); } for (const t of tri(pt.poly)) fidx.push(base + t[0], base + t[1], base + t[2]); base += pt.poly.length; }
  const fill = new T.BufferGeometry(); fill.setAttribute('position', new T.Float32BufferAttribute(fp, 3)); fill.setAttribute('part', new T.Float32BufferAttribute(fpart, 1)); fill.setIndex(fidx);
  const ip = [], io = []; for (let i = 0; i < Sh.contour.length; i++) { ip.push(Sh.contour[i][0], Sh.contour[i][1], 0); io.push(...Sh.off[i]); }
  const ink = new T.BufferGeometry(); ink.setAttribute('position', new T.Float32BufferAttribute(ip, 3)); ink.setAttribute('off', new T.Float32BufferAttribute(io, 2));
  ink.setIndex(tri(Sh.contour).flat()); return { fill, ink };
}
function shapeMaterial(T, atlas, nRows, shell) {
  return new T.ShaderMaterial({ side: T.DoubleSide,
    uniforms: { atlas: { value: atlas }, nRows: { value: nRows }, inkw: { value: INK_W }, isShell: { value: shell ? 1 : 0 }, ink: { value: new T.Color(INK) } },
    vertexShader: `attribute vec4 iData; attribute float part; attribute vec2 off; uniform float inkw, isShell; varying vec2 vUv; varying float vPart; varying vec4 vD;
      void main(){ vec3 p = position;
        if (isShell > 0.5) { float s = min(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); p.xy += off * inkw / max(1e-4, s); }
        vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0); if (isShell > 0.5) w.z -= 0.004;   // a hair behind its own fill
        vUv = position.xy; vPart = isShell > 0.5 ? 0.0 : part; vD = iData; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D atlas; uniform float nRows, isShell; uniform vec3 ink; varying vec2 vUv; varying float vPart; varying vec4 vD;
      void main(){ if (isShell > 0.5) { gl_FragColor = vec4(ink, 1.0); return; }
        vec3 c;
        if (vPart > 1.5) c = vD.w > 0.0 ? (mod(floor(vUv.x * 7.0 + 0.5), 3.0) < 1.0 ? vec3(0.878, 0.235, 0.812) : vec3(0.604, 0.322, 1.0)) : texture2D(atlas, vec2(0.5, (vD.z + 0.9) / nRows)).rgb;   // his tear on the cut side
        else if (vPart > 0.5) c = texture2D(atlas, vec2(vD.y + vUv.x * 0.18, (vD.x + clamp(0.35 + vUv.y * 0.12, 0.05, 0.6)) / nRows)).rgb;   // outside: the skin (his spots ride in the dough strip)
        else c = texture2D(atlas, vec2(vD.y, (vD.z + 0.2) / nRows)).rgb;                                                                      // inside: flesh
        gl_FragColor = vec4(c, 1.0); }` });
}
function lumpGeometry(T, NV = 24, NU = 48) {   // lathe round the camera axis: v = front pole -> back pole, u = angle on screen
  const n = (NV + 1) * (NU + 1), pol = new Float32Array(n * 3), pos = new Float32Array(n * 3), idx = [];
  let q = 0; for (let j = 0; j <= NV; j++) { const v = j / NV, rho = Math.sin(Math.PI * v), zc = Math.cos(Math.PI * v);
    for (let i = 0; i <= NU; i++) { const th = i / NU * TAU - Math.PI; pol.set([rho, th, zc], q * 3); pos.set([rho * Math.cos(th), rho * Math.sin(th), zc], q * 3); q++; } }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('pol', new T.BufferAttribute(pol, 3)); g.setIndex(idx); return g;
}
function bitGeometry(T) {   // a mini-lump: crooked, never a perfect ball
  const g = new T.SphereGeometry(1, 10, 8), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = 1 + 0.16 * Math.sin(3 * x + 1) * Math.sin(2.3 * y + 2) + 0.08 * Math.sin(4 * z); p.setXYZ(i, x * r, y * r, z * r * 0.7); }
  g.computeVertexNormals(); return g;
}
// flat coloured quads (arcs + slip bars), rebuilt per frame: raw sRGB written straight into the colour buffer (no colour management)
function quadMesh(T, maxQ, order) {
  const g = new T.BufferGeometry(), pos = new Float32Array(maxQ * 4 * 3), col = new Float32Array(maxQ * 4 * 3), idx = [];
  for (let i = 0; i < maxQ; i++) { const b = i * 4; idx.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('qcol', new T.BufferAttribute(col, 3)); g.setIndex(idx); g.setDrawRange(0, 0);
  const m = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec3 qcol; varying vec3 vC; void main(){ vC = qcol; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.0); }` }));
  m.renderOrder = order; m.frustumCulled = false; let n = 0;
  const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  return { mesh: m, begin() { n = 0; },
    quad(p4, c, z = 0) { if (n >= maxQ) return; const C = hex(c); for (let k = 0; k < 4; k++) { pos.set([p4[k][0], p4[k][1], z], (n * 4 + k) * 3); col.set(C, (n * 4 + k) * 3); } n++; },
    seg(a, b, w, c, z) { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L * w / 2, uy = dy / L * w / 2, nx = -uy, ny = ux;   // square caps hide the joins
      this.quad([[a[0] - ux + nx, a[1] - uy + ny], [b[0] + ux + nx, b[1] + uy + ny], [b[0] + ux - nx, b[1] + uy - ny], [a[0] - ux - nx, a[1] - uy - ny]], c, z); },
    end() { g.setDrawRange(0, n * 6); g.attributes.position.needsUpdate = g.attributes.qcol.needsUpdate = true; } };
}

// createFx(THREE, parent, o) -> { group, slipMesh, set(state), update(P, age, seed, o) returns the state }
// slipMesh draws on top of everything (depthTest off): hosts that draw Potato in a second pass put it in that pass (fxlab: layer 2).
export function createFx(T, parent, o = {}) {
  const atlasCv = makeAtlas(o.document || document, o), atlas = new T.CanvasTexture(atlasCv);
  atlas.colorSpace = T.NoColorSpace; atlas.flipY = false; atlas.wrapS = T.RepeatWrapping; atlas.generateMipmaps = false; atlas.minFilter = T.LinearFilter;
  const nRows = SKIN_ORDER.length, group = new T.Group(); parent.add(group);
  const lg = lumpGeometry(T), lumps = [];
  for (let i = 0; i < (o.maxLumps || 3); i++) { const fill = new T.Mesh(lg, lumpMaterial(T, atlas, nRows, false)), ink = new T.Mesh(lg, lumpMaterial(T, atlas, nRows, true));
    fill.frustumCulled = ink.frustumCulled = false; fill.visible = ink.visible = false; group.add(fill, ink); lumps.push([fill, ink]); }
  const MAXB = o.maxBits || 32, bg = bitGeometry(T), iData = new T.InstancedBufferAttribute(new Float32Array(MAXB * 4), 4); bg.setAttribute('iData', iData);
  const bitsFill = new T.InstancedMesh(bg, bitsMaterial(T, atlas, nRows, false), MAXB), bitsInk = new T.InstancedMesh(bg, bitsMaterial(T, atlas, nRows, true), MAXB);
  bitsFill.frustumCulled = bitsInk.frustumCulled = false; group.add(bitsFill, bitsInk);
  const shapes = {};   // wedge / peel / splot: one instanced fill + one instanced ink each
  for (const name of Object.keys(SHAPES)) { const G = shapeGeometries(T, SHAPES[name]), id = new T.InstancedBufferAttribute(new Float32Array(MAXB * 4), 4);
    G.fill.setAttribute('iData', id); G.ink.setAttribute('iData', id);
    const f = new T.InstancedMesh(G.fill, shapeMaterial(T, atlas, nRows, false), MAXB), k = new T.InstancedMesh(G.ink, shapeMaterial(T, atlas, nRows, true), MAXB);
    f.frustumCulled = k.frustumCulled = false; f.count = k.count = 0; group.add(f, k); shapes[name] = { f, k, id, G }; }
  const arcs = quadMesh(T, 600, 40); group.add(arcs.mesh);
  const slip = quadMesh(T, 16, 60); group.add(slip.mesh);
  const M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), Sc = new T.Vector3(), Z = new T.Vector3(0, 0, 1);
  function set(st, time = st.age) {
    lumps.forEach(([f, k], i) => { const q = st.lumps[i]; f.visible = k.visible = !!q; if (!q) return;
      for (const m of [f, k]) { const U = m.material.uniforms;
        for (const n of ['R', 'spikes', 'sharp', 'flat', 'stretch', 'rot', 'thick', 'wob', 'hollow', 'band']) U[n === 'flat' ? 'flatK' : n].value = q[n];   // ('flat' is a GLSL word)
        U.tint.value = q.tear; U.gtime.value = time; U.zoff.value = q.z; U.ctr.value.set(q.x, q.y); U.plane.value.set(...q.plane); U.dir.value.set(...q.dir);
        U.npts.value = Math.min(12, q.points); for (let j = 0; j < 12; j++) { U.amp.value[j] = q.amps[j] || 0; U.ang.value[j] = q.angs[j] || 0; }
        U.row.value = Math.max(0, SKIN_ORDER.indexOf(q.skin)); } });
    let n = 0; const cnt = {}; for (const k in shapes) cnt[k] = 0;
    for (const b of st.bits) {
      Q.setFromAxisAngle(Z, b.rot); M.compose(V.set(b.x, b.y, b.z), Q, Sc.set(b.s * b.sx, b.s * b.sy, b.s));
      const row = Math.max(0, SKIN_ORDER.indexOf(b.skin));
      if (b.shape && shapes[b.shape]) { const S = shapes[b.shape], j = cnt[b.shape]++; if (j >= MAXB) continue; S.f.setMatrixAt(j, M); S.k.setMatrixAt(j, M); S.id.setXYZW(j, row, b.patch[0], Math.max(0, SKIN_ORDER.indexOf(b.inner)), b.tear); continue; }
      if (n >= MAXB) continue; bitsFill.setMatrixAt(n, M); bitsInk.setMatrixAt(n, M); iData.setXYZW(n, row, b.patch[0], b.patch[1], b.tear); n++;
    }
    bitsFill.count = bitsInk.count = n; bitsFill.instanceMatrix.needsUpdate = bitsInk.instanceMatrix.needsUpdate = true; iData.needsUpdate = true;
    bitsFill.material.uniforms.gtime.value = bitsInk.material.uniforms.gtime.value = time;
    for (const k in shapes) { const S = shapes[k]; S.f.count = S.k.count = Math.min(MAXB, cnt[k]); S.f.instanceMatrix.needsUpdate = S.k.instanceMatrix.needsUpdate = true; S.id.needsUpdate = true; }
    arcs.begin();
    for (const A of st.arcs) for (const [w, c, z] of [[A.w + INK_W * 2, INK, 0.7], [A.w, A.col, 0.71], [A.w * 0.3, A.core, 0.72]])
      for (let i = 0; i + 1 < A.pts.length; i++) arcs.seg(A.pts[i], A.pts[i + 1], w, c, z);
    arcs.end();
    slip.begin();
    if (st.slip) { const [hx, hy] = st.slip.at; for (const b of st.slip.bars) { const x0 = hx + b.x - b.w / 2, y0 = hy + b.y - b.h / 2;
      slip.quad([[x0, y0], [x0 + b.w, y0], [x0 + b.w, y0 + b.h], [x0, y0 + b.h]], b.c, 0.9); slip.quad([[x0 + 0.03, y0 + b.h * 0.42], [x0 + b.w * 0.6, y0 + b.h * 0.42], [x0 + b.w * 0.6, y0 + b.h * 0.58], [x0 + 0.03, y0 + b.h * 0.58]], GLITCH.void, 0.91); } }
    slip.end();
  }
  return { group, slipMesh: slip.mesh, atlas: atlasCv, set, update(P, age, seed = 1, oo = {}) { const st = fxAt(P, age, seed, oo); set(st, age); return st; },
    dispose() { parent.remove(group); lg.dispose(); bg.dispose(); atlas.dispose(); for (const k in shapes) { shapes[k].G.fill.dispose(); shapes[k].G.ink.dispose(); } } };
}

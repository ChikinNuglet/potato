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
h0ld—¦EINVAL…¦EAGAIN?!¦0xBABE~¦ATTITUDE_CHECKSUM?!¦[HTTP_404]¦[ENOMEM]¦[ENETDOWN]¦[EPIPE]¦
EIO::?¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦
0xBABE~¦h0ld—¦__%__¦0xB00_7¦^^::#¦__%__¦0xAC1D?!¦!?%~¦::?!::¦~//~¦~//~¦0xBABE~¦::?!::¦!?%~¦
vrkkt_[CACHE_MISS]¦0—1—0—?¦Free trial: unlimited bad decisions.¦cycl_e//
░▒▓█ */
// playdough.mjs — make chunky 3D props for the Potato games "like playdough", drawn in Vega's sticker look.
//
// The idea in one breath: every asset is a RECIPE (plain JSON). A recipe is a list of steps run in order on a lump of
// "dough". Blobs (sphere / box / cylinder / cone / limb / torus) get WELDED on (smooth join) or CARVED out; the studio
// figure (base/studio-figure.glb, CC0) can be dropped in, posed and stretched bone by bone; then the whole lump is
// squashed, bent, twisted, tapered, lumped, inflated, cut or melted. Under the hood the dough is a signed distance
// field (a function that says how far any point is from the surface), so welds are seamless and cuts are clean; it is
// turned into a mesh with surface nets at the end. Steps act on what you have SO FAR (like real dough): a twist
// twists everything above it in the list, a blob added after the twist stays straight.
//
// Look (Vega's stickers): flat colour + ONE darker cel band (hard edge), thick near-black ink outline (inverted hull),
// NO white sticker border (Nov 5, D-20261105-09: no white lines on any asset; the ink stays). The old white hull (a bigger
// hull pushed back in depth so it only showed outside the silhouette, 3.0% of the asset's size) comes back only with
// ?border=0.03 on the page, to compare (like potato3d/spud3d.mjs's ?border=0.02). Ink 3.2% as the 3D Potato.
//
//   import * as PD from '../assets3d/playdough.mjs';
//   const asset = await PD.build(recipe);          // { group, pieces, box, size, recipe }
//   scene.add(asset.group);
//   const glb = await PD.exportGLB(asset);         // ArrayBuffer (colours + baked ink shell; reload with PD.loadGLB)
//
// Recipe format, ops and examples: README.md next to this file. Test recipes: recipes/*.json. Lab: lab.html.
import * as T from '../play/vendor/three.module.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { GLTFExporter } from '../play/vendor/GLTFExporter.js';

export const THREE = T;
export const FIGURE_URL = new URL('./base/studio-figure.glb', import.meta.url).href;

// ---------------------------------------------------------------------------------------------------------------------
// colours. Steps may name these instead of writing hex. Vega's potato numbers come from draw/potato-draw.js.
export const PALETTE = {
  ink: '#120a05', border: '#ffffff',
  skin: '#da9643', spot: '#a66024', foot: '#5e361d',                    // Potato
  pumpkin: '#f47a1e', stem: '#5b7a2a', candy: '#f7c51e', corn: '#ffffff',
  ghost: '#f4f2ee', bone: '#efe6d2', zombie: '#7fb04a', slime: '#8fdc3a',
  wood: '#9a6a3c', woodDark: '#6e4626', iron: '#5d6470', stone: '#8d8a86',
  night: '#2a2440', witch: '#5a2d91', blood: '#c4162a',
  glitch: '#7b3cf2', glitchHi: '#9a52ff', magenta: '#e03ccf', deep: '#2a0f63', lilac: '#c9a7ff',   // Potato's purple: his only
};
// the old white line, as a share of the asset's size: 0 (none) unless the page asks for it with ?border=0.03 (D-20261105-09)
export const OLD_BORDER = (() => { try { const b = +new URLSearchParams(location.search).get('border'); return b > 0 && b < 0.1 ? b : 0; } catch (e) { return 0; } })();
export const LOOK = { ink: 0.032, border: OLD_BORDER, band: 0.12, light: [-0.55, 0.62, 0.56], inkColor: '#120a05' };

// ---------------------------------------------------------------------------------------------------------------------
// colours: hex -> raw sRGB numbers (three would otherwise turn hex into linear values; our shaders want sRGB as-is)
export const srgb = (c) => new T.Color().setStyle(PALETTE[c] || c, T.LinearSRGBColorSpace);
// tiny maths
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const D2R = Math.PI / 180;
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a, b, k) => -smin(-a, -b, k);
function hash3(i, j, k, s) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177) + Math.imul(s, 2246822519)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h & 0xffff) / 32768 - 1;
}
function vnoise(x, y, z, s) {                // smooth value noise, -1..1
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
  const L = (a, b, t) => a + (b - a) * t, H = (a, b, c) => hash3(ix + a, iy + b, iz + c, s);
  return L(L(L(H(0, 0, 0), H(1, 0, 0), u), L(H(0, 1, 0), H(1, 1, 0), u), v), L(L(H(0, 0, 1), H(1, 0, 1), u), L(H(0, 1, 1), H(1, 1, 1), u), v), w);
}
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) ^ (s + 0x9e3779b9)) >>> 0) / 4294967296; }

// a box is { min:[x,y,z], max:[x,y,z] }
const boxOf = (pts) => { const b = { min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9] }; for (const p of pts) for (let i = 0; i < 3; i++) { b.min[i] = Math.min(b.min[i], p[i]); b.max[i] = Math.max(b.max[i], p[i]); } return b; };
const boxUnion = (a, b) => ({ min: a.min.map((v, i) => Math.min(v, b.min[i])), max: a.max.map((v, i) => Math.max(v, b.max[i])) });
const boxPad = (b, d) => ({ min: b.min.map(v => v - d), max: b.max.map(v => v + d) });
const boxCorners = (b) => { const o = []; for (let i = 0; i < 8; i++) o.push([i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]); return o; };
const boxDist = (b, x, y, z) => Math.hypot(Math.max(b.min[0] - x, 0, x - b.max[0]), Math.max(b.min[1] - y, 0, y - b.max[1]), Math.max(b.min[2] - z, 0, z - b.max[2]));
const boxInfo = (b) => ({ cx: (b.min[0] + b.max[0]) / 2, cy: (b.min[1] + b.max[1]) / 2, cz: (b.min[2] + b.max[2]) / 2, y0: b.min[1], H: Math.max(1e-6, b.max[1] - b.min[1]), R: Math.max(b.max[0] - b.min[0], b.max[2] - b.min[2]) / 2 });

// an affine transform kept as plain numbers so the inner loop allocates nothing
function affine(at = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const m = new T.Matrix4().compose(new T.Vector3(...at), new T.Quaternion().setFromEuler(new T.Euler(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R)), new T.Vector3(...(Array.isArray(scale) ? scale : [scale, scale, scale])));
  return fromMatrix(m);
}
function fromMatrix(m) {
  const inv = m.clone().invert().elements, e = m.elements;
  const s = Math.min(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), Math.hypot(e[8], e[9], e[10]));
  return { m, inv, s, fwd: (p) => new T.Vector3(...p).applyMatrix4(m).toArray() };
}

// ---------------------------------------------------------------------------------------------------------------------
// the dough. A "shape" is { f(x,y,z) -> distance, box }. Each call of f leaves the colour of the nearest part in MAT.
let MAT = 0;
function makeColors(recipe) {
  const list = [], index = new Map(), named = { ...PALETTE, ...(recipe.colors || {}) };
  const quiet = new Set((recipe.look && recipe.look.quiet || []).map(c => new T.Color(named[c] || c).getHexString()));
  const id = (c) => { c = c == null ? 'skin' : c; const hex = new T.Color(named[c] || c).getHexString(); if (!index.has(hex)) { index.set(hex, list.length); list.push('#' + hex); } return index.get(hex); };
  // quiet colours never get a seam line where they meet another colour (candy stripes, a soft blush, painted spots)
  const isQuiet = (i) => quiet.has(list[i].slice(1));
  return { list, id, isQuiet };
}

// primitives, all in their own local space
const P = {
  ellipsoid(x, y, z, rx, ry, rz) {
    if (rx === ry && ry === rz) return Math.hypot(x, y, z) - rx;
    const k0 = Math.hypot(x / rx, y / ry, z / rz), k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz));
    return k1 < 1e-9 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1;
  },
  box(x, y, z, hx, hy, hz, r) {
    const qx = Math.abs(x) - hx + r, qy = Math.abs(y) - hy + r, qz = Math.abs(z) - hz + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
  },
  cylinder(x, y, z, r, hh, rr) {
    const dx = Math.hypot(x, z) - r + rr, dy = Math.abs(y) - hh + rr;
    return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - rr;
  },
  cone(x, y, z, h, r1, r2) {                       // capped cone, base radius r1 at y=-h, top radius r2 at y=+h
    const qx = Math.hypot(x, z), qy = y, k1x = r2, k1y = h, k2x = r2 - r1, k2y = 2 * h;
    const cax = qx - Math.min(qx, qy < 0 ? r1 : r2), cay = Math.abs(qy) - h;
    const t = clamp(((k1x - qx) * k2x + (k1y - qy) * k2y) / (k2x * k2x + k2y * k2y), 0, 1);
    const cbx = qx - k1x + k2x * t, cby = qy - k1y + k2y * t, s = (cbx < 0 && cay < 0) ? -1 : 1;
    return s * Math.sqrt(Math.min(cax * cax + cay * cay, cbx * cbx + cby * cby));
  },
  limb(px, py, pz, a, b, r1, r2) {                 // round cone from a (radius r1) to b (radius r2): tapered arms, capsules
    const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2], l2 = bax * bax + bay * bay + baz * baz;
    const rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2, pax = px - a[0], pay = py - a[1], paz = pz - a[2];
    const y = pax * bax + pay * bay + paz * baz, z = y - l2;
    const cx = pax * l2 - bax * y, cy = pay * l2 - bay * y, cz = paz * l2 - baz * y;
    const x2 = cx * cx + cy * cy + cz * cz, y2 = y * y * l2, z2 = z * z * l2, k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(z) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
    if (Math.sign(y) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
    return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
  },
  torus(x, y, z, R, r) { return Math.hypot(Math.hypot(x, z) - R, y) - r; },
};

// a blob step -> shape (in world space via its own transform)
function blob(step, colorId) {
  const shape = step.shape || 'sphere', mat = colorId(step.color);
  const X = affine(step.at || [0, 0, 0], step.rot || [0, 0, 0], step.scale || 1), I = X.inv, sc = X.s;
  let local, lbox;   // local distance fn + local bounding points
  const sz = step.size;
  if (shape === 'sphere' || shape === 'ellipsoid') {
    const r = Array.isArray(sz) ? sz : [sz ?? 0.5, sz ?? 0.5, sz ?? 0.5];
    local = (x, y, z) => P.ellipsoid(x, y, z, r[0], r[1], r[2]); lbox = { min: r.map(v => -v), max: r };
  } else if (shape === 'box') {
    const s = Array.isArray(sz) ? sz : [sz ?? 1, sz ?? 1, sz ?? 1], h = s.map(v => v / 2), rr = Math.min(step.round ?? 0.08 * Math.min(...s), ...h);
    local = (x, y, z) => P.box(x, y, z, h[0], h[1], h[2], rr); lbox = { min: h.map(v => -v), max: h };
  } else if (shape === 'cylinder') {
    const [r, hgt] = Array.isArray(sz) ? sz : [sz ?? 0.5, 1], hh = hgt / 2, rr = Math.min(step.round ?? 0.15 * Math.min(r, hh), r, hh);
    local = (x, y, z) => P.cylinder(x, y, z, r, hh, rr); lbox = { min: [-r, -hh, -r], max: [r, hh, r] };
  } else if (shape === 'cone') {
    const [r, hgt] = Array.isArray(sz) ? sz : [sz ?? 0.5, 1], hh = hgt / 2, rr = step.round ?? 0.04 * r, tip = Math.max(step.tip ?? 0, 0);
    local = (x, y, z) => P.cone(x, y, z, hh - rr, Math.max(r - rr, 1e-3), tip) - rr; lbox = { min: [-r, -hh, -r], max: [r, hh, r] };
  } else if (shape === 'limb' || shape === 'capsule') {
    const a = step.from || [0, 0, 0], b = step.to || [0, 1, 0], r1 = step.r ?? 0.1, r2 = step.r2 ?? r1;
    local = (x, y, z) => P.limb(x, y, z, a, b, r1, r2); lbox = boxPad(boxOf([a, b]), Math.max(r1, r2));
  } else if (shape === 'torus') {
    const [R, r] = Array.isArray(sz) ? sz : [sz ?? 0.5, 0.1];
    local = (x, y, z) => P.torus(x, y, z, R, r); lbox = { min: [-R - r, -r, -R - r], max: [R + r, r, R + r] };
  } else throw Error('playdough: unknown blob shape ' + shape);
  let f = (x, y, z) => {
    MAT = mat;
    return local(I[0] * x + I[4] * y + I[8] * z + I[12], I[1] * x + I[5] * y + I[9] * z + I[13], I[2] * x + I[6] * y + I[10] * z + I[14]) * sc;
  };
  let box = boxOf(boxCorners(lbox).map(X.fwd));
  if (step.mirror) {                                 // mirror:'x' (or 'z'): a matching blob on the other side
    const ax = step.mirror === 'z' ? 2 : 0, g = f;
    f = ax === 0 ? (x, y, z) => { const a = g(x, y, z), b = g(-x, y, z); return Math.min(a, b); }
                 : (x, y, z) => { const a = g(x, y, z), b = g(x, y, -z); return Math.min(a, b); };
    const mb = { min: box.min.slice(), max: box.max.slice() }; mb.min[ax] = -box.max[ax]; mb.max[ax] = -box.min[ax]; box = boxUnion(box, mb);
  }
  return { f, box };
}

// weld b onto a (smooth union, k = how soft the join is; 0 = hard join), or carve b out of a
function weld(a, b, k = 0.05) {
  const af = a.f, bf = b.f, bb = b.box;
  const f = k > 0 ? (x, y, z) => {
    const da = af(x, y, z), ma = MAT;
    if (boxDist(bb, x, y, z) > da + k * 2 + 0.02) { MAT = ma; return da; }
    const db = bf(x, y, z), mb = MAT;
    MAT = da < db ? ma : mb; return smin(da, db, k);
  } : (x, y, z) => {
    const da = af(x, y, z), ma = MAT;
    if (boxDist(bb, x, y, z) > da + 0.02) { MAT = ma; return da; }
    const db = bf(x, y, z); if (da < db) { MAT = ma; return da; } return db;
  };
  return { f, box: boxUnion(a.box, b.box) };
}
function carve(a, b, k = 0.02, color) {
  const af = a.f, bf = b.f, bb = b.box;
  const f = (x, y, z) => {
    const da = af(x, y, z), ma = MAT;
    if (boxDist(bb, x, y, z) > Math.abs(da) + k * 2 + 0.02) { MAT = ma; return da; }
    const db = -bf(x, y, z), mb = MAT;
    const d = k > 0 ? smax(da, db, k) : Math.max(da, db);
    MAT = (color != null && db > da) ? color : ma; return d;
  };
  return { f, box: a.box };
}

// ---------------------------------------------------------------------------------------------------------------------
// the studio figure (base/studio-figure.glb): load once, turn every part into dough. Each GLB part is a ball or a rod
// bound to one bone; balls become ellipsoids, rods become limbs (round cones), posed by the bones. scaleBone scales a
// bone AND everything hanging off it (big head, long arms, fat legs). hands:false (default) drops the hand balls and
// tapers the forearms to a rounded point (Chikin: no hands, ever, on anything of Potato's).
export const BONES = ['root', 'spine', 'head', 'upperArmL', 'forearmL', 'handL', 'upperArmR', 'forearmR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'];
export const POSES = {   // degrees [x,y,z] per bone (the studio's own poses + a few runner ones). +z faces the camera.
  stand: { upperArmL: [0, 0, 70], upperArmR: [0, 0, -70], forearmL: [0, 0, 12], forearmR: [0, 0, -12] },
  reach: { upperArmL: [0, 0, -10], upperArmR: [0, 0, 10] },
  wave: { upperArmL: [0, 0, -40], forearmL: [0, 0, -65], upperArmR: [0, 0, -70], forearmR: [0, 0, -12] },
  cheer: { upperArmL: [0, 0, -55], upperArmR: [0, 0, 55], forearmL: [0, 0, -15], forearmR: [0, 0, 15] },
  sit: { upperArmL: [0, 0, 70], upperArmR: [0, 0, -70], forearmL: [0, 0, 12], forearmR: [0, 0, -12], thighL: [-85, 0, 0], thighR: [-85, 0, 0], shinL: [85, 0, 0], shinR: [85, 0, 0] },
  zombie: { upperArmL: [0, 90, -8], upperArmR: [0, -90, 8], forearmL: [0, 0, 6], forearmR: [0, 0, -6], spine: [8, 0, 0], head: [10, 0, 12] },
  run: { upperArmL: [35, 0, 72], upperArmR: [-40, 0, -72], forearmL: [0, 40, 0], forearmR: [0, -40, 0], thighL: [-55, 0, 0], thighR: [35, 0, 0], shinL: [60, 0, 0], shinR: [45, 0, 0], spine: [10, 0, 0] },
  spooky: { upperArmL: [0, 60, -35], upperArmR: [0, -60, 35], forearmL: [0, 0, 30], forearmR: [0, 0, -30], head: [0, 0, -14] },
};
let FIG = null;
export async function loadFigure(url = FIGURE_URL) {
  if (FIG && FIG.url === url) return FIG;
  const gltf = await new GLTFLoader().loadAsync(url);
  const parts = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    const g = o.geometry, pos = g.attributes.position, n = pos.count, bi = g.attributes.skinIndex.getX(0);
    const pts = []; for (let i = 0; i < n; i++) pts.push([pos.getX(i), pos.getY(i), pos.getZ(i)]);
    const c = [0, 0, 0]; for (const p of pts) for (let i = 0; i < 3; i++) c[i] += p[i] / n;
    const part = { name: o.name, bone: o.skeleton.bones[bi].name, mat: o.material.name, mesh: o, boneIndex: bi };
    // balls vs rods: a rod's points sit on two rings; a ball's spread over its whole surface. Principal axis by power iteration.
    const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (const p of pts) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i][j] += (p[i] - c[i]) * (p[j] - c[j]) / n;
    let v = [0.31, 0.83, 0.47]; for (let it = 0; it < 60; it++) { const w = [0, 1, 2].map(i => C[i][0] * v[0] + C[i][1] * v[1] + C[i][2] * v[2]); const L = Math.hypot(...w) || 1; v = w.map(q => q / L); }
    const proj = pts.map(p => (p[0] - c[0]) * v[0] + (p[1] - c[1]) * v[1] + (p[2] - c[2]) * v[2]);
    const isRod = g.parameters ? false : (n !== 273);   // SphereGeometry(1,20,12) = 273 points; the rods are cylinders
    if (isRod) {
      const lo = Math.min(...proj), hi = Math.max(...proj);
      let r = 0; pts.forEach((p, i) => { const q = proj[i]; r = Math.max(r, Math.hypot(p[0] - c[0] - v[0] * q, p[1] - c[1] - v[1] * q, p[2] - c[2] - v[2] * q)); });
      Object.assign(part, { kind: 'rod', a: c.map((q, i) => q + v[i] * lo), b: c.map((q, i) => q + v[i] * hi), r });
    } else {
      const bx = boxOf(pts); Object.assign(part, { kind: 'ball', c, rad: [0, 1, 2].map(i => (bx.max[i] - bx.min[i]) / 2) });
    }
    parts.push(part);
  });
  const bones = {}; gltf.scene.traverse((o) => { if (o.isBone) bones[o.name] = o; });
  FIG = { url, gltf, parts, bones, rest: Object.fromEntries(Object.entries(bones).map(([k, b]) => [k, b.position.clone()])) };
  return FIG;
}

function figureShape(step, colorId) {
  if (!FIG) throw Error('playdough: figure not loaded (build() loads it for you)');
  const { parts, bones } = FIG;
  const pose = { ...(POSES[step.pose || 'stand'] || {}), ...(step.joints || {}) };
  for (const n of BONES) {
    const b = bones[n]; if (!b) continue;
    const a = pose[n] || [0, 0, 0]; b.rotation.set(a[0] * D2R, a[1] * D2R, a[2] * D2R);
    const s = (step.scaleBone || {})[n] ?? 1; b.scale.set(...(Array.isArray(s) ? s : [s, s, s]));
  }
  FIG.gltf.scene.updateMatrixWorld(true);
  const colors = { body: '#83c7bb', head: '#83c7bb', limbs: '#83c7bb', feet: '#303e53', eyes: '#131b27', ...(step.colors || {}) };
  const hands = !!step.hands, taper = step.taper ?? !hands, eyes = step.eyes ?? true, k = step.weld ?? 0.035;
  const place = affine(step.at || [0, 0, 0], step.rot || [0, 0, 0], step.size || 1);
  let body = null, eyeShape = null;
  for (const p of parts) {
    if (!hands && /^hand/.test(p.bone)) continue;
    if (p.mat === 'eyes' && !eyes) continue;
    const mesh = p.mesh, bone = mesh.skeleton.bones[p.boneIndex];
    // where this part is now: mesh.matrixWorld * bindMatrixInverse * bone.matrixWorld * boneInverse * bindMatrix, then the step's own placement
    const M = new T.Matrix4().multiplyMatrices(mesh.matrixWorld, mesh.bindMatrixInverse).multiply(bone.matrixWorld).multiply(mesh.skeleton.boneInverses[p.boneIndex]).multiply(mesh.bindMatrix);
    M.premultiply(place.m);
    const X = fromMatrix(M), I = X.inv, sc = X.s, mat = colorId(colors[p.mat] ?? colors.body);
    let local, lb;
    if (p.kind === 'rod') {
      let r1 = p.r, r2 = p.r;
      if (taper && /^forearm/.test(p.bone)) { r1 = p.r * 0.95; r2 = p.r * 0.5; }
      if (taper && /^upperArm/.test(p.bone)) { r2 = p.r * 0.95; }
      // rods run root->tip along the bone chain: make sure a is the end nearest the bone's origin (taper goes outward)
      let a = p.a, b = p.b; const o = new T.Vector3().setFromMatrixPosition(mesh.skeleton.boneInverses[p.boneIndex].clone().invert());
      if (Math.hypot(a[0] - o.x, a[1] - o.y, a[2] - o.z) > Math.hypot(b[0] - o.x, b[1] - o.y, b[2] - o.z)) [a, b] = [b, a];
      local = (x, y, z) => P.limb(x, y, z, a, b, r1, r2); lb = boxPad(boxOf([a, b]), Math.max(r1, r2));
    } else {
      let rad = p.rad, c = p.c;
      if (taper && /^forearm/.test(p.bone)) {        // the forearm's end ball becomes the rounded point of the taper
        const o = new T.Vector3().setFromMatrixPosition(mesh.skeleton.boneInverses[p.boneIndex].clone().invert());
        if (Math.hypot(c[0] - o.x, c[1] - o.y, c[2] - o.z) > 0.1) rad = rad.map(v => v * 0.52);
      }
      if (p.mat === 'eyes') rad = rad.map((v, i) => i === 2 ? v * 1.6 : v * 1.15);   // a touch bigger so they read through the dough
      local = (x, y, z) => P.ellipsoid(x - c[0], y - c[1], z - c[2], rad[0], rad[1], rad[2]); lb = { min: c.map((v, i) => v - rad[i]), max: c.map((v, i) => v + rad[i]) };
    }
    const shape = {
      f: (x, y, z) => { MAT = mat; return local(I[0] * x + I[4] * y + I[8] * z + I[12], I[1] * x + I[5] * y + I[9] * z + I[13], I[2] * x + I[6] * y + I[10] * z + I[14]) * sc; },
      box: boxOf(boxCorners(lb).map(X.fwd)),
    };
    if (p.mat === 'eyes') eyeShape = eyeShape ? weld(eyeShape, shape, 0) : shape;
    else body = body ? weld(body, shape, k) : shape;
  }
  return { shape: eyeShape ? weld(body, eyeShape, 0) : body, own: [] };
}

// ---------------------------------------------------------------------------------------------------------------------
// whole-lump ops. Each takes the shape so far and returns a new one. "base"/"height" default to the lump's own box.
const OPS = {
  inflate(s, o) { const by = o.by ?? 0.03, f = s.f; return { f: (x, y, z) => f(x, y, z) - by, box: boxPad(s.box, Math.max(by, 0)) }; },
  lump(s, o) {                                   // noisy bumps: by = how high, scale = bumps per unit, seed
    const by = o.by ?? 0.03, sc = o.scale ?? 6, seed = o.seed ?? 1, f = s.f;
    return { f: (x, y, z) => { const d = f(x, y, z), m = MAT; const n = vnoise(x * sc, y * sc, z * sc, seed) * 0.7 + vnoise(x * sc * 2.1, y * sc * 2.1, z * sc * 2.1, seed + 7) * 0.3; MAT = m; return d + by * n; }, box: boxPad(s.box, by) };
  },
  squash(s, o) {                                 // by < 1 squashes, > 1 stretches; keeps its volume, sits on its base
    const k = o.by ?? 0.7, { cx, cz, y0 } = boxInfo(s.box), base = o.base ?? y0, w = Math.sqrt(k), f = s.f, ds = Math.min(k, 1 / w);
    const box = { min: [cx + (s.box.min[0] - cx) / w, base + (s.box.min[1] - base) * k, cz + (s.box.min[2] - cz) / w], max: [cx + (s.box.max[0] - cx) / w, base + (s.box.max[1] - base) * k, cz + (s.box.max[2] - cz) / w] };
    return { f: (x, y, z) => f(cx + (x - cx) * w, base + (y - base) / k, cz + (z - cz) * w) * ds, box };
  },
  stretch(s, o) { return OPS.squash(s, { ...o, by: o.by ?? 1.4 }); },
  twist(s, o) {                                  // by = degrees of turn from base to top (round the vertical axis)
    const { cx, cz, y0, H } = boxInfo(s.box), base = o.base ?? y0, h = o.height ?? H, k = (o.by ?? 90) * D2R / h, f = s.f;
    const r = Math.max(...boxCorners(s.box).map(p => Math.hypot(p[0] - cx, p[2] - cz)));
    return { f: (x, y, z) => { const a = -k * (y - base), c = Math.cos(a), sn = Math.sin(a), dx = x - cx, dz = z - cz; return f(cx + dx * c - dz * sn, y, cz + dx * sn + dz * c) * 0.9; },
      box: { min: [cx - r, s.box.min[1], cz - r], max: [cx + r, s.box.max[1], cz + r] } };
  },
  bend(s, o) {                                   // by = degrees the top leans over, toward 'x' | '-x' | 'z' | '-z'
    let A = (o.by ?? 30) * D2R; if (Math.abs(A) < 1e-4) return s;
    const tw = String(o.toward || 'x'), ax = tw.includes('z') ? 'z' : 'x'; let sg = tw.startsWith('-') ? -1 : 1;
    if (A < 0) { A = -A; sg = -sg; }               // a negative bend leans the other way
    const { cx, cz, y0, H } = boxInfo(s.box), base = o.base ?? y0, h = o.height ?? H, R = h / A, f = s.f;
    const inv = (u, v) => { const r = Math.hypot(R - u, v), th = Math.atan2(v, R - u); return [R - r, th * R]; };
    const g = (x, y, z) => {
      const u = (ax === 'x' ? x - cx : z - cz) * sg, v = y - base;
      const [qu, qv] = inv(u, v);
      return ax === 'x' ? f(cx + qu * sg, base + qv, z) : f(x, base + qv, cz + qu * sg);
    };
    // forward-map the box to find where it ends up
    const fw = (p) => { const u = (ax === 'x' ? p[0] - cx : p[2] - cz) * sg, v = p[1] - base, th = v / R, rr = R - u; const nu = R - rr * Math.cos(th), nv = rr * Math.sin(th); return ax === 'x' ? [cx + nu * sg, base + nv, p[2]] : [p[0], base + nv, cz + nu * sg]; };
    const pts = []; for (const c of boxCorners(s.box)) for (let t = 0; t <= 1; t += 0.125) { const q = c.slice(); q[1] = s.box.min[1] + (s.box.max[1] - s.box.min[1]) * t; pts.push(fw(q)); }
    return { f: (x, y, z) => g(x, y, z) * 0.85, box: boxPad(boxOf(pts), 0.02) };
  },
  taper(s, o) {                                  // by = width at the top as a share of the width at the base
    const k = o.by ?? 0.5, { cx, cz, y0, H } = boxInfo(s.box), base = o.base ?? y0, h = o.height ?? H, f = s.f;
    const sc = (y) => Math.max(0.05, 1 + (k - 1) * clamp((y - base) / h, 0, 1));
    return { f: (x, y, z) => { const q = sc(y); return f(cx + (x - cx) / q, y, cz + (z - cz) / q) * Math.min(1, q) * 0.9; }, box: s.box.min && k > 1 ? boxPad(s.box, (k - 1) * boxInfo(s.box).R) : s.box };
  },
  cut(s, o) {                                    // slice off everything on the side the normal points to
    const n = new T.Vector3(...(o.normal || [0, 1, 0])).normalize(), { cx, cy, cz } = boxInfo(s.box), at = o.at || [cx, cy, cz];
    const r = o.round ?? 0.01, col = o.colorId, f = s.f;
    return { f: (x, y, z) => { const d = f(x, y, z), m = MAT, p = (x - at[0]) * n.x + (y - at[1]) * n.y + (z - at[2]) * n.z; MAT = (col != null && p > d) ? col : m; return r > 0 ? smax(d, p, r) : Math.max(d, p); }, box: s.box };
  },
  melt(s, o) {                                   // by 0..1: slumps, spreads at the bottom, drips run down its sides, sits in a puddle
    const a = o.by ?? 0.5, { cx, cz, y0, H, R } = boxInfo(s.box), f = s.f, rnd = rng(o.seed ?? 3);
    const sink = 1 + a * 0.6, top = y0 + H / sink;
    const melted = (x, y, z) => {
      const t = clamp((y - y0) / (H / sink), 0, 1), spread = 1 + a * 0.4 * (1 - t) * (1 - t) * (1 - t);
      const qy = y0 + (y - y0) * sink + a * H * 0.04 * Math.sin((x - cx) * 9 / H + (z - cz) * 5 / H) * t;
      return f(cx + (x - cx) / spread, qy, cz + (z - cz) / spread) / Math.max(sink, spread);
    };
    // drips: find the melted surface round the side (march out from the middle) and lay a tapering drop down it
    const surf = (th, y) => { let lo = 0, hi = R * 2.5; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (melted(cx + Math.cos(th) * m, y, cz + Math.sin(th) * m) < 0) lo = m; else hi = m; } return lo; };
    const n = o.drips ?? 5, drips = [];
    for (let i = 0; i < n; i++) {
      const th = (i / n + rnd() * 0.1) * Math.PI * 2, y1 = top - H * 0.04 / sink, len = (H / sink) * a * (0.35 + rnd() * 0.45), y2 = Math.max(y0 + R * 0.12, y1 - len);
      const w = R * (0.15 + rnd() * 0.06), r1 = surf(th, y1), r2 = surf(th, y2);
      if (r1 < R * 0.2 || r2 < R * 0.2) continue;
      drips.push({ a: [cx + Math.cos(th) * (r1 - w * 0.4), y1, cz + Math.sin(th) * (r1 - w * 0.4)], b: [cx + Math.cos(th) * (r2 + w * 0.15), y2, cz + Math.sin(th) * (r2 + w * 0.15)], w });
    }
    const pr = R * (1.1 + a * 0.4), ph = Math.max(0.03, H * 0.07 * a);   // thick enough that the grid never sees a sliver (ragged ink)
    const g = (x, y, z) => {
      let d = melted(x, y, z); const m = MAT;
      for (const q of drips) d = smin(d, P.limb(x, y, z, q.a, q.b, q.w * 0.55, q.w), q.w * 0.6);
      d = smin(d, P.ellipsoid(x - cx, y - y0, z - cz, pr, ph, pr), R * 0.15);
      MAT = m; return smax(d, y0 - 0.001 - y, ph * 0.5);   // flat on the floor, soft rim
    };
    return { f: g, box: { min: [cx - Math.max(pr, R * 1.5) * 1.05, y0 - 0.01, cz - Math.max(pr, R * 1.5) * 1.05], max: [cx + Math.max(pr, R * 1.5) * 1.05, top + 0.08 * H, cz + Math.max(pr, R * 1.5) * 1.05] } };
  },
  move(s, o) { const b = o.by || [0, 0, 0], f = s.f; return { f: (x, y, z) => f(x - b[0], y - b[1], z - b[2]), box: { min: s.box.min.map((v, i) => v + b[i]), max: s.box.max.map((v, i) => v + b[i]) } }; },
  turn(s, o) {                                   // rotate the lump (degrees [x,y,z]) about its centre (or o.about)
    const { cx, cy, cz } = boxInfo(s.box), c = o.about || [cx, cy, cz], X = affine(c, o.by || [0, 0, 0]), I = X.inv, f = s.f;
    const pre = new T.Matrix4().makeTranslation(-c[0], -c[1], -c[2]), M = X.m.clone().multiply(pre), Mi = M.clone().invert().elements;
    void I;
    return { f: (x, y, z) => f(Mi[0] * x + Mi[4] * y + Mi[8] * z + Mi[12], Mi[1] * x + Mi[5] * y + Mi[9] * z + Mi[13], Mi[2] * x + Mi[6] * y + Mi[10] * z + Mi[14]),
      box: boxOf(boxCorners(s.box).map(p => new T.Vector3(...p).applyMatrix4(M).toArray())) };
  },
  scale(s, o) {
    const k = o.by ?? 1, kk = Array.isArray(k) ? k : [k, k, k], { cx, cz, y0 } = boxInfo(s.box), c = o.about || [cx, y0, cz], f = s.f, m = Math.min(...kk);
    return { f: (x, y, z) => f(c[0] + (x - c[0]) / kk[0], c[1] + (y - c[1]) / kk[1], c[2] + (z - c[2]) / kk[2]) * m,
      box: { min: s.box.min.map((v, i) => c[i] + (v - c[i]) * kk[i]), max: s.box.max.map((v, i) => c[i] + (v - c[i]) * kk[i]) } };
  },
  paint(s, o) {                                  // recolour a region: above/below a height, a side ('+x'...), or near a point
    const col = o.colorId, f = s.f, side = o.side ? [o.side[0] === '-' ? -1 : 1, 'xyz'.indexOf(o.side.slice(-1))] : null;
    const inside = (x, y, z) => (o.above == null || y > o.above) && (o.below == null || y < o.below) &&
      (!side || side[0] * [x, y, z][side[1]] > (o.beyond ?? 0)) && (!o.near || Math.hypot(x - o.near[0], y - o.near[1], z - o.near[2]) < (o.r ?? 0.2));
    return { f: (x, y, z) => { const d = f(x, y, z); if (inside(x, y, z)) MAT = col; return d; }, box: s.box };
  },
};
const STAY = new Set(['paint', 'cut', 'inflate', 'lump']);   // ops that don't move the dough around
export const OP_NAMES = ['blob', 'figure', 'scaleBone', 'pose', 'morph', ...Object.keys(OPS)];

// ---------------------------------------------------------------------------------------------------------------------
// meshing: naive surface nets on a grid, coarse-to-fine (cells far from the surface are skipped), vertices snapped
// onto the surface and given normals from the field's gradient (smooth, which the ink shell needs).
export function meshShape(shape, opts = {}) {
  const res = opts.res ?? 80;
  let box = boxPad(shape.box, opts.pad ?? 0.06);
  for (let attempt = 0; attempt < 3; attempt++) {
    const out = surfaceNets(shape.f, box, res);
    if (!out.touches) return out;
    const { cx, cy, cz } = boxInfo(box);   // the surface ran into the grid's edge: grow and go again
    box = { min: box.min.map((v, i) => [cx, cy, cz][i] + (v - [cx, cy, cz][i]) * 1.4), max: box.max.map((v, i) => [cx, cy, cz][i] + (v - [cx, cy, cz][i]) * 1.4) };
  }
  return surfaceNets(shape.f, box, res);
}

function surfaceNets(f, box, res) {
  const ext = box.max.map((v, i) => v - box.min[i]), h = Math.max(...ext) / res;
  const nx = Math.ceil(ext[0] / h) + 3, ny = Math.ceil(ext[1] / h) + 3, nz = Math.ceil(ext[2] / h) + 3;
  const ox = box.min[0] - h, oy = box.min[1] - h, oz = box.min[2] - h;
  const G = new Float32Array(nx * ny * nz), idx = (i, j, k) => i + nx * (j + ny * k);
  // coarse pass (every S cells), then fine values only near the surface
  const S = 4, cnx = Math.ceil(nx / S) + 1, cny = Math.ceil(ny / S) + 1, cnz = Math.ceil(nz / S) + 1, C = new Float32Array(cnx * cny * cnz);
  for (let k = 0; k < cnz; k++) for (let j = 0; j < cny; j++) for (let i = 0; i < cnx; i++) C[i + cnx * (j + cny * k)] = f(ox + i * S * h, oy + j * S * h, oz + k * S * h);
  const far = S * h * 0.87 * 3 + 2 * h;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const ci = Math.round(i / S), cj = Math.round(j / S), ck = Math.round(k / S), dc = C[ci + cnx * (cj + cny * ck)];
    G[idx(i, j, k)] = Math.abs(dc) > far ? dc : f(ox + i * h, oy + j * h, oz + k * h);
  }
  let touches = false;
  for (let k = 0; k < nz && !touches; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++)
    if ((i === 0 || j === 0 || k === 0 || i === nx - 1 || j === ny - 1 || k === nz - 1) && G[idx(i, j, k)] < 0) { touches = true; break; }
  // one vertex per cell that the surface passes through
  const cell = new Int32Array(nx * ny * nz).fill(-1), V = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const cv = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0;
    for (let c = 0; c < 8; c++) { cv[c] = G[idx(i + (c & 1), j + ((c >> 1) & 1), k + ((c >> 2) & 1))]; if (cv[c] < 0) mask |= 1 << c; }
    if (mask === 0 || mask === 255) continue;
    let sx = 0, sy = 0, sz = 0, cnt = 0;
    for (const [a, b] of E) {
      const da = cv[a], db = cv[b]; if ((da < 0) === (db < 0)) continue;
      const t = da / (da - db);
      sx += (a & 1) + (((b & 1) - (a & 1)) * t); sy += ((a >> 1) & 1) + ((((b >> 1) & 1) - ((a >> 1) & 1)) * t); sz += ((a >> 2) & 1) + ((((b >> 2) & 1) - ((a >> 2) & 1)) * t); cnt++;
    }
    cell[idx(i, j, k)] = V.length / 3;
    V.push(ox + (i + sx / cnt) * h, oy + (j + sy / cnt) * h, oz + (k + sz / cnt) * h);
  }
  // quads across every grid edge that crosses the surface
  const F = [];
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) F.push(a, c, b, a, d, c); else F.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const g0 = G[idx(i, j, k)], in0 = g0 < 0;
    if (in0 !== (G[idx(i + 1, j, k)] < 0)) quad(cell[idx(i, j - 1, k - 1)], cell[idx(i, j, k - 1)], cell[idx(i, j, k)], cell[idx(i, j - 1, k)], !in0);
    if (in0 !== (G[idx(i, j + 1, k)] < 0)) quad(cell[idx(i - 1, j, k - 1)], cell[idx(i - 1, j, k)], cell[idx(i, j, k)], cell[idx(i, j, k - 1)], !in0);
    if (in0 !== (G[idx(i, j, k + 1)] < 0)) quad(cell[idx(i - 1, j - 1, k)], cell[idx(i, j - 1, k)], cell[idx(i, j, k)], cell[idx(i - 1, j, k)], !in0);
  }
  // snap onto the surface + normals from the gradient + colour of the part that's there
  const n = V.length / 3, N = new Float32Array(n * 3), M = new Uint16Array(n), e = h * 0.5;
  const grad = (x, y, z) => [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)];
  for (let v = 0; v < n; v++) {
    let x = V[v * 3], y = V[v * 3 + 1], z = V[v * 3 + 2];
    for (let it = 0; it < 2; it++) {             // Newton steps onto the surface (never more than a cell)
      const d = f(x, y, z), g = grad(x, y, z), gx = g[0] / (2 * e), gy = g[1] / (2 * e), gz = g[2] / (2 * e), L = Math.hypot(gx, gy, gz);
      if (L < 1e-6) break; const st = clamp(d / L, -h, h) / L;
      x -= st * gx; y -= st * gy; z -= st * gz;
    }
    V[v * 3] = x; V[v * 3 + 1] = y; V[v * 3 + 2] = z;
    const g = grad(x, y, z), L = Math.hypot(...g) || 1; N[v * 3] = g[0] / L; N[v * 3 + 1] = g[1] / L; N[v * 3 + 2] = g[2] / L;
    f(x - N[v * 3] * h * 0.25, y - N[v * 3 + 1] * h * 0.25, z - N[v * 3 + 2] * h * 0.25); M[v] = MAT;   // a hair inside: the part that owns this spot
  }
  return { positions: new Float32Array(V), normals: N, mats: M, index: F, h, touches };
}

// seams: where two colours meet on one lump, Vega draws a line. Mark the vertices of triangles whose corners belong to
// different colours, soften that over the mesh a couple of times, and the shader inks wherever it's above a threshold.
function seams(index, mats, smooth = 2, isQuiet = () => false) {
  const n = mats.length; let E = new Float32Array(n);
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i], b = index[i + 1], c = index[i + 2];
    if ((mats[a] !== mats[b] || mats[b] !== mats[c]) && !isQuiet(mats[a]) && !isQuiet(mats[b]) && !isQuiet(mats[c])) E[a] = E[b] = E[c] = 1;
  }
  for (let it = 0; it < smooth; it++) {
    const S = new Float32Array(E), C = new Float32Array(n).fill(1);
    for (let i = 0; i < index.length; i += 3) for (let k = 0; k < 3; k++) { const a = index[i + k], b = index[i + (k + 1) % 3]; S[a] += E[b]; C[a]++; S[b] += E[a]; C[b]++; }
    for (let v = 0; v < n; v++) S[v] /= C[v]; E = S;
  }
  return E;
}

// shading normals: Vega's cel band is ONE clean shape per form, not a speckle that follows every lump. The lit/shadow
// split reads a copy of the normals averaged over the mesh a few times (look.shadeSmooth, default 6) so small bumps keep
// their silhouette + ink but the band edge runs smooth. The real normals still drive the ink shells.
export function smoothNormals(geometry, iters = 6) {
  const nor = geometry.attributes.normal.array, n = nor.length / 3, ix = geometry.index ? geometry.index.array : null;
  let A = new Float32Array(nor);
  if (!ix || iters <= 0) return A;
  // unique neighbour lists (CSR) from the triangles
  const deg = new Uint32Array(n + 1);
  for (let i = 0; i < ix.length; i += 3) for (let k = 0; k < 3; k++) { deg[ix[i + k]] += 2; }
  const start = new Uint32Array(n + 1); for (let v = 0; v < n; v++) start[v + 1] = start[v] + deg[v];
  const nb = new Uint32Array(start[n]), fill = new Uint32Array(n);
  for (let i = 0; i < ix.length; i += 3) for (let k = 0; k < 3; k++) {
    const a = ix[i + k], b = ix[i + (k + 1) % 3], c = ix[i + (k + 2) % 3];
    nb[start[a] + fill[a]++] = b; nb[start[a] + fill[a]++] = c;
  }
  for (let it = 0; it < iters; it++) {
    const B = new Float32Array(A.length);
    for (let v = 0; v < n; v++) {
      let x = A[v * 3] * 2, y = A[v * 3 + 1] * 2, z = A[v * 3 + 2] * 2;
      for (let j = start[v]; j < start[v + 1]; j++) { const u = nb[j]; x += A[u * 3]; y += A[u * 3 + 1]; z += A[u * 3 + 2]; }
      const L = Math.hypot(x, y, z) || 1; B[v * 3] = x / L; B[v * 3 + 1] = y / L; B[v * 3 + 2] = z / L;
    }
    A = B;
  }
  return A;
}
function addShadeNormals(geometry, iters) {
  if (!geometry.attributes.normal) geometry.computeVertexNormals();
  geometry.setAttribute('shadeN', new T.BufferAttribute(smoothNormals(geometry, iters), 3));
}

// ---------------------------------------------------------------------------------------------------------------------
// the sticker look
export function stickerMaterial(opts = {}) {
  const L = new T.Vector3(...(opts.light || LOOK.light)).normalize();
  return new T.ShaderMaterial({
    uniforms: { L: { value: L }, band: { value: opts.band ?? LOOK.band }, map: { value: opts.map || null }, useMap: { value: opts.map ? 1 : 0 },
      tint: { value: srgb(opts.tint || '#ffffff') }, glitch: { value: 0 }, seamAt: { value: opts.seam ?? 0.42 }, inkC: { value: srgb(opts.inkColor || LOOK.inkColor) } },
    vertexColors: true,
    vertexShader: `attribute float skinMask; attribute float seam; attribute vec3 shadeN; varying vec3 vN; varying vec3 vC; varying vec2 vUv; varying float vSkin; varying float vSeam;
      void main(){ vN = normalize(normalMatrix * shadeN); vC = color; vUv = uv; vSkin = skinMask; vSeam = seam;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 L; uniform float band; uniform sampler2D map; uniform int useMap; uniform vec3 tint; uniform float glitch, seamAt; uniform vec3 inkC;
      varying vec3 vN; varying vec3 vC; varying vec2 vUv; varying float vSkin; varying float vSeam;
      void main(){
        vec3 c = vC;
        if (useMap == 1) { vec4 t = texture2D(map, vUv); c = mix(c, t.rgb, t.a * vSkin); }
        c *= tint;
        float l = dot(normalize(vN), L), fw = max(fwidth(l), 1e-3);
        float lit = smoothstep(band - fw, band + fw, l);
        // Vega's shadow band: darker and a little warmer on warm colours, a little cooler/purpler on pale ones
        float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat = mx > 0.0 ? (mx - mn) / mx : 0.0;
        vec3 sh = c * mix(vec3(0.80, 0.80, 0.90), vec3(0.80, 0.68, 0.62), clamp(sat * 1.4, 0.0, 1.0));
        c = mix(sh, c, lit);
        float sw = max(fwidth(vSeam), 1e-3); c = mix(c, inkC, smoothstep(seamAt - sw, seamAt + sw, vSeam));   // seam lines
        c = mix(c, vec3(0.48, 0.24, 0.95) * (0.55 + 0.45 * c.r), glitch);   // Potato's purple glitch (his only)
        gl_FragColor = vec4(c, 1.0); }`,
  });
}
// shells: the same mesh pushed out along its normals, back faces only. bias pushes the white one back in depth so it
// only shows outside the whole silhouette (as in spud3d.mjs).
export function shellMaterial(width, color, bias = 0) {
  return new T.ShaderMaterial({ side: T.BackSide,
    uniforms: { w: { value: width }, color: { value: srgb(color) }, bias: { value: bias } },
    // pushed out sideways on screen only (view-space x/y), never toward or away from the camera: so a thin arm in front of
    // a body still gets its line (a plain hull would sink behind the body). w is in world units, scaled with the object.
    vertexShader: `uniform float w, bias; void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 n = normalize(normalMatrix * normal);
        float s = length(modelMatrix[1].xyz);
        mv.xy += n.xy * w * s;
        gl_Position = projectionMatrix * mv; gl_Position.z += bias * gl_Position.w; }`,
    fragmentShader: `uniform vec3 color; void main(){ gl_FragColor = vec4(color, 1.0); }` });
}

// ---------------------------------------------------------------------------------------------------------------------
// skins: project a PNG onto the dough ('front' | 'side' | 'top' | 'cylinder' | 'sphere'); on = a colour (only that
// colour's parts get it) or 'all'.
function projectUV(pos, box, mode) {
  const n = pos.length / 3, uv = new Float32Array(n * 2), { cx, cy, cz } = boxInfo(box), ext = box.max.map((v, i) => v - box.min[i]), S = Math.max(...ext);
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    let u, v;
    if (mode === 'side') { u = (z - cz) / S + 0.5; v = (y - cy) / S + 0.5; }
    else if (mode === 'top') { u = (x - cx) / S + 0.5; v = (z - cz) / S + 0.5; }
    else if (mode === 'cylinder') { u = Math.atan2(x - cx, z - cz) / (2 * Math.PI) + 0.5; v = (y - box.min[1]) / ext[1]; }
    else if (mode === 'sphere') { u = Math.atan2(x - cx, z - cz) / (2 * Math.PI) + 0.5; v = Math.acos(clamp((cy - y) / (Math.hypot(x - cx, y - cy, z - cz) || 1), -1, 1)) / Math.PI; v = 1 - v; }
    else { u = (x - cx) / S + 0.5; v = (y - cy) / S + 0.5; }
    uv[i * 2] = u; uv[i * 2 + 1] = v;
  }
  return uv;
}
async function loadTexture(src, base) {
  const url = new URL(src, base || (typeof location !== 'undefined' ? location.href : import.meta.url)).href;
  const tex = await new T.TextureLoader().loadAsync(url);
  tex.colorSpace = T.NoColorSpace; tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.anisotropy = 4;
  return tex;
}

// ---------------------------------------------------------------------------------------------------------------------
// recipe -> asset
function piecesOf(recipe) {
  // `steps` is one piece; `pieces: [{name, steps}]` makes several, each meshed (and inked) on its own so an ink line
  // runs where they meet (a lid on a crate, a hat on a head). `after` steps run on every piece in one shared frame.
  if (recipe.pieces) return recipe.pieces.map((p, i) => ({ name: p.name || 'piece' + i, steps: p.steps || [], res: p.res }));
  return [{ name: recipe.name || 'piece', steps: recipe.steps || [] }];
}
function mergeFigureMods(steps) {
  const out = []; let fig = null;
  for (const s of steps) {
    if (s.op === 'figure') { fig = { ...s, scaleBone: { ...(s.scaleBone || {}) }, joints: { ...(s.joints || {}) } }; out.push(fig); }
    else if (s.op === 'scaleBone') { if (!fig) throw Error('playdough: scaleBone needs a figure step before it'); fig.scaleBone[s.bone] = s.by; }
    else if (s.op === 'pose') { if (!fig) throw Error('playdough: pose needs a figure step before it'); if (s.name) fig.pose = s.name; Object.assign(fig.joints, s.joints || {}); }
    else out.push(s);
  }
  return out;
}
// steps -> sheets. The main lump is sheets[0]; blobs marked own:true (and the figure's eyes) are kept as their own
// sheets so they get their OWN ink line where they sit on the lump (eyes, bands, buttons), but every later whole-lump
// op (squash, twist, melt...) still runs on them in the same frame, so they move with the dough.
export function compile(steps, colors) {
  let cur = null; const own = [];
  const frame = () => [cur, ...own].filter(Boolean).map(s => s.box).reduce(boxUnion);
  for (const st of mergeFigureMods(steps)) {
    const op = st.op || 'blob';
    if (op === 'blob' || op === 'figure') {
      let s;
      if (op === 'blob') s = blob(st, colors.id);
      else { const fg = figureShape(st, colors.id); s = fg.shape; own.push(...fg.own); }
      if (st.own) { own.push(s); continue; }
      if (st.carve) { if (!cur) throw Error('playdough: nothing to carve yet'); cur = carve(cur, s, st.weld ?? 0.02, st.inside != null ? colors.id(st.inside) : null); }
      else cur = cur ? weld(cur, s, st.weld ?? 0.05) : s;
    } else if (op === 'morph') {
      // (cast lab) blend the dough so far INTO another step list: t 0 = what you have, 1 = the target. One character
      // turning into another (Kevin -> bat, villager -> zombie). Colour: score a = (1-t)*(bias-da), b = t*(bias-db), the
      // higher wins (t 0 = all a's colours, t 1 = all b's; between, the deeper shape wins). Fixed Nov 2: the old rule let
      // the target's colours leak in at t 0. Only the target's main lump is used (its own:true sheets are dropped). Bake each t; it is not live.
      if (!cur) throw Error('playdough: morph needs some dough first');
      const tg = compile(st.into || [], colors)[0], a = cur, t = clamp(st.t ?? 0.5, 0, 1), bias = st.bias ?? 0.04;
      if (!tg) throw Error('playdough: morph target made nothing');
      cur = { f: (x, y, z) => { const da = a.f(x, y, z), ma = MAT, db = tg.f(x, y, z), mb = MAT; MAT = (1 - t) * (bias - da) >= t * (bias - db) ? ma : mb; return da + (db - da) * t; },
        box: boxUnion(a.box, tg.box) };
    } else if (OPS[op]) {
      if (!cur && !own.length) throw Error('playdough: ' + op + ' needs some dough first');
      const o = { ...st }; if (st.color != null && (op === 'paint' || op === 'cut')) o.colorId = colors.id(st.color);
      const fb = frame(), run = (sh) => { const r = OPS[op]({ f: sh.f, box: fb }, o); return { f: r.f, box: STAY.has(op) ? boxPad(sh.box, (o.by ?? 0.03) > 0 && op !== 'paint' && op !== 'cut' ? Math.abs(o.by ?? 0.03) : 0) : r.box }; };
      if (cur) cur = run(cur);
      for (let i = 0; i < own.length; i++) own[i] = run(own[i]);
    } else throw Error('playdough: unknown op ' + op);
  }
  return [cur, ...own].filter(Boolean);
}

export async function build(recipe, opts = {}) {
  const t0 = performance.now();
  const all = [...(recipe.steps || []), ...((recipe.pieces || []).flatMap(p => p.steps || []))];
  if (all.some(s => s.op === 'figure')) await loadFigure(recipe.figure || FIGURE_URL);
  const colors = makeColors(recipe), look = { ...LOOK, ...(recipe.look || {}) };
  let shapes = piecesOf(recipe).flatMap(p => compile(p.steps, colors).map((shape, i) => ({ ...p, name: i ? p.name + '_' + i : p.name, shape })));
  if (recipe.after && recipe.after.length) {               // shared ops across all pieces: run on each, framed by the union box
    const ubox = shapes.map(p => p.shape.box).reduce(boxUnion);
    shapes = shapes.map(p => { let s = p.shape; for (const st of recipe.after) { const o = { ...st }; if (st.color != null) o.colorId = colors.id(st.color); const r = OPS[st.op]({ f: s.f, box: ubox }, o); s = { f: r.f, box: boxUnion(r.box, s.box) }; } return { ...p, shape: s }; });
  }
  const res = opts.res ?? recipe.res ?? 80;
  const meshes = shapes.map(p => ({ ...p, m: meshShape(p.shape, { res: p.res ?? res }) }));
  // ground it: lowest point at y = 0 (recipe.ground: false keeps the coordinates as written)
  let lo = Infinity; for (const p of meshes) for (let i = 1; i < p.m.positions.length; i += 3) lo = Math.min(lo, p.m.positions[i]);
  const dy = recipe.ground === false || !isFinite(lo) ? 0 : -lo;
  const palette = colors.list.map(c => srgb(c));
  let box = null;
  const pieces = meshes.map(p => {
    const { positions, normals, mats, index } = p.m;
    for (let i = 1; i < positions.length; i += 3) positions[i] += dy;
    const col = new Float32Array(mats.length * 3); for (let i = 0; i < mats.length; i++) { const c = palette[mats[i]]; col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(positions, 3)); g.setAttribute('normal', new T.BufferAttribute(normals, 3));
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(index.length > 65535 ? new T.Uint32BufferAttribute(index, 1) : new T.Uint16BufferAttribute(index, 1));
    g.setAttribute('seam', new T.BufferAttribute(look.seams === false ? new Float32Array(mats.length) : seams(index, mats, look.seamSmooth ?? 2, colors.isQuiet), 1));
    g.computeBoundingBox(); g.computeBoundingSphere();
    const bb = { min: g.boundingBox.min.toArray(), max: g.boundingBox.max.toArray() }; box = box ? boxUnion(box, bb) : bb;
    return { name: p.name, geometry: g, mats };
  });
  if (!box || !pieces.some(p => p.geometry.index.count)) throw Error('playdough: recipe made nothing (is the dough all carved or cut away?)');
  const ext = box.max.map((v, i) => v - box.min[i]), size = look.ref ?? Math.max(ext[1], Math.max(ext[0], ext[2]) * 0.8);
  // skins
  let tex = null;
  if (recipe.skin && recipe.skin.src) {
    tex = await loadTexture(recipe.skin.src, recipe.base);
    const want = recipe.skin.on && recipe.skin.on !== 'all' ? new T.Color(PALETTE[recipe.skin.on] || recipe.skin.on).getHexString() : null;
    for (const p of pieces) {
      const pos = p.geometry.attributes.position.array, mask = new Float32Array(pos.length / 3);
      for (let i = 0; i < mask.length; i++) mask[i] = !want || colors.list[p.mats[i]] === '#' + want ? 1 : 0;
      const uv = projectUV(pos, box, recipe.skin.project || 'front'), rep = recipe.skin.repeat || 1;
      for (let i = 0; i < uv.length; i++) uv[i] *= rep;
      p.geometry.setAttribute('uv', new T.BufferAttribute(uv, 2)); p.geometry.setAttribute('skinMask', new T.BufferAttribute(mask, 1));
    }
  }
  for (const p of pieces) {
    const n = p.geometry.attributes.position.count;
    if (!p.geometry.attributes.uv) p.geometry.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2));
    if (!p.geometry.attributes.skinMask) p.geometry.setAttribute('skinMask', new T.BufferAttribute(new Float32Array(n), 1));
    if (!p.geometry.attributes.seam) p.geometry.setAttribute('seam', new T.BufferAttribute(new Float32Array(n), 1));
    addShadeNormals(p.geometry, look.shadeSmooth ?? 6);
  }
  const group = new T.Group(); group.name = recipe.name || 'playdough';
  const mat = stickerMaterial({ ...look, map: tex });
  const inkW = look.ink * size, borderW = !look.border ? 0 : (look.ink + look.border) * size;   // (no white shell unless asked: D-20261105-09)
  const inkMat = shellMaterial(inkW, look.inkColor), borderMat = borderW ? shellMaterial(borderW, '#ffffff', 0.12) : null;
  for (const p of pieces) {
    const body = new T.Mesh(p.geometry, mat); body.name = p.name;
    const ink = new T.Mesh(p.geometry, inkMat); ink.name = p.name + '_ink'; ink.userData.shell = 'ink';
    group.add(body, ink);
    if (borderMat) { const b = new T.Mesh(p.geometry, borderMat); b.name = p.name + '_border'; b.userData.shell = 'border'; group.add(b); }
  }
  group.userData.playdough = { name: recipe.name, size, ink: inkW, border: borderW, inkColor: look.inkColor };
  const ms = Math.round(performance.now() - t0), tris = pieces.reduce((a, p) => a + p.geometry.index.count / 3, 0);
  return { group, pieces, box, size, look, recipe, material: mat, stats: { ms, tris, colors: colors.list } };
}

// ---------------------------------------------------------------------------------------------------------------------
// export: a GLB any viewer opens. Body: vertex colours (MeshStandardMaterial, rough). Ink: a baked shell (pushed out,
// faces flipped, black unlit) so the outline survives outside this module. The recipe rides along in extras.
export async function exportGLB(asset, opts = {}) {
  const scene = new T.Scene(), root = new T.Group(); root.name = asset.group.name; scene.add(root);
  for (const p of asset.pieces) {
    const g = p.geometry.clone(); g.deleteAttribute('skinMask'); g.deleteAttribute('seam'); g.deleteAttribute('shadeN');
    const c = g.attributes.color, sm = p.geometry.attributes.seam, inkC = srgb(asset.look.inkColor), at = asset.look.seam ?? 0.42;
    for (let i = 0; i < c.count; i++) {          // seam lines are baked into the colours (no shader needed outside)
      const col = sm && sm.getX(i) > at ? inkC.clone() : new T.Color(c.getX(i), c.getY(i), c.getZ(i));
      col.convertSRGBToLinear(); c.setXYZ(i, col.r, col.g, col.b);
    }
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, map: asset.material.uniforms.map.value || null })); m.name = p.name; root.add(m);
    if (opts.ink !== false) {
      const s = p.geometry.clone(), pos = s.attributes.position, nor = s.attributes.normal, w = asset.group.userData.playdough.ink;
      for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i) + nor.getX(i) * w, pos.getY(i) + nor.getY(i) * w, pos.getZ(i) + nor.getZ(i) * w);
      const ix = s.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
      for (let i = 0; i < nor.count; i++) nor.setXYZ(i, -nor.getX(i), -nor.getY(i), -nor.getZ(i));
      s.deleteAttribute('color'); s.deleteAttribute('skinMask'); s.deleteAttribute('uv'); s.deleteAttribute('seam'); s.deleteAttribute('shadeN');
      // (MeshBasic: three converts the sRGB hex to linear itself)
      const ink = new T.Mesh(s, new T.MeshBasicMaterial({ color: new T.Color(asset.look.inkColor) })); ink.name = p.name + '_ink'; ink.userData.shell = 'ink'; root.add(ink);
    }
  }
  root.userData = { playdough: { recipe: asset.recipe, size: asset.size, ink: asset.group.userData.playdough.ink, border: asset.group.userData.playdough.border } };
  return await new GLTFExporter().parseAsync(scene, { binary: true });
}

// load a GLB made by exportGLB (or any vertex-coloured GLB) and give it the live sticker look back
export async function loadGLB(url, opts = {}) {
  const gltf = await new GLTFLoader().loadAsync(url);
  return { group: stickerize(gltf.scene, opts), gltf };
}
export function stickerize(root, opts = {}) {
  const info = (root.children[0] && root.children[0].userData.playdough) || root.userData.playdough || {};
  root.updateMatrixWorld(true);
  const bb = new T.Box3().setFromObject(root), ext = bb.getSize(new T.Vector3());
  const size = opts.size ?? info.size ?? Math.max(ext.y, Math.max(ext.x, ext.z) * 0.8);
  const ink = opts.ink ?? info.ink ?? LOOK.ink * size, border = opts.border ?? (LOOK.border ? (info.border ?? (LOOK.ink + LOOK.border) * size) : 0);   // (a GLB's own white shell only with ?border=: D-20261105-09)
  const meshes = []; root.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    if (o.userData.shell === 'ink' || /_ink$/.test(o.name)) { o.visible = false; continue; }        // live shells replace the baked one
    const g = o.geometry;
    if (g.attributes.color) {                    // the GLB holds linear colours; the sticker shader wants sRGB values
      const c = g.attributes.color, a = new Float32Array(c.count * 3);
      for (let i = 0; i < c.count; i++) { const col = new T.Color(c.getX(i), c.getY(i), c.getZ(i)).convertLinearToSRGB(); a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; }
      g.setAttribute('color', new T.BufferAttribute(a, 3));
    } else {
      const col = (o.material && o.material.color) ? o.material.color.clone().convertLinearToSRGB() : new T.Color(PALETTE.skin), a = new Float32Array(g.attributes.position.count * 3);
      for (let i = 0; i < a.length; i += 3) { a[i] = col.r; a[i + 1] = col.g; a[i + 2] = col.b; }
      g.setAttribute('color', new T.BufferAttribute(a, 3));
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.skinMask) g.setAttribute('skinMask', new T.BufferAttribute(new Float32Array(g.attributes.position.count), 1));
    if (!g.attributes.seam) g.setAttribute('seam', new T.BufferAttribute(new Float32Array(g.attributes.position.count), 1));
    if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.attributes.shadeN) addShadeNormals(g, opts.shadeSmooth ?? 2);
    const map = o.material && o.material.map; if (map) map.colorSpace = T.NoColorSpace;
    o.material = stickerMaterial({ ...LOOK, ...opts, map });
    if (map) { const m = new Float32Array(g.attributes.position.count).fill(1); g.setAttribute('skinMask', new T.BufferAttribute(m, 1)); }
    const parent = o.parent, s = new T.Mesh(g, shellMaterial(ink, LOOK.inkColor)); s.name = o.name + '_inkLive'; s.userData.shell = 'ink'; s.position.copy(o.position); s.quaternion.copy(o.quaternion); s.scale.copy(o.scale); parent.add(s);
    if (border) { const b = new T.Mesh(g, shellMaterial(border, '#ffffff', 0.12)); b.name = o.name + '_border'; b.userData.shell = 'border'; b.position.copy(o.position); b.quaternion.copy(o.quaternion); b.scale.copy(o.scale); parent.add(b); }
  }
  return root;
}

// ---------------------------------------------------------------------------------------------------------------------
// stills: render an asset to transparent PNG data URLs from a few angles (same scale in every view, like a sheet).
// angles in degrees round the vertical axis (0 = front, +35 = turned to show its right side), elev = camera tilt down.
export function renderViews(renderer, asset, opts = {}) {
  const angles = opts.angles || [0, 35, 90], size = opts.size || 512, elev = (opts.elev ?? 10) * D2R, ss = opts.ss || 2;
  const { cx, cy, cz } = boxInfo(asset.box), pad = (asset.group.userData.playdough.border || asset.group.userData.playdough.ink) * 1.25;
  const pts = boxCorners(boxPad(asset.box, pad));
  // one frame for all views: biggest extent seen from any of them
  let half = 0;
  for (const a of angles) {
    const th = a * D2R, right = [Math.cos(th), 0, -Math.sin(th)], fwd = [Math.sin(th) * Math.cos(elev), Math.sin(elev), Math.cos(th) * Math.cos(elev)];
    const up = [fwd[1] * right[2] - fwd[2] * right[1], fwd[2] * right[0] - fwd[0] * right[2], fwd[0] * right[1] - fwd[1] * right[0]];
    for (const p of pts) { const d = [p[0] - cx, p[1] - cy, p[2] - cz]; half = Math.max(half, Math.abs(d[0] * right[0] + d[2] * right[2]), Math.abs(d[0] * up[0] + d[1] * up[1] + d[2] * up[2])); }
  }
  half *= 1.04;
  const W = size * ss;
  renderer.setPixelRatio(1); renderer.setSize(W, W, false); renderer.setClearColor(0x000000, 0);
  const scene = new T.Scene(); scene.add(asset.group);
  const cam = new T.OrthographicCamera(-half, half, half, -half, 0.01, 1000);
  const info = asset.group.userData.playdough, edge2d = opts.edge2d !== false, mask = document.createElement('canvas');
  const inner = opts.innerInk ?? 0.55, borders = [], inks = [];
  asset.group.traverse(o => {
    if (o.userData.shell === 'border') { borders.push([o, o.visible]); if (edge2d) o.visible = false; }
    if (o.userData.shell === 'ink' && edge2d && !inks.includes(o.material)) { inks.push(o.material); o.material.uniforms.w.value *= inner; }
  });
  const out = [], cv = document.createElement('canvas'); cv.width = cv.height = size; const cx2 = cv.getContext('2d');
  for (const a of angles) {
    const th = a * D2R, dist = half * 6 + 10;
    cam.position.set(cx + Math.sin(th) * Math.cos(elev) * dist, cy + Math.sin(elev) * dist, cz + Math.cos(th) * Math.cos(elev) * dist);
    cam.lookAt(cx, cy, cz); cam.near = dist - half * 4; cam.far = dist + half * 4; cam.updateProjectionMatrix();
    renderer.render(scene, cam);
    cx2.clearRect(0, 0, size, size); cx2.imageSmoothingQuality = 'high';
    if (edge2d) {   // Vega's white sticker border, cut round the whole silhouette (exact, no shell artefacts)
      const ppu = size / (2 * half), r = info.border ? (info.border - info.ink) * ppu : 0, ri = info.ink * (1 - inner) * ppu;
      mask.width = mask.height = size; const mx = mask.getContext('2d');
      mx.clearRect(0, 0, size, size); mx.drawImage(renderer.domElement, 0, 0, size, size);
      mx.globalCompositeOperation = 'source-in'; mx.fillStyle = '#ffffff'; mx.fillRect(0, 0, size, size); mx.globalCompositeOperation = 'source-over';
      const ring = (rad) => { for (const k of [1, 0.66, 0.33]) for (let i = 0; i < 48; i++) { const t = i / 48 * Math.PI * 2; cx2.drawImage(mask, Math.cos(t) * rad * k, Math.sin(t) * rad * k); } };
      if (r > 0) ring(ri + r);                          // the old white sticker border (only when the asset has one: ?border=)
      mx.globalCompositeOperation = 'source-in'; mx.fillStyle = info.inkColor || '#120a05'; mx.fillRect(0, 0, size, size); mx.globalCompositeOperation = 'source-over';
      ring(ri);                                         // outer ink a bit heavier than the inside lines (Vega's way)
    }
    cx2.drawImage(renderer.domElement, 0, 0, size, size);
    out.push({ angle: a, png: cv.toDataURL('image/png') });
  }
  scene.remove(asset.group); for (const [o, v] of borders) o.visible = v; for (const m of inks) m.uniforms.w.value /= inner;
  return out;
}

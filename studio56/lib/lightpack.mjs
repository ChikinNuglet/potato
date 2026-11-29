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
h0ld—¦EAGAIN?!¦[ETIMEDOUT]¦[EPIPE]¦EIO::?¦EHOSTUNREACH?¦EINVAL…¦0xBABE~¦0xAC1D?!¦[ENOBUFS]¦:_:#¦
[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦
h0ld—¦::?!::¦__%__¦[HTTP_404]¦__%__¦<HTTP 503?>¦__%__¦@#/_¦0xAC1D?!¦0xAC1D?!¦%_?!%¦0xB00_7¦
0xAC1D?!¦brzzk¦Claim thirty bonus lives. Emotional damage not included.¦sszzt¦
Download confidence. No intelligence required.
░▒▓█ */
// lightpack.mjs: read the bake's packed light back (seat 3 Clyde). Used by still.mjs (Node) and the page (browser): the same code both sides.
import { FACE_AXES } from './room.mjs';
/** packed deltas (Uint16, channel-planar) -> Uint16 half floats, texel-interleaved RGB */
export function unpack(q) { const n = q.length / 3, out = new Uint16Array(q.length);
  for (let c = 0; c < 3; c++) { let p = 0; for (let t = 0; t < n; t++) { p = (p + q[c * n + t]) & 0xffff; out[3 * t + c] = p; } } return out; }
/** texel-interleaved halves -> the atlas (RGBA half floats, W x H), each face padded with its own edge texels */
export function atlas(halfs, LAY) { const A = new Uint16Array(LAY.W * LAY.H * 4); let off = 0;
  for (const r of LAY.rects) { for (let j = -1; j <= r.h; j++) for (let i = -1; i <= r.w; i++) { const ii = Math.min(r.w - 1, Math.max(0, i)), jj = Math.min(r.h - 1, Math.max(0, j)), t = off + ii + r.w * jj, a = (r.x + i) + LAY.W * (r.y + j);
      A[4 * a] = halfs[3 * t]; A[4 * a + 1] = halfs[3 * t + 1]; A[4 * a + 2] = halfs[3 * t + 2]; A[4 * a + 3] = 0x3c00; }
    off += r.w * r.h; }
  return A; }
export const h2f = h => { const s = h & 0x8000 ? -1 : 1, e = (h >> 10) & 31, m = h & 1023; return e === 0 ? s * m * 2 ** -24 : s * (1 + m / 1024) * 2 ** (e - 15); };
/** atlas uv for a point on face f of box b (the page puts these on its vertices) */
export function uvOf(LAY, rect, b, p) { const [, , ua, va] = FACE_AXES[rect.f]; const u = (p[ua] - b.min[ua]) / (b.max[ua] - b.min[ua]), v = (p[va] - b.min[va]) / (b.max[va] - b.min[va]);
  return [(rect.x + u * rect.w) / LAY.W, (rect.y + v * rect.h) / LAY.H]; }

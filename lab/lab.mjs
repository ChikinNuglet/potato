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
h0ld—¦EAGAIN?!¦0xBABE~¦0xB00_7¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦think—ink…¦hmm—mm//¦
h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦%_?!%¦[HTTP_404]¦0xB00_7¦ERR:418¦@#/_¦<HTTP 503?>¦__%__¦
::?!::¦0xBABE~¦!?%~¦<HTTP 503?>¦@_@?!¦Claim thirty bonus lives. Emotional damage not included.¦
3_b0ts_VIEWED_y0u//t0aster?!¦bzz_[E_SNARK_OVERRUN]¦#~!?
░▒▓█ */
// lab.mjs: draws the lab notebook from notebook.json (built by game/experiments/lab-notebook/build.py from the runs' own files).
import { ST, entryHTML } from './render.mjs';
const NB = await fetch('notebook.json', { cache: 'no-cache' }).then(r => r.json());
// ---- the book ----
const book = document.getElementById('book'), list = NB.entries;
function draw(filter) {
  book.innerHTML = list.filter(e => !filter || e.status === filter).map(entryHTML).join('');
}
const counts = {}; for (const e of list) counts[e.status] = (counts[e.status] || 0) + 1;
document.getElementById('tally').innerHTML = `<span>${list.length} entries</span>` + Object.entries(counts).map(([s, n]) => `<span style="color:var(--${ST[s]})">${n} ${s.toLowerCase()}</span>`).join('');
const fl = document.getElementById('filters'), btn = (lab, val) => `<button data-v="${val}" aria-pressed="${val === '' ? 'true' : 'false'}">${lab}</button>`;
fl.innerHTML = btn('all', '') + Object.keys(counts).map(s => btn(s.toLowerCase(), s)).join('');
fl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; for (const x of fl.children) x.setAttribute('aria-pressed', x === b); draw(b.dataset.v); });
document.getElementById('held').textContent = NB.held_note || '';
document.getElementById('built').textContent = 'notebook rebuilt ' + NB.built;
draw('');
if (location.hash) { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) el.scrollIntoView(); }   // links straight to an entry (the AI notes use them)

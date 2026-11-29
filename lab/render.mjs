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
h0ld—¦EBUSY_?¦ERR:418¦EFAULT//¦[HTTP_404]¦ERR:418¦EBUSY_?¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦
h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦@#/_¦ERR:418¦__%__¦ERR:418¦
0xAC1D?!¦<HTTP 503?>¦%_?!%¦0xAC1D?!¦@#/_¦~//~¦<HTTP 503?>¦::?!::¦dec0d—¦
cl@im_PR1ZE//l0ading…l0ading¦R1CH_0VERN1GHT?!_results_im@ginary¦0xAC1D?!
░▒▓█ */
// render.mjs: how a lab-notebook entry is drawn (charts as plain SVG from the entry's own numbers). Shared by the lab page and the Studio 56 room.
// lab.mjs: draws the lab notebook from notebook.json (built by game/experiments/lab-notebook/build.py from the runs' own files).
// Charts are plain SVG drawn from the numbers in the file; nothing here adds a number.
export const ST = { PASS: 'pass', FAIL: 'fail', PARTIAL: 'partial', RUNNING: 'running', BUILT: 'built', PAUSED: 'paused', 'NOT RUN': 'notrun' };
const COL = ['--c1', '--c2', '--c3', '--c4', '--c5', '--c6'].map(v => getComputedStyle(document.documentElement).getPropertyValue(v).trim());
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = d => { const t = new Date(d + 'T12:00:00'); return [t.toLocaleString('en', { month: 'short' }), t.getDate()]; };

// ---- charts ----
const fmt = v => { const a = Math.abs(v); return a === 0 ? '0' : a >= 1e4 || a < 1e-2 ? v.toExponential(0).replace('e+', 'e') : a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : +v.toFixed(2) + ''; };
function ticks(lo, hi, log, n = 5) {
  if (log) { const a = Math.floor(Math.log10(lo)), b = Math.ceil(Math.log10(hi)), st = Math.max(1, Math.ceil((b - a) / n)), out = []; for (let k = a; k <= b; k += st) out.push(10 ** k); return out; }
  const span = hi - lo || 1, raw = span / n, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw), out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9 * span; v += step) out.push(+v.toPrecision(12)); return out; }
export function lineChart(c) {
  const W = 460, H = 270, L = 50, R = 12, T = 12, B = 40, pts = c.series.flatMap(s => s.pts).filter(p => p[1] != null && isFinite(p[1]));
  let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  if (!c.logy) { const pad = (y1 - y0) * 0.06 || 1; y0 -= pad; y1 += pad; }
  const X = v => L + (c.logx ? (Math.log10(v) - Math.log10(x0)) / (Math.log10(x1) - Math.log10(x0) || 1) : (v - x0) / (x1 - x0 || 1)) * (W - L - R);
  const Y = v => H - B - (c.logy ? (Math.log10(v) - Math.log10(y0)) / (Math.log10(y1) - Math.log10(y0) || 1) : (v - y0) / (y1 - y0 || 1)) * (H - T - B);
  let g = '';
  for (const t of ticks(y0, y1, c.logy)) if (t >= y0 && t <= y1) g += `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#2b241c"/><text x="${L - 6}" y="${Y(t) + 3}" text-anchor="end" fill="#9a8f7e" font-size="11">${fmt(t)}</text>`;
  for (const t of ticks(x0, x1, c.logx)) if (t >= x0 * 0.999 && t <= x1 * 1.001) g += `<line x1="${X(t)}" x2="${X(t)}" y1="${H - B}" y2="${H - B + 4}" stroke="#6d655a"/><text x="${X(t)}" y="${H - B + 16}" text-anchor="middle" fill="#9a8f7e" font-size="11">${fmt(t)}</text>`;
  g += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="#6d655a"/>`;
  g += `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle" fill="#9a8f7e" font-size="11.5">${esc(c.x)}</text><text transform="translate(12 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" fill="#9a8f7e" font-size="11.5">${esc(c.y)}</text>`;
  c.series.forEach((s, i) => { const p = s.pts.filter(q => q[1] != null && isFinite(q[1])).sort((a, b) => a[0] - b[0]); const col = COL[i % COL.length];
    g += `<polyline fill="none" stroke="${col}" stroke-width="1.8" stroke-linejoin="round" points="${p.map(q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ')}"/>`;
    if (p.length <= 30) g += p.map(q => `<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.4" fill="${col}"><title>${esc(s.name)}: ${fmt(q[0])}, ${fmt(q[1])}</title></circle>`).join(''); });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">${g}</svg>` + (c.series.length > 1 ? `<div class="legend">${c.series.map((s, i) => `<span><i style="background:${COL[i % COL.length]}"></i>${esc(s.name)}</span>`).join('')}</div>` : '');
}
export function barChart(c) {
  const W = 460, H = 230, L = 50, R = 12, T = 16, B = 44, rows = c.rows.filter(r => r[1] != null), hi = Math.max(...rows.map(r => r[1]), c.ref ? c.ref[1] : 0) * 1.12;
  const Y = v => H - B - v / hi * (H - T - B), bw = (W - L - R) / rows.length; let g = '';
  for (const t of ticks(0, hi, false)) g += `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#2b241c"/><text x="${L - 6}" y="${Y(t) + 3}" text-anchor="end" fill="#9a8f7e" font-size="11">${fmt(t)}</text>`;
  rows.forEach((r, i) => { const x = L + i * bw + bw * 0.18, w = bw * 0.64; g += `<rect x="${x}" y="${Y(r[1])}" width="${w}" height="${Y(0) - Y(r[1])}" fill="${COL[0]}" rx="2"><title>${esc(r[0])}: ${fmt(r[1])}</title></rect>`;
    g += `<text x="${x + w / 2}" y="${Y(r[1]) - 5}" text-anchor="middle" fill="#e9dfcf" font-size="11.5">${fmt(r[1])}</text><text x="${x + w / 2}" y="${H - B + 15}" text-anchor="middle" fill="#9a8f7e" font-size="11">${esc(r[0]).slice(0, 28)}</text>`; });
  if (c.ref) g += `<line x1="${L}" x2="${W - R}" y1="${Y(c.ref[1])}" y2="${Y(c.ref[1])}" stroke="${COL[1]}" stroke-dasharray="5 4" stroke-width="1.5"/><text x="${W - R}" y="${Y(c.ref[1]) - 5}" text-anchor="end" fill="${COL[1]}" font-size="11.5">${esc(c.ref[0])}</text>`;
  g += `<line x1="${L}" x2="${W - R}" y1="${Y(0)}" y2="${Y(0)}" stroke="#6d655a"/><text transform="translate(12 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" fill="#9a8f7e" font-size="11.5">${esc(c.y)}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">${g}</svg>`;
}
export let MEDIA_BASE = '';   // where lab/media/ is, seen from the page showing the entries ('' on the lab page)
export const setMediaBase = b => { MEDIA_BASE = b; };
export function media(m) { const src = m.src && !/^(https?:|\/)/.test(m.src) ? MEDIA_BASE + m.src : m.src;
  if (m.kind === 'still') return `<figure><a href="${src}" target="_blank" rel="noopener"><img src="${src}" loading="lazy" alt=""></a><figcaption>${esc(m.from)}</figcaption></figure>`;
  if (m.kind === 'video') return `<figure><video src="${src}" controls muted playsinline preload="metadata"></video><figcaption>${esc(m.from)}</figcaption></figure>`;
  if (m.kind === 'chart') return `<figure class="chart"><p class="ct">${esc(m.title)}</p>${m.type === 'bar' ? barChart(m) : lineChart(m)}<figcaption>from ${esc(m.source)}${m.note ? ' · ' + esc(m.note) : ''}</figcaption></figure>`;
  return '';
}


export function entryHTML(e) { const k = ST[e.status] || 'built', [mo, d] = day(e.date);
    return `<li class="entry" id="${e.id}" style="--st:var(--${k})"><div class="when"><b>${mo} ${d}</b>${e.date.slice(0, 4)}</div><article class="card">
      <div class="meta"><span class="pill ${k}">${esc(e.status)}</span><span class="area">${esc(e.area || '')}</span></div>
      <h2>${esc(e.title)}</h2>${e.question ? `<p class="q">${esc(e.question)}</p>` : ''}
      ${e.did && e.did.length ? `<h3>what was done</h3><ul>${e.did.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${e.found && e.found.length ? `<h3>what came out</h3><ul>${e.found.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${e.key && e.key.length ? `<h3>how we know it's right (the answer key)</h3><ul class="key">${e.key.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${e.tried && e.tried.length ? `<h3>trial and error</h3><ol class="tried">${e.tried.map(t => typeof t === 'string' ? `<li>${esc(t)}</li>` : `<li><span class="tw">${esc(t.date || '')}${t.round ? ' · ' + esc(t.round) : ''}${t.score != null ? ' · ' + esc(t.score) : ''}</span> <b class="o-${esc((t.outcome || '').toLowerCase().replace(/\s+/g, ''))}">${esc(t.outcome || '')}</b> ${esc(t.what || '')}${t.why ? `<br><span class="why">why: ${esc(t.why)}</span>` : ''}${t.lesson ? `<br><span class="lesson">lesson: ${esc(t.lesson)}</span>` : ''}</li>`).join('')}</ol>` : ''}
      ${e.weak && e.weak.length ? `<h3>what's weak</h3><ul class="weak">${e.weak.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${e.status_note ? `<p class="note">${esc(e.status_note)}</p>` : ''}
      ${e.media && e.media.length ? `<div class="media">${e.media.map(media).join('')}</div>` : ''}
      ${e.files && e.files.length ? `<div class="files">files: ${e.files.map(esc).join(' · ')}</div>` : ''}</article></li>`; }

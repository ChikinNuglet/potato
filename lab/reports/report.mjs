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
h0ld—¦EBUSY_?¦ERR:418¦EINVAL…¦[ENOMEM]¦EBUSY_?¦EHOSTUNREACH?¦:_:#¦[EINTR]¦ECONNRESET…¦
[EOVERFLOW]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦@#/_¦@#/_¦@_@?!¦
%_?!%¦~//~¦[HTTP_404]¦[HTTP_404]¦~//~¦~//~¦#//?!¦%_?!%¦__%__¦w3ll//¦03—99—¦
Mature algorithms in your area.¦b0ot…?
░▒▓█ */
// report.mjs: Studio 56's science reports (D-20261128-60: "an actual science report for every experiment on the site ... question, method,
// results with figures and graphs, how we checked it against the answer key, trial and error, and limits"). Each report is a markdown file
// (lab/reports/<id>.md, written by the crews from the runs' own files); its figures are the notebook's own charts and stills, pulled by id:
//   {{fig <entry-id> <n> | caption}}   the n-th media item (chart, still or video) of that notebook entry (0-based)
//   {{figs <entry-id>}}                every media item of that entry
// No figure is drawn here that isn't in the notebook (and so in a run file). ?r=<id> picks the report; no ?r lists them.
import { media, esc, setMediaBase } from '../render.mjs';
setMediaBase('../');
const Q = new URLSearchParams(location.search), id = Q.get('r'), main = document.getElementById('main');
const [NB, IDX] = await Promise.all([fetch('../notebook.json', { cache: 'no-cache' }).then(r => r.json()), fetch('index.json', { cache: 'no-cache' }).then(r => r.json())]);
const entry = k => NB.entries.find(e => e.id === k);
function inline(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`(.+?)`/g, '<code>$1</code>')
  .replace(/\[(.+?)\]\((.+?)\)/g, (m, t, u) => `<a href="${u.replace(/"/g, '')}">${t}</a>`); }
let figN = 0;
function fig(eid, n, cap) { const e = entry(eid); if (!e) return `<p class="miss">[figure: no notebook entry "${esc(eid)}"]</p>`; const list = n == null ? e.media : [e.media[n]];
  return list.filter(Boolean).map(m => { figN++; return `<div class="fig">${media(m)}<p class="cap"><b>Figure ${figN}.</b> ${cap ? inline(cap) : esc(m.title || '')} <a href="../#${esc(eid)}">notebook entry</a></p></div>`; }).join(''); }
function md(src) { const out = []; let list = null, table = null, para = [];
  const flush = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } if (list) { out.push(`<${list.t}>${list.items.map(i => `<li>${inline(i)}</li>`).join('')}</${list.t}>`); list = null; }
    if (table) { const [h, ...rows] = table.filter(r => !/^\s*\|?\s*-{3,}/.test(r)).map(r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
      out.push(`<table><thead><tr>${h.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`); table = null; } };
  for (const line of src.split('\n')) {
    let m;
    if ((m = /^\{\{fig\s+(\S+)\s+(\d+)\s*(?:\|\s*(.*))?\}\}\s*$/.exec(line))) { flush(); out.push(fig(m[1], +m[2], m[3])); continue; }
    if ((m = /^\{\{figs\s+(\S+)\s*\}\}\s*$/.exec(line))) { flush(); out.push(fig(m[1], null)); continue; }
    if ((m = /^(#{1,4})\s+(.*)$/.exec(line))) { flush(); const l = m[1].length; out.push(`<h${l}>${inline(m[2])}</h${l}>`); continue; }
    if (/^\s*\|/.test(line)) { if (para.length || list) flush(); (table = table || []).push(line); continue; } else if (table) flush();
    if ((m = /^\s*[-*]\s+(.*)$/.exec(line))) { if (para.length) flush(); if (!list || list.t !== 'ul') { flush(); list = { t: 'ul', items: [] }; } list.items.push(m[1]); continue; }
    if ((m = /^\s*\d+\.\s+(.*)$/.exec(line))) { if (para.length) flush(); if (!list || list.t !== 'ol') { flush(); list = { t: 'ol', items: [] }; } list.items.push(m[1]); continue; }
    if (/^\s*>\s?/.test(line)) { flush(); out.push(`<blockquote>${inline(line.replace(/^\s*>\s?/, ''))}</blockquote>`); continue; }
    if (!line.trim()) { flush(); continue; }
    if (list) flush(); para.push(line.trim()); }
  flush(); return out.join('\n'); }
if (!id) {
  document.title = 'Studio 56 · science reports';
  main.innerHTML = `<h1>Science reports</h1><p class="lede">One report for each experiment on the site: the question, the method, the results with their figures, how each was checked against its answer key, the trial and error, and the limits. Every figure is the run's own, from the <a href="../">lab notebook</a>.</p>
    <ol class="toc">${IDX.reports.map(r => `<li><a href="?r=${esc(r.id)}">${esc(r.title)}</a> <span class="d">${esc(r.date || '')}</span>${r.status ? ` <span class="st">${esc(r.status)}</span>` : ''}</li>`).join('')}</ol>`;
} else {
  const meta = IDX.reports.find(r => r.id === id);
  if (!meta) main.innerHTML = '<p>No report by that name.</p>';
  else { const src = await fetch(id + '.md', { cache: 'no-cache' }).then(r => r.text()); const body = src.replace(/^---\n[\s\S]*?\n---\n/, '');
    document.title = meta.title + ' · Studio 56'; main.innerHTML = `<p class="back"><a href="./">all reports</a></p>` + md(body); }
}

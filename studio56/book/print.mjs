// print.mjs: lays out EVERY part of the Studio 56 book on one long page for print (Dec 9 2026, game/experiments/studio56-zenodo-book-dec9/).
// The words come from reader.mjs's own parts() (same text, same order as the web edition: book-chapters.json); only the setting changes:
//  - each part starts on a new page, each chapter on a right-hand page (build_pdf.py tells it where to put the blank pages: window.__PDF_BLANKS);
//  - running heads: the book's short title on the left, the chapter on the right (CSS named pages, one per head); page numbers at the foot;
//  - a plate's drawing is turned a quarter to fill its page; a video, which paper can't play, prints its poster if it has one, else one line;
//  - the contents get the PDF's own page numbers (window.__PDF_PAGES, measured by build_pdf.py from the first pass with pypdf).
// It sets window.__printReady = { parts: [{id, kind, title, head, h}], errors } when every picture has loaded.
import { loadAll, parts, plateMore } from './reader.mjs';
const PAGES = window.__PDF_PAGES || null, BLANKS = new Set(window.__PDF_BLANKS || []), MEDIA = new Set(window.__MEDIA_FILES || []);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cssStr = s => '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ') + '"';
const data = await loadAll();
if (PAGES) data.MEAS = { sections: Object.entries(PAGES).map(([id, p]) => ({ id, start: p - 1 })) };   // the contents read MEAS: here, PDF pages
const S = parts(data), BC = data.BC || {}, SHORT = BC.short || 'Studio 56';
if (BC.title) document.title = BC.title;   // -> the PDF's Title
const ids = new Set(S.map(s => s.id));
const find = id => { if (id === 'title') id = 'intro'; if (ids.has(id)) return id; if (S.alias && S.alias[id]) return S.alias[id];
  if (/^entry-/.test(id)) { const s = S.find(x => x.kind === 'entry' && x.eid === id.slice(6)); if (s) return s.id; } return null; };
// running heads: one CSS named page per head
const heads = [...new Set(S.map(s => s.head || s.title))], pageOf = s => s.kind === 'title' ? 'bare' : s.kind === 'chapter' ? 'chap' : 'h' + heads.indexOf(s.head || s.title);
const st = document.createElement('style');
st.textContent = heads.map((h, i) => `@page h${i}:right{@top-right{content:${cssStr(h)}}}`).join('\n') + `\n@page :left{@top-left{content:${cssStr(SHORT)}}}`;
document.head.appendChild(st);
const root = document.getElementById('book'), errors = [];
for (const s of S) {
  if (BLANKS.has(s.id)) { const b = document.createElement('div'); b.className = 'blank'; b.style.page = 'bare'; b.innerHTML = '&nbsp;'; root.appendChild(b); }
  const sec = document.createElement('section'); sec.className = `pp pk-${s.kind}`; sec.id = 'p--' + s.id; sec.dataset.part = s.id; sec.style.page = pageOf(s);
  try { sec.innerHTML = await s.html(); } catch (e) { errors.push(s.id + ': ' + e.message); }
  root.appendChild(sec);
  for (const m of sec.querySelectorAll('.plate-more')) await plateMore(m);
  for (const g of sec.querySelectorAll('.plate-gap')) g.remove();
  for (const g of sec.querySelectorAll('.plate-gap2')) g.className = 'pbreak';
  for (const sp of sec.querySelectorAll('.spread')) { const img = sp.querySelector('img'), cap = sp.querySelector('.sp-cap');
    const big = img ? img.closest('a').getAttribute('href') : null;   // the full print, not the screen copy
    sp.outerHTML = `<div class="pplate"><div class="rot"><img src="${esc(big || (img && img.src) || '')}" alt=""></div>${cap ? `<p class="sp-cap">${cap.innerHTML.replace(/<span>.*?<\/span>/, '')}</p>` : ''}</div>`; }
  for (const fg of sec.querySelectorAll('figure.film')) { const d = (data.FILMS || {})[fg.dataset.film] || {}, cap = fg.querySelector('figcaption');   // a film -> its stills plate
    fg.outerHTML = `<div class="fplate">${(d.stills || []).map(x => `<figure><img src="${esc(new URL(x.file, new URL('./', import.meta.url)).href)}" alt=""><figcaption>${esc(x.t)}${x.at ? ' · ' + esc(x.at) : ''}</figcaption></figure>`).join('')}` +
      `${cap ? `<p class="cap">${cap.innerHTML}</p>` : ''}<p class="fline">${esc(d.line || 'The film itself is a separate file in this record (and in the web edition).')}</p></div>`; }
  for (const v of sec.querySelectorAll('video')) { const src = v.getAttribute('src') || '', f = src.split('/').pop(), stem = f.replace(/\.[^.]+$/, '');
    const poster = v.getAttribute('poster') || [stem + '.poster.webp', stem + '.poster.jpg', stem + '.webp', stem + '.jpg', stem + '.png'].find(x => MEDIA.has(x));
    const el = document.createElement(poster ? 'img' : 'p');
    if (poster) { el.src = /^(https?:|\/)/.test(poster) || poster.includes('/') ? poster : src.replace(/[^/]+$/, poster); el.alt = ''; el.className = 'vposter'; }
    else { el.className = 'vid'; el.textContent = `A video: it plays in the web edition, thursdaypotato.com/studio56/#${s.id}`; }
    v.replaceWith(el); }
  for (const a of sec.querySelectorAll('a[data-go]')) { const t = find(a.dataset.go); if (t) a.setAttribute('href', '#p--' + t); else a.removeAttribute('href'); a.removeAttribute('target'); }
  for (const a of sec.querySelectorAll('a[href]:not([data-go])')) { const u = new URL(a.getAttribute('href'), location.href);   // only outside links stay live in the PDF:
    if (u.origin === location.origin) { a.removeAttribute('href'); a.removeAttribute('target'); } }                             // a picture's "full size" link would point at this test server
  for (const el of sec.querySelectorAll('[id]')) if (el !== sec) el.removeAttribute('id');   // the notebook's own ids would clash across parts
  { const self = document.createElement('a'); self.className = 'anc pdf-anc'; self.href = '#p--' + s.id;   // (Dec 10, round 2) every part links to itself, so it has a PDF
    const f = sec.querySelector('p, h1, h2, h3, li, figcaption, div'); (f || sec).prepend(self); }               // destination even when the contents gives it no line of its own
  for (const an of sec.querySelectorAll('a.anc[data-anc]')) { const k = an.dataset.anc;   // (Dec 10, round 2) an old id's place: a PDF destination of its own
    if (document.getElementById('p--' + k) || S.some(x => x.id === k)) continue;                    // (Chromium makes one only for a linked-to id, so it links to itself)
    an.id = 'p--' + k; an.setAttribute('href', '#p--' + k); an.className = 'anc pdf-anc'; }
  if (s.kind === 'contents') { const h = sec.querySelector('.toc-h'); if (h) h.innerHTML = `<a href="#p--contents">${h.innerHTML}</a>`; }   // so the contents gets its own place in the PDF too
  for (const i of sec.querySelectorAll('img')) { i.loading = 'eager'; i.decoding = 'sync'; }
}
// wait for every picture; a missing one is noted (and hidden, as the web reader does)
await Promise.all([...document.images].map(i => i.complete ? null : new Promise(r => { i.onload = r; i.onerror = () => { errors.push('picture failed: ' + i.getAttribute('src')); const f = i.closest('figure'); if (f) f.style.visibility = 'hidden'; r(); }; })));
if (document.fonts) await document.fonts.ready;
await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
window.__printReady = { errors, parts: S.map(s => { const el = document.getElementById('p--' + s.id); return { id: s.id, kind: s.kind, title: s.title, head: s.head || s.title, chapter: s.chapter || null, zone: s.zone || null, h: el ? el.offsetHeight : 0 }; }),
  contents: [...document.querySelectorAll('.pk-contents a[data-go]')].map(a => [a.dataset.go, (a.querySelector('.p') || {}).textContent || '']) };

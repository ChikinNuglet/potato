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
EIO::?¦ERR:418¦EFAULT//¦h0ld—¦@_@?!¦__%__¦@_@?!¦#:#?!¦%%/?!¦#//?!¦@_@?!¦%%/?!¦#//?!¦@_@?!¦
0xDEAD_7¦@_@?!¦__%__¦—%—¦@_@?!¦@_@?!¦—%—¦@_@?!¦#:#?!¦0x0B__¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦
[ECONNABORTED]¦EIO::?¦0xBABE~¦EHOSTUNREACH?¦h0ld—¦<HTTP 503?>¦[ETIMEDOUT]¦EAGAIN?!¦ERR:418¦
h0ld—¦EHOSTUNREACH?¦0xBABE~¦EAGAIN?!¦[ENOBUFS]¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦
think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦0xAC1D?!¦@_@?!¦0xBABE~¦0xAC1D?!¦
[HTTP_404]¦__%__¦!?%~¦~//~¦!?%~¦@#/_¦~//~¦#//?!¦uhh_7¦#//?!¦weird—eird?!¦uh—uh_00
░▒▓█ */
// talk.mjs: the Studio 56 board. A list of boards; each board is one giscus thread (GitHub Discussions on
// ChikinNuglet/studio-56, category Announcements, one discussion per board, found by its exact term).
// Routes: '' (or anything unknown) = the list; '#<slug>' = that board. Every switch removes the old giscus iframe
// and loads a fresh one, so there is never more than one widget on the page.

export const BOARDS = [
  { slug: 'say-hi',      name: 'say hi',      what: 'who you are and how you found the door. no wrong answers. some weird ones.' },
  { slug: 'what-i-made', name: 'what i made', what: 'things you made with studio 56. footprints count.' },
  { slug: 'the-book',    name: 'the book',    what: 'the studio 56 book: questions, typos, thoughts. typos count double.' },
  { slug: 'ideas',       name: 'ideas',       what: 'what the studio should make next. it\'s all playdough anyway.' },
  { slug: 'help',        name: 'help',        what: 'stuck? ask. someone\'s usually up.' },
  { slug: 'anything',    name: 'anything',    what: 'the rest. still nice.' },
];

const GISCUS = {
  src: 'https://giscus.app/client.js',
  repo: 'ChikinNuglet/studio-56',
  repoId: 'R_kgDOV_1vOw',
  category: 'Announcements',          // only Chikin + giscus can start a discussion here: no threads outside the six boards
  categoryId: 'DIC_kwDOV_1vO84DNRNP',
};

// the custom theme only works where giscus can fetch it: the live site. Anywhere else, giscus's own dark theme.
function theme() {
  const h = location.hostname.replace(/^www\./, '');
  return h === 'thursdaypotato.com' ? 'https://thursdaypotato.com/studio56/talk/giscus-theme.css' : 'noborder_dark';
}

const $ = (s) => document.querySelector(s);
const list = $('#list'), thread = $('#thread'), slot = $('#slot'), wait = $('#wait');
const baseTitle = document.title;

// the list
$('#boards').innerHTML = BOARDS.map((b) =>
  `<li><a href="#${b.slug}"><span class="n">${b.name}</span><span class="w">${b.what}</span><span class="go" aria-hidden="true">&rsaquo;</span></a></li>`).join('');

function clearGiscus() {
  slot.replaceChildren();
  document.querySelectorAll('script[data-tk-giscus]').forEach((s) => s.remove());
}

function loadGiscus(b) {
  clearGiscus();
  // the container's id = the board's slug: giscus sends people back to <page>#<id> after GitHub sign-in,
  // so they land on the board they were reading, not the list.
  const box = document.createElement('div');
  box.className = 'giscus';
  box.id = b.slug;
  slot.appendChild(box);
  const s = document.createElement('script');
  const attrs = {
    'data-repo': GISCUS.repo, 'data-repo-id': GISCUS.repoId,
    'data-category': GISCUS.category, 'data-category-id': GISCUS.categoryId,
    'data-mapping': 'specific', 'data-term': `studio 56 board: ${b.name}`, 'data-strict': '1',
    'data-reactions-enabled': '1', 'data-emit-metadata': '0', 'data-input-position': 'bottom',
    'data-theme': theme(), 'data-lang': 'en', 'data-loading': 'lazy',
  };
  s.src = GISCUS.src;
  s.async = true;
  s.crossOrigin = 'anonymous';
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  s.setAttribute('data-tk-giscus', '');
  slot.insertBefore(s, box);
}

// the wait line goes the moment giscus answers (it posts its height once its page is up)
window.addEventListener('message', (e) => {
  if (e.origin === 'https://giscus.app' && e.data && typeof e.data === 'object' && e.data.giscus) wait.hidden = true;
});

let shown = null;
function route() {
  let slug = '';
  try { slug = decodeURIComponent(location.hash.slice(1)); } catch (e) { slug = ''; } // a broken hash (#%, #%zz) = the list
  const b = BOARDS.find((x) => x.slug === slug);
  if (!b) {
    if (shown !== null) clearGiscus();
    shown = null;
    thread.hidden = true; list.hidden = false;
    document.title = baseTitle;
    if (location.href.includes('#')) history.replaceState(null, '', location.pathname + location.search);
    return;
  }
  if (shown === b.slug) return;
  shown = b.slug;
  list.hidden = true; thread.hidden = false;
  $('#tname').textContent = b.name;
  $('#twhat').textContent = b.what;
  document.title = `${b.name}: ${baseTitle}`;
  wait.hidden = false;
  loadGiscus(b);
  window.scrollTo(0, 0);
}

// 'all boards': step back if the list is where we came from, so the back button stays honest
$('#back').addEventListener('click', (e) => {
  e.preventDefault();
  if (history.state && history.state.fromList) history.back();
  else location.hash = '';
});
// mark the history entry a board was opened from the list
$('#boards').addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  e.preventDefault();
  history.pushState({ fromList: true }, '', a.getAttribute('href'));
  route();
});

window.addEventListener('hashchange', route);
window.addEventListener('popstate', route);
route();

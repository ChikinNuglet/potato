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
EIO::?¦ERR:418¦EFAULT//¦h0ld—¦@_@?!¦__%__¦@_@?!¦#:#?!¦%%/?!¦#//?!¦#//?!¦%%/?!¦#//?!¦#:#?!¦
0xDEAD_7¦#//?!¦~//~¦—%—¦__%__¦@_@?!¦—%—¦^^::#¦!?%~¦0x0B__¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦
[ECONNABORTED]¦EIO::?¦0xBABE~¦EHOSTUNREACH?¦h0ld—¦<HTTP 503?>¦[ETIMEDOUT]¦EAGAIN?!¦ERR:418¦
h0ld—¦[EOVERFLOW]¦0xAC1D?!¦0xBABE~¦EFAULT//¦:_:#¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦think—ink…¦
hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦!?%~¦^^::#¦<HTTP 503?>¦0xAC1D?!¦0xAC1D?!¦
ERR:418¦[HTTP_404]¦^^::#¦__%__¦0xBABE~¦#//?!¦ERR:418¦wait—ait—¦FR33_TR1AL//b@d_decisi0ns¦
w3ird?!¦AUR@_driver_c0nflict?!_upgr@de
░▒▓█ */
/* key/scan.js: "scan his key". Points the camera at his key sticker and reads the QR in THIS browser (Nov 15 2026, the key-qr crew, for Chikin:
   "we create the tool to translate the key to qr, make that free, and it saves no historical").
   - Uses the browser's own BarcodeDetector when it has one; otherwise jsQR (key/vendor/jsQR.js, Apache-2.0). If jsQR isn't on the page already it
     is loaded once from this same site (the key page loads it up front so nothing is fetched after load there).
   - Frames live in memory only: nothing is drawn anywhere you can see, saved, or sent. The camera turns off the moment a key is read, or on cancel,
     or when you leave the page.
   PotatoScan.open({ onKey: function (text) {}, say: 'optional line' })   PotatoScan.can() -> true if this browser can open a camera at all.
   The overlay is built here (inline styles) so any page can use it with one script tag. */
(function () {
  var here = (document.currentScript && document.currentScript.src) || '';
  var vendor = here ? here.replace(/scan\.js(\?.*)?$/, 'vendor/jsQR.js') : 'vendor/jsQR.js';
  var live = null;   // { stream, box, timer }

  function can() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }

  function loadJsQR() {
    if (window.jsQR) return Promise.resolve(window.jsQR);
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = vendor; s.onload = function () { window.jsQR ? ok(window.jsQR) : no(new Error('no jsQR')); };
      s.onerror = function () { no(new Error('no jsQR')); }; document.head.appendChild(s);
    });
  }

  function native() {
    try { if ('BarcodeDetector' in window) return window.BarcodeDetector.getSupportedFormats().then(function (f) { return f.indexOf('qr_code') >= 0 ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null; }).catch(function () { return null; }); } catch (e) {}
    return Promise.resolve(null);
  }

  function close() {
    if (!live) return;
    var l = live; live = null;
    clearTimeout(l.timer);
    if (l.stream) l.stream.getTracks().forEach(function (t) { t.stop(); });
    if (l.video) { try { l.video.pause(); } catch (e) {} l.video.srcObject = null; }
    if (l.ctx) { l.ctx.clearRect(0, 0, l.canvas.width, l.canvas.height); l.canvas.width = l.canvas.height = 0; }
    if (l.box && l.box.parentNode) l.box.parentNode.removeChild(l.box);
    if (l.back) try { l.back.focus(); } catch (e) {}
  }

  function el(tag, css, text) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; }

  function open(o) {
    o = o || {}; close();
    var box = el('div', 'position:fixed;inset:0;z-index:2147483000;background:rgba(3,6,4,.94);display:grid;place-items:center;padding:16px;box-sizing:border-box');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Scan his key');
    var card = el('div', 'width:min(420px,100%);background:#f3dfae;color:#120a05;border:5px solid #120a05;border-radius:14px 18px 13px 17px;box-shadow:5px 6px 0 2px #000;padding:14px;display:grid;gap:10px;font:400 16px/1.4 system-ui,-apple-system,sans-serif');
    var line = el('p', 'margin:0;font:400 1.05rem/1.35 "Major Mono Display","SF Mono",ui-monospace,Menlo,monospace;text-transform:lowercase', o.say || 'hold my key square inside the frame.');
    var wrap = el('div', 'position:relative;aspect-ratio:1;border:4px solid #120a05;border-radius:10px;overflow:hidden;background:#120a05');
    var video = el('video', 'width:100%;height:100%;object-fit:cover;display:block');
    video.setAttribute('playsinline', ''); video.muted = true; video.setAttribute('aria-hidden', 'true');
    var frame = el('div', 'position:absolute;inset:18%;border:4px dashed #f3dfae;border-radius:8px;pointer-events:none');
    var note = el('p', 'margin:0;font-size:.85rem;opacity:.8', 'Read here, on this device. Nothing is saved or sent. The camera turns off as soon as it reads his key.');
    var cancel = el('button', 'min-height:52px;background:#c9a7ff;color:#120a05;border:3px solid #120a05;border-radius:9px 13px 8px 12px;box-shadow:3px 4px 0 1px #120a05;font:400 1rem "Major Mono Display",ui-monospace,Menlo,monospace;text-transform:lowercase;cursor:pointer', 'cancel');
    cancel.type = 'button';
    wrap.appendChild(video); wrap.appendChild(frame); card.appendChild(line); card.appendChild(wrap); card.appendChild(note); card.appendChild(cancel); box.appendChild(card);
    document.body.appendChild(box);
    var me = live = { box: box, video: video, back: document.activeElement };
    cancel.onclick = close; box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); }); cancel.focus();
    function fail(msg) { if (live !== me) return; line.textContent = msg; frame.style.display = 'none'; }
    if (!can()) { fail("this browser can't open a camera here. type the key instead."); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }).then(function (stream) {
      if (live !== me) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
      me.stream = stream; video.srcObject = stream; return video.play().then(function () { return native(); }).then(function (det) {
        // jsQR always stands behind the native reader: some native readers start but never find anything (seen in headless Chrome on a Mac)
        return loadJsQR().then(function (j) { return { det: det, jsqr: j }; }, function () { if (det) return { det: det }; throw new Error('no reader'); });
      }).then(function (how) {
        if (live !== me) return;
        var canvas = me.canvas = document.createElement('canvas'), ctx = me.ctx = canvas.getContext('2d', { willReadFrequently: true });
        function done(text) { if (live !== me) return; close(); if (typeof o.onKey === 'function') o.onKey(text); }
        function tick() {
          if (live !== me) return;
          var w = video.videoWidth, h = video.videoHeight;
          if (!w || !h) { me.timer = setTimeout(tick, 120); return; }
          var native = how.det ? how.det.detect(video).then(function (r) { return r && r[0] && r[0].rawValue; }, function () { return null; }) : Promise.resolve(null);
          native.then(function (text) {
            if (live !== me) return;
            if (text) { done(text); return; }
            if (!how.jsqr) { me.timer = setTimeout(tick, 150); return; }
            jsqrTick();
          });
        }
        function jsqrTick() {
          var w = video.videoWidth, h = video.videoHeight;
          var s = Math.min(1, 720 / Math.max(w, h)); canvas.width = Math.round(w * s); canvas.height = Math.round(h * s);
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          var img = ctx.getImageData(0, 0, canvas.width, canvas.height), r = how.jsqr(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' });
          img = null;
          if (r && r.data) done(r.data); else me.timer = setTimeout(tick, 120);
        }
        tick();
      });
    }).catch(function () { fail("no camera (or it said no). type the key instead."); });
  }

  window.addEventListener('pagehide', close);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') close(); });
  window.PotatoScan = { open: open, close: close, can: can };
})();

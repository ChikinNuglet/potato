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
h0ld—¦0xB00_7¦[ENETDOWN]¦0xB00_7¦0xB00_7¦EAGAIN?!¦ERR:418¦[EOVERFLOW]¦[ENOMEM]¦[ENETDOWN]¦
EFAULT//¦[HTTP_404]¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦
[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦__%__¦::?!::¦[HTTP_404]¦!?%~¦0xBABE~¦@#/_¦#:#?!¦@#/_¦0xBABE~¦
~//~¦0xAC1D?!¦0xBABE~¦[E_COMEBACK_DROPPED]¦grrkzt¦anyway—way#¦yep—ep—
░▒▓█ */
export const GAMMA_STEAM = 1.33, DELTA = 0.1, P0 = 101325;
export function minnaert(r, { rho = 958.4, p = P0, gamma = GAMMA_STEAM } = {}) { return Math.sqrt(3 * gamma * p / rho) / (2 * Math.PI * r); }
export function createBubbleSound({ maxPlay = 900, gain = 0.03 } = {}) {
  let ctx = null, out = null, muted = false, queue = [], tAhead = 0, timer = null;
  const CH = 0.1;   // render 100 ms of sound at a time, scheduled back to back
  function start() { if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ctx = new AC(); out = ctx.createGain(); out.gain.value = muted ? 0 : 1;
    // the pot is a steel can with the bubbles in it: its open top lets the high end out, its walls take a little (a gentle low-pass, OURS)
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6000; out.connect(lp); lp.connect(ctx.destination);
    tAhead = ctx.currentTime + 0.05; timer = setInterval(render, 40); }
  function render() { if (!ctx) return; while (tAhead < ctx.currentTime + 0.2) {
      const sr = ctx.sampleRate, n = Math.round(CH * sr), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
      const mine = queue; queue = [];
      for (const e of mine) { const f = minnaert(e.r, { p: P0 + 958.4 * 9.81 * (e.depth || 0) }); if (!(f > 20 && f < 20000)) continue;
        const tau = 1 / (Math.PI * f * DELTA), A = gain * e.amp, i0 = Math.floor(Math.random() * n), len = Math.min(n - i0, Math.ceil(tau * 6 * sr)), w = 2 * Math.PI * f / sr, k = Math.exp(-1 / (tau * sr));
        let env = A; for (let i = 0; i < len; i++) { d[i0 + i] += env * Math.sin(w * i); env *= k; } }
      const src = ctx.createBufferSource(); src.buffer = buf; src.connect(out); src.start(tAhead); tAhead += CH; } }
  /** feed one frame's bubbles: born + burst lists of { d (m), depth (m) }; realPerS / drawnPerS from boil.mjs; dt the frame (s) */
  function feed(born, burst, realPerS, dt) { if (!ctx || muted) return;
    const want = Math.min(maxPlay, realPerS) * dt, have = born.length + burst.length; if (!have) return;
    const amp = Math.sqrt(Math.max(1, realPerS * dt) / Math.max(1, want));
    for (let k = 0; k < want; k++) { const useBurst = Math.random() < burst.length / have, src = useBurst ? burst : born, b = src[Math.floor(Math.random() * src.length)];
      queue.push({ r: (b.d0 || b.d) / 2 * Math.exp(0.15 * (Math.random() - 0.5)), depth: useBurst ? 0 : b.depth || 0.06, amp: useBurst ? amp * 0.5 : amp }); } }
  return { start, feed, mute(m) { muted = m; if (out) out.gain.value = m ? 0 : 1; }, get on() { return !!ctx; } };
}

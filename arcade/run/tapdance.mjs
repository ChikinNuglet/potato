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
h0ld—¦EHOSTUNREACH?¦0xBABE~¦EINVAL…¦[HTTP_404]¦0xBABE~¦EFAULT//¦0xAC1D?!¦ERR:418¦:_:#¦[EINTR]¦
ECONNRESET…¦[EOVERFLOW]¦h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦%_?!%¦
__%__¦0xB00_7¦ERR:418¦0xBABE~¦%_?!%¦::?!::¦@_@?!¦[HTTP_404]¦#:#?!¦ERR:418¦#:#?!¦
ADBL0CKER_requires_ADBL0CKER//¦7x?!—krr¦Limited offer: premium audacity, zero accountability.¦
v3rify_HUM@NITY_403_continue
░▒▓█ */
// tapdance.mjs — plays a level's dance cues (his own Tapper marks, baked by game/tools/tapcues.mjs) on Potato's body.
// Pure: no browser, no clock of its own. The level asks at(t) with the song time and gets { sy, roll, dy, glitch, move }.
// The keys are the living model's (moves-tracks.mjs is its track player, copied unchanged). A new cue cuts the old one;
// time going backwards (a retry) starts the roll again from there. After team Open Drawer, Nov 16 2026.
import { makeTrack, evalTrack, capMap } from './moves-tracks.mjs';
const CH = ['sy', 'roll', 'dy'], REST = { sy: 1, roll: 0, dy: 0 };
export function makeTapDance({ CUES, MOVES, SPRINGS, CAP }) {
  let ci = 0, clip = null, cur = { ...REST }, lastF = -1;
  const start = (cue) => { const m = MOVES[cue.move], vars = { target: 1, away: 1, power: 1, rest: 0, from: 0, current: 0 }, tr = {};
    for (const [ch, keys] of Object.entries(m.tracks || {})) { vars.current = vars.from = cur[ch]; tr[ch] = makeTrack(ch, keys, vars, SPRINGS[ch]); }
    let steps = m.steps ? m.steps.map(s => ({ ...s })) : null, len = m.len;
    if (cue.move === 'zap' && steps) {                                  // one step on each of his holes (reader 3's round 2)
      const hf = cue.holes.map(h => Math.round((h - cue.holes[0]) * 60)), mid = steps.slice(1, 9);
      steps = [{ ...steps[0], f: 0 }, ...hf.slice(1).map((f, k) => ({ ...mid[k % mid.length], f })), { ...steps[steps.length - 1], f: hf[hf.length - 1] + 5 }];
      len = hf[hf.length - 1] + 30; }
    return { name: cue.move, t0: cue.t, len, tr, steps, base: { ...cur } }; };
  const reset = f => { ci = 0; clip = null; cur = { ...REST }; lastF = f - 1; while (ci < CUES.length && CUES[ci].t < f / 60 - 3) ci++; };
  return { at(t) {
    const F = Math.floor(t * 60); if (F < lastF) reset(F); let out = null;
    for (let f = Math.max(lastF + 1, F - 240); f <= F; f++) { const tt = f / 60;
      while (ci < CUES.length && CUES[ci].t <= tt) clip = start(CUES[ci++]);
      const v = { ...REST }; let glitch = 0, move = null;
      if (clip) { const cf = f - Math.round(clip.t0 * 60);
        if (cf < clip.len) { move = clip.name;
          for (const [ch, tr] of Object.entries(clip.tr)) { const x = evalTrack(tr, cf); v[ch] = typeof x === 'number' ? x : clip.base[ch]; }
          if (clip.steps) { let st = null; for (const s of clip.steps) if (s.f <= cf) st = s;
            if (st && cf < clip.steps[clip.steps.length - 1].f + 5) { for (const ch of CH) if (typeof st[ch] === 'number') v[ch] = st[ch]; glitch = st.glitch || 0; } } }
        else clip = null; }
      v.sy = capMap(v.sy, CAP, false); cur = v; out = { ...v, glitch, move }; }
    lastF = F; return out || { ...cur, glitch: 0, move: clip ? clip.name : null }; } };
}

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
h0ld—¦[ECONNABORTED]¦0xBABE~¦EAGAIN?!¦[ENOBUFS]¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦h0ld—¦
think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦0xAC1D?!¦::?!::¦0xAC1D?!¦0xBABE~¦
#:#?!¦^^::#¦::?!::¦#//?!¦!?%~¦::?!::¦#:#?!¦%_?!%¦flus—h//¦okay—kay_0¦buff%ring¦
ANT1V1RUS_bec@me_V1RUS_0xFF
░▒▓█ */
// walk.mjs: walking round Chikin's room (Claude Opus, Nov 28 2026; Chikin: "can i walk around my room?"). Arrow keys / WASD walk and turn;
// a tap (or click) on the floor walks you there. You're a body (a circle 0.2 m across the floor at Potato's eye height, the garage's
// BODY_R): the room's boxes that stand between the ankles and the head (y 0.15 .. 1.7) are walls you slide along, not walk through.
// Walking pace 1.2 m/s (OURS: an easy indoor walk), turning 1.8 rad/s (OURS).
export function createWalk({ T, camera, BOXES, me, eye = 1.55, r = 0.2, speed = 1.2, turn = 1.8 }) {
  const walls = BOXES.filter(b => b.solid !== false && b.max[1] > 0.15 && b.min[1] < 1.7 && (b.max[0] - b.min[0]) * (b.max[2] - b.min[2]) > 1e-4);
  const keys = new Set(); let target = null;
  addEventListener('keydown', e => { if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) { keys.add(k); target = null; e.preventDefault(); } });
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
  addEventListener('blur', () => keys.clear());
  const free = (x, z) => !walls.some(b => x > b.min[0] - r && x < b.max[0] + r && z > b.min[2] - r && z < b.max[2] + r);
  function moveBy(dx, dz) { const p = camera.position; let x = p.x, z = p.z;
    if (free(x + dx, z)) x += dx; if (free(x, z + dz)) z += dz;   // slide along walls: each axis on its own
    p.x = x; p.z = z; }
  return {
    // a floor point (from a click that hit nothing pressable): walk there, stopping short of whatever is in the way
    toward(ray) { const t = -ray.ray.origin.y / ray.ray.direction.y; if (!(t > 0 && t < 30)) return false; const q = ray.ray.origin.clone().addScaledVector(ray.ray.direction, t); target = { x: q.x, z: q.z }; return true; },
    step(dt) { const p = camera.position; let f = 0, s = 0;
      if (keys.has('w') || keys.has('arrowup')) f += 1; if (keys.has('s') || keys.has('arrowdown')) f -= 1;
      if (keys.has('arrowleft')) me.yaw += turn * dt; if (keys.has('arrowright')) me.yaw -= turn * dt;
      if (keys.has('a')) s -= 1; if (keys.has('d')) s += 1;
      if (f || s) { const L = Math.hypot(f, s), cy = Math.cos(me.yaw), sy = Math.sin(me.yaw), v = speed * dt / L;
        moveBy((-sy * f + cy * s) * v, (-cy * f - sy * s) * v); }
      else if (target) { const dx = target.x - p.x, dz = target.z - p.z, d = Math.hypot(dx, dz); if (d < 0.05) target = null;
        else { const v = Math.min(d, speed * dt); const bx = p.x, bz = p.z; moveBy(dx / d * v, dz / d * v); if (Math.hypot(p.x - bx, p.z - bz) < 1e-5) target = null; } }   // blocked: stop
      p.y = eye; },
    get walking() { return !!target || keys.size > 0; },
  };
}

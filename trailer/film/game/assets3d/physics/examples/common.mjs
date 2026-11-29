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
h0ld—¦0xAC1D?!¦[ENOMEM]¦[EINTR]¦[EINTR]¦[ENOMEM]¦EFAULT//¦:_:#¦[EINTR]¦ECONNRESET…¦[EOVERFLOW]¦
h0ld—¦think—ink…¦hmm—mm//¦h0ld—¦[EOVERFLOW]¦EIO::?¦0xBABE~¦h0ld—¦[HTTP_404]¦!?%~¦0xB00_7¦!?%~¦
0xB00_7¦::?!::¦%_?!%¦^^::#¦#:#?!¦~//~¦[HTTP_404]¦%_?!%¦[ETIMEDOUT]¦@#/_¦[ENOENT]¦hmm_0x
░▒▓█ */
// spudphys examples — shared page harness: renderer, camera, sticker-ish look (ink shells), a scrub bar.
// three.js is an optional peer: these pages load the game's vendored r180 through the import map.
// Every page drives the world from a pure function of song time, so the slider can jump anywhere (simulateTo).

import * as THREE from 'three';

export { THREE };
export const INK = 0x120a05, PAPER = 0xf3ead8, DOUGH = 0xe9dcc0;

/** Ink shell: the same geometry drawn back-faces-only, pushed out along its normals (Vega's thick outline). */
export function inkShell(geometry, width = 0.025, color = INK) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { w: { value: width }, c: { value: new THREE.Color(color) } },
    vertexShader: 'uniform float w; void main(){ vec3 p = position + normal * w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.0); }',
    side: THREE.BackSide,
  });
  return new THREE.Mesh(geometry, mat);
}
/** Flat cel-ish material. */
export function toon(color, opts = {}) {
  const grad = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 255, 255, 255, 255]), 2, 1);
  grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
  return new THREE.MeshToonMaterial({ color, gradientMap: grad, ...opts });
}
/** Mesh + ink shell in one group. */
export function sticker(geometry, color, ink = 0.025, opts = {}) {
  const g = new THREE.Group();
  g.add(inkShell(geometry, ink));
  g.add(new THREE.Mesh(geometry, toon(color, opts)));
  return g;
}

/**
 * Sets up the page. opts: { title, duration, info(world) -> string, update(t), cameraAt(t) -> [x,y,z, lookX, lookY, lookZ] }
 * Returns { scene, camera, renderer, start(world, drive, update) }.
 */
export function page(opts) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PAPER);
  const camera = new THREE.PerspectiveCamera(opts.fov ?? 35, 1, 0.05, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8a888, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-3, 6, 5); scene.add(sun);

  const ui = document.createElement('div');
  ui.className = 'ui';
  ui.innerHTML = `<div class="row"><b>${opts.title}</b><span class="info"></span></div>
    <div class="row"><button class="play">pause</button><input class="scrub" type="range" min="0" max="${opts.duration}" step="0.001" value="0">
    <span class="t">0.00 s</span></div>
    <div class="row small"><span class="hash"></span><span class="ms"></span></div>`;
  document.body.appendChild(ui);
  const style = document.createElement('style');
  style.textContent = `html,body{margin:0;height:100%;overflow:hidden;background:#f3ead8;font:13px/1.35 ui-monospace,Menlo,monospace;color:#120a05}
    canvas{display:block;width:100vw;height:100vh}
    .ui{position:fixed;left:12px;right:12px;bottom:12px;background:#fffaf0;border:3px solid #120a05;border-radius:14px;padding:8px 12px;box-shadow:0 0 0 3px #fff}
    .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.row+.row{margin-top:6px}.small{opacity:.75;font-size:12px}
    .scrub{flex:1;min-width:120px;accent-color:#7b3cf2}button{font:inherit;border:2px solid #120a05;border-radius:10px;background:#fff;padding:2px 10px;cursor:pointer}
    .info{margin-left:auto}`;
  document.head.appendChild(style);
  const $ = (s) => ui.querySelector(s);

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  function start(world, drive, update) {
    const params = new URLSearchParams(location.search);
    let t = Number(params.get('t') ?? 0), playing = !params.has('t'), last = performance.now(), stepMs = 0;
    world.begin(drive);
    $('.play').onclick = () => { playing = !playing; $('.play').textContent = playing ? 'pause' : 'play'; last = performance.now(); };
    $('.scrub').oninput = (e) => { t = Number(e.target.value); playing = false; $('.play').textContent = 'play'; };
    if (!playing) $('.play').textContent = 'play';
    function frame(now) {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (playing) { t += dt; if (t > opts.duration) t = 0; }
      const a = performance.now();
      const k0 = world.k;
      if (playing && t > 0.05) world.play(t, drive, 4); else world.simulateTo(t, drive);   // a scrub may jump anywhere
      const steps = Math.max(1, Math.abs(world.k - k0));
      stepMs = stepMs * 0.9 + 0.1 * ((performance.now() - a) / steps);
      update(t);
      const c = opts.cameraAt ? opts.cameraAt(t) : [0, 1.2, 6, 0, 0.6, 0];
      camera.position.set(c[0], c[1], c[2]); camera.lookAt(c[3], c[4], c[5]);
      renderer.render(scene, camera);
      $('.scrub').value = t; $('.t').textContent = t.toFixed(2) + ' s';
      $('.hash').textContent = `step ${world.k}  state hash ${world.hash()}`;
      $('.ms').textContent = `  ~${stepMs.toFixed(2)} ms/step`;
      if (opts.info) $('.info').textContent = opts.info(world);
      window.__spud = { t, k: world.k, hash: world.hash(), ready: true };
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  return { scene, camera, renderer, start };
}

/** Ground: a paper floor with ink stripes every 1 unit so running reads. */
export function ground(scene, length = 400) {
  const g = new THREE.Group();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(length, 12), toon(0xe7dcc4));
  floor.rotation.x = -Math.PI / 2; floor.position.set(length / 2 - 20, 0, 0); g.add(floor);
  const stripe = new THREE.BoxGeometry(0.06, 0.004, 3), mat = new THREE.MeshBasicMaterial({ color: 0xcbbd9f });
  for (let x = -20; x < length - 20; x += 1) { const m = new THREE.Mesh(stripe, mat); m.position.set(x, 0.002, 0); g.add(m); }
  scene.add(g);
  return g;
}

/** A tube BufferGeometry rebuilt in place from points + parallel-transport frames (spudphys rope.frames). */
export function tube(points, radial = 8, radius = 0.04) {
  const m = points, g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * m * radial), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(3 * m * radial), 3));
  const idx = [];
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < radial; i++) {
    const a = j * radial + i, b = j * radial + (i + 1) % radial, c = a + radial, d = b + radial;
    idx.push(a, b, c, b, d, c);
  }
  g.setIndex(idx);
  const cs = [], sn = []; for (let i = 0; i < radial; i++) { cs.push(Math.cos(2 * Math.PI * i / radial)); sn.push(Math.sin(2 * Math.PI * i / radial)); }
  g.userData.update = (pts, frames, r = radius) => {
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    for (let j = 0; j < m; j++) for (let i = 0; i < radial; i++) {
      const f = 9 * j, o = 3 * (j * radial + i);
      const nx = frames[f + 3] * cs[i] + frames[f + 6] * sn[i], ny = frames[f + 4] * cs[i] + frames[f + 7] * sn[i], nz = frames[f + 5] * cs[i] + frames[f + 8] * sn[i];
      N[o] = nx; N[o + 1] = ny; N[o + 2] = nz;
      P[o] = pts[3 * j] + nx * r; P[o + 1] = pts[3 * j + 1] + ny * r; P[o + 2] = pts[3 * j + 2] + nz * r;
    }
    g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true; g.computeBoundingSphere();
  };
  return g;
}

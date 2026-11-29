---
title: The site's front door: a neon sign that falls and breaks, and a traced wormhole throat
date: 2026-11-28
status: BUILT
entries: site-door
---
# The site's front door: a neon sign that falls and breaks, and a traced wormhole throat
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the build's own files, 2026-11-28.*

## Abstract
The question was whether the site's front door could be made entirely from studio pieces. It is ChikinNuglet's logo bent as neon tube, hanging in a void. Press it and it falls, and it breaks if the fall carries more energy than the glass can take. A wormhole then opens where it hung. The throat's size over time is read from a recorded run of Einstein's equations, and the view through it comes from light rays traced through a Morris-Thorne (Ellis) throat. The sign is 5.594 m of 12 mm glass tube, about 0.78 kg with its electrodes. It drops 1.28 m, bringing 9.81 J against the 0.0069 J that breaks a 10 cm span of tube, so it breaks. The throat grows from 0.22 m to 1.10 m in 3.3 s, following the studio's "more ghost 1 %" run. What shows through it is a table of 5,376 rays (28 camera distances x 192 angles) traced by `spacetime.mjs`. A far ray at 75 degrees comes out at 74.84 degrees, nearly straight, as it should. The status is BUILT: a piece made, with no overall pass rule. The parts carry their own checks, from the shelf and from the wormhole experiments. The look has no photo answer key, the throat's start size and time scale are our choices, and the crackle sound is still being built.

## 1. Question
ChikinNuglet: "Start with the door: my logo as a neon light ... You click it, it falls and breaks, and a wormhole opens. Show real results, not AI-written pages." / "build it in the studio / do not generate".

The first version hung the sign on a door-sized riveted steel panel. On Nov 28 he changed it to "just a neon sign in a void. No door, no steel panel. It crackles, falls and breaks." The crackle is to come from real electrical sparking in the neon gas, made by the studio, not a recording.

This is the first thing a visitor sees, so it is held to the lab's rule: every visible behaviour comes from a shelf law or a recorded run, and the choices that are ours are said.

## 2. Method
**The setting.** A dark void at night, at sea level (air 1.204 kg/m3, 20 C), still and dry. The sign hangs from two 2 mm steel wires that go up into the dark. A black floor sits far below to land on (powder-coat black, albedo 0.021). The camera is at Potato's eye height, 1.55 m, 2.2 m back.

**The neon** (`neon.py`, `lib/neon.json`). The logo's outline is traced as 13 runs of 12 mm soda-lime tube with a 1 mm wall and 3 mm bends: 1.0 m wide, 0.286 m tall, 5.594 m of tube. Letters smaller than about 5 cm are left off (RECALLED limit for 12 mm tube). The tagline goes instead on a small printed steel plate with four rivets, hung under the sign by wire loops (D-20261126-01). The colour is neon's spectral lines summed through the CIE 1931 matching functions (`neon.mjs`'s own sum). The light output is 59 lm per metre (330 lm in all), shared over 24 points on the tube. That figure is OURS, scaled from the garage tube's 200 lm per 3.38 m.

**The fall and the break.** The sign's mass is the glass (2,500 kg/m3) plus 0.3 kg of electrodes and wiring (an estimate from neon.mjs). Pressed, it comes off its standoffs and falls under 9.81 m/s^2; drag is ignored. On landing, the impact energy m g h is compared with the energy a 10 cm span of tube can store as a centrally loaded beam before it breaks:
- P = 4 ft Z / L
- k = 48 E I / L^3
- E_break = P^2 / 2k

The glass values come from `breaking.mjs`: tensile strength ft 45 MPa and E 72 GPa. This is the same rule the garage neon used. If the sign breaks, the gas is out and its light leaves the scene.

**The throat's size over time** (`lib/throat.json`). The recorded "more ghost 1 % (first run)" curve from the poke experiment (`wormhole-poke/record.json`) is used unchanged, from 1 to 4.99 throat sizes by run time 11. It is kept up to its largest point, where that run stopped. OURS: the throat starts 0.22 m across, and one run-time unit is 0.3 s, so it opens in 3.3 s.

**The view through it** (`raytable.mjs` -> `lib/raytable.json`). The throat is the Ellis form, b = b0^2/r with Phi = 0. Rays were traced at 28 camera distances, log-spaced from 1.6 to 14 throat sizes, and 192 angles from 0 to 75 degrees off the line to the throat. Each ray was followed backwards in time with `spacetime.mjs`'s geodesic solver (step 0.004, up to 40,000 steps). The table records which side the ray ends on and the direction it ends up heading. The page only looks rays up. Rays that come back show this side, bent. Rays that go through land in Chikin's room, captured as six views from where the wormhole puts you (`farside.py`, `lib/far-*.webp`). The table took 356 s on the Mac.

| parameter | value | label |
|---|---|---|
| tube | 12 mm OD, 1 mm wall, soda-lime 2,500 kg/m3 | shelf (neon.mjs) |
| electrodes and wiring | 0.3 kg | ESTIMATE (neon.mjs) |
| glass ft, E | 45 MPa, 72 GPa | shelf (breaking.mjs) |
| test span | 10 cm | shelf rule (neon.mjs) |
| light | 59 lm/m | OURS (scaled from the garage bake) |
| throat start size, time scale | 0.22 m, 0.3 s per unit | OURS |
| ray grid | 28 distances x 192 angles | OURS |
| camera place | 1.55 m high, 2.2 m back | OURS |

## 3. Results
**The fall**, recomputed from the page's constants and `neon.json` for this report:
- mass 0.783 kg;
- drop 1.277 m;
- impact energy 9.81 J;
- break energy for a 10 cm span 0.00686 J.

The fall brings about 1,400 times the break energy, so the sign breaks.

{{fig site-door 0 | The sign hanging in the void.}}

{{fig site-door 1 | Falling.}}

**The throat** opens from 0.22 m to 1.10 m across in 3.3 s.

{{fig site-door 4 | The throat's size over time: the recorded "more ghost 1 %" run, kept to its largest point.}}

{{fig site-door 2 | The throat opening where the sign hung.}}

{{fig site-door 3 | Open: the far side is Chikin's room, seen through traced rays.}}

**The rays.** 5,376 rays were traced. The closer the camera, the more rays go through: 82 of 192 at 1.6 throat sizes, falling smoothly to 11 of 192 at 14. Rays that come back bend most near the edge of the throat. At 1.6 throat sizes the extra bend reaches about -238 degrees at 32 degrees off-axis. At 14 throat sizes a 75-degree ray bends only -0.16 degrees.

{{fig site-door 6 | Rays that go through (of 192) against camera distance.}}

{{fig site-door 5 | How much each returning ray bends, at three camera distances.}}

## 4. Checked against the answer key
| part | answer key | result | verdict |
|---|---|---|---|
| ray tracer | far away and wide, a ray should go nearly straight | d 14, 75 deg in -> 74.84 deg out | PASS |
| the curved-space solver itself | Morris & Thorne's conserved quantities (wormhole experiment) | error 3e-6 | PASS (checked there) |
| the throat's growth | Shinkai & Hayward 2002: more exotic field blows the throat open | the recorded run blows open; grid-checked in the poke experiment | PASS (checked there) |
| the break | breaking.mjs's glass numbers and three-point beam rule | 9.81 J against 0.0069 J | the rule is applied as on the shelf; no drop test of real neon was compared |
| the look | a photo of neon in the dark | not done | no answer key |

## 5. Trial and error
1. **First version: the steel panel (dropped).** The first door stood the sign on a 1.5 x 2.2 m riveted 1.5 mm mild-steel plate (the garage tag plate made door-sized). Two lessons from it still apply to the steel wires and the tag plate. First, a metal with nothing to mirror rendered black. Second, the camera's exposure starts at 1 and settles over about 1 s, so the first frame metered before it settled was blown out to orange-white. The fixes were to give the metal the scene to reflect (a cube render, re-taken when the light changes) and to meter once before the first frame. ChikinNuglet then changed the door to the sign alone in a void (D-20261128-60).
2. **Tube letters, REJECTED.** The logo was re-traced at 1.0 m wide using the garage's letter limit, which was set as a share of the logo, and about 3 cm tagline letters got bent into tube. Real 12 mm tube needs about 5 cm letters (RECALLED). *Lesson: set the smallest letter in metres for the tube size, not as a share of the sign.*
3. **Rays without blending, PARTIAL.** Using only the nearest of the 192 angles gave stepped rings near the throat's edge. *Lesson: blend neighbouring rays, but only rays that end on the same side.*
4. **Blending, FAIL.** Linear float filtering and then half floats were tried, and the whole throat went black. The cause was not the filtering. A code comment had swallowed the line that uploads the ray table, so the shader read zeros. *Lesson: a debug view of the raw table found it in one look. Look at the data before changing the method.*
5. **Far side, KEPT.** The far side was first Studio 56's storeroom (the garage page), then Chikin's room, per the site layout he set (D-20261128-55). *Lesson: the far side is a capture of a real page, so re-capture it when that page changes (farside.py).*

## 6. Limits
- OURS: the throat's start size and time scale, the light per metre, the camera position, the wire length, and the 0.3 kg electrode estimate.
- The ray table is one 2D slice (distance x angle), turned round the line to the throat. The throat is drawn as a static Ellis throat at each size, while the size itself comes from the evolved run: the page does not trace light through a changing spacetime.
- The near side seen bent round the throat is the scene's own picture re-aimed, not a second traced scene.
- The break is a yes/no from one energy rule. How the glass shatters (pieces, sound, gas escaping) is not simulated.
- The wormhole is not traversable matter in any physical sense. The exotic matter it would need is described in the wormholes report.
- The status is BUILT and waiting for ChikinNuglet's review before it goes up.

### Sound
The new door is meant to crackle before it falls. That crackle is being built by another crew from the physics of real electrical sparking in the neon gas, not from a recording. That work is in progress, and nothing about its physics is reported here yet.

## 7. Files and data
- `game/experiments/site-door/`: STUDIO-CHECK.md (written before the build), neon.py, raytable.mjs (+ raytable.log, 356 s), farside.py, shots.py.
- `pushwork/potato-site/door/`: door.mjs (the page), lib/neon.json, lib/throat.json, lib/raytable.json, lib/far.json + far-*.webp.
- Shelf: `game/assets3d/stock/spacetime.mjs`, `breaking.mjs`, `neon.mjs`; the recorded throat from `game/experiments/wormhole-poke/record.json`.
- Notebook entry: [site-door](../#site-door); data in [notebook.json](../notebook.json). See also the wormholes report.

## References
- M. S. Morris and K. S. Thorne, Am. J. Phys. 56, 395-412 (1988). DOI 10.1119/1.15620.
- H. Shinkai and S. A. Hayward, Phys. Rev. D 66, 044005 (2002). arXiv gr-qc/0205041.
- H. G. Ellis, "Ether flow through a drainhole: a particle model in general relativity", J. Math. Phys. 14, 104-118 (1973), doi:10.1063/1.1666161: the throat b = b0^2/r.
- CIE 1931 colour matching functions, in the analytic fit of C. Wyman, P.-P. Sloan and P. Shirley, "Simple analytic approximations to the CIE XYZ color matching functions", JCGT 2(2): 1-11 (2013), https://jcgt.org/published/0002/02/01/, as named in door.mjs. Neon line wavelengths from NIST, with rough weights (as door.mjs says).

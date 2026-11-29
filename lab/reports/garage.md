---
title: The Lit Garage: a room lit by its own lamps, then one copper coil made by hand
date: 2026-11-27
status: PARTIAL
entries: garage, full-spectrum, rust-and-colour, element-table
---
# The Lit Garage: a room lit by its own lamps, then one copper coil made by hand
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
The Lit Garage asked two things. First: can a whole workshop be lit only from measured optics and baked light, filled with objects that run the studio's own simulations, and judged against one photo of a garage bench? Second, after the room rounds were paused on 26 November: can one object, a coil of copper wire, be made by the studio's hand instead of typed in? Twelve room rounds built the lit room, a 15 A breaker, live water, clay, fire and oobleck, and a neon sign that falls and breaks; a second seat broke it with real input through 46 or more scripted tests. The light is physical: the floor under the shop light reads 243 lux against 252 lux from lumens over pi r squared. The traced contact-shadow test passes (0.364, pass at or below 0.5). The room's picture statistics never reached the photo's (hue variety 0.67 of the photo's, wall clutter 0.48), and the rounds were paused because such scores can be chased without the objects being right. The coil then ran 52 rounds. The wire keeps its bend angle within 2.5 % of theory, and wire-on-wire friction passes after round 16 (groove slide 45.5 degrees against 49.1). Arc spring-back is still too small, the ties never held in simulation and are drawn on the page, and the round-52 attempt to gather the coil failed and was stopped. The status is PARTIAL: room paused, coil ties parked.

## 1. Question
The job brief put the room first: a workbench under a window, lit only by its own lamps, with tools that are live simulations from the shelf. It was to be judged against one photo of a cluttered garage bench (numbers only; the photo is not shown here).

On 26 November the room rounds stopped (decision D-20261126-02): "objects must be MADE in the studio (no typed shapes, no picked colours) and judged per object against photos of that material; picture statistics are smoke alarm only, never pass lines." The first proof was to be one coil of copper wire, wound by the studio's hand on a can and hung on a pegboard hook.

## 2. Method

### 2.1 The room (rounds 1-12)
- **Light bake.** Four lamps, later five, each baked separately (`bake.mjs`: 96 rays, 3 bounces, 24 direct samples) from the shelf's albedos (`optics.mjs`) and lamp spectra: a 4000 K LED shop light, a 2700 K tungsten clamp lamp (60 W filament), a 6500 K LED aquarium hood, a 2700 K storeroom bulb, and the neon. Switches add the maps live.
- **Breaker.** One 15 A circuit (`electric.mjs`) carrying every lamp, a 1000 W hot plate, a 1500 W heater and a 75 W aquarium heater. It trips on an I squared t curve: OUR fit inside UL 489's 135 % for 1 hour and 200 % for 2 minutes.
- **Live sims** in a Web Worker, copied unchanged from the shelf: water and clay (`fluid2d`, 10 mm cells), fire (a sheet of A5 paper on `air2d`, lit by a struck match at 900 C), oobleck, sand and wind. The fire's light (heat release times 12.6 lm per candle-equivalent) lights the room.
- **The neon sign.** `neon.py` traces only the outline of ChikinNuglet's logo file and bends it as 12 mm glass tube. Its colour comes from neon's emission lines through the CIE matching functions. Press it: it falls by gravity and breaks if the fall's energy beats the break energy of a 10 cm span of glass tube (glass tensile strength 45 MPa, E 72 GPa: P = 4 ft Z / L, E = P^2 / 2k = 0.0069 J).
- **Clutter** from a 1,400-day "use story" (`usestory.mjs`), one seeded random stream per subsystem from round 10.
- **Camera** with metering and white balance; from round 11, a phone-style automatic white balance.
- **Testing.** A second seat (Grak) drove the page in headless Chromium with real mouse and touch input (`grak.py`): tests t1-t46, every round re-run.

### 2.2 The coil (rounds 1-52 of the first proof)
- **The wire** (`game/assets3d/stock/wirerod.mjs`, new). A rod of particles with mass rho pi a^2 l and exact segment lengths; bending stiffness EI = E pi a^4 / 4 (discrete curvature after Bergou et al.); elastic-perfectly-plastic: the moment is capped at Mp = (4/3) sy a^3, and past it the rest shape follows. Solved directly each substep as a banded LDL of every length and bend together (after Deul et al. 2018). 120 substeps at 60 Hz with drag 100/s: quasi-static.
- **Winding.** The studio hand winds the wire on a can, slides the coil off and hangs it on a hook (`coil.mjs`, seed 7).
- **Wire on wire** (rounds 6-16): contact and friction between strands, first as a correction after the solve, then inside it.
- **Ties** (rounds 17-50): a hand wraps a tie round the bundle; from round 40, pre-formed ties (ChikinNuglet's decision).

| parameter | value | label |
|---|---|---|
| wire diameter | 1.5 mm | OURS (a choice) |
| Young's modulus E | 117 GPa (annealed C11000, 17 Msi) | SOURCED (Metals Suppliers Online datasheet; MatWeb gives 110 GPa) |
| yield stress | 69 MPa (10 ksi) | SOURCED (same; MatWeb's annealed pure Cu reads 33.3 MPa: the temper range) |
| density | 8960 kg/m3 (was 8790 until 27 Nov) | SOURCED (CRC / Lange via `elements.mjs`) |
| friction, general | 0.4 | GUESS (engine default) |
| friction, copper on copper (tests) | mu_s 1.0 | RECALLED |
| substeps / drag | 120 at 60 Hz / 100 per s | OURS |
| breaker curve | inside UL 489's two points | FITTED (ours) |

### 2.3 Pass rules, written before the runs
- Room: lumens / (pi r^2) at the floor; Fresnel books (light sent = light arriving, per band, for copper, steel, brass); contact test: light 5 mm from a contact line at most 0.5 of the light 12 cm out. The photo's numbers (hue entropy, wall clutter count, region count, median brightness) were pass lines until 26 November and a smoke alarm after.
- Wire bend: kept angle within 10 % of elastic-perfectly-plastic theory at radii 20, 75 and 150 mm; the arc's spring-back on the same line; a cantilever under its own weight against w L^4 / 8 EI.
- Wire on wire: the groove (a wire lying in the groove of two others, tilted until it slides) against tan(theta) = mu_s / cos 30 degrees = 49.1 degrees, pass from 44.2; the cross against atan(mu_s) = 45 degrees.
- Coil shape: spread at most 20 mm, worst turn at most 15 mm, tail at most 5 cm.
- Every run that waits on the sim has a hard stop (60 s of sim from round 3) and a 30-minute wall-clock cap.

## 3. Results

### 3.1 The room
{{fig garage 4 | Round 2: the room at the start of the second round.}}

The light is light, not paint: the floor under the shop light reads 243 lux direct, against 252 lux from its lumens over pi r squared. The Fresnel books test closes at 1.000 per band for copper, steel and brass. The neon, as first built, was 5.67 m of tube carrying 340 lm; in Grak's test t19 a real click dropped 0.79 kg through 1.11 m (8.57 J, far above 0.0069 J) and it broke into 186 pieces, its light leaving the room. In round 7 the tube was redrawn (3.38 m, 200 lm); it then fell as 0.59 kg with 6.4 J and broke into 94 pieces. Its tagline line could not be bent in 12 mm tube (letters under about 2 cm) and was left off.

{{fig garage 6 | The traced still used for the contact-shadow test.}}
{{fig garage 3 | Contact-shadow test: light 5 mm from a contact line over light 12 cm out. Pass at or below 0.5.}}

The room's picture numbers, against the photo's:

{{fig garage 2 | The room against the photo's numbers (page value over photo value). A smoke alarm since 26 November, not a pass line.}}
{{fig garage 5 | Grak's matched framing of the page, the view the photo numbers were measured on.}}

| round | change | best score against its line |
|---|---|---|
| 5 | yardstick sheet, clay control, clutter from a use story, traced contact shadows | contact test PASS |
| 6 | no white lines, one hue, light and exposure | hue entropy 1.75 vs photo 3.29 |
| 7 | objects built from logged looks | hue entropy 2.03; wall things 28 vs 205 |
| 8 | load the wall; night window; exposure key | wall things 96 (pass at 120: not met); median Y 0.022 vs 0.025 (met) |
| 9 | tag plate, size spreads, camera glare and toe | dead-black share 0.12 to 0.004 (pass); regions 114 (pass at 220: not met) |
| 10 | one seeded stream per subsystem | median region size PASS on 3 seeds |
| 11 | phone auto white balance | frame saturation PASS, median Y PASS; chroma x FAIL by 0.003; hue entropy FAIL |
| 12 | half the parts bins become other hung things | regions 171 (at 200), wall things 104 (at 130): not met |

Then the rounds were paused.

### 3.2 The coil: wire that stays bent
{{fig garage 1 | Copper wire bend test: error against theory at each radius, as the file now stands.}}

As the bend-test file stands now (`wire/bendtest.json`, re-run after the copper density switch on 27 November), the kept angle is within 0.4, 0.4 and 2.5 % of theory at 20, 75 and 150 mm, and the cantilever droops 4.902 mm against 4.888 mm from theory (0.3 %). The arc's spring-back is too small: -57.3, -23.7 and -20.1 %. The file's own pass flag is False.

The first-proof notes record different numbers at earlier stages. In round 1 the kept-angle errors were 0.4 / 8.0 / 9.0 %, with spring-back 15-73 % too small. In round 2, after plastic flow was judged after the contacts instead of before, the arc's spring-back was -12.3 / -8.1 / -6.4 %. The file on disk is later than both and wins. The arc spring-back in it is worse than round 2's. This report does not trace which later change caused that.

### 3.3 The coil: wire on wire
{{fig garage 0 | Wire on wire: the groove slide angle, round by round. Theory 49.1 degrees, pass from 44.2. r47 = warm start, left off.}}

Rounds 6-15 failed the groove (22-41 degrees). Round 15 confirmed the cause: the solver's drag acted against the room, not against what the wire rested on. Round 16 moved that drag to act relative to the supporting wire, before the solve. All three tests then passed: groove 45.5 degrees (theory 49.1), cross 45.5 (theory 45), per-point load shares within 17.5 %. The same V test on the engine's own plane colliders lets go at 31.5 degrees: the engine's colliders under-grip in the same way. That is a finding about the engine, not fixed here.

### 3.4 The coil: winding, ties, gathering
{{fig garage 7 | Round 51: round 4's coil with drawn ties (DRAWN, NOT SIMULATED).}}

- Round 3 ran 990 s of sim (about 16 hours of wall time) before being stopped: the wind phase never ended. Every waiting phase got a hard stop.
- Round 4 added direct lamps on metal (GGX, copper Fresnel) and fed the wire mid-can. The glint tests passed and the coil rebuilds byte-identical from seed 7. This is the coil on the page.
- Round 5 tried to tidy it: spread 21.3 mm (at most 20), worst turn 32.3 mm (at most 15), tail 34.5 cm (at most 5). FAIL.
- Rounds 17-39: ties wrapped by a hand blew the bundle apart, with pulls reaching kilonewtons. Holds, hands, tails and tunnelling were traced one by one; round 39 capped the depenetration speed at 0.3 m/s.
- Rounds 40-50: pre-formed ties. A made tie starts with zero overlap and sits still, but hung on the hook it rings itself apart within about 0.1 s. Warm start, a deadband and inertia scaling each moved it or traded it against friction; warm start broke the groove (32.3 degrees) and was left off.
- 27 November: the ties were parked on ChikinNuglet's word ("Park the tie physics ... Drawn ties are good enough for now"). Round 51 drew ties on round 4's coil with zero overlap, labelled DRAWN, NOT SIMULATED.
- Round 52 (gather the coil): the tail hand drove the wire's end into the bench, the pull at the can reached 1,824 N, and the run was killed after 78 minutes (cap 30). Even with that fixed, the gathered run was about 20 times slower than round 4's.

## 4. Checked against the answer key

| result | answer key | ours | key | verdict |
|---|---|---|---|---|
| floor light under the shop light | lumens / (pi r^2) | 243 lux | 252 lux | agrees (within 4 %) |
| Fresnel books, three metals | sent = arriving | 1.000 per band | 1.000 | PASS |
| contact shadow (traced) | test line | 0.364 | at most 0.5 | PASS |
| neon breaks when dropped | fall energy vs tube break energy | 6.4-8.57 J | 0.0069 J | breaks, as it should |
| room hue variety | the photo | 0.668 of photo | 1 | FAIL (smoke alarm since 26 Nov) |
| room wall clutter | the photo | 0.483 of photo | 1 | FAIL (smoke alarm) |
| median brightness | the photo | 0.879 of photo | 1 | close |
| wire kept angle (file) | elastic-perfectly-plastic theory | 0.4 / 0.4 / 2.5 % | within 10 % | PASS |
| wire arc spring-back (file) | same theory | -57.3 / -23.7 / -20.1 % | within 10 % | FAIL |
| cantilever droop | w L^4 / 8EI | 4.902 mm | 4.888 mm | PASS (0.3 %) |
| groove slide (round 16) | mu_s / cos 30, mu_s 1.0 RECALLED | 45.5 deg | 49.1 deg, pass from 44.2 | PASS |
| cross slide (round 16) | atan(mu_s) | 45.5 deg | 45 deg | PASS |
| coil shape (round 5) | lines set before | spread 21.3, turn 32.3 mm, tail 34.5 cm | 20 / 15 mm / 5 cm | FAIL |
| ties hold on the hook | stays tied | rings apart in ~0.1 s | holds | FAIL (parked) |
| coil against its photo | one outside photo, not shown | not scored | | not run |

## 5. Trial and error
- **Hand the build to a second seat whose only job is to break it** with real input. Round 5 found a regression this way (the match stopped lighting the sheet).
- **Search-and-replace can break a page.** Appending a `//` comment by search-and-replace broke the page twice in round 6.
- **One seeded random stream per subsystem.** Before round 10, each re-run of the use story moved the scores as much as a real change did.
- **Let the camera settle.** The meter takes 6-8 s; stills at 4-6 s caught it mid-settle.
- **Picture statistics can be chased.** That is why the rounds were paused: scores on the whole frame can improve while the objects stay wrong.
- **A pass on one number can hide a fail on its partner.** The kept angle passed while spring-back failed. Report both.
- **Freeze a copy of every physics file before changing it.** After round 2 the round-1 coil could not be rebuilt, because the old wire file had not been kept. From round 3 every version went into `wire/versions/`.
- **Every phase that waits on the sim needs a hard stop.** Round 3 ran about 16 hours.
- **Solve contact inside the wire's solve, not after it**, and put the drag relative to what the wire rests on. Probes that ruled causes out (rounds 11, 14) were results too.
- **Light, stiff parts against heavy ones, with contact decisions remade every substep, ring and grow.** Two ways out were logged: a quasi-static hang that starts at rest, or a contact solver that settles contact and friction together.
- **Clamp a hand's target above surfaces**, and split long runs into saved parts that each fit the cap (round 52).

## 6. Limits
- The coil on the page is round 4's: made and rebuildable, but splayed, and its ties are drawn, not simulated.
- Arc spring-back at tight radii is too small in the current file (a contact-at-tight-radius GAP).
- The room's hue variety, wall clutter and region counts never reached their lines before the pause.
- The coil was never scored against its photo.
- The bend test's current file disagrees with the round-1 and round-2 tables in DONE.md; the file is used here.
- The baked coil (round 4) and other baked files still hold the old copper density (8790 kg/m3) until they are re-baked.
- Water is not refracted; probe-lit objects read darker than baked boards beside them; the page was walked only headless, never by hand at phone size.
- DONE.md has 63 round headings; this report lists only the main ones.

## 7. Files and data
- Project: `game/experiments/studio56-showcase/`: DONE.md, TESTS.md, BOARD.md, `compare-garage.json`, `compare-garage.py`, `bake.mjs`, `neon.py`, `usestory.mjs`, `grak.py`.
- Wire: `game/assets3d/stock/wirerod.mjs`; `wire/bendtest.mjs` and `wire/bendtest.json`; `wire/contacttest.json`, `groove-share*.json.gz`, `wire/vtest.mjs`, `wire/drawties.mjs`; `wire/versions/` (frozen copies); the round-52 log `wire/coil-r52-gather-KILLED.log.gz`.
- Rerun: `nice -n 15 node game/experiments/studio56-showcase/bake.mjs --rays 96 --bounces 3 --direct 24 --probe-rays 128` (about 15 s), then `sync.py`; the bend test is `node wire/bendtest.mjs` (see DONE.md for every flag).
- On the site: [../notebook.json](../notebook.json), entry [garage](../#garage). The coil's colour is covered in the light-and-colour report.

## References
- Bergou, M., Wardetzky, M., Robinson, S., Audoly, B. & Grinspun, E. (2008). Discrete elastic rods. ACM Transactions on Graphics 27(3) (SIGGRAPH). doi:10.1145/1360612.1360662. (Method followed for curvature; not re-read.)
- Deul, C., Kugelstadt, T., Weiler, M. & Bender, J. (2018). Direct position-based solver for stiff rods. Computer Graphics Forum 37: 313-324. doi:10.1111/cgf.13326. (Method followed; not re-read.)
- UL 489, Standard for Molded-Case Circuit Breakers (the two trip points used to bound the fitted curve).
- Metals Suppliers Online, C11000 annealed datasheet; MatWeb, annealed pure copper (values as quoted in `wire/bendtest.json`).
- CRC Handbook of Chemistry and Physics (84th ed.) and Lange's Handbook of Chemistry (15th ed.), copper density via `elements.mjs`.
- Johnson, P. B. & Christy, R. W. (1972). Optical constants of the noble metals. Physical Review B 6: 4370. doi:10.1103/PhysRevB.6.4370. (Copper n, k on the shelf.)
- Titles and DOIs were checked against Crossref on Nov 28 (the lab notebook's source check).

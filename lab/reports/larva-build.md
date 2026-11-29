---
title: The larval zebrafish's first build: a body that escapes on time but over-bends, a see-through look made from light, a gut that gets hungry, and a hunt that rarely catches
date: 2026-11-25
status: PARTIAL
entries: fish-larva-build, fish-look, fish-hunger, fish-hunt
---
# The larval zebrafish's first build: a body that escapes on time but over-bends, a see-through look made from light, a gut that gets hungry, and a hunt that rarely catches
*Studio 56, ChikinNuglet. Written by Claude (The Half Turn) from the runs' own files, 2026-11-28.*

## Abstract
On Nov 25, 2026, four small crews built a 5-day-old zebrafish larva in the studio. Each part was built from published measurements and checked against published numbers it was not given.

- **The body.** Twenty linked segments, left and right muscle in each, a crossing escape nerve. It turns away from a tap after 5.50 ms (real: 5.3 +/- 2.0 ms) with a 28.6 Hz tail beat (real routine swimming: 20-40 Hz). It bends too far: the escape curl is 207 degrees, against about 130 in real larvae.
- **The look.** Made from tissue optics and a model microscope, with no drawn lines. Built blind and judged afterwards against a photo it never saw, it reads as a larva at a glance but misses on the eye ring and on pigment colour.
- **Hunger.** Yolk, gut and reserve paying a measured metabolic rate. It passes 5 of 7 tests from the feeding literature.
- **The hunt.** A rule box drawn from the behaviour papers, on this body. The eyes converge and release correctly, but the J-turns are too small (8.3 degrees against 15-60) and only 7.3% of hunts catch (real: 32%).

The common limit is the body's over-bend: what remains of it sits in numbers no one has measured.

## 1. Question
ChikinNuglet: "start the build for the fish ... real published zebrafish brain wiring maps and body studies ... built from parts with real materials, not animated", and "record honestly anything that misses". Three further asks followed the same day: "it needs to be hungry", a look made from light, and a hunt.

The question: **does a larva built only from measured parts behave and look like a real 5-day larva on numbers it was not fitted to?** It matters because this body is the one the spinal cord work later drives, and every later behaviour inherits its errors.

## 2. Method

### 2.1 The body (`game/experiments/zebrafish-larva/`)
- **Shape.** A chain of 20 segments along a notochord about 4 mm long, with a fin fold.
- **Muscle.** Left and right muscle per segment: force = cross-section x maximum stress, switching on and off with a time constant.
- **Water.** Textbook drag for sideways motion, skin drag along the body, and added mass. In run 8 the water is replaced by the studio's 2D Navier-Stokes solver (`flow2d.mjs`), which had first passed its own check (see the water report).
- **Brain box.** Two Mauthner cells (one all-or-none spike each, crossing the midline), a textbook left/right half-centre rhythm (labelled: the spinal wiring was not mapped in the sources found), and a nerve door with delays.
- **No tuning.** Every estimate was written in `fish.mjs` before running. Each run replaced an estimate with a measured number, or fixed a bug; nothing was tuned to pass.

| Part | Value | Label | Source |
|---|---|---|---|
| Muscle maximum stress | 76 kPa | SOURCED (run 4 on; was 200 kPa GUESS) | Mead et al. 2020 |
| Muscle cross-section | 0.0218 mm^2 at the anal fin, 67.3% of the tail section | SOURCED (run 6 on) | Mead et al. 2020 |
| Twitch width | 11 ms | SOURCED | Mead et al. 2020 |
| Body bending stiffness | EI about 1e-11 N m^2 | SOURCED, order of magnitude (run 5 on) | Wang et al. 2021 |
| Head length (stiff, no swimming muscle) | front quarter | GUESS (run 7 on) | none found |
| Routine-swim recruitment | full strength every beat | GUESS | pattern known, fraction not found |

### 2.2 Pass rules (written before the runs that used them)
- **Escape direction:** away from the tap (the Mauthner axon crosses).
- **Escape latency:** 5.3 +/- 2.0 ms (Burgess & Granato 2007, primary source; rule = mean +/- 1 SD, written before run 4).
- **Tail beat:** routine swimming 20-40 Hz.
- **Bend:** escape C-bend about 127-133 degrees; routine swims under 70 degrees (written before run 5).
- **Slow swim speed:** 1.5-4.6 body lengths per second.

### 2.3 The look (`game/experiments/zebrafish-look/`)
- **Light, not paint.** Every pixel is lamp light that passed through the fish (`microscope.mjs`): optical path, melanin and haemoglobin absorption, tissue scattering, guanine mirror plates by transfer-matrix optics, then the microscope's own optics. Edges come from light bent out of the lens; there are no ink lines.
- **Rounds 1 and 2** were built against the answer-key photo (a wild-type 5 dpf larva, Mastrodonato et al., Sci Rep 2019, CC BY 4.0), so the numbers raised to match it are labelled FITTED.
- **Round 3 was built blind** (no photo opened):
  - about 450 pigment-cell precursors migrate and settle by measured rules;
  - melanin per cell comes from the measured body total (Katz 2021);
  - an iris ring is built from crystal optics.

  A separate seat then judged round 3 against the hidden photo. Katz's melanin share per stripe was never given to the build and is used only as a test.

### 2.4 Hunger (`game/experiments/aquarium-hunger/`)
- **The pipeline.** Yolk to gut to body reserve, paying a standard metabolism of 1.21 mJ/h (Lucas et al. 2014, 5 dpf, 28 C).
- **The signals.** The shortfall drives the larval hunger signals (cH serotonergic cells, raphe, lateral hypothalamus, cortisol, gut stretch; Wee 2019, Filosa 2016, Arinel 2026). Out come a prey gain and an approach bias for the brain. Nothing in it says "hunt".
- **Tests.** Seven, with rules and predictions written before running.
- **Stand-in.** The hunting inside the hunger demo is a labelled stand-in calibrated on Johnson 2020, not the fish's brain.

### 2.5 The hunt (`game/experiments/zebrafish-hunt/`)
- **Setup.** The larva in dishes of swimming paramecia, with a "hunting brain" that is a rule box drawn from what the behaviour papers describe: see, converge the eyes, J-turn toward, approach, strike, release. It is not wiring.
- **Rules.** Seven, written before run 1:
  1. the eyes converge at hunt start;
  2. vergence at the strike (wired, so not a test);
  3. the eyes release to at most 44 degrees within 125 ms after a strike (Bianco et al. 2011);
  4. J-turn size 15-60 degrees;
  5. J-turn aim: at least 80% toward the prey, with size correlating with prey angle at r >= 0.5 (Patterson et al. 2013);
  6. catch rate within 2x of the real 32%;
  7. bout length 100-200 ms.
- **Water.** Textbook water: the real-water solver was too slow for 30 dishes.

## 3. Results

### 3.1 The body, runs 0-8
- **Run 0** blew up at 0.49 ms, before the tap: the stepping method could not take the tissue damping. The method was fixed; the damping was kept.
- **Run 1** turned 1.5 ms after the tap and toward it: a leak made the fish bend before it was touched.
- **Run 2** turned toward the tap again: a one-muscle sign test showed the muscle sign was backwards.
- **Run 3** turned away (78 degrees), but the latency (3.75 ms) was too short.
- **Run 4**, with the measured muscle stress, passed latency (4.00 ms) and tail beat (28.5 Hz, re-read).
- **Run 5**, with the measured, softer body, curled 462 degrees in an escape.
- **Run 6**, with the measured muscle section, swam 3.3 body lengths per second, inside the real range for the first time. Its saved frames showed the head coiling.
- **Run 7** made the front quarter a stiff head: latency 5.25 ms.
- **Run 8** put the same fish in real water:
  - latency 5.50 ms;
  - turned 69 degrees away;
  - tail beat 28.6 Hz (the nerve rhythm alone is 26.5 Hz);
  - escape curl 207 degrees;
  - routine curl about 304 degrees;
  - speed 5.5 body lengths per second.

{{fig fish-larva-build 0 | Escape latency, tap to bend, by run. Runs 1-3 used estimated delays; from run 4, measured muscle numbers. The reference line is the real 5.3 ms.}}
{{fig fish-larva-build 1 | Tail beat by run: the first measure (a head-minus-tail angle that wraps at 180 degrees and counts false beats on an over-bent body), the re-read by total curvature, and the nerve rhythm alone.}}
{{fig fish-larva-build 2 | Escape curl (total curvature), runs 4-8. Run 8 is in real water. The reference line is about 130 degrees.}}
{{fig fish-larva-build 3 | Swim speed by run. The reference line is the top of real slow swims (4.6 body lengths per second).}}
{{fig fish-larva-build 4 | Run 6's saved frames: the head coiling, which led to the stiff head in run 7.}}

### 3.2 The look, rounds 1-3
- **Rounds 1-2** came closest by eye to the photo, but they were fitted to it.
- **Round 3 (blind):**
  - side-view darkness came close to the photo (whole body 0.49 against the key's 0.59, as mean brightness over background);
  - top-view whole-body darkness matched (0.36 against 0.40), but the pattern was wrong: the head too light, the tail too dark;
  - the hidden-photo judge's worst miss is the eye: ours shows a bright silver-blue iris ring, and every photo shows a black disc;
  - the melanophores read brown, not black;
  - big lone pale star-shaped cells sit on the lateral stripe, which the photo does not show.
- **Katz melanin test:** our ventral stripe holds 0.42 of body melanin against 0.617 measured (short by a third), and our "other" share (mostly head cells) is 0.188 against 0.026.

{{fig fish-look 4 | Round 3 (built blind), side view.}}
{{fig fish-look 5 | Round 3 (built blind), top view.}}
{{fig fish-look 6 | Round 3 eye close-up: the bright iris ring the hidden-photo test graded a miss.}}
{{fig fish-look 7 | Round 3 pigment pattern, the skin unrolled at 24-120 hours after fertilisation: where the migrating cells settle.}}
{{fig fish-look 9 | Share of body melanin by stripe: round 3 against Katz 2021 (a test never used to set the build).}}

### 3.3 Hunger, runs 1-4

| Test (source) | Run 1: energy signal | Run 2: gut signal | Run 3: gut threshold |
|---|---|---|---|
| T1a 30-minute fast still like fed (Wee 2019) | PASS | FAIL | PASS |
| T1b 2 h fast like 4 h (Wee 2019) | FAIL (x3.2) | PASS (x1.04) | PASS |
| T2a cH back within 30 min of refeeding (Wee 2019) | PASS | PASS | PASS |
| T2b hunting back within 40 min (Johnson 2020) | FAIL (41% high) | FAIL (28% high) | FAIL |
| T3 24 h-starved larvae eat less than fed (Jordi 2015) | FAIL (39 vs 18) | FAIL | FAIL |
| T4 a 2 h fast eats more than fed at 5, 6 and 7 dpf (Jordi 2015) | PASS | PASS | PASS (the age effect gone) |
| T5 never fed: dies at 9-17 dpf | PASS (10.3 dpf) | PASS | PASS |
| Score | 4 of 7 | 4 of 7 | **5 of 7** |

**Run 4** (strike success scaled by the reserve) changed nothing: after 24 h the reserve is still 0.88 of full (predicted 0.71), so the weakness never switches on.

Two results were not asked for. A fed larva wakes hungry: its gut empties overnight, and it eats hard at lights-on. And the fed model eats about 520 paramecia a day, about 12 times its upkeep, which has no measured count to check against.

{{fig fish-hunger 0 | Hunger tests passed (of 7) by run.}}
{{fig fish-hunger 1 | From run 1: (A) body store, fed against never fed, 5-11 dpf; (B) hunger signals; (C) day 7 with food removed 10:00-14:00, energy theory (solid) against gut theory (thin). Hunting here is a calibrated stand-in, not the fish's brain.}}

### 3.4 The hunt, runs 1-2

| Rule | Real | Run 1 | Run 2 |
|---|---|---|---|
| 1 eyes converge at hunt start | every hunt | yes | yes (65 hunts) |
| 3 eyes release (degrees, 125 ms after) | 25-44 | 38.9 (n 3) | 38.9 (n 6) |
| 4 J-turn size (median, degrees) | 15-60 | 4.7 | 8.3 |
| 5 J-turn aim | at least 80% toward, r >= 0.5 | 9% toward, r 0.22 | 100% toward, r 0.33 |
| 6 catch rate | 32% | 2.5% | 7.3% (4 of 55) |
| 7 bout length | 100-200 ms | 144 ms | 214 ms |

Run 1 ran 30 dishes with 88 hunts and no blow-ups. Run 2 rebuilt the J-turn as a burst of one-sided tail bends, with its direction checked at every strength first: toward the prey only at 0.05-0.15 of full strength, so strength was capped at 0.15.

Of run 2's 55 ended hunts:
- 4 caught;
- 43 lost the prey from view;
- 6 gave up;
- 2 missed;
- 10 were cut off.

{{fig fish-hunt 0 | J-turn size, runs 1 and 2. The reference line is the smallest real J-turn (15 degrees).}}
{{fig fish-hunt 1 | Catch rate, runs 1 and 2. The reference line is the real 32%.}}
{{fig fish-hunt 3 | Run 2: a catch, frame by frame.}}
{{fig fish-hunt 4 | Run 2: a catch, as a clip.}}

## 4. Checked against the answer key

| Measure | Answer key | Result | Verdict |
|---|---|---|---|
| Escape direction | away from the tap | 69 degrees away (run 8) | PASS |
| Escape latency | 5.3 +/- 2.0 ms (Burgess & Granato 2007) | 5.50 ms (run 8) | PASS |
| Tail beat | routine 20-40 Hz | 28.6 Hz (run 8) | PASS |
| Escape bend | about 127-133 degrees | 207 degrees (run 8), about 1.6x | FAIL |
| Routine bend | under 70 degrees | about 304 degrees (run 8) | FAIL |
| Slow swim speed | 1.5-4.6 body lengths per second | 5.5 (run 8); 3.3 in run 6 | FAIL (just above) |
| Melanin by stripe | ventral 0.617, dorsal 0.208 (Katz 2021) | ventral 0.42, dorsal 0.188 | FAIL on ventral |
| Eye in the photo | a black disc (hidden photo) | a bright blue-silver ring | FAIL (MISS) |
| Hunger tests | 7 literature tests | 5 of 7 (gut threshold) | PARTIAL |
| Eye release after strike | at most 44 degrees within 125 ms | 38.9 (n 6) | PASS (thin) |
| J-turn size | 15-60 degrees | 8.3 | FAIL |
| J-turn aim | at least 80% toward, r >= 0.5 | 100%, r 0.33 | FAIL (on r) |
| Catch rate | 32% (16-64% rule) | 7.3% | FAIL |
| Bout length | 100-200 ms | 214 ms | FAIL (just over) |

## 5. Trial and error
- **Fix the method, not the number.** Run 0's blow-up was the stepper, not the damping value. Run 8's first try in real water blew up from the added-mass instability. It was fixed by letting the body and its water settle on shared, momentum-conserving velocities, with no fish numbers changed.
- **Check the body is still before you poke it** (run 1), and **run a one-muscle sign test before any behaviour test** (run 2).
- **Check your ruler.** The first tail-beat measure wrapped at 180 degrees on an over-bent body and read 77-224 Hz. Re-read by total curvature, which cannot wrap, the tail beat was 26-29 Hz. Both readings are kept.
- **Weakening the muscle would have passed in one line.** That is a fit, not a test, and it was not done (run 5).
- **Look at the frames, not only the numbers.** Run 6's head was coiling: the swimming muscle ran right up to the nose.
- **A comparison sheet can lie.** Round 2 of the look found its own comparison crop was cutting the real larva's belly.
- **Label every fitted number.** Liver and gut extinction and melanin per cell were raised to match the photo in rounds 1-2, and so can no longer test anything. Round 3 was built blind to get a fair test.
- **A better score can hide a lost behaviour.** Hunger round 3 scored 5 of 7 but lost the age effect in T4.
- **Check the state reaches the range a change acts on.** The starving-weakness rule never switched on, because the reserve never fell far enough in 24 h.
- **Test every strength you will use.** The hunt's sign test ran at one strength. Full-strength J-turns whip the tail back and turn the head away, so 87% of run 1's turns went the wrong way.

## 6. Limits
- **The body:**
  - the water is a 2D slice, and the thin tail is about 2 grid cells wide;
  - the routine-swim drive is full strength every beat (no recruitment fraction was found);
  - body stiffness and head length are estimates;
  - the spinal rhythm in this build is a textbook half-centre (the later cord work replaces it).
- **The look:**
  - most organ sizes are estimates;
  - the two sources disagree on eye size (about 150 against about 340 um);
  - a still takes about 25 s on the CPU, too slow for a live tank;
  - the hidden-test fixes are not built.
- **Hunger:**
  - many time constants and the gut threshold are THEORY or choices;
  - starved larvae never weaken, so they eat double where real ones eat less;
  - it is not wired into a real tectum.
- **The hunt:**
  - the brain is a rule box, not wiring;
  - the water is textbook;
  - the over-bending body limits every turn.
- **Status.** All four parts stopped on Nov 25-26, waiting on numbers that were not found or on Chikin's next call. They are PARTIAL, not finished.

## 7. Files and data
- **Body:** `game/experiments/zebrafish-larva/` (`fish.mjs`, `run.mjs`, `run-water.mjs`, `check.mjs`, `check-2.mjs`, `checks-run1.json` ... `checks-run8-water.json`, `DONE.md`, `SOURCES.md`).
- **Look:** `game/experiments/zebrafish-look/` (`DONE.md`, `round3/HIDDEN-TEST.md`, `round3/counts-r3.json`, `round3/shoot3.mjs`). Rerun: `EYE=1 nice -n 10 node shoot3.mjs 3.5 r3` in `round3/`.
- **Hunger:** `game/experiments/aquarium-hunger/` (`hunger.mjs`, `demo.mjs`, `run*/results.json`, `SOURCES.md`). Rerun: `node demo.mjs run1`.
- **Hunt:** `game/experiments/zebrafish-hunt/` (`DONE.md`, `checks.json`, `checks-run2.json`, `dircheck-run2.json`).
- **On the site:** `../notebook.json`, entries `fish-larva-build`, `fish-look`, `fish-hunger`, `fish-hunt`.

## References
- Burgess HA, Granato M (2007). Sensorimotor gating in larval zebrafish. *J Neurosci* 27(18):4984-4994. doi:10.1523/JNEUROSCI.0615-07.2007 (short-latency C-start latency 5.3 +/- 2.0 ms).
- Mead AF et al. (2020). Mechanical characteristics of ultrafast zebrafish larval swimming muscles. *Biophys J* (preprint bioRxiv doi:10.1101/2020.04.02.010298).
- Wang et al. (2021). Effect of body stiffness distribution on larval fish-like efficient undulatory swimming. *Sci Adv* 7:eabf7364. doi:10.1126/sciadv.abf7364
- Katz SR, Yakovlev MA, Vanselow DJ et al. (2021). Whole-organism 3D quantitative characterization of zebrafish melanin by silver deposition micro-CT. *eLife* 10:e68920. doi:10.7554/eLife.68920 (melanin by stripe).
- Gur D et al. (2018). The dual functional reflecting iris of the zebrafish. *Adv Sci* 5:1800338. doi:10.1002/advs.201800338 (iris iridophore plates).
- Lucas J, Schouman A, Lyphout L, Cousin X, Lefrancois C (2014). Allometric relationship between body mass and aerobic metabolism in zebrafish. *J Fish Biol* 84:1171-1178. doi:10.1111/jfb.12306
- Wee CL et al. (2019). A bidirectional network for appetite control in larval zebrafish. *eLife* 8:e43775. doi:10.7554/eLife.43775
- Johnson RE et al. (2020). Probabilistic models of larval zebrafish behavior reveal structure on many scales. *Curr Biol* 30:70-82. PMC6958995
- Jordi J et al. (2015). A high-throughput assay for quantifying appetite and digestive dynamics. *Am J Physiol Regul Integr Comp Physiol* 309:R345. PMC4538228. (The notebook entry names "Jordi 2018"; the source file read for T3 and T4 is Jordi 2015, and the file wins.)
- Filosa A, Barker AJ, Dal Maschio M, Baier H (2016). Feeding state modulates behavioral choice and processing of prey stimuli in the zebrafish tectum. *Neuron* 90:596-608. doi:10.1016/j.neuron.2016.03.014
- Arinel M, Atkinson JA, Matos-Fernández KM et al. (2026). Gut distension evokes rapid neural dynamics in vagal and hindbrain populations of larval zebrafish. *iScience* 29:116206. doi:10.1016/j.isci.2026.116206, PMC13276583
- Bianco IH, Kampff AR, Engert F (2011). Prey capture behavior evoked by simple visual stimuli in larval zebrafish. *Front Syst Neurosci* 5:101. doi:10.3389/fnsys.2011.00101 (eye vergence during hunting).
- Mearns DS, Donovan JC, Fernandes AM, Semmelhack JL, Baier H (2020). Deconstructing hunting behavior reveals a tightly coupled stimulus-response loop. *Curr Biol* 30:54-69. doi:10.1016/j.cub.2019.11.022
- Patterson BW, Abraham AO, MacIver MA, McLean DL (2013). Visually guided gradation of prey capture movements in larval zebrafish. *J Exp Biol* 216:3071. doi:10.1242/jeb.087742 (J-turn size scales with prey angle).
- Darveniza T, Wong R, Zhu SI et al. (2026). Larval zebrafish minimize energy consumption during hunting via adaptive movement selection. *PNAS* 123:e2513853123. doi:10.1073/pnas.2513853123, PMC12912987 (catch rate 32% at 5 dpf, as cited in `zebrafish-hunt/STUDIO-CHECK.md`; not in the abstract).
- Answer-key photo: Mastrodonato V et al. (2019). A genetic model of CEDNIK syndrome in zebrafish highlights the role of the SNARE protein Snap29 in neuromotor and epidermal development. *Sci Rep* 9:1211. doi:10.1038/s41598-018-37780-4, Fig. 2A, wild-type 5 dpf larva (CC BY 4.0). Not reproduced here.

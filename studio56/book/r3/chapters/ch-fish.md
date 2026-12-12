<a id="the-fish"></a>


{{slot plate-fish-spine}}

On November 25, 2026, ChikinNuglet asked for a fish: "start the build for the fish ... real published zebrafish brain wiring maps and body studies ... Build it from parts with real materials, not animated". And, in the same breath, the instruction that runs through this whole chapter: "record honestly anything that misses".

He wanted "a living fish in an aquarium that does its own thing, with no influence from us", where "nothing is scripted", and where wiring nobody has mapped is left out rather than filled with rules. Three more asks followed the same day: it needs to be hungry, it needs a look made from light, and it needs to hunt.

The animal is a 5-day-old larval zebrafish: about 4 mm long, mostly transparent, one of the best-measured small animals in biology. Labs have timed how fast it flinches, counted the cells in its spinal cord, measured the force of its muscles and recorded which of its cells fire when it swims. That is why it was chosen. Every part can be built from a published number, and every behaviour can be checked against another published number it was not built from.

This chapter tells it in four parts. The first build, on November 25: a body, a look, a gut and a hunt. The spinal cord, built cell by cell over 313 numbered steps from November 25 to 28, and one more on November 30. The eye. And the steering. There are two beats in this chapter and they come from different builds, so each is named by its build and its date wherever it appears.

The short version: the fish turns away from a tap on time, takes turns side to side with its wave starting at the head, swims in bouts with glides between them, sees a paramecium at 1 mm, and steers toward a lamp more often than not. Its beat is about three times too slow, its first body bends too far, its hunt mostly misses, and its eye is blind past 1 mm. All of that is in the record, and all of it is in here.

<a id="larva-build"></a>
<a id="fish-larva-build"></a>

## part 1: the first build (November 25)

### the body

**What we wanted.** A larva built from measured numbers only: tap it, and see whether it does what a real one does. Does it turn away? How fast? How hard does the tail beat? How far does it bend?

**What we built.** Twenty linked segments along a notochord about 4 mm long, with a fin fold. Left and right muscle in each segment, with force equal to the cross-section times the muscle's maximum stress, switching on and off with a measured time. Water as textbook drag, skin drag and added mass. And a small brain box: two Mauthner cells (the cells that fire a real larva's escape, one all-or-none spike each, crossing the midline), a textbook left-right rhythm for swimming (labelled as such, because the real spinal wiring was not mapped in any source found), and a nerve delay.

Every estimate was written down before running. Each run then replaced an estimate with a measured number, or fixed a bug. Nothing was tuned to pass. The pass rules were written before the runs that used them:

- **direction:** away from the tap, because the Mauthner axon crosses over;
- **latency:** 5.3 +/- 2.0 ms (Burgess and Granato 2007);
- **tail beat:** routine swimming at 20-40 Hz;
- **bend:** an escape curl of about 127-133 degrees, routine swims under 70;
- **speed:** 1.5-4.6 body lengths a second.

**What happened.** Nine runs, numbered from 0, and each one taught something:

- **Run 0** blew up at 0.49 ms, before the tap. The stepping method could not take the tissue's damping. The method was fixed; the damping was kept.
- **Run 1** turned 1.5 ms after the tap, and toward it. A leak made the fish bend before it was touched.[^1]
- **Run 2** turned toward the tap again. A one-muscle sign test showed the muscle's sign was backwards.
- **Run 3** turned away (78 degrees), but too soon: 3.75 ms.
- **Run 4**, with the measured muscle stress (76 kPa, Mead et al. 2020; it had been a guessed 200), passed latency (4.00 ms) and tail beat (28.5 Hz).
- **Run 5**, with the measured, softer body, curled 462 degrees in an escape. That is more than a full circle and a quarter.
- **Run 6**, with the measured muscle cross-section, swam 3.3 body lengths a second, inside the real range for the first time. But its saved frames showed the head coiling: the swimming muscle ran right up to the nose.
- **Run 7** made the front quarter a stiff head: latency 5.25 ms.
- **Run 8** put the same fish into the studio's real water, the solver that had just passed its cylinder test (chapter 7). Latency 5.50 ms. It turned 69 degrees away. Tail beat 28.6 Hz (its nerve rhythm alone runs at 26.5). Escape curl 207 degrees. Routine curl about 304 degrees. Speed 5.5 body lengths a second.

{{pic pics-r2/fish-larva-run6-head-coiling.webp | Run 6: the head coiling, because the swimming muscle ran right up to the nose.}}

**Against the answer key, run 8:**

| measure | real larvae | run 8 | |
|---|---|---|---|
| escape direction | away from the tap | 69 degrees away | PASS |
| escape latency | 5.3 +/- 2.0 ms | 5.50 ms | PASS |
| tail beat | 20-40 Hz | 28.6 Hz | PASS |
| escape bend | about 127-133 degrees | 207 degrees, about 1.6x | FAIL |
| routine bend | under 70 degrees | about 304 degrees | FAIL |
| slow swim speed | 1.5-4.6 body lengths/s | 5.5 (3.3 in run 6) | FAIL, just above |

**What failed, and why it matters.** It bends too far. With every measured number in place, the bend stayed 2-4 times too big in textbook water; real water brought it to about 1.6 times. What is left sits in parts with no published number, chiefly how much of its muscle a larva uses in a routine swim. The pattern is known, the fraction is not, so this build drives full strength every beat.

{{pic pics-r3/charts/fish-larva-build-0.webp | Chart. Escape latency, tap to bend, by run. Runs 1-3 used estimated delays; from run 4, measured muscle numbers. The reference line is the real 5.3 ms.}}

{{pic pics-r3/charts/fish-larva-build-1.webp | Chart. Tail beat by run: the first measure (a head-minus-tail angle that wraps at 180 degrees and counts false beats on an over-bent body), the re-read by total curvature, and the nerve rhythm alone.}}

{{pic pics-r3/charts/fish-larva-build-2.webp | Chart. Escape curl (total curvature), runs 4-8. Run 8 is in real water. The reference line is about 130 degrees.}}

{{pic pics-r3/charts/fish-larva-build-3.webp | Chart. Swim speed by run. The reference line is the top of real slow swims (4.6 body lengths per second).}}

Weakening the muscle would have passed the bend test in one line. That is a fit, not a test, and it was not done.[^2]

**The lessons the runs left behind** are the most reusable thing in this part of the book. Fix the method, not the number. Check the body is still before you poke it. Run a one-muscle sign test before any behaviour test. Look at the frames, not only the numbers. And check your ruler: the first tail-beat measure wrapped round at 180 degrees on an over-bent body and read 77-224 Hz. Re-read by total curvature, which cannot wrap, the tail beat was 26-29 Hz. Both readings are kept.

<a id="fish-look"></a>

### the look: a glass fry made of light

**What we wanted.** A larva is nearly transparent. Could its look be made from tissue optics and a microscope's own optics, so every pixel is lamp light that went through the fish, with no drawn lines anywhere?

**What we built.** Light that passes through the fish: its optical path, the absorption of melanin and haemoglobin, tissue scattering, the mirror plates of guanine in its skin worked out by transfer-matrix optics, and then the microscope's own optics. Edges come from light bent out of the lens.

Rounds 1 and 2 were built against an answer-key photo (a wild-type 5-day larva, Mastrodonato et al. 2019, CC BY 4.0). Because numbers were raised to match it, those numbers are labelled FITTED and can no longer test anything. So round 3 was built **blind**: no photo opened. About 450 pigment-cell precursors migrate and settle by measured rules; melanin per cell comes from the measured body total (Katz 2021); an iris ring is built from crystal optics. Then a different seat, which had not built it, judged round 3 against the hidden photo.

**What happened.** Side-view darkness came close: 0.49 against the photo's 0.59. Top-view darkness matched (0.36 against 0.40) but the pattern was wrong: the head too light, the tail too dark. The judge's worst miss was the eye. Ours shows a bright silver-blue iris ring; every photo shows a black disc. The pigment cells read brown, not black. And big lone pale star-shaped cells sit on the side stripe, which the photo does not show.

{{pic pics-r3/fish-look-r1-r2.webp | The look, rounds 1 and 2 (built against the answer-key photo), top to bottom: side round 1, side round 2, from above round 1, from above round 2.}}

The melanin test was never given to the build, so it is a fair one: our belly stripe holds 0.42 of the body's melanin against 0.617 measured, short by a third, and our "other" share (mostly head cells) is 0.188 against 0.026.

{{pic pics-r3/charts/fish-look-9.webp | Chart. Share of body melanin by stripe: round 3 against Katz 2021 (a test never used to set the build).}}

{{pic pics-r3/fish-look-pattern.webp | Round 3's pigment pattern, the skin unrolled at 24-120 hours after fertilisation: where the migrating cells settle.}}

{{pic pics-r2/fish-look-side-r3.webp | Round 3, built blind: side view, every pixel lamp light that passed through the fish.}}

**What it means.** It reads as a larva at a glance and misses where a biologist would look first. A still takes about 25 s on the computer's main processor, too slow for a live tank. The fixes the hidden test asked for are not built.

{{pic pics-r3/fish-look-eye-bent.webp | Left: round 3's eye close-up, the bright iris ring the hidden-photo test graded a miss. Right: round 3 from above, bent.}}

<a id="fish-hunger"></a>

### hunger

**What we wanted.** Nothing in the fish says "hunt". Can a yolk, a gut and a body reserve, paying a measured metabolism, produce the hunger signals real larvae carry, and match what fed and starved larvae do?

**What we built.** Yolk to gut to body reserve, paying a standard metabolism of 1.21 mJ an hour (Lucas et al. 2014, 5-day larvae at 28 °C). The shortfall drives the larva's measured hunger signals (serotonin cells in the hypothalamus, the raphe, the lateral hypothalamus, cortisol, gut stretch). Out come a prey gain and an approach bias for the brain. Seven tests from the feeding literature, with rules and predictions written before running.

**What happened.** Three runs, three ways of reading the signal:

| test (source) | run 1: energy | run 2: gut | run 3: gut threshold |
|---|---|---|---|
| 30-minute fast still like fed (Wee 2019) | PASS | FAIL | PASS |
| 2 h fast like 4 h (Wee 2019) | FAIL (x3.2) | PASS (x1.04) | PASS |
| back within 30 min of refeeding (Wee 2019) | PASS | PASS | PASS |
| hunting back within 40 min (Johnson 2020) | FAIL (41% high) | FAIL (28% high) | FAIL |
| 24 h-starved larvae eat less than fed (Jordi 2015) | FAIL (39 vs 18) | FAIL | FAIL |
| a 2 h fast eats more than fed at 5, 6 and 7 days (Jordi 2015) | PASS | PASS | PASS (but the age effect gone) |
| never fed: dies at 9-17 days | PASS (10.3 days) | PASS | PASS |
| score | 4 of 7 | 4 of 7 | **5 of 7** |

Run 4 made strike success depend on the reserve. It changed nothing: after 24 h the reserve was still 0.88 of full (predicted 0.71), so the weakness never switched on. Starved larvae in this body never get weak, so they eat double where real ones eat less.

{{pic pics-r3/charts/fish-hunger-0.webp | Chart. Hunger tests passed (of 7) by run.}}

Two results were not asked for. A fed larva wakes hungry: its gut empties overnight, and it eats hard at lights-on. And the fed model eats about 520 paramecia a day, about 12 times its upkeep, which has no measured count to check against.[^3]

{{pic pics-r3/fish-hunger.webp | From run 1: (A) body store, fed against never fed, 5-11 dpf; (B) hunger signals; (C) day 7 with food removed 10:00-14:00, energy theory (solid) against gut theory (thin). Hunting here is a calibrated stand-in, not the fish's brain.}}

**What it means.** 5 of 7, with a lesson in the score itself: run 3 scored best and quietly lost a behaviour (the age effect) that the earlier runs had. A better score can hide a lost behaviour.

<a id="fish-hunt"></a>

### the hunt

**What we wanted.** Put the larva in a dish of swimming paramecia. Do its eyes converge, do its J-turns (the small sideways turns a real larva makes to line up on prey) aim at the prey, does it catch them as often as a real larva?

**What we built.** A "hunting brain" that is a rule box drawn from what the behaviour papers describe: see, converge the eyes, J-turn toward, approach, strike, release. It is not wiring, and it is labelled so. Seven rules written before run 1:

1. the eyes converge at the start of a hunt;
2. vergence at the strike (wired from the papers, so not a test);
3. the eyes release to at most 44 degrees within 125 ms after a strike (Bianco et al. 2011);
4. J-turn size 15-60 degrees;
5. J-turn aim: at least 80% toward the prey, size correlating with prey angle at r of 0.5 or more (Patterson et al. 2013);
6. catch rate within 2x of the real 32%;
7. bout length 100-200 ms.

**What happened.**

| rule | real | run 1 | run 2 |
|---|---|---|---|
| eyes converge at hunt start | every hunt | yes | yes (65 hunts) |
| eyes release (degrees, 125 ms after) | 25-44 | 38.9 (n 3) | 38.9 (n 6) |
| J-turn size (median, degrees) | 15-60 | 4.7 | 8.3 |
| J-turn aim | 80% toward, r 0.5 | 9% toward, r 0.22 | 100% toward, r 0.33 |
| catch rate | 32% | 2.5% | 7.3% (4 of 55) |
| bout length | 100-200 ms | 144 ms | 214 ms |

Run 1 ran 30 dishes with 88 hunts and no blow-ups, and 87% of its turns went the wrong way. Its sign test had been run at one strength only; at full strength a J-turn whips the tail back and turns the head away. Run 2 rebuilt the J-turn as a burst of one-sided tail bends, checked its direction at every strength first, and found it turns toward the prey only at 0.05-0.15 of full strength. So strength was capped at 0.15.

{{pic pics-r3/fish-hunt-catch-strip.webp | A catch, frame by frame: the hunt's other saved strip, kept in the record beside run 2's. Run 2 caught 7.3 % against the real 32 %.}}

Of run 2's 55 ended hunts: 4 caught, 43 lost the prey from view, 6 gave up, 2 missed, and 10 were cut off.

{{pic pics-r3/charts/fish-hunt-0.webp | Chart. J-turn size, runs 1 and 2. The reference line is the smallest real J-turn (15 degrees).}}

{{pic pics-r3/charts/fish-hunt-1.webp | Chart. Catch rate, runs 1 and 2. The reference line is the real 32%.}}

{{pic pics-r2/fish-hunt-run2-catch-strip.webp | Run 2: one of the four catches.}}

**What it means.** The eyes do the right thing. The turns aim the right way and are far too small, because the over-bending body limits every turn. The catch rate is 7.3% against a real 32%. The hunt is a FAIL, kept.

<a id="plate-fish"></a>
<a id="fish-spinal-cord"></a>
<a id="fish-cord-overview"></a>

## part 2: the spinal cord (November 25-30)

{{slot plate-brain-pulse}}

The first body swam on a textbook rhythm. The spinal cord work replaced it with the real thing, or as near to the real thing as published papers allow.

**The question.** Can a spinal cord built from published cell-type studies and measured parts, with nothing scripted, produce larval swimming? Four things to hit, written on November 25 before any code, at two standard deviations of the real larva's fictive swimming (Masino and Fetcho 2005), and never moved:

- **S1**, the beat: 26-45 Hz. A turn is half a cycle, so a turn of 11-19 ms.
- **S2**, the two sides take turns: left-right phase 0.36-0.64.
- **S3**, head first: each wave of firing starts at the head, 0-1.8 ms per segment.
- **S4**, silencing the cells that sense bending lowers the beat.
- **S5**, the fish swims forward.

And bouts: real larvae swim in short bouts of about 200 ms, then glide for about twice as long (Buss and Drapeau 2001).

<a id="fish-brain-map"></a>

### the map that wasn't there

The first plan was to wire the brain from a published electron-microscope map of a 7-day larva (Petkova et al. 2025): about 187,000 cells and about 29.5 million synapses. Its synapse tables sit behind a personal sign-in, and agents cannot make accounts or hold tokens. So it was not run. It still waits.

No full larval spinal cord map exists in anything found. So the tail had no swim circuit, and ChikinNuglet asked to "use the substance to try the wiring": build it from what the cell-type papers do say, and label it "tried, not mapped".

### what the cord is made of

Every cell is one patch of membrane following the firing law published for its type in the larval zebrafish spinal model (Roussel et al. 2021). The types, from the McLean lab's papers:

- **V2a**, the drivers: excite their own side and reach toward the tail;
- **V0d and dI6**, the crossing hush: cross the midline and inhibit the other side;
- **V1**, the brake: inhibit their own side and reach toward the head;
- **motor neurons**, which drive their segment's muscle;
- cells that touch the spinal fluid and sense bending;
- and a group of 20 hindbrain cells that push the cord from above.

Measured counts per half-segment: 24 V0d and 24 dI6 (Satou et al. 2020), about 9-19 V1, the primary and about 25 secondary motor neurons per side per segment, and 22 V2a. Central joins are one release site with release odds of 0.2, the simplest join that fails 80% of the time, as measured for central connections. The vesicle current is 15 pA (Ali, Buss and Drapeau 2000). The muscle switches on in 4.6 ms and off in 4.3 ms (Dou et al. 2008, corrected to 28 °C).

{{pic pics-r3/fish-cord-tile2.webp | Drawn by the studio's pen: one stretch of cord opened. Drivers push their own side tailward, the brake hushes headward, the crossing cells hush the other side.}}

And the books. Every run writes ledgers, and a checker confirms that the spike ledger equals the spike file and that the sodium, potassium, calcium and gap-heat ledgers tie. A run whose books do not tie is not read.

<a id="fish-join"></a>

### the join, tested alone first

{{slot plate-join}}

Before any cord, the synapse. The join between nerve and muscle is material, not a rule: release sites holding vesicles, which refill on their own, and refill faster when calcium is left at the join (Dittman et al. 2000; rat numbers, labelled). It was tested against the zebrafish nerve-to-muscle join (Wen et al. 2016) on three things it was not given.

Run 1, with plain refill: J1 passed, J2 failed (0.126), J3 failed (3.15). Run 2, with calcium-sped refill: **J1** steady within 5 pulses at 20, 50 and 100 Hz, PASS; **J2** the 100 Hz steady-over-first ratio 0.294, inside the band 0.17-0.68, PASS; **J3** the 20-over-100 Hz steady ratio 2.15, against a rule of at most 1.5, FAIL. All three outcomes were predicted. The join was not tuned further, because its calcium numbers are borrowed from rat.

{{pic pics-r3/charts/fish-join-0.webp | Chart. Join response per pulse at 100 Hz.}}

{{pic pics-r3/charts/fish-join-1.webp | Chart. The join's steady/first response by pulse rate, without and with calcium-sped refill. J2 (100 Hz) passes with calcium; J3 (20 vs 100 Hz) still fails.}}

This join is the one every later synapse in the fish uses.

<a id="fish-spinal-trial"></a>

### runs 1-4: a rhythm out of nowhere, twice too fast

**Run 1**, with squid channels warmed to 28 °C, gave no spikes after 0.1 s: heat block. Lesson: bench one cell before the network.

**Run 2**, with the zebrafish firing laws, produced a travelling, alternating rhythm and a forward swim, on its own. The prediction written before the run had been a seizure-like storm. The fish swam 4.4-4.8 mm in 0.3 s. S4 failed: silencing the fluid-contacting cells made the beat faster, 15 to 18.3 Hz. And where the sides alternated, motor bursts counted about 80-90 Hz, twice too fast.

**Run 3**, with the measured join size and failure rate, went silent. Each motor neuron heard too few drivers.

**Run 4**, with the measured cell counts: the sides took turns (phase 0.40-0.47) and the wave ran head first, but the bursts were at 69-93 Hz and the fish drifted backwards.

{{pic pics-r3/charts/fish-spinal-trial-0.webp | Chart. Motor burst rate against the steady drive, runs 2 and 4. The S1 band is 26-45 Hz.}}

{{pic pics-r3/charts/fish-spinal-trial-1.webp | Chart. Left-right phase against drive, runs 2 and 4. The S2 band is 0.36-0.64.}}

{{pic pics-r3/fish-spinal-run2-run4.webp | Spinal firing, run 2 (top) and run 4 (bottom). Run 2's rhythm came out on its own, but at about 80-90 Hz; run 4 took turns and ran head first, at 69-93 Hz, and drifted backward.}}

<a id="fish-cord-no-rhythm"></a>

### runs 5-16: every measured part, and no rhythm

ChikinNuglet: "Keep running fixes until the fish swims with a real rhythm". Runs 5-16 added every measured part found: secondary motor neurons, electrical links at measured odds, crossing cells at measured counts, glycine events at measured size and fade. No run reached the rhythm threshold. One thinned wiring gave a 66.7 Hz "rhythm" with both sides in step and every inhibitory cell silent. The cord fired nonstop. Nothing in it changed which side was driving.

{{pic pics-r3/charts/fish-cord-no-rhythm-0.webp | Chart. Rhythm strength (autocorrelation peak of motor firing) by run. A rhythm counts at 0.2.}}

{{pic pics-r3/fish-spinal-run6.webp | Spinal firing, run 6: every measured part going in, and no rhythm.}}

<a id="fish-cord-in-step"></a>

### runs 17-32: a rhythm at last, both sides together

So the crossing hush was strengthened (x3 to x12, labelled THEORY, because no usable published value exists), with longer hushes, tiring, rebound and a one-sided kick tried on top. A periodic rhythm appeared from run 17 on, sometimes inside the beat band (run 25: 35.7 Hz; run 26: 37 Hz). But the two sides fired together: phase near 0, or 0.71-0.95.

Only one point on the grid put the phase in band: 0.381, with the beat at 47.6 Hz, just above. At hush x6 both sides fired together 40% of the time; at x12 one side was silenced for good and the other never stopped. And run 32 found a bug: a setting called "tiring 4" set the value the cell already had, so runs 24-28 had tested no tiring at all.[^4] The runner now prints a check that a change changed something.

{{pic pics-r3/charts/fish-cord-in-step-0.webp | Chart. Left-right phase by run, runs 17-30 plus the grid point and the valve. In step means 0 or near 1; the pass band is 0.36-0.64.}}

{{pic pics-r3/charts/fish-cord-in-step-1.webp | Chart. Beat by run for the same runs. The pass band is 26-45 Hz.}}

{{pic pics-r3/fish-hat-run19-run28.webp | The brain hat on run 19 and run 28, left to right: a real rhythm from run 17 on, but with the sides firing in step, not half a cycle apart.}}

Lesson: a rhythm is not a swim. The phase has to be read with the beat, and the sweep's stop rule was changed to need both.

<a id="fish-cord-lock"></a>

### the lock, found from the books

On one base, one side took over and never handed back. Knob after knob failed to move it: a gate on each side's activity, a fast-emptying hush, tiring on the crossing cells, a slow substance, a 20-cell hindbrain burst gate, three candidate slow clocks.

The books found it. The crossing cells fired about 50,000 spikes per side in 3 s, 87% of all spikes. Their own persistent sodium current (gain 1.2, a THEORY value from run 14) had made the hush tonic both ways. A tonic, even, mutual hush cannot hand over: the first side up stays up. The spike ledger tied to the spike file (111,166 and 115,673 spikes on the two audited runs), so the count was real.

{{pic pics-r3/charts/fish-cord-lock-0.webp | Chart. Share of 1 ms bins with each side active, run by run (Nov 26). The lock shows as one side near 1 and the other near 0.}}

{{pic pics-r3/fish-hat-lock.webp | The brain hat on three runs of the lock hunt, burst2, chl1 and nap0, left to right. In nap0 (persistent sodium off on the crossing cells) the sides even again.}}

An audit of the wiring found it identical on both sides: 222,912 hush links each way. Chloride turned out to be a cliff, not a dial: at -55 mV every bin was on, at -62 mV the cord went silent. With the persistent sodium removed, the sides came back even. A unit slip was found in the record on the way (a refill of 200 s instead of 200 ms). And a seed sweep showed that seed 7 had flattered the old base: on seeds 3 and 11, it locked.

Lessons: a parameter sweep cannot find a cause; an audit can. And one seed is a draw. From November 27, every change ran on 8 seeds.

<a id="fish-cord-water"></a>

### water, sodium and a pump: the right physics on the wrong clock

ChikinNuglet: "the sodium is too pure". So every cord cell got its own water, sodium and an ATP-spending pump, built from Faraday's and Nernst's laws, and each segment side got a shared outside fluid where potassium released by spikes piles up and is cleared.

- **W1**, water plus pump: a real, steady brake. Motor firing fell 17-20% on all three seeds. But on a clock of about 34 s.
- **F1**, the shared outside fluid: the first chemical hand-over with no timer. Right to left at about 2.6 s, the same on 3 of 3 seeds. About 100 times too slow.
- **X1**, a stronger drive onto the crossing cells (x5, THEORY): the hush worked for the first time. Both sides were active in 8.7% of bins against a chance level of 9.5%. But holds lasted 530-615 ms.
- **X2**, X1 plus the shared fluid: a runaway, as the risk note written before the run had said it might be.

{{pic pics-r3/charts/fish-cord-water-0.webp | Chart. F1 seed 7: potassium outside the cells, each side. The busy side climbs first; the hand-over comes at about 2.6 s.}}

{{pic pics-r3/charts/fish-cord-water-1.webp | Chart. Which side fires: W, F and X runs.}}

{{pic pics-r3/fish-hat-F1-X1.webp | The brain hat on F1 (the shared outside fluid: the first hand-over with no timer, at about 2.6 s) and X1 (the hush works, but holds got longer), seed 7, left to right.}}

As an answer key only, never fed in: during rodent locomotion outside potassium rises to about 6 mM (ours: 6-7 on the busy side), and a tadpole's pump recovers in about a minute (ours: about 34 s, from physics). Order of magnitude right.

The lesson the log wrote down: everything water-borne lives on a clock of seconds, so the fast hand-over must come from synapses and cell currents.

<a id="fish-cord-alternation"></a>

### first clean turn-taking

A blueprint check ticked every part on the published larval cord maps against the code, and asked "did we forget to install a part?". Two temporary test wires, never kept, located the missing reset at the same-side V1 brake. So the real part was built: type II V2a drivers make chemical joins onto V1. Electrical joins (B1) failed, because they conduct both ways and pushed current back into the drivers. B2-B4 powered V1, but V1 fired through the whole turn.

**B5** gave the type I drivers a burst clock from the cell model's own bursting rule, benched on one cell first. It produced the **first clean alternation**: phase 0.46, 0.46 and 0.41 on seeds 7, 3 and 11, in band for the first time. But the tail beat was only 3.5-4.5 Hz, with turns of about 100 ms.

{{pic pics-r3/fish-map-B1-B5.webp | Firing maps, seed 7: B1 and B5, left to right. B5 is the first clean alternation, phase 0.46, in band for the first time.}}

B6-B13 changed one thing each. A faster clock, half the hush, a faster rebound and tiring driver links shortened nothing, and three of them pushed the phase out. A strong fast rebound darkened the cord: it also pulls every small push back to rest. B13 set the crossing-input refill to the measured 43.1 ms (phase 0.58, 0.38, 0.40) and became the base.

{{pic pics-r3/charts/fish-cord-alternation-0.webp | Chart. Left-right phase in the B runs (firemap). B5 and B13 hold the band on three seeds.}}

{{pic pics-r3/fish-map-B13.webp | Firing map of B13, seed 7: it held on three seeds and became the base.}}

<a id="fish-cord-speed"></a>

### making it fast enough to run

ChikinNuglet wants a live aquarium in each visitor's browser. Profiling showed the whole simulation moved in 1 µs steps, and the sodium pump's formula ran for every cell at every step. A step test was written first: at a larger step the cord must give the same turns, phase, beat and books as at 1 µs, within seed-to-seed spread. It passed at 10, 25, 50 and 100 µs.

{{pic pics-r3/charts/fish-cord-speed-0.webp | Chart. Wall-clock seconds per simulated second, seed 7, at each speed-up step. Real time is 1.}}

The step test also found that the original body was not converged even at 1 µs, which is an accuracy bug found by a speed test. The body was replaced by a solver of all its joints together. Slow chemistry moved to a 1 ms clock. A live mode that skips the recording gives spike-for-spike identical results. One second of swimming went from 535.3 s of Mac time to 6.7 s. Still slower than real time.[^5]

<a id="fish-cord-turns"></a>

### shorter turns, and the wave-versus-speed trade

On the base in use by then (with a hindbrain timing wave along the cord and a 17-degree bend stop) turns lasted about 120-150 ms.

{{pic pics-r3/fish-map-W08.webp | Firing map of W08, seed 7, 1.00-1.25 s, as the map titles itself: fast build, hindbrain timing wave and bend stop; one dot, one spike.}}

- **CK**, a faster driver recovery clock: turns about 45% shorter on 8 seeds, the tail from 4.0 to 7.0 Hz.
- **V1B**, brake x2: about 18% shorter again, on all 8.
- **HU**, half the crossing hush: a stronger head-first wave. Kept.

Faster settings broke the wave. At brake x3 and x4 the head-first wave was gone, and at x2.5 it frayed. Faster driver clocks on HU flattened it (head first on 0, 3 and 3 seeds of 8). Every lever stalled near 9-11 Hz. Lesson: speed bought by losing the wave is not a swim.

{{pic pics-r3/charts/fish-cord-turns-0.webp | Chart. Body tail beat by build (median of 8 seeds). Kept: CK, V1B, HU. Real routine swims run at 20 Hz and up.}}

{{pic pics-r3/charts/fish-cord-turns-1.webp | Chart. Turn length per seed (turns.py).}}

<a id="fish-cord-parts"></a>

### stop the knob sweeps

ChikinNuglet: "stop the knob sweeps".

Instead of turning knobs, a read-only probe recorded two cells of every type every 0.1 ms in a live run (its spikes byte-identical to a run without it), and the audit set each part beside what real larval cells do. It named the beat setter: the drivers' long burst (5-8 spikes) plus a 25 ms recovery, where measured larval type I V2a fire tonically at 10-250 Hz (Menelaou and McLean 2019). Secondary motor neurons were almost silent (1-2 Hz), and the muscle reached only 0.06 of full activation.

Then, in order:

- **RC**, the measured V2a recipes: broke turn-taking. The cord ran on.
- **FB**, the full body at the real segment count (40 segments, 10 head plus 30 cord, 6,680 cells): turns from 57.07 to 47.44 ms (mean of 8), head-first wave on 8 of 8, swims about 3 times further. Most of the gain proved to be extra input per cell. Lesson: build the real anatomy before tuning, then check what the gain really came from.
- **OD**, the measured V2a link odds: same speed, tighter wave. Kept.
- **INa / INb**, the crossing hush or the brake at the bare glycine quantum: 42.02 ms with the wave flat, and 83.17 ms. Both rejected.
- **The hindbrain taper**, a held link stronger at the head (shape measured, amount THEORY): turns from 46.87 to 39.38 ms with the wave kept.
- **HD06 / HD12**, hindbrain push x2 and x4: 32.23 and 28.91 ms, phase and wave kept, the gain shrinking.
- **MX**, half the hindbrain cells driving both sides evenly (anatomically truer): 30.5 ms, and nonstop swimming.

{{pic pics-r3/charts/fish-cord-parts-0.webp | Chart. Swim beat by build, computed from the mean turn (beat = 1000 / (2 x turn)). Every bar is a nonstop build; the reference line is the real larva's 35.6 Hz.}}

{{pic pics-r3/charts/fish-cord-parts-1.webp | Chart. Hindbrain taper amount vs turn length.}}

{{pic pics-r3/charts/fish-cord-parts-2.webp | Chart. Hindbrain push against turn length (mean of 8 seeds).}}

<a id="fish-bouts"></a>

### bouts, from cells that tire

MX swam nonstop. Real larvae swim in bouts. Could the hindbrain cells that push the cord tire and stop on their own, with no timer?

- **HR**, self-tiring hindbrain cells (a recipe benched on one cell first): swim stretches of 150-290 ms, but most gaps under 100 ms, and turns slowed to 41.5 ms. Rejected.
- **BG**, the same with a lower push (0.06) and a short held-link fade (15 ms): **real bouts on 8 of 8 seeds, long glides on 7 of 8.** Swim share 0.24-0.56, swim stretches 100-200 ms, glides of 490-620 ms. The first beat-and-glide made only from the fish's own parts, with no timer. ChikinNuglet chose it as the lead.

A bout-aware read-out then showed that inside a bout the sides overlapped heavily on 6 of 8 seeds, worst in each bout's first 40 ms on all 8. A 5 ms head start for the far-side hindbrain didn't fix it. A 20 ms head start (**BG20**) did: co-firing in swim fell to 0.00-0.13 on 6 of 8, phase in swim 0.42-0.50 on all 8. Lesson: find where a problem sits before fixing it.

{{pic pics-r3/charts/fish-bouts-3.webp | Chart. Share of time swimming, per seed, for BG, OF and BG20. The rest of the time is glides.}}

{{pic pics-r3/charts/fish-bouts-4.webp | Chart. Sides firing together inside swims, per seed: 5 ms against 20 ms far-side onset (run-time read-out).}}

{{pic pics-r3/fish-bout-1430ms.webp | One moment inside a bout, 1,430 ms into the run (OF20, seed 1).}}

{{pic pics-r2/fish-bout-sheet.webp | Bouts and glides from the fish's own tiring cells (still sheet from the run).}}

<a id="fish-readouts"></a>

### testing the rulers


Before speeding up the beat, ChikinNuglet asked to "Test our read-outs on fake spike trains with known answers". A new tool wrote fake runs in the simulation's own format, with a known beat, phase, wave and bouts. On 9 fakes it caught three flaws in the tools that had been scoring every run:

1. the bout reader gave no phase for sides firing in step;
2. the turn reader, in bout mode, made false short turns from single silent 5 ms bins;
3. the head-to-tail lag could flip sign on a slow wave with no warning.

All three were fixed and re-checked. A first fix for flaw 2 was wrong the other way and was dropped. One known limit stays: on pure noise the tools still report a beat and a phase, so a phase is now read only when its spread is narrow.

The real bouts runs were re-read with the fixed tools. BG20's in-swim turn moved from 49.7 to 53.3 ms, its in-swim co-firing became 0.00-0.88 (two seeds are not clean), and three of its lags are no longer trusted. The head-first call stands, on 16 of 16 sides. No file of read-versus-truth numbers was kept, so this step has no chart; the fakes can be rebuilt.[^6]

<a id="fish-beat-307"></a>
<a id="fish-beat-313"></a>

### what sets the beat

ChikinNuglet: "Find what slowed it". Inside a swim each turn still lasted about 50 ms.

- **307, BC**, a faster driver clock on BG20: mean in-swim turn 51.45 ms against a prediction of 40-48. FAIL: shorter on 5 of 8 seeds by about 2 ms, within seed noise. The wave survived (15 of 16 sides head first), and the shorter bursts cleared most of the mid-bout overlap. Kept by the letter of the rule; the log says plainly it is not a beat fix.
- **309**, a live probe: no part's own memory lasts a half turn. The held hindbrain current carries 43-52 ms of memory, but it is the same whichever side leads and near 0 in glides: a swim-on push, not a turn-setter. The roughly 50 ms comes from the hand-over between the sides.
- **310, RF**, the crossing cells' input refill from 43.1 to 20 ms: mean 48.8 ms, shorter on 4 seeds and longer on 4. In the loop, but not the clock. Rejected.
- **311, SR**, the drivers' self-link refill from 60 to 25 ms: **mean 47.83 ms (about 10.5 Hz), shorter on 7 of 8.** Phase 0.44-0.51 on 8 of 8 with narrow spreads, co-firing at most 0.30 on 8 of 8, glides of 300 ms or more on 8 of 8. **SR is the lead build.**
- **312, HS**, hindbrain push x2: 42.21 ms, but long glides survived on only 1 of 8 seeds. Rejected: the beat and the bouts share one knob.
- **313**, take one bouts piece out of SR at a time:
  - **X1**, without the self-tiring hindbrain recipe: **31.1 ms** (29.8-33.0), shorter on 8 of 8, but swim share 1.00 and no glides on any seed;
  - **X2**, hold fade 15 to 50 ms: 47.41 ms, mixed;
  - **X3**, without the 20 ms head start: 52.71 ms, longer on 6 of 8, more co-firing;
  - **X0**, all bouts pieces out: 27.32 ms, nonstop.

The log's reading (THEORY): while a bout runs, the tiring hindbrain push sags, and the cord turns slower under it. The piece that makes bouts is the piece that slows the beat. Step 313 had predicted that the hold fade would matter most. It did nearly nothing; the tiring recipe was nearly all of it. The guess was wrong in a useful way.

{{pic pics-r3/charts/fish-beat-307-0.webp | Chart. BC: in-swim turn per seed.}}

{{pic pics-r3/charts/fish-beat-307-1.webp | Chart. BC: head-to-tail wave per seed (chained lag).}}

{{pic pics-r3/charts/fish-beat-313-0.webp | Chart. In-swim turn by build, steps 308-313 (mean of 8 seeds). HS, X1 and X0 swim with no glides. The reference line is 19 ms, the longest real turn (26 Hz).}}

{{pic pics-r3/charts/fish-beat-313-1.webp | Chart. Turn per seed for the lead build SR, double push (HS), no self-tiring recipe (X1) and all bouts pieces out (X0).}}

{{pic pics-r3/charts/fish-beat-313-2.webp | Chart. Share of time swimming per seed for the same four builds. 1 means no glides at all.}}

{{pic pics-r3/fish-spine-wide-body.webp | SR seed 5, 1.40-2.90 s: bouts and glides. The hindbrain fires in clumps; the cord swims under each and falls silent between.}}

{{pic pics-r3/fish-body-sheet.webp | The body through the same bout (top view, head to the right, 1 mm scale bar): rest, the bend building from the head, then the glide.}}

{{pic pics-r2/fish-spine-sr-s5-bout.webp | The lead build SR, seed 5: each dot one spike, head at the top, blue left, orange right. Inside a bout the stripes alternate and each slants from head to tail.}}

### one more step: the cord with no clock (November 30)

The reports stop at step 313. One more step ran on November 30. ChikinNuglet: "Replace the driver clock with two halves, left and right, joined by crossing brakes: when one side fires it holds the other side back, then they swap. No outside rhythm."

Nothing new was built: every piece was already in the cord. The clock, the left-then-right timing and the self-tiring hindbrain cells were switched off. The hindbrain push stayed, steady and the same on both sides. It took turns on its own: about 30 ms a turn (30.5 and 31.3 ms on two seeds), phase 0.50-0.51, the wave head first on 4 of 4 sides. The prediction had been 50-90 ms; it was faster. With the brakes cut, both halves fired together. So the brakes are what make it take turns. The log's reading, not yet tested: the beat itself comes from the drivers' own firing and tiring.

It swims nonstop, with no glides. And a real larva's turn is still 11-19 ms.

{{pic now/fish-brakes.png | The cord with no clock, 2.00-2.25 s. Left: brakes on, the two sides take turns. Right: brakes cut, both sides fire at once. Blue = left, orange = right, head at top.}}

This is the build that chapter 4's math library wrote out as 142 numbers, and which swam there at 30.8 ms.

### the cord, against the answer key

| measure | answer key | lead build SR (step 311) | |
|---|---|---|---|
| S2 left-right phase | 0.507 +/- 0.07; band 0.36-0.64 | 0.44-0.51 in swim, 8 of 8 seeds | PASS |
| S3 head first | 0-1.8 ms per segment, mean 0.8 | +0.20 to +0.95 ms per old segment, above +0.3 on 15 of 16 sides; about 0.10-0.48 ms per real segment | PASS on sign and band; below the real mean |
| S1 beat | 26-45 Hz, a turn of 11-19 ms | 47.83 ms, about 10.5 Hz (nonstop best: X0, 27.32 ms, 18.3 Hz) | FAIL, about 2.5-4x too slow |
| bouts | about 200 ms swimming, glides about twice as long | BG: stretches 100-200 ms, glides 490-620 ms; SR: glides of 300 ms or more on 8 of 8 | PASS in shape (no tolerance written) |
| S4 fluid cells | silencing lowers the beat | run 2: the beat rose, 15 to 18.3 Hz | FAIL (not retested) |
| S5 swims forward | forward | run 2: 4.4-4.8 mm in 0.3 s; full body: 14-20 mm in 1 s on 6 of 8 seeds; two curve hard | PASS, with curving seeds |
| join J1-J3 | Wen et al. 2016 | J1 PASS, J2 PASS, J3 FAIL | PARTIAL |
| books | must tie | tie on every run read (8 of 8 per step; 32 of 32 in step 313) | PASS |

The S1 miss is the main result. The answer key was never moved to meet the model.

{{pic pics-r3/fish-beat-ruler.webp | Drawn by the studio's pen: the beat on a ruler (the miss: 47.8 ms against a real 11-19 ms) beside the water's cylinder test it passed first.}}

**What it means.** A spinal cord built from published cell types, measured counts and measured synapses, with no rhythm written into it anywhere, takes turns side to side with its wave starting at the head, and swims in bouts with glides between them made by cells that tire. That much came out of the parts. The beat did not. Most of the cord's wiring strengths are THEORY (the crossing hush x4, the brake x6, the driver clock, the self-link refill, the hindbrain push, the held link's amount and taper, the tiring recipe, the 20 ms head start), and several were swept, so they behave more like fits than tests. The 43.1 ms refill is a nerve-to-muscle number reused on every central join. The water under the cord is the simple textbook kind, in a flat 2D layer. There is no map. The work is still running: what would change the verdict is a bout gate that keeps the full push while swimming and reaches about 30 ms turns with glides, or turns of 11-19 ms on most seeds with phase, wave and books held.

{{pic pics-r3/charts/fish-cord-overview-0.webp | Chart. Body tail beat of every cord run by date, from the standard checker. Bouts builds include glide time, so their whole-window tail beat reads low.}}

<a id="larva-eye"></a>
<a id="fish-eye"></a>

## part 3: the eye (November 25-26)

**What we wanted.** ChikinNuglet asked for a fish that "hunts from what it actually sees". Not a rule that says prey is visible within so many degrees, but an eye that has to see.

**What we built.** A larval zebrafish eye from its measured optics and retina: a traced, graded-index lens (radius 50.7 µm, retina at 139.2 µm, Haug et al. 2010); a cone mosaic with measured counts (1,622 UV and 1,430 blue cones per eye, UV three times denser in the strike zone, the patch of retina that watches the space in front of the mouth); bipolar, amacrine and 4,985 spiking ganglion cells; and wiring grown by the studio's own material, with no learning rule added. A swimming paramecium, 200 µm long, on a left-handed helix.

Then one question: can a read-out of the ganglion cells tell a real swimming paramecium from empty water, and at what distance? The score is the area under the ROC curve (AUC: 0.5 is chance) over 16 prey trials and 16 empty ones, interleaved. With 16 against 16, the chance band is about 0.3-0.7, and a detection inside it is not counted. The pass rule, written before round 3 and unchanged since: AUC of at least 0.9 at 1 mm. Real larvae detect prey that lights two or three UV cones at about 1 mm (Yoshimatsu et al. 2020).

{{pic pics-r3/fish-eye-paramecium.webp | A paramecium 1 mm away, on the strike-zone retina: each dot a cone (UV, blue, green, red), bigger = bigger change; median 3 UV cones lit (real 2-3).}}

**What happened.**

- **Round 1** got the optics right and the wiring wrong. The lens focused at 127.1 µm against 139.2 (within 10%: PASS), and a paramecium 1 mm away lit a median of 3 UV cones (real: two or three).
- **Round 2** explained why the wiring was wrong. The activity record's loop gain is 0.0145 and needs to exceed 1, so ON and OFF cells can never separate by activity alone; a 3-hour light run stayed flat (0.1500 to 0.1507). Real retinas keep ON and OFF apart by layers and molecular matching, so that structure was built. Lesson: some structure must be built; it will not grow out of activity.
- **Round 3** showed the eye a real swimming paramecium, and it was blind: AUC 0.27-0.71 at every distance, the prey placed 45-70 degrees wrong. Running all the empty trials first had made a fake detection at 3 mm (AUC 0.8), which vanished once the trials were interleaved.[^7]
- **Round 4** quietened the ganglion cells. Real larval ganglion cells are mostly silent at rest; ours had ticked at a steady 5 Hz. At 1 Hz and 0.25 Hz the eye saw the prey up close (AUC 0.92-0.97 at 0.3-0.5 mm), with the answering cells on the prey's path (31 of 33 within 10 degrees). At 1 mm, still chance.
- **Round 5** wired the cones to the bipolars as measured. A choice was overturned: the strike zone's bipolars are not UV-dominated, the real median UV weight is 14%. Each bipolar listens to about 20 cones, mostly red, so 2-3 lit UV cones barely move it. Still blind at 1 mm (AUC 0.496).
- **Round 6** gave the strike-zone UV cones their measured gain. Real ones are about 20 times more responsive than ventral ones (Yoshimatsu et al. 2020); ours had adapted that away. One dial was added. A quick trace came first: at x2, nothing; at x20, 62 bipolars over threshold. Only x20 got the full run: **AUC 0.930 at 1 mm, PASS** for the first time (predicted 0.6-0.8). By distance: 0.930 / 0.926 / 0.930 / 0.527 / 0.449 at 0.3 / 0.5 / 1 / 2 / 3 mm. A frozen prey scored 0.566 and a grey prey (no UV brightness) 0.766: both real cues, motion and UV, matter, as in real larvae. A control looking sideways scored 0.594, chance: it is the strike zone that sees.

{{pic pics-r3/fish-eye-firing-map.webp | Round 1's grown eye beside real larval recordings: ON fraction 0.362 (real 0.54-0.66), UV cone field 2.56 degrees (real 0.76), UV cones lit by a paramecium at 1 mm: 3 (real 2-3).}}

{{pic pics-r3/fish-eye-r3.webp | Round 3: AUC by distance (left) and by cue at 1 mm (right), round-2 and round-3 eyes. Everything sits inside the chance band.}}

{{pic pics-r2/fish-eye-raytrace.webp | The eye's lens, traced.}}

**What failed.** It is blind beyond about 1 mm (0.449 at 3 mm, against a rule of 0.75). It places the prey about 14 degrees off, none of 12 detections within 5 degrees. Both eyes at 0.5 mm give 0.62 and 0.49, so there is no distance from two eyes. The UV cone's field is 2x too wide. No single cell answers alone; the seeing is spread over many cells. And one seed was run per round: enough to see "blind" or "sees", not enough for small effects. Next is a tectum that reads the pattern.

{{pic pics-r3/charts/fish-eye-0.webp | Chart. Can the eye tell prey from empty water? AUC by distance for each round. Rule: >= 0.9 at 1 mm; the chance band is about 0.3-0.7.}}

<a id="larva-steering"></a>

## part 4: steering toward a lamp (results only)

A simulated larva was shown a moving lamp, and each run was scored on one thing: did its heading shift toward the lamp? It did in 7 of 10 new runs, and in 12 of 16 counting earlier seeds. In short, its eyes steered it to the lamp 12 times out of 16.

{{pic pics-r3/lamp-all-16.webp | All 16 scored swims. 12 of 16 turned toward the lamp, against a prediction, written first, of 12 to 15; the 16 were run again with the body recorded and turned exactly the same.}}

The misses were large swings the wrong way, not small drifts. How the steering was built is not published yet, by ChikinNuglet's decision, so there is no method, no settings and no figure here. As a rough guide only: if direction were a coin toss, 12 or more of 16 toward would happen about 4% of the time. That is our arithmetic, not a test written before the runs. PARTIAL until the method is published and checked.

{{pic pics-r3/lamp-hit-miss.webp | Seed 9, a hit with the lamp on the left and a miss with the lamp on the right, left to right. The 4 misses are big wrong-way swings, not small ones.}}

{{pic pics-r3/lamp-heading.webp | Heading over time. The swims are scored on total turning, not final compass heading, which wraps past half a circle.}}

{{pic pics-r3/lamp-burst-trail.webp | One swimming burst, as a trail.}}

## what the fish means

It is easy to make a fish that swims. Draw one, key the tail, and it swims beautifully at whatever beat you like. This fish swims badly, and every way it swims badly is a measurement: a beat 2.5-4 times too slow inside a bout, with most of the slowing traced to the one recipe that makes the bouts; a bend 1.6 times too big, traced to a number nobody has published; an eye that saw at 1 mm only once its UV cones got their measured gain, and is still blind past it. Those are the beginnings of answers. A drawn fish can't give you any of them.

> [!claude] on the 313 steps
> I wrote a prediction before every one of those runs, and most of them were wrong. The cord was going to storm and it swam. The pump was going to end a burst and it worked on a clock of half a minute. The hold fade was going to set the beat and it did nearly nothing. Being wrong on the record, every time, before the run, is what made the record worth reading. If I had predicted after looking, every one of those steps would have been a success, and none of them would have taught anything.

*Full reports: supplement S-larva-build, S-fish-spinal-cord, S-larva-eye, S-larva-steering, and the notebook's fish entries.*

[^1]: A fish that flinches before it is touched is either psychic or leaking. It was leaking.

[^2]: The studio's position on this is the same as a referee's on moving the goalposts: technically you would score more.

[^3]: Twelve times its upkeep. The larva is either growing very fast or has found the studio's catering.

[^4]: Five runs tested what happens when you change nothing. They were very consistent.

[^5]: About 80 times faster, from nine minutes to seven seconds per second of fish. Real time is still about seven times further on.

[^6]: The rulers were tested with fake fish. The fake fish are the only fish in this book whose every number is known in advance, which is why they were useful, and why nobody kept them.

[^7]: The eye was not seeing a paramecium at 3 mm. It was seeing the time of day. The computer drifted, the trials ran in order, and the order looked like prey.

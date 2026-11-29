---
title: A larval zebrafish spinal cord built from measured parts: turn-taking, a head-first wave and bouts, but a beat three times too slow
date: 2026-11-28
status: PARTIAL
entries: fish-cord-overview, fish-join, fish-spinal-trial, fish-cord-no-rhythm, fish-cord-in-step, fish-cord-lock, fish-cord-water, fish-cord-alternation, fish-cord-turns, fish-cord-speed, fish-cord-parts, fish-bouts, fish-readouts, fish-beat-307, fish-beat-313
---
# A larval zebrafish spinal cord built from measured parts: turn-taking, a head-first wave and bouts, but a beat three times too slow
*Studio 56, ChikinNuglet. Written by Claude (The Half Turn) from the runs' own files, 2026-11-28.*

## Abstract
We asked whether the spinal cord of a 5-day-old zebrafish larva, built cell by cell from published cell types, counts and synapse measurements, would produce the swim a real larva makes: the two sides taking turns at 26-45 Hz, each wave of firing starting at the head, and swimming in short bouts with glides between. The cord was built in the studio's own material: spiking cells with published firing laws, synapses that hold and use up vesicles, a muscle, a body and an energy and ion ledger ("the books") that must balance on every run. Over 313 numbered steps (Nov 25-28, 2026), each with its prediction and keep-rule written before the run, the cord went from no rhythm, to a rhythm with both sides in step, to one side locking, to clean turn-taking (left-right phase 0.44-0.51 on 8 of 8 seeds), a head-first wave on 15-16 of 16 sides, and bouts with glides made only by hindbrain cells that tire. The read-outs that score every run were themselves tested on fake spike trains with known answers; three flaws were found and fixed. The beat is the clear miss: inside a swim, a turn lasts 47.8 ms on the kept build (about 10.5 Hz), against 11-19 ms in real larvae. The latest step found why the bouts build is slow: removing the self-tiring hindbrain cells brings the turn to 31.1 ms, but the glides disappear. Most of the cord's wiring strengths are untested guesses (labelled THEORY), there is no full larval spinal cord map, and the work is still running.

## 1. Question
ChikinNuglet asked for "a living fish in an aquarium that does its own thing, with no influence from us", where "nothing is scripted" and where unmapped wiring is left out rather than filled with rules. The first plan was to wire the brain from a published electron-microscope map of a 7-day larva (Petkova et al. 2025). That map's synapse tables sit behind a personal sign-in, and no full larval spinal cord map exists in anything found, so the tail had no swim circuit (STUDIO-CHECK 2, 9). Chikin then asked to "use the substance to try the wiring" (STUDIO-CHECK 10), and later "keep running fixes until the fish swims with a real rhythm".

The question this report answers: **can a spinal cord built from published cell-type studies and measured parts, with nothing scripted, produce larval swimming: left-right alternation, a head-to-tail wave, a beat of 26-45 Hz, and bouts?** It matters because every later fish behaviour (escape, hunting, steering) rides on this rhythm, and because it tests whether the studio's materials can carry a working nervous system at all.

## 2. Method

### 2.1 What was built
Everything is in `game/experiments/aquarium-fish/`. The current cord is `cord22.mjs`, run by `runany22.mjs`. Earlier versions (`cord17` to `cord21`) are kept.

- **Cells.** Each cell is one patch of membrane with the Izhikevich simple model. The firing laws per cell type come from the published larval zebrafish spinal model (Roussel et al. 2021, Table 4). The first trial used squid channels warmed to 28 C; that failed (section 5).
- **Cell types and directions** (McLean-lab papers, reviewed in the log): V2a excite their own side and project tailward (the "drivers"); V0d and dI6 cross the midline and inhibit the other side (the "crossing hush"); V1 inhibit their own side and project headward (the "brake"); motor neurons drive their segment's muscle. Cerebrospinal-fluid-contacting cells sense bending. A group of 20 hindbrain cells pushes the cord from above.
- **Counts per hemisegment** (measured): V0d 24 and dI6 24 (Satou et al. 2020); V1 about 9-19; primary and about 25 secondary motor neurons per side per segment; 22 V2a.
- **The synapse ("join")** is material, not a rule: release sites holding vesicles, which refill on their own and refill faster when calcium is left at the join (Dittman et al. 2000; rat numbers, labelled). It was tested alone first against the zebrafish nerve-to-muscle join (Wen et al. 2016) on three things it was not given (section 3.1). Central joins are one release site with release odds 0.2, the simplest join that fails 80% of the time, as measured for central glutamatergic connections (Menelaou, Kishore & McLean, preprint). The vesicle current is 15 pA (Ali, Buss & Drapeau 2000).
- **Muscle.** First-order switches, on 4.6 ms, off 4.3 ms, from the measured twitch half-times (Dou et al. 2008), with the release corrected to 28 C.
- **Body.** The cord drives the larva body of the first build (`zebrafish-larva/fish.mjs`). From step 217 a solver (`body3.mjs`) solves all joints together. From step 270 the body has its real segment count (section 3.7). The cord runs import that body with its simple textbook water, not the studio's flow solver (read from `cord22.mjs`'s imports).
- **Chemistry.** From step 143, every cell has its own water volume, sodium and an ATP-spending pump, built from Faraday's and Nernst's laws (`cord20`). From step 148, each segment side has a shared outside fluid where potassium released by spikes piles up and is cleared (`cord21`).
- **The books.** Every run writes ledgers. `books.mjs` checks that the spike ledger equals the spike file, and the sodium, potassium, calcium and gap-heat ledgers tie. A run whose books do not tie is not read.

### 2.2 Parameters and their sources
Labels as in the log: SOURCED = a published measurement; RECALLED = a textbook value; THEORY = a reasoned guess; FITTED = set to match a target; OURS = a choice.

| Part | Value in the lead build | Label | Source |
|---|---|---|---|
| Cell firing laws | Izhikevich, per type | SOURCED | Roussel et al. 2021, Table 4 |
| Central vesicle current | 15 pA | SOURCED | Ali, Buss & Drapeau 2000 (13.7-18.3 pA) |
| Central join | 1 site, odds 0.2 | SOURCED (failure rate) | Menelaou, Kishore & McLean, preprint (80% failures) |
| Join refill | 43.1 ms, calcium-sped | SOURCED for muscle, THEORY for the cord | Wen et al. 2016; no central number found |
| Glycine fade | 7.6 ms | RECALLED (the log's research note, STUDIO-CHECK above step 130, gives it for embryonic motor neurons "J Neurophysiol 84:1726 era"; the paper was not pinned) | embryonic motor neuron values (log 130) |
| Muscle on / off | 4.6 / 4.3 ms | SOURCED + temperature correction | Dou et al. 2008 |
| Crossing-cell counts | 24 + 24 per hemisegment | SOURCED | Satou et al. 2020 |
| V2a link odds | type I 7/38, type II 40/71 | SOURCED | Menelaou 2022 (log 276) |
| Crossing hush strength | x4 | THEORY | no usable published value |
| V1 brake strength | x6 | THEORY | |
| Driver burst clock | a 0.08, c -45, d 40 | THEORY | benched on one cell (log 235) |
| Drivers' self-link refill | 25 ms | THEORY | log 311 |
| Hindbrain push | 0.06 | THEORY | log 298 |
| Hindbrain held link | strength 33, fade 15 ms, taper 10:1 head to tail | shape SOURCED (Severi et al. 2014), amount THEORY | log 281-287 |
| Hindbrain self-tiring recipe | a 0.004, c -50, d 1.2 | THEORY | benched on one cell (log 295) |
| Far-side hindbrain onset | 20 ms | THEORY | no measured value found (log 304) |
| Cord time step | 100 us | OURS, proven by a convergence rule | log 214-221 |

The full lead settings (seed 7) are in `game/DOOR/PASS/2026-11-28-fish-cord22-lead-settings/SR-settings.json`.

### 2.3 Pass rules, written before the runs
The answer key is larval fictive swimming (Masino & Fetcho 2005): beat 35.6 +/- 4.7 Hz, left-right phase 50.7% +/- 7%, head-to-tail delay 0.8 +/- 0.5 ms per segment. On Nov 25, before any code, the log set five rules at two standard deviations (STUDIO-CHECK 10):

- **S1** beat 26-45 Hz.
- **S2** left-right phase 0.36-0.64.
- **S3** head first, 0-1.8 ms per segment.
- **S4** silencing the fluid-contacting cells lowers the beat.
- **S5** the fish swims forward.

These rules were never moved. A turn is half a left-right cycle, so S1 means a turn of 11-19 ms (the log's own conversion, beat = 1000 / (2 x turn)).

From Nov 27 every change was run on 8 seeds (7, 3, 13, 1, 2, 5, 9, 11). A change was kept only if it held on most seeds, kept the wave head first (chained lag above +0.3 ms per old segment) and kept the phase in band, with the books tying. For bouts, the target is beat-and-glide in day-4 larvae: about 200 ms of swimming, then a glide about twice as long (Buss & Drapeau 2001).

### 2.4 Read-outs
- `check7.mjs`: autocorrelation, phase, head-to-tail delay, tail beat, head movement.
- `firemap.py`: each cell type's firing set beside the published firing.
- `turns.py`: time-weighted turn length and the head-to-tail lag. With `BOUTS=1` it counts only time inside swims.
- `boutread.py`: co-firing and phase inside swims only.
- `quiet297.py`: swim share and glides (a glide is 100 ms or more with fewer than 3 motor spikes per 10 ms bin).
- `hbrate.py`: hindbrain rates.

Co-firing is scaled so that 0 means clean turns and 1 means the sides fire as if independent. All read-outs were tested on fake spike trains with known answers at step 306.

### 2.5 How the runs were made
Runs are `node runany22.mjs NAME 'settings json'` from the fish folder. The sweep scripts are kept (`*.sh`; for example `self311.sh`, `ablate313-all.sh`). They wait for the Mac's load to fall below 6 and run at `nice 15`. A run is 1.5 s (nonstop builds) or 3 s (bouts builds) of simulated time, read over 0.5-1.5 s or 0.5-3.0 s.

Wall time fell from about 535 s to about 7 s per simulated second (section 3.6). An 8-seed bouts sweep takes roughly 15-30 minutes on this Mac. The folder holds 509 run folders and 436 checker outputs.

## 3. Results

### 3.1 The join, tested alone (Nov 25)
Run 1, with plain refill: J1 passed, J2 failed (0.126) and J3 failed (3.15). Adding calcium-sped refill (run 2) gave:
- **J1** steady within 5 pulses at 20, 50 and 100 Hz: PASS.
- **J2** 100 Hz steady/first 0.294, inside the band 0.17-0.68: PASS.
- **J3** 20/100 Hz steady ratio 2.15, against a rule of at most 1.5: FAIL.

All three outcomes were predicted. The join was not tuned further because its calcium numbers are borrowed from rat.

{{fig fish-join 1 | The join's steady/first response by pulse rate, without and with calcium-sped refill. J2 (100 Hz) passes with calcium; J3 (20 vs 100 Hz) still fails.}}

### 3.2 The first trial: a rhythm out of nowhere, twice too fast (runs 1-4, Nov 25)
**Run 1**, with warmed squid channels, gave no spikes after 0.1 s: heat block.

**Run 2**, with the zebrafish firing laws, produced a travelling, alternating rhythm and a forward swim on its own. The log had predicted a seizure-like storm. By the any-drive rules, S1, S2, S3 and S5 passed and S4 failed: silencing the fluid cells made the beat faster, 15 to 18.3 Hz. But no single drive passed everything. Where the sides alternate, motor bursts count about 80-90 Hz.

**Run 3**, with the measured join size and failure rate, went silent: each motor neuron heard too few drivers.

**Run 4**, with the measured cell counts:
- S2 passed (phase 0.40-0.47).
- S3 passed.
- S1 failed (69-93 Hz).
- S5 failed (the fish drifted backward).

{{fig fish-spinal-trial 0 | Motor burst rate against the steady drive, runs 2 and 4. The S1 band is 26-45 Hz.}}
{{fig fish-spinal-trial 1 | Left-right phase against drive, runs 2 and 4. The S2 band is 0.36-0.64.}}

### 3.3 No rhythm, then a rhythm in step (runs 5-32, Nov 25-26)
**Runs 5-16** added every measured part found: secondary motor neurons, electrical links at measured odds, crossing cells at measured counts, and glycine events at measured size and fade. No run reached the rhythm threshold (autocorrelation peak 0.2), except one thinned wiring (connection odds 0.1). That one gave a 66.7 Hz "rhythm" with both sides in step and every inhibitory cell silent. The cord fired nonstop.

{{fig fish-cord-no-rhythm 0 | Rhythm strength (autocorrelation peak of motor firing) by run. A rhythm counts at 0.2.}}

**Runs 17-32**, a 3 x 3 grid and a "valve" sweep strengthened the crossing hush (x3 to x12, THEORY) and tried a longer hush, tiring, rebound and a one-sided kick. A periodic rhythm appeared from run 17 on, sometimes inside the beat band (run 25: 35.7 Hz; run 26: 37 Hz). But the two sides fired together: phase near 0 or 0.71-0.95.

Only one grid point put the phase in band: 0.381, with the beat at 47.6 Hz, just above the band. At hush x12, one side was silenced for good. Run 32 found a bug: "tiring 4" set the value the cell already had, so runs 24-28 had tested no tiring at all.

{{fig fish-cord-in-step 0 | Left-right phase by run, runs 17-30 plus the grid point and the valve. In step means 0 or near 1; the pass band is 0.36-0.64.}}
{{fig fish-cord-in-step 1 | Beat by run for the same runs. The pass band is 26-45 Hz.}}

### 3.4 The lock, found from the books (Nov 26)
On one base, one side took over and never handed back. Knob sweeps did not move it:
- a gate on each side's own activity (it made a winner, not a hand-over);
- a fast-emptying hush;
- tiring on the crossing cells;
- a slow substance;
- a 20-cell hindbrain burst gate;
- three candidate slow clocks.

The books found the cause. The crossing cells fired about 50,000 spikes per side in 3 s (87% of all spikes). Their own persistent sodium current (gain 1.2, a THEORY value from run 14) made the hush tonic both ways. A tonic, even, mutual hush cannot hand over: the first side up stays up. The spike ledger tied to the spike file (111,166 and 115,673 spikes on the two audited runs).

An audit of the wiring found it identical on both sides: 222,912 hush links each way. Chloride proved to be a cliff, not a dial: -55 mV gave every bin on, -62 mV a silent cord. With the persistent sodium removed (`nap0`), the sides came back even.

A seed sweep showed that seed 7 had flattered the old base. On seeds 3 and 11, that base locked.

{{fig fish-cord-lock 0 | Share of 1 ms bins with each side active, run by run (Nov 26). The lock shows as one side near 1 and the other near 0.}}
{{fig fish-cord-lock 3 | Firing picture of run nap0 (persistent sodium off on the crossing cells): the sides even again.}}

### 3.5 Water, sodium and a pump (Nov 26-27): the right physics on the wrong clock
Chikin's idea that "the sodium is too pure" was built in full.
- **W1**, water plus pump: a real, steady brake. Motor firing fell 17-20% on all three seeds, but on a clock of about 34 s.
- **F1**, a shared outside fluid where potassium builds up: the first chemical hand-over with no timer. Right to left at about 2.6 s, the same on 3 of 3 seeds. That is about 100 times too slow.
- **X1**, a stronger drive onto the crossing cells (x5, THEORY): the hush worked for the first time. Both sides were active in 8.7% of bins against a chance level of 9.5%, but holds lasted 530-615 ms.
- **X2**, X1 plus the shared fluid: a runaway, as the risk note written before the run had said.

The lesson the log wrote down: everything water-borne lives on a clock of seconds, so the fast hand-over must come from synapses and cell currents.

{{fig fish-cord-water 0 | F1 seed 7: potassium outside the cells, each side. The busy side climbs first; the hand-over comes at about 2.6 s.}}

### 3.6 First clean turn-taking (Nov 27)
A blueprint check ticked every part on published larval cord maps against the code (`BLUEPRINT-CHECK.md`). Two temporary test wires, never kept, located the missing reset at the same-side V1 brake.

The real part was then built: type II V2a make chemical joins onto V1. B1 used electrical joins and failed, because they conduct both ways. B2-B4 powered V1, but V1 fired through the whole turn.

**B5** gave the type I drivers a burst clock from the cell model's own bursting rule, benched on one cell first. It produced the **first clean alternation**: phase 0.46, 0.46 and 0.41 on seeds 7, 3 and 11, in band for the first time. But the tail beat was only 3.5-4.5 Hz, with turns of about 100 ms.

B6-B13 changed one thing each on B5:
- B6-B9 (a faster clock, half the hush, a faster rebound, tiring driver links) shortened nothing, and three of them pushed the phase out.
- B10-B12b added three fast-turn pieces, a reliable brake output and a strong fast rebound. Turns did not shorten, and B12 and B12b went dark: a strong rebound also pulls every small push back to rest.
- B13 set the crossing-input refill to the measured 43.1 ms. Phase 0.58, 0.38 and 0.40: kept as the base.

A held hindbrain link (H1) gave a small gain. A 5 ms hindbrain onset offset (H2) changed nothing.

{{fig fish-cord-alternation 0 | Left-right phase in the B runs (firemap). B5 and B13 hold the band on three seeds.}}
{{fig fish-cord-alternation 1 | Firing map of B5, seed 7: the first clean alternation.}}

### 3.7 Making it fast enough to run (Nov 27)
Profiling showed the whole simulation moved in 1 us steps, and the sodium pump's formula ran for every cell at every step. A step test was written first: at a larger step the cord must give the same turns, phase, beat and books as at 1 us, within seed-to-seed spread.

The cord passed at 10 and 25 us, then 50 and 100 us. The test also found that the original body was not converged even at 1 us. It was replaced by a solver of all joints together (`body3`).

Slow chemistry moved to a 1 ms clock, and the join's calcium average was put in closed form. With the closed form, one seed's phase drifted out of band (2 of 3 within). A live mode that skips the recording writer gives spike-for-spike identical results. One second of swimming went from 535.3 s to 6.7 s of Mac time (seed 7): still slower than real time.

{{fig fish-cord-speed 0 | Wall-clock seconds per simulated second, seed 7, at each speed-up step. Real time is 1.}}

### 3.8 Shorter turns, and the wave-versus-speed trade (Nov 27-28)
On the W08 base (a hindbrain timing wave along the cord and a 17 degree bend stop), turns lasted about 120-150 ms.
- **CK**, a faster driver recovery clock: turns about 45% shorter on 8 seeds, tail 4.0 to 7.0 Hz.
- **V1B**, brake x2: about 18% shorter again, on all 8.
- **HU**, half the crossing hush: a stronger head-first wave. Kept.

Faster settings broke the wave. At brake x3 and x4 the head-first wave was gone, and at x2.5 it frayed. Faster driver clocks on HU flattened it (0, 3 and 3 seeds of 8 head first). Every lever stalled near 9-11 Hz.

{{fig fish-cord-turns 0 | Body tail beat by build (median of 8 seeds). Kept: CK, V1B, HU. Real routine swims run at 20 Hz and up.}}

### 3.9 The part-speed audit and the full body (Nov 28)
Chikin: "stop the knob sweeps". A read-only probe recorded two cells of every type every 0.1 ms in a live run. Its spikes are byte-identical to the run without it.

The audit (`PART-SPEED-AUDIT.md`) named the beat setter: the drivers' long burst (5-8 spikes) plus a 25 ms recovery. Measured larval type I V2a fire tonically at 10-250 Hz (Menelaou & McLean 2019). Secondary motor neurons were almost silent (1-2 Hz), and the muscle reached only 0.06 of full activation.

Steps from here:
- **RC**, measured V2a recipes: broke turn-taking (the cord ran on).
- **FB**, the full body at the real segment count (40 segments: 10 head plus 30 cord, 6,680 cells): turns 57.07 to 47.44 ms (mean of 8), head-first wave on 8 of 8, swims about 3 times further. Most of the gain proved to be extra input per cell (FS, per-link scaling, lost it).
- **OD**, measured V2a link odds: same speed, tighter wave. Kept.
- **INa**, crossing hush at the bare glycine quantum: 42.02 ms, wave flat. **INb**, brake at the bare quantum: 83.17 ms. Both rejected.
- **Hindbrain taper**, a held link stronger at the head (shape measured, amount THEORY): turns 46.87 to 39.38 ms with the wave kept.
- **HD06 / HD12**, hindbrain push x2 / x4: 32.23 and 28.91 ms, phase and wave kept, the gain shrinking.
- **MX**, half the hindbrain cells driving both sides evenly (anatomically truer): 30.5 ms, nonstop swimming.

{{fig fish-cord-parts 0 | Swim beat by build, computed from the mean turn (beat = 1000 / (2 x turn)). Every bar is a nonstop build; the reference line is the real larva's 35.6 Hz.}}
{{fig fish-cord-parts 2 | Hindbrain push against turn length (mean of 8 seeds).}}

### 3.10 Bouts from cells that tire (Nov 28)
MX swam nonstop. Real larvae swim in bouts.
- **HR**, self-tiring hindbrain cells (a recipe benched on one cell first): swim stretches of 150-290 ms, but the gaps between them were mostly under 100 ms, and turns slowed to 41.5 ms. Rejected.
- **BG**, the same with a lower push (0.06) and a short held-link fade (15 ms): **real bouts on 8 of 8 seeds, long glides on 7 of 8.** Swim share 0.24-0.56, swim stretches 100-200 ms, glides of 490-620 ms. This is the first beat-and-glide made only from the fish's own parts, with no timer. Chikin chose this bouts build as the lead (D-20261128-08).

A bout-aware read-out then showed that inside a bout the sides overlapped heavily on 6 of 8 seeds. The overlap was highest in each bout's first 40 ms on all 8. A 5 ms far-side hindbrain onset (OF) did not fix it. A 20 ms onset (**BG20**) did: co-firing in swim fell to 0.00-0.13 on 6 of 8 seeds, and the phase in swim came to 0.42-0.50 on all 8.

{{fig fish-bouts 3 | Share of time swimming, per seed, for BG, OF and BG20. The rest of the time is glides.}}
{{fig fish-bouts 4 | Sides firing together inside swims, per seed: 5 ms against 20 ms far-side onset (run-time read-out).}}

### 3.11 Testing the rulers (step 306)
Before speeding the beat, Chikin asked to "test our read-outs on fake spike trains with known answers". A new generic tool (`fakespikes.py`) writes fake runs in the simulation's own format with a known beat, phase, wave and bouts. On 9 fakes it caught three flaws:
1. `boutread.py` gave no phase for sides in step.
2. `turns.py BOUTS=1` made false short turns from single silent 5 ms bins.
3. The head-to-tail lag could flip sign on a slow wave with no warning.

All three were fixed and re-checked. A first fix for flaw 2 was wrong the other way and was dropped. One known limit stays: on pure noise the tools still report a beat and a phase, so a phase is now read only when its interquartile spread is narrow.

The real bouts runs were re-read with the fixed tools. BG20's in-swim turn moved from 49.7 to 53.3 ms. Its in-swim co-firing became 0.00-0.88: two seeds, s2 and s3, are not clean. Three of its lags are no longer trusted. The head-first call stands (chain lag above 0 on 16 of 16 sides). No file of read-versus-truth numbers was kept, so this step has no chart. The fakes can be rebuilt with `fakespikes.py`.

### 3.12 What sets the beat (steps 307-313)
- **307, BC** (a faster driver clock on BG20): mean in-swim turn 51.45 ms against a prediction of 40-48. FAIL: shorter on 5 of 8 seeds by about 2 ms, within seed noise. The wave survived (15 of 16 sides head first), and the shorter bursts cleared most of the mid-bout overlap. Kept by the letter of the rule; the log says plainly that it is not a beat fix.
- **309**, a live probe on BC (seed 7, segment 14): no part's own memory lasts a half turn. The held hindbrain current carries 43-52 ms of memory, but it is the same whichever side leads, and near 0 in glides: a swim-on push, not a turn-setter. The ~50 ms comes from the hand-over between the sides.
- **310, RF** (crossing cells' input refill 43.1 to 20 ms): mean 48.8 ms, shorter on 4 seeds and longer on 4. In the loop, but not the clock. Rejected.
- **311, SR** (drivers' self-link refill 60 to 25 ms): **mean 47.83 ms (about 10.5 Hz), shorter on 7 of 8.** Phase 0.44-0.51 on 8 of 8 with narrow spreads, co-firing at most 0.30 on 8 of 8, glides of 300 ms or more on 8 of 8. Kept: **SR is the lead build.**
- **312, HS** (hindbrain push x2): 42.21 ms, but long glides survived on only 1 of 8 seeds. Rejected: the beat and the bouts share one knob.
- **313** (take one bouts piece out of SR at a time; read below):
  - **X1**, without the self-tiring hindbrain recipe: **31.1 ms** (29.8-33.0), shorter on 8 of 8, but swim share 1.00 and no glides on any seed.
  - **X2**, hold fade 15 to 50 ms: 47.41 ms, mixed.
  - **X3**, without the 20 ms onset offset: 52.71 ms, longer on 6 of 8, with more co-firing.
  - **X0**, all bouts pieces out: 27.32 ms, nonstop.

The log's reading (THEORY): while a bout runs, the tiring hindbrain push sags, and the cord turns slower under it. The piece that makes bouts is the piece that slows the beat. The next step written in the log is a bout gate that is fully on while swimming, then stops.

{{fig fish-beat-313 0 | In-swim turn by build, steps 308-313 (mean of 8 seeds). HS, X1 and X0 swim with no glides. The reference line is 19 ms, the longest real turn (26 Hz).}}
{{fig fish-beat-313 1 | Turn per seed for the lead build SR, double push (HS), no self-tiring recipe (X1) and all bouts pieces out (X0).}}
{{fig fish-beat-313 2 | Share of time swimming per seed for the same four builds. 1 means no glides at all.}}

### 3.13 What the lead build looks like
The pictures below are drawn only from SR seed 5's saved spike file and body frames, with nothing animated by hand (`spineraster.py`, `render_bout.py`). In the firing pictures, each dot is one spike, the head is at the top, blue is the left side and orange the right.

Inside a bout, the stripes alternate in colour and each slants from head to tail: the turn-taking and the head-first wave. Over 1.5 s, the grey hindbrain cells fire in short clumps, the cord swims under each clump, and then everything goes quiet: the glide.

The body is a top view of the model's midline with its width profile, not the glass-fry look.

{{fig fish-beat-313 3 | SR seed 5, 1.99-2.29 s: one bout's spinal firing. Hindbrain push (top), motor neurons and V2a drivers, head at the top of each panel.}}
{{fig fish-beat-313 4 | SR seed 5, 1.40-2.90 s: bouts and glides. The hindbrain fires in clumps; the cord swims under each and falls silent between.}}
{{fig fish-beat-313 5 | The body through the same bout (top view, head to the right, 1 mm scale bar): rest, the bend building from the head, then the glide.}}
{{fig fish-beat-313 6 | The same bout as a clip, 12.5 times slower than real time.}}

### 3.14 The whole arc
{{fig fish-cord-overview 0 | Body tail beat of every cord run by date, from the standard checker. Bouts builds include glide time, so their whole-window tail beat reads low.}}

## 4. Checked against the answer key

| Measure | Answer key | Lead build SR (step 311) | Verdict |
|---|---|---|---|
| S2 left-right phase | 0.507 +/- 0.07; band 0.36-0.64 (Masino & Fetcho 2005) | 0.44-0.51 in swim, 8 of 8 seeds, narrow spread | PASS |
| S3 head first | 0-1.8 ms per segment, mean 0.8 (Masino & Fetcho 2005) | chained lag +0.20 to +0.95 ms per old segment (`self311.out`), above +0.3 on 15 of 16 sides; that is about 0.10-0.48 ms per real segment (one old segment = two real ones; our conversion) | PASS on sign and band; the delay sits below the real mean |
| S1 beat | 26-45 Hz, so a turn of 11-19 ms | turn 47.83 ms, about 10.5 Hz (nonstop best: X0 27.32 ms, 18.3 Hz) | FAIL, about 2.5-4x too slow |
| Bouts | about 200 ms of swimming, glides about twice as long (Buss & Drapeau 2001) | BG: stretches 100-200 ms, glides 490-620 ms; SR: glides of 300 ms or more on 8 of 8 | PASS in shape (no tolerance was written) |
| S4 fluid cells | silencing them lowers the beat | run 2: the beat rose, 15 to 18.3 Hz | FAIL (not retested on later builds) |
| S5 swims forward | it moves forward | run 2: 4.4-4.8 mm in 0.3 s; full body FB: 14-20 mm in 1 s on 6 of 8 seeds; two seeds curve hard | PASS, with curving seeds |
| Join J1-J3 | Wen et al. 2016 | J1 PASS, J2 PASS (0.294), J3 FAIL (2.15 vs 1.5) | PARTIAL |
| Chemistry | rodent outside K+ about 6 mM in locomotion; tadpole pump recovery about 1 min | ours 6-7 mM on the busy side; pump clock about 34 s from physics | Order of magnitude right (answer key only, never fed in) |
| Books | must tie | tie on every run read (8 of 8 per step; 32 of 32 in step 313) | PASS |

The S1 miss is the main result. The answer key was never moved to meet the model.

## 5. Trial and error
Each step's prediction was written before the run. Many were wrong, and the log says so. These lessons are the ones a later builder would most need.

- **Bench one cell before the network.** Warmed squid channels heat-block at 28 C (run 1). Every later recipe was benched on one cell first (`onecell.mjs`, `hbbench.mjs`).
- **Cell counts matter as much as join size.** Run 3, with measured joins and too few cells, was silent.
- **A rhythm is not a swim.** Run 9 and runs 17-30 hit the beat band with both sides in step. The phase has to be read with the beat, and the sweep's stop rule was changed to need both.
- **A parameter sweep cannot find a cause; an audit can.** The lock survived every knob. The books (87% of spikes in the crossing cells) found it.
- **Check that a change changed something.** "Tiring 4" set the value the cell already had, so six runs tested nothing. The runner now prints an adaptation check. A unit slip (a refill of 200 s instead of 200 ms) was also found in the record.
- **One seed is a draw.** Seed 7 hid a lock that seeds 3 and 11 showed. From Nov 27, everything ran on 8 seeds.
- **Know which way a part conducts.** Electrical joins onto the brake pushed current back into the drivers (B1).
- **A part meant to restart a side can also stop it starting.** A strong fast rebound darkened the cord (B12, B12b).
- **The right physics can be on the wrong clock.** Water, pump and potassium work on seconds, so they cannot shape a beat of tens of hertz.
- **A speed test can find an accuracy bug.** The original body was not converged at 1 us.
- **Speed bought by losing the wave is not a swim.** Brake x3 and x4 and fast driver clocks were rejected.
- **Build the real anatomy before tuning.** The full body gave the speed of the fastest clock run without losing the wave. Its gain was then checked for its real cause: extra input per cell.
- **Find where a problem sits before fixing it.** The overlap inside bouts sat in the first 40 ms, which pointed to the onset offset.
- **Test the ruler on cases you know.** Three read-out flaws had shaped earlier numbers.
- **A part's effect depends on what else is slow.** The same driver-clock change cut 10 ms on HU and 2 ms on BG20.
- **The guess can be wrong in a useful way.** Step 313 predicted that the hold fade slowed the beat most. It did nearly nothing; the tiring recipe was nearly all of it.

## 6. Limits
- **No map.** The cord is "tried, not mapped": cell types, directions and counts from papers, but which cell connects to which is drawn at the published odds, not taken from a connectome. The brain map was never wired (it needs a sign-in).
- **Many strengths are THEORY:** the crossing hush (x4), brake (x6), driver clock, self-link refill, hindbrain push, held-link amount and taper, the self-tiring recipe and the 20 ms onset offset. Each is labelled in the log. Several were swept, so they behave more like fits than tests.
- **Borrowed numbers.** The 43.1 ms refill is a nerve-to-muscle number reused on every central join. The calcium refill numbers are from rat.
- **Gaps.** The secondary motor neurons are nearly silent, the muscle reaches only 0.06 of full activation, and type II V2a fire far below their measured rates (audit). Rebound heat is not in the books.
- **The beat fails** by about 2.5-4x inside bouts and about 1.5-2.5x even nonstop. Nothing here shows the cord can reach 26-45 Hz.
- **S4 failed** on the only build it was run on, and was not rerun later.
- **The water.** The cord drives the first build's body with simple textbook water, in a flat 2D layer.
- **The read-outs.** They were checked on fakes, but on pure noise they still report a beat, and only the phase spread guard flags it. `firemap`'s own lag still aliases.
- **Wall times** carry load noise from other work on the shared Mac (load 3-15).
- **The work is still running.** What would change the verdict: a bout gate that keeps the full push while swimming and reaches about 30 ms turns with glides; or turns of 11-19 ms on most seeds with phase, wave and books held.

## 7. Files and data
- **Lab log** (every step, prediction and result): `game/experiments/aquarium-fish/STUDIO-CHECK.md`, steps 1-313.
- **Cord and runners:** `cord22.mjs`, `runany22.mjs`, `join.mjs`, `body3.mjs` (body from `game/experiments/zebrafish-larva/fish.mjs`).
- **Read-outs:** `check7.mjs`, `firemap.py`, `turns.py`, `boutread.py`, `quiet297.py`, `hbrate.py`, `books.mjs`, `fakespikes.py`, `spineraster.py`.
- **Audits:** `PART-SPEED-AUDIT.md`, `BLUEPRINT-CHECK.md`.
- **Read-out logs:** `beat307.out`, `refill310.out`, `self311.out`, `drive312.out`, `probe309.out`. Step 313's sweep log (`ablate313.out`) holds no read-outs. The X0-X3 and OF20 runs were therefore re-read with the same tools (read-only) by `extract/fish.py` and cached in `game/experiments/lab-notebook/extract/fish-kept/read313.json`. The means match the log to the last digit.
- **Folder-name reuse:** the X1 and X2 run folders were reused on Nov 28 by step 313. The Nov 26-27 X1/X2 numbers come from `burst.tsv` and their check files.
- **Lead settings:** `game/DOOR/PASS/2026-11-28-fish-cord22-lead-settings/SR-settings.json`. Run with `node runany22.mjs NAME "$(cat SR-settings.json | tr -d '\n ')"` from `aquarium-fish/`.
- **Rerun one step:** for example `P=X1 EDIT="c.pop('hbRecipe')" ./ablate313.sh`, then `BOUTS=1 python3 turns.py X1-s7 0.5 3.0` and `python3 quiet297.py X1-s7 0.5 3.0`.
- **On the site:** every figure is drawn from `../notebook.json`. Entries: `fish-cord-overview`, `fish-join`, `fish-spinal-trial`, `fish-cord-no-rhythm`, `fish-cord-in-step`, `fish-cord-lock`, `fish-cord-water`, `fish-cord-alternation`, `fish-cord-turns`, `fish-cord-speed`, `fish-cord-parts`, `fish-bouts`, `fish-readouts`, `fish-beat-307`, `fish-beat-313`.

## References
- Masino MA, Fetcho JR (2005). Fictive swimming motor patterns in wild type and mutant larval zebrafish. *J Neurophysiol* 93:3177-3188. doi:10.1152/jn.01248.2004
- Buss RR, Drapeau P (2001). Synaptic drive to motoneurons during fictive swimming in the developing zebrafish. *J Neurophysiol* 86:197-210. doi:10.1152/jn.2001.86.1.197
- Roussel Y, Gaudreau SF, Kacer ER, Sengupta M, Bui TV (2021). Modeling spinal locomotor circuits for movements in developing zebrafish. *eLife* 10:e67453. doi:10.7554/eLife.67453
- Wen H, McGinley MJ, Mandel G, Brehm P (2016). Nonequivalent release sites govern synaptic depression. *PNAS* 113:E378-E386. doi:10.1073/pnas.1523671113, PMC4725501
- Dittman JS, Kreitzer AC, Regehr WG (2000). Interplay between facilitation, depression, and residual calcium at three presynaptic terminals. *J Neurosci* 20:1374-1385. doi:10.1523/JNEUROSCI.20-04-01374.2000
- Ali DW, Buss RR, Drapeau P (2000). Properties of miniature glutamatergic EPSCs in neurons of the locomotor regions of the developing zebrafish. *J Neurophysiol* 83:181-191. doi:10.1152/jn.2000.83.1.181
- Menelaou E, Kishore S, McLean DL (2019). Distinct spinal V2a and V0d microcircuits distribute locomotor control in larval zebrafish. Preprint, *bioRxiv*. doi:10.1101/559799 (the run uses it for central connection failure rates).
- Menelaou E, McLean DL (2019). Hierarchical control of locomotion by distinct types of spinal V2a interneurons in zebrafish. *Nat Commun* 10:4197. doi:10.1038/s41467-019-12240-3
- Menelaou E, McLean DL (2012). A gradient in endogenous rhythmicity and oscillatory drive matches recruitment order in an axial motor pool. *J Neurosci* 32:10925-10939. doi:10.1523/JNEUROSCI.1809-12.2012
- Menelaou E, Kishore S, McLean DL (2022). Mixed synapses reconcile violations of the size principle in zebrafish spinal cord. *eLife* 11:e64063. doi:10.7554/eLife.64063
- Agha MA, Kishore S, McLean DL (2024). Cell-type-specific origins of locomotor rhythmicity at different speeds in larval zebrafish. *eLife* 13:RP94349. doi:10.7554/eLife.94349
- Satou C, Sugioka T, Uemura Y et al. (2020). Functional diversity of glycinergic commissural inhibitory neurons in larval zebrafish. *Cell Reports* 30:3036-3050. doi:10.1016/j.celrep.2020.02.015
- Sengupta M, Daliparthi V, Roussel Y, Bui TV, Bagnall MW (2021). Spinal V1 neurons inhibit motor targets locally and sensory targets distally. *Curr Biol* 31:3820-3833. doi:10.1016/j.cub.2021.06.053, PMC8440420
- Dou Y, Andersson-Lendahl M, Arner A (2008). Structure and function of skeletal muscle in zebrafish early larvae. *J Gen Physiol* 131:445-453. doi:10.1085/jgp.200809982
- Petkova M et al. (2025). A connectomic resource for neural cataloguing and circuit dissection of the larval zebrafish brain (the Fish1 map). Preprint, *bioRxiv*. doi:10.1101/2025.06.10.658982
- Severi KE, Portugues R, Marques JC, O'Malley DM et al. (2014). Neural control and modulation of swimming speed in the larval zebrafish. *Neuron* 83:692-707. doi:10.1016/j.neuron.2014.06.032 (the hindbrain link's head-to-tail shape).

Titles, authors and DOIs were checked against Crossref, OpenAlex and PubMed Central on Nov 28 (the lab notebook's source check).

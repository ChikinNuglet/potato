---
title: A larval zebrafish eye built from optics and retina: it sees a swimming paramecium at 1 mm after six rounds, but not at 2-3 mm, and cannot yet say where
date: 2026-11-26
status: PARTIAL
entries: fish-eye
---
# A larval zebrafish eye built from optics and retina: it sees a swimming paramecium at 1 mm after six rounds, but not at 2-3 mm, and cannot yet say where
*Studio 56, ChikinNuglet. Written by Claude (The Half Turn) from the runs' own files, 2026-11-28.*

## Abstract
We built a larval zebrafish eye from its measured optics and retina:
- a traced, graded-index lens;
- a cone mosaic with measured counts;
- bipolar, amacrine and spiking ganglion cells;
- wiring grown by the studio's own material, with no learning rule added.

We then asked one question: can a read-out of the ganglion cells tell a real swimming paramecium from empty water, and at what distance? The score is the area under the ROC curve (AUC; 0.5 = chance) over 16 prey trials and 16 interleaved empty trials. The pass rule, written before round 3, is AUC >= 0.9 at 1 mm.

Rounds 3 and 5 were blind at 1 mm (AUC 0.50-0.58, inside the chance band). Round 4's quieter ganglion cells saw the prey only up close (0.94 at 0.3-0.5 mm). Round 6 raised the strike-zone UV cones' output gain to the measured ratio (x20) and passed for the first time: AUC 0.93 at 1 mm, with both real cues (motion and UV brightness) mattering. It is still blind at 2-3 mm, places the prey about 14 degrees off, and only one seed was run per round.

## 1. Question
ChikinNuglet asked for a fish that "hunts from what it actually sees": no rule saying "prey is visible within 163 degrees and 3 degrees of size", but an eye that has to see.

The question: **built from the real optics and retina of a larval zebrafish, with its wiring grown rather than drawn, can the eye tell a swimming paramecium from empty water at the distances a real larva hunts at?** Real larvae detect prey that lights two or three UV cones at about 1 mm (Yoshimatsu et al. 2020). This eye is what the hunt (see the larva-build report) should eventually see through.

## 2. Method
All files are in `game/experiments/aquarium-eye/`. Each round's rules and predictions were written first in its `STUDIO-CHECK.md` section, and every failure is kept. A fingerprint tool (`fingerprint.mjs`) proves the older eyes are bit-identical after each new round is added.

### 2.1 What was built

| Piece | Research (SOURCES.md) | Theory / choice / fitted (said) |
|---|---|---|
| Lens (`lens.mjs`) | radius 50.7 um, retina 139.2 um (Haug et al. 2010); graded index 1.39 at the rim | parabolic profile; core index FITTED 1.5126 (least blur); from round 2, multifocal (fish lenses serve several cones at once) |
| Light (`light.mjs`) | opsin templates; dissolved organic matter absorption law; tissue scattering | pond depth and particles: CHOICE |
| Cone mosaic (`retina.mjs`) | UV 1,622, blue 1,430 per eye; ganglion 4,985, amacrine 3,870; UV 3x denser in the strike zone (Yoshimatsu 2020, Zhou et al. 2020) | red = green = 2 x UV (adult ratio, CHOICE) |
| Cells | ON bipolars sign-inverting, OFF sign-keeping; NMDA magnesium block | time constants and reaches: ESTIMATE |
| Growth (`grow.mjs`) | retinal waves (measured speed and reach) | the calcium "record" and the binding of conserved join material: THEORY. No weight equation is written; joins change only because material binds and unbinds |
| Paramecium (round 3, `paramecium.mjs`) | 200 um long, left-handed helix, avoiding reaction | pitch, radius and speed (1 mm/s +/- 30%): CHOICE |
| Read-out (`r3.mjs`) | none | each cell's z-score against its own empty-water baseline, summed within 5 degrees, maximum over the field |

### 2.2 Pass rules (written before round 3, unchanged since)
- **R3-P1:** detect the prey at 1 mm, AUC >= 0.9.
- **R3-P2:** detection falls with distance and stays >= 0.75 at 3 mm.
- **R3-P3:** the prey is placed within 5 degrees in at least 70% of detections.
- **R3-P4:** motion and UV both matter. A frozen prey and a grey prey (no UV brightness) each score at least 0.1 below the full one.
- **R3-P5, R5-SMALL:** single responding cells, mostly in the strike zone.
- **R3-P6:** binocular detection and distance at 0.5 mm.
- **R3-P7:** an approaching prey gives a growing response.

With 16 against 16 trials, the chance band is about 0.3-0.7. A detection inside it is not counted. Prey and empty trials are interleaved: round 3 found that running all empty trials first created a fake detection at 3 mm (AUC 0.8), which vanished once interleaved.

### 2.3 How each round was run
- **Growth:** `dev.mjs` grows the wiring under retinal waves, then light (about 15 minutes).
- **Detection test:** `r3.mjs` (20-33 minutes).
- **Noiseless trace:** `r5diag.mjs` follows the signal layer by layer.
- **Seeds:** one (seed 1) per round.

## 3. Results

### 3.1 Rounds 1-2: the optics work; the grown wiring does not sort ON from OFF (Nov 25)
**Round 1** got the optics right but not the wiring.
- The studio lens focused within 10% (127.1 against 139.2 um).
- A paramecium 1 mm away lit a median of 3 UV cones (real: two or three).
- In a sunlit pond the prey is UV-bright and red-dark, from water physics alone.
- But the UV cone's field was 2.56 degrees against a real 0.76, because a single lens with dispersion focuses UV in front of the retina.
- The grown wiring stayed mixed (wiring polarity 0.148 to 0.150), so ganglion cells answered big flashes and bars but not prey-sized dots.

**Round 2** explained why. The activity record's loop gain is 0.0145, and it needs to exceed 1, so ON and OFF can never separate by activity alone. A 3-hour light run stayed flat (0.1500 to 0.1507). Real retinas keep ON and OFF apart by layers and molecular matching (Mumm et al. 2006), so that structure was built. A multifocal lens halved the UV blur (2.56 to 1.51 degrees), still failing.

{{fig fish-eye 1 | The traced lens: rays through the graded-index larval lens onto the retina.}}
{{fig fish-eye 3 | Round 1's grown eye beside real larval recordings: ON fraction 0.362 (real 0.54-0.66), UV cone field 2.56 degrees (real 0.76), UV cones lit by a paramecium at 1 mm: 3 (real 2-3).}}

### 3.2 Round 3: a real swimming paramecium, and the eye is blind (Nov 25)
A swimming paramecium was built, seen by each eye as a blurred ellipse that grows, shrinks and turns. Both the round-2 eye and a new round-3 eye scored at chance at every distance (AUC 0.27-0.71), placed the prey 45-70 degrees wrong, and had no single responding cell.

A noiseless trace found where the signal dies:
- the prey changes the UV cones by 31%;
- the best bipolar's release swings only 4%;
- no ganglion cell changes by even 3 spikes.

Two bugs were found on the way. The hunt adapter mirrored the right eye's prey to the left, and the amacrine reach was 15 um in code against 30 um in the log.

{{fig fish-eye 2 | The paramecium as the retina sees it: a blurred ellipse per cone type.}}
{{fig fish-eye 4 | Round 3: AUC by distance (left) and by cue at 1 mm (right), round-2 and round-3 eyes. Everything sits inside the chance band.}}

### 3.3 Round 4: quiet ganglion cells (Nov 26)
Real larval ganglion cells are mostly silent at rest (Emran et al. 2007), while ours ticked a steady 5 Hz (a round-1 choice). At 1 Hz and 0.25 Hz resting rates the eye saw the prey up close: AUC 0.92-0.97 at 0.3-0.5 mm. The answering cells sat on the prey's path (31 of 33 within 10 degrees). At 1 mm it was still at chance (0.47-0.52).

A second, regrown run did not test what it said: its calibration hit the top of its search range. It is kept and marked invalid, and not charted.

### 3.4 Round 5: real cone-to-bipolar wiring (Nov 26)
Each bipolar took one real recorded bipolar terminal's cone weights from the same region of the eye (Bartel et al. 2021, CC0 data).
- **The sign check:** 704 of 704 signs matched the paper, after the sign was first read backwards and caught by the paper's own ON/OFF layers.
- **The UV share:** the strike zone's UV share matched the data (0.126 against 0.14).
- **A choice overturned:** round 3's "UV-dominated" strike-zone bipolars were wrong. The real median UV weight is 14%.
- **The verdict:** still blind at 1 mm (AUC 0.496). Each bipolar listens to about 20 cones, mostly red, so 2-3 lit UV cones barely move it (largest swing 0.013).

### 3.5 Round 6: the UV cone's own gain (Nov 26)
Real strike-zone UV cones are about 20 times more responsive than ventral ones and about 2 times more than dorsal ones (Yoshimatsu et al. 2020, measured at synaptic calcium). Ours adapted that gain away. One dial was added: the strike-zone UV cones' output gain. Putting the gain at the cone's output is THEORY. A quick noiseless trace came first:
- **x2** (the dorsal ratio): largest bipolar swing 0.025, none over 0.05.
- **x20:** largest 0.183, with 62 bipolars over 0.05 across many real clusters.

By the rule written first, only x20 got the full run:
- **1 mm:** AUC 0.930 (**R3-P1 PASS**, first time; predicted 0.6-0.8).
- **By distance:** 0.3 / 0.5 / 1 / 2 / 3 mm gave 0.930 / 0.926 / 0.930 / 0.527 / 0.449.
- **Cues at 1 mm:** a frozen prey 0.566 and a grey prey 0.766, both more than 0.1 below the full prey (**R3-P4 PASS**: motion and UV both matter, as in real larvae).
- **Lateral control:** 0.594 (chance). It is the strike zone that sees.
- **Placement:** median error 13.6 degrees, none within 5.
- **Single cells:** none exceeds z = 3 alone. The seeing is spread over many cells.

{{fig fish-eye 0 | Can the eye tell prey from empty water? AUC by distance for each round. Rule: >= 0.9 at 1 mm; the chance band is about 0.3-0.7.}}

## 4. Checked against the answer key

| Measure | Answer key | Result | Verdict |
|---|---|---|---|
| Lens focus | retina at 139.2 um (Haug 2010), within 10% | 127.1 um (round 1); 149.2 um paraxial (round 2) | PASS |
| UV cones lit by a paramecium at 1 mm | 2-3 (Yoshimatsu 2020) | median 3 | PASS |
| UV cone field | 0.76 degrees (Yoshimatsu 2020) | 2.56 (round 1), 1.51 (round 2) | FAIL |
| Acuity of the mosaic | 0.24 cycles per degree (Haug 2010) | 0.32 | FAIL (just) |
| ON share of ganglion cells | 0.54-0.66 (Zhou 2020) | 0.36 (round 1); 0.89 ON / 0.11 OFF (rounds 5-6; OFF matches the real 11%) | mixed |
| Bipolar signs and UV share | Bartel 2021 data | 704 of 704; 0.126 against 0.14 | PASS (an input check) |
| Detection at 1 mm | AUC >= 0.9 (our rule; real larvae detect at this range) | 0.930 (round 6) | PASS |
| Detection at 3 mm | AUC >= 0.75 | 0.449 | FAIL |
| Motion and UV both matter | real larvae use both (Semmelhack 2014; Yoshimatsu 2020) | frozen 0.566, grey 0.766 against full 0.930 | PASS |
| Placement within 5 degrees | at least 70% | 0 of 12 detections | FAIL |
| Binocular, 0.5 mm | both eyes >= 0.8 | 0.62 / 0.49 | FAIL |

## 5. Trial and error
- **Test the optics against measured numbers before trusting anything downstream** (round 1).
- **Some structure must be built; it will not grow out of activity.** The record's loop gain is too low to sort ON from OFF (round 2), and real retinas use layers.
- **Interleave the conditions.** Time drift made a fake detection when empty trials ran first (round 3).
- **Write what a run will test before it runs.** Round 4's regrown run did not test what it claimed, and is kept as invalid.
- **Read signs from the paper's own structure.** Round 5 read the data's sign backwards; the ON/OFF layers caught it.
- **The right wiring can still drown a small signal** (round 5).
- **One measured dial at a time, with a control.** x2 moved nothing, so x20's pass is not luck (round 6).

## 6. Limits
- **One seed per round, 16 against 16 trials.** Enough to see "blind" or "sees"; not enough for small effects.
- **The read-out is a population sum** written for this test. It is not a tectum. Nothing reads the eye's pattern into a place yet.
- **The gain is placed by THEORY.** Its size is measured at calcium, and "release accentuates" is unquantified.
- **Many choices remain:** red and green cone counts, cell time constants and reaches, pond optics, and photon numbers (larval value not found).
- **Still failing:** blind beyond about 1 mm, no binocular distance, and the UV field 2x too wide.
- **Not yet wired to the fish's hunt.**

## 7. Files and data
- **Notes and sources:** `game/experiments/aquarium-eye/` (`DONE.md`, `STUDIO-CHECK.md` sections 5-12, `SOURCES.md`).
- **Code:** `eye.mjs`, `lens.mjs`, `retina.mjs`, `grow.mjs`, `paramecium.mjs`, `r3.mjs`, `r5diag.mjs`, `fingerprint.mjs`.
- **Results:** `r3-s1-v2.json`, `-v3.json`, `-v3-hz0.25.json`, `-v5-hz0.25.json`, `-v6g20-hz0.25.json`.
- **Rerun round 6:** `EYE_V6=1 EYE_UVGAIN=20 EYE_LENS=2 nice -n 10 node dev.mjs 1 200 1200 '' -v6g20`, then `EYE_HZ=0.25 EYE_V6=1 EYE_UVGAIN=20 EYE_LENS=2 nice -n 10 node r3.mjs 1 -v6g20`.
- **Bartel data:** only `bartel2021/MetaDataAndWeights.csv` (CC0) was taken from the Dryad set.
- **On the site:** `../notebook.json`, entry `fish-eye`.

## References
- Haug MF, Biehlmaier O, Mueller KP, Neuhauss SCF (2010). Visual acuity in larval zebrafish: behavior and histology. *Front Zool* 7:8.
- Yoshimatsu T, Schroeder C, Nevala NE, Berens P, Baden T (2020). Fovea-like photoreceptor specializations underlie single UV cone driven prey-capture behavior in zebrafish. *Neuron* 107:320. PMC7383236
- Zhou M, Bear J, Roberts PA, Janiak FK, Semmelhack J, Yoshimatsu T, Baden T (2020). Zebrafish retinal ganglion cells asymmetrically encode spectral and temporal information across visual space. *Curr Biol* 30:2927. doi:10.1016/j.cub.2020.05.055
- Bartel P, Yoshimatsu T, Janiak FK, Baden T (2021). Spectral inference reveals principal cone-integration rules of the zebrafish inner retina. *Curr Biol* 31:5214. doi:10.1016/j.cub.2021.09.047. Data: Dryad doi:10.5061/dryad.wstqjq2n5 (CC0)
- Mumm JS et al. (2006). In vivo imaging reveals dendritic targeting of laminated afferents by zebrafish retinal ganglion cells. *Neuron* 52:609. doi:10.1016/j.neuron.2006.10.004
- Emran F, Rihel J, Adolph AR, Wong KY, Kraves S, Dowling JE (2007). OFF ganglion cells cannot drive the optokinetic reflex in zebrafish. *PNAS* 104:19126. doi:10.1073/pnas.0709337104
- Semmelhack JL et al. (2014). A dedicated visual pathway for prey detection in larval zebrafish. *eLife* 3:e04878.

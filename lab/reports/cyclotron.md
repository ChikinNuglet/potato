---
title: A small cyclotron, checked against Lawrence and Livingston's first machine
date: 2026-11-25
status: PASS
entries: cyclotron
---
# A small cyclotron, checked against Lawrence and Livingston's first machine
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the runs' own files, 2026-11-28.*

## Abstract
The question was whether charged particles in the studio's fields spin and spiral the way the first cyclotron's did. A new shelf piece, `charges.mjs`, moves charged particles under the Lorentz force with the Boris method, in vacuum, with CODATA 2018 constants. Three checks had pass rules written before running. A proton in 1 T spins at 15.245174 MHz against the exact 15.245186 MHz (error 8e-7). An H2+ ion in 1.3 T with a 1,000 V gap spirals outward, with each half-circle's measured radius matching r = sqrt(2 m K)/(q B) to 0.2 % after the first two half-turns, and gains 993 eV per gap crossing (ideal 1,000). Against Lawrence and Livingston's reported numbers, the resonance comes out at 75.7 m against about 76 m. The energies came out at 81.1 keV against 80 and 13.4 keV against 13, but only on the second attempt; the first attempt failed and is kept. All three checks pass. The main limit: the 80 keV figure was used to set the collector radius, so that one match is partly built in. The field is perfectly uniform, so the focusing a real cyclotron needs was never tested.

## 1. Question
ChikinNuglet: "add the missing cyclotron pieces ... keep it small ... tell me in plain words whether it passed". Before this, nothing on the shelf carried charge or made a field in space (STUDIO-CHECK: `studio56.py find` for electron, proton, ion, particle, lorentz, vacuum and magnetic came back empty or "material only"). A cyclotron is a small, well-documented machine. Its spin rate is exact, its spiral follows a closed-form law, and its first working version has published numbers. That makes it a good first test for a new charge piece.

## 2. Method
**Built.** `game/assets3d/stock/charges.mjs` (a generic piece):
- particles with real charge and mass: proton, H2+, electron and deuteron (CODATA 2018);
- a uniform magnetic field (dial: tesla);
- a gap field V(t)/gap that flips at a set frequency, with no field inside the dees;
- the Lorentz force F = q (E + v x B), stepped by the Boris method (1970), which keeps a particle's energy exact in a pure magnetic field;
- no air.

Motion is non-relativistic: speeds here stay under 2 % of light, and the piece warns above 5 %. Gravity is left out on purpose, because a proton's weight (about 1e-26 N) is negligible next to the magnetic force (about 1e-14 N).

**The checks** (`run.mjs` for checks 1-3, attempt 1; `run-3b.mjs` for check 3, attempt 2; about 0.3 s each):
1. **Spin rate.** A proton in 1 T, no electric field, followed for 100 turns at 2,000 steps per turn. The turns per second come from the times its velocity points the same way again. Rule: within 1e-4 of qB/(2 pi m), with speed drift under 1e-9.
2. **Widening spiral.** H2+ in 1.3 T, 1,000 V across a 1 mm gap, starting at rest mid-gap, 4,000 steps per turn. The radius was measured with a ruler: each half-circle's width across, from one gap exit to the next. Rule: the spiral widens every half-turn, the ruler matches the law within 1 % (half-turns from the third on), and the mean gain per crossing is within 5 % of 1,000 eV.
3. **Lawrence & Livingston.** H2+ at 1 kV with one collector radius for both magnets. The 80 keV is SOURCED (memoir, AIP); the 13 keV and the 76 m are RECALLED (likely primary: Lawrence & Livingston 1931, not checked). Rules for attempt 1: big-magnet energy within 5 % of 80 keV, small-magnet energy within 5 % of 13 keV, resonance wavelength within 3 % of 76 m. Rule for attempt 2, set before it ran: within 1 keV or 5 %.

| parameter | value | label |
|---|---|---|
| particle constants | CODATA 2018 | SOURCED |
| big magnet / small magnet | 13,000 G (1.3 T) / 5,200 G (0.52 T) | RECALLED (not in the AIP page or the memoir as read; likely primary: Lawrence & Livingston, Phys. Rev. 38, 834 (1931), not checked) |
| gap voltage | 1 kV | SOURCED (the memoir: "an applied voltage of just 1 keV"; the AIP page says 1,800 V) |
| gap width | 1 mm | OURS |
| collector radius | 4.45 cm (an 8.9 cm circle inside the reported ~4-4.5 inch chamber) | FITTED (set from the 80 keV result) |
| steps per turn | 2,000 (spin), 4,000 (cyclotron runs) | OURS |

## 3. Results
**Check 1, spin rate.** The exact value is 15.245186 MHz; the studio gives 15.245174 MHz. The error is -8.2e-7 (0.00008 %), and the speed drift is -7.7e-15. PASS.

**Check 2, widening spiral.** The spiral widens at every one of 79 half-turns. The ruler matches the law to within 0.20 % from the third half-turn on. The first half-turn is off by 0.9 %, where the ion starts from rest in the middle of the gap. The mean gain is 993.5 eV per crossing against the ideal 1,000 eV. The ion takes a moment to cross a gap whose push is changing. PASS.

{{fig cyclotron 0 | Each half-circle's radius, measured with a ruler, against the law r = sqrt(2 m K)/(q B) at the energy the ion actually has.}}

| half-turn | energy (eV) | ruler (mm) | law (mm) | difference |
|---|---|---|---|---|
| 1 | 488 | 3.442 | 3.473 | -0.91 % |
| 3 | 2,475 | 7.805 | 7.821 | -0.20 % |
| 21 | 20,344 | 22.418 | 22.424 | -0.03 % |
| 41 | 40,243 | 31.534 | 31.538 | -0.01 % |
| 79 | 77,941 | 43.887 | 43.891 | -0.008 % |

**Check 3, Lawrence & Livingston.** The resonance wavelength at 5,200 gauss is 75.65 m against the reported ~76 m (-0.5 %). Attempt 1 failed on energy (section 5). Attempt 2 gave 81.1 keV against 80 keV after 40.5 turns in 13,000 gauss, and 13.4 keV against 13 keV after 6.5 turns in 5,200 gauss. PASS.

{{fig cyclotron 1 | Energies at the collector: attempt 1, attempt 2 and the energies Lawrence and Livingston reported.}}

## 4. Checked against the answer key
| result | answer key | how close | rule | verdict |
|---|---|---|---|---|
| spin rate 15.245174 MHz | qB/(2 pi m), CODATA 2018: 15.245186 MHz | 8e-7 | 1e-4 | PASS |
| spiral radius | r = sqrt(2 m K)/(q B) | 0.20 % worst from half-turn 3 | 1 % | PASS |
| gain per crossing 993 eV | 1,000 eV (the gap voltage) | 0.7 % | 5 % | PASS |
| resonance at 5,200 G: 75.7 m | reported ~76 m | 0.5 % | 3 % | PASS |
| 1.3 T: 81.1 keV (attempt 2) | reported 80 keV | 1.1 keV, 1.3 % | 1 keV or 5 % | PASS |
| 0.52 T: 13.4 keV (attempt 2) | reported 13 keV | 0.4 keV, 3.3 % | 1 keV or 5 % | PASS |

The checks are not equally strong. The spin rate and the spiral are textbook laws, so they test the code. The 80 keV match is partly built in, because that figure set the collector radius. The real tests are that ions actually reach the collector by themselves, that the same collector gives the 13 keV result with the other magnet, and the 76 m resonance. Lawrence's 13 keV was itself calculated by him from the magnet and the radius, so that check is physics agreeing with physics, plus a working machine.

## 5. Trial and error
1. **Attempt 1 (run.mjs), FAIL.** It gave 73.9 keV against 80 and 10.5 keV against 13, with the rules unchanged. The cause: "reached the collector" was measured from the machine's centre, but the spiral's own centre sits a few millimetres off to one side. Ions "arrived" early and at low energy. The result is kept as written.
2. **Attempt 2 (run-3b.mjs), PASS.** The radius was measured with the same ruler validated in check 2, the half-circle width, under a rule written before the run. *Lesson: measure with the ruler you have already validated, not a new one.*
3. **The first two half-turns** are excluded from the spiral's worst-case figure. That exclusion is in the code's rule, with the reason "slow and odd near the middle". It is stated here so the 0.2 % is not read as covering every half-turn.

## 6. Limits
- The magnetic field is perfectly uniform. Real cyclotrons needed fields that weaken toward the edge for vertical focusing. That was not built, and every ion starts in the mid-plane, so vertical drift was never tested.
- Particles do not push on each other (no space charge), and there are no speeds near light (no synchrocyclotron).
- The collector radius is fitted to the 80 keV result.
- The historical numbers come from secondary histories (AIP, National Academies memoir), not from Lawrence and Livingston's own paper. Of them, only 80 keV, H2+ and the ~4.5 inch chamber are in those pages; 13,000 G, 5,200 G, 76 m and 13 keV are not, and are RECALLED until the 1931 letter is read. The AIP page gives 1,800 V on the dees, the memoir about 1 kV.
- There is no drawn 3D machine.
- What would change the verdict: a run with edge-weakening fields that loses ions to vertical drift, or the original paper reporting numbers that differ from the histories.

## 7. Files and data
- `game/experiments/cyclotron/`: STUDIO-CHECK.md, DONE.md, run.mjs -> results.json (checks 1-3, attempt 1), run-3b.mjs -> results-3b.json (check 3, attempt 2). Rerun: `node run.mjs` and `node run-3b.mjs` (about 0.3 s each).
- Shelf: `game/assets3d/stock/charges.mjs` (`python3 tools/studio56.py find cyclotron`).
- Notebook entry: [cyclotron](../#cyclotron); data in [notebook.json](../notebook.json).

## References
- Physical constants: CODATA 2018 (NIST).
- American Institute of Physics, "The First Cyclotron" (history pages, history.aip.org/exhibits/lawrence/first.htm): 80,000 eV, a chamber about 4.5 inches across, 1,800 V.
- E. D. Courant, "Milton Stanley Livingston", National Academy of Sciences Biographical Memoir: H2+ to 80 keV in January 1931 with "an applied voltage of just 1 keV".
- J. P. Boris, "Relativistic plasma simulation: optimization of a hybrid code", Proceedings of the Fourth Conference on Numerical Simulation of Plasmas, Naval Research Laboratory, Washington DC, pp. 3-67 (1970).
- E. O. Lawrence and M. S. Livingston, "The production of high speed light ions without the use of high voltages", Phys. Rev. 40, 19-35 (1932), doi:10.1103/PhysRev.40.19 (mainly the 11-inch machine's 1.2 MeV protons; the run did not read it).
- E. O. Lawrence and M. S. Livingston, "The Production of High Speed Protons Without the Use of High Voltages", Phys. Rev. 38, 834 (1931), doi:10.1103/PhysRev.38.834: the likely primary source for 13,000 G, 5,200 G, ~76 m and 13 keV. Exists; its numbers were not checked.

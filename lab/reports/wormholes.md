---
title: Five wormhole experiments: a static throat, its cheapest shapes, a poke, a throw, and two studios joined by one
date: 2026-11-26
status: PARTIAL
entries: wormhole, wormhole-shapes, wormhole-poke, wormhole-throw, wormhole-two-studios
---
# Five wormhole experiments: a static throat, its cheapest shapes, a poke, a throw, and two studios joined by one
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the runs' own files, 2026-11-28.*

## Abstract
Five linked experiments asked what the studio can say about wormholes using only published equations and its own code. (1) A static Morris-Thorne throat (b0 = 1 m) was built from the 1988 metric. Light paths matched the paper's conserved quantities to 3 parts in a million, and the energy density needed to hold it open matched the paper's formula to 0.003 %. That density is negative everywhere probed: about -2.1e27 kg in all, roughly minus 1.1 Jupiter masses. (2) Across 25 throat shapes, the exotic matter can be squeezed toward the throat and made smaller (best -0.83 b0), but never removed from the throat. This is the same main finding as Visser, Kar & Dadhich (2003). (3) Evolving Einstein's equations shows the throat is unstable: it collapses when given less ghost field or ordinary energy, and blows open when given more ghost field. This agrees with Shinkai & Hayward (2002). (4) A pulse thrown through a 2D traversable throat (Maldacena & Qi) gets through below a critical kick and is cut off above it. A second seat with its own code confirmed this and corrected four numbers in the first write-up. (5) Two separate programs, each holding one mouth, passed a thrown ball between them with exactly one ball at every checked moment, zero energy difference, and paths 2.1e-12 m apart. Four results pass their keys. The throw passes on physics, but its first write-up had errors the checker caught, so the set is marked PARTIAL. The main limit: everything rests on exotic matter that exists here only as numbers, and the site's own wormhole is, honestly named, "a portal with energy bookkeeping on top".

## 1. Question
ChikinNuglet asked for a real wormhole, built from the papers: "Go ... look up the real paper first". The questions grew one at a time:
- Does light go through a static throat the way the paper's conserved quantities say, and what matter would hold it open?
- Which throat shape needs the least exotic matter?
- If the throat is poked, does it hold, collapse or blow open ("Duck it")?
- If something is thrown through a traversable throat, how much comes out, and when? Which real particles fit at true size?
- If each mouth lives in its own studio, with its own program and its own clock, does a thrown ball come out the same as it does in one studio?

These matter for two reasons. The site's front door uses the recorded throat, so every number on that page traces back here. And the studio's method (studio answer first, literature after, a second seat to check) is tested hardest where the physics is least familiar.

## 2. Method
**Shelf pieces built for this work.** `stock/spacetime.mjs` handles any static round Morris-Thorne metric: light and slow-particle paths (geodesics) in the proper-distance coordinate, plus Christoffel symbols and the Einstein tensor by finite differences of the metric. `stock/spacetime-dynamic.mjs` holds the textbook ADM (3+1) equations in round symmetry, with massless scalar fields (+1 ordinary, -1 "ghost"). It also holds a horizon finder and three clock choices (1+log, geodesic, harmonic). No exotic material was put on the shelf. The matter is computed from curvature and reported, never built.

**The static throat (wormhole).** The metric has redshift Phi(r) and shape b(r). The choice was b0 = 1 m, Phi = 0, b = b0^2/r, which gives the flare-out b'(b0) = -1 < 1. `run.mjs` only records: moving probes log paths, fixed probes log curvature. `check.mjs` and `check-2.mjs` read the record afterwards. The energy density was taken from the curvature by Einstein's equations, then compared with the paper's rho = b'/(8 pi r^2) (c = G = 1).

**Shapes (wormhole-shapes).** b = b0 (b0/r)^n for n = 0.5, 1, 2, 4, 8, each with a pull toward the throat Phi = -k b0/r for k = 0, 0.25, 0.5, 1, 2: 25 shapes in all. M1 is the null-energy-condition volume integral. The studio's answer was written down (STUDIO-ANSWER-before-lookup.md) before any paper was read.

**Poke (wormhole-poke).** The Ellis ghost-field throat was evolved. It was checked first unpoked on two grids (dx 0.1 and 0.05). Then six pokes were run: less ghost 1 % and 5 %, more ghost 1 % and 5 %, and ordinary pulses of 0.005 and 0.02. The full version doubled space (X 80) and time (T 60) and took about 35 s of computing.

**Throw (wormhole-throw).** Seat 1 used Maldacena & Qi's two-sided action, with each mouth on its own clock. The pulse was a wave on a 1+1 strip (3,000 points). Each pulse was fired as 400 slices, and 19 kicks were run, from 1e-4 to 1,000 times the critical kick E_c. Setup: eta 1e-3, Delta 1/4, N 1e4, t' = 0.0039685, E_c = 119.06. A horizon was declared when a mouth's clock speed fell by e^12. For true size, the Standard Model wormhole of Maldacena, Milekhin & Popov (2018) was recomputed (Nf 54, g 0.06, q = 2^25). Seat 2, the checker, wrote its own code from the papers, reused none of seat 1's code, and marked every claim CONFIRMED, COULD NOT CONFIRM or WRONG.

**Two studios (wormhole-two-studios).** The first step, written before building, was to say what the site's wormhole really is (section 4). Then two Node processes were joined by one pipe. Studio A ticks at 1/240 s and holds mouth 1. Studio B ticks at 1/150 s, starts its clock at 1000 s, and holds mouth 2. Only the ball's state at the mouth plane, plus clock-only heartbeats, crosses the pipe. B never runs ahead of A by more than the shortest possible trip (2.0004 s), so nothing ever has to be undone. The ball is 10 g of modelling clay with gravity and still-air drag (Cd 0.47) that lands in clay. Events are located to about 1e-13 s inside a tick. The throat's delay and its door rule come from the recorded throw runs, picked by throw speed (a dial that is OURS).

| parameter | value | label |
|---|---|---|
| static throat b0, Phi, b(r) | 1 m, 0, b0^2/r | OURS (a choice) |
| shape family | b0 (b0/r)^n, Phi = -k b0/r | OURS |
| poke grids | dx 0.1, 0.05 | OURS |
| throw model eta, Delta, N | 1e-3, 1/4, 1e4 | OURS (from an earlier seat) |
| true-size Nf, g, q | 54, 0.06, 2^25 | SOURCED (MMP sec. 8) / g at the throat's scale not looked up |
| two-studio ticks | 1/240 s, 1/150 s; single studio 1/200 s | OURS |
| clay ball | 10 g, 1500 kg/m3, Cd 0.47, air 1.204 kg/m3 | shelf (SOURCED there) |
| unkicked crossing in room time | 2.0 s | OURS (as the page uses) |

**Pass rules written before the runs.** The static throat's path checks had their limits set first; the off-centre slow-particle limit was 1e-6. The poke's code check was second-order convergence (4x on a 2x finer grid). The two-studio check had three pass lines (one ball, energy, path) plus replay. The throw's answer keys were the papers' statements.

## 3. Results
**Static throat.** Light aimed outside the throat (impact 2 m) turns back with closest approach 1.73210 m. The conserved quantities give sqrt 3 = 1.73205 m (derived here). Light aimed inside (impact 0.5 m) goes through. A straight-in ray keeps light speed to about 2e-12. A slow particle (10 % c) straight in goes through with speed unchanged to 1e-13. The energy density at the throat is -4.8e42 J/m^3 and the tension +4.8e42 Pa (about 5e37 atmospheres), so exoticity xi = 2.00005. The total exotic mass is -1.567 m in geometric units, against -pi b0/2 = -1.571 (derived here).

{{fig wormhole 0 | The negative energy density at seven probes, computed from curvature (studio) and from the paper's formula. The two lines overlap; the size of a negative number is plotted.}}

**Shapes.** With no pull, M1 = -4.19, -3.14, -2.59, -2.30 and -2.15 b0 for n = 0.5, 1, 2, 4 and 8. This family never gets below about -2 b0. With a pull, the exotic-only integral M3 shrinks and hugs the throat. The best case is -0.83 b0 at n 0.5, k 2, with the exotic region ending at r = 1.31 b0. Every shape breaks the null energy condition at the throat.

{{fig wormhole-shapes 0 | Exotic-only integral M3 for all 25 shapes. Closer to zero means less exotic matter.}}

{{fig wormhole-shapes 1 | No-pull self-check: the studio's integral against the hand-worked closed form.}}

**Poke.** Unpoked, the throat does not hold. Its drift starts at rounding level, is 4x smaller on the finer grid, grows, and swells the throat open on both grids. With less ghost or an ordinary pulse, it collapses. A horizon forms away from the throat at t = 3.5 (less ghost 5 %, both grids), 5.5, 7 and 11 (gentlest poke last). The throat ends at 0.34-0.36 b0 on both grids, with far-away mass 0.094 vs 0.091. With more ghost, it blows open roughly exponentially: e-folding rate 1.45 vs 1.49 on the two grids (geodesic clock).

{{fig wormhole-poke 0 | Throat size over time for every poke. The more-ghost 1 % curve is the one the site's front door uses.}}

{{fig wormhole-poke 1 | The code check: constraint error of the unpoked throat on two grids.}}

**Throw.** Below the critical kick, everything gets through, and the harder the throw, the later it arrives. At 1.1x, half comes out. At 1.3x, 0.6 % comes out. From 1.6x, nothing does. In every failing run, mouth 1 falls behind a horizon first and the far mouth's clock stops short of the arrival time. The pulse is not slowed; the far door closes first.

| kick / critical | 1e-4 | 0.1 | 0.5 | 0.9 | 1.0 | 1.1 | 1.3 | >= 1.6 |
|---|---|---|---|---|---|---|---|---|
| share out of mouth 2 (seat 1) | 1 | 1 | 1 | 1 | 1 | 0.50 | 0.006 | 0 |
| arrival / unkicked (seat 1's pulse) | 1.0002 | 1.044 | 1.268 | 1.775 | 2.286 | 2.50 (front half) | 2.99 | none |

At true 4D size (MMP, checker-confirmed), the throat is a sphere 1.6e-26 m in radius, which is 3.2e-26 m across. A wave sees it as 4.37e-16 m long. The trip takes 1.46e-24 s, and the door closes above 0.0258 J = 1.61e8 GeV. The electron and the neutrino ride through, each one way per handedness. The photon and the proton do not. The quark "partly" claim could not be confirmed (section 4).

{{fig wormhole-throw 0 | How late the pulse arrives against kick: seat 1's code against the checker's own code (thin shell, and seat 1's pulse shape).}}

{{fig wormhole-throw 1 | Share of the pulse that came out of mouth 2 against kick.}}

**Two studios.** These numbers are for the main throw: 1.9 m/s, kick 0.9x critical, delay 3.549 s.

| pass line | result | verdict |
|---|---|---|
| one ball | 8,380 moments checked; A + throat + B = 1 at every one | PASS |
| energy | A sent 0.150457 J, B received 0.150457 J; difference 0; books tie within 8e-17 J (A) and 1.1e-14 J (B) | PASS |
| path | B vs the one-studio key over 57 ticks in flight: worst 2.1e-12 m; arrival 9.7e-14 s apart | PASS |
| replay | each program re-ran the other from its log: 0 of 1,049 and 0 of 957 records differ | PASS |

The hard throw (5.3 m/s, 100x critical): B never lets anything out, and the ball is in neither room after it crosses. Pass line 1 fails here by design, as the recorded run says it should.

{{fig wormhole-two-studios 0 | The ball's height in studio A, studio B and the one-studio answer key. The gap is the time in the throat.}}

{{fig wormhole-two-studios 1 | The main throw, each half drawn by its own program on the throat's clock.}}

{{fig wormhole-two-studios 2 | The hard throw: the far door shuts.}}

## 4. Checked against the answer key
| result | answer key | how close | verdict |
|---|---|---|---|
| turning point of outer light ray | sqrt 3 from conserved quantities (derived here) | 1.73210 vs 1.73205 m | PASS |
| orbit angle swept | orbit equation | 3.20739 vs 3.20740 rad (3e-6) | PASS |
| energy density | Morris & Thorne rho = b'/(8 pi r^2) | 0.003 % at every probe | PASS |
| embedding shape | catenoid z = b0 arccosh(r/b0) (derived here) | within 0.7 % of b0 | PASS |
| total exotic mass | -pi b0/2 (derived here) | -1.567 vs -1.571 (0.2 %) | PASS |
| shapes, no pull | -b0 Beta(n/(n+1), 1/2) (hand-worked) | worst 0.3 % (n 0.5) | PASS |
| shapes, main finding | Visser, Kar & Dadhich 2003, read after | same: small as you like, some always at the throat | PASS (one difference: their construction joins empty space cleanly, the studio's simple pull does not) |
| poke code | second-order convergence, 4x | 3.92x | PASS |
| poke story | Shinkai & Hayward 2002 (abstract, slides, citing summaries; full text not read) | same direction both ways; horizon time same on both grids | PASS (endings not followed as far as theirs) |
| throw crossing time | MQ: pi in global time | pi exactly; 1.0002 x pi/t' at 1e-4 critical | PASS |
| throw critical kick | MQ (4.41): abs(E_G)/t' = 119.06 | checker's symmetric limit 118.66 (0.3 % short) | PASS |
| throw small kicks | GJW sec. 5: a light-speed object does not close the throat at linear order | always through, delay linear | PASS |
| two studios | one-studio run of the same throw | 2.1e-12 m, 0 J, 0 records | PASS |

**The checker's corrections to the throw write-up (kept as they were found).**
- "Cross-section 1.6e-26 m across" is wrong. 1.6e-26 m is the sphere's radius; across, it is 3.2e-26 m.
- "Ten billion times thinner than a proton" is wrong. The proton radius 0.8414 fm divided by 1.602e-26 m is 5.3e10: about fifty billion.
- The delay slope "0.4375 per unit of critical kick" could not be confirmed. The checker got 0.419 (thin shell) and 0.422 (seat 1's pulse shape). Say about 0.42. It is linear and always a delay (confirmed).
- "2.3 times as long at the critical kick" holds for seat 1's pulse (2.286), but a thin shell takes 2.07. Say about twice.
- Photon odds "about 1 in 1e40" are wrong by seat 1's own formula (k r_e)^4, which gives 4.3e-37. Both numbers are estimates the paper never makes. Say less than 1 in 1e36, as a rough guess.
- Electron "fraction 1" needs a qualifier: each lane is one-way per handedness, so an unpolarised beam into one mouth has a lane for about half. The neutrino goes through one of the two mouths only.
- The quark "partly" claim is COULD NOT CONFIRM. It is seat 1's own reasoning (MMP never discuss QCD), and the mouths are only 1e-19 m apart, so it is not clear the quark leaves its partners behind.
- The energy-window bottom ("~1 GeV, below that no room") is softened: 1.4 GeV is the throat's level spacing, not a wall.

**What the site's wormhole is.** This was written before the two-studio build. The bent space is real and on the shelf, but the ball on the page never travels it. The page uses spacetime.mjs only for the look of the mouths, through traced light. The throat's timing and energy (delay, door shutting, charges) are real numbers from a real 2D model, laid over a jump from one place to another. Its honest name is **a portal with energy bookkeeping on top** (Maldacena & Qi timing), not bent space the ball travels.

## 5. Trial and error
1. **Static throat, attempt 1, FAIL.** The off-centre slow particle's angular-momentum drift was 3.7e-6 against the preset 1e-6. The check used the exact shape while the simulation used its stored shape table: two rulers. Attempt 2 used the simulation's own table with limits set first: drift 2.0e-9, and table vs exact shape 3.8e-6 of b0. PASS. *Lesson: check a simulation with the ruler it ran on, and measure the ruler's own error separately.*
2. **Shapes, first read, PARTIAL.** M1 "diverges" for every k > 0, because with a pull it picks up ordinary positive pressure out to infinity. M3, the exotic-only integral, was added after the first read and is labelled as such. *Lesson: if a measure stops meaning what you wanted, add a new one and say it came later.*
3. **Shapes, analysis fix, REVERTED.** A tail test flagged n = 4 and 8 at k = 0 as diverging. They match the closed form to 0.00 %; far-out noise fooled the test. *Lesson: check a "diverges" flag against a closed form.*
4. **Poke, first version, PARTIAL.** The trapped-surface detector fired at t = 0.25 for every shrinking throat, because it is trivially met at a shrinking throat. A proper horizon finder was built for the full version.
5. **Poke, pre-written Penrose check, FAIL.** "Horizon size <= 2 x far-away mass" failed in every collapse. The inequality assumes positive energy, and this throat is made of negative-energy ghost field. The mistake was in picking the check; it is not a finding. *Lesson: check a pass line's assumptions against your matter before writing it.*
6. **Poke, blow-open endings, FAIL.** No clock could follow the runs to the end: geodesic t 3-4, harmonic t 5-6.5, 1+log t 11-20. The guess that geodesic would be steadier was wrong. The final black-hole size differed between grids (1.68 vs 1.21 b0) and is not claimed.
7. **Throw, plain words, FAIL (caught by the checker).** The table had the right numbers and the summary slipped. *Lesson: a second seat re-deriving every number from the papers caught what the first seat's own check missed.*
8. **Two studios, naive check, KEPT.** Counting balls only at each studio's last tick happened to pass here (1 ball at all 8,380 moments). With other tick sizes it can show 0 or 2 balls for less than a tick around the hand-over. The pass line uses the exact event moments both sides agree on.
9. **Two studios, planted faults.** Four faults were planted one at a time: a copied ball, a late exit, 1 % extra energy, and no clock sync. The checker caught each one. The fault runs' numbers were not kept as files (DONE note only).

## 6. Limits
- The static throat needs negative energy density everywhere probed and breaks the null energy condition at every probe. No known ordinary matter does this. The exotic matter exists here only as numbers.
- "Derived here" closed forms (sqrt 3, catenoid, -pi b0/2, the Beta-function integral) are plain algebra from the paper's equations for these choices. They are not quoted from the paper. The paper's full tension formula was not confirmed from sources.
- Shapes: M3 was added after M1 was seen to diverge. The -2 b0 floor is plain algebra, likely known, and not claimed as new. Joining the throat to empty space (Schwarzschild) was not tried.
- Poke: late-time constraint error grows to about 0.3-0.4, so endings are less trustworthy than directions. Growth-rate fits are noisy and not claimed. The published balanced ghost radiation that keeps the throat open for a while was not tried.
- Throw: the 1.1x / 1.6x edges are a property of the 2D model, not a 4D number (MMP have no eta or Delta). There are no finite-N quantum effects, and the signal's own coupling channel was not modelled. How a particle from far away gets onto a lane at the mouth was not computed. The checker could not explain why the one-sided threshold sits at about 1.09x instead of 1.0x.
- Two studios: both studios run the same physics code, so the 1e-12 m match proves that splitting into two programs changed nothing, not that the physics is right. In Maldacena & Qi the two mouths are not separate universes; cutting the link down to ball plus heartbeats is a model choice. Spin is carried with no torque (no Magnus lift on the shelf).
- Nothing in these five experiments is new physics. Each main finding matches a published result that was read after the studio's answer was written.

## 7. Files and data
- Static throat: `game/experiments/wormhole/` (DONE.md, run.mjs, record.json, check.mjs, check-2.mjs, checks.json, STUDIO-CHECK.md). Shelf: `game/assets3d/stock/spacetime.mjs`.
- Shapes: `game/experiments/wormhole-shapes/` (run.mjs, record.json, analyze.mjs, results.json, STUDIO-ANSWER-before-lookup.md).
- Poke: `game/experiments/wormhole-poke/` (run.mjs, run-full.mjs, run-full-harmonic.mjs, record.json, record-full.json, analyze*.mjs, results*.json, STUDIO-ANSWER-before-lookup.md). Shelf: `game/assets3d/stock/spacetime-dynamic.mjs`.
- Throw: `game/experiments/wormhole-throw/` (RESULT.md, pulse.mjs, pulse.json, particles.mjs, particles.json, checker.md, checker/check_pulse.py, checker/pulse_check.json, checker/check_4d.py). Rerun with `nice -n 15 node pulse.mjs` (about 12 s) and `nice -n 15 python3 checker/check_pulse.py` (about 15 s).
- Two studios: `game/experiments/wormhole-throw/WORMHOLE-TWO-STUDIOS.md` and `game/experiments/wormhole-two-studios/` (studio.mjs, world.mjs, check.mjs, results/check-main.json, results/*.jsonl.gz). About 1 s of CPU per pair run.
- Notebook entries: [wormhole](../#wormhole), [wormhole-shapes](../#wormhole-shapes), [wormhole-poke](../#wormhole-poke), [wormhole-throw](../#wormhole-throw), [wormhole-two-studios](../#wormhole-two-studios); data in [notebook.json](../notebook.json).

## References
- M. S. Morris and K. S. Thorne, "Wormholes in spacetime and their use for interstellar travel: a tool for teaching general relativity", Am. J. Phys. 56, 395-412 (1988). DOI 10.1119/1.15620.
- M. Visser, S. Kar and N. Dadhich, "Traversable wormholes with arbitrarily small energy condition violations", Phys. Rev. Lett. 90, 201102 (2003). arXiv gr-qc/0301003.
- S. Kar, N. Dadhich and M. Visser, "Quantifying energy condition violations in traversable wormholes", Pramana 63, 859 (2004). arXiv gr-qc/0405103.
- H. Shinkai and S. A. Hayward, "Fate of the first traversible wormhole: black-hole collapse or inflationary expansion", Phys. Rev. D 66, 044005 (2002). arXiv gr-qc/0205041.
- J. Maldacena and X.-L. Qi, "Eternal traversable wormhole" (2018). arXiv 1804.00491.
- J. Maldacena, A. Milekhin and F. Popov, "Traversable wormholes in four dimensions" (2018). arXiv 1807.04726.
- P. Gao, D. L. Jafferis and A. C. Wall, "Traversable wormholes via a double trace deformation" (2016). arXiv 1608.05687.
- Proton radius 0.8414 fm: CODATA 2018 (as used by the throw seats).
- Paper titles not given in the run files (Visser et al., Kar et al., Shinkai & Hayward, Maldacena & Qi, MMP, GJW) were added by this report's writer and checked against Crossref and arXiv on Nov 28: all exact. The journal, volume and arXiv numbers are the runs' own.

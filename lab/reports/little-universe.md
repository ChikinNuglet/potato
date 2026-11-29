---
title: The little universe, rounds 1-5: a box of gas makes stars, metals and one planet
date: 2026-11-28
status: PARTIAL
entries: little-universe
---
# The little universe, rounds 1-5: a box of gas makes stars, metals and one planet
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the runs' own files, 2026-11-28.*

## Abstract
The question was whether a box of gas, given the studio's own gravity and the periodic table, can make stars, let them make the elements, and build one planet from what they leave. A follow-on question was whether it forms stars at a real cloud's pace and whether the planet can hold air and water. A new shelf piece, `cosmos.mjs`, evolves 20,000 solar masses of gas (2,400 SPH particles, Newton's gravity between every pair) for 110 Myr. Stars form, live and die by their mass, and their deaths return 32 tracked elements to the gas. The planet is built from the gas that one later star was born from. Over five rounds, the share of gas turned into stars by 110 Myr fell from 77.7 % and 79.4 % (seeds 1 and 2, R1) to 7.2 % and 11.8 % (R4). Real clouds turn a few percent into stars (RECALLED). The mass books balance to about 3e-15 in every run. Returning galaxy gas raised the planet's iron from 11.3 % (R2, seed 1) to 25-27 % (R3, R4), against Earth's 32.1 %. A real-air model with a carbon thermostat (R5) brought seed 1 to 3.8 C with liquid water. Seed 2 stays at 54.8 C because it gets 1.9 times Earth's sunlight. The result is PARTIAL. Seed 1 meets the few-percent target and seed 2 does not, and many inputs are recalled or guessed. The supernova yields are scaled so that a whole population makes the Sun's pattern, so any match to that pattern is by construction.

## 1. Question
ChikinNuglet: "the resource gatherer is the LITTLE UNIVERSE. A little universe forms stars and makes planets with the studio's own physics, using the periodic table (stars make the elements)." / "that would probably be a decent little loop to get to a planet, and that loop might be enough in itself".

After round 1 he asked, "Fix the supernova push. Make the blasts strong enough that only a few percent of the gas turns into stars, like real clouds". Then he approved a galaxy reservoir ("Add the galaxy around the box so gas the blasts push out comes back slowly with more metals"), early feedback, and real air ("Yes, add it").

The loop matters because it feeds the studio's resource piles from a planet that is one of a kind for each seed, rather than from a typed-in list.

## 2. Method
**The shelf piece** `game/assets3d/stock/cosmos.mjs` has a bench test, `control/cosmos-test.mjs`, which had 13 checks in R1 and 27 by R5. Every input in the code is labelled SOURCED, RECALLED, GUESS, THEORY or GAME RULE. The main pieces:
- **Gas.** 20,000 Msun in a 15 pc ball, 2,400 SPH particles (8.3 Msun each), 75 % H and 25 % He by mass (SOURCED). SPH uses a cubic spline and Monaghan viscosity (RECALLED). The gas is ideal with gamma 5/3, Newton's gravity is summed over every pair with Plummer softening of 0.4 pc, and the turbulent start has virial ratio 0.5 (GUESS). Gas cools to a 10 K floor (RECALLED).
- **Stars.** Cold, dense gas whose Jeans mass falls below its neighbours' mass forms a cluster, filled star by star from the Kroupa initial mass function (SOURCED). Each star gets a luminosity, a lifetime of 1e10 yr x M^-2.5, and a surface temperature (SOURCED, Wikipedia summaries). Hot stars ionise the gas round them out to their Stromgren radius.
- **Deaths and elements.** 32 elements are tracked per gas particle, with every Z and atomic weight read from `elements.mjs`. By mass:
  - 8-40 Msun: core-collapse supernova;
  - over 40 Msun: quiet collapse to a black hole;
  - 1-8 Msun: the envelope is shed and a white dwarf is left;
  - white dwarfs explode as type Ia after delays spread as 1/t from 40 Myr.

  The yields are each element's solar amount, split between the channels by recalled shares and scaled so that a whole population of stars makes the Sun's pattern. Each death returns ejecta = mass - remnant exactly.
- **One planet.** The host is a sunlike star (0.8-1.2 Msun) born after the first supernova. Its planet's mix is that star's birth gas, condensed in a hot early disk by recalled 50 % condensation temperatures. The planet is split into core and crust, and its surface temperature comes from the star's light plus a greenhouse.
- **The base and piles.** A 100 x 100 x 20 m claim is dug, and every item it digs takes its atoms out of the claim's count and goes into a copy of the resource loop's piles.

| round | what changed | label |
|---|---|---|
| R1 | first loop; supernova push capped at 30 pc/Myr per particle; stars at 10 % per free-fall time | push 2.8e5 Msun km/s RECALLED (Kim & Ostriker 2015); cap GUESS |
| R2 | push spread over enough gas to stay under a 50 pc/Myr cap; star formation by the dense-gas law (0.046 per Myr of gas over 500 Msun/pc^3); two-phase gas floor; growing ionised bubbles; an open-walls test | Lada et al. 2010 RECALLED; cap GAME RULE |
| R3 | galaxy reservoir (20,000 Msun at the Sun's mix, returning gas at M/100 Myr); disk pull a_z = -4 pi G rho0 z; only fast gas escapes; shells merge with the disk; metals cool gas | Bregman 1980, Dickey & Lockman 1990, Oort limit, Sutherland & Dopita: all RECALLED; several shapes GUESS |
| R4 | early feedback (winds L/c weakened by metals; radiation pressure with dust trapping); a birth takes at most its 64 nearest cold neighbours | Kudritzki & Puls, Vink et al., Krumholz & Matzner: RECALLED |
| R4b | diagnosis only (why no trees); render fix for gas glowing pink | - |
| R5 | air from what the planet outgasses (N2 with the water, CO2 from 20 % of its carbon); greenhouse from that air (3 K per CO2 doubling); ice albedo 0.5; weathering thermostat in the Walker 1981 form | N/water ratio and CO2 share GUESS; Walker form RECALLED |

Some rules are game rules, not physics, and are labelled as such. Trees need liquid water, 0-40 C and crust carbon over 50 ppm. A planet holds air only above 0.3 Earth masses. Also game rules: the claim size, and the 0.25 x Earth bar for whether an ore exists.

**How it was run.** Two seeds per round, one Node process at a time at `nice 15`, with a load guard that pauses the run when the Mac's load goes over 6. One cloud takes about 6-16 CPU-minutes. R5 re-ran only the planets, on the saved R4 clouds (REUSE=1), in seconds.

**The pass rule.** There is no single pass rule. R2 set a target: a few percent of the gas into stars, ChikinNuglet's 2-10 % range. The books (every atom in equals every atom out, element by element) are checked in every run.

## 3. Results
| | R1 | R2 (sealed) | R3 (galaxy) | R4 (early feedback) |
|---|---|---|---|---|
| star share at 110 Myr, seed 1 / seed 2 | 77.7 / 79.4 % | 28.1 / 26.1 % | 8.5 / 19.0 % | 7.2 / 11.8 % |
| planet mass (Earths), seed 1 / 2 | 1.564 / 0.827 | 0.093 / 0.126 | 0.491 / 0.081 | 0.333 / 0.512 |
| planet bulk iron, seed 1 / 2 (Earth 32.1 %) | 17.7 / 12.9 % | 11.3 / 12.2 % | 26.6 / 26.2 % | 25.1 / 26.7 % |
| mass books error | 3.3e-15 / 2.4e-15 | 6.9e-15 / 2.2e-15 | 3.5e-15 / 4.2e-15 | 2.91e-15 / 1.27e-15 |

{{fig little-universe 7 | Seed 1: share of the cloud turned into stars over time, in each round.}}

{{fig little-universe 8 | Seed 2: the same, in each round.}}

{{fig little-universe 9 | The planet's mass by round and seed.}}

{{fig little-universe 10 | The planet's bulk iron by round and seed.}}

**R1.** The loop worked end to end. Seed 1 made an icy granite world of 1.56 Earths at -3 C, with copper, zinc, lead and nickel sulfide ores. Seed 2 made a warm, wet 0.83-Earth world at 69 C. Its hot early disk boiled off the sulfur, so its copper is native and it has no zinc or lead. Both are iron-poor and oxygen-rich. The box had 133-151 core-collapse supernovas but only 1-3 type Ia in 110 Myr, and Ia supernovas make most of the iron and arrive late. But about 60 % of the gas became stars in the first ~10 Myr.

{{fig little-universe 0 | Seed 1, round 1: the stills sheet.}}

**R2.** Over a real cloud's lifetime the share was in range: 8.6 % and 4.5 % at 30 Myr. Over 110 Myr it was not, at 28.1 % and 26.1 %. The sealed box keeps all its spent gas, which falls back in and forms stars again after ~60 Myr. Opening the walls brought the share to 12.5 % (seed 1) but blew the box empty by ~60 Myr. With no metals left, there was no rocky planet. The sealed planets were small and metal-poor (0.093 and 0.13 Earths).

{{fig little-universe 1 | Seed 1, round 2.}}

**R3.** Returning galaxy gas brought the iron home: 26.6 % and 26.2 % iron, with Sun-like O/Fe (10.6 and 9.7 against the Sun's 9.5). Seed 1 landed in the target at 8.5 %. Seed 2 did not, at 19.0 %, because its first cloud collapsed before any feedback acted.

{{fig little-universe 2 | Seed 1, round 3.}}

{{fig little-universe 3 | Seed 2, round 3.}}

**R4.** Star share was 7.2 % (seed 1) and 11.8 % (seed 2) at 110 Myr. The planets came out at 0.333 Earths (1.04 AU, -3.2 C, ice) and 0.512 Earths (0.99 AU, 69.2 C, liquid seas). Neither passes the tree rule.

**R4b (diagnosis).** Both planets failed the tree rule on temperature alone. The greenhouse came from water only and was the same +42.7 K on both, and the air had no make-up. Separately, the renderer had glowed any gas over 5,000 K pink. It now scales the glow with the ionised share, and the before/after frames are kept.

{{fig little-universe 6 | The pink-glow render fix: before and after.}}

**R5.** Seed 1: 3.8 C (was -3.2), 0.63 bar (N2 0.63 bar, CO2 141 Pa), thermostat balanced, liquid water, trees grown (5 planks and 3 beams fed to the piles). Seed 2: 54.8 C (was 69.2), 0.93 bar, CO2 pulled to its 1 Pa floor, still too hot. It gets 1.91 times Earth's sunlight.

{{fig little-universe 11 | R5: surface temperature before and after the air and thermostat. The tree rule (a game rule) needs liquid water and 0-40 C.}}

{{fig little-universe 4 | Seed 1, round 5.}}

{{fig little-universe 5 | Seed 2, round 5.}}

## 4. Checked against the answer key
| result | answer key | how close | verdict |
|---|---|---|---|
| mass books | every atom in = every atom out, element by element | ~1e-15 of the mass, every run | PASS |
| IMF slope | Kroupa 2.3 (SOURCED) | 2.317 measured | PASS (bench test) |
| whole-population metals | Sun Z 0.0201, O/Fe 9.54 | 0.0206, 9.57 | PASS, but by construction (yields are scaled to the Sun) |
| Sun-mix planet at 1 AU | Earth's bulk Fe / O / Si / Mg 32.1 / 30.1 / 15.1 / 13.9 % (Morgan & Anders 1980, via Wikipedia) | 0.94 Earths; 28.4 / 33.1 / 16.9 / 15.1 % (within 5 points each) | PASS (bench test) |
| star share | real clouds: a few % (RECALLED, Lada et al. 2010) | R4: seed 1 7.2 %, seed 2 11.8 % | seed 1 in range, seed 2 not |
| thermostat damping | the Walker 1981 law's own 0.61 | matches | PASS (after the check was fixed, see section 5) |
| the planets themselves | none: each is one of a kind by design | - | no answer key |

## 5. Trial and error
1. **R1, REJECTED** at 77.7 % and 79.4 % star share. The speed cap threw away about 97 % of the blast momentum. A bug also fired star formation at 10 % per free-fall time per particle, with each firing taking 30 % of 32 neighbours: roughly 100 % of the gas per free-fall time. *Lesson: count what a cap throws away (`books.kickLostMomentum`), so the loss is a number, not a hunch.*
2. **R2, PARTIAL.** It was in range at 30 Myr but not at 110 Myr. Opening the walls fixed the number but emptied the box, and then there was no planet. *Lesson: a cloud does not make its own planets' metals; it borrows them from a galaxy. Fixing one number by opening the box broke the thing the box was for.*
3. **R3a, FAIL.** The first full galaxy run made no rocky planet in either seed. The box blew empty by 20 Myr, and about 34,500 Msun of returning gas fell straight through and left again. *Lesson: returning gas needs somewhere to settle (a disk pull) and a rule for which gas can escape.*
4. **R3, PARTIAL.** Seed 1 at 8.5 % was in target; seed 2 at 19.0 % was not. *Lesson: two seeds is the minimum. One seed passing hid a numerics problem the other showed.*
5. **R4, KEPT.** R3's seed 2 had made 2,810 Msun of stars in one birth. About 1,100 particles had been crushed inside the smallest smoothing length, and a birth took 30 % of every cold particle within reach. That was a numerics bug, not physics. A birth now takes at most its 64 nearest cold neighbours. *Lesson: when a run looks physically wrong, look for a numerics cause first (one event doing too much).*
6. **R4b, KEPT (diagnosis only).** *Lesson: diagnose before changing the recipe. A render rule can look like physics.*
7. **R5, KEPT.** The first thermostat check asked for a damping of 0.5, which was a guess. It was fixed to the law's own 0.61. *Lesson: re-run only the planet on saved clouds; it takes seconds, not 15 CPU-minutes.*

## 6. Limits
- Seed 2 never reaches the few-percent target over 110 Myr (R4: 11.8 %).
- Many inputs are RECALLED or GUESS, and every one is labelled in cosmos.mjs. The supernova yield tables (Woosley & Weaver 1995 and others) and the condensation-temperature table (Lodders 2003) were behind downloads, so their values are recalled.
- Matching the Sun's element pattern is by construction. What is not by construction: how much each patch of gas got, the O/Fe of young gas, and every planet number.
- The resolution is coarse: 2,400 particles, and a "star birth" is a whole cluster at once. There is no resolution test. There are no binaries, so no neutron-star mergers; the heaviest elements ride on 1 core collapse in 10 (GUESS). There are no magnetic fields.
- R3 caps infall at 800 spare particle slots, so about 13,000 Msun was still waiting in the reservoir at the end. Gravity and pressure do not reach across the wrapped sides of the box, and the disk pull is a smooth stand-in.
- The planet has no clouds, no plate tectonics and no runaway greenhouse. Land and sea placement is seeded noise. The tree rule is a game rule, not biology.
- Nothing was compared with a photo of a real sky; the stills were judged by eye.
- DONE.md's R4 section still reads "waiting for a quiet Mac", but the R4 run files exist (`out/run-{1,2}-r4.json`, `out/compare-r4.txt`). The R4 numbers here come from those files.
- Later rounds of this experiment (part two) are held back until its paper is published.

## 7. Files and data
- `game/experiments/little-universe/`: STUDIO-CHECK.md; DONE.md (sections R1 to R5); run.mjs (`nice -n 15 node run.mjs <seed> 110`); base.mjs; stills.mjs and sheet.py (the sheets); compare.mjs; `out/run-{1,2}-r{1,2,3,4,5}.json`; `out/compare-r4.txt`.
- Shelf: `game/assets3d/stock/cosmos.mjs`. Bench test: `game/assets3d/stock/control/cosmos-test.mjs` (about 20 s).
- Stills: `game/stills/little-universe/` (`*-r1`, `*-r2`, `*-r3`, `*-r5` sheets; `pink-fix-before-after.jpg`).
- Notebook entry: [little-universe](../#little-universe); data in [notebook.json](../notebook.json).

## References
The runs label each of these RECALLED, meaning used from memory and not re-read, unless marked SOURCED. Bibliographic details are as recalled by this report's writer.
- P. Kroupa, initial mass function (alpha 1.3 below 0.5 Msun, 2.3 above). SOURCED via Wikipedia "Initial mass function".
- J. W. Morgan and E. Anders, "Chemical composition of Earth, Venus, and Mercury", PNAS 77, 6973 (1980): Earth's bulk composition. SOURCED via Wikipedia "Abundance of the chemical elements".
- C. J. Lada, M. Lombardi and J. F. Alves, star formation in dense gas, ApJ 724, 687 (2010). RECALLED.
- C.-G. Kim and E. C. Ostriker, supernova terminal momentum, ApJ 802, 99 (2015). RECALLED.
- J. C. G. Walker, P. B. Hays and J. F. Kasting, "A negative feedback mechanism for the long-term stabilization of Earth's surface temperature", J. Geophys. Res. 86, 9776 (1981). RECALLED.
- L. B. Lucy (1977); R. A. Gingold and J. J. Monaghan (1977): smoothed particle hydrodynamics. RECALLED.
- M. R. Krumholz and C. D. Matzner (2009), radiation pressure; J. S. Vink et al. (2001) and R.-P. Kudritzki and J. Puls (2000), stellar winds; M. G. Wolfire et al. (1995), two-phase gas; J. M. Dickey and F. J. Lockman (1990), disk gas height; J. N. Bregman (1980), galactic fountain; R. S. Sutherland and M. A. Dopita (1993), metal cooling. All RECALLED.
- S. E. Woosley and T. A. Weaver (1995), supernova yields; K. Lodders (2003), condensation temperatures and solar abundances; M. Asplund et al. (2009), solar abundances. All RECALLED, tables not read (GAP).

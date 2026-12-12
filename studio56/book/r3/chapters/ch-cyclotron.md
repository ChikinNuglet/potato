<a id="the-cyclotron"></a>
<a id="cyclotron"></a>

After a wormhole, anything looks small. This is the smallest test in the book on purpose, and the one with the cleanest answer key: a cyclotron, the round particle accelerator Ernest Lawrence and Stanley Livingston got working in 1931, with numbers that have been printed in history books ever since.

The reason to build it was not the machine. It was the shelf. Until this test, nothing on the studio's shelf carried an electric charge or made a field in empty space. The crew checked before building, the way the studio always does: a search of the shelf for electron, proton, ion, particle, Lorentz, vacuum and magnetic came back empty, or "material only". Magnets existed as things you could pick up. Nothing yet knew what a magnet does to a proton.

ChikinNuglet's brief was three short instructions, and the third is the one every report in this book is trying to obey:

> "add the missing cyclotron pieces ... keep it small ... tell me in plain words whether it passed"

It passed. On the second try. The first try is in here too.


<a id="plate-cyclotron"></a>

## what we built

A new shelf piece, `charges.mjs`. It moves charged particles under the Lorentz force, the push a magnetic and an electric field give a moving charge, stepped with the Boris method from 1970, which has one great virtue: in a pure magnetic field it keeps a particle's energy exactly. The constants are CODATA 2018. There is no air. Speeds stay under 2 % of light, so nothing relativistic is needed, and the piece warns if anything goes past 5 %.

Gravity is left out on purpose. A proton's weight is about 1e-26 N. The magnetic force on it is about 1e-14 N. That is twelve powers of ten, and leaving it in would only have slowed the run down.[^gravity]

The machine itself is two hollow D-shaped electrodes (the "dees") in a uniform magnetic field, with a gap between them. A voltage across the gap flips back and forth at a set frequency, with no field inside the dees. An ion is kicked across the gap, curls round half a circle inside a dee, arrives back at the gap just as the voltage has flipped, gets kicked again, and curls round a slightly wider half circle. It spirals outward, faster every half turn, until it reaches a collector at the edge.

{{pic pics-r3/cyclotron-magnet.webp | Drawn by the studio's pen from the run: the magnet cut through, yoke, poles, coils round each pole, and the thin vacuum box between, field straight up.}}

## three checks, rules first

Each check had its pass rule written down before it ran. Each run took about 0.3 seconds.

**Check 1: the spin rate.** A proton in 1 tesla, no electric field, followed for 100 turns at 2,000 steps a turn. The exact answer is qB/(2 pi m) = 15.245186 MHz. The studio gave 15.245174 MHz. The error is -8.2e-7, under a rule of 1e-4, and the speed drifted by -7.7e-15. PASS.

{{pic pics-r3/cyclotron-turn.webp | Why it turns: the push is always square to the speed, so it bends the path into a circle. A proton in 1 T, timed.}}

**Check 2: the widening spiral.** An H2+ ion (two protons sharing one electron) in 1.3 T, with 1,000 V across a 1 mm gap, starting at rest in the middle of the gap, 4,000 steps a turn. The radius of each half circle was measured with a ruler: the width across, from one gap exit to the next. The law says r = sqrt(2 m K)/(q B), where K is the ion's energy. The rule: the spiral widens every half turn, the ruler matches the law within 1 % from the third half turn on, and the average gain per crossing is within 5 % of 1,000 eV.

| half-turn | energy | ruler | law | difference |
|---|---|---|---|---|
| 1 | 488 eV | 3.442 mm | 3.473 mm | -0.91 % |
| 3 | 2,475 eV | 7.805 mm | 7.821 mm | -0.20 % |
| 21 | 20,344 eV | 22.418 mm | 22.424 mm | -0.03 % |
| 41 | 40,243 eV | 31.534 mm | 31.538 mm | -0.01 % |
| 79 | 77,941 eV | 43.887 mm | 43.891 mm | -0.008 % |

The spiral widened at every one of 79 half turns. From the third on, the ruler matched the law to within 0.20 %. The first was 0.9 % off, where the ion starts from rest in the middle of the gap. The average gain was 993.5 eV a crossing against an ideal 1,000, because the ion takes a moment to cross a gap whose push is changing while it crosses. PASS.

{{pic pics-r3/charts/cyclotron-0.webp | Chart. Each half-circle's radius, measured with a ruler, against the law r = sqrt(2 m K)/(q B) at the energy the ion actually has.}}

{{pic pics-r3/cyclotron-ruler.webp | The ruler against the law (0.20 % from half-turn 3), and the energies at the collector against Lawrence's.}}

One honest note about that 0.20 %. The first two half turns are left out of the worst-case figure by the code's own rule, with the reason written next to it: "slow and odd near the middle". The report says so, so that the 0.20 % is not read as covering every half turn.

**Check 3: Lawrence and Livingston.** Now the history. H2+ at 1 kV, one collector radius used for both of the first machine's magnets. The pass rule for the first attempt: the big magnet's energy within 5 % of 80 keV, the small magnet's within 5 % of 13 keV, and the resonance wavelength within 3 % of 76 m.

## the first attempt fails

Attempt 1 gave 73.9 keV against 80, and 10.5 keV against 13. FAIL, with the rules unchanged.

The cause took a little finding. "Reached the collector" had been measured from the centre of the machine. But the spiral's own centre sits a few millimetres off to one side of the machine's centre, because the ion starts in the gap and not in the middle. So the ions "arrived" at the collector early, at a smaller radius than they really were, and at a lower energy.

{{pic pics-r3/cyclotron-attempt1.webp | Attempt 1 failed by measuring from the machine's middle, not the spiral's; and one crossing of the gap.}}

The ruler that had just passed check 2 was the half-circle width, measured the spiral's own way. Attempt 1 used a new ruler instead: distance from the machine's centre. The crew's lesson is one line, and it is the same lesson the wormhole's first slow-particle check taught in the last chapter: measure with the ruler you have already validated, not a new one.

The failed attempt is kept, with its numbers, as written.[^first]

## the second attempt passes

Attempt 2 measured with the check-2 ruler, under a rule written before it ran: within 1 keV or 5 %.

{{pic pics-r3/charts/cyclotron-1.webp | Chart. Energies at the collector: attempt 1, attempt 2 and the energies Lawrence and Livingston reported.}}

| result | studio | reported | off by | verdict |
|---|---|---|---|---|
| big magnet, 13,000 gauss | 81.1 keV, after 40.5 turns | 80 keV | 1.1 keV, 1.3 % | PASS |
| small magnet, 5,200 gauss | 13.4 keV, after 6.5 turns | 13 keV | 0.4 keV, 3.3 % | PASS |
| resonance wavelength at 5,200 gauss | 75.65 m | about 76 m | 0.5 % | PASS |

All three checks pass.

{{pic pics-r3/cyclotron-radio.webp | The radio that drives it, one wave of 75.65 m, and what the spiral starts from.}}

## how strong the passes are

They are not equally strong, and the report ranks them itself.

The spin rate and the spiral are textbook laws. They test the code, not the world. A cyclotron that missed them would be a bug.

The 80 keV match is partly built in. The collector's radius, 4.45 cm (an 8.9 cm circle inside the reported chamber of about 4 to 4.5 inches), was set from the 80 keV result, so it is labelled FITTED. Matching 80 keV after you set the collector from 80 keV is not much of a surprise.

The real tests are the ones the fitting could not reach: that the ions actually get to the collector by themselves, that the same collector then gives the 13 keV result with the other magnet, and the 76 m resonance. Even there, the report adds one more caution: Lawrence's 13 keV was itself worked out by him from the magnet and the radius. So that match is physics agreeing with physics, plus a working machine.

## where the numbers came from

This is the part of the chapter that an earlier draft of this book got wrong, so it is said carefully here.

The run did not read Lawrence and Livingston's own papers. Its historical numbers came from secondary histories: the American Institute of Physics pages on the first cyclotron, and the National Academy of Sciences memoir of Livingston. Of the numbers above, only 80 keV, H2+ and the chamber of about 4.5 inches are in those pages, and they are labelled SOURCED. The 13,000 and 5,200 gauss magnets, the 76 m and the 13 keV are not in those pages. They are labelled RECALLED until the 1931 letter is read. Even the gap voltage has two sources that disagree: the memoir says about 1 kV, "an applied voltage of just 1 keV", and the AIP page says 1,800 V. The run used 1 kV.

So the honest sentence is the one the report uses: 81.1 keV against a reported 80, and 13.4 against a recalled 13.[^recalled]

## what failed

- **Attempt 1.** 73.9 and 10.5 keV, measured from the wrong centre. Kept.
- **The field is perfectly uniform.** Real cyclotrons needed a field that weakens a little toward the edge, to keep ions focused top to bottom. That was not built. Every ion starts in the middle plane, so vertical drift, the thing that loses ions in a real machine, was never tested.
- **No space charge, no speeds near light.** Particles do not push on each other, and there is no synchrocyclotron.
- **The collector is fitted** to the 80 keV result.
- **The run is numbers and plots.** The machine you can walk round came later, as an object in the Studio 56 hall (November 28), drawn from the same run; its field is the run's, its sizes mostly GUESS.

{{pic pics-r3/cyc-hall.webp | The cyclotron in the Studio 56 hall, November 28: on its pedestal beside the wormhole's stand, with its book. 73.5 kg of steel, copper and brass, weighed from each part's volume and density; sizes are GUESS except the 4.5 in chamber.}}

{{pic pics-r3/cyc-spiral-2.webp | Inside, 12 s into the show: the ion's spiral, drawn from the run re-run live in the page (H2+, 1.3 T, 1,000 V), one turn every 0.5 s, about 4.95 million times slower than real. It stops at the 4.45 cm collector at 81.05 keV, the same as the studio's run. The cutaway wedge and the red trace colour are ours.}}

What would change the verdict, in the report's words: a run with edge-weakening fields that loses ions to vertical drift, or the original paper turning out to report numbers that differ from the histories.

## what it means

The studio can now carry charge, and make fields in empty space, and the first thing it built with them behaved like the first machine anyone built with them. The shelf has a piece it did not have before, checked against a law and against history.

It is small, and that was the brief. In plain words, as asked: it passed, on the second try, and the first try is kept.

> potato: "a proton went round in circles and got faster. relatable."

full report: supplement S-cyclotron

[^gravity]: Twelve powers of ten between a proton's weight and the magnet's push. The proton does not notice gravity, and neither does the code.

[^first]: The failed first attempt is in the report with its own numbers, which is more than most first attempts get.

[^recalled]: "Recalled" here means the number came from memory rather than from the page. It is probably right. Probably is a label, not a source.

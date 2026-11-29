---
title: A DRAM column built from silicon switches, and what storing bits costs the Mac
date: 2026-11-25
status: PARTIAL
entries: memory-chip
---
# A DRAM column built from silicon switches, and what storing bits costs the Mac
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the runs' own files, 2026-11-28.*

## Abstract
Two tests asked whether the studio can build a memory chip the way a real one is built, and what such a chip costs the computer it runs on. Test 1 built one DRAM column. It has 8 cells, each a 30 fF capacitor behind one silicon switch, plus a folded bit-line pair, a precharge and equaliser, a sense amp made of real switches, and a NAND-gate row decoder. Every switch follows the EKV transistor law. All five checks passed on the first attempt. It stores and reads back 8 of 8 bits. Its read signal matches two published designs (194.1 mV vs 194 mV; 168.5 vs about 168 mV). Word line to bit-line split takes 3.43 ns against a typical DDR4-3200 tRCD of 11.25 ns (RECALLED; JEDEC's DDR4-3200 bins are 12.5-15 ns, and 3.43 ns passes either way). A read costs 42.4 fJ per bit against 112 fJ in an HBM2 study. Bits hold for 16.2-19.9 s against JEDEC's 64 ms refresh. Several of those passes are weak in ways stated below. Test 2 filled banks of the same column with 1, 4, 16 and 64 KB of random data and measured the chip process's memory from outside. Every bit read back exactly, and memory grows with size. But the fitted cost, 49.4 bytes of Mac memory per stored bit, is three times the 16.25 predicted, so test 2 fails its third rule. Overall the result is PARTIAL.

## 1. Question
ChikinNuglet, test 1: "build a memory chip in the studio. Use the processor pieces already on the shelf and real materials. Make it store and read back bits, then check it against published numbers for real memory chips (speed, power, how long bits hold). Duck it ... no fudging to fit."

Test 2: "does the studio chip's storage climb the Mac's own memory or stay flat? Write the pass rules and your prediction down first. Use the chip from the shelf, scaled up. Fill it with random TV static (no shortcuts) at 1 KB, 4 KB, 16 KB and 64 KB ... from the outside only ... read the static back and compare it with the original, bit for bit."

The first test asks whether the studio's silicon law and switch can make working memory. The second asks a plainer question about any simulation: what does keeping simulated state cost the machine running it?

## 2. Method
**Test 1, the column (chip.mjs).** The setting is a bench at 300 K with DDR4 supply voltages: 1.2 V core and a 2.5 V word-line pump (JEDEC values). The parts:
- **Switch.** The symmetric MOSFET law in EKV form (one smooth law for on, off and leaky), with velocity saturation. SiO2 permittivity 3.9 and electron inversion mobility 400 cm2/Vs (handbook); holes taken as one third (APPROX).
- **Cell.** 30 fF behind one access switch (1T1C). The source gives "on the order of 30 fF" (secondary).
- **Bit line.** 38.5 fF, from a patent example: 688 cells x 0.04 fF + about 11 fF.
- **Sense amp.** Two cross-coupled inverters, the drawn processor's latch rebuilt from real switches. Random mismatch is drawn from a Pelgrom constant.
- **Row picker.** The drawn processor's NAND gate as a 3-to-8 decoder.
- **Leak.** 1 fA per cell, a MEASURED INPUT from the same source.

The timer was fixed before the run. Equalise turns off at 0.5 ns. The word line ramps from 0 to 2.5 V over 1 ns, starting at 1.0 ns (ASSUMED ramp). The sense amp fires at 4.0 ns, the word line drops at 14 ns, and equalise turns back on at 15 ns. Probes log to record.json and analyze.mjs reads them afterwards. Nobody looked during the run, and the hold-time search used only the data-out pin. The run took about 4 minutes on the Mac.

| parameter | value | label |
|---|---|---|
| cell capacitance | 30 fF | SOURCED (secondary) |
| bit line | 38.5 fF | SOURCED (patent example, secondary) |
| cell leak | 1 fA | SOURCED (secondary), used as a measured input |
| access switch oxide / threshold | 5 nm / 0.8 V | GUESS (not found; fixed before the run) |
| logic switch oxide / threshold | 2.5 nm / 0.4 V | GUESS |
| Pelgrom A_VT | 3.5 mV.um | SOURCED (secondary: a conference slide, checked) |
| switch sizes, word-line ramp, timer | listed in chip.mjs | OURS |

Pass rules, written first:
1. Store and read back all 8 bits correctly.
2. Read signal within 10 % of two published charge-sharing designs.
3. Split time at most DDR4-3200's tRCD.
4. Energy per bit read within 10x of a published figure.
5. Every hold time at least 64 ms, with the middle value between 0.1 and 100 s.

**Test 2, the bank (bank.mjs).** The shelf's column was scaled up as a bank: 8 rows x C columns, with byte i in column i. Each column has its own sense amp with its own seeded mismatch. The data was random bytes from the Mac's crypto generator, saved as static-<n>KB.bin, and every bit went in through a simulated write and came out through a simulated read. A separate parent process read the chip process's resident memory from outside (`ps -o rss`) and the whole Mac's (`vm_stat`). The speed-up was allowed only if it passed an equality check against the shelf at 0.1 ps: every data-out bit identical, every cell within 1 mV.

The prediction was written before any run. Each bit is one 64-bit number (8 bytes). Each column also keeps 4 nodes and 4 mismatch numbers, which adds 64 bytes per column or 8 bytes per bit. The data in and out add 1/8 byte per bit each. Predicted total: about 16.25 bytes per stored bit.

Pass rules, written before any run:
1. 0 wrong bits at every size.
2. The climb after the fill grows with size (64 > 16 > 4 KB).
3. The fitted slope is within 2x of the prediction: 8-32 bytes per bit.

The whole-Mac number is reported but is not a rule. The runs used one background process (`nice 10`).

## 3. Results
**Test 1.**

| check | studio | published | rule | verdict |
|---|---|---|---|---|
| 1 store + read back | 8/8, read again 8/8 (a read restores the cell to 1.196 V), inverse pattern 8/8 | - | all correct | PASS |
| 2 signal, design A (40 fF cell, 300 fF line, 3.3 V supply) | 194.1 mV | 194 mV | 10 % | PASS (0.1 %) |
| 2 signal, design B (17 fF, 38.5 fF, 1.1 V) | 168.5 mV | ~168 mV | 10 % | PASS (0.3 %) |
| 3 word line to bit-line split | 3.43 ns worst | tRCD 11.25 ns (a typical DDR4-3200 figure, RECALLED; JEDEC DDR4-3200 bins are 12.5-15 ns) | <= tRCD | PASS (also under every JEDEC bin) |
| 4 energy per bit per read | 42.4 fJ (back-of-envelope before the run: 35) | 112 fJ (HBM2 row activation, Chatterjee et al. 2017) | within 10x | PASS (0.38x) |
| 5 hold time, 16 sense amps | 16.2-19.9 s, median 17.7 s | JEDEC refresh 64 ms; source: "hundreds of ms to tens of s" | all >= 64 ms, median 0.1-100 s | PASS |

{{fig memory-chip 0 | Read signal of the studio column against the two published charge-sharing designs.}}

{{fig memory-chip 1 | Hold time of each of the 16 sense amps (each with its own random mismatch). The JEDEC refresh is 0.064 s.}}

**Test 2.**

| size | bits | wrong bits | climb after fill | predicted | after read-back |
|---|---|---|---|---|---|
| 1 KB | 8,192 | 0 | 10.9 MB | 0.13 MB | 11.4 MB |
| 4 KB | 32,768 | 0 | 17.4 MB | 0.51 MB | 9.8 MB |
| 16 KB | 131,072 | 0 | 29.8 MB | 2.03 MB | 21.3 MB |
| 64 KB | 524,288 | 0 | 39.0 MB | 8.12 MB | -5.8 MB |

The fitted slope over the four sizes is 49.4 bytes of Mac memory per stored bit. Fill and read took about 1.1, 4.6, 18.5 and 74 minutes for the four sizes. The whole Mac (vm_stat) showed no signal: it moved between -9 and +93 MB with other apps running.

{{fig memory-chip 2 | The chip process's memory climb against bits stored: after the fill, after the read-back, and the prediction.}}

{{fig memory-chip 3 | The time-step check: worst cell difference against the shelf's 0.1 ps step. 2 ps passed and was used; 4 ps failed.}}

## 4. Checked against the answer key
- **Check 2** is close to charge conservation: the studio's 194.1 mV equals the plain charge-sharing formula to the printed digit. It proves the solver and switch pass the whole charge. It is not new physics.
- **Check 3** is weak. About 3 ns of the 3.43 ns is the fixed timer waiting to fire the sense amp. The column has no long word-line wire and no decoder delay, and the switch law leaves out mobility loss at high fields, so the time is optimistic.
- **Check 4** compares orders of magnitude only. The studio's bit line is shorter than HBM2's, and word-line pump and decoder energy are not counted.
- **Check 5** is mostly set by its input. The 1 fA leak is a measured input, so the hold time is roughly 30 fF x the voltage margin / 1 fA. What the simulation adds is the margin a real, mismatched sense amp needs (mismatches 2-37 mV in this run). There is also a miss on shape, which is not a pass rule. Every cell leaks the same, so the hold times spread only 16-20 s. Real chips spread over orders of magnitude, and a few leaky cells set the 64 ms refresh (Liu et al. 2013).
- **A side number** that supports the sources: with the word line off, the switch law alone leaks about 1e-11 fA. The real 1 fA must therefore come through the junction and GIDL paths the sources name, which are not modelled.
- **Test 2 against its prediction.** Rule 1 PASS (0/0/0/0). Rule 2 PASS (17.4 < 29.8 < 39.0 MB). Rule 3 FAIL (49.4 against an allowed 8-32).

## 5. Trial and error
1. **Test 1, first attempt, PASS 5 of 5** with the rules unchanged. *Lesson: a pass that is close to a conservation law proves the plumbing, not the physics. Say which kind of pass it is.*
2. **Test 2, time step, KEPT.** Bigger steps were tried to make 64 KB affordable. Against the shelf's 0.1 ps, the worst cell difference was 0.0009 mV at 0.5 ps, 0.002 mV at 1 ps and 0.03 mV at 2 ps (all pass), and 5.6 mV at 4 ps (fail). 2 ps was used, and the 4 ps failure is kept in equal-coarse.json. *Lesson: check a speed-up against the slow answer before using it.*
3. **Test 2, first analysis, REVERTED.** The first analyze.mjs read rules 2 and 3 on the memory after the read-back, which gave a slope of -37.85 bytes per bit and failed both. The written rule says "after the fill", and the garbage collector gives memory back after the read. The script was fixed to match the written rule after the numbers had been seen. The rule itself was not changed, and the first output is kept (results-after-read-basis.json). *Lesson: fixing a script to match its written rule is fine. Changing the rule after seeing the numbers is not. Keep both outputs.*
4. **Test 2, rule 3, FAIL.** Most of the 11 MB at 1 KB is the JavaScript engine waking up (compiled code, working space), not stored bits. From 16 KB to 64 KB alone, the climb adds 9.2 MB for 393,216 bits, about 24.5 bytes per bit, which is inside the band. That is an observation after the fact, not the rule, and the rule as written fails. *Lesson: predict the fixed start-up cost separately from the per-item cost.*

## 6. Limits
- The access switch's oxide and threshold were not found and are assumed. The Pelgrom constant comes from a conference slide (secondary). Mobility is a handbook range end (400 cm2/Vs).
- Several sources are secondary summaries (textbook examples, patent examples, a topic page). They are listed in SOURCES.md with that label.
- There is no real leaky-cell distribution and no temperature dependence, so the 64 ms refresh is not reproduced from first principles.
- Test 2 measured one process's resident memory. Memory pages and garbage collection make the small sizes noisy, and the whole-Mac figure shows nothing.
- What would change the verdict: a run with a published leaky-cell distribution (Liu et al.), a long word line modelled as RC, and measured access-switch numbers. For test 2, a prediction with the engine's start-up cost written in.

## 7. Files and data
- Test 1: `game/experiments/memory-chip/` (STUDIO-CHECK.md, SOURCES.md, chip.mjs, run.mjs -> record.json, analyze.mjs -> results.json, sideleak.mjs -> sideleak.json). About 4 minutes.
- Test 2: `game/experiments/memory-chip-2/` (STUDIO-CHECK.md with the prediction and rules, bank.mjs, equal.mjs -> equal.json / equal-coarse.json / equal-first.json, chipproc.mjs, measure.mjs -> measure.json, measure.log, analyze.mjs -> results.json, results-after-read-basis.json, static-*.bin, readback-*.bin).
- Notebook entry: [memory-chip](../#memory-chip); data in [notebook.json](../notebook.json).

## References
- J. Liu, B. Jaiyen, Y. Kim, C. Wilkerson and O. Mutlu, "An Experimental Study of Data Retention Behavior in Modern DRAM Devices", ISCA 2013, pp. 60-71. doi:10.1145/2485922.2485928.
- M. O'Connor et al., "Fine-Grained DRAM: Energy-Efficient DRAM for Extreme Bandwidth Systems", MICRO 2017 (HBM2: 1.21 pJ/bit activation, about 3.97 pJ/bit per access). doi:10.1145/3123939.3124545. https://research.nvidia.com/sites/default/files/pubs/2017-10_Fine-Grained-DRAM:-Energy-Efficient/oconnor_and_chatterjee.micro2017.pdf
- N. Chatterjee et al., "Architecting an Energy-Efficient DRAM System for GPUs", HPCA 2017 (row activation 112 fJ/bit, 1.8 nJ for a 2 KB row). doi:10.1109/HPCA.2017.58. https://research.nvidia.com/sites/default/files/pubs/2017-02_Architecting-an-Energy-Efficient/chatterjee.hpca2017.pdf
- JEDEC DDR4 standard: VDD 1.2 V, VPP 2.5 V, 64 ms refresh; DDR4-3200 tRCD 18 cycles = 11.25 ns is a typical retail-module figure (RECALLED, secondary sources); JEDEC's DDR4-3200 speed bins are 20, 22 or 24 cycles (12.5, 13.75 or 15 ns).
- Sense-amp offset from threshold mismatch: K.-M. Koo et al., "Modeling of Statistical Variation Effects on DRAM Sense Amplifier Offset Voltage", Micromachines 12:1145 (2021), https://pmc.ncbi.nlm.nih.gov/articles/PMC8537535
- Pelgrom A_VT 3.5 mV.um, CMOS65 NMOS (Wils & Tuinhout, via a CERN TWEPP 2013 slide, which reads "AVT = 3.5 mVµm ... CMOS65 NMOS matching"; SOURCED, secondary): https://indico.cern.ch/event/228972/contributions/1539553/attachments/378475/526400/TWEPP24sept2013Print.pdf
- Access-switch design (thick oxide, high threshold, qualitative): US patent 11302383, "Dynamic memory with sustainable storage architecture" (2022).
- Design A and design B answer keys (194 mV, ~168 mV): a textbook worked example and a US patent example, both read only as secondary summaries; the book and the patent number were not recorded (SOURCED, secondary, unnamed).
- Cell 30 fF and 1 fA leak: ScienceDirect topic page "Access Transistor" (textbook excerpt, secondary).
- Mobility: GlobalSpec reference, "Effective mobility", https://www.globalspec.com/reference/50098/203279/6-6-effective-mobility

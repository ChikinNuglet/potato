---
title: The drawn processor and its memory chip: a NAND computer drawn in pencil, swapped to silicon, run on the power room
date: 2026-11-25
status: PARTIAL
entries: drawn-processor, memory-chip
---
# The drawn processor and its memory chip: a NAND computer drawn in pencil, swapped to silicon, run on the power room
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the runs' own files, 2026-11-28.*

## Abstract
The question was whether the studio can build a whole computer from NAND gates, power it only from the power room's fire, and get a program's every step right, and then whether a memory chip can be built from the same machine's parts.

**The processor** is the Hack computer from the nand2tetris course, rebuilt in the studio's own code. It has 1,130 NAND gates and 48 register bits, drawn as pencil cells and swapped to 4,520 silicon switches. Its program is 75 words of Hack assembly. The program rolls a 16-bit dice, picks one of 64 idle moves for Potato's animation (never the same one twice running), and sets a mood from the supply voltage. The machine ran on a 3 kg sea-plastic fire from the power room. It woke at minute 19 and ran 41,411 cycles with 12,002,873 gate flips. Its 792-record log (790 move choices, plus a wake event and a rest event) was identical, record for record, to a plain reference run of the same program. Read back off a dusty paper page by lamp and photocell, the program had 25 misread dots, all fixed by spare dots.

**The memory chip** is one DRAM column built from the processor's parts. The NAND gate is the row decoder, and the processor's flip-flop, rebuilt from real switches, is the sense amp. It passed all five checks of its first test:
- it read back 8 of 8 bits;
- its read signal was 194.1 and 168.5 mV, against 194 and about 168 mV published;
- word line to bit-line split took 3.43 ns, against a typical 11.25 ns DDR4-3200 tRCD (RECALLED; JEDEC's DDR4-3200 bins are 12.5-15 ns, so it passes either way);
- a read cost 42.4 fJ per bit;
- bits held 16.2-19.9 s, against a 64 ms refresh.

Its second test filled up to 64 KB and read every bit back exactly. But it cost the Mac 49.4 bytes of memory per stored bit, against 16.25 predicted, which fails its own rule.

The status is PARTIAL because of that one failed rule. Main limits: the chip's leak rate was put in as a measured number, every cell leaks the same, and the chip is not yet wired in as the processor's working memory, which is still simulated as cells. The full chip report is [memory-chip](./?r=memory-chip).

## 1. Question
ChikinNuglet, the processor: "build it now, you are supposed to draw it on paper, swap the pencil marks for silicone ... the pencil uses graphite" / "we already have the pieces, you just need a free open source blueprint to copy". Later, "get what you need and hook it up, duck it ... free and open source, swap the materials", which led to reading the program off paper.

The chip: "build a memory chip in the studio. Use the processor pieces already on the shelf and real materials. Make it store and read back bits, then check it against published numbers for real memory chips (speed, power, how long bits hold). Duck it ... no fudging to fit." Then: "does the studio chip's storage climb the Mac's own memory or stay flat? Write the pass rules and your prediction down first."

This was one step in a chain: a power room, then one silicon switch, then a processor on the room's power, then memory from the processor's own parts. Each step asks whether something built gate by gate inside a simulation gives exactly the answers it should.

## 2. Method
### 2.1 The processor
- **Blueprint.** The Hack computer (nand2tetris, Nisan & Schocken), a 16-bit CPU made of NAND gates only. Its architecture was rebuilt in the studio's own code (`cpu.mjs`) and credited in ASSET-CREDITS.md before use. The course materials' licence was recorded as CC BY-NC-SA, RECALLED, to be checked.
- **Built.** 1,130 NAND gates, drawn as pencil cells with graphite wires (`draw.py`). 48 register bits as flip-flop cells (each counted as 4-6 NANDs, simulated as cells). The swap turns each NAND into 4 silicon switches (CMOS NAND), 4,520 switches in all, priced at about 1 fJ a flip (ESTIMATE, an assumed rule). Every add, and and branch is NAND gates evaluated one by one.
- **Program** (`potato.asm`, 75 words of ROM). A 16-bit linear-feedback shift register as the dice. A pick from 64 idle moves taken from Potato's animation data (`idles.json`), never the same twice running. A mood from the supply voltage: under 110 V "low_power", otherwise a coin flip between "nosy" and "unbothered".
- **Power.** The power room's star with 3 kg of sea-plastic fuel, lit from a match (`power-room/results-potatostar.json`, copied as `star.json`). The processor runs only while the bus is at or above 90 V.
- **Program on paper.** The program was printed as 2,100 dots with Hamming (7,4) spares: ink reads 25 and paper 245, threshold 135. It was read by a lamp and photocell with the noise raised 2.2x (standard deviation 22 x 2.2).
- **The check** (in `cpu.mjs`). The gate-level machine's whole life log is compared, as one string, with the log of a plain reference interpreter running the same ROM. The result is a single true or false (`matchesReference`). The run was sealed by `run.sh`, using the Node permission model: it reads only its folder and writes only results.json.

### 2.2 The memory chip, built from the processor's parts
- **The column** (`memory-chip/chip.mjs`). 8 cells, each a 30 fF capacitor behind one access switch (1T1C), on a folded bit-line pair: cells 0-3 on one line, 4-7 on the other. There is a precharge and equaliser.
- **From the processor.** The sense amp is the processor's flip-flop (two cross-coupled inverters), rebuilt from 2 n and 2 p real switches. The row picker is the processor's NAND gate as a 3-to-8 decoder (from the shelf's `switch.mjs`).
- **Every switch** is silicon with an SiO2 gate under the EKV transistor law, with velocity saturation.
- **Supply** is a bench supply at DDR4 voltages (1.2 V core, 2.5 V word-line pump), not the star.
- **The leak** is 1 fA per cell, put in as a measured number from the source. It is not computed from the device physics.
- **The timer** was fixed before the run: the word line ramps from 1.0 ns and the sense amp fires at 4.0 ns.
- Probes log to `record.json` and `analyze.mjs` reads them afterwards. The hold-time search used only the data-out pin.

**Test 1 pass rules** (written first):
1. Read back 8 of 8.
2. Signal within 10 % of two published designs.
3. Split time at most DDR4-3200's tRCD.
4. Energy within 10x of a published figure.
5. Every hold time at least 64 ms, with the median between 0.1 and 100 s.

**Test 2** (`memory-chip-2/`) scaled the column into a bank of 1, 4, 16 and 64 KB, filled with random bytes and read back. The chip process's memory was measured from outside. The prediction, written first, was 16.25 bytes of Mac memory per stored bit. Rules: 0 wrong bits; the climb grows with size; the fitted slope within 2x of the prediction (8-32 bytes per bit).

| parameter | value | label |
|---|---|---|
| processor blueprint | Hack (nand2tetris) | SOURCED (published spec) |
| NAND gates / register bits / switches | 1,130 / 48 / 4,520 | from the build |
| switch energy | ~1 fJ a flip | ESTIMATE |
| wake / low-power voltage | 90 V / 110 V | OURS |
| fuel | 3 kg sea plastic | OURS (power-room fuel dial) |
| paper noise | sd 22 x 2.2 | OURS |
| chip cell / bit line | 30 fF / 38.5 fF | SOURCED (secondary) |
| chip leak | 1 fA | SOURCED (secondary), put in as a measured input |
| access switch oxide / threshold | 5 nm / 0.8 V | GUESS (not found) |
| Pelgrom A_VT | 3.5 mV.um | UNVERIFIED |

## 3. Results
### 3.1 The processor on the star
The star's voltage first reaches 90 V at minute 19 (97.5 V). It peaks at 129.9 V at minute 24 and is last at or above 90 V at minute 140 (92 V).

{{fig drawn-processor 0 | The star's voltage over three hours, with the processor's 90 V wake line.}}

| quantity (results.json) | value |
|---|---|
| woke | t = 1,140 s (minute 19) |
| went to rest | t = 8,483 s (minute 141.4) |
| cycles | 41,411 |
| gate flips | 12,002,873 |
| switching energy | 1.2e-8 J (ESTIMATE, 1 fJ a flip) |
| records in the life log ("decisions") | 792: 790 move choices, plus 1 wake and 1 rest event |
| move choices by mood | nosy 380, unbothered 369, low_power 41 |
| matches the reference | true (all 792 records identical) |
| Mac time | 122 ms |
| program on paper | 2,100 dots; 25 misread by light; 25 fixed by spares; reads back exactly |

{{fig drawn-processor 1 | The 790 move choices by mood. Under 110 V the mood is low_power; above it, a coin picks nosy or unbothered.}}

{{fig drawn-processor 2 | The processor drawn in pencil.}}

### 3.2 The memory chip, test 1 (memory-chip/results.json)
| check | studio | published | rule | verdict |
|---|---|---|---|---|
| 1 store + read back | pattern 00110001 read 8/8, read again 8/8 (a read restores the cell to 1.196 V), inverse pattern 8/8; decoder correct | - | all correct | PASS |
| 2 signal, design A | 194.1 mV | 194 mV | 10 % | PASS (0.1 %) |
| 2 signal, design B | 168.5 mV | ~168 mV | 10 % | PASS (0.3 %) |
| 3 split time | 3.35-3.43 ns per read, worst 3.43 ns | tRCD 11.25 ns (a typical DDR4-3200 figure, RECALLED; JEDEC bins 12.5-15 ns) | <= tRCD | PASS (also under every JEDEC bin) |
| 4 energy per bit read | 42.4 fJ (range 42.4-42.6) | 112 fJ (HBM2 study, Chatterjee et al. 2017) | within 10x | PASS (0.38x) |
| 5 hold time, 16 sense amps | 16.22-19.90 s, median 17.66 s | JEDEC refresh 64 ms | all >= 64 ms, median 0.1-100 s | PASS |

{{fig memory-chip 0 | The chip's read signal against the two published charge-sharing designs.}}

{{fig memory-chip 1 | Hold time of each of the 16 sense amps, each with its own random mismatch (2-37 mV). The JEDEC refresh is 0.064 s.}}

### 3.3 The memory chip, test 2 (memory-chip-2/results.json)
| size | wrong bits | climb after fill | predicted |
|---|---|---|---|
| 1 KB | 0 | 10.9 MB | 0.13 MB |
| 4 KB | 0 | 17.4 MB | 0.51 MB |
| 16 KB | 0 | 29.8 MB | 2.03 MB |
| 64 KB | 0 | 39.0 MB | 8.12 MB |

The fitted slope is 49.4 bytes per bit. Rule 1 PASS, rule 2 PASS, rule 3 FAIL (outside 8-32). Most of the 11 MB at 1 KB is the JavaScript engine starting up, not stored bits. The full analysis is in the [memory-chip report](./?r=memory-chip).

{{fig memory-chip 2 | Test 2: the chip process's memory climb against bits stored, with the prediction.}}

## 4. Checked against the answer key
| result | answer key | verdict |
|---|---|---|
| processor's life log | a plain reference interpreter running the same ROM | PASS: all 792 records identical |
| program read off paper | the original program | PASS: reads back exactly |
| processor architecture | the Hack computer's published spec | used as the blueprint |
| chip read signal | published charge-sharing designs A and B | PASS, but close to charge conservation: it proves the solver passes the whole charge, not new physics |
| chip speed | DDR4-3200 tRCD | PASS, weak: about 3 ns of the 3.43 ns is the fixed timer waiting to fire the sense amp |
| chip energy | HBM2 row-activation study | PASS, order of magnitude only |
| chip hold time | JEDEC 64 ms | PASS, but mostly set by the 1 fA leak that was put in |
| chip test 2 | the prediction written before the runs | FAIL on rule 3 (49.4 vs 8-32 bytes per bit) |

**Checking ChikinNuglet's summary against the files.**
- **"790 of 790 tests".** The file does not run 790 separate tests. It compares the whole log once, and that log has 792 records: 790 move choices, plus the wake and rest events. All 792 match. DONE.md says 790 choices and 132 ms; results.json says 792 decisions and 122 ms. Both counts are right for what they count. The 132 and 122 ms are Mac timings from different runs, and the file's 122 ms is used here.
- **"Read signal 194.1 and 168.5 mV against 194 and 168"** matches the file. The second published figure is "~168" in the source.
- **"Speed 3.4 ns"** is the file's worst case of 3.43 ns. Reads ranged 3.35-3.43 ns.
- **"Holding time 16 to 20 seconds"** is the file's per-sense-amp search: 16.22 to 19.90 s, median 17.66 s.
- **"Passed all five checks"** is true of test 1. Test 2 is separate and failed its third rule.

## 5. Trial and error
1. **Processor run 1, PASS.** The program was held in cells and run on the star: 792 records, all identical to the reference.
2. **Processor run 2, PASS.** The program was read off a dusty page by light: 25 misreads, all fixed by the Hamming spares. *Lesson: plan spares into anything read by a sensor.*
3. **Chip test 1, first attempt, PASS 5 of 5**, with the rules unchanged. *Lesson: say which kind of pass it is. A pass close to a conservation law proves the plumbing, not the physics.*
4. **Chip test 2, time step, KEPT.** 2 ps passed the equality check against the shelf's 0.1 ps (0.03 mV). 4 ps failed (5.6 mV) and is kept on record.
5. **Chip test 2, first analysis, REVERTED.** The script first read the memory after read-back, while the written rule says after the fill. The script was fixed to match the rule after the numbers had been seen, and the first output is kept. The rule was not changed.
6. **Chip test 2, rule 3, FAIL.** *Lesson: predict the fixed start-up cost separately from the per-item cost.*

## 6. Limits
- **The leak was put in, not computed.** The chip's 1 fA per cell is a measured number from the source, not derived from the device physics. So the hold time is roughly 30 fF x the voltage margin / 1 fA. What the simulation adds is the margin the mismatched sense amp needs. The switch law alone, with the word line off, leaks only about 1e-11 fA (sideleak.json). The real 1 fA must come through junction and GIDL paths, which are not modelled.
- **Every bit leaks the same.** There is no cell-to-cell spread, so hold times spread only 16-20 s. Real chips spread over orders of magnitude, and a few leaky cells set the 64 ms refresh (Liu et al. 2013).
- **The chip is not yet the processor's memory.** It is built from the processor's parts, but the processor's run used RAM simulated as cells, not gate-level decoders and not the chip column. The chip ran on a bench supply at DDR4 voltages, not on the star.
- **Assumed switch numbers.** The access switch's oxide and threshold were not found, and the Pelgrom constant is unverified.
- **The reference.** It is the same program run without gates. The match proves the gate machine computes exactly what the program says. It does not test the program's design.
- **Lumped parts.** The power room under the processor is lumped (one temperature per part; lamps as resistors). The switching energy is an estimate and is not fed back into the room's books.
- **Graphite** (pencil) is a logged gap on the shelf. The swap to silicon is an assumed, priced rule, not a simulation of making a chip.
- **Held back.** Other runs on the power room (the box run) and anything beyond this processor and its program are held back and not part of this report.

## 7. Files and data
- Processor: `game/experiments/drawn-processor/` (STUDIO-CHECK.md, DONE.md, cpu.mjs, potato.asm, idles.json, run.sh, results.json, star.json, draw.py). Rerun: `sh run.sh` (about 0.1 s of compute).
- Power: `game/experiments/power-room/results-potatostar.json`.
- Chip test 1: `game/experiments/memory-chip/` (STUDIO-CHECK.md, SOURCES.md, chip.mjs, run.mjs -> record.json, analyze.mjs -> results.json, sideleak.json). About 4 minutes.
- Chip test 2: `game/experiments/memory-chip-2/` (STUDIO-CHECK.md, bank.mjs, equal*.json, measure.json, results.json, results-after-read-basis.json).
- Notebook entries: [drawn-processor](../#drawn-processor), [memory-chip](../#memory-chip); data in [notebook.json](../notebook.json). Full chip report: [memory-chip](./?r=memory-chip).

## References
- N. Nisan and S. Schocken, *The Elements of Computing Systems* (MIT Press), and the nand2tetris course materials (the Hack computer specification). MIT Press, 2005; 2nd edition 2021.
- J. Liu, B. Jaiyen, Y. Kim, C. Wilkerson and O. Mutlu, "An Experimental Study of Data Retention Behavior in Modern DRAM Devices", ISCA 2013, pp. 60-71. doi:10.1145/2485922.2485928.
- N. Chatterjee et al., "Architecting an Energy-Efficient DRAM System for GPUs", HPCA 2017 (DRAM row activation 112 fJ/bit). doi:10.1109/HPCA.2017.58. https://research.nvidia.com/sites/default/files/pubs/2017-02_Architecting-an-Energy-Efficient/chatterjee.hpca2017.pdf
- M. O'Connor et al., "Fine-Grained DRAM: Energy-Efficient DRAM for Extreme Bandwidth Systems", MICRO 2017 (HBM2 about 3.97 pJ/bit per access). doi:10.1145/3123939.3124545. https://research.nvidia.com/sites/default/files/pubs/2017-10_Fine-Grained-DRAM:-Energy-Efficient/oconnor_and_chatterjee.micro2017.pdf
- JEDEC DDR4: VDD 1.2 V, VPP 2.5 V, 64 ms refresh; DDR4-3200 tRCD 11.25 ns is a typical retail-module figure (RECALLED, secondary sources); JEDEC's DDR4-3200 bins are 12.5, 13.75 or 15 ns.
- Chip sources (cell 30 fF, leak 1 fA, designs A and B, Pelgrom constant), each with its label: `game/experiments/memory-chip/SOURCES.md`.

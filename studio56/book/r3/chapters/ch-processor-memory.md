<a id="the-processor-and-memory-chip"></a>
<a id="drawn-processor"></a>

The cyclotron taught the shelf what a charge is. This chapter puts charges to work on the most ordinary job in the world: computing. A computer, drawn in pencil, swapped to silicon, run on a fire, and then a memory chip made from its spare parts.

It was one step in a chain. First the power room (the basics chapter has it), then one silicon switch, then a processor running on the power room's power, then memory built out of the processor's own pieces. Every step asks the same question: if you build a thing gate by gate inside a simulation, does it give exactly the answers it should?

On the evening of 21 November 2026, ChikinNuglet made the case for building it at all, in a run of short messages:

> "no, build it now, you are supposed to draw it on paper, swap the pencil marks for silicone"

> "the pencil uses graphite"

> "it just needs to be one claude"

> "enough to run potato"

> "we already have the pieces, you just need a free open source blueprint to copy"

One Claude would be a lot of computer. What got built was considerably less than one Claude, and considerably more than nothing.

{{slot plate-processor}}

## the blueprint

The free, open blueprint was the Hack computer from the nand2tetris course (Nisan and Schocken): a 16-bit processor made entirely of NAND gates, taught in classrooms precisely because you can build the whole thing from one kind of part. The studio rebuilt its architecture in its own code and credited it before using it. The course materials' licence was recorded as CC BY-NC-SA, labelled RECALLED and still to be checked.

The studio's version has 1,130 NAND gates and 48 register bits. The gates were drawn as pencil cells joined by graphite wires. Then the swap: each NAND became 4 silicon switches, the standard way a NAND is made in a real chip, for 4,520 switches in all, priced at about 1 femtojoule a flip. That price is an ESTIMATE, an assumed rule, and is labelled so. Every add, every "and" and every branch in the machine is NAND gates evaluated one at a time.

{{pic pics-r3/processor-switch.webp | Drawn by the studio's pen: one silicon switch cut open. Source, drain, the gate on its glass; a thin skin of charge joins them when the gate is up.}}

Graphite, it turned out, is not on the shelf. It is a logged gap, and the swap from pencil to silicon is an assumed, priced rule, not a simulation of making a chip.[^graphite]

## the program

The program is 75 words of Hack assembly, and it does one thing. It rolls a 16-bit dice (a linear-feedback shift register), uses the roll to pick one of 64 idle moves from Potato's animation data, never the same one twice running, and sets a mood from the supply voltage. Under 110 V, the mood is "low_power". Above it, a coin flip decides between "nosy" and "unbothered".

That is the whole job. A computer built from scratch, whose only purpose in life is to decide how a potato should fidget.[^1]

## the fire

The processor has no wall socket. It runs on the power room's star: 3 kg of sea-plastic fuel, lit from a match. It is only allowed to run while the power bus is at or above 90 V.

The star's voltage first reached 90 V at minute 19 (97.5 V). It peaked at 129.9 V at minute 24, and was last at or above 90 V at minute 140 (92 V). The processor woke at 1,140 seconds, minute 19, and went to rest at 8,483 seconds, minute 141.4.

{{pic pics-r3/charts/drawn-processor-0.webp | Chart. The star's voltage over three hours, with the processor's 90 V wake line.}}

In between it ran 41,411 cycles and flipped gates 12,002,873 times. By the assumed price of 1 femtojoule a flip, that is 1.2e-8 J of switching energy, which is not fed back into the power room's books (the report says so). The whole life took 122 ms of real time on the Mac.

It made 790 move choices: 380 nosy, 369 unbothered and 41 low_power, the low-power ones whenever the bus sat under 110 V.[^mood]

{{pic pics-r3/charts/drawn-processor-1.webp | Chart. The 790 move choices by mood. Under 110 V the mood is low_power; above it, a coin picks nosy or unbothered.}}

## the check

The check is in the code, and it is strict. The gate-level machine's whole life log is compared, as one string, with the log of a plain reference interpreter running the same program. The result is a single true or false.

It was true. The log has 792 records (790 move choices, plus one wake event and one rest event), and all 792 are identical to the reference, record for record.

The run was sealed: it could read only its own folder and write only its own results file.

There is one correction worth keeping, because it is exactly the kind of thing this book is about. A summary of the run once said "790 of 790 tests". The file does not run 790 separate tests. It compares the whole log once, and that log has 792 records. Both "790" and "792" are right for what they count. The crew's notes give 132 ms and the results file 122 ms; they are timings from different runs, and the file's number is the one used.

What the reference proves is also said plainly. It is the same program run without gates. So the match proves the gate machine computes exactly what the program says. It does not test whether the program was a good idea.

## the program on paper

Then ChikinNuglet asked for the program itself to come off paper:

> "get what you need and hook it up, duck it ... free and open source, swap the materials"

The program was printed as 2,100 dots, with Hamming (7,4) spare dots woven in so that a reader can correct its own mistakes. Ink reads 25, paper 245, and the threshold is 135. It was read back by a lamp and a photocell, on a dusty page, with the noise raised to 2.2 times normal.

{{pic pics-r3/processor-dots.webp | Its dice (a 16-bit ring from the program) and the program itself as 2,100 dots on paper, read back by lamp.}}

25 dots were misread by the light. All 25 were fixed by the spares. The program read back exactly.

The lesson the crew wrote down is good engineering in seven words: plan spares into anything read by a sensor.

<a id="plate-processor"></a>

## the memory chip

<a id="memory-chip"></a>

ChikinNuglet's next brief was specific about how not to cheat:

> "build a memory chip in the studio. Use the processor pieces already on the shelf and real materials. Make it store and read back bits, then check it against published numbers for real memory chips (speed, power, how long bits hold). Duck it ... no fudging to fit."

The chip is one column of DRAM, the kind of memory in almost every computer: 8 cells, each a 30 femtofarad capacitor behind one access switch, on a folded pair of bit lines (cells 0 to 3 on one, 4 to 7 on the other), with a precharge and an equaliser. The parts came from the processor. The sense amplifier that reads a cell is the processor's own flip-flop, two cross-coupled inverters, rebuilt from real switches. The row picker is the processor's NAND gate, wired as a 3-to-8 decoder. Every switch is silicon with an oxide gate, under the EKV transistor law with velocity saturation.

The supply is a bench supply at DDR4 voltages (1.2 V core, a 2.5 V word-line pump), not the star. The cell's leak is 1 femtoamp, put in as a measured number from the source, not worked out from the device physics. And the timer was fixed before the run: the word line ramps from 1.0 ns and the sense amp fires at 4.0 ns.

{{slot plate-memory}}

### test 1: five checks, rules first

| check | studio | published | rule | verdict |
|---|---|---|---|---|
| store and read back | pattern 00110001 read 8 of 8, read again 8 of 8, inverse pattern 8 of 8 | | all correct | PASS |
| read signal, design A | 194.1 mV | 194 mV | within 10 % | PASS (0.1 %) |
| read signal, design B | 168.5 mV | about 168 mV | within 10 % | PASS (0.3 %) |
| split time (word line to bit line) | 3.35 to 3.43 ns, worst 3.43 ns | 11.25 ns, a typical DDR4-3200 tRCD (RECALLED; JEDEC's bins are 12.5 to 15 ns) | at most tRCD | PASS, also under every JEDEC bin |
| energy per bit read | 42.4 fJ | 112 fJ (an HBM2 study, Chatterjee and others, 2017) | within 10x | PASS (0.38x) |
| hold time, 16 sense amps | 16.22 to 19.90 s, median 17.66 s | JEDEC refresh 64 ms | all at least 64 ms, median 0.1 to 100 s | PASS |

Five of five, first attempt, rules unchanged. Then the report does the thing that makes it worth reading: it marks down its own passes.

- **The read signal** is close to charge conservation: 194.1 mV is exactly what the plain charge-sharing formula gives, to the printed digit. It proves the solver and the switch pass the whole charge. It is not new physics.
- **The speed** is weak. About 3 ns of the 3.43 ns is the fixed timer waiting to fire the sense amp. There is no long word-line wire, no decoder delay, and the transistor law leaves out mobility loss at high fields, so the time is optimistic.
- **The energy** compares orders of magnitude only. The studio's bit line is shorter than HBM2's, and the pump and decoder energy are not counted.
- **The hold time** is mostly set by its input: the 1 femtoamp leak that was put in. Roughly, hold time is 30 fF times the voltage margin divided by 1 fA. What the simulation adds is the margin a real, mismatched sense amp needs (mismatches of 2 to 37 mV in this run). There is also a miss on shape, which is not a pass rule: every cell leaks the same, so the hold times spread only from 16 to 20 s. Real chips spread over orders of magnitude, and a few leaky cells set the 64 ms refresh.

{{pic pics-r3/charts/memory-chip-0.webp | Chart. The chip's read signal against the two published charge-sharing designs.}}

{{pic pics-r3/charts/memory-chip-1.webp | Chart. Hold time of each of the 16 sense amps, each with its own random mismatch (2-37 mV). The JEDEC refresh is 0.064 s.}}

A side number backs up the sources: with the word line off, the transistor law alone leaks only about 1e-11 femtoamps. So the real 1 femtoamp has to come through the junction and GIDL paths the sources name, which are not modelled.

The crew's lesson is a line this book keeps coming back to: a pass that is close to a conservation law proves the plumbing, not the physics. Say which kind of pass it is.

### test 2: does a world fit in a Mac?

Then ChikinNuglet asked the question that turned into the chip's only fail:

> "does the studio chip's storage climb the Mac's own memory or stay flat? Write the pass rules and your prediction down first."

The column was scaled up into a bank of 1, 4, 16 and 64 KB, filled with random bytes and read back, while the chip process's memory was measured from outside. The prediction, written first: 16.25 bytes of Mac memory per stored bit. The rules: no wrong bits; the climb grows with size; the fitted slope within 2 times the prediction, so 8 to 32 bytes per bit.

To make 64 KB affordable, bigger time steps were tried first, each checked against the shelf's slow 0.1 picosecond answer. The worst cell differed by 0.0009 mV at 0.5 ps, 0.002 mV at 1 ps and 0.03 mV at 2 ps (all passing), and 5.6 mV at 4 ps (failing). 2 ps was used, and the 4 ps failure is kept.

{{pic pics-r3/charts/memory-chip-3.webp | Chart. The time-step check: worst cell difference against the shelf's 0.1 ps step. 2 ps passed and was used; 4 ps failed.}}

| size | bits | wrong bits | climb after fill | predicted |
|---|---|---|---|---|
| 1 KB | 8,192 | 0 | 10.9 MB | 0.13 MB |
| 4 KB | 32,768 | 0 | 17.4 MB | 0.51 MB |
| 16 KB | 131,072 | 0 | 29.8 MB | 2.03 MB |
| 64 KB | 524,288 | 0 | 39.0 MB | 8.12 MB |

The fill and read took about 1.1, 4.6, 18.5 and 74 minutes for the four sizes. The whole Mac's memory showed no signal at all: it moved between -9 and +93 MB with other apps running.

Rule 1: PASS, no wrong bits. Rule 2: PASS, the climb grows (17.4, then 29.8, then 39.0 MB). Rule 3: FAIL. The fitted slope is 49.4 bytes per bit, outside the allowed 8 to 32.

{{pic pics-r3/charts/memory-chip-2.webp | Chart. Test 2: the chip process's memory climb against bits stored, with the prediction.}}

Why it failed is known. Most of the 11 MB at 1 KB is the JavaScript engine waking up (compiled code, working space), not stored bits. From 16 KB to 64 KB alone, the climb adds 9.2 MB for 393,216 bits: about 24.5 bytes a bit, which is inside the band. But that is an observation made after the fact, not the rule, and the rule as written fails. The lesson: predict the fixed start-up cost separately from the per-item cost.[^startup]

### the analysis that was put back

There is one more entry in the trial-and-error list, and it is the most important one in the chapter for how this studio works.

The first analysis script read rules 2 and 3 on the memory after the read-back. That gave a slope of -37.85 bytes per bit, and failed both rules. But the written rule says "after the fill", and the garbage collector gives memory back after the read. So the script was fixed to match the written rule, after the numbers had been seen. The rule itself was not changed, and the first output is kept in its own file.

The lesson, in the crew's words: fixing a script to match its written rule is fine. Changing the rule after seeing the numbers is not. Keep both outputs.

## what failed

- **Test 2, rule 3.** 49.4 bytes per bit against 8 to 32. The status is PARTIAL because of it.
- **The leak was put in, not computed.** The hold time mostly follows from it.
- **Every bit leaks the same,** so the hold times do not spread the way a real chip's do.
- **The chip is not yet the processor's memory.** It is built from the processor's parts, but the processor's run used memory simulated as cells, not gate-level decoders and not the chip column. And the chip ran on a bench supply, not on the star.
- **Assumed switch numbers.** The access switch's oxide and threshold were not found (GUESS), and the Pelgrom mismatch constant is unverified.
- **The power room is lumped** (one temperature per part, lamps as resistors), and the switching energy is an estimate not fed back into its books.
- **Graphite** is a logged gap.

## what it means

A computer built one gate at a time, on a fire, computed exactly what its program said, every step of its life. Its program came off a dusty page and corrected its own misreads. A memory chip built from its spare parts behaved like published memory chips, for reasons the report is careful to rank from "proves the plumbing" to "set by its input".

And then the chip found the edge of the whole idea. A world running on a Mac cannot hold more than the Mac, and the cost of each bit you put in it is not what you predict until you predict the cost of starting up separately. The prediction was written down first. It was wrong. The report says so in its abstract.

> potato: "a whole computer, a fire, one job: me, fidgeting. finally, priorities."

full report: supplement S-drawn-processor, supplement S-memory-chip

[^graphite]: The pencil had no graphite. The studio drew a computer with a pencil it had to assume.

[^1]: A computer built from scratch, powered by burning sea plastic, whose only job is deciding how a potato should fidget. This is the most Potato sentence in the book.

[^mood]: When the voltage was low, Potato was "low_power". The program was written that way. It is still the most accurate mood in the book.

[^startup]: Most of the memory went to the engine waking up, not to the bits. Anyone who has made coffee before answering an email will recognise the ratio.

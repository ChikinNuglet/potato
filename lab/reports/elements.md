---
title: The periodic table on the shelf: 118 elements, CIAAW 2024 weights, one source for every element number
date: 2026-11-27
status: PASS
entries: element-table
---
# The periodic table on the shelf: 118 elements, CIAAW 2024 weights, one source for every element number
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
Several studio pieces (rust, gas light, optics, the spectral camera, materials, fire) each kept their own copies of element numbers. Team The One Shelf built one table of all 118 elements (`game/assets3d/stock/elements.mjs`), each record carrying its standard atomic weight from CIAAW 2024, its density with state and condition, and the emission lines the studio's gas tubes use, every number labelled with its source. Six pieces were switched to read from it. The pass rule, set before the switch, was that a snapshot of 152 exports must come out byte-identical. It did, 152 of 152, and every control test gave the same output. 84 elements carry a standard atomic weight; 34 have none (no stable isotope). Three values in the old pieces disagreed with the table and were held for ChikinNuglet; on his word two were switched, including copper's density from 8790 to 8960 kg/m3, which makes the Lit Garage's coil wire 1.9 % heavier while its droop still matches theory to 0.3 %. A player lock list was added beside the table. Its limits: no melting points, resistivities or heat capacities yet, the iron and copper optical constants were not re-read, and nothing in the game calls the lock list yet.

## 1. Question
ChikinNuglet: "Go on the periodic table... light reads metal numbers from it." The aim was one table of all 118 elements that every other piece reads its element numbers from, so that a number is written once, with its source, and a correction reaches every piece at once.

## 2. Method

### 2.1 The table
`elements.mjs` holds 118 records, Z = 1 to 118. Each has:
- Z, symbol and name.
- The standard atomic weight as CIAAW prints it: a value with uncertainty or an interval, the abridged value, and which one the studio uses (interval elements calculate with the abridged value).
- Density in g/cm3 with its state, condition and a `predicted` flag.
- Where the studio uses an element directly: iron and copper optical constants (n + ik), and the tube lines of neon, helium, argon and mercury.

Lookups: `element()`, `molarMass(formula)`, `molarVolume()`, `densityKgM3()`.

| field | source | label |
|---|---|---|
| standard atomic weights | CIAAW, Standard Atomic Weights 2024 and Abridged Standard Atomic Weights 2024 (read 27 Nov) | SOURCED |
| densities | Wikipedia, List of chemical elements, and its "Densities of the elements" data page (WebElements, CRC 84th, Lange 15th) | SOURCED; 21 are that table's own predictions (flagged), 8 are ranges |
| gas or liquid state | the same data page for H, He, N, O, Ne, Ar, Cl, Hg, Br | SOURCED; F, Kr, Xe, Rn RECALLED (values agree) |
| tube line wavelengths | NIST Handbook of Basic Atomic Spectroscopic Data, strong lines | SOURCED (agree to 0.1 nm); Hg 491.6 nm RECALLED |
| tube line weights | the tube as the eye sees it | RECALLED |
| Fe and Cu n + ik | Johnson & Christy, moved from optics.mjs | SOURCED; Cu 704.5 nm row RECALLED |

Nothing in the table is a GUESS.

### 2.2 The switch
Six pieces were changed to read from the table instead of their own copies:

| piece | what it reads |
|---|---|
| rust.mjs | iron's molar volume, to the same 3 figures it had (7.09e-6 m3/mol) |
| gaslight.mjs | the gases' tube lines (mercury-argon mixes the two tables) |
| optics.mjs | Fe and Cu rows |
| spectral.mjs | the n + ik rows |
| materials.mjs | aluminium density (2700) and which materials are one element |
| fire.mjs | nothing changed in numbers at first (oxygen per kg held, see below) |

### 2.3 The pass rule, written before the switch
`same-check.mjs` snapshots every export of the six pieces plus fixed-seed runs (the rust dial in three climates, rust colour, every gas colour, every optics lookup dry and wet, the lamps, copper, iron and brass Fresnel at 0, 30, 60 and 80 degrees, every n + ik bin, all materials, the coil wire's numbers). Before and after must be byte-identical, and every control test must give the same output.

### 2.4 The lock list
`locks.mjs`, re-exported by the table. Its purpose in one line, in ChikinNuglet's words: "the world can still make anything, but steps for dangerous things (like a nuke) are never shown to players." It holds hazard categories only, with no procedures or quantities, and its test checks that it holds no digits at all.

## 3. Results
{{fig element-table 0 | Density of each element (solids and liquids), measured and predicted, as the table now holds them.}}

- 118 records; 84 with a standard atomic weight, 34 without (null with a reason: no stable isotope).
- The element test: 16 pass, 3 info (the three held differences).

{{fig element-table 1 | Snapshot entries unchanged by the switch: 152 before, 152 after, 152 on a second run.}}

The switch: 152 of 152 snapshot entries identical, the files byte-identical (`cmp`). The spectral, materials (60 of 62, the same two failing before), gases (27), firemotion (18), temperature (13) and electric (19) tests gave the same output, byte for byte.

### 3.1 The held differences and the copper correction
Three old values disagreed with the table. Switching them would change baked scenes, so they were held for ChikinNuglet:

| value | old | table | decision |
|---|---|---|---|
| fire.mjs oxygen per kg of cellulose | 1.185 (whole-number masses) | 6 x M(O2) / M(C6H10O5) = 1.1841 (-0.08 %) | switched |
| copper density (materials.mjs, wirerod.mjs) | 8790 kg/m3 (Engineering ToolBox) | 8960 kg/m3 (CRC / Lange; WebElements 8920) | switched |
| akaganeite molar volume (rust.mjs) | 24.9e-6 | 25.0e-6 | kept: "that rust holds salt" |

After the switch the snapshot gave 146 same and 6 different, only the expected ones (fire's fuels and oxygen, the copper materials, the copper wire's constants and mass per metre). The coil wire's mass per metre went from 0.015533 to 0.015834 kg/m (+1.9 %). The bend test's kept-angle errors were unchanged (0.4 / 0.4 / 2.5 %), and the cantilever droop moved from 4.809 mm (theory 4.795) to 4.902 mm (theory 4.888): the heavier wire droops more, and theory agrees to 0.3 % both times.

## 4. Checked against the answer key

| check | key | result | verdict |
|---|---|---|---|
| atomic weights | CIAAW 2024 tables | read into the table | SOURCED (no second check) |
| densities | the WebElements / CRC / Lange data page | read into the table | SOURCED |
| tube lines | NIST strong lines | agree to 0.1 nm | PASS |
| switch | byte-identical snapshot of 152 exports | 152 of 152 | PASS |
| control tests after the switch | their own earlier output | identical | PASS |
| copper droop after the density change | w L^4 / 8EI | 4.902 vs 4.888 mm | PASS (0.3 %) |
| lock list holds no digits | its own test | pass | PASS |

## 5. Trial and error
- **Snapshot every export before you refactor, then compare bytes.** It made the switch provable without opening a single page.
- **Each piece kept its old value to the figures it used** (for example iron's molar volume to 3 figures), so the switch changed nothing it was not meant to.
- **When a shared number changes, list what it moves and ask.** The three disagreements were held, not switched, until ChikinNuglet decided.
- **Baked files keep old numbers.** The paper-room fire and the coil's round-4 run were not re-baked; they still hold the old oxygen and copper values.
- **A changed shelf file can break a copied page.** `sync.py` in the Lit Garage had to copy the new table too, or the site page would break on its next sync (added, not run).

## 6. Limits
- The Fe and Cu optical constants were not re-read (the source files need a download, which needs ChikinNuglet's OK).
- No melting or boiling points, resistivities, heat capacities, n + ik of other metals, or lines for Na, Kr and Xe yet. `gas.mjs` and `electric.mjs` still keep some of their own numbers.
- No mass numbers for the 34 elements without a standard atomic weight.
- The lock list relies on things being tagged when added; its words are a floor, not a filter. Nothing in the game calls `isLocked()` yet.
- The post-switch snapshot (146 same, 6 different) is recorded in DONE.md; the saved `checks/after*.json` files are from the first switch, before the two held values were changed.
- No browser page was opened; the proof is that every export is identical, not a render.

## 7. Files and data
- Shelf: `game/assets3d/stock/elements.mjs`, `game/assets3d/stock/locks.mjs`; test `game/assets3d/stock/control/elements-test.mjs`.
- Project: `game/experiments/element-table/`: DONE.md, `same-check.mjs`, `checks/before.json`, `checks/after.json`, `checks/after1.json`. Before-copies of every changed piece in `game/assets3d/stock/before/`.
- Rerun: `node game/experiments/element-table/same-check.mjs` and `node game/assets3d/stock/control/elements-test.mjs`.
- On the site: [../notebook.json](../notebook.json), entry [element-table](../#element-table).

## References
- CIAAW (Commission on Isotopic Abundances and Atomic Weights). Standard Atomic Weights 2024; Abridged Standard Atomic Weights 2024. ciaaw.org.
- NIST Handbook of Basic Atomic Spectroscopic Data (strong lines of Ne, He, Ar, Hg).
- CRC Handbook of Chemistry and Physics, 84th edition; Lange's Handbook of Chemistry, 15th edition; WebElements (densities, via Wikipedia's data page).
- Johnson, P. B. & Christy, R. W. (1972). Optical constants of the noble metals. Physical Review B 6: 4370. doi:10.1103/PhysRevB.6.4370.

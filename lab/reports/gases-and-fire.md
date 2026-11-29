---
title: Heat a sheet of paper and watch what rises: gas, fire and a clay control
date: 2026-11-21
status: BUILT
entries: gases
---
# Heat a sheet of paper and watch what rises: gas, fire and a clay control
*Studio 56, ChikinNuglet. Written by Claude (Fair Copy) from the runs' own files, 2026-11-28.*

## Abstract
Before any flame was drawn, team The Updraft asked where heat goes in a room, when paper catches, and how a sheet that cannot burn behaves under the same heat. They built three shelf pieces: colour from temperature (`glow.mjs`), a 2D slice of room air where hot gas rises and smoke and steam move (`gas.mjs`), and a burning sheet and a candle (`fire.mjs`). One A4 sheet on a strip heated at 5 C/s caught at 56.6 s, when its hottest cell reached 233 C (the strip was at 303 C), burned in 6.9 s and peaked at 18 kW. The same sheet as clay, the control, reached 252 C and never caught. The flame stood 0.44 m against Heskestad's correlation of 0.53 m. The sheet's flame puffs at 3.3 Hz by 1.5/sqrt(D), and three tied candles at 10.6 Hz against published values of about 10-12 Hz. A kettle's steam clouded a few centimetres from the spout, and a dry-air control made no cloud. Mid-job ChikinNuglet ruled that "our gas is a cartoon": the sim decides how gas moves, and the look is flat colour bands. The main limits are the 2D slice, a burning cell held at about 900 C, and several combustion numbers taken from memory.

## 1. Question
Before drawing a flame, find out where the heat goes in a room, when paper catches, and how a clay control behaves. Then make the motion right and the look the game's own.

## 2. Method

### 2.1 Shelf pieces
- `glow.mjs`: `glow(T)` gives the colour of a body at temperature T; the Draper point (`DRAPER_C`) marks where glow becomes visible.
- `gas.mjs`: `air2d()`, a 2D slice of a room. Hot air rises and cool air sinks; smoke is carried; steam condenses to cloud when the air is saturated (`satDensity`).
- `fire.mjs`: `sheet()` (a sheet of fuel on the room grid, heated from an edge), `burnAir()` (burning cells use oxygen, release heat and soot), `candle()`, and the fuel and flame tables.

### 2.2 The runs
- **Paper room:** one A4 sheet of paper on a strip heated at 5 C/s, in a 1.5 x 1.05 m room slice. Probes record the sheet's hottest point, heat release, plume speed, door flows and oxygen every 0.5 s for 100 s.
- **Clay control:** the same run with the sheet made of clay (same heat, no fuel).
- **Candle:** a taper burning 6 g/h (about 72 W, a 4 cm flame); then three tapers tied together.
- **Kettle:** a 2 kW kettle at 0.89 g/s of steam, against a dry-air control (the same 100 C jet, no water).

### 2.3 Parameters
| number | value | label |
|---|---|---|
| paper ignition | 233 C | from the shelf (fire.mjs) |
| burning cell temperature | about 900 C | after McCaffrey (RECALLED); held, because the grid cannot make a 1 mm flame |
| puffing frequency | 1.5 / sqrt(D) | SOURCED as named (Trefethen & Panton; Cetegen & Ahmed, constants 1.5-1.68) |
| flame and room depths | 4 mm by the face; 0.5 m room | OURS (choices, not measurements) |
| heat of gasification, char share, soot yield, afterglow, scorch rate, flammable limit, flame feedback flux, cellulose rate constants | as in fire.mjs | from memory (logged as gaps) |
| steam drop size | 5 um | from memory |
| flicker amplitude, neck lick, puff size | 30 %, 0.08 D, 0.16 D | GUESS (drawn on the held flame) |

### 2.4 Pass rules
Controls run beside the real material (clay sheet, dry-air jet). The test files `stock/control/gases-test.mjs` (27 checks) and `firemotion-test.mjs` (18 checks, including that the clay control shows no flame, puff, curl or flakes) must pass. Flame height and puffing are compared with published correlations.

## 3. Results
{{fig gases 0 | Hottest point on the sheet: paper against the clay control, with the 233 C ignition line.}}

The paper's hottest cell crossed 233 C at 56.6 s, with the strip at 303 C, and the sheet caught. The clay control followed nearly the same curve and levelled at 252 C, and nothing happened. After the paper had burned, its char glowed dull red (about 630 C), then left a grey ash ghost.

{{fig gases 1 | Heat released by the burning sheet. It peaks at about 18 kW.}}

The run file records the peak heat release as 18,132 W at 60 s and the sheet burnt out at 63.5 s, 6.9 s after catching. Peak plume speed was 2.1 m/s.

{{fig gases 2 | Paper catches: the same run as the probes, 55-70 s, in the game's flat cartoon look.}}
{{fig gases 3 | Candles: one taper burns steady; three tied together puff.}}

- Flame height 0.44 m, against Heskestad's correlation 0.53 m.
- The A4 sheet puffs at 3.3 Hz (1.5 / sqrt(D)); the dying last 2 cm at about 10 Hz. Measured back off the bake, the drawn flame tip's strongest rhythm is 2.96 Hz against its own 3.02 Hz.
- One candle burns steady; three tied together puff at 10.6 Hz (Kitahata: about 10 Hz; Chen: 10-12 Hz).
- Kettle: clear for about 4-5 cm at the spout, then cloud, thinning as it rises. The dry-air control: no cloud (fog maximum 0 against 0.067 kg/m3). Water books: 3.547 g in, 3.546 g accounted.
- 800 C reads rgb(148, 42, 23), dull cherry. No glow up to 2000 C has blue above red (a test).
- Tests: gases 27 of 27, firemotion 18 of 18.

## 4. Checked against the answer key

| result | key | ours | verdict |
|---|---|---|---|
| paper catches, clay does not | the clay control | paper at 56.6 s; clay never (252 C peak) | PASS |
| flame height | Heskestad's correlation | 0.44 m vs 0.53 m | within 17 % |
| sheet puffing | 1.5-1.68 / sqrt(D) | 3.3 Hz (built on that law) | agrees by construction |
| three candles | Kitahata ~10 Hz; Chen 10-12 Hz | 10.6 Hz | agrees |
| plume speed against heat | Q^(1/3) in theory | ~Q^0.45 in the sim | each case within 25 %; the trend is off |
| steam cloud | the dry-air control | cloud vs none | PASS |
| water books (kettle) | in = accounted | 3.547 vs 3.546 g | PASS |

## 5. Trial and error
- **Always run the clay control beside the real material.** It shows which part is the heat and which part is the stuff.
- **A held flame can still flicker.** The sim holds a burning cell steady; seat 2 drew the puffing on top at the sourced frequency and measured it back off the bake (2.96 Hz against 3.02).
- **The realistic gas look was rejected.** ChikinNuglet, mid-job: "our gas is a cartoon, it will not look like normal gas" / "we can simulate the look with different colored pixels". The sim keeps the motion; the look is flat bands (`stock/cartoon.mjs`: smoke in 3 greys, flame in 4 heats, steam in 2 whites). Lesson: physics for motion, the house style for the look.
- **Ash never rides the plume here.** It forms only after its row's flame has passed, so every flake falls, though the 2 m/s plume could carry one.

## 6. Limits
- Everything is a 2D slice. Fire uses two chosen depths.
- A burning cell is held at about 900 C; no real 1 mm flame on this grid.
- The air does not swell when heated (door in equals door out exactly).
- Plume speed grows about Q^0.45 against Q^(1/3) in theory.
- Several combustion numbers are from memory (listed in 2.3). The steam needed a global mass fixer (0.28 % a step) and a stand-in for the third dimension.
- Curl is drawn only; the physics of the burning sheet is untouched, on purpose, so the catch-time test still holds.
- The kettle's steam has not been redone in the cartoon look. The 25 fps clip aliases the 10 Hz candles (the candle clip runs at half speed).
- Nothing was tried in a browser game; no Potato near the fire.

## 7. Files and data
- Shelf: `game/assets3d/stock/glow.mjs`, `gas.mjs`, `fire.mjs`, `cartoon.mjs`; tests `stock/control/gases-test.mjs`, `firemotion-test.mjs`.
- Project: `game/experiments/gases/`: BUILD.md, `paperroom.json`, `paperroom-clay.json`, `kettle.json`, `PAPER-CATCHES.mp4`, `CANDLES.mp4`, DUCK.md.
- Rig: `blueprints/tools/paper-burn-room` (in the Agents' Book).
- On the site: [../notebook.json](../notebook.json), entry [gases](../#gases).

## References
- Heskestad, G. (1983). Luminous heights of turbulent diffusion flames. Fire Safety Journal 5: 103-108. doi:10.1016/0379-7112(83)90002-4. (The flame height correlation; the run files name only "Heskestad".)
- Cetegen, B. M. & Ahmed, T. A. (1993). Experiments on the periodic instability of buoyant plumes and pool fires. Combustion and Flame 93: 157-184. doi:10.1016/0010-2180(93)90090-P. (Citation checked; the constants 1.5-1.68 were not re-read in it.)
- Trefethen, L. M. & Panton, R. L. (1990). Some unanswered questions in fluid mechanics. Applied Mechanics Reviews 43: 153-170. doi:10.1115/1.3119167. (Named in the run files for the puffing frequency; that it is the source of the number was not checked.)
- Kitahata, H. et al., oscillation and synchronization of candle flames. (As named in the run files; probably J. Phys. Chem. A 113: 8164 (2009), not located by the free lookups, not checked.)
- Chen, T., Guo, X., Jia, J. & Xiao, J. (2019). Frequency and phase characteristics of candle flame oscillation. Scientific Reports 9: 342. doi:10.1038/s41598-018-36754-w.
- McCaffrey, B. J. (1979). Purely buoyant diffusion flames: some experimental results. NBSIR 79-1910, National Bureau of Standards. doi:10.6028/NBS.IR.79-1910. (Citation checked; the ~900 C taken from it is still RECALLED.)

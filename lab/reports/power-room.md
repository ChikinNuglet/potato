---
title: The power room: fire to steam to light, with every joule on the books
date: 2026-11-21
status: PASS
entries: power-room
---
# The power room: fire to steam to light, with every joule on the books
*Studio 56, ChikinNuglet. Written by Claude (team Second Seat) from the runs' own files, 2026-11-28.*

## Abstract
The power room is a lumped model of a whole small steam plant. A firebox heats a boiler drum, steam leaves through a choked nozzle onto an impulse wheel, the wheel turns a Faraday generator, and a copper loop carries the current to 30 LED lamps that light only by the current they actually get. The question was whether every joule adds up, and how much light a kilogram of fuel makes. In all 17 result files in the folder, energy in equals energy out plus energy stored, with 0.000 % unaccounted. A tenfold smaller step (0.002 s against 0.01 s) gives the same 5.773 lamp-hours per kg. Adding waste-heat loops more than doubles light per kilogram of wood, from 3.313 to 5.773 to 7.188 lamp-hours per kg. A single self-feeding fuel store (the "tiny star") reaches 15.851 lamp-hours per kg of wood and keeps 30 lamps going for about 53 hours on 100 kg. Sending lamp power to a seawater cell to lock up CO2 catches at most 0.3 % of the CO2 and leaves the lamps dark. That idea was rejected. The verdict is PASS on the books. The main limit is that no measured power room exists to compare the whole machine with: there is no answer key for the light-per-kilogram numbers, and several part shares are estimates.

## 1. Question
ChikinNuglet: "we are just providing the structure / we let the simulation do the rest" / "we use the fire to make steam, to make electricity" / "we are feeding the fire, we determine how hot it is ... it will have waste, that waste will be in the simulation. that waste will feed the fire" / "its still entropy i think, just managed".

The room is the studio's power supply. Later builds (the drawn processor) run on its volts, so its books have to close. The scored quantity is light per kilogram of fuel (lamp-hours per kg). Lamp-hours alone can be raised just by burning more.

## 2. Method
**Where.** One sealed basement boiler room: brick, concrete floor, sea level (101,325 Pa), 20 C still air. Nothing comes in but the fuel fed by the heat dial. Nothing leaves but heat through the walls.

**The chain** (`powerroom.mjs`, lumped parts, one temperature per part):
- **Firebox.** Burns wood at a set feed rate. Wood is 15.5 MJ/kg at 20 % moisture (FAO; dry 19.8). Char that falls unburnt can be raked back.
- **Boiler drum (steel).** The Antoine equation for vapour pressure, with the high-range constants 8.14019 / 1810.94 / 244.485 for 99-374 C, checked. The Watson relation gives the latent heat. A safety valve vents steam above the rated pressure.
- **Nozzle and wheel.** Ideal-gas choked flow for wet steam (n = 1.135, worked out here) onto an impulse wheel with torque 2 m (v - r w) r. The wheel runs at 15,000 rpm under a governor, with a nozzle loss of 10 % (GUESS).
- **Generator.** Faraday: emf = N B A w, with a ferrite C8 magnet (B 0.385 T, looked up) and 20 turns. Lenz drag on the wheel is k I.
- **Copper loop and lamps.** A series loop, I = emf / (R coil + R wire + R lamps). The lamps are taken at their rated resistance at 120 V.
- **Condenser.** Spent steam returns to water at 100 C and goes back to the drum.

**Waste loops** were added one at a time:
- condensate return, an economiser on the flue, and a char rake;
- an air preheater, a warm tank that dries the wood, and lagging;
- GaInP panels round the lamps (23.1 %, NIST);
- a thermophotovoltaic panel facing the fire (15 %, ESTIMATE).

**The tiny star** is one fuel store loaded once. It feeds itself by balance: a damper on boiler pressure, so no steam is vented by design. The fuel dial offers wood, floating sea plastic (36.2 MJ/kg: reasoned as PE/PP, with about 15 % lost for wet and salty pieces, ESTIMATE) and wax.

**The air loop** sends a share of the lamp power to a seawater electrolysis cell to lock CO2 as stone, with the hydrogen returned to the fire and a carbon ledger. It was run at 0, 50 and 100 % of lamp power.

**How it was run.** `run.sh` uses the Node permission model: the run reads its own folder and writes only results-TAG.json. The wall meter records 0.03-0.1 Mac milliseconds per world second. 120 world hours take about 12 s.

| parameter | value | label |
|---|---|---|
| wood heating value | 15.5 MJ/kg at 20 % moisture | SOURCED (FAO; the run did not record which FAO document) |
| sea plastic heating value | 36.2 MJ/kg | ESTIMATE (reasoned) |
| Antoine constants (99-374 C) | 8.14019, 1810.94, 244.485 | SOURCED, checked |
| ferrite C8 field | 0.385 T | SOURCED |
| nozzle loss | 10 % | GUESS |
| TPV efficiency | 15 % | ESTIMATE (record 29 % at 1207 C, recalled) |
| GaInP panel | 23.1 % | SOURCED (NIST, under a 1000 lux white LED, not sunlight) |
| LED light share | 35 % | ESTIMATE |
| boiler / flue / preheater shares | in code | ESTIMATE (marked in code) |
| electrolysis cost | ~11 MJ per kg CO2 (2 OH- per CO2 at ~2.5 V) | ESTIMATE |
| step | 0.01 s (checked against 0.002 s) | OURS |

**The pass rule** is the books. Energy in (fuel) must equal energy out plus energy stored in every run. Everything else is reported, not passed or failed.

## 3. Results
| run | fuel, feed, time | lamp-hours | lamp-hours per kg | unaccounted |
|---|---|---|---|---|
| 1, no loops | 7.5 kg wood, 2.5 kg/h, 3 h | 24.85 | 3.313 | 0.000 % |
| 2, condensate + economiser + char rake | same | 43.30 | 5.773 | 0.000 % |
| 2, step 0.002 s | same | 43.30 | 5.773 | 0.000 % |
| 2b, lean fire, loops off / on | 5.4 kg wood, 1.8 kg/h, 3 h | 8.08 / 15.98 | 1.497 / 2.959 | 0.000 % |
| 3, + all heat loops, panels, TPV | 7.5 kg wood, 3 h | 53.91 | 7.188 | 0.000 % |
| tiny star, 30 lamps | 100 kg wood | 1,585.06 | 15.851 | 0.000 % |
| tiny star, 10 lamps | 100 kg wood | 614.91 | 6.149 | 0.000 % |
| tiny star, sea plastic | 100 kg | 3,204.85 | 32.049 | 0.000 % |
| tiny star, wax | 100 kg | 3,734.58 | 37.346 | 0.000 % |

{{fig power-room 0 | Light per kilogram of fuel in each run (wood unless named; "star" is the self-feeding store with 30 or 10 lamps).}}

**Where the energy went (run 2).** Of 32.292 kWh of wood, 11.689 kWh left by the flue and 9.466 kWh went into the condenser. The drum lost 1.338 kWh, the jet 1.347 and friction 0.742, and 0.399 kWh became light. 8.399 kWh was still stored as heat at the end.

{{fig power-room 1 | Where 3 hours of wood went in run 2.}}

**The tiny star.** On 100 kg of wood, the 30-lamp star went out at minute 3,183 (53 h). The 10-lamp star ran to minute 3,691 (61.5 h) but gave far less light: 6.149 against 15.851 lamp-hours per kg. Keeping the boiler hot costs fuel whatever the load. The plastic star ran to minute 6,396 (107 h).

{{fig power-room 2 | Lamps lit over time for the 100 kg wood star, with 30 lamps and with 10.}}

{{fig power-room 4 | The tiny star (still from the run).}}

**The air loop** used 100 kg of sea plastic, which made 267 kg of CO2.

| share of lamp power to the cell | CO2 caught | stone | lamp-hours |
|---|---|---|---|
| 0 % | 0 kg (0 %) | 0 | 3,204.85 |
| 50 % | 0.4 kg (0.15 %) | 0.8 kg | 1,761.84 |
| 100 % | 0.8 kg (0.3 %) | 1.6 kg | 0 (lamps dark) |

The books were 0.000 % unaccounted in all three. DONE.md adds that even perfect filters would reach about 4 % at most.

{{fig power-room 3 | Air loop: lamp-hours left when lamp power goes to the CO2 cell.}}

## 4. Checked against the answer key
| result | answer key | verdict |
|---|---|---|
| energy books, every run | conservation of energy: in = out + stored | PASS: 0.000 % unaccounted in all 17 result files |
| step size | the same run at 0.002 s and 0.01 s | PASS: 5.773 and 5.773 lamp-hours per kg |
| part laws | textbook Antoine (constants checked), Watson, Faraday, choked flow | used as given; not checked part by part against measurements here |
| the whole machine's light per kg | none: there is no measured power room to compare with | no answer key |

The books passing proves the bookkeeping: no energy is created or lost between parts. It does not prove the lumped parts are realistic. For example, the run-2 chain turns 1.24 % of the fuel into lamp light (file: fireToLightPct). There is nothing to compare that with.

## 5. Trial and error
1. **Run 1, baseline:** 3.313 lamp-hours per kg.
2. **Run 2, KEPT:** 5.773. Heat that went up the flue and out the condenser comes back.
3. **Run 2b, KEPT:** a leaner fire gave 1.497 with loops off and 2.959 with loops on. Keeping the boiler hot costs fuel either way, and a lean fire wastes more of it. *Lesson: light per kilogram is the fair score, not lamp-hours.*
4. **Run 3, KEPT:** 7.188. This rests on two estimates, TPV at 15 % and the LED light share at 35 %, both marked in code.
5. **Tiny star, KEPT:** 15.851 lamp-hours per kg. Feeding by balance means no steam is vented by design.
6. **Air loop, REJECTED.** It caught 0, 0.15 and 0.3 % of the CO2. The run's explanation: about 11 MJ of electricity per kg of CO2 (ESTIMATE), and only a few percent of the star's fuel becomes electricity. The plastic star's own ledger shows 32.2 kWh of generator electricity from 1,005.6 kWh of fuel: **3.2 %** (4.8 % counting the TPV panel's 15.7 kWh). SETTLED Dec 2 2026 (recipe library crew, rerun): DONE.md's old "about 1.6 %" was wrong (1.6 % is the TPV panel alone, or the cell's share at CELL 0.5); DONE.md now says 3.2 %. *Lesson recorded by the run: use the star's heat (about 98 % of the fuel) for chemistry, not its electricity. Unburning CO2 can never pay for itself.*
7. **0.8 kg vs ~10 kg: SETTLED Dec 2 2026 (recipe library crew, worked from powerroom.mjs and a rerun).** Both are right; they are two steps of one sum. The smoke made 100 kg x 0.73 kg C/kg x 44/12 = 267.7 kg CO2 (the run's 267). At CELL 1 the cell got 31.76 kWh = 114.3 MJ; at 2 x 96,485 C x 2.5 V / 0.044 kg = 10.96 MJ per kg CO2 (ESTIMATE) that electricity could split at most **10.4 kg** (the ~10 kg). But the tower only catches 1 - exp(-0.08 (1 + filters)) of what the alkali allows (K_FILTER 0.08, an ESTIMATE shape in powerroom.mjs), and no 10 kg filter block was ever finished (filters 0): 7.69 % of 10.4 kg = **0.80 kg**, the run's figure. Perfect filters would give the 10.4 kg (3.9 % of the CO2, the "~4 % at most" in DONE.md). The verdict stands.

## 6. Limits
- The parts are lumped: one temperature per part, not every flame. The lamps are resistors, though real LEDs have drivers.
- Estimates, all marked in code: TPV 15 %, LED light share 35 %, the boiler, flue and preheater shares, the nozzle loss, and the sea plastic's heating value.
- There is no answer key for the whole machine, so the light-per-kilogram figures are the model's, not measured.
- Many follow-on ideas logged in DONE.md are not built: the calcium loop, self-recoating chalk-lined pipes, seawater scrubbing at the top of the stack, spare parts made from sludge, and the sealed self-cleaning building.
- What would change the verdict: any run whose books do not close.

## 7. Files and data
- `game/experiments/power-room/`: STUDIO-CHECK.md (every piece and its source), DONE.md, powerroom.mjs, run.sh (sealed run), still.py, results-{off,first,fine,c0,c1,lean,leanoff,star30,star10,starpatch,starwax,air0,air50,air100}.json.
- Shelf: `powerroom.mjs` is also on the Studio 56 plugin's shelf.
- Notebook entry: [power-room](../#power-room); data in [notebook.json](../notebook.json).

## References
- FAO, wood fuel heating values (15.5 MJ/kg at 20 % moisture; 19.8 dry), as used in STUDIO-CHECK.md.
- Antoine equation constants for water, high range 99-374 C (8.14019, 1810.94, 244.485), as checked in STUDIO-CHECK.md.
- K. M. Watson (1943). Thermodynamics of the liquid state. Industrial & Engineering Chemistry 35: 398-406. doi:10.1021/ie50400a004 (the latent-heat correlation).
- NIST (2021), indoor photovoltaics study (news release "Common solar tech can power smart devices indoors", Aug 2021): a GaInP mini-module converted 23.1 % of a 1000 lux, 3000 K white LED's light, as used in DONE.md.
- L. Lebreton et al., "Evidence that the Great Pacific Garbage Patch is rapidly accumulating plastic", Scientific Reports 8, 4666 (2018), doi:10.1038/s41598-018-22939-w. Patch size about 79,000 t (the abstract: 79 (45-129) thousand tonnes), as used in DONE.md.

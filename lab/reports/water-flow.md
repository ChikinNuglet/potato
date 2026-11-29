---
title: The studio's water passes the cylinder test: flow past a cylinder at Re 100, a blurred solid edge that failed and a sharp one that passed
date: 2026-11-25
status: PASS
entries: water-flow
---
# The studio's water passes the cylinder test: flow past a cylinder at Re 100, a blurred solid edge that failed and a sharp one that passed
*Studio 56, ChikinNuglet. Written by Claude (The Half Turn) from the runs' own files, 2026-11-28.*

## Abstract
Before a simulated fish larva could swim in the studio's water, the water had to pass a standard test: flow past a fixed cylinder at Reynolds number 100. The test asks two things.
- **Shedding rhythm.** Vortices must leave the cylinder at the measured rate: Strouhal number 0.164 (Williamson 1996), within 10%.
- **Drag.** The mean drag coefficient must be within 20% of the 2D reference, about 1.35.

The rule was written before the first run and never changed. We built a 2D incompressible Navier-Stokes solver (Fourier pseudo-spectral, with solids by volume penalization).

With a one-cell blurred solid edge it failed at 8 and 16 cells across the cylinder (Strouhal 0.112 and 0.138). The errors halved per grid doubling, which pointed at the edge. With each cell's solid share computed exactly and a firmer no-slip wall, it passed at both grids: Strouhal 0.179 and 0.172, drag 1.45 and 1.34. The finer grid was closer on both.

The main limits: the water is a 2D slice, and only 4.5 shedding cycles were counted on the passing run.

## 1. Question
ChikinNuglet: "Build the water: real water flow in the studio, checked against published flow measurements, then rerun the fish ... No fudging to fit."

The larva's first build bent 2-4 times too far in textbook water (see the larva-build report), and the water model was its weakest, unmeasured part. Before the fish could go into a real flow solver, the solver had to show it reproduces a measured flow.

The question: **does the studio's water shed vortices behind a cylinder at the measured rate, with the right drag?** The fish does not go in until it does.

## 2. Method

### 2.1 The solver
`game/assets3d/stock/flow2d.mjs` is a new shelf piece.
- **Equations.** The full incompressible Navier-Stokes equations in a 2D slice.
- **Numerical method.** Fourier pseudo-spectral: derivatives in Fourier space, incompressibility enforced exactly by projection, 2/3 dealiasing, second-order Runge-Kutta stepping.
- **Solids.** Volume penalization (Brinkman; Angot et al. 1999, used with Fourier codes by Kolomenskiy & Schneider 2009). Inside a solid, the water is pulled to the solid's velocity, and the push needed is the force the water puts on the solid.
- **Outflow.** A sponge at the box's end brings the water back to the far-field speed, so the box behaves like open water.

### 2.2 The test

| Setting | Value | Label |
|---|---|---|
| Reynolds number | 100 (nu = U D / 100, U = 1) | OURS (the test case) |
| Cylinder diameter | 8 cells (checks 1 and 3a), 16 cells (checks 2 and 3b) | OURS |
| Box | 32 x 16 cylinder diameters (256 x 128 or 512 x 256 cells); cylinder 6 diameters from the inlet | OURS |
| Time step | 0.15 (cell units) | OURS |
| Start-up kick | a small cross-flow bump behind the cylinder so shedding can begin | OURS |
| Solid edge (checks 1-2) | blurred over one cell | OURS |
| Solid edge (check 3) | exact covered fraction of each cell (8 x 8 samples), penalization 200 (was 20) | OURS |
| Answer key, Strouhal | 0.164 | SOURCED (Williamson 1996, experiments) |
| Answer key, drag | about 1.35 | RECALLED (widely reported 2D value at Re 100) |

The probes log the force on the cylinder and the cross-flow 3 diameters behind it. Nothing was watched during the run; `analyze*.mjs` reads the record afterwards.

**The pass rule** (STUDIO-CHECK, written before check 1): Strouhal within 10% of 0.164, and mean drag within 20% of 1.35. The margins allow for a coarse grid. If the test fails, the fish does not go in. A check passing on one grid only is not trusted.

### 2.3 How it was run
`node run.mjs` (check 1), `run-D16.mjs` (check 2), and `run-sharp-D8.mjs` / `run-sharp-D16.mjs` (check 3), each followed by its `analyze` script. Check 2 was written after check 1 failed, and is labelled as such. A finer 32-cell run, projected at about 4 hours on this Mac, was not needed.

## 3. Results

| Check | Cells across | Solid edge | Strouhal (real 0.164) | Drag Cd (about 1.35) | Lift amplitude Cl | Shedding cycles counted | Rule |
|---|---|---|---|---|---|---|---|
| 1 | 8 | blurred | 0.112 (-31%) | 3.28 (+143%) | 1.37 | 3.5 | FAIL |
| 2 | 16 | blurred | 0.138 (-16%) | 2.23 (+65%) | 0.71 | 3 | FAIL |
| 3a | 8 | sharp | 0.179 (+9%) | 1.45 (+7%) | 0.48 | 6.5 | PASS |
| 3b | 16 | sharp | 0.172 (+5%) | 1.34 (-1%) | 0.29 | 4.5 | PASS |

The blurred edge failed, but converged: the errors roughly halved per doubling of the grid, as expected from a one-cell blur shrinking relative to the cylinder. That pointed to the edge itself as the main error: it made the wall effectively soft.

With sharp edges, both grids pass and the finer one is closer on both numbers.

{{fig water-flow 0 | Strouhal number by run. Pass means within 10% of the measured 0.164 (Williamson 1996).}}
{{fig water-flow 1 | Mean drag coefficient by run. Pass means within 20% of about 1.35.}}
{{fig water-flow 2 | The wake swinging side to side: cross-flow 3 diameters behind the cylinder, sharp edges, 16 cells across (last 40% of the run).}}

After the pass, the same solver went under the larva (larva run 8, with the same sharp edges and firm wall). Its latency, direction and tail beat still passed, and the escape bend came from about 278 to 207 degrees (real: about 130).

## 4. Checked against the answer key

| Measure | Answer key | Best result (16 cells, sharp) | Rule | Verdict |
|---|---|---|---|---|
| Strouhal number | 0.164 (Williamson 1996) | 0.172 (+5%) | within 10% | PASS |
| Mean drag | about 1.35 (2D reference) | 1.34 (-1%) | within 20% | PASS |
| Convergence | finer grid closer | 8 to 16 cells: St +9% to +5%, Cd +7% to -1% | (a check on the check) | PASS |
| Lift amplitude | no answer key in the rule | 0.29 | none | not judged |

## 5. Trial and error
- **Check 1 failed, and the fish did not go in.** The rule held. The first suspicion (the blur makes the cylinder about 2.5% bigger) was checked and was not the cause.
- **A converging failure tells you where the error lives.** Check 2 halved the errors without passing. Projecting forward, Strouhal would pass at about 32 cells across and drag at about 64 (a day of Mac time).
- **Fix the method, keep the rule.** Sharpening the solid edge passed at the coarse grid. The 4-hour and 1-day refinements were not needed.
- **The fish's own first run in this water blew up** at 2 ms, with the classic added-mass instability: a body as dense as water, given the water's push a step late. It was fixed in the method: body and water settle on shared, momentum-conserving velocities. That is larva run 8.

## 6. Limits
- **The water is a 2D slice.** No flow passes over or under a body. Real larval flows are 3D.
- **The test was run at one Reynolds number (100),** in a box of 32 x 16 diameters, which may hold the wake slightly. No other cases were run.
- **Few shedding cycles.** Only 4.5 were counted on the passing 16-cell run, so the Strouhal number carries some counting error. No error bar was computed.
- **The drag reference (about 1.35) is RECALLED,** a widely reported value, not re-read from a paper.
- **The fish is coarser than the passing check.** In the fish's water (cell 0.05 mm), the larva's head is about 6 cells wide and the tail about 2.
- **The passing cylinder test does not show that larval swimming forces are right.** No larval force or flow measurement (for example PIV) has been compared.

## 7. Files and data
- **Solver:** `game/assets3d/stock/flow2d.mjs`.
- **The check:** `game/experiments/water-flow-check/`:
  - `STUDIO-CHECK.md` (rule written first) and `DONE.md`;
  - `run.mjs`, `run-D16.mjs`, `run-sharp-D8.mjs`, `run-sharp-D16.mjs`;
  - `analyze*.mjs`;
  - `record*.json` and `results*.json` (`results-sharp-D16.json`: St 0.1724, Cd 1.335, pass true).
- **Rerun:** `node run-sharp-D16.mjs && node analyze-sharp-D16.mjs` from that folder.
- **The fish in this water:** `game/experiments/zebrafish-larva/run-water.mjs` (run 8).
- **On the site:** `../notebook.json`, entry `water-flow`.

## References
- Williamson CHK (1996). Vortex dynamics in the cylinder wake. *Annu Rev Fluid Mech* 28:477-539. doi:10.1146/annurev.fl.28.010196.002401
- Angot P, Bruneau C-H, Fabrie P (1999). A penalization method to take into account obstacles in incompressible viscous flows. *Numer Math* 81:497-520.
- Kolomenskiy D, Schneider K (2009). A Fourier spectral method for the Navier-Stokes equations with volume penalization for moving solid obstacles. *J Comput Phys* 228:5687-5709.

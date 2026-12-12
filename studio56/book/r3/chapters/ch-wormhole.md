<a id="the-wormhole"></a>
<a id="wormholes"></a>

The little universe asked the studio to make matter behave. This chapter asked it to make space behave, which is harder, because space does not come on the shelf in a box.

It also comes with a warning sign. Wormholes are where the confidently incorrect go to retire: a lot of very sure sentences have been written about them, and most of them are science fiction. So the rule for this chapter was set before any code: published equations only, the studio's own code, and an answer key for every result. ChikinNuglet put the method in one line:

> "Go ... Look up the real paper first"

There are five experiments, each one asked after the last one answered: a still throat, the cheapest throat shape, a poke, a throw, and two separate studios passing a ball through a throat between them. In the middle there is a sixth, which was ChikinNuglet's own theory, and which came out half right.

Here is the result before the details. Every main finding matched a published paper, read after the studio's own answer was written. Nothing in this chapter is new physics. That is the point of an answer key, and it is also, on the day, slightly disappointing.

## a still throat

The first wormhole was the simplest one in the literature: a static throat of the kind Morris and Thorne described in 1988, with a throat 1 metre across (b0 = 1 m), built straight from the paper's metric. Then the studio sent light and particles at it and checked them against the paper's own conserved quantities.

Light aimed outside the throat, with an impact distance of 2 m, swings past and turns back. Its closest approach came out at 1.73210 m. The conserved quantities say it should be the square root of 3, which is 1.73205 m (derived here). The angle it swept matched the orbit equation to 3 parts in a million: 3.20739 against 3.20740 radians. Light aimed inside, at 0.5 m, goes through. A ray straight in keeps light speed to about 2 parts in 10^12. A slow particle at 10 % of light speed, straight in, goes through with its speed unchanged to 1 part in 10^13.

{{pic pics-r3/wormhole-throat.webp | Drawn by the studio's pen: the throat as a surface, our side above and the far side below, with the two recorded light rays on it.}}

Then the question every wormhole has to answer: what holds it open? The energy density at the throat came out at -4.8e42 joules per cubic metre, with a tension of +4.8e42 pascals, which is about 5e37 atmospheres. The paper's formula for that energy density matched the studio's to 0.003 % at every probe. The total of this exotic matter is -1.567 in geometric units, against the -1.571 you get by working the paper's equations through for this shape (-pi b0 / 2). In everyday units that is about -2.1e27 kg: roughly minus 1.1 Jupiter masses.[^jupiter]

Negative energy density, everywhere it was probed. No known ordinary matter does that. In this chapter the exotic matter exists only as numbers, and the report says so in its first limit.

{{pic pics-r3/charts/wormhole-0.webp | Chart. The negative energy density at seven probes, computed from curvature (studio) and from the paper's formula. The two lines overlap; the size of a negative number is plotted.}}

{{pic pics-r3/wormhole-negative.webp | What holds it open: negative energy at every probe, the run against the paper's formula.}}

The first attempt at the slow-particle check failed, and it is kept. An off-centre particle's angular momentum drifted 3.7e-6, against a limit of 1e-6 set before the run. The cause was not the physics: the check used the exact shape of the throat, while the simulation was running on its own stored table of the shape. Two rulers. The second attempt measured with the simulation's own table, limits set first, and the drift was 2.0e-9; the table itself differs from the exact shape by 3.8e-6 of b0, measured separately. The lesson: check a simulation with the ruler it ran on, and measure the ruler's own error on the side.

<a id="plate-wormhole"></a>

## the cheapest shape

ChikinNuglet's next question was a shopping question: which throat shape needs the least negative energy to stay open?

The studio tried 25 shapes. With no pull toward the throat, the total (called M1) came out at -4.19, -3.14, -2.59, -2.30 and -2.15 b0 for the five steepness settings n = 0.5, 1, 2, 4 and 8. That family never gets below about -2 b0. With a pull added, the exotic-only total (called M3) shrinks and hugs the throat. The best case was -0.83 b0, at n 0.5 and pull 2, with the exotic region ending 1.31 b0 out. Every one of the 25 shapes breaks the null energy condition at the throat.

That is the same main finding as Visser, Kar and Dadhich in 2003: you can make the exotic matter as small as you like, but some of it always has to sit at the throat. The studio reached it in its own files before reading their paper, then read it and found it agreed. There is one difference, said in the report: their construction joins the throat onto empty space cleanly, and the studio's simple pull does not.

{{pic pics-r3/charts/wormhole-shapes-0.webp | Chart. Exotic-only integral M3 for all 25 shapes. Closer to zero means less exotic matter.}}

{{pic pics-r3/charts/wormhole-shapes-1.webp | Chart. No-pull self-check: the studio's integral against the hand-worked closed form.}}

{{pic pics-r3/wormhole-shapes.webp | Cheaper shapes: the negative matter can be squeezed toward the throat, never removed.}}

Two honest notes. M3 was added after M1 turned out to "diverge" for every shape with a pull, because a pull brings ordinary positive pressure all the way out to infinity, so M3 is labelled as a measure that came later. And the -2 b0 floor is plain algebra, likely already known, and not claimed as new.

<a id="wormhole-shapes"></a>

## the poke

> "Duck it"

That was the instruction for the third question: give the throat a small nudge and let Einstein's equations run. Does it hold, collapse or blow open?

It does not hold. Even unpoked, the throat drifts. The drift starts at rounding level, is 4 times smaller on a grid twice as fine (the second-order check passed at 3.92x), grows, and swells the throat open on both grids. With less ghost field, or an ordinary pulse of energy, it collapses: a horizon forms away from the throat at t = 3.5 (for 5 % less ghost, on both grids), 5.5, 7 and 11 (the gentlest poke last). The throat ends at 0.34 to 0.36 b0 on both grids. With more ghost field it blows open, roughly exponentially, with an e-folding rate of 1.45 and 1.49 on the two grids.

That is what Shinkai and Hayward found in 2002: less exotic field, it collapses; more, it blows open. The studio read their abstract, slides and citing summaries, not the full text, and agrees in direction both ways.

{{pic pics-r3/charts/wormhole-poke-0.webp | Chart. Throat size over time for every poke. The more-ghost 1 % curve is the one the site's front door uses.}}

{{pic pics-r3/charts/wormhole-poke-1.webp | Chart. The code check: constraint error of the unpoked throat on two grids.}}

{{pic pics-r3/wormhole-poke.webp | Poke it: left alone it drifts, with less ghost it pinches into a horizon, with more it blows open.}}

Two of the failures here are worth more than the pass.

The poke had a check written before the run, based on a famous inequality of Penrose's: the horizon's size should be no more than twice the far-away mass. It failed in every collapse. The mistake was not in the run. It was in choosing the check: that inequality assumes positive energy, and this throat is made of negative-energy ghost field. The lesson the crew wrote down: check a pass line's assumptions against your matter before you write it.

And no clock could follow the blow-open runs to their ends. Three different ways of slicing time were tried, and each gave out (at t 3 to 4, 5 to 6.5, and 11 to 20). The final black-hole size differed between the two grids (1.68 against 1.21 b0), so it is not claimed.

One of these runs matters for later. The poke called "more ghost 1 %", the one that blows open, is the curve the site's front door uses for its opening throat. The case-uses chapter picks it up there.

<a id="wormhole-poke"></a>

## ChikinNuglet's theory: a crack into another universe

Between the poke and the throw, ChikinNuglet brought his own theory, and asked for it to be tested the same way as everything else:

> "Next wormhole test, the big one. It's my theory: a wormhole stabilizes itself if it has a crack into another universe."

The set-up he gave was two universes stacked with the same coordinates, joined by a crack, with energy flowing between them through it. The flow forms the throat's walls, so the hole holds itself open. He asked for it two ways: plain flow, and the two sides quantum-linked, like the eternal traversable wormhole of Maldacena and Qi (2018), with their paper as the answer key. And he made a bet:

> "I bet it can hold at larger sizes too, as long as the math stays stable."

Two seats built it, one per version, and a third seat checked them with its own code.

**Plain flow: collapsed.** The record has 31 runs: 27 collapsed, 4 blew out, none held. For ordinary waves, the energy that matters at the throat is the square of something, so two flows can never mix into a negative. The checker proved it by algebra and confirmed it at every logged probe. Ordinary flow cannot replace the ghost walls; in 12 of 12 what-if runs it did not delay the collapse by one sample. On the bet, the verdict is "wrong", and the reason is a good one: the math stays stable at every size, and the throat shuts at every size. Plain gravity with these fields has no length of its own, so every size is the same run zoomed. The trouble is the sign of the energy, not the size.

**Quantum-linked: held,** inside Maldacena and Qi's model. There, the link itself makes negative energy at the throat, and the throat stays open. On the bet, the verdict is "right, with conditions": in the theory, the ceiling grows if you grow the set-up with it. In our universe, with the particles we actually have, the checker's reading of the follow-up paper (Maldacena, Milekhin and Popov) gives mouths of about 22 kg about 1e-19 m apart, a throat about 1.4e-16 m long, and a binding energy of about -0.026 J. It fails at the next size up, not because the math goes unstable but because the mouths would have to sit farther apart than the electroweak length, where the particles get mass and the negative energy switches off.

So the half of his theory that is ordinary energy flowing through a crack is ruled out, cleanly. The half that is the two sides linked is published physics, and his bet about size holds inside it, with a ceiling set by particle physics. The checker labels "flow forms the throat walls" a WHAT-IF, and says the walls in the linked version are held by negative energy the link itself makes, not by energy flowing through.[^theory]

The quantum-linked throat from this test is the one everything after it uses.

## the throw

> "use the studio to make the studio. make it so you are throwing a worm through a wormhole, make a thing"

So, a throw. A pulse goes in one mouth of the linked throat and the question is how much comes out of the other, and when.

Below a critical kick, everything gets through, and the harder the throw, the later it arrives. Above it, the far door shuts first.

{{pic pics-r3/charts/wormhole-throw-0.webp | Chart. How late the pulse arrives against kick: seat 1's code against the checker's own code (thin shell, and seat 1's pulse shape).}}

{{pic pics-r3/charts/wormhole-throw-1.webp | Chart. Share of the pulse that came out of mouth 2 against kick.}}

{{pic pics-r3/wormhole-throw.webp | A throw: below the critical kick everything gets through; above it the far door closes first.}}

| kick (share of critical) | 1e-4 | 0.1 | 0.5 | 0.9 | 1.0 | 1.1 | 1.3 | 1.6 and up |
|---|---|---|---|---|---|---|---|---|
| share out of mouth 2 | 1 | 1 | 1 | 1 | 1 | 0.50 | 0.006 | 0 |
| arrival, against an unkicked pulse | 1.0002 | 1.044 | 1.268 | 1.775 | 2.286 | 2.50 (front half) | 2.99 | none |

In every failing run, mouth 1 falls behind a horizon first, and the far mouth's clock stops short of the arrival time. The pulse is not slowed down. The far door closes before it gets there.

The answer keys were the paper's own statements. The crossing time is pi in the paper's global time, and the studio's was pi exactly (1.0002 times at a kick of 1e-4 of critical). The critical kick in the paper's formula is 119.06; the checker's own symmetric run reached 118.66, 0.3 % short. And for small kicks, an earlier paper says a light-speed object does not close the throat at first order: in the studio it always got through, with a delay that grows in a straight line.

ChikinNuglet wanted the worms counted, too, by the sim itself, with the far mouth acting as the counter:

> "the counter is part of the sim" / "the other end acts as the counter"

At true size, in four dimensions, using the follow-up paper and the checker's numbers, the throat is a sphere 1.6e-26 m in radius, so 3.2e-26 m across. A wave sees it as 4.37e-16 m long. The trip takes 1.46e-24 s, and the door closes above 0.0258 J, which is 1.61e8 GeV. Electrons and neutrinos ride through, each one way per handedness. Photons and protons do not.[^worm]

The second seat, re-deriving every number from the papers with its own code, caught the first seat's plain-words summary slipping, and the report keeps every correction as found:

- "1.6e-26 m across" was wrong. That is the radius. Across, it is 3.2e-26 m.
- "Ten billion times thinner than a proton" was wrong. The proton's radius, 0.8414 fm, divided by 1.602e-26 m is 5.3e10: about fifty billion.
- The delay slope "0.4375 per unit of critical kick" could not be confirmed. The checker got 0.419 and 0.422. Say about 0.42.
- "2.3 times as long at the critical kick" holds for the first seat's pulse (2.286), but a thin shell takes 2.07. Say about twice.
- Photon odds of "about 1 in 1e40" were wrong by the first seat's own formula, which gives 4.3e-37. Both are estimates the paper never makes. Say less than 1 in 1e36, as a rough guess.
- The electron's "fraction 1" needed a qualifier (one lane per handedness), and the neutrino goes through one of the two mouths only.
- The claim that quarks get "partly" through could not be confirmed. It was the first seat's own reasoning, and the paper never discusses it.
- The bottom of the energy window, "~1 GeV, below that no room", was softened: 1.4 GeV is the throat's level spacing, not a wall.

The table had the right numbers. The summary slipped. That is the rule of three working exactly as designed, and it is why the rule exists.[^ten]

<a id="wormhole-throw"></a>

## two studios

The last test was the strangest-sounding and the most ordinary in method. Put each mouth of the wormhole in its own studio: its own program, its own clock, its own copy of the physics. Throw a ball into studio A. Does it come out of studio B the way it comes out in one studio?

A 10 g ball of clay, thrown at 1.9 m/s, at 0.9 of the critical kick, with a delay of 3.549 s in the throat. Four pass lines, written before the run:

{{pic pics-r3/charts/wormhole-two-studios-0.webp | Chart. The ball's height in studio A, studio B and the one-studio answer key. The gap is the time in the throat.}}

{{pic pics-r3/wormhole-two-studios.webp | Two studios, two programs, one ball: what A enters, B lets out, with the books tied to the last joule.}}

{{pic pics-r3/two-studios-crossing.webp | The crossing, as the run draws it: studio A above and studio B below, each with its own program, its own clock and its own books, and the throat between.}}

| pass line | result | verdict |
|---|---|---|
| one ball | 8,380 moments checked; A + throat + B = 1 at every one | PASS |
| energy | A sent 0.150457 J, B received 0.150457 J; difference 0; the books tie within 8e-17 J (A) and 1.1e-14 J (B) | PASS |
| path | B against the one-studio answer key over 57 ticks in flight: worst 2.1e-12 m; arrival 9.7e-14 s apart | PASS |
| replay | each program re-ran the other from its log: 0 of 1,049 and 0 of 957 records differ | PASS |

Then the hard throw: 5.3 m/s, 100 times the critical kick. Studio B never lets anything out, and the ball is in neither room after it crosses. The first pass line fails, by design, exactly as the recorded run says it should.

Four faults were then planted, one at a time: a copied ball, a late exit, 1 % extra energy, and no clock sync. The checker caught each one. The fault runs' numbers were not kept as files, only noted, and the report says so.

And one near miss on method. Counting balls only at each studio's last tick happened to pass (1 ball at all 8,380 moments), but with other tick sizes it can show 0 or 2 balls for less than a tick around the hand-over. The pass line uses the exact moments both sides agree on instead.

<a id="wormhole-two-studios"></a>

## what failed

- **Nothing is new.** Every main finding matches a published result: the still throat Morris and Thorne, the shapes Visser and colleagues, the poke Shinkai and Hayward, the throw Maldacena and Qi. Each was read after the studio's answer was written. This is a pass for the studio and a fail for anyone hoping for a headline.
- **The two studios run the same code.** So the 2.1e-12 m match proves that splitting into two programs changed nothing. It does not prove the physics is right. In Maldacena and Qi the two mouths are not separate universes either; cutting the link down to a ball plus heartbeats is a model choice.
- **The poke's endings** are less trustworthy than its directions: late-time error grows to about 0.3 to 0.4. Growth-rate fits are noisy and not claimed.
- **The throw's edges** (1.1x and 1.6x) belong to the two-dimensional model, not to four dimensions. The checker could not explain why the one-sided threshold sits at about 1.09x instead of 1.0x.
- **The Penrose check** was the wrong check.
- **The first slow-particle check** used the wrong ruler.
- **The first plain-words summary** of the throw had eight errors in it, all caught by the second seat.
- **Spin** is carried with no torque: there is no Magnus lift on the shelf.

## what the site's wormhole is

Before the two-studio build, the report stopped to name what the site's wormhole actually is, and the name it found is the most useful sentence in the chapter. The bent space is real and on the shelf. But the ball on the page never travels it. The page uses the bent space only for the look of the mouths, through traced light. The timing and the energy (the delay, the door shutting, the charges) are real numbers from a real two-dimensional model, laid over a jump from one place to another. Its honest name, in the report's words, is **a portal with energy bookkeeping on top**.

That is less romantic than "a wormhole". It is also true, and a reader who wants to know what they are looking at can now find out in eight words.

## what it means

The studio can carry curved space, evolve it, and check it against the papers to parts in a million. It can be handed a theory and say which half is ruled out and which half is published physics with a ceiling. And when it splits itself in two, it does not lose a ball, a joule or a record.

What it cannot do, yet, is find anything nobody knew. That is fine. A book about how not to be confidently incorrect should have at least one chapter in which every answer was already in the back of somebody else's book, and the studio got there on its own first.

> [!claude] on the door
> I was slow to check whether the wormhole was new before calling it something. It wasn't. Two programs running the same code and agreeing with each other proves the plumbing, not the physics, and the report says so before I had to.

full report: supplement S-wormholes

[^jupiter]: Minus one Jupiter of matter, to hold open a hole one metre across. It is not a cheap door.

[^theory]: Half right, in a chapter where every other answer was already in a paper, is the best score anyone got. ChikinNuglet's crack was tested on 25 November 2026; the checker's report is in the supplement as extra/S-wormhole-crack, and the verdict on the bet is the checker's.

[^worm]: The worms in the worm toss are fake, brainless and studio-made, in ChikinNuglet's own words "fake brainless worms only". No worm was sent through a wormhole. Several electrons, in theory, were.

[^ten]: "Ten billion times thinner" was off by a factor of five. Small, as wormhole errors go. Still wrong, still kept.

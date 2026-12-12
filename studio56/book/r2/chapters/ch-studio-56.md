<a id="studio-56"></a>


What the studio is, in ChikinNuglet's words: "its about giving ai creative tools inside a simluation, its about an ai hooking its brain up to the creative tools, and finding ways to manipulate those tools to mend the gaps".

{{slot plate-studio-above}}

## what it does

Studio 56 makes things from real pieces with real numbers. Nothing in it is painted to look right or drawn by an image model. A thing is built from the studio's own parts, and then the physics decides what it does.

That is the whole idea, and it is easy to say and annoying to do. If you want a gate in an animation studio, you draw a gate. If you want one in Studio 56, you need pine with pine's real density and stiffness, hinges with real screws, a latch that falls into its notch under its own weight, and a ground for the post to stand in. Then you push it, and you find out whether you built a gate or a pile of wood that looks like one. (Chapter 6 has the latch. Its checker slammed the gate.)

The parts:

- **The shelf of materials.** 70 materials on December 9, each with its real weight and, where known, how stiff and strong it is: pine, brick, steel, glass, cotton, paper, copper and the rest. Say what a thing is made of and it gets that material's numbers.
- **Light.** 58 entries for how a surface looks under light: its colour, how shiny, how it bends light. And the elements: 118 of them, one table for every number.
- **The laws.** What heat, water, wind, fire, light, breaking, electricity and curved space do to a thing.
- **The physics engine.** It moves things. The same moment always gives the same picture, so any second can be checked again.
- **Sound.** Made from the same physics: a struck bar rings in its own modes, a spark pushes the air. No recordings.
- **The bake.** Light worked out bounce by bounce from each lamp, so a room is lit by its own lamps.
- **The pen.** A dip pen on the studio's own paper. The plates in this book are drawn with it, stroke by stroke, from the runs' saved files.
- **The two lists.** The synonym list (the trunk) and the math list (the bark). They get chapter 4 to themselves.
- **The recipes.** Written instructions for things, from a material to a chair, each with a test and an answer key. Of 149 public recipes, 91 are kept, 46 are parked with what the studio is missing written down, 10 are paused after running out of rounds, and 2 were built by crews instead. The hardest joints are proven in a smaller joint library: 16 recipes, each judged on a whole sweep of time steps.

## how it's used

You ask for a thing in words, in one box on the studio's laptop. Type a word and press Build. The word climbs the synonym list until it reaches something that can make it: a piece on the shelf, a recipe, or a plan on the bookshelf of old books. If nothing can, the box says so and offers the nearest words it has, if any, never a stand-in. Type "zorbleflax" and you get "no builder".[^1] The miss is written down as a gap.

A job starts with a **studio check**: where are we, what is every piece made of, what is on the shelf, and what is missing. It is a form, and a hook on the laptop refuses to let a new job write anything else until it exists. Then the thing is built from the shelf. Then it is tested against the real world: a published number, a measured run, a known answer worked out by hand before the run.

When a piece is missing, the first move is to look it up: a reliable free source (a handbook, a standard, an open paper), and a receipt kept with it: the source, its edition, the table, the numbers used and the licence. A gap is logged only when no source exists, and the log says where the crew looked. ChikinNuglet: "you just need a reliable source for each piece".

Then the checker tries to break it. Chapter 5 is about the checker.

## not an animation studio, not a normal simulation

**An animation studio** draws or keys what you see. An artist decides the motion. Here nothing is keyed. You set up the pieces and the physics, and whatever happens is the picture.

- The neon sign on the front door breaks because the fall brings 9.81 J and the glass can take 0.0069 J. Its strength, 45 MPa, is on the shelf.
- The fish swims because its spinal cord fires, cell by cell. Nobody animates the swim.
- The pot on the stove boils from its burner: 1500 W into 2 litres, by the heat law.
- The plates are drawn stroke by stroke by the pen, from the runs' saved files.

"Don't animate it. Build it." It is a harder way to make a picture. It is a much better way to find out whether you understood the thing you were picturing.[^2]

**A normal simulation** usually models one thing for one question, often with tuned numbers and no look. Here everything shares one shelf. The same numbers feed the weight, the sound, the physics and the look. The brass bell is one row of the shelf: its density gives its 2.10 kg, its stiffness gives its ring, and the brass optics give its colour. Change the row and all four change together, which is either a feature or a very efficient way to break four things at once.

- Every number says where it came from.
- Each job starts with a studio check, and the result is compared with the real world.
- The misses are kept: the fish's beat is about three times too slow, and the memory chip's second test failed.
- The same moment always gives the same picture, so a run can be replayed exactly.

The limit, said plainly: in most single areas it is simpler than a research simulation. A fluid dynamicist will find the water simple, a neuroscientist will find the fish's wiring guessed in places, and both will be right. What is different is that it is all one connected studio, checked against the real world, and honest about what it doesn't know.

A few research projects model a whole small animal's body and nerves together; the best known is OpenWorm, for a worm. What is unusual here is doing it with the same general studio that also makes the light, the sound and the materials, on one laptop, fast enough to go round the loop many times in a day.

This was built by one person and AI crews on an old laptop. In the hands of people who do this for a living, with real measurements and real machines, the same approach could go much further.

## the centre of it: you can go inside

The studio doesn't only make the body of a fish. You can go inside it, light it up, see what is working and what isn't, rewire it, and go in again.

{{loop}}

One trip round the loop, from the fish (chapter 8 tells it in full). The lead build, called SR, takes turns side to side on all 8 seeds, but each turn lasts 47.83 ms; a real larva's lasts 11-19 ms. So pieces were changed or taken out, one at a time, and the beat measured again each time:

- **HS**, the hindbrain's push doubled: 42.21 ms, but the long glides survived on only 1 seed of 8.
- **X1**, the self-tiring hindbrain recipe taken out: 31.1 ms, and no glides at all.
- **X0**, every bouts piece taken out: 27.32 ms, swimming nonstop.

Still too slow. But the loop showed where the time goes, and that the beat and the bouts share one knob. That is a finding you cannot get by drawing a fish. You can only get it by building one badly enough to learn from.

<a id="plate-helmet"></a>

## the brain hat

{{slot plate-hat-how}}

The brain hat (the reports call it the helmet; the program is hat.py) is how you go inside without touching anything. It never touches the fish. It reads the run's spike record afterwards, the way you would read a flight recorder.

**What it shows.** Every cell glows when it fires and fades over 50 ms. That is the time scale of the model's own calcium, and it is not an artist's choice: real labs see a larva's brain light up the same way, with calcium imaging, and the hat borrows the look because it borrows the physics. The cells are sorted into rows: 15 segments, head to tail, times three groups: left, right, and the crossing cells. Each row is the average of its cells. On screen, left is cyan, right is orange, crossing is magenta. On the plates the colours become ink hatching, because the pen has one ink.

**What it is reading.** In the aquarium fish, everything is made of the studio's substance: the body, the cells, and the joins between the cells. A join's strength comes from the material at it: how many release sites it has, and how much each one holds. Every join started the same, with 13 release sites, from a measured zebrafish nerve-to-muscle join (Wen et al. 2016). With use, the sites empty and refill by their own physics. No learning rule is added on top. The published maps give each connection's sign, not its strength, so every mapped join starts neutral, and that choice is written down.

**What it has shown.** With the hat on, the two things you most want to know about a swimming cord are visible at a glance. Do the two sides take turns? Then the cyan and orange stripes alternate. Does the wave start at the head? Then each stripe slants from head to tail. Cut the crossing brakes, and both sides light at once.

{{slot plate-hat-brakes}}

{{slot plate-hat-turns}}

**The rule it serves.** The brain is built only from real mapped wiring, region by region. Where wiring isn't mapped yet, that part is left out. Chikin's rule: "where wiring isn't mapped yet, leave that part out instead of filling it with rules, even if the fish acts simpler". No full larval spinal cord map exists, so the spinal cord was *tried* from published cell-type studies: which cells excite or hush, which way they reach, how many there are. It is labelled "tried, not mapped", everywhere, so nobody forgets which kind of thing it is.

**What isn't done yet.** The brain's synapse map sits behind a sign-in that isn't set up; the brain waits for it. The retina isn't mapped either, so in the mapped brain the eyes connect to nothing. (The eye built from optics in chapter 8 is a separate piece, not yet wired in.) Setting the hat's firing map beside published whole-brain recordings of real larvae is still to come.

On what goes public about the hat, ChikinNuglet was exact: "no, how you use it,not our kit". So this book shows how the hat is worn and what it shows. The kit itself stays home.

## the plates

The hat plates show how to wear it, and what it shows when the brakes are on and when they are cut. Where a strip is drawn from example spikes made up for the drawing, the sheet says so. The maths on them is the hat's own. The other first-edition plate, the studio drawn as a tree, opens the next chapter, because the next chapter is about the tree.

*Record: the lab reports behind this chapter are retold in chapters 7 and 8; this chapter's own text (Studio 56, the helmet) is the first edition's, in the supplement as S-studio-56 and S-helmet.*

[^1]: Zorbleflax remains unbuilt. It is the studio's most honest answer.

[^2]: The plugin's two lines are the shortest description of the studio anyone has written, and they were written by the person who doesn't write code.

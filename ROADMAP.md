# Roadmap

One line per item. The issues carry the detail; this file is the state of the
app.

## What is built

- **25 paths on a 5x5 grid**, 308 stages in total, each path with its own
  sources, limits and honesty note.
- **Two roles on one device**, learner and instructor, with sign-off by a short
  code so a practice milestone only counts when a person reviews it.
- **3D modelling path**, including 3D printing folded into it. Issue #4.
- **Grid arrangement A**: the talk paths merged, 3D printing moved into 3D.
  Issue #5.
- **Sub-skills**: stages carry a tag and each tag unlocks in its own run, so a
  path can hold two sequences. Issue #6.
- **Skill map**: every path with its ring and count, and a "You are here" line.
  Issue #7.
- **Shared steps**: a stage that is the same act in two paths is one step, so
  one tick counts in all of them and opens the next stage in each. Issue #8.
- **The map is a net**: the paths are drawn joined, with each shared step as a
  dot where its wires meet, and tapping a dot lists its paths and opens them.
  The dot replaced a numbered diamond, which out-shouted the wires. Issues #9
  and #17.
- **22 joints**: the 11 that started it, the six that add no stage (including
  "check the AI draft's claims", which is taught in seven paths and joins
  three of them), the three that were put to Irvan and taken, and two that
  connect Math and 3D: unit price (Math with Money) and measure the thing it
  has to fit (Home with 3D). Issues #10, #12 and #13.
- **New stages so no path is an island**: Decisions "Fix, call, or leave it",
  Driving "Rehearse the evacuation drive", Focus "Log where the attention
  went". Issue #11.
- **New stages so Math and 3D are not an island**: Math "Compare two offers by
  unit price", Money "The price per month, not the sticker", Home "Measure
  before you fix or buy". Issue #13.
- **One connected net**: a test unions the joints and fails unless every path
  is in the same component, so a two-path island cannot pass again. Issue #13.
- **311 places to do a step, 278 distinct steps.** The two numbers are stated
  separately because a wide joint changes the first without changing what the
  second means.
- **The map is a landscape, not a net.** Position now means relatedness: two
  skills sit close when they share a step, nearer still the smaller that step
  is, and closer when their descriptions read alike. A faint line per shared
  step shows why two tiles are neighbours, so the joints stay visible without
  becoming the subject. Wires crossing stopped being a question the drawing has
  to answer. From Irvan's ruling at 20:25, variant 2 of the
  [landscape review](https://vanipy.com/kaji/sanggup-skill-landscape/).
- **What is nearest, with no mark on the map.** The map lists the three nearest
  skills the learner has not started, each opening its path, measured from the
  middle of the paths they have ticked, or from Self care while nothing is
  ticked. The purple dot that used to sit there is gone: on a picture that is
  about the skills it read as another thing to look at. The position is still
  computed, it is just not drawn. Issue #28.
- **The map can be arranged by hand.** `?edit` opens an editor: tap a tile or a
  dot to pick it up, tap the map to place it snapped to 5px and kept inside the
  canvas, tap it again to let go. It reports overlaps, straight-line crossings
  and wires through a tile, keeps the arrangement in `localStorage`, resets to
  the committed one, and prints the `FIXED` and `DOTS` tables for the two
  generators with a copy button each. Tapping replaced dragging because the
  canvas is taller than the screen: on a phone a drag is how you scroll it, so
  a pointer that travels more than 12px moves nothing. Every move redraws the
  whole canvas from the current positions, wires and rings included, and the
  edited arrangement is put back whenever the app rebuilds the map, so the
  picture cannot disagree with the numbers. A dashed amber ring marks every
  tile a wire runs through, and the panel names them after the count, most
  crossed first. Issues #18, #19 and #20.
- **Every view has an address.** The hash carries the view (#map, #teach,
  #<skill id>, and empty for home) and the query keeps the edit flag, because a
  hash change never reloads the page, so the editor keeps its state. Back from a
  skill opened on the map returns to the map, forward returns to teaching, and a
  link to the map opens the map. The teaching view is #teach because
  "teaching" is a skill id. Issue #27.
- **A dot opens the whole step card on the map.** Tapping a joint dot floats
  its card beside the dot, over the tiles and wires: the numbered step name, the
  "one step, N places" sentence, and each place with its description and
  progress. The panel that used to sit under the map is gone. The card is
  positioned absolutely so nothing reflows, flips side and clamps so it is never
  cut off, and closes on a tap elsewhere, on Escape, or on a second tap on the
  same dot. The largest card is the seven-place AI-claims step at 236x426 px,
  which is 27.8% of the 390x1100 canvas. Issue #23.
- **The map is Irvan's own arrangement.** He placed all 25 tiles and all 22
  joint dots himself in the editor and sent both tables back, so `FIXED` in
  `tools/landscape.mjs` and `DOTS` in `tools/landscape-edges.mjs` are his
  numbers, pasted in unchanged. Filled `DOTS` also means the generator no
  longer pushes dots off other steps' wires: a dot that lands on one is
  reported by name rather than quietly moved. Issue #21.
- **The landscape is generated, never hand-placed.** `tools/landscape.mjs`
  reads `data.js` and writes `landscape.js`; `npm test` regenerates it and fails
  when the committed copy no longer matches, so adding, renaming or re-scoping a
  skill cannot leave the map describing an older set. Weights are 0.6 shared
  steps and 0.4 descriptions, and they are printed on the map with their
  sensitivity rather than hidden in the code. Joint dots are placed by the
  same generator: near their members, never on a tile, a label or each other.
- **Wires are routed, not drawn as straight lines.** A step's wire used to be
  a straight line from its dot to each path, which ran over tile icons and over
  tile labels. `tools/landscape-edges.mjs` now hands every icon and every label
  box to Graphviz as an obstacle and routes the wires around them, keeping the
  positions the springs produced. The result is committed as
  `landscape-edges.js`; `npm test` hashes its inputs and fails when it is stale,
  and checks that no wire crosses an icon or a label. Curves around circles
  replace the earlier no-crossings rule: crossings went from 23 to 26 pairs,
  while wires over an icon and over a label went from 21 to 0. Dots keep 12px
  from every wire that is not their own, because a dot sitting on a line reads
  as a bend in that line; 12 of the 22 moved for it, the worst gap is now 7.2px
  against 0px before, and no dot ended up further from its members' centroid
  than the 42px it was already at.
- **What the map cannot say.** Only 49 of the 300 pairs of skills share a step,
  so the space between neighbourhoods is decoration: a pair that shares a step
  is drawn about 228px apart and a pair that shares none about 370px. The map is
  for direction, not measurement, and it says so under the picture.

## What was tried and not shipped

- **Layout tools do not untangle this map as well as Irvan did.** Bake-off on the
  committed graph, each tool's ordering snapped to the canvas's 3x14 tile grid
  and routed by the real router: his hand layout 0 crossing pairs, then
  d3-force retuned 36, graphviz sfdp 48, twopi 48, elkjs stress 50, dot 55,
  neato 55, dagre 56, digl 63, elkjs layered 83. No tool reached zero; the
  closest leaves 36 crossings and 24 wires over other tiles' labels. None of
  them respects the canvas and the 96x74 tiles on its own either: fitted without
  the grid snap, every one drew tiles on top of each other. Issue #22.
- **Topology then compaction does not survive the canvas either.** Untangle on a
  big canvas first, then compact, the way he described it: a Tutte barycentric
  drawing of the planar embedding gives 0 crossings on a 500px ring, and
  compacting it onto the 3x14 tile grid with the dots at their members
  centroids keeps 0 straight-line crossings, but leaves 342 wire points inside
  other tiles rings and 207 over other tiles labels, and the rotation system
  survives at 39 of 47 nodes. Letting the dots move freely for 78 seconds of
  search got to 10 crossings, 18 ring points and 19 label points: better, still
  not his 0 with 0. Issue #26.
- **His arrangement is isolated, not just good.** Seeded local search from his
  committed layout, scored by the real router: 8 perturbations of one to three
  small moves, and none of them stayed clean. The best perturbation still had 37
  crossing pairs and 113 wire points over other tiles labels; the worst had 43.
  Local search has nothing to improve on at his answer and any step off it loses
  the zero, so his result is not reachable by local search from his answer.
  Issue #26.
- **Routing every candidate beats the proxy, and still does not reach zero.**
  Routability-driven placement, the VLSI habit: anneal over the 3x14 cell
  assignment, then score candidates with the real router instead of a
  straight-line proxy. 60 candidates were generated on the cheap proxy and the
  best 20 were actually routed, at about 6 s each. Best routed result: 19
  crossing pairs with 0 wire points in a tile ring and 151 over other tiles
  labels, keeping all three of his relations. That is better than every layout
  tool (best 36) and far better than the proxy-only pass (94), and still not
  his 0. Issue #25.
- **Planarity and solvers do not reach it either.** The graph is planar
  (networkx Boyer-Myrvold) and his drawing is a planar straight-line embedding
  at 0 crossings. A Tutte barycentric embedding also draws 0 crossings but
  overlaps 48 tiles once fitted into 390x1100. Simulated annealing over the 3x14
  grid reached 0 straight-line crossings in 22 seconds, and the same layout
  routed to 94 crossing pairs with 195 wire points over other tiles' labels.
  No tool or solver reached zero routed crossings; his arrangement is the only
  one measured at 0 with no geometry violations. Issue #24.

## What is open

- **Year in review (idea).** A Duolingo-style personal recap for Sanggup:
  shareable vertical cards with a persona (a Sang-style name for how you
  showed up this year) and a stats card (stages logged, paths explored,
  sign-offs earned, longest streak). Self-referenced only, never ranked
  against other learners, generated on device, and always warm about a
  quiet year. From the [year in review](https://vanipy.com/kaji/year-in-review/)
  note. Nothing built. Tracked as issue #2.
- **Continue-learning pill (idea).** Sanggup is mostly reading: each stage is a short written lesson you read and then log. While a lesson is open on Android, show it as an Android 16 Live Update (promoted ongoing notification) in the style of a "continue reading" pill: the skill and stage title as the status-bar chip, Sang as the icon, and one action to jump back into that stage. It would exist only while a lesson is actually open or paused mid-read, and clear when the stage is logged or closed. Below Android 16 it degrades to a normal ongoing notification. It must be tied to that real reading session, not used as a reminder or streak nudge. Open question: what counts as "reading in progress" is not settled, because the app has no per-stage reading position yet (only self-logged practice and a streak). From the [Continue Reading pill](https://vanipy.com/kaji/continue-reading-pill/) note. Nothing built. Tracked as issue #3.

## What is not built

- Accounts, an instructor dashboard across students, and syncing sign-off
  requests between devices. Both roles share one device today.
- Streaks and any content for paths that do not exist yet.

Built with AI assistance. Not everything has been reviewed by Irvan.

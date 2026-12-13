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
  numbered diamond at the joint, and tapping one lists its paths and opens
  them. Issue #9.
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
- **Known gap: wire crossings.** 22 wires cross without meeting at a diamond.
  That is a drawing artifact, not a missing relationship, and it is counted by
  a test so it cannot get worse. Reaching zero needs a different drawing form
  (braces on the rim, or two screens by group), which is Irvan's call.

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

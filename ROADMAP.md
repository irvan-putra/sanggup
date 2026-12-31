# Roadmap

Sanggup is a prototype learning app: 25 skill paths, 463 stages, all local to the
device. This file is the state of the app. The issues carry the detail, and the
research numbers live there rather than here.

## What is built

- 25 paths with 463 stages, each with its own sources, limits and honesty note.
- Two roles on one device, learner and instructor, with sign-off by a short code.
- Sub-skills: a path can hold more than one sequence, each unlocking in its own run.
  Speaking does it with talk and slides; Security does it with personal
  security, cyber security and agent security.
- Shared steps: 22 steps are taught in more than one path, and one tick counts in
  every path that teaches the step.
- A skill map of 22 joints drawn as a landscape: distance means relatedness, and
  every wire is routed clear of the tiles and their labels.
- The map's positions and wires are generated from `data.js` and committed; the
  test fails when they go stale. Irvan's own arrangement is the committed one.
- An editor behind `?edit`: tap to pick a tile or dot up, tap to place it, with
  live overlap, crossing and wire-through counts and both generator tables.
- Tapping a dot floats its step card beside it: the step, and each place with its
  description and progress.
- A nearest-three list measured from the paths the learner has ticked.
- Every view has an address (`#map`, `#teach`, `#<skill>`), and every stage has
  its own (`#<skill>/<stage>`), so back returns to where you came from, links
  open the right view or stage, and each path lists its stages as an index of
  those addresses.
- Shared plan links and a community starter kit page.
- What you can do, beside the tick: a baseline question when a path starts, answered on the
  same scale the path ends on and skippable; an optional level under a done stage; a re-check
  a week after "without the recipe"; and a profile that counts the levels next to the stage
  count. None of it ticks a stage, and a stage still counts when it is ticked, in one tap.

## What is open

- **A diagnostic at the start of a path, instead of a question (next step).** The baseline is a
  self-report today: it records what the learner said they could do, not what anyone saw them
  do. The replacement is three tasks taken from the path's own stages, done for real before the
  path starts and recorded against those same stages, so the end has something the learner
  actually did to compare against. The page says this where the numbers are. Nothing built.
- **A streak, which is a different object from a quota (idea).** Learning here is a streak:
  consecutive days, and a missed day resets the run, because a path is meant to be done a step at a
  time and what decays is the habit. That is not a stamp card: a quota collects N within a window
  and gaps cost nothing (six stamps in three months), while a streak counts the days in a row and
  the cost of a gap is the run itself. The arithmetic differs and so does the reminder: a streak
  says "today is not done yet, the run is at 12", and it carries the deadline of the day it belongs
  to, so the time left shows in the notification itself rather than in a number he has to open the
  app to read; a quota would say "4 of 6, window closes in March". Nothing built. Issue #31 holds
  the open questions, and two of them are settled (Irvan, 2026-12-25): a day counts when a stage is
  ticked, and the streak is one run across the whole app rather than one per skill path. Where it
  shows is still open. It reads
  kindly after a gap and is never ranked against another learner, which is the rule the year-in-review
  item already follows.
- **Year in review (idea).** A private, on-device recap of the learner's year as
  shareable cards, never ranked against other people. Nothing built. Issue #2.
- **Continue-learning pill (idea).** An Android 16 Live Update while a lesson is
  open, tied to that real reading session rather than used as a nudge. Nothing
  built. Issue #3.
- **An animated Sang, and what a widget can run (idea).** Rive for a character
  that reacts, Lottie for fixed loops, and pre-rendered stills on a widget
  because RemoteViews cannot host a runtime; research in the [Kaji
  note](https://vanipy.com/kaji/lottie-rive-android-animation/). Nothing built.
  Issue #33.
- **A stage on pay, a raise and a promotion conversation (idea).** The Career path prepares a person for a job or a move, and has nothing on asking for more in the job they already have: no stage on pay, a raise or a promotion conversation, and managing up is about visibility, not about asking. From the [nine hopes](https://vanipy.com/kaji/nine-hopes/#be-a-little-selfish-about-work) page. Nothing built. Issue #53.
- **An exercise that sorts what you control from what you influence and what you do not (idea).** A list of what is on the person's mind, each item placed in one of three columns, with the smallest next action for what they control and something to stop doing for what they do not. From the [nine hopes](https://vanipy.com/kaji/nine-hopes/#know-how-much-is-inside-our-control) page. Nothing built. Issue #54.
- **A practice record that is not a done-means (idea).** A music stage can carry a line about a session that was bad and was still worth doing, stored on the device and not ticked, so the path's progress figure does not move. From the [nine hopes](https://vanipy.com/kaji/nine-hopes/#keep-a-hobby-we-are-bad-at) page. Nothing built. Issue #55.
- **A Self care stage on sending the first message (idea).** One person, one reason, the message in three lines, sent the same day in whatever app the person uses, and what to do when nobody answers. From the [nine hopes](https://vanipy.com/kaji/nine-hopes/#make-the-plan-and-send-the-first-message) page. Nothing built. Issue #57.
- **A Self care stage on keeping one promise to yourself (idea).** One small promise, the day it is for, what to do when it is not kept, and the record kept where the person will see it, without a streak. From the [nine hopes](https://vanipy.com/kaji/nine-hopes/#stop-making-happiness-wait) page. Nothing built. Issue #56.

- [#37 Coverage gate at 100%, no exclusions: JVM unit tests, the ratchet, and the emulator smoke in the check list](https://github.com/irvan-putra/sanggup/issues/37)
- [#38 Android unit tests fail when Robolectric cannot fetch its android-all jar](https://github.com/irvan-putra/sanggup/issues/38)
- [#40 3D track: a build project from the $5.28 force-feedback glove finger](https://github.com/irvan-putra/sanggup/issues/40)
- [#41 3D track: the motorised glove build as its own stage](https://github.com/irvan-putra/sanggup/issues/41)
- [#42 3D track: a pepper ghost stage, glass at 45 degrees on a printed stand](https://github.com/irvan-putra/sanggup/issues/42)
- [#43 Per-stage addresses, and an index of the stages on every skill page](https://github.com/irvan-putra/sanggup/issues/43)
- [#44 Hardware tile, with 3D modelling as a tag inside it](https://github.com/irvan-putra/sanggup/issues/44)
- [#45 Stage addresses in the stage own words, with the stage id kept as an alias](https://github.com/irvan-putra/sanggup/issues/45)
- **Mutation testing.** The app's JVM unit tests get a PIT gate, and the web side a Stryker one. Issue [#48](https://github.com/irvan-putra/sanggup/issues/48).
- [#53 Career: a stage on pay, a raise and a promotion conversation](https://github.com/irvan-putra/sanggup/issues/53)
- [#54 Decisions: sort what you control from what you influence and what you do not](https://github.com/irvan-putra/sanggup/issues/54)
- [#55 A practice record that is not a done-means: did it, was bad, enjoyed it](https://github.com/irvan-putra/sanggup/issues/55)
- [#56 Self care: a stage on keeping one promise to yourself](https://github.com/irvan-putra/sanggup/issues/56)
- [#57 Self care: a stage on sending the first message](https://github.com/irvan-putra/sanggup/issues/57)
- [#47 Mutation testing: the gate, the weekly run and the first measurement](https://github.com/irvan-putra/sanggup/issues/47)
- [#50 Three Coding stages on the three questions before work is automated](https://github.com/irvan-putra/sanggup/issues/50)
- [#51 Every skill ends at a real credential and a real competition, verified against Indonesian sources](https://github.com/irvan-putra/sanggup/issues/51)
- [#59 the release gate pin still names a commit patuh no longer holds](https://github.com/irvan-putra/sanggup/issues/59)
- [#62 Two Coding stages on the Dive into Deep Learning notebooks](https://github.com/irvan-putra/sanggup/issues/62)
- [#63 Three Craft stages: an AirPod as a 3D mouse](https://github.com/irvan-putra/sanggup/issues/63)
- [#64 Drawing, the sixth Craft sub-skill, and the stage counts corrected](https://github.com/irvan-putra/sanggup/issues/64)

## Settled

- **No layout tool beats his map.** Best of ten, d3-force retuned, still left 36
  crossing pairs against his 0. Issue #22.
- **Planarity and solvers do not get there either.** The graph is planar and his
  drawing is a planar straight-line embedding; the best solver pass still left 94
  routed crossings. Issue #24.
- **Scoring candidates with the real router halves the error, not the knots.**
  Best routed candidate: 19 crossing pairs against his 0. Issue #25.
- **Compaction and seeded search both fail.** Compaction keeps 0 crossings but
  loses label clearance, and all 8 perturbations of his layout lost the zero.
  Issue #26.
- **The map draws no you-are-here marker.** The nearest list still measures from
  that position; the mark read as another object on a picture about the skills.
  Issue #28.

## What is not built

- Accounts, an instructor dashboard across students, and syncing sign-off
  requests between devices. Both roles share one device today. Issues #29 and #30.
- Streaks (the shape is written up under "What is open") and any content for paths
  that do not exist yet. Issues #31 and #32.

## Checks

`npm test` regenerates the map and its wires and fails when the committed copies
no longer match, then runs the browser suite. It needs Chromium and Graphviz
`dot`. After changing a skill, run `node tools/landscape.mjs`, then
`node tools/measure-labels.mjs`, then `node tools/landscape-edges.mjs`, and
commit the results.

Built with AI assistance. Not everything has been reviewed by Irvan.

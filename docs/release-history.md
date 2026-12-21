# Sanggup Android release notes history

Earlier versions' change notes, kept as a record. Releases do not use this
file: each release body is `android/release-notes/<version>.md` only, so no
release repeats another version's notes.

## Changes since 0.2.2

Content parity with web prototype 0.2.5:

- Milestone sign-off requests now share a link to a sign-off web page where the reviewer ticks the checklist and records a sign-off code. The code is a hash-derived conversation record, not identity proof; both the app and the sign-off page say so.
- New study-group plan page: write a plan, share the link, and members tick their parts locally.
- New community kit page: starter materials for running a small learning community.
- Career gains the "Place your skill and confidence honestly" stage with an original four-quadrants diagram adapted from an IDSW 2026 lightning talk (attributed on the diagram).
- Sign-off and plan share links always point at the public web base, so they open in a browser when tapped from the offline app.
- Security basics becomes Security and cyber security: one path, two runs that
  unlock in their own order, personal security (9 stages) and cyber security
  (13 new stages, from setting up a lab you are allowed to break to writing the
  finding). The grid stays 5x5 with 25 paths, now 324 stages.
- No new permissions, no signing-key change.

## Changes since 0.2.1

- The Home skill icon is now a house outline instead of a sparkle.

## Changes in 0.2.1 since 0.2.0

Content parity with the web version, 21 commits bundled:

- Cross-skill references are now hyperlinks that scroll to the exact stage they mean, and #languages resolves to the Languages path.
- Security gains the lost-wallet preparation stage (web-only until now), and the Focus capture Tools line links tindak web.
- Tool links are web-only and verified: menit, tengok and kokok point at their web versions with the limits those pages state; tindak points at the tindak web app.
- The shared milestone note no longer uses safety framing; lost-wallet timing wording softened; small wording fixes in Negotiation and Presenting.
- An automated upgrade check now verifies that an in-place update keeps learner progress, done states and the streak (v0.1.4 to v0.2.0 verified).

## Changes since 0.1.4

Content parity with the web version, 29 web commits bundled:

- Disasters and First aid merge into one Safety and emergencies path, and a new Security basics path (home security, phishing, passwords and 2FA) joins the grid, which stays 5x5.
- Branding and creator grows to a full path: personal branding, consultation and freelancing stages plus the earlier marketing series.
- Career moves reorganizes into one direct path with managing-up, staff engineering and AI-era stages; Coding joins as its own tile with falsehoods-style breaking exercises and a code-review stage; investing basics, corporation concepts and fiscal sponsorship stages land in Money and Network.
- Network gains community-renewal, knowledge handover, paperwork and personal memory-file stages; Home broadens from Tidying with 3D printing and plastic recycling; Self care gains movement stages; Writing gains book interviewing; Cooking gains a food-prep week stage.
- Emergency numbers are jurisdiction-qualified against Kominfo's 112 page: 112 coverage depends on your city or regency, 119 for medical.
- Seven stage cards gain an optional "Tools to try" line linking sibling apps (tindak, menit, kokok, tengok APKs; kapan, nada, denting, daya, bedah web prototypes), each marked optional with the manual route stated. The web footer now links this Android test build.
- Shareable direct skill links via hash routing (#network and friends), with aliases for merged paths.

Every stage keeps its id, so progress and pending sign-off requests carry over. No new permissions, no signing-key change.

Update over 0.1.4 with the same package and release key. Do not uninstall or clear storage, which would remove local progress.

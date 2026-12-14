# 07: Guided tour for new students

**What to build:** a short guided tour that explains StudySprint to a new student.

- A 4-step tour in a modal dialog, styled as an index card: creating a deck; adding cards (question on the front, answer on the back); the five boxes (Got it moves a card up one box, stopping at Box 5, Missed it sends it back to Box 1, lower boxes come first); and starting a study session.
- Each step shows "Step n of 4", with Back, Next (Done on the last step) and Skip tour. Escape closes it.
- It opens on a first visit. Finishing, skipping or closing it is remembered in the browser's localStorage, so it doesn't open again on its own. A Tour button on every page replays it.
- Browser only: no server code, no database, no new npm packages.

Work test-first through these seams, agreed with the user: the pure tour state (moving between steps, finishing, skipping), the step content (four steps, in order, with the box rules matching L3–L5), and the tour storage helpers (whether to open automatically, marking the tour done, storage that throws). The dialog itself is checked in the browser; no component-testing library is added.

**Blocked by:** None (tickets 01–06 are done).

**Spec:** `.scratch/studysprint-v1/spec.md` (Guided tour scope; user stories 57–62; FR11; AC45–AC50)

**Status:** ready-for-agent

- [ ] AC45 The tour opens at step 1 on a first visit, with focus inside it
- [ ] AC46 Next, Back and Done work, and the four steps match FR11 and L3–L5
- [ ] AC47 Done, Skip tour and Escape close it, and it stays closed after a reload
- [ ] AC48 The Tour button replays it from step 1
- [ ] AC49 Keyboard only, visible focus, reduced motion, 375/768/1280 px with no sideways scroll
- [ ] AC50 Pages still work when localStorage throws
- [ ] README skills table updated with the skills actually used

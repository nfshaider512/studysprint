# 07: Guided tour for new students

**What to build:** a short guided tour that explains StudySprint to a new student.

- A 4-step tour in a modal dialog, styled as an index card: creating a deck; adding cards (question on the front, answer on the back); the five boxes (Got it moves a card up one box, stopping at Box 5, Missed it sends it back to Box 1, lower boxes come first); and starting a study session.
- Each step shows "Step n of 4", with Back, Next (Done on the last step) and Skip tour. Escape closes it.
- It opens on a first visit. Finishing, skipping or closing it is remembered in the browser's localStorage, so it doesn't open again on its own. A Tour button on every page replays it.
- Browser only: no server code, no database, no new npm packages.

Work test-first through these seams, agreed with the user: the pure tour state (moving between steps, finishing, skipping), the step content (four steps, in order, with the box rules matching L3–L5), and the tour storage helpers (whether to open automatically, marking the tour done, storage that throws). The dialog itself is checked in the browser; no component-testing library is added.

**Blocked by:** None (tickets 01–06 are done).

**Spec:** `.scratch/studysprint-v1/spec.md` (Guided tour scope; user stories 57–62; FR11; AC45–AC50)

**Status:** done (merged 2026-12-14 as `819ad05`)

- [x] AC45 The tour opens at step 1 on a first visit, with focus inside it
- [x] AC46 Next, Back and Done work, and the four steps match FR11 and L3–L5
- [x] AC47 Done, Skip tour and Escape close it, and it stays closed after a reload
- [x] AC48 The Tour button replays it from step 1
- [x] AC49 Keyboard only, visible focus, reduced motion, 375/768/1280 px with no sideways scroll
- [x] AC50 Pages still work when localStorage throws
- [x] README skills table updated with the skills actually used

## Comments

### 2026-12-14: built, reviewed, merged and checked live

- **Spec first:** `c1d5e3a` added FR11, user stories 57–62, AC45–AC50 and this ticket.
- **Tests first:** five red-then-green pairs, with each failing test committed first:
  - `45fe975` → `504dcfa`: moving between steps;
  - `a464d13` → `a1accf5`: finishing after step 4, and Skip;
  - `d138ea6` → `f43a3cb`: the four steps, with the box step checked against L3–L5;
  - `21d41e9` → `0b40bf8`: remembering the tour once it's done;
  - `7fdfdb8` → `afab20c`: storage that throws.

  89 tests now pass. As agreed, no component-testing library was added: the dialog was checked in the browser.
- **The UI:** `e279340` adds the native `<dialog>` and a "? Tour" button on every page, mounted in the layout. No new npm packages. Lint rejected setting state in an effect, so the first-visit check runs in a lazy `useState` initialiser in the browser only. The markup is the same as the server's, and no hydration errors appeared.
- **AC45–AC50, checked in Chrome** (local production build):
  - first visit: the tour opens at "Step 1 of 4" with focus on Next, and the page behind it is blocked;
  - keyboard only: Enter, Shift+Tab and Enter move Next and Back; step 4 shows Done;
  - Escape, Skip tour and Done each close the tour and store the flag, and a reload doesn't reopen it;
  - the Tour button replays from step 1 on a deck page, and focus returns to it afterwards;
  - at 375, 768 and 1280 px: no sideways scroll, buttons at least 44 px tall, stacked at 375 px;
  - in a sandboxed frame where localStorage throws, the page loaded, the tour opened and Skip closed it;
  - no console errors.
- **How the widths were checked:** the browser window wouldn't resize, so the three widths were measured in frames of those widths.
- **Reduced motion:** not emulated. The tour has no animation of its own; the shared button press effect already turns off with reduced motion.
- **Code review**, applied in `d33b1e7`:
  - Escape now closes the dialog natively and `onClose` records it as Skip. Before this, a repeated Escape could close the dialog without updating the state or remembering it. Re-checked with three Escapes in a row, and the third one was remembered.
  - Focus returns to the Tour button even after an automatic open.
  - The secondary button style moved to `styles.ts`, a duplicate `aria-live` was removed, and comments were added on hydration and header alignment.
  - Not changed: the reviewer's renaming suggestions (`next`, `back`, `skip`) and storing the step from 0.
- **Live check** (after merge `819ad05`; CI and Vercel succeeded): on the first visit the tour opened at step 1. Done on step 4 closed it, a reload didn't reopen it, the Tour button replayed it from step 1, and Escape closed it. No console errors. That browser now has the tour flag stored for the live site.

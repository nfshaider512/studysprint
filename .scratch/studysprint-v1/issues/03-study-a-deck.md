# 03: Study a deck with Leitner answers

**What to build:** From a Deck's page, the student presses **Study** and starts a Study Session. Every Card in the Deck is loaded once, in study order (ascending Box, oldest first within a Box), and that order is fixed for the whole session. Each Card shows its front and a position indicator ("n of total"). **Show answer** reveals the back, and then the student picks **Got it** or **Missed it**.

The browser sends only the Card id and the result ("correct" or "incorrect"). The server reads the Card's stored Box, applies the Leitner rule and saves the new Box at once:
- Got it: new Box = min(Box + 1, 5).
- Missed it: new Box = 1.

The next Card is then shown. If saving fails, an error is shown and the same Card stays on screen so the student can retry. Missed Cards are not shown again in the same session. After the last Card, a "Session complete" screen links back to the Deck, with no counts. A Deck with no Cards shows "No cards yet" and a link back.

Work test-first through the approved seams: the pure `nextBox` function, and the StudySprint service (`startSession`, `recordAnswer`) running against the in-memory repository.

**Spec:** `.scratch/studysprint-v1/spec.md` (FR5–FR8; Leitner L1–L9; S9; AC12–AC21)

**Branch:** `ticket-3`, merged into `main` as `552ec99`. The Back-button fix followed on `fix-3-back-button` (`83f08ed`).

**Blocked by:** 02 (Add cards to a deck and view them).

**Status:** done

- [x] Mandatory scenarios, written before the implementation, and passing:
  - [x] **T1:** a Box 2 Card answered correct moves to Box 3.
  - [x] **T2:** a Box 5 Card answered correct stays in Box 5.
  - [x] **T3:** a Box 4 Card answered wrong resets to Box 1.
- [x] Other tests written before the implementation, and passing:
  - [x] `nextBox` gives Got it 1→2, 2→3, 3→4, 4→5, 5→5, and Missed it 1–5→1.
  - [x] `startSession` returns every Card of the Deck exactly once, in study order.
  - [x] `recordAnswer` saves the computed Box.
  - [x] `recordAnswer` rejects an unknown Card id, and rejects any result other than "correct" or "incorrect", leaving data unchanged.
- [x] AC12: Got it on a Card in Box n (n < 5) saves Box n + 1.
- [x] AC13: Got it on a Card in Box 5 leaves it in Box 5.
- [x] AC14: Missed it on a Card in any Box saves Box 1.
- [x] AC15: Cards in Boxes 3, 1, 2, 1 are shown 1, 1, 2, 3, with the older Box 1 Card first.
- [x] AC16: a Deck with N Cards shows exactly N Cards, each once, and then "Session complete".
- [x] AC17: a Card answered Missed it is not shown again in the same session.
- [x] AC18: Box changes during a session don't reorder the remaining Cards.
- [x] AC19: closing the page mid-session keeps the Boxes of every Card already answered.
- [x] AC20: studying an empty Deck shows "No cards yet".
- [x] AC21: an unknown Card id or an invalid result is rejected by the server, and nothing changes.
- [x] The front is shown first, Show answer reveals the back, and only then are Got it and Missed it available. "n of total" is shown.
- [x] A failed save shows an error and keeps the same Card on screen for a retry.
- [x] Checked by hand against the Supabase project: a full session updates `cards.box` as expected, and the Deck page shows the new Boxes afterwards.
- [x] Any Claude Code skill actually run for this ticket is added to the README's "Claude Code skills used" section.

## Comments

### 2026-12-13: checklist ticked, with evidence

The boxes were ticked after the fact. The work was done on 2026-12-12; the evidence for each item:

- **T1–T3 and the other tests:** written first with the `tdd` skill, as ten red-then-green commit pairs. They are in `leitner.test.ts`, `session.test.ts` and `service.test.ts`, and all pass.
- **AC12–AC16 and AC20:** checked in Chrome on the live site and on local production builds, with Boxes confirmed by read-only Supabase queries (ticket 05 Stage 3, the ticket 04 regression run, and Stage 4).
- **AC17 and AC18:** covered by the session-state tests ("never goes back"; "keeps the order it started with"). Confirmed in the browser sessions above.
- **AC19:** an interrupted session kept the answers already given. Tested on 2026-12-12 by stopping after 2 of 4 cards and checking Supabase.
- **AC21:** unknown and malformed card ids and invalid results posted straight to the action were rejected, and the Box was unchanged.
- **Front, Show answer, Got it / Missed it, "n of total":** seen in every browser session.
- **README:** `tdd` and `code-review` rows for ticket 03 are present.

**Still open: "A failed save shows an error and keeps the same Card on screen for a retry"** (FR6). Tested on 2026-12-13 in Chrome against a local production build, using the Physics card. Its Box was unchanged afterwards.
- **Database fails** (server restarted with an unreachable database address): **pass.** "Could not save your answer. Please try again." appeared, and the same card stayed with Got it and Missed it ready.
- **Connection fails** (server stopped while the study page was open): **fail.** The call threw in the browser, and Next.js replaced the page with its generic "This page couldn't load" screen. The student loses the session screen instead of seeing the error and retrying. Answers already saved are unaffected.
- **Proposed fix (not yet made):** in `study-session.tsx`, catch a thrown `recordAnswerAction` call and show the same "Could not save your answer. Please try again." message.

### 2026-12-13: failed save on a dropped connection fixed (branch `fix-3-failed-save`)

- **Tests first:** two red-then-green pairs. `179b32b` was red and `5025a17` made it pass (the helper passes the server's result through). `59a40cf` was red, failing on purpose when a "Failed to fetch" error escaped, and `bde0a39` made it pass. Now 74 tests.
- **The fix:**
  - `saveAnswer` in `save-answer.ts` wraps the answer call. A call that throws becomes "Could not save your answer. Please try again.", and the error is logged to the browser console.
  - `SAVE_FAILED_MESSAGE` is one constant shared with the server action, so the database-failure and connection-failure cases show the same text.
  - The study session uses the helper.
- **Checked in Chrome** (local production build, Physics card):
  - With the server stopped, Got it kept the study page and showed the message, with the same card and Got it / Missed it ready.
  - After restarting the server, a retry (Missed it) saved and reached "Session complete".
  - The card stayed in Box 1, because Missed it on a Box 1 card saves Box 1 again.
- **Code review:** no blockers. Applied: the error is now logged, and the constant was renamed to `SAVE_FAILED_MESSAGE`.
- **Known edge case, not changed:** if a save reaches the server but its response is lost, the student sees the error and may retry. Because the server applies the Leitner rule to the stored Box (S9), a retried Got it would move the card up one more Box. The spec doesn't cover this, and it needs a connection to drop at that exact moment.

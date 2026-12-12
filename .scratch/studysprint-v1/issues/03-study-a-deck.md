# 03: Study a deck with Leitner answers

**What to build:** From a Deck's page, the student presses **Study** and starts a Study Session. Every Card in the Deck is loaded once, in study order (ascending Box, oldest first within a Box), and that order is fixed for the whole session. Each Card shows its front and a position indicator ("n of total"). **Show answer** reveals the back, and then the student picks **Got it** or **Missed it**.

The browser sends only the Card id and the result ("correct" or "incorrect"). The server reads the Card's stored Box, applies the Leitner rule and saves the new Box at once:
- Got it: new Box = min(Box + 1, 5).
- Missed it: new Box = 1.

The next Card is then shown. If saving fails, an error is shown and the same Card stays on screen so the student can retry. Missed Cards are not shown again in the same session. After the last Card, a "Session complete" screen links back to the Deck, with no counts. A Deck with no Cards shows "No cards yet" and a link back.

Work test-first through the approved seams: the pure `nextBox` function, and the StudySprint service (`startSession`, `recordAnswer`) running against the in-memory repository.

**Spec:** `.scratch/studysprint-v1/spec.md` (FR5–FR8; Leitner L1–L9; S9; AC12–AC21)

**Branch:** `ticket/03-study-a-deck`, merged into `main` when done.

**Blocked by:** 02 (Add cards to a deck and view them).

**Status:** ready-for-agent

- [ ] Mandatory scenarios, written before the implementation, and passing:
  - [ ] **T1:** a Box 2 Card answered correct moves to Box 3.
  - [ ] **T2:** a Box 5 Card answered correct stays in Box 5.
  - [ ] **T3:** a Box 4 Card answered wrong resets to Box 1.
- [ ] Other tests written before the implementation, and passing:
  - [ ] `nextBox` gives Got it 1→2, 2→3, 3→4, 4→5, 5→5, and Missed it 1–5→1.
  - [ ] `startSession` returns every Card of the Deck exactly once, in study order.
  - [ ] `recordAnswer` saves the computed Box.
  - [ ] `recordAnswer` rejects an unknown Card id, and rejects any result other than "correct" or "incorrect", leaving data unchanged.
- [ ] AC12: Got it on a Card in Box n (n < 5) saves Box n + 1.
- [ ] AC13: Got it on a Card in Box 5 leaves it in Box 5.
- [ ] AC14: Missed it on a Card in any Box saves Box 1.
- [ ] AC15: Cards in Boxes 3, 1, 2, 1 are shown 1, 1, 2, 3, with the older Box 1 Card first.
- [ ] AC16: a Deck with N Cards shows exactly N Cards, each once, and then "Session complete".
- [ ] AC17: a Card answered Missed it is not shown again in the same session.
- [ ] AC18: Box changes during a session don't reorder the remaining Cards.
- [ ] AC19: closing the page mid-session keeps the Boxes of every Card already answered.
- [ ] AC20: studying an empty Deck shows "No cards yet".
- [ ] AC21: an unknown Card id or an invalid result is rejected by the server, and nothing changes.
- [ ] The front is shown first, Show answer reveals the back, and only then are Got it and Missed it available. "n of total" is shown.
- [ ] A failed save shows an error and keeps the same Card on screen for a retry.
- [ ] Checked by hand against the Supabase project: a full session updates `cards.box` as expected, and the Deck page shows the new Boxes afterwards.
- [ ] Any Claude Code skill actually run for this ticket is added to the README's "Claude Code skills used" section.

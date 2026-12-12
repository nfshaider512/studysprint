# 04: Frontend design, security verification and regression check

**What to build:** StudySprint gets a finished, consistent look across every page (deck list, deck page, study session), and is then confirmed to be secure and unbroken.

1. **Frontend design.** Use the `frontend-design` skill to set the visual direction, then apply it to every existing page:
   - A warm off-white background.
   - One strong accent colour, used consistently for primary actions and focus states.
   - Large, readable flashcards in the study session.
   - A card flip interaction: front to back when the student chooses Show answer.
   - Clearly distinct **Got it** and **Missed it** buttons.
   - A layout that works on mobile and desktop.

   This is presentation only. It adds no features and changes no behaviour, validation rules or Leitner logic. Any new npm package (for example a font or animation library) needs approval first.
2. **Security verification.** Confirm the finished app meets every security requirement in the spec, and fix anything that doesn't.
3. **Regression check.** After the design and security work, run the full automated suite, and repeat every user workflow from tickets 01–03 by hand against the Supabase project in a production build.

Record the outcome of the security and regression checks in a short checklist appended to this ticket under `## Comments`, with the date. Never record any secret values. If a fix changes behaviour, add or adjust a test first and never weaken an existing one.

**Spec:** `.scratch/studysprint-v1/spec.md` (Frontend Design Requirements UI1–UI6; FR1–FR8 behaviour unchanged; Security Requirements S1–S11; AC22–AC25, AC28, AC31–AC34; Testing Decisions)

**Branch:** `ticket/04-design-security-and-regression`, merged into `main` when done.

**Blocked by:** 03 (Study a deck with Leitner answers).

**Status:** ready-for-agent

### Frontend design

- [ ] The `frontend-design` skill was run, the chosen direction (background colour, accent colour and type choices) is noted in this ticket under `## Comments`, and the skill is added to the README's "Claude Code skills used" section only after it has actually run.
- [ ] Every page uses a warm off-white background, never pure white (`#FFFFFF`).
- [ ] Exactly one strong accent colour is used for primary actions (Create deck, Add card, Study, Show answer) and focus rings. Text and buttons meet WCAG AA contrast (4.5:1 for body text).
- [ ] In the study session, the flashcard is the main element on screen. Its text is at least 20px on mobile and larger on desktop, and the longest allowed text (200 characters) fits without being cut off or overflowing.
- [ ] Show answer flips the card from front to back with a visible flip animation. With `prefers-reduced-motion` set, the back appears without the animation. Got it and Missed it are still only available after the flip.
- [ ] Got it and Missed it are large, clearly labelled, and visually distinct from each other (not by colour alone), with tap targets of at least 44×44px.
- [ ] At 375px, 768px and 1280px widths, every page has no horizontal scrolling, and all forms, buttons, the card and the "n of total" indicator are usable.
- [ ] The behaviour of every page is unchanged: the regression checks below pass.

### Security verification

- [ ] AC22: Row Level Security is enabled on `decks` and `cards`, and `pg_policies` shows no policies for either table.
- [ ] AC23: REST requests with the publishable (anon) key return no rows from either table, and inserts into either table fail.
- [ ] AC24: after `npm run build`, the `.next` output and the rendered page HTML don't contain the `SUPABASE_SECRET_KEY` value, and no `NEXT_PUBLIC_` environment variable holds a Supabase key or URL.
- [ ] AC25: `git ls-files` shows no `.env*` file except `.env.example`, and searching the Git history finds no secret value.
- [ ] Every Supabase access goes through the server-only module. No client component imports it.

### Regression

- [ ] Regression (automated): `npm test` passes with at least 6 tests, and none have been deleted or weakened since ticket 03. These six required scenarios are present and passing:
  - **T1:** Box 2 answered correct moves to Box 3.
  - **T2:** Box 5 answered correct stays in Box 5.
  - **T3:** Box 4 answered wrong resets to Box 1.
  - **T4:** study order puts Box 1 before Box 2 and Box 3.
  - **T5:** an empty front is rejected.
  - **T6:** a 201-character back is rejected.

  Deck name validation and the service's create-deck, add-card, start-session and record-answer tests also still pass.
- [ ] Regression (by hand, `npm run build` then `npm start`, against the Supabase project), each recorded pass or fail:
  - [ ] Create a Deck, including the required and 80-character errors.
  - [ ] Add Cards, including the required and 200-character errors.
  - [ ] An unknown Deck shows not-found.
  - [ ] Study order is followed.
  - [ ] The card flips.
  - [ ] Got it and Missed it move Cards correctly, including staying in Box 5.
  - [ ] Session complete is shown at the end.
  - [ ] An empty Deck shows "No cards yet".
  - [ ] The above is repeated at mobile width.
- [ ] Any failure found is fixed on this branch, and the affected checks are re-run and recorded as passing.

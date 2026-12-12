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

**Branch:** `ticket-4` (named to match tickets 01–03), merged into `main` when done.

**Blocked by:** 03 (Study a deck with Leitner answers).

**Status:** done

### Frontend design

- [x] The `frontend-design` skill was run, the chosen direction (background colour, accent colour and type choices) is noted in this ticket under `## Comments`, and the skill is added to the README's "Claude Code skills used" section only after it has actually run.
- [x] Every page uses a warm off-white background, never pure white (`#FFFFFF`).
- [x] Exactly one strong accent colour is used for primary actions (Create deck, Add card, Study, Show answer) and focus rings. Text and buttons meet WCAG AA contrast (4.5:1 for body text).
- [x] In the study session, the flashcard is the main element on screen. Its text is at least 20px on mobile and larger on desktop, and the longest allowed text (200 characters) fits without being cut off or overflowing.
- [x] Show answer flips the card from front to back with a visible flip animation. With `prefers-reduced-motion` set, the back appears without the animation. Got it and Missed it are still only available after the flip.
- [x] Got it and Missed it are large, clearly labelled, and visually distinct from each other (not by colour alone), with tap targets of at least 44×44px.
- [x] At 375px, 768px and 1280px widths, every page has no horizontal scrolling, and all forms, buttons, the card and the "n of total" indicator are usable.
- [x] The behaviour of every page is unchanged: the regression checks below pass.

### Security verification

- [x] AC22: Row Level Security is enabled on `decks` and `cards`, and `pg_policies` shows no policies for either table.
- [x] AC23: REST requests with the publishable (anon) key return no rows from either table, and inserts into either table fail.
- [x] AC24: after `npm run build`, the `.next` output and the rendered page HTML don't contain the `SUPABASE_SECRET_KEY` value, and no `NEXT_PUBLIC_` environment variable holds a Supabase key or URL.
- [x] AC25: `git ls-files` shows no `.env*` file except `.env.example`, and searching the Git history finds no secret value.
- [x] Every Supabase access goes through the server-only module. No client component imports it.

### Regression

- [x] Regression (automated): `npm test` passes with at least 6 tests, and none have been deleted or weakened since ticket 03. These six required scenarios are present and passing:
  - **T1:** Box 2 answered correct moves to Box 3.
  - **T2:** Box 5 answered correct stays in Box 5.
  - **T3:** Box 4 answered wrong resets to Box 1.
  - **T4:** study order puts Box 1 before Box 2 and Box 3.
  - **T5:** an empty front is rejected.
  - **T6:** a 201-character back is rejected.

  Deck name validation and the service's create-deck, add-card, start-session and record-answer tests also still pass.
- [x] Regression (by hand, `npm run build` then `npm start`, against the Supabase project), each recorded pass or fail:
  - [x] Create a Deck, including the required and 80-character errors.
  - [x] Add Cards, including the required and 200-character errors.
  - [x] An unknown Deck shows not-found.
  - [x] Study order is followed.
  - [x] The card flips.
  - [x] Got it and Missed it move Cards correctly, including staying in Box 5.
  - [x] Session complete is shown at the end.
  - [x] An empty Deck shows "No cards yet".
  - [x] The above is repeated at mobile width.
- [x] Any failure found is fixed on this branch, and the affected checks are re-run and recorded as passing.

### 2026-12-12: design, security and regression (branch `ticket-4`)

**Design direction (from the `frontend-design` skill)**
- **Idea:** index cards filed in five Leitner boxes. The flashcard is a ruled index card and the one bold element.
- **Colours:**
  - Background: warm paper `#f4f2ec`; card face `#fffdf7`.
  - Accent: cobalt ink `#2b44c7`, the only accent. Used for Create deck, Add card, Study, Show answer, Got it, the focus rings and the card's top rule. White on cobalt is 7.6:1.
  - Text: ink `#1d1c1a` (15.2:1 on the paper); muted `#5b574f` (6.4:1); errors `#a12a1f` (6.5:1). Input borders `#8a857a` are 3.3:1, above the 3:1 needed for controls. Error red is a status colour for error text only, not a second accent.
- **Type:** Atkinson Hyperlegible (400 and 700) through `next/font`, a typeface designed for legibility. No new npm packages.
- **Structure:**
  - Ruled lines run through the deck list, the card list and the card itself.
  - Each card's Box shows as five pips next to the "Box n" text.
- **Changed from the first idea:** the common cream page with a terracotta accent and a serif headline became cobalt "ink" on a ruled card. Card text sits on the card's ruled lines.
- **Flip and buttons:**
  - The flip is a 0.5 s CSS 3D turn. With `prefers-reduced-motion`, the transition is removed, confirmed in the built CSS.
  - Each new card starts face up.
  - Got it is filled with a ✓ and Missed it is outlined with a ↺, so they differ without colour.

**Responsive checks** (local production build, measured in 375, 768 and 1280 px frames)
- Home, deck page, study page, empty-deck study page and not-found: no horizontal scrolling on any of them.
- The same holds with 200-character card text, 200-character unbroken text and an 80-character unbroken deck name. Fixed during the check: long unbroken words overflowed the study card and the deck list.
- Card text is 24 px at 375 and 30 px from 640 up.
- Got it and Missed it are 48 px tall and at least 154 px wide.

**Security**
- AC22 and AC23: see the dated entry below.
- AC24 passed:
  - The secret key isn't in any of the 586 `.next` files, and the Supabase URL isn't in any of the 20 browser bundles.
  - The secret isn't in the live HTML of the home, deck and study pages.
  - No `NEXT_PUBLIC_` variable exists; the only mention is the warning in `.env.example`.
- AC25 passed: `.env.example` is the only env file tracked by Git, and the secret isn't in any of the 83 commits.
- Server-only access passed:
  - `supabase-repository.ts` starts with `import "server-only"`.
  - It is imported only by server components and `"use server"` actions.
  - The three client components import only actions, types, domain code and styles.

**Regression (automated):** passed. `npm test` ran 71 tests in 7 files. T1–T6 are present and pass, and ticket 04 changes no test file.

**Regression (by hand):** local production build against the Supabase project, in Chrome.

| Workflow | Desktop | 375 px |
| --- | --- | --- |
| Create deck: empty name shows "Deck name is required" | pass | pass |
| Create deck: 82 characters shows the 80-character error and keeps the text | pass | pass |
| Create deck "Regression check" (375 px: "Mobile check"): listed first | pass | pass |
| Add card: both empty shows both "required" errors | pass | pass |
| Add card: 201-character back (375 px: front) shows the 200-character error | pass | pass |
| Cards added in Box 1: three on desktop (one with 200 characters on both sides), one at 375 px | pass | pass |
| Unknown deck shows "Deck not found" | pass | pass |
| Study order: session 1 was card one, two, three; session 2 was two (Box 1), then one and three (Box 2, oldest first) | pass | pass |
| Card flips on Show answer; Got it and Missed it appear only after | pass | pass |
| Boxes: Got it 1→2→3; Missed it →1; Science Sample B stayed in Box 5 | pass | pass |
| "Session complete" shown | pass | pass |
| Empty deck shows "No cards yet" | pass | pass |
| Back button after a session shows the new Boxes (fix from `fix-3-back-button`) | pass | pass |

Every Box change was confirmed with a read-only Supabase query.

Test data added and kept, because the app can't delete: the "Regression check" deck with 3 cards. The Science sample cards moved Boxes. No secret values are recorded here.

### 2026-12-12: code-review corrections

- **FR7:** `3c3fdf2` added "You went through all N cards" to Session complete. The spec says "No counts are shown", so it was a behaviour change despite the "unchanged" tick. Removed; Session complete again shows only the heading and the link back.
- **Contrast figures:** corrected above (ink 15.2:1, error 6.5:1), recomputed with the WCAG formula. Everything still passes AA.

### 2026-12-13: review follow-ups, mobile regression and security results

**Code-review follow-ups** (`0f7d217`)
- Shared `studyPrimaryButton` and `studySecondaryButton` styles replace the repeated button classes, and `face` is renamed `cardFaceClasses`.
- "Back to the deck" on Session complete is a plain text link again, at your request. The accent is now used for Create deck, Add card, Study, Show answer and Got it, plus focus rings and the card's top rule.
- Kept at your request: the home-page description and the five Box dots.

**Mobile regression (375 px):** the 6 rows that were "n/a" now pass. This was a local production build against Supabase, in a 375 px frame in Chrome.
- The 82-character deck name shows the 80-character error.
- Deck "Mobile check" was created and listed first.
- A 201-character front shows "Front must be 200 characters or fewer", and nothing was saved.
- One card was added in Box 1.
- "Deck not found" is shown, with no horizontal scrolling.
- After studying (Got it 1→2), Back showed Box 2 with two filled dots, matching Supabase.
- "Session complete" shows no count, as FR7 requires.

**AC22: passed** (your check in the Supabase SQL editor). `decks` and `cards` both show `rls_enabled = true`, and `pg_policies` has no rows for either table.

**AC23: not done, still open.**
- No publishable (anon) key is set up yet, so the check couldn't run.
- One attempt was sent with the secret key by mistake. The secret key bypasses Row Level Security, so its results say nothing about AC23.
  - The insert into `decks` created a deck named "anon test". It's still in the database (confirmed read-only on 2026-12-13, no cards) and shows in the app's deck list.
  - The `cards` insert with an empty payload returned 400.
- To close AC23: create or copy the publishable key in Supabase, then run the two `curl` checks per table. Expect `[]` from the reads and an error from the inserts.

**Test data now in the database:** decks "Regression check" (3 cards), "Mobile check" (1 card) and "anon test" (no cards). The app can't delete them; they can be removed in the Supabase table editor if wanted.

### 2026-12-13: AC23 passed

- **How it was run:** with the publishable key, read from `.env.local` as `SUPABASE_PUBLISHABLE_KEY` and never printed. The script refuses to run if that key is missing or the same as the secret key. Against the Supabase REST API, for each table it sent one `GET ?select=*` and one `POST` insert.
- **Results:**
  - `decks` read: HTTP 401, `42501` permission denied, no rows.
  - `decks` insert: HTTP 401, `42501` permission denied.
  - `cards` read: HTTP 401, `42501` permission denied, no rows.
  - `cards` insert: HTTP 401, `42501` permission denied.
- **Nothing was written:** row counts were the same before and after (7 decks, 6 cards), and no `AC23` row exists.
- **Why it is refused:** the `anon` role has no table privileges (the migrations revoke them), and Row Level Security is on with no policies. The request is refused before Row Level Security is even reached, which is stricter than "returns no rows".
- **Test data (read-only check, 2026-12-13):** "anon test", "Regression check" and "Mobile check" are gone. The only test deck left is "Final check" (1 card, from ticket 05 Stage 4), for you to delete.

### 2026-12-13: UI polish follow-up (branch `ui-polish`)

You approved this as presentation only within the spec. Keyboard shortcuts, per-box counts and a session recap were left out (FR7, Out of Scope). This entry replaces the "0.5 s" flip timing recorded above.

- **Card flip:** now 650 ms on a shared `--ease-card` curve. The card lifts slightly while it turns (`card-lift`).
- **Deck list:** each deck is an index card with two stacked sheets behind it (`shadow-deck` theme tokens) and a 2 px hover lift. No counts.
- **Study page:** a thin cobalt progress bar under "Card n of total", showing the same figure and hidden from screen readers. It is full on the last card, as the text reads "n of n".
- **Buttons:** pressing one shrinks it to 98%.
- **Session complete:** a cobalt tick that draws itself once (hidden during its short delay), the heading and the plain "Back to the deck" link. No counts.
- **Reduced motion:** the flip, lift, hover lift, press shrink, bar and tick all stop moving. The reduced-motion rules come after the motion rules in the built CSS.
- **Checks:**
  - 74 tests, typecheck, lint and build all pass.
  - In Chrome on a local production build at 375, 768 and 1280 px, on the home, deck and study pages: no horizontal scroll, Atkinson Hyperlegible, background `rgb(244, 242, 236)`, answer buttons 48 px.
  - The Physics card was answered Missed it to reach Session complete. It stayed in Box 1.
- **Code review:** no blockers. Applied:
  - one easing token for the flip and the lift;
  - shadows as theme tokens. The class names built from a template string had been dropped by Tailwind, which caught this;
  - `--color-sheet` token;
  - no press shrink with reduced motion;
  - the tick's start dot hidden.

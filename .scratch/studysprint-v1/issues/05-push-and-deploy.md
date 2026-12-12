# 05: Push to GitHub and deploy to Vercel (early, then after every ticket)

**What to build:** StudySprint is deployed early and kept deployed. Once ticket 01 is merged, the project goes on GitHub and gets a working Vercel deployment backed by the single Supabase project. After tickets 02, 03 and 04 are each merged into `main`, the changes are pushed and the updated Vercel deployment is checked. Once all functionality is complete, a final production check confirms the whole app works on the live URL.

This ticket starts after 01 and stays open alongside 02–04. It is closed only after the final check, which waits for 04.

Human steps (the agent guides and checks, and the user performs them):
- Create the GitHub repository.
- Connect Vercel to the repository.
- Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as Vercel environment variables.
- Confirm each new migration is applied to the single Supabase project (used for development and production) before the deployment that needs it.

No feature or code changes, except deployment fixes the spec requires. Each stage's work (recorded results and any deployment fix) is committed on the `ticket/05-push-and-deploy` branch and merged into `main`.

**Spec:** `.scratch/studysprint-v1/spec.md` (Testing and Deployment Requirements; S10, S11; AC22, AC26–AC34)

**Branch:** `ticket-5`, merged into `main` after each stage.

**Blocked by:** 01 (Create and list decks) to start. The final production check (stage 4) is blocked by 04 (Frontend design, security verification and regression check).

**Status:** done

### Stage 1: Initial deployment (after 01)

- [x] A GitHub remote `origin` is added, and `main` is pushed. No `.env*` file except `.env.example` is in the pushed tree.
- [x] The `decks` migration is confirmed applied to the Supabase project, with Row Level Security enabled and no policies.
- [x] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel, not prefixed `NEXT_PUBLIC_`, and not committed.
- [x] The Vercel production deployment builds from `main` and succeeds. On the live URL, creating a Deck works and it appears in the list.
- [x] The live URL and the GitHub repository URL are recorded in this ticket under `## Comments`.

### Stage 2: After 02 is merged

- [x] The `cards` migration is confirmed applied to the Supabase project (Row Level Security enabled, no policies), and `main` and the ticket 02 branch are pushed.
- [x] The Vercel deployment from the new `main` succeeds. On the live URL, adding a Card to a Deck works, it shows in Box 1, and an unknown Deck shows not-found.

### Stage 3: After 03 is merged

- [x] `main` and the ticket 03 branch are pushed, and the Vercel deployment succeeds.
- [x] On the live URL, a Study Session follows study order, Got it and Missed it update Boxes, and "Session complete" is shown.

### Stage 4: Final production verification (after 04 is merged, all functionality complete)

- [x] `main` and all ticket branches are pushed, and the final Vercel deployment from `main` succeeds.
- [x] AC22 is re-checked: Row Level Security is enabled with no policies on both tables in the Supabase project.
- [x] AC26 and AC28: `npm test` passes with at least 6 tests on the final `main`, including T1–T6.
- [x] AC27: on the live URL, creating a Deck, adding a Card and completing a Study Session all work, and the Card's Box change is visible on the Deck page afterwards.
- [x] AC31–AC34: the finished design shows on the live URL on a mobile and a desktop screen: off-white background, accent colour, card flip, and Got it and Missed it buttons.
- [x] AC29: each stage's result is recorded below, showing a deployment existed from ticket 01 onward.
- [x] AC30: the README's "Claude Code skills used" section lists every skill actually run (expected: `grill-me`, `to-spec`, `to-tickets`, `implement`, `frontend-design`, plus any others actually run), and none that weren't.
- [x] `git log` on `main` shows at least 6 meaningful commits.
- [x] Each stage's result (date, deployment status, pass or fail) is recorded in this ticket under `## Comments`.

## Comments

### 2026-12-12: Stage 1 (initial deployment after ticket 01): pass

- **GitHub repository:** https://github.com/nfshaider512/studysprint
- **Live URL:** https://studysprint-bice.vercel.app/
- **Pushed:** `main` at `4d3a020` (merge of `ticket-1`) and the `ticket-1` branch at `ad41ddb`. The only env file in the tree is `.env.example`.
- **Supabase `decks`:**
  - `relrowsecurity` returned `true`, and `pg_policies` returned no rows for `public.decks`.
  - `anon` and `authenticated` had all privileges revoked, and `service_role` was granted `SELECT` and `INSERT`.
  - The secret key could read the table afterwards.
- **Vercel:**
  - The production deployment from `main` succeeded, and the live site returned HTTP 200 with the create-deck form and the deck list.
  - Creating a deck on the live URL worked (checked by the user).
  - The page HTML doesn't contain the secret key value.
  - `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel without a `NEXT_PUBLIC_` prefix. The app reads only those names, and the live site reads the database.

### 2026-12-12: Stage 2 (after ticket 02 was merged): pass

- **Pushed:** `main` at `627081d` (merge of `ticket-2`) and the `ticket-2` branch at `6929467`. The only env file in the tree is `.env.example`.
- **Supabase `cards`:**
  - Your verification queries showed the table matches `0002_create_cards.sql`, RLS is enabled, there are no policies, and `service_role` has only `SELECT` and `INSERT`. `anon` and `authenticated` have no access.
  - The secret key can read the table.
- **Checked by you on https://studysprint-bice.vercel.app/:**
  - Adding a card puts it in Box 1.
  - The card list and its order are correct.
  - The not-found route works.
- **Checked independently (read-only, at the time of recording):**
  - The live home page returns HTTP 200.
  - `/decks/not-a-uuid` serves the not-found boundary (HTTP 200 with `NEXT_HTTP_ERROR_FALLBACK;404`, the known AC6 status-code deviation in the spec).
  - The Physics deck page shows "What is ATP?" in Box 1.
  - `cards` holds 1 row, in Box 1.

### 2026-12-12: Stage 3 (after ticket 03 was merged): partly verified

- **Pushed:** `main` at `552ec99` (merge of `ticket-3`) and the `ticket-3` branch at `0f79672`. The only env file in the tree is `.env.example`.
- **Supabase:**
  - `0003_allow_card_box_update.sql` is applied.
  - You confirmed in `information_schema.column_privileges` that `service_role` has `UPDATE` on `cards.box` only, and that `anon` and `authenticated` have no rows.
- **Vercel:** the deployment of `552ec99` went live about 30 s after the push.
- **Live checks on https://studysprint-bice.vercel.app/, using four sample cards ("Sample A" to "Sample D") in the Science deck:**
  - Added by Claude through the app, with your approval to run the checks. They stay in the database, because the app has no delete.
  - The deck page shows the Study button.
  - `/decks/<Science>/study` shows "Study: Science", "Card 1 of 4" and Show answer.
  - The session order was A, C (Box 1, oldest first), then B, D (Box 3), matching Supabase.
  - The answers, sent through the live answer action exactly as the Study page sends them, all returned `ok`: A Got it (1→2), C Got it (1→2), B Got it (3→4), D Missed it (3→1).
  - A read-only Supabase query showed A=2, B=4, C=2, D=1, and the live deck page showed the same Boxes in study order.
- **Checked locally before merging** (production build against the same Supabase project):
  - A three-session run on the same sample cards gave the expected Boxes after every answer.
  - An interrupted session kept the answers already given.
  - Missed it reset cards from Boxes 2 and 3 to Box 1.
  - Each next session put lower Boxes first.
- **Still open (needs a browser running JavaScript):**
  - Seeing the "Session complete" screen.
  - Whether the browser Back button shows old Boxes on the deck page. If it does, add `refresh()` to the answer action.

### 2026-12-12: Stage 3 browser checks: done

Checked in Chrome on https://studysprint-bice.vercel.app/, Science deck, sample cards.

- **Full session:** started from the deck page's Study button, with Boxes D=1, A=2, C=2, B=4.
  - The cards came in study order: D, A, C, B.
  - Show answer revealed each back. Got it and Missed it appeared only after that, and were disabled while saving.
  - All four answered Got it. "Session complete" was shown with "Back to the deck".
  - A read-only Supabase query showed D=2, A=3, C=3, B=5.
- **Browser Back button: old Boxes, now fixed.**
  - Pressing Back from the study page restored the deck page with the old Boxes (D=1, A=2, C=2, B=4), even after waiting.
  - The "Back to the deck" link showed the current Boxes.
  - Fix: `recordAnswerAction` now calls `refresh()` after a saved answer, which clears the pages the browser keeps for Back and Forward. Merged from `fix-3-back-button` as `83f08ed` and deployed.
  - Live re-check: answered Sample D Got it (2→3), and the study session carried on to card 2 of 4. Pressing Back then showed D in Box 3 in study order, matching Supabase (A=3, B=5, C=3, D=3).
- **Not automated:** `refresh()` only changes the browser's cache, and server actions have no unit tests in this project, so this check was done in the browser. The ticket 04 regression run repeats it.

### 2026-12-13: Stage 4 (final production verification): pass

- **Pushed and deployed:**
  - `main` at `4aa3048` (merge of `ticket-4`) is live. Vercel deployed it about 30 s after the push.
  - All branches are on GitHub: `main`, `ticket-1`, `ticket-2`, `ticket-3`, `ticket-4`, `fix-3-back-button`. `ticket-5` is pushed with this record.
- **AC22:** you checked it in the Supabase SQL editor on 2026-12-13. `decks` and `cards` both have `rls_enabled = true`, and there are no `pg_policies` rows. No migration has run since.
- **AC26 and AC28:** `npm test` on the final `main` passes 71 tests in 7 files, including T1–T6. It also passed on a fresh clone.
- **AC27 (live, Chrome, 2026-12-13):**
  - Created deck "Final check", which was listed first.
  - Added the card "Final check: where does a new card start?", shown in Box 1.
  - Study: the card flipped; Got it led to "Session complete".
  - "Back to the deck" showed Box 2 with two filled dots, and Supabase showed `box = 2`.
  - You will delete the deck afterwards.
- **AC31–AC34 (live):**
  - Desktop: paper background, cobalt buttons, ruled card that flips, Got it (filled, ✓) and Missed it (outlined, ↺).
  - 375 px: page background `rgb(244, 242, 236)`, Create deck button `rgb(43, 68, 199)`, card flipped, both answer buttons side by side, no horizontal scrolling on the home or study page.
- **AC29:** Stages 1–4 are recorded in this ticket. A deployment has existed since ticket 01 (Stage 1, 2026-12-12).
- **AC30:** the README lists every skill run:
  - `setup-matt-pocock-skills`, `grill-me` (`grilling`), `to-spec`, `to-tickets`, `implement`, `tdd`, `code-review` and `frontend-design`;
  - plus the browser-tool skills `claude-in-chrome` and `chrome-browser`, used to drive Chrome.
- **Commits:** `git log` on `main` shows 88 commits.

**Outside this ticket, still open:**
- **AC23 (ticket 04):** needs the publishable key.
- **Failed save (ticket 03):** fails when the connection itself drops; see ticket 03's Comments.

### 2026-12-13: follow-ups after Stage 4

- **Ticket 03, failed save:** fixed on `fix-3-failed-save` and merged as `8a27aae`. Vercel deployed it, and the live check passed: with the save request blocked in the browser, the study page showed the retry message with the same card.
- **Ticket 04, AC23:** passed. Both reads and both inserts with the publishable key were refused with HTTP 401 `42501`.

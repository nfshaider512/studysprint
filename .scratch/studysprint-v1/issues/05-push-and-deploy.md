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

**Branch:** `ticket/05-push-and-deploy`, merged into `main` after each stage.

**Blocked by:** 01 (Create and list decks) to start. The final production check (stage 4) is blocked by 04 (Frontend design, security verification and regression check).

**Status:** ready-for-agent

### Stage 1: Initial deployment (after 01)

- [x] A GitHub remote `origin` is added, and `main` is pushed. No `.env*` file except `.env.example` is in the pushed tree.
- [x] The `decks` migration is confirmed applied to the Supabase project, with Row Level Security enabled and no policies.
- [x] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel, not prefixed `NEXT_PUBLIC_`, and not committed.
- [x] The Vercel production deployment builds from `main` and succeeds. On the live URL, creating a Deck works and it appears in the list.
- [x] The live URL and the GitHub repository URL are recorded in this ticket under `## Comments`.

### Stage 2: After 02 is merged

- [ ] The `cards` migration is confirmed applied to the Supabase project (Row Level Security enabled, no policies), and `main` and the ticket 02 branch are pushed.
- [ ] The Vercel deployment from the new `main` succeeds. On the live URL, adding a Card to a Deck works, it shows in Box 1, and an unknown Deck shows not-found.

### Stage 3: After 03 is merged

- [ ] `main` and the ticket 03 branch are pushed, and the Vercel deployment succeeds.
- [ ] On the live URL, a Study Session follows study order, Got it and Missed it update Boxes, and "Session complete" is shown.

### Stage 4: Final production verification (after 04 is merged, all functionality complete)

- [ ] `main` and all ticket branches are pushed, and the final Vercel deployment from `main` succeeds.
- [ ] AC22 is re-checked: Row Level Security is enabled with no policies on both tables in the Supabase project.
- [ ] AC26 and AC28: `npm test` passes with at least 6 tests on the final `main`, including T1–T6.
- [ ] AC27: on the live URL, creating a Deck, adding a Card and completing a Study Session all work, and the Card's Box change is visible on the Deck page afterwards.
- [ ] AC31–AC34: the finished design shows on the live URL on a mobile and a desktop screen: off-white background, accent colour, card flip, and Got it and Missed it buttons.
- [ ] AC29: each stage's result is recorded below, showing a deployment existed from ticket 01 onward.
- [ ] AC30: the README's "Claude Code skills used" section lists every skill actually run (expected: `grill-me`, `to-spec`, `to-tickets`, `implement`, `frontend-design`, plus any others actually run), and none that weren't.
- [ ] `git log` on `main` shows at least 6 meaningful commits.
- [ ] Each stage's result (date, deployment status, pass or fail) is recorded in this ticket under `## Comments`.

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

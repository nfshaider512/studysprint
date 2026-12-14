# 06: Delete decks, show box counts, and run tests on GitHub

**What to build:** Three small stretch goals, each a complete path from the database (or repository) to what the student or operator sees.

1. **Delete a deck.**
   - The deck page gets a **Delete deck** control. Choosing it opens an in-page "Are you sure?" step. That step names the deck, says its cards go too and that this can't be undone, and offers **Yes, delete deck** and **Cancel**.
   - Confirming sends only the deck id to the server. The server checks the id and deletes the deck, and the database cascade removes its cards. The student lands on the home page without that deck.
   - Cancel changes nothing. An unknown deck or a failed delete shows an error and deletes nothing.
2. **Box counts.**
   - Each deck shows how many of its cards are in Box 1 to Box 5. This appears in its entry on the home page and on its deck page, with every box shown, including 0, and labelled in text.
   - The counts come from the stored boxes, so they change after studying.
   - The Session complete screen still shows no counts.
3. **Tests on GitHub.**
   - A GitHub Actions workflow, `.github/workflows/test.yml`, runs `npm ci` and `npm test` on every push and pull request.
   - It needs no secrets, because the tests use the in-memory repository.

Work test-first through the existing seams: the pure domain function `countByBox`, and the StudySprint service (`deleteDeck`, `listDecks`, `getDeckWithCards`) running against the in-memory repository.

**Spec:** `.scratch/studysprint-v1/spec.md` (Stretch scope; user stories 48–56; FR9, FR10; migration 0004; S12, S13; T7–T10; AC35–AC44)

**Branch:** `ticket-6`, merged into `main` when done.

**Blocked by:** 04 (Frontend design, security verification and regression check) and 05 (Push and deploy), both done.

**Status:** done

Human steps (the agent guides and checks, and the user performs them):
- Apply migration 0004 to the Supabase project before the deployment that needs it. This is the cascade on `cards.deck_id` and `delete` on `decks` for `service_role`. Then confirm Row Level Security is still enabled with no policies.
- Allow GitHub Actions on the repository, if it isn't already allowed.

### Tests, written before the implementation (failing test committed first)

- [x] **T7:** deleting a deck with cards removes the deck and all its cards. Other decks and their cards are unchanged.
- [x] **T8:** deleting with an unknown or a malformed deck id is rejected, and nothing is deleted.
- [x] **T9:** `countByBox` for Boxes 1, 1, 3, 5 gives Box 1: 2, Box 2: 0, Box 3: 1, Box 4: 0, Box 5: 1.
- [x] **T10:** `countByBox` for no cards gives 0 in every box.
- [x] `listDecks` returns each deck's box counts. The deck page counts its own cards with `countByBox`, which T9 and T10 cover (spec, Implementation Decisions).
- [x] All existing tests still pass, with none deleted or weakened.

### Delete a deck

- [x] Migration `0004` re-creates the `cards.deck_id` foreign key with `on delete cascade`, and grants `delete` on `decks` to `service_role` only. Row Level Security stays enabled with no policies.
- [x] The repository has `deleteDeck(id)` in both the in-memory and the Supabase implementation. The Supabase one stays `server-only`.
- [x] AC35: **Delete deck** opens the confirmation step, and nothing is deleted yet.
- [x] AC36: **Cancel** closes the step, focus returns to **Delete deck**, and nothing changes.
- [x] AC37: confirming deletes the deck and its cards, lands on the home page, and the deck is not listed. This is checked against Supabase with read-only queries.
- [x] AC38: a delete posted straight to the action with an unknown or malformed id is rejected, and nothing is deleted.
- [x] AC39: with the publishable key, a REST `DELETE` on `decks` and on `cards` fails, and the row counts are unchanged.

### Box counts

- [x] AC40: a deck with cards in Boxes 1, 1, 3, 5 shows the same counts on the home page and the deck page.
- [x] AC41: a deck with no cards shows 0 in every box.
- [x] AC42: after answering cards in a session, the deck page and home page show the new counts, including after pressing Back.
- [x] AC43: the counts are labelled in text and readable at 375, 768 and 1280 px with no sideways scroll. Session complete still shows no counts (FR7).
- [x] The design keeps the existing look: paper background, the one cobalt accent, Atkinson Hyperlegible, reduced motion respected.

### Tests on GitHub

- [x] AC44:
  - `.github/workflows/test.yml` runs `npm ci` and `npm test` on `push` and `pull_request`, using Node.js 22.
  - The run passes on the `ticket-6` branch and on `main`.
  - A deliberately failing test made the run fail, and was then reverted.
  - The run links are recorded under Comments.
- [x] The workflow uses no secrets, and no npm packages are added.

### Delivery

- [x] `npm test`, `npm run typecheck`, `npm run lint` and `npm run build` pass.
- [x] The `code-review` skill is run on `ticket-6` against `main`, and its findings are fixed or recorded.
- [x] `ticket-6` is merged into `main` with `--no-ff` and pushed. On the live URL, deleting a test deck and seeing its box counts both work.
- [x] The README "Claude Code skills used" section lists the skills actually run for this ticket.
- [x] The results are recorded under `## Comments`, with dates.

## Comments

### 2026-12-14: implemented, merged into `main` as `112a0f0`, live

- **Tests first:** four red-then-green pairs.
  - T9 and T10 `countByBox`: `7636bb0` red, then `1568eb8`.
  - `listDecks` box counts: `afb4960` red. Its setup call was wrong, so it failed for the wrong reason; `ce6d06a` fixed the call and it then failed on the missing counts. `a88e17e` made it pass.
  - T7 delete: `8a1ddf1` red, then `6d9f922`.
  - T8 bad id: `a9efb2d` red, then `667347a`.
  - Now 81 tests, none deleted or weakened.
- **Migration 0004:** you applied it in the Supabase SQL Editor on 2026-12-14 with no errors, and confirmed Row Level Security on both tables with no policies. Deleting a deck removed its cards, which confirms the cascade, with no `delete` grant on `cards`.
- **Local checks** (Chrome, production build, your Supabase project; a throwaway "Delete check" deck with 4 cards in Boxes 1, 1, 3, 5):
  - **AC40:** home and deck page both showed 2, 0, 1, 0, 1.
  - **AC42:** answering one Box 1 card Got it, then pressing Back, showed 1, 1, 1, 0, 1.
  - **AC35:** Delete deck opened the step ("Delete “Delete check”? Its 4 cards will be deleted too. This can’t be undone."), with focus on its heading. Nothing was deleted, confirmed read-only.
  - **AC36:** Cancel closed the step, focus returned to Delete deck, and nothing changed.
  - **AC37:** Yes, delete deck went to `/`. The deck and its 4 cards are gone, and the other 6 decks and 6 cards are unchanged.
  - **AC38:** the action, posted directly with `"not-a-uuid"`, an unknown UUID, `""`, `123` and `null`, returned "This deck no longer exists.", and nothing was deleted.
  - **AC39:** publishable-key REST `DELETE` on `decks` and `cards` returned HTTP 401 `42501`. The filter matched no row, so nothing could have been deleted either way.
  - **AC41:** decks with no cards show 0 in every box.
  - **AC43, at 375, 768 and 1280 px:** no sideways scroll, and no clipped count text.
    - At 375 px the confirm buttons first wrapped to 100 px tall. They now stack full-width at 48 px (`dce03a9`).
    - The step now scrolls fully into view when it opens.
    - Session complete is unchanged, with no counts.
- **AC44, GitHub Actions** (`.github/workflows/test.yml`):
  - `4fa62c5` passed: https://github.com/nfshaider512/studysprint/actions/runs/49234397628
  - `f4d01fc` added a deliberately failing test, and the run failed: https://github.com/nfshaider512/studysprint/actions/runs/49235315431
  - `7023861` reverted it, and the run passed: https://github.com/nfshaider512/studysprint/actions/runs/49235552944
  - `main` at `112a0f0` passed: https://github.com/nfshaider512/studysprint/actions/runs/49236231233
- **Code review (standards and spec):** no breaches of CLAUDE.md rules. Fixed in `56a94c6`:
  - **Card boxes past 1,000 rows:** they are now read in pages of 1,000. Before, Supabase's default 1,000-row limit would have made home-page counts wrong past 1,000 cards.
  - **A delete that removes nothing:** `deleteDeck` now reports whether a deck was removed, so a delete that removes nothing (for example, a deck deleted first by another request) is "not found".
  - **Smaller fixes:** shared delete messages; one `BOXES` list for the domain and the UI; clearer names; this ticket's counts line matches the spec.
  - **Left as is:** the error-coloured "Yes, delete deck" button, which keeps cobalt as the only accent; the card count in the confirmation; and a whole-card link on the home page.
- **Live** (https://studysprint-bice.vercel.app/, deployed about 30 s after the push):
  - Created "Live delete check" (all 0), then added one card (1, 0, 0, 0, 0 on the deck page).
  - The confirmation read "Its 1 card will be deleted too."
  - Confirming went to `/` without the deck, and Supabase showed the deck and its card gone. The database is back to 6 decks and 6 cards.

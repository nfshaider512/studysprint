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

**Status:** ready-for-agent

Human steps (the agent guides and checks, and the user performs them):
- Apply migration 0004 to the Supabase project before the deployment that needs it. This is the cascade on `cards.deck_id` and `delete` on `decks` for `service_role`. Then confirm Row Level Security is still enabled with no policies.
- Allow GitHub Actions on the repository, if it isn't already allowed.

### Tests, written before the implementation (failing test committed first)

- [ ] **T7:** deleting a deck with cards removes the deck and all its cards. Other decks and their cards are unchanged.
- [ ] **T8:** deleting with an unknown or a malformed deck id is rejected, and nothing is deleted.
- [ ] **T9:** `countByBox` for Boxes 1, 1, 3, 5 gives Box 1: 2, Box 2: 0, Box 3: 1, Box 4: 0, Box 5: 1.
- [ ] **T10:** `countByBox` for no cards gives 0 in every box.
- [ ] `listDecks` returns each deck's box counts. The deck page counts its own cards with `countByBox`, which T9 and T10 cover (spec, Implementation Decisions).
- [ ] All existing tests still pass, with none deleted or weakened.

### Delete a deck

- [ ] Migration `0004` re-creates the `cards.deck_id` foreign key with `on delete cascade`, and grants `delete` on `decks` to `service_role` only. Row Level Security stays enabled with no policies.
- [ ] The repository has `deleteDeck(id)` in both the in-memory and the Supabase implementation. The Supabase one stays `server-only`.
- [ ] AC35: **Delete deck** opens the confirmation step, and nothing is deleted yet.
- [ ] AC36: **Cancel** closes the step, focus returns to **Delete deck**, and nothing changes.
- [ ] AC37: confirming deletes the deck and its cards, lands on the home page, and the deck is not listed. This is checked against Supabase with read-only queries.
- [ ] AC38: a delete posted straight to the action with an unknown or malformed id is rejected, and nothing is deleted.
- [ ] AC39: with the publishable key, a REST `DELETE` on `decks` and on `cards` fails, and the row counts are unchanged.

### Box counts

- [ ] AC40: a deck with cards in Boxes 1, 1, 3, 5 shows the same counts on the home page and the deck page.
- [ ] AC41: a deck with no cards shows 0 in every box.
- [ ] AC42: after answering cards in a session, the deck page and home page show the new counts, including after pressing Back.
- [ ] AC43: the counts are labelled in text and readable at 375, 768 and 1280 px with no sideways scroll. Session complete still shows no counts (FR7).
- [ ] The design keeps the existing look: paper background, the one cobalt accent, Atkinson Hyperlegible, reduced motion respected.

### Tests on GitHub

- [ ] AC44:
  - `.github/workflows/test.yml` runs `npm ci` and `npm test` on `push` and `pull_request`, using Node.js 22.
  - The run passes on the `ticket-6` branch and on `main`.
  - A deliberately failing test made the run fail, and was then reverted.
  - The run links are recorded under Comments.
- [ ] The workflow uses no secrets, and no npm packages are added.

### Delivery

- [ ] `npm test`, `npm run typecheck`, `npm run lint` and `npm run build` pass.
- [ ] The `code-review` skill is run on `ticket-6` against `main`, and its findings are fixed or recorded.
- [ ] `ticket-6` is merged into `main` with `--no-ff` and pushed. On the live URL, deleting a test deck and seeing its box counts both work.
- [ ] The README "Claude Code skills used" section lists the skills actually run for this ticket.
- [ ] The results are recorded under `## Comments`, with dates.

## Comments

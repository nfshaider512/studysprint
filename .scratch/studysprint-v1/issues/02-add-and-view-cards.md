# 02: Add cards to a deck and view them

**What to build:** A student opens a Deck from the home page and sees the Deck's name and its Cards (front, back and current Box), listed in study order: ascending Box, then oldest `created_at` first. They can add a Card by entering a front and a back. The new Card is saved in Box 1, appears in the list straight away, and the form is cleared. If the Deck has no Cards, the page says so. Opening a Deck id that doesn't exist shows a not-found page.

Front and back are trimmed, required, and at most 200 characters each. The server validates every submission, including ones that skip the browser, and database check constraints enforce the same limits. Errors appear next to the matching field, and the student's input is kept.

A migration adds the `cards` table (Row Level Security enabled, no policies) and is applied to the single Supabase project before this ticket's database checks. Work test-first through the approved seams: the pure functions `validateCard` and `sortForStudy`, and the StudySprint service (`addCard`, plus a way to load a Deck and its Cards) running against the in-memory repository.

**Spec:** `.scratch/studysprint-v1/spec.md` (FR3, FR4; Leitner L2, L5; Field Validations; Schema `cards`; S8; AC6–AC11)

**Branch:** `ticket/02-add-and-view-cards`, merged into `main` when done.

**Blocked by:** 01 (Create and list decks).

**Status:** ready-for-agent

- [ ] The migration creates `cards` (`id` uuid primary key with a default, `deck_id` not null foreign key to `decks`, `front` and `back` text not null with a check on 1–200 characters each, `box` smallint not null default 1 with a check on 1–5, `created_at` timestamptz default `now()`), enables Row Level Security, and creates no policies.
- [ ] Mandatory scenarios, written before the implementation, and passing:
  - [ ] **T4:** with Cards in Box 3, Box 2 and Box 1, study order puts the Box 1 Card before the Box 2 and Box 3 Cards.
  - [ ] **T5:** a Card with an empty front is rejected.
  - [ ] **T6:** a Card with a 201-character back is rejected.
- [ ] Other tests written before the implementation, and passing:
  - [ ] Front and back are trimmed.
  - [ ] An empty or whitespace-only front or back is rejected with "Front is required" or "Back is required".
  - [ ] 200 characters is accepted, and 201 is rejected with "Front must be 200 characters or fewer" (or the matching back message).
  - [ ] `sortForStudy` orders Cards in Boxes 3, 1, 2, 1 as 1, 1, 2, 3, with the older Box 1 Card first.
  - [ ] The service stores a valid Card in Box 1 linked to its Deck, stores nothing for invalid input, and rejects an unknown Deck id.
- [ ] AC6: an unknown Deck id shows a not-found page.
- [ ] AC7: a valid Card is stored with trimmed text, in Box 1, linked to the Deck.
- [ ] AC8: an empty or whitespace-only front or back shows the "required" error, and nothing is stored.
- [ ] AC9: 200 characters is stored, and 201 shows the length error.
- [ ] AC10: invalid data posted straight to the server action, skipping browser checks, is rejected, and nothing is stored.
- [ ] AC11: the Deck page lists each Card's front, back and Box in study order.
- [ ] With no Cards, an empty-state message is shown.
- [ ] The `cards` migration is applied to the Supabase project, `cards` has Row Level Security enabled, and `pg_policies` shows no policies for it.
- [ ] Checked by hand against the Supabase project: a Card added in the browser appears in `cards` with `box = 1`.
- [ ] Any Claude Code skill actually run for this ticket is added to the README's "Claude Code skills used" section.

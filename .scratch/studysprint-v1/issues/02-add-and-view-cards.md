# 02: Add cards to a deck and view them

**What to build:** A student opens a Deck from the home page and sees the Deck's name and its Cards (front, back and current Box), listed in study order: ascending Box, then oldest `created_at` first. They can add a Card by entering a front and a back. The new Card is saved in Box 1, appears in the list straight away, and the form is cleared. If the Deck has no Cards, the page says so. Opening a Deck id that doesn't exist shows a not-found page.

Front and back are trimmed, required, and at most 200 characters each. The server validates every submission, including ones that skip the browser, and database check constraints enforce the same limits. Errors appear next to the matching field, and the student's input is kept.

A migration adds the `cards` table (Row Level Security enabled, no policies) and is applied to the single Supabase project before this ticket's database checks. Work test-first through the approved seams: the pure functions `validateCard` and `sortForStudy`, and the StudySprint service (`addCard`, plus a way to load a Deck and its Cards) running against the in-memory repository.

**Spec:** `.scratch/studysprint-v1/spec.md` (FR3, FR4; Leitner L2, L5; Field Validations; Schema `cards`; S8; AC6–AC11)

**Branch:** `ticket-2`, merged into `main` as `627081d`.

**Blocked by:** 01 (Create and list decks).

**Status:** done

- [x] The migration creates `cards` (`id` uuid primary key with a default, `deck_id` not null foreign key to `decks`, `front` and `back` text not null with a check on 1–200 characters each, `box` smallint not null default 1 with a check on 1–5, `created_at` timestamptz default `now()`), enables Row Level Security, and creates no policies.
- [x] Mandatory scenarios, written before the implementation, and passing:
  - [x] **T4:** with Cards in Box 3, Box 2 and Box 1, study order puts the Box 1 Card before the Box 2 and Box 3 Cards.
  - [x] **T5:** a Card with an empty front is rejected.
  - [x] **T6:** a Card with a 201-character back is rejected.
- [x] Other tests written before the implementation, and passing:
  - [x] Front and back are trimmed.
  - [x] An empty or whitespace-only front or back is rejected with "Front is required" or "Back is required".
  - [x] 200 characters is accepted, and 201 is rejected with "Front must be 200 characters or fewer" (or the matching back message).
  - [x] `sortForStudy` orders Cards in Boxes 3, 1, 2, 1 as 1, 1, 2, 3, with the older Box 1 Card first.
  - [x] The service stores a valid Card in Box 1 linked to its Deck, stores nothing for invalid input, and rejects an unknown Deck id.
- [x] AC6: an unknown Deck id shows a not-found page.
- [x] AC7: a valid Card is stored with trimmed text, in Box 1, linked to the Deck.
- [x] AC8: an empty or whitespace-only front or back shows the "required" error, and nothing is stored.
- [x] AC9: 200 characters is stored, and 201 shows the length error.
- [x] AC10: invalid data posted straight to the server action, skipping browser checks, is rejected, and nothing is stored.
- [x] AC11: the Deck page lists each Card's front, back and Box in study order.
- [x] With no Cards, an empty-state message is shown.
- [x] The `cards` migration is applied to the Supabase project, `cards` has Row Level Security enabled, and `pg_policies` shows no policies for it.
- [x] Checked by hand against the Supabase project: a Card added in the browser appears in `cards` with `box = 1`.
- [x] Any Claude Code skill actually run for this ticket is added to the README's "Claude Code skills used" section.

## Comments

### 2026-12-13: checklist ticked, with evidence

The boxes were ticked after the fact. The work was done on 2026-12-12; the evidence for each item:

- **Migration:** `0002_create_cards.sql` creates `cards` as specified. It has the `deck_id` foreign key, front and back checks of 1–200, `box` default 1 with a 1–5 check, and `created_at` default `now()`. It enables Row Level Security and creates no policies. You applied it and checked the grants, Row Level Security and policies on 2026-12-12; the AC22 recheck was on 2026-12-13.
- **Tests written first** (red commits before green):
  - T4: `study.test.ts`.
  - T5 and T6: `card.test.ts`.
  - Trimming, required fields, 200/201 for front and back, and the 3, 1, 2, 1 to 1, 1, 2, 3 tie order.
  - Service: stores in Box 1, stores nothing for invalid input, rejects an unknown deck.
- **Checked on a production build against Supabase (2026-12-12):**
  - AC6: unknown deck shows not-found.
  - AC8 and AC10: invalid data posted straight to the action was rejected, and the `cards` count was unchanged.
  - AC11: cards listed in study order with their Box.
  - Empty state shown.
- **Checked by hand (ticket 04 regression):**
  - AC7: valid card stored, trimmed, in Box 1.
  - AC9: 201 shows the length error, and 200 is stored.
  - The by-hand Supabase check (`box = 1`), repeated live for ticket 05 Stage 4.
- **README:** the `code-review` row for ticket 02 is present.

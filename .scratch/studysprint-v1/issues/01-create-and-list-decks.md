# 01: Create and list decks (includes project setup)

**What to build:** A student opens the StudySprint home page, creates a Deck by entering a name, and sees every Deck listed, newest first. If there are no Decks yet, the page says so. This ticket also sets up the project: Next.js (App Router, TypeScript), Tailwind CSS, Vitest run with `npm test`, a server-only Supabase client built from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, a `.env.example` holding the variable names without values, and a SQL migration that creates the `decks` table with Row Level Security enabled and no policies.

Deck names are trimmed, required, and at most 80 characters. The server validates them, and a database check constraint enforces the same limits. Errors appear next to the field, and the student's input is kept.

**Supabase setup (prerequisite, a human step):** before this ticket's database checks, the user creates the single StudySprint Supabase project, used for development and production, and puts its URL and secret key into `.env.local`. The agent then guides applying the `decks` migration to that project. Row Level Security stays enabled, no public access policies are created, and the secret key stays server-side.

**Skills record:** this ticket creates the "Claude Code skills used" section in `README.md`. It records the skills already run during planning (`setup-matt-pocock-skills`, `grill-me`, `to-spec` and `to-tickets`, all on 2026-12-12) and any skill used to build this ticket (for example `implement` or `tdd`), only once it has actually been run.

Work test-first through the two approved test seams: the pure `validateDeckName` function, and the StudySprint service (`createDeck`, `listDecks`) running against an in-memory repository. No live Supabase connection is used in tests.

**Spec:** `.scratch/studysprint-v1/spec.md` (FR1, FR2; Field Validations; Schema `decks`; S1–S7; AC1–AC5)

**Branch:** `ticket/01-create-and-list-decks`, merged into `main` when done.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The Supabase project exists, the `decks` migration is applied to it, `decks` has Row Level Security enabled, and `pg_policies` shows no policies for it.
- [ ] `npm install`, `npm run dev`, `npm run build` and `npm test` all succeed on a fresh clone with `.env.local` filled in.
- [ ] `.env.example` lists `SUPABASE_URL` and `SUPABASE_SECRET_KEY` with no values, and `.env.local` is ignored by Git.
- [ ] The Supabase client is server-only (it fails the build if imported into client code), and no Supabase key uses a `NEXT_PUBLIC_` prefix.
- [ ] The migration creates `decks` (`id` uuid primary key with a default, `name` text not null with a check on 1–80 characters, `created_at` timestamptz default `now()`), enables Row Level Security, and creates no policies.
- [ ] Tests written before the implementation, and passing:
  - [ ] "  Biology  " becomes "Biology".
  - [ ] Empty and whitespace-only names are rejected with "Deck name is required".
  - [ ] An 80-character name is accepted, and an 81-character name is rejected with "Deck name must be 80 characters or fewer".
  - [ ] The service stores a valid Deck, stores nothing for an invalid one, and `listDecks` returns Decks newest first.
- [ ] AC1: creating "  Biology  " on `/` stores "Biology", and it appears in the list.
- [ ] AC2: an empty or whitespace-only name shows "Deck name is required", and nothing is stored.
- [ ] AC3: 80 characters is stored, and 81 shows the length error.
- [ ] AC4: every Deck is listed newest first, each linking to its Deck page (the link target is built in ticket 02).
- [ ] AC5: with no Decks, an empty-state message is shown.
- [ ] Checked by hand against the Supabase project: a Deck created in the browser appears in the `decks` table.
- [ ] `README.md` has a "Claude Code skills used" section listing only the skills actually run so far, each with the date and what it produced.

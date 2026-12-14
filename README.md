# StudySprint

A small flashcard app that uses a five-box Leitner system. Students create decks, add cards, and study the cards they know least first.

Specification: [`.scratch/studysprint-v1/spec.md`](.scratch/studysprint-v1/spec.md). Tickets: [`.scratch/studysprint-v1/issues/`](.scratch/studysprint-v1/issues/).

## Stack

Next.js (App Router) with TypeScript, Tailwind CSS, Supabase PostgreSQL, Vitest, npm, and Vercel.

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your Supabase project's URL and secret key. Both are server-side only: never prefix them with `NEXT_PUBLIC_`, and never commit `.env.local`.
3. In the Supabase SQL editor, run each file in `supabase/migrations/` in order. Each one enables Row Level Security with no policies, and grants table access only to `service_role`, the role the secret key uses.
4. Start the app:

   ```sh
   npm run dev
   ```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run all Vitest tests (no database needed) |
| `npm run typecheck` | Generate Next.js route types and type-check |
| `npm run lint` | Run ESLint |
| `npm run build` | Production build |

## Claude Code skills used

Only skills that have actually been run are listed here.

| Date | Skill | What it produced |
| --- | --- | --- |
| 2026-12-12 | `setup-matt-pocock-skills` | Agent configuration in `CLAUDE.md` and `docs/agents/`: a local-markdown issue tracker, default triage labels, and single-context domain docs |
| 2026-12-12 | `grill-me` (runs `grilling`) | The requirements interview that settled the v1 scope, Leitner rules, validation limits, schema and security approach |
| 2026-12-12 | `to-spec` | `.scratch/studysprint-v1/spec.md` |
| 2026-12-12 | `to-tickets` | The five tickets in `.scratch/studysprint-v1/issues/` |
| 2026-12-12 | `implement` | Ticket 01: project setup, deck creation and the deck list |
| 2026-12-12 | `tdd` | Test-first deck name validation and the deck service (ticket 01) |
| 2026-12-12 | `code-review` | Standards and spec review of ticket 01. Fixes applied: sort decks in the database query, remove the scaffold's dark mode and pure-white background, share the deck column list, use the `@/` import alias |
| 2026-12-12 | `code-review` | Standards and spec review of ticket 02 (add and view cards) |
| 2026-12-12 | `tdd` | Ticket 03: ten red-then-green cycles for the Leitner rule (T1–T3), the study-session state, and `startSession`/`recordAnswer` |
| 2026-12-12 | `code-review` | Standards and spec review of ticket 03 (study sessions) |
| 2026-12-12 | `frontend-design` | Ticket 04: index-card visual design (paper background, cobalt accent, flipping ruled card) applied to every page |
| 2026-12-12 | `code-review` | Standards and spec review of ticket 04 (design, security and regression) |
| 2026-12-12 | `claude-in-chrome`, `chrome-browser` | Browser tooling: drove Chrome for the live and local browser checks (tickets 03–05) |
| 2026-12-13 | `code-review` | Standards and spec review of the FR6 failed-save fix (`fix-3-failed-save`). Applied: log the caught error, rename the message constant |
| 2026-12-13 | `frontend-design` | UI polish (`ui-polish`): smoother card flip with a lift, stacked index-card deck list, study progress bar, button press states, a self-drawing tick on Session complete |
| 2026-12-13 | `code-review` | Standards and spec review of `ui-polish`. Applied: a shared easing token, deck shadows as theme tokens, no press shrink with reduced motion |
| 2026-12-14 | `code-review` | Standards and spec review of ticket 06 (delete decks, box counts, GitHub Actions). Applied: paged card-box reads past Supabase's 1000-row limit, a delete that removes nothing reports not found, shared messages |
| 2026-12-14 | `code-review` | Standards and spec review of the study-restart fix (`fix-3-study-restart`). Applied: ignore an answer that finishes after the session restarted |
| 2026-12-14 | `tdd` | Ticket 07 (guided tour): tour state, steps and storage, failing test committed before each implementation |
| 2026-12-14 | `code-review` | Standards and spec review of ticket 07 (guided tour). Applied: Escape handled through the dialog's close event, focus back to the Tour button, shared secondary button style, no duplicate live region |

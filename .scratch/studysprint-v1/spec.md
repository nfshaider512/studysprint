# StudySprint v1: Specification

Status: ready-for-agent

## Problem Statement

Students need to remember many small facts: definitions, vocabulary, dates, formulas. Re-reading notes is slow and spends equal time on what they already know and what they keep forgetting. They want a simple way to write questions and answers down, and to practise so that the cards they struggle with come up first and more often, while cards they know well fall to the back.

## Solution

StudySprint is a small web flashcard app built on the five-box Leitner system.

A student creates **Decks**, adds **Cards** to a deck (a question on the front, an answer on the back), and studies one deck at a time. Every card sits in one of five **Boxes**. A new card starts in Box 1. In a **Study Session** the student sees the cards with the lowest box first, flips each one, and marks it **Got it** or **Missed it**. Got it moves the card up one box, stopping at Box 5. Missed it sends the card back to Box 1. Each answer is saved straight away, so the next session starts with the cards that need the most practice.

There are no accounts: one deployment holds one shared set of decks. All database access happens on the server, and the database is locked down with Row Level Security and no public access policies.

### MVP scope (summary)

- Create decks and list them.
- Add cards (front and back) to a deck.
- Study a deck with the five-box Leitner rules, lowest box first.
- Store decks and cards in Supabase PostgreSQL, accessed only from server-side Next.js code.
- A clean, readable, mobile-responsive interface with a flipping flashcard (see Frontend Design Requirements).
- Deployed to Vercel early (right after the first ticket), and redeployed after every ticket.

## Glossary

- **Deck**: a named collection of cards.
- **Card**: one flashcard with a **front** (question) and a **back** (answer). It belongs to exactly one deck.
- **Box**: a whole number from 1 to 5 recording how well a card is known. Box 1 is the least known.
- **Study Session**: one pass through every card of one deck, in study order, with each card shown once.
- **Study order**: ascending box, then oldest `created_at` first within a box.
- **Got it / Missed it**: the student's own judgement of their answer to a card.

## User Stories

### Decks

1. As a student, I want to create a deck by entering a name, so that I can group cards by subject.
2. As a student, I want the deck name to be required, so that I don't end up with unnamed decks.
3. As a student, I want leading and trailing spaces removed from the deck name, so that names display cleanly.
4. As a student, I want a clear error when the deck name is empty or only spaces, so that I know why the deck wasn't created.
5. As a student, I want a clear error when the deck name is longer than 80 characters, so that I can shorten it.
6. As a student, I want what I typed to stay in the form when it's rejected, so that I can fix it without retyping.
7. As a student, I want to see a list of all my decks on the home page, so that I can choose what to study.
8. As a student, I want a new deck to appear in the list straight after I create it, so that I know it was saved.
9. As a student, I want a friendly message when there are no decks yet, so that I know to create one.
10. As a student, I want to open a deck from the list, so that I can see and add its cards.
11. As a student, I want two decks to be allowed the same name, so that I'm not blocked by an unexpected rule.
12. As a student, I want a "not found" page when I open a deck that doesn't exist, so that a bad link doesn't break the app.

### Cards

13. As a student, I want to add a card to a deck by entering a front and a back, so that I can build up my study material.
14. As a student, I want both front and back to be required, so that every card has a question and an answer.
15. As a student, I want spaces at the start and end of the front and back removed, so that cards display cleanly.
16. As a student, I want a clear error when the front or back is empty or only spaces, so that I know what's missing.
17. As a student, I want a clear error when the front or back is longer than 200 characters, so that cards stay short.
18. As a student, I want the server to enforce the same card rules even if the browser's checks are bypassed, so that invalid cards can never be stored.
19. As a student, I want a new card to start in Box 1, so that it's studied early.
20. As a student, I want to see the cards in a deck with their front, back and current box, so that I can check what I've added.
21. As a student, I want the deck's cards listed in study order, so that the list matches what I'll see when studying.
22. As a student, I want a new card to appear in the deck straight after I add it, so that I know it was saved.
23. As a student, I want a friendly message when a deck has no cards yet, so that I know to add some.
24. As a student, I want the add-card form cleared after a card is saved, so that I can quickly add the next one.

### Studying

25. As a student, I want to start a study session from a deck's page, so that I can practise that deck.
26. As a student, I want a session to include every card in the deck, so that nothing is left out.
27. As a student, I want cards in lower boxes shown first, so that I practise what I know least before what I know best.
28. As a student, I want cards in the same box shown oldest first, so that the order is predictable.
29. As a student, I want each card shown only once per session, so that a session has a clear end.
30. As a student, I want to see only the front first, so that I can try to recall the answer.
31. As a student, I want to flip the card to reveal the back, so that I can check my answer.
32. As a student, I want to mark a flipped card "Got it" or "Missed it", so that the app knows how well I know it.
33. As a student, I want "Got it" to move the card up one box, so that cards I know come up later.
34. As a student, I want a card already in Box 5 to stay in Box 5 when I get it right, so that the box never goes past 5.
35. As a student, I want "Missed it" to send the card back to Box 1, so that cards I've forgotten come up first next time.
36. As a student, I want each answer saved as soon as I give it, so that leaving mid-session doesn't lose my progress.
37. As a student, I want the session order to stay the same even after cards change box, so that cards don't jump around mid-session.
38. As a student, I want to know which card I'm on (for example "3 of 12"), so that I can tell how much is left.
39. As a student, I want a clear error if an answer fails to save, with the chance to try again, so that progress isn't silently lost.
40. As a student, I want a "Session complete" screen with a link back to the deck when I finish, so that I know the session is over.
41. As a student, I want a "No cards yet" message when I try to study an empty deck, so that I'm not shown an empty session.
42. As a student, I want the next session to use the updated boxes, so that my progress carries over.

### Operator and security

43. As the app operator, I want Row Level Security on every table with no public policies, so that the database can't be reached through Supabase's public API.
44. As the app operator, I want the Supabase secret key used only in server-side code, so that it never reaches a browser.
45. As the app operator, I want secrets kept in `.env.local` locally and in Vercel environment variables in production, so that they're never committed to Git.
46. As the app operator, I want the server to work out a card's new box from its stored box, so that a browser can't set any box it likes.
47. As the app operator, I want the app deployed on Vercel from the GitHub repository, so that it's reachable at a public URL.

## Functional Requirements

- **FR1 Create deck:** the home page has a form with one field, the deck name. On a valid submit, the deck is stored and appears in the deck list.
- **FR2 List decks:** the home page lists all decks, newest first, each linking to its deck page. With no decks it shows an empty state.
- **FR3 Deck page:** shows the deck's name, its cards in study order (front, back, box), an add-card form, and a **Study** button. An unknown deck id shows a not-found page.
- **FR4 Add card:** a form with front and back fields. On a valid submit, the card is stored in Box 1 and appears in the deck's card list, and the form is cleared.
- **FR5 Study session:** the study page loads every card in the deck in study order, once, when the session starts. Cards are shown one at a time, front first. A **Show answer** control reveals the back, and then **Got it** and **Missed it** become available. A position indicator ("n of total") is shown.
- **FR6 Record answer:** choosing Got it or Missed it sends the card id and the result to the server. The server reads the card's current box, applies the Leitner rule and saves the new box, then the next card is shown. If saving fails, an error is shown and the same card stays on screen so the student can retry.
- **FR7 Session end:** after the last card, a "Session complete" screen is shown with a link back to the deck. No counts are shown.
- **FR8 Empty deck study:** studying a deck with no cards shows "No cards yet" and a link back to the deck.

## Five-Box Leitner Rules

| Rule | Behaviour |
| --- | --- |
| L1 Boxes | Each card is in exactly one box, a whole number from 1 to 5. |
| L2 New cards | A new card starts in Box 1. |
| L3 Correct | **Got it**: new box = min(current box + 1, 5). |
| L4 Incorrect | **Missed it**: new box = 1, whatever the current box. |
| L5 Study order | Ascending box (Box 1 first). Ties are broken by oldest `created_at` first. |
| L6 Once per session | Each card in the deck appears exactly once per study session. Missed cards are not re-queued. |
| L7 Fixed order | The order is fixed when the session starts. Box changes during the session don't re-sort it. |
| L8 Persistence | Each answer's new box is saved immediately. The next session uses the saved boxes. |
| L9 No scheduling | There are no due dates, intervals or timers. Every session covers every card in the deck. |

Full transition table:

| Current box | Got it | Missed it |
| --- | --- | --- |
| 1 | 2 | 1 |
| 2 | 3 | 1 |
| 3 | 4 | 1 |
| 4 | 5 | 1 |
| 5 | 5 | 1 |

## Field Validations

Validation runs on the server for every write, and the database enforces the same rules with constraints. The browser may also check, but it's never the only check.

| Field | Rules | Error when broken |
| --- | --- | --- |
| Deck name | Trimmed; required (not empty after trimming); at most **80** characters after trimming | "Deck name is required" / "Deck name must be 80 characters or fewer" |
| Card front | Trimmed; required; at most **200** characters after trimming | "Front is required" / "Front must be 200 characters or fewer" |
| Card back | Trimmed; required; at most **200** characters after trimming | "Back is required" / "Back must be 200 characters or fewer" |
| Answer result | Must be exactly "correct" or "incorrect" | Rejected by the server |
| Card id / deck id | Must refer to an existing row | Rejected by the server, or not-found page |

- The trimmed value is the one that gets stored.
- Length means the number of Unicode characters (code points), so the server count matches PostgreSQL's `char_length`.
- Exactly 80 (deck) or 200 (card) characters is valid. One more is invalid.
- Duplicate deck names and duplicate cards are allowed.

## Frontend Design Requirements

The visual design is set using the `frontend-design` Claude Code skill and applied to every page (deck list, deck page, study session). Design changes only presentation: they add no features and change no behaviour, validation or Leitner logic.

| ID | Requirement |
| --- | --- |
| UI1 | Every page uses a warm off-white background, never pure white (`#FFFFFF`). |
| UI2 | Exactly one strong accent colour, used consistently for primary actions (Create deck, Add card, Study, Show answer) and focus rings. Text and controls meet WCAG AA contrast (4.5:1 for body text). |
| UI3 | In the study session the flashcard is the main element on screen. Its text is at least 20px on mobile and larger on desktop, and the longest allowed text (200 characters) fits without being cut off or overflowing. |
| UI4 | Show answer flips the card from front to back with a visible flip animation. With `prefers-reduced-motion` set, the back appears without the animation. |
| UI5 | Got it and Missed it are large, clearly labelled, visually distinct from each other (not by colour alone), and have tap targets of at least 44×44px. |
| UI6 | At 375px, 768px and 1280px widths every page has no horizontal scrolling, and all forms, buttons, the card and the "n of total" indicator are usable. |

Any new npm package for the design (for example a font or animation library) needs approval before it's installed.

## Supabase Database Schema

PostgreSQL in Supabase. One Supabase project is used for both development and production, since the brief doesn't require separate environments. There are two tables, and Row Level Security is **enabled** on both with **no policies**.

### `decks`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | uuid | Primary key, default `gen_random_uuid()` |
| `name` | text | Not null; check: `char_length(name)` between 1 and 80 |
| `created_at` | timestamptz | Not null, default `now()` |

### `cards`

| Column | Type | Constraints |
| --- | --- | --- |
| `id` | uuid | Primary key, default `gen_random_uuid()` |
| `deck_id` | uuid | Not null, foreign key to `decks.id` |
| `front` | text | Not null; check: `char_length(front)` between 1 and 200 |
| `back` | text | Not null; check: `char_length(back)` between 1 and 200 |
| `box` | smallint | Not null, default 1; check: `box` between 1 and 5 |
| `created_at` | timestamptz | Not null, default `now()` |

- There's no review history table and there are no due-date or last-reviewed columns.
- The schema is kept as a SQL migration file in the repository so it can be applied to a fresh Supabase project.

## Security Requirements

- **S1** No login, sign-up or user accounts.
- **S2** Row Level Security is enabled on `decks` and `cards`.
- **S3** No access policies are created on either table. The anon and authenticated roles can't read or write anything.
- **S4** Only server-side Next.js code (Server Components and Server Actions) accesses Supabase. No Supabase client is created in, or shipped to, the browser.
- **S5** The server uses `SUPABASE_SECRET_KEY`, which bypasses RLS. It's read only in server-only modules and is never given a `NEXT_PUBLIC_` prefix.
- **S6** The project URL is kept in a server-only environment variable, `SUPABASE_URL`.
- **S7** Secrets live in `.env.local`, which `.gitignore` excludes (`.env*`), and in Vercel's environment settings in production. Only a `.env.example` holding variable names without values may be committed.
- **S8** Every write is validated on the server (see Field Validations) before it reaches the database.
- **S9** The browser sends only the card id and the result when answering. The server works out the new box from the stored value.
- **S10** The single Supabase project is created before ticket 01's database testing. Every migration is applied to it, Row Level Security stays enabled on every table, and no public access policies are ever created.
- **S11** `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in `.env.local` for local development and in Vercel's environment variables for deployment, and nowhere else. Neither is prefixed `NEXT_PUBLIC_` or committed.

## Technical Stack

- Next.js (App Router) with TypeScript
- Tailwind CSS
- Supabase PostgreSQL, accessed with `@supabase/supabase-js` on the server only, in one project for development and production
- Vitest for automated tests
- npm as the package manager
- Vercel for hosting
- GitHub for source control

Any npm package beyond those needed for this stack needs approval before it's installed (see CLAUDE.md).

## Implementation Decisions

- **Domain module (pure, no I/O):**
  - `validateDeckName(input)` returns the trimmed name or field errors.
  - `validateCard({ front, back })` returns the trimmed fields or field errors.
  - `nextBox(currentBox, result)` applies L3 and L4.
  - `sortForStudy(cards)` applies L5.
- **Data access module (server-only):** a small repository interface with these operations:
  - `listDecks()`
  - `getDeck(id)`
  - `createDeck(name)`
  - `listCards(deckId)` (returns the deck's cards in no particular order; the service puts them in study order with `sortForStudy`)
  - `addCard(deckId, front, back)`
  - `getCard(id)`
  - `setCardBox(id, box)`

  The real implementation uses a Supabase client built from `SUPABASE_URL` and `SUPABASE_SECRET_KEY` and is marked server-only so it can't be bundled for the browser.
- **StudySprint service (the main test seam):**
  - `createDeck(name)`
  - `addCard(deckId, front, back)`
  - `recordAnswer(cardId, result)`
  - `startSession(deckId)` (returns ordered cards)

  These functions take a repository, combine validation, Leitner logic and data access, and return either success data or field errors. Server Actions and Server Components are thin wrappers that call the service with the real repository.
- **Pages:** `/` (deck list and create form), `/decks/[id]` (deck page), `/decks/[id]/study` (study session).
- **Study session state:** the ordered card list is loaded on the server when the study page opens. Position and front/back visibility are client-side UI state only. Each answer calls a Server Action.
- **Errors:** validation errors come back from Server Actions and are shown next to the matching field, with the user's input kept.

## Testing Decisions

- **Approach:** write tests before implementation (red, green, refactor). Never delete or weaken a test to make it pass.
- **What makes a good test:** it checks external behaviour (inputs and outputs, or what was stored) and not implementation details. Tests must not need a live Supabase project or network access.
- **Seams:**
  1. Domain functions, tested directly as pure functions.
  2. The StudySprint service, tested with an in-memory repository so that create, add, answer and session behaviour can be checked end to end without Supabase.
- **Modules tested:** the domain module and the service. Database integration and UI workflows are checked by hand against the Supabase project before deployment, and again on the deployed app (AC27).
- **Prior art:** none. The repository has no code yet, and these will be its first tests.
- **Minimum:** at least 6 passing Vitest tests, runnable with `npm test`.
- **Mandatory test scenarios:** these six assignment scenarios must each exist as an automated test, written before the code they cover, and pass:

  | ID | Scenario | Expected result | Ticket |
  | --- | --- | --- | --- |
  | T1 | Box 2 card answered correct | Moves to Box 3 | 03 |
  | T2 | Box 5 card answered correct | Stays in Box 5 | 03 |
  | T3 | Box 4 card answered wrong | Resets to Box 1 | 03 |
  | T4 | Study order with cards in Boxes 1, 2 and 3 | Box 1 card comes before the Box 2 and Box 3 cards | 02 |
  | T5 | Card with an empty front | Rejected | 02 |
  | T6 | Card with a 201-character back | Rejected | 02 |

  Other tests (deck name validation, service behaviour) are welcome, but they don't replace any of T1–T6.

## Testable Acceptance Criteria

### Decks

- **AC1** Given the name "  Biology  ", when a deck is created, then a deck named "Biology" is stored and appears in the deck list.
- **AC2** Given an empty name or a name of only spaces, when a deck is created, then it's rejected with "Deck name is required" and nothing is stored.
- **AC3** Given a name of exactly 80 characters, when a deck is created, then it's stored. Given 81 characters, it's rejected with "Deck name must be 80 characters or fewer".
- **AC4** Given existing decks, when the home page loads, then every deck is listed, newest first, each linking to its deck page.
- **AC5** Given no decks, when the home page loads, then an empty-state message is shown.
- **AC6** Given a deck id that doesn't exist, when its deck page is opened, then a not-found page is shown.

### Cards

- **AC7** Given a valid front and back, when a card is added to a deck, then it's stored with the trimmed text, in Box 1, linked to that deck.
- **AC8** Given an empty or whitespace-only front (or back), when a card is added, then it's rejected with "Front is required" (or "Back is required") and nothing is stored.
- **AC9** Given a front (or back) of exactly 200 characters, the card is stored. Given 201 characters, it's rejected with "Front must be 200 characters or fewer" (or the matching back message).
- **AC10** Given a request that skips browser checks and posts invalid card data straight to the server, then the server rejects it and nothing is stored.
- **AC11** Given a deck with cards, when its page loads, then each card's front, back and box are listed in study order.

### Leitner and study

- **AC12** Given a card in Box n with n < 5, when answered Got it, then its stored box becomes n + 1.
- **AC13** Given a card in Box 5, when answered Got it, then its stored box stays 5.
- **AC14** Given a card in any box (1–5), when answered Missed it, then its stored box becomes 1.
- **AC15** Given cards in Boxes 3, 1, 2, 1 with different creation times, when a session starts, then they come in box order 1, 1, 2, 3, and the two Box 1 cards come oldest first.
- **AC16** Given a deck with N cards, when a session is completed, then exactly N cards were shown, each once, and "Session complete" is shown.
- **AC17** Given a card answered Missed it during a session, then it isn't shown again in that session.
- **AC18** Given a session in progress, when a card's box changes, then the order of the remaining cards doesn't change.
- **AC19** Given an answer has been given, when the page is closed before the session ends, then that answer's new box is already stored.
- **AC20** Given a deck with no cards, when its study page opens, then "No cards yet" is shown.
- **AC21** Given an answer request with an unknown card id or a result other than "correct"/"incorrect", then the server rejects it and nothing changes.

### Security

- **AC22** RLS is enabled on `decks` and `cards`, and neither table has any policies (checked in the Supabase dashboard or via `pg_policies`).
- **AC23** A request to the Supabase REST API using the project's publishable (anon) key returns no rows and can't insert into either table.
- **AC24** The production JavaScript bundle and page HTML don't contain the value of `SUPABASE_SECRET_KEY`, and no `NEXT_PUBLIC_` variable holds a Supabase key.
- **AC25** `.env.local` isn't tracked by Git, and no commit in the history contains a secret value.

### Delivery

- **AC26** `npm test` runs at least 6 Vitest tests, and they all pass.
- **AC27** The deployed Vercel URL lets a user create a deck, add a card and complete a study session against the Supabase database.
- **AC28** `npm test` includes and passes the mandatory scenarios T1–T6.
- **AC29** A working Vercel deployment exists after ticket 01. After tickets 02, 03 and 04 are each merged, the updated deployment is checked on the live URL.
- **AC30** The `README.md` "Claude Code skills used" section lists each skill actually run, with the date and what it produced, and lists no skill that wasn't run.

### Design

- **AC31** UI1 and UI2: every page has a warm off-white background and one accent colour on primary actions, at WCAG AA contrast.
- **AC32** UI3 and UI4: the study card has text of at least 20px on mobile, fits 200 characters, and flips from front to back (no animation when reduced motion is requested).
- **AC33** UI5: Got it and Missed it are distinct without relying on colour, and at least 44×44px.
- **AC34** UI6: at 375px, 768px and 1280px widths, no page scrolls sideways and every control is usable.

## Testing and Deployment Requirements

- **Tests:** Vitest, written before implementation, with at least 6 passing and meaningful tests, including the mandatory scenarios T1–T6. They run with `npm test` and don't use a live database.
- **Workflow:**
  - Plan before code, with approval.
  - Work on one ticket at a time, each on its own Git branch, merged into `main` when done.
  - Tickets are 4–6 vertical slices, kept as files under `.scratch/studysprint-v1/issues/`.
- **Commits:** at least 6 meaningful commits across the project.
- **Source control:** the project is pushed to a GitHub repository.
- **Supabase setup (before ticket 01's database testing):**
  - The user creates one Supabase project, used for development and production.
  - Its URL and secret key go into `.env.local`.
  - Each ticket's migration is applied to that project before the ticket's database checks.
  - Row Level Security stays enabled with no policies (S10, S11).
- **Deployment (staged):**
  1. **After ticket 01:**
     - The repository is pushed to GitHub and connected to Vercel.
     - `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment variables.
     - The first deployment is checked on the live URL.
  2. **After tickets 02, 03 and 04:** each is merged, pushed, and checked on the updated deployment.
  3. **Final production verification, after ticket 04 (all functionality complete):**
     - RLS is re-checked.
     - AC26–AC34 are confirmed on the final `main` and the live URL.
- **Claude Code skills record:**
  - `README.md` has a "Claude Code skills used" section listing each skill actually run, with the date and what it produced.
  - Expected skills include `grill-me`, `to-spec`, `to-tickets`, `implement` and `frontend-design`.
  - A skill is recorded only after it has actually been run, never ahead of time. Other skills that were run (for example `setup-matt-pocock-skills`, `tdd`) are recorded too.

## Out of Scope

- Login, sign-up and user accounts
- Editing or deleting decks
- Editing or deleting cards
- CSV (or any other) import and export
- Images, audio, Markdown or rich text on cards
- Statistics, charts, streaks, per-box counts and session score summaries
- Review history and review logs
- Due dates, review intervals, timers and reminders
- Re-queuing missed cards within a session
- Studying several decks at once, or tags
- AI features and paid APIs

## Further Notes

- **AC6 status code (known deviation):** an unknown or malformed deck id shows the not-found page with HTTP status 200 and a `noindex` tag, not 404. With Cache Components the deck is read inside `<Suspense>`, so the page has already started streaming when `notFound()` runs (see Next.js's `notFound` documentation). AC6 requires the not-found page, not a status code, so this meets it.

- There is no `GLOSSARY.md` or ADR yet. The terms in the Glossary section above are the working vocabulary. Settled terms can move to `GLOSSARY.md` through `/domain-modeling` if needed.
- Because there are no accounts, everyone using a deployment shares the same decks. This is intended for v1, and the server-only access with locked-down RLS stops direct database access from outside the app.
- `SUPABASE_SECRET_KEY` means a Supabase secret API key (or the legacy service-role key), which bypasses RLS. That is why the app works with no policies.

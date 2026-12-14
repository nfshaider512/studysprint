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

### Stretch scope (amended 2026-12-14, ticket 06)

- Delete a deck, and all its cards, after an explicit "Are you sure?" confirmation.
- Show how many of a deck's cards are in each box (Box 1 to Box 5), on the home page and the deck page.
- Run `npm ci` and `npm test` in a GitHub Actions workflow on every push and pull request.

### Guided tour (amended 2026-12-14, ticket 07)

- A short 4-step guided tour for new students: creating a deck, adding cards, how the five boxes work, and studying. It opens on a first visit, is remembered in the browser once finished or skipped, and can be replayed at any time.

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
48. As a student, I want to delete a deck I no longer need, so that my deck list stays short.
49. As a student, I want to be asked "Are you sure?" before a deck is deleted, so that one stray click can't lose my cards.
50. As a student, I want to be able to cancel at that question, so that nothing is deleted unless I confirm.
51. As a student, I want a deck's cards deleted along with it, so that nothing is left behind.
52. As a student, I want to go back to my deck list after deleting a deck, and not see it there, so that I know it's gone.
53. As a student, I want to see how many cards are in each box for each deck, so that I can tell how well I know it before studying.
54. As a student, I want the box counts to change after I study, so that I can see my progress.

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
55. As the app operator, I want the tests to run on GitHub for every push and pull request, so that a broken change is caught before it's merged.
56. As the app operator, I want a deck to be deletable only through the server, after confirmation, so that a browser can't delete data any other way.

### Guided tour

57. As a new student, I want a short tour on my first visit, so that I know how to start without reading instructions.
58. As a student, I want the tour to explain creating a deck, adding cards, the five boxes and studying, in that order, so that I learn the app in the order I'll use it.
59. As a student, I want to move forward and back through the tour, so that I can reread a step.
60. As a student, I want to skip or close the tour at any time, including with Escape, so that it never gets in my way.
61. As a student, I want the tour not to open again once I've finished or skipped it, so that it doesn't nag me on every visit.
62. As a student, I want a Tour button to replay it, so that I can see it again whenever I like.

(Stories 48–56 were added on 2026-12-14 for ticket 06.)

## Functional Requirements

- **FR1 Create deck:** the home page has a form with one field, the deck name. On a valid submit, the deck is stored and appears in the deck list.
- **FR2 List decks:** the home page lists all decks, newest first, each linking to its deck page. With no decks it shows an empty state.
- **FR3 Deck page:** shows the deck's name, its cards in study order (front, back, box), an add-card form, and a **Study** button. An unknown deck id shows a not-found page.
- **FR4 Add card:** a form with front and back fields. On a valid submit, the card is stored in Box 1 and appears in the deck's card list, and the form is cleared.
- **FR5 Study session:** the study page loads every card in the deck in study order, once, when the session starts. Cards are shown one at a time, front first. A **Show answer** control reveals the back, and then **Got it** and **Missed it** become available. A position indicator ("n of total") is shown.
- **FR6 Record answer:** choosing Got it or Missed it sends the card id and the result to the server. The server reads the card's current box, applies the Leitner rule and saves the new box, then the next card is shown. If saving fails, an error is shown and the same card stays on screen so the student can retry.
- **FR7 Session end:** after the last card, a "Session complete" screen is shown with a link back to the deck. No counts are shown.
- **FR8 Empty deck study:** studying a deck with no cards shows "No cards yet" and a link back to the deck.
- **FR9 Delete deck:** the deck page has a **Delete deck** control. Choosing it doesn't delete anything yet. It shows a confirmation step in the page that names the deck, says its cards will be deleted too and that this can't be undone, and offers **Yes, delete deck** and **Cancel**. Cancel closes the step and nothing changes. Confirming sends only the deck id to the server, which deletes the deck and, through the database cascade, all its cards. The student is then taken to the home page, where the deck is no longer listed. If the deck doesn't exist or the delete fails, an error is shown on the deck page and nothing is deleted.
- **FR10 Box counts:** for each deck, the number of its cards in each box, Box 1 to Box 5, is shown on the home page (in each deck's entry in the list) and on the deck page. Every box is shown, including boxes with 0 cards. Counts are labelled with the box number in text, not shown by colour alone. Counts reflect the stored boxes when the page loads. FR7 still applies: the Session complete screen shows no counts.
- **FR11 Guided tour:** a 4-step tour in a modal dialog: (1) creating a deck, (2) adding cards, front question and back answer, (3) the boxes: Got it moves a card up one box, stopping at Box 5, Missed it sends it to Box 1, and lower boxes come first (L3–L5), (4) starting a study session. Each step shows "Step n of 4", with **Back** (not on step 1), **Next** (**Done** on step 4) and **Skip tour**. Escape closes it. It opens automatically on a first visit to any page. Done, Skip and Escape store a flag in the browser's localStorage, after which it doesn't open automatically. A **Tour** button on every page replays it from step 1. If localStorage is unavailable the tour still works but isn't remembered. It uses no server code, database or new npm packages.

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
| `deck_id` | uuid | Not null, foreign key to `decks.id`, `on delete cascade` (from migration 0004) |
| `front` | text | Not null; check: `char_length(front)` between 1 and 200 |
| `back` | text | Not null; check: `char_length(back)` between 1 and 200 |
| `box` | smallint | Not null, default 1; check: `box` between 1 and 5 |
| `created_at` | timestamptz | Not null, default `now()` |

- There's no review history table and there are no due-date or last-reviewed columns.
- The schema is kept as a SQL migration file in the repository so it can be applied to a fresh Supabase project.
- **Migration 0004 (ticket 06):**
  - Re-creates the `cards.deck_id` foreign key with `on delete cascade`.
  - Grants `delete` on `decks` to `service_role` only. No delete grant on `cards` is needed: the cascade deletes them as part of the deck delete.
  - Row Level Security stays enabled on both tables, and no policies are created.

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
- **S12** Deleting is done only by a Server Action that takes the deck id, checks it is a well-formed id of an existing deck, and deletes through the server-only repository. The anon and authenticated roles get no delete privilege. Cards can't be deleted on their own.
- **S13** The GitHub Actions workflow needs no secrets. The tests use the in-memory repository, so `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are never added to GitHub.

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
  - `deleteDeck(id)` (ticket 06; the database deletes the deck's cards by cascade)
  - `listCardBoxes()` (ticket 06; returns every card's deck id and box in one query, for counting)

  The real implementation uses a Supabase client built from `SUPABASE_URL` and `SUPABASE_SECRET_KEY` and is marked server-only so it can't be bundled for the browser.
- **StudySprint service (the main test seam):**
  - `createDeck(name)`
  - `addCard(deckId, front, back)`
  - `recordAnswer(cardId, result)`
  - `startSession(deckId)` (returns ordered cards)
  - `deleteDeck(deckId)` (ticket 06): rejects a malformed or unknown id, and changes nothing in that case
  - `listDecks()` also returns each deck's box counts (ticket 06). The deck page counts its own cards from `getDeckWithCards` with `countByBox`.
- **Box counts (ticket 06):** a pure domain function, `countByBox(boxes)`, turns a list of box numbers into counts for Boxes 1–5, with 0 for empty boxes.

  These functions take a repository, combine validation, Leitner logic and data access, and return either success data or field errors. Server Actions and Server Components are thin wrappers that call the service with the real repository.
- **Pages:** `/` (deck list and create form), `/decks/[id]` (deck page), `/decks/[id]/study` (study session).
- **Study session state:** the ordered card list is loaded on the server when the study page opens. Position and front/back visibility are client-side UI state only. Each answer calls a Server Action.
- **Errors:** validation errors come back from Server Actions and are shown next to the matching field, with the user's input kept.
- **Delete confirmation (ticket 06):** the confirmation step is part of the deck page, not a browser `confirm()` dialog. It is keyboard usable, and Cancel returns focus to **Delete deck**.
- **Continuous integration (ticket 06):** `.github/workflows/test.yml` runs on every `push` and `pull_request`. On `ubuntu-latest` with Node.js 22 (the local version), it checks out the code, installs with `npm ci` and runs `npm test`. It uses only GitHub's own `actions/checkout` and `actions/setup-node` actions, and no npm packages are added.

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

- **Stretch scenarios (ticket 06):** written before the code they cover, and passing:

  | ID | Scenario | Expected result |
  | --- | --- | --- |
  | T7 | Delete a deck that has cards | The deck and all its cards are gone; other decks and their cards are unchanged |
  | T8 | Delete with an unknown or malformed deck id | Rejected; nothing is deleted |
  | T9 | Count boxes for cards in Boxes 1, 1, 3, 5 | Box 1: 2, Box 2: 0, Box 3: 1, Box 4: 0, Box 5: 1 |
  | T10 | Count boxes for a deck with no cards | 0 in every box |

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

### Stretch (ticket 06)

- **AC35** Given a deck page, when **Delete deck** is chosen, then a confirmation step appears naming the deck, saying its cards will be deleted and that this can't be undone, and nothing has been deleted yet.
- **AC36** Given the confirmation step, when **Cancel** is chosen, then the step closes and the deck and its cards are unchanged.
- **AC37** Given a deck with cards, when the delete is confirmed, then the deck and all its cards are removed from the database, the student is taken to the home page, and the deck is no longer listed. Other decks and their cards are unchanged.
- **AC38** Given a delete request for an unknown or malformed deck id, then the server rejects it and nothing is deleted.
- **AC39** Given the publishable (anon) key, a REST `DELETE` on `decks` or `cards` fails and deletes nothing.
- **AC40** Given a deck with cards in Boxes 1, 1, 3 and 5, when the home page and the deck page load, then both show Box 1: 2, Box 2: 0, Box 3: 1, Box 4: 0, Box 5: 1 for that deck.
- **AC41** Given a deck with no cards, then its box counts show 0 for every box.
- **AC42** Given a card is answered in a study session, when the deck page or home page is opened afterwards (including with the Back button), then the counts reflect the new box.
- **AC43** Box counts are labelled in text, are readable at 375px, 768px and 1280px with no sideways scroll, and the Session complete screen still shows no counts (FR7).
- **AC44** `.github/workflows/test.yml` exists. On a push to any branch and on a pull request, GitHub Actions runs `npm ci` and `npm test`, and the run passes on `main`. A deliberately failing test makes the run fail; that test is reverted before merging.

### Guided tour (ticket 07)

- **AC45** Given a browser with no stored tour flag, when any page loads, then the tour opens at "Step 1 of 4" with focus inside it.
- **AC46** Next and Back move one step at a time; Back is not shown on step 1; step 4 shows **Done** instead of Next. The four steps are, in order, creating a deck, adding cards, the boxes, and studying, and the boxes step states L3, L4 and L5.
- **AC47** Given the tour is open, when **Done**, **Skip tour** or Escape is used, then it closes, and after a reload it does not open automatically.
- **AC48** Given the tour was finished or skipped, when the **Tour** button is pressed, then it opens at step 1.
- **AC49** The tour can be used with the keyboard only, has visible focus, respects reduced motion, and fits at 375px, 768px and 1280px with no sideways scroll.
- **AC50** If localStorage throws, the pages still load and the tour still opens and closes.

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
- Editing decks (renaming). Deleting decks is in scope (FR9, ticket 06).
- Editing or deleting individual cards
- Undo or a "recently deleted" area for deleted decks
- CSV (or any other) import and export
- Images, audio, Markdown or rich text on cards
- Statistics, charts, streaks and session score summaries. Per-box counts per deck are in scope (FR10, ticket 06); counts on the Session complete screen are not.
- Continuous deployment from GitHub Actions, and lint, typecheck or build steps in CI (Vercel already builds every push)
- Review history and review logs
- Due dates, review intervals, timers and reminders
- Re-queuing missed cards within a session
- Studying several decks at once, or tags
- AI features and paid APIs

## Further Notes

- **Amendment (2026-12-14):** deleting decks (FR9), per-box counts (FR10) and a GitHub Actions test workflow were moved from Out of Scope into scope as ticket 06, at the user's request. They add user stories 48–56, S12–S13, T7–T10 and AC35–AC44. Everything else in this spec is unchanged.
- **Amendment (2026-12-14):** a guided tour (FR11) was added as ticket 07, at the user's request. It adds user stories 57–62 and AC45–AC50. It changes no existing behaviour, data or security rule.

- **AC6 status code (known deviation):** an unknown or malformed deck id shows the not-found page with HTTP status 200 and a `noindex` tag, not 404. With Cache Components the deck is read inside `<Suspense>`, so the page has already started streaming when `notFound()` runs (see Next.js's `notFound` documentation). AC6 requires the not-found page, not a status code, so this meets it.

- There is no `GLOSSARY.md` or ADR yet. The terms in the Glossary section above are the working vocabulary. Settled terms can move to `GLOSSARY.md` through `/domain-modeling` if needed.
- Because there are no accounts, everyone using a deployment shares the same decks. This is intended for v1, and the server-only access with locked-down RLS stops direct database access from outside the app.
- `SUPABASE_SECRET_KEY` means a Supabase secret API key (or the legacy service-role key), which bypasses RLS. That is why the app works with no policies.

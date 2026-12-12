# Project: StudySprint

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Vitest
- npm
- Vercel

## Development rules

- Work on one ticket at a time.
- Show a plan and wait for approval before coding.
- Write tests first for all logic.
- Never delete or weaken tests to make them pass.
- Keep secrets in environment variables.
- Never commit .env files.
- SUPABASE_SECRET_KEY must only be used server-side.
- Validate card front and back on the server.
- Both fields are required, maximum 200 characters.
- Ask before installing new npm packages.
- Keep code simple and readable.

## Agent skills

### Issue tracker

Issues are local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

-- StudySprint: decks table (ticket 01)
create table public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now(),
  constraint decks_name_length check (char_length(name) between 1 and 80)
);

-- Row Level Security on, with no policies on purpose: the anon and
-- authenticated roles get no access. The app reaches this table only
-- from server-side code using the secret key, which bypasses RLS.
alter table public.decks enable row level security;

-- Table privileges. The server's secret key runs as service_role, which
-- needs explicit grants on tables created in SQL. Grant only what the app
-- uses (create and list decks; editing and deleting are out of scope), and
-- make sure the public API roles have no privileges at all.
revoke all on table public.decks from anon, authenticated;
grant select, insert on table public.decks to service_role;

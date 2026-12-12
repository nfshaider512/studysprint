-- StudySprint: cards table (ticket 02)
create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id),
  front text not null,
  back text not null,
  box smallint not null default 1,
  created_at timestamptz not null default now(),
  constraint cards_front_length check (char_length(front) between 1 and 200),
  constraint cards_back_length check (char_length(back) between 1 and 200),
  constraint cards_box_range check (box between 1 and 5)
);

-- Row Level Security on, with no policies on purpose: the anon and
-- authenticated roles get no access. The app reaches this table only
-- from server-side code using the secret key, which bypasses RLS.
alter table public.cards enable row level security;

-- Table privileges: none for the public API roles; service_role gets only
-- what ticket 02 uses (list and add cards). Ticket 03 grants updating box.
revoke all on table public.cards from anon, authenticated;
grant select, insert on table public.cards to service_role;

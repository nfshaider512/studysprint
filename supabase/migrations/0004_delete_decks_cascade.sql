-- StudySprint: delete a deck and its cards (ticket 06).
-- 1. cards.deck_id now cascades: deleting a deck deletes its cards.
-- 2. The server (service_role) may delete decks. No delete on cards is
--    granted: cards go only through the cascade. Public roles stay without
--    privileges, and Row Level Security stays on with no policies.
begin;

alter table public.cards
  drop constraint cards_deck_id_fkey;

alter table public.cards
  add constraint cards_deck_id_fkey
  foreign key (deck_id) references public.decks (id) on delete cascade;

grant delete on table public.decks to service_role;

commit;

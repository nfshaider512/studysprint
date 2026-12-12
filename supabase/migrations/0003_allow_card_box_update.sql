-- StudySprint: let the server move cards between boxes (ticket 03).
-- Column-level grant: service_role may update box only, never front,
-- back, deck_id or created_at. Public roles stay without privileges.
grant update (box) on table public.cards to service_role;

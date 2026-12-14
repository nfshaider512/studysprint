import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Card, Deck, DeckRepository } from "./repository";

type DeckRow = { id: string; name: string; created_at: string };

type CardRow = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

const DECK_COLUMNS = "id, name, created_at";
const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";
const PAGE_SIZE = 1000; // Supabase's default maximum rows per request

// Ids come from the URL. Anything that isn't a UUID can't match a row, and
// passing it to Postgres would raise a type error instead of "not found".
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(id: string): boolean {
  return UUID_PATTERN.test(id);
}

function createServerClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set (see .env.example).");
  }
  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function toDeck(row: DeckRow): Deck {
  return { id: row.id, name: row.name, createdAt: row.created_at };
}

function toCard(row: CardRow): Card {
  return {
    id: row.id,
    deckId: row.deck_id,
    front: row.front,
    back: row.back,
    box: row.box,
    createdAt: row.created_at,
  };
}

export function createSupabaseRepository(): DeckRepository {
  const supabase = createServerClient();

  return {
    async createDeck(name) {
      const { data, error } = await supabase
        .from("decks")
        .insert({ name })
        .select(DECK_COLUMNS)
        .single<DeckRow>();
      if (error) throw new Error(`Could not create deck: ${error.message}`);
      return toDeck(data);
    },
    async listDecks() {
      const { data, error } = await supabase
        .from("decks")
        .select(DECK_COLUMNS)
        .order("created_at", { ascending: false })
        .returns<DeckRow[]>();
      if (error) throw new Error(`Could not list decks: ${error.message}`);
      return data.map(toDeck);
    },
    async getDeck(id) {
      if (!isUuid(id)) return null;
      const { data, error } = await supabase
        .from("decks")
        .select(DECK_COLUMNS)
        .eq("id", id)
        .maybeSingle<DeckRow>();
      if (error) throw new Error(`Could not load deck: ${error.message}`);
      return data ? toDeck(data) : null;
    },
    async listCards(deckId) {
      if (!isUuid(deckId)) return [];
      const { data, error } = await supabase
        .from("cards")
        .select(CARD_COLUMNS)
        .eq("deck_id", deckId)
        .returns<CardRow[]>();
      if (error) throw new Error(`Could not list cards: ${error.message}`);
      return data.map(toCard);
    },
    async addCard(deckId, front, back) {
      // box is left to the column default (1).
      const { data, error } = await supabase
        .from("cards")
        .insert({ deck_id: deckId, front, back })
        .select(CARD_COLUMNS)
        .single<CardRow>();
      if (error) throw new Error(`Could not add card: ${error.message}`);
      return toCard(data);
    },
    async getCard(id) {
      if (!isUuid(id)) return null;
      const { data, error } = await supabase
        .from("cards")
        .select(CARD_COLUMNS)
        .eq("id", id)
        .maybeSingle<CardRow>();
      if (error) throw new Error(`Could not load card: ${error.message}`);
      return data ? toCard(data) : null;
    },
    async setCardBox(id, box) {
      if (!isUuid(id)) return;
      const { error } = await supabase.from("cards").update({ box }).eq("id", id);
      if (error) throw new Error(`Could not save card box: ${error.message}`);
    },
    async listCardBoxes() {
      // Supabase returns at most 1000 rows per request, so read in pages.
      const boxes: { deckId: string; box: number }[] = [];
      for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await supabase
          .from("cards")
          .select("deck_id, box")
          .order("id")
          .range(from, from + PAGE_SIZE - 1);
        if (error) throw new Error(`Could not load card boxes: ${error.message}`);
        boxes.push(...data.map((row) => ({ deckId: row.deck_id, box: row.box })));
        if (data.length < PAGE_SIZE) return boxes;
      }
    },
    async deleteDeck(id) {
      if (!isUuid(id)) return false;
      // The cards.deck_id foreign key cascades (migration 0004).
      const { data, error } = await supabase.from("decks").delete().eq("id", id).select("id");
      if (error) throw new Error(`Could not delete deck: ${error.message}`);
      return data.length > 0;
    },
  };
}

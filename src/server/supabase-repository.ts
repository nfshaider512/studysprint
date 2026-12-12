import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Deck, DeckRepository } from "./repository";

type DeckRow = { id: string; name: string; created_at: string };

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

export function createSupabaseRepository(): DeckRepository {
  const supabase = createServerClient();

  return {
    async createDeck(name) {
      const { data, error } = await supabase
        .from("decks")
        .insert({ name })
        .select("id, name, created_at")
        .single<DeckRow>();
      if (error) throw new Error(`Could not create deck: ${error.message}`);
      return toDeck(data);
    },
    async listDecks() {
      const { data, error } = await supabase
        .from("decks")
        .select("id, name, created_at")
        .returns<DeckRow[]>();
      if (error) throw new Error(`Could not list decks: ${error.message}`);
      return data.map(toDeck);
    },
  };
}

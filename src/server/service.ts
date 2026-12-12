import { validateDeckName } from "../domain/deck";
import type { Deck, DeckRepository } from "./repository";

export type CreateDeckResult =
  | { ok: true; deck: Deck }
  | { ok: false; error: string };

export async function createDeck(repo: DeckRepository, name: string): Promise<CreateDeckResult> {
  const validation = validateDeckName(name);
  if (!validation.ok) {
    return validation;
  }
  return { ok: true, deck: await repo.createDeck(validation.value) };
}

export async function listDecks(repo: DeckRepository): Promise<Deck[]> {
  const decks = await repo.listDecks();
  return decks.toSorted((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

import { validateDeckName } from "@/domain/deck";
import { sortForStudy } from "@/domain/study";
import type { Card, Deck, DeckRepository } from "./repository";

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

export type DeckWithCards = { deck: Deck; cards: Card[] };

// A deck and its cards in study order, or null if the deck doesn't exist.
export async function getDeckWithCards(
  repo: DeckRepository,
  deckId: string,
): Promise<DeckWithCards | null> {
  const deck = await repo.getDeck(deckId);
  if (!deck) return null;
  return { deck, cards: sortForStudy(await repo.listCards(deckId)) };
}

export type AddCardResult = { ok: true; card: Card };

export async function addCard(
  repo: DeckRepository,
  deckId: string,
  input: { front: string; back: string },
): Promise<AddCardResult> {
  const card = await repo.addCard(deckId, input.front.trim(), input.back.trim());
  return { ok: true, card };
}

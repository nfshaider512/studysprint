import type { Deck, DeckRepository } from "./repository";

// Test double for DeckRepository. Each new deck gets a creation time one
// second after the previous one, so ordering by createdAt is deterministic.
export function createInMemoryRepository(): DeckRepository {
  const decks: Deck[] = [];
  let clock = Date.parse("2026-01-01T00:00:00Z");

  return {
    async createDeck(name) {
      const deck: Deck = {
        id: `deck-${decks.length + 1}`,
        name,
        createdAt: new Date(clock).toISOString(),
      };
      clock += 1000;
      decks.push(deck);
      return deck;
    },
    async listDecks() {
      return [...decks];
    },
  };
}

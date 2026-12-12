import type { Card, Deck, DeckRepository } from "./repository";

// Test double for DeckRepository. Each new row gets a creation time one
// second after the previous one, so ordering by createdAt is deterministic.
export function createInMemoryRepository(): DeckRepository {
  const decks: Deck[] = [];
  const cards: Card[] = [];
  let clock = Date.parse("2026-01-01T00:00:00Z");
  const nextTimestamp = () => {
    const timestamp = new Date(clock).toISOString();
    clock += 1000;
    return timestamp;
  };

  return {
    async createDeck(name) {
      const deck: Deck = { id: `deck-${decks.length + 1}`, name, createdAt: nextTimestamp() };
      decks.push(deck);
      return deck;
    },
    async listDecks() {
      return [...decks];
    },
    async getDeck(id) {
      return decks.find((deck) => deck.id === id) ?? null;
    },
    async listCards(deckId) {
      return cards.filter((card) => card.deckId === deckId);
    },
    async addCard(deckId, front, back) {
      const card: Card = {
        id: `card-${cards.length + 1}`,
        deckId,
        front,
        back,
        box: 1,
        createdAt: nextTimestamp(),
      };
      cards.push(card);
      return card;
    },
  };
}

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

  const removeWhere = <T,>(rows: T[], matches: (row: T) => boolean) => {
    for (let i = rows.length - 1; i >= 0; i--) if (matches(rows[i])) rows.splice(i, 1);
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
      // Newest first on purpose: the repository promises no order, and a
      // fake that happened to return study order would hide a missing sort.
      return cards.filter((card) => card.deckId === deckId).reverse();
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
    async getCard(id) {
      const card = cards.find((c) => c.id === id);
      return card ? { ...card } : null;
    },
    async setCardBox(id, box) {
      const card = cards.find((c) => c.id === id);
      if (card) card.box = box;
    },
    async listCardBoxes() {
      return cards.map(({ deckId, box }) => ({ deckId, box }));
    },
    async deleteDeck(id) {
      // Mirrors the database's "on delete cascade": the deck's cards go too.
      const found = decks.some((deck) => deck.id === id);
      removeWhere(decks, (deck) => deck.id === id);
      removeWhere(cards, (card) => card.deckId === id);
      return found;
    },
  };
}

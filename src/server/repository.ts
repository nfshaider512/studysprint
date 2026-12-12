export type Deck = {
  id: string;
  name: string;
  createdAt: string; // ISO 8601 timestamp
};

// Storage used by the StudySprint service. Implementations return rows
// in no particular order; the service decides the order users see.
export interface DeckRepository {
  createDeck(name: string): Promise<Deck>;
  listDecks(): Promise<Deck[]>;
}

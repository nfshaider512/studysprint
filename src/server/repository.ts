export type Deck = {
  id: string;
  name: string;
  createdAt: string; // ISO 8601 timestamp
};

export type Card = {
  id: string;
  deckId: string;
  front: string;
  back: string;
  box: number; // 1-5
  createdAt: string; // ISO 8601 timestamp
};

export type CardBox = { deckId: string; box: number };

// Storage used by the StudySprint service. Implementations return rows
// in no particular order; the service decides the order users see.
export interface DeckRepository {
  createDeck(name: string): Promise<Deck>;
  listDecks(): Promise<Deck[]>;
  getDeck(id: string): Promise<Deck | null>; // null when no such deck
  listCards(deckId: string): Promise<Card[]>;
  addCard(deckId: string, front: string, back: string): Promise<Card>; // new cards start in Box 1
  getCard(id: string): Promise<Card | null>; // null when no such card
  setCardBox(id: string, box: number): Promise<void>;
  listCardBoxes(): Promise<CardBox[]>; // every card's deck and box, for box counts
  deleteDeck(id: string): Promise<boolean>; // false when no such deck; its cards go with it (database cascade)
}

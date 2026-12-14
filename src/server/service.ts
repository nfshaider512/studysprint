import { countByBox, type BoxCounts } from "@/domain/box-counts";
import { validateCard, type CardFieldErrors, type CardInput } from "@/domain/card";
import { validateDeckName } from "@/domain/deck";
import { isAnswerResult, nextBox } from "@/domain/leitner";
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

export type DeckSummary = Deck & { boxCounts: BoxCounts };

// Decks newest first, each with how many of its cards are in each box (FR10).
export async function listDecks(repo: DeckRepository): Promise<DeckSummary[]> {
  const [decks, cardBoxes] = await Promise.all([repo.listDecks(), repo.listCardBoxes()]);
  const boxesByDeck = Map.groupBy(cardBoxes, (card) => card.deckId);
  return decks
    .toSorted((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .map((deck) => ({
      ...deck,
      boxCounts: countByBox((boxesByDeck.get(deck.id) ?? []).map((card) => card.box)),
    }));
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

export type AddCardResult =
  | { ok: true; card: Card }
  | { ok: false; reason: "invalid"; errors: CardFieldErrors }
  | { ok: false; reason: "deck-not-found" };

export async function addCard(
  repo: DeckRepository,
  deckId: string,
  input: CardInput,
): Promise<AddCardResult> {
  if (!(await repo.getDeck(deckId))) {
    return { ok: false, reason: "deck-not-found" };
  }
  const validation = validateCard(input);
  if (!validation.ok) {
    return { ok: false, reason: "invalid", errors: validation.errors };
  }
  const { front, back } = validation.value;
  return { ok: true, card: await repo.addCard(deckId, front, back) };
}

// What the browser gets for a Study Session: cards in study order, with no
// Box numbers (the server works out Boxes itself when answers come back).
export type StudyCard = { id: string; front: string; back: string };
export type StudySessionData = { deck: { id: string; name: string }; cards: StudyCard[] };

export async function startSession(
  repo: DeckRepository,
  deckId: string,
): Promise<StudySessionData | null> {
  const loaded = await getDeckWithCards(repo, deckId);
  if (!loaded) return null;
  return {
    deck: { id: loaded.deck.id, name: loaded.deck.name },
    cards: loaded.cards.map(({ id, front, back }) => ({ id, front, back })),
  };
}

export type RecordAnswerResult =
  | { ok: true; box: number }
  | { ok: false; reason: "card-not-found" }
  | { ok: false; reason: "invalid-result" };

// Applies the Leitner rule to the card's stored Box and saves the result.
// The result comes from the browser, so anything but "correct" or
// "incorrect" is rejected before the card is touched.
export async function recordAnswer(
  repo: DeckRepository,
  cardId: string,
  result: unknown,
): Promise<RecordAnswerResult> {
  if (!isAnswerResult(result)) return { ok: false, reason: "invalid-result" };
  const card = await repo.getCard(cardId);
  if (!card) return { ok: false, reason: "card-not-found" };
  const box = nextBox(card.box, result);
  await repo.setCardBox(cardId, box);
  return { ok: true, box };
}

export type DeleteDeckResult = { ok: true } | { ok: false; reason: "deck-not-found" };

// Deletes a deck and, through the database cascade, all its cards (FR9).
export async function deleteDeck(repo: DeckRepository, deckId: string): Promise<DeleteDeckResult> {
  // An unknown or malformed id deletes nothing, including when another
  // request deleted the deck first.
  return (await repo.deleteDeck(deckId)) ? { ok: true } : { ok: false, reason: "deck-not-found" };
}

import { describe, expect, it } from "vitest";
import { createInMemoryRepository } from "./in-memory-repository";
import {
  addCard,
  createDeck,
  deleteDeck,
  getDeckWithCards,
  listDecks,
  recordAnswer,
  startSession,
} from "./service";

describe("createDeck", () => {
  it("stores a valid deck with its trimmed name", async () => {
    const repo = createInMemoryRepository();

    const result = await createDeck(repo, "  Biology  ");

    expect(result).toMatchObject({ ok: true, deck: { name: "Biology" } });
    expect((await listDecks(repo)).map((d) => d.name)).toEqual(["Biology"]);
  });
});

describe("createDeck: invalid names", () => {
  it.each([
    ["", "Deck name is required"],
    ["   ", "Deck name is required"],
    ["a".repeat(81), "Deck name must be 80 characters or fewer"],
  ])("rejects %j and stores nothing", async (name, error) => {
    const repo = createInMemoryRepository();

    expect(await createDeck(repo, name)).toEqual({ ok: false, error });
    expect(await listDecks(repo)).toEqual([]);
  });
});

describe("listDecks", () => {
  it("returns decks newest first", async () => {
    const repo = createInMemoryRepository();
    await createDeck(repo, "Biology");
    await createDeck(repo, "Chemistry");
    await createDeck(repo, "Physics");

    expect((await listDecks(repo)).map((d) => d.name)).toEqual(["Physics", "Chemistry", "Biology"]);
  });

  it("returns an empty list when there are no decks", async () => {
    expect(await listDecks(createInMemoryRepository())).toEqual([]);
  });
});

describe("listDecks: box counts", () => {
  it("gives each deck the number of its cards in each box, 0 for an empty deck", async () => {
    const repo = createInMemoryRepository();
    const biology = await createDeck(repo, "Biology");
    const physics = await createDeck(repo, "Physics");
    if (!biology.ok || !physics.ok) throw new Error("setup failed");
    const added = [];
    for (const front of ["A", "B", "C"]) {
      const card = await addCard(repo, biology.deck.id, { front, back: "answer" });
      if (!card.ok) throw new Error("setup failed");
      added.push(card.card);
    }
    await recordAnswer(repo, added[0].id, "correct"); // Box 2
    await recordAnswer(repo, added[0].id, "correct"); // Box 3

    const counts = Object.fromEntries((await listDecks(repo)).map((d) => [d.name, d.boxCounts]));

    expect(counts).toEqual({
      Biology: { 1: 2, 2: 0, 3: 1, 4: 0, 5: 0 },
      Physics: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    });
  });
});

describe("getDeckWithCards", () => {
  it("returns a new deck with no cards", async () => {
    const repo = createInMemoryRepository();
    const created = await createDeck(repo, "Biology");
    if (!created.ok) throw new Error("setup failed");

    expect(await getDeckWithCards(repo, created.deck.id)).toEqual({ deck: created.deck, cards: [] });
  });

  it("returns null for a deck id that doesn't exist", async () => {
    expect(await getDeckWithCards(createInMemoryRepository(), "no-such-deck")).toBeNull();
  });
});

async function repoWithDeck(name = "Biology") {
  const repo = createInMemoryRepository();
  const created = await createDeck(repo, name);
  if (!created.ok) throw new Error("setup failed");
  return { repo, deckId: created.deck.id };
}

describe("addCard", () => {
  it("stores a valid card with trimmed text, in Box 1, linked to its deck", async () => {
    const { repo, deckId } = await repoWithDeck();

    const result = await addCard(repo, deckId, { front: "  What is ATP?  ", back: " Energy currency " });

    expect(result).toMatchObject({ ok: true });
    const loaded = await getDeckWithCards(repo, deckId);
    expect(loaded?.cards).toEqual([
      expect.objectContaining({ deckId, front: "What is ATP?", back: "Energy currency", box: 1 }),
    ]);
  });
});

describe("addCard: invalid input", () => {
  it.each([
    [{ front: "", back: "Energy currency" }, { front: "Front is required" }],
    [{ front: "What is ATP?", back: "a".repeat(201) }, { back: "Back must be 200 characters or fewer" }],
    [{ front: "   ", back: "" }, { front: "Front is required", back: "Back is required" }],
  ])("rejects %j and stores nothing", async (input, errors) => {
    const { repo, deckId } = await repoWithDeck();

    expect(await addCard(repo, deckId, input)).toEqual({ ok: false, reason: "invalid", errors });
    expect((await getDeckWithCards(repo, deckId))?.cards).toEqual([]);
  });
});

describe("addCard: unknown deck", () => {
  it("rejects a card for a deck that doesn't exist and stores nothing", async () => {
    const { repo, deckId } = await repoWithDeck();

    expect(await addCard(repo, "no-such-deck", { front: "Q", back: "A" })).toEqual({
      ok: false,
      reason: "deck-not-found",
    });
    expect((await getDeckWithCards(repo, deckId))?.cards).toEqual([]);
  });
});

describe("getDeckWithCards: study order", () => {
  it("lists a deck's cards oldest first when they share a box", async () => {
    const { repo, deckId } = await repoWithDeck();
    await addCard(repo, deckId, { front: "first", back: "1" });
    await addCard(repo, deckId, { front: "second", back: "2" });
    await addCard(repo, deckId, { front: "third", back: "3" });

    const loaded = await getDeckWithCards(repo, deckId);
    expect(loaded?.cards.map((c) => c.front)).toEqual(["first", "second", "third"]);
  });
});

describe("startSession", () => {
  it("returns every card of the deck once, with only what the browser needs", async () => {
    const { repo, deckId } = await repoWithDeck();
    await addCard(repo, deckId, { front: "first", back: "1" });
    await addCard(repo, deckId, { front: "second", back: "2" });

    const session = await startSession(repo, deckId);

    expect(session?.deck).toEqual({ id: deckId, name: "Biology" });
    expect(session?.cards).toEqual([
      { id: expect.any(String), front: "first", back: "1" },
      { id: expect.any(String), front: "second", back: "2" },
    ]);
  });

  it("returns an empty card list for a deck with no cards", async () => {
    const { repo, deckId } = await repoWithDeck();
    expect((await startSession(repo, deckId))?.cards).toEqual([]);
  });

  it("returns null for a deck that doesn't exist", async () => {
    expect(await startSession(createInMemoryRepository(), "no-such-deck")).toBeNull();
  });
});

async function addTestCard(repo: ReturnType<typeof createInMemoryRepository>, deckId: string, front: string) {
  const result = await addCard(repo, deckId, { front, back: `${front} answer` });
  if (!result.ok) throw new Error("setup failed");
  return result.card.id;
}

async function boxOf(repo: ReturnType<typeof createInMemoryRepository>, deckId: string, cardId: string) {
  return (await getDeckWithCards(repo, deckId))?.cards.find((c) => c.id === cardId)?.box;
}

describe("recordAnswer", () => {
  it("Got it saves the next Box up", async () => {
    const { repo, deckId } = await repoWithDeck();
    const cardId = await addTestCard(repo, deckId, "Q");

    expect(await recordAnswer(repo, cardId, "correct")).toEqual({ ok: true, box: 2 });
    expect(await boxOf(repo, deckId, cardId)).toBe(2);
  });

  it("Missed it saves Box 1, from any Box", async () => {
    const { repo, deckId } = await repoWithDeck();
    const cardId = await addTestCard(repo, deckId, "Q");
    for (let i = 0; i < 3; i++) await recordAnswer(repo, cardId, "correct");
    expect(await boxOf(repo, deckId, cardId)).toBe(4);

    expect(await recordAnswer(repo, cardId, "incorrect")).toEqual({ ok: true, box: 1 });
    expect(await boxOf(repo, deckId, cardId)).toBe(1);
  });
});

describe("startSession: study order across boxes", () => {
  it("AC15: the next session shows Boxes 3, 1, 2, 1 as 1, 1, 2, 3, older Box 1 card first", async () => {
    const { repo, deckId } = await repoWithDeck();
    const a = await addTestCard(repo, deckId, "A"); // will be Box 3
    await addTestCard(repo, deckId, "B"); // stays Box 1 (older)
    const c = await addTestCard(repo, deckId, "C"); // will be Box 2
    await addTestCard(repo, deckId, "D"); // stays Box 1 (newer)
    await recordAnswer(repo, a, "correct");
    await recordAnswer(repo, a, "correct");
    await recordAnswer(repo, c, "correct");

    const session = await startSession(repo, deckId);
    expect(session?.cards.map((card) => card.front)).toEqual(["B", "D", "C", "A"]);
  });
});

describe("recordAnswer: unknown card", () => {
  it("rejects a card id that doesn't exist and changes nothing", async () => {
    const { repo, deckId } = await repoWithDeck();
    const cardId = await addTestCard(repo, deckId, "Q");

    expect(await recordAnswer(repo, "no-such-card", "correct")).toEqual({
      ok: false,
      reason: "card-not-found",
    });
    expect(await boxOf(repo, deckId, cardId)).toBe(1);
  });
});

describe("recordAnswer: invalid result", () => {
  it.each(["maybe", "", "CORRECT", 1, null, undefined, { result: "correct" }])(
    "rejects %j and leaves the Box unchanged",
    async (result) => {
      const { repo, deckId } = await repoWithDeck();
      const cardId = await addTestCard(repo, deckId, "Q");
      await recordAnswer(repo, cardId, "correct"); // now in Box 2

      expect(await recordAnswer(repo, cardId, result)).toEqual({ ok: false, reason: "invalid-result" });
      expect(await boxOf(repo, deckId, cardId)).toBe(2);
    },
  );
});

describe("deleteDeck", () => {
  it("T7: removes the deck and all its cards, and leaves other decks and their cards alone", async () => {
    const repo = createInMemoryRepository();
    const biology = await createDeck(repo, "Biology");
    const physics = await createDeck(repo, "Physics");
    if (!biology.ok || !physics.ok) throw new Error("setup failed");
    await addCard(repo, biology.deck.id, { front: "What is ATP?", back: "Energy currency" });
    await addCard(repo, biology.deck.id, { front: "What is DNA?", back: "Genetic material" });
    const kept = await addCard(repo, physics.deck.id, { front: "What is F?", back: "m × a" });
    if (!kept.ok) throw new Error("setup failed");

    expect(await deleteDeck(repo, biology.deck.id)).toEqual({ ok: true });

    expect(await getDeckWithCards(repo, biology.deck.id)).toBeNull();
    expect((await repo.listCardBoxes()).filter((c) => c.deckId === biology.deck.id)).toEqual([]);
    expect((await listDecks(repo)).map((d) => d.name)).toEqual(["Physics"]);
    expect(await getDeckWithCards(repo, physics.deck.id)).toEqual({ deck: physics.deck, cards: [kept.card] });
  });
});

describe("deleteDeck: unknown deck", () => {
  it.each(["deck-999", "not-a-uuid", ""])("T8: rejects %j and deletes nothing", async (badId) => {
    const repo = createInMemoryRepository();
    const biology = await createDeck(repo, "Biology");
    if (!biology.ok) throw new Error("setup failed");
    await addCard(repo, biology.deck.id, { front: "What is ATP?", back: "Energy currency" });

    expect(await deleteDeck(repo, badId)).toEqual({ ok: false, reason: "deck-not-found" });

    expect((await listDecks(repo)).map((d) => d.name)).toEqual(["Biology"]);
    expect(await repo.listCardBoxes()).toHaveLength(1);
  });
});

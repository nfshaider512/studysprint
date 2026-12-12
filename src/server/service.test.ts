import { describe, expect, it } from "vitest";
import { createInMemoryRepository } from "./in-memory-repository";
import { createDeck, listDecks } from "./service";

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

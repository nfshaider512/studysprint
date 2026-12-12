import { describe, expect, it } from "vitest";
import { sortForStudy } from "./study";

const card = (id: string, box: number, createdAt: string) => ({ id, box, createdAt });

describe("sortForStudy", () => {
  it("T4: puts the Box 1 card before the Box 2 and Box 3 cards", () => {
    const cards = [
      card("in-box-3", 3, "2026-01-01T00:00:00Z"),
      card("in-box-2", 2, "2026-01-02T00:00:00Z"),
      card("in-box-1", 1, "2026-01-03T00:00:00Z"),
    ];

    expect(sortForStudy(cards).map((c) => c.id)).toEqual(["in-box-1", "in-box-2", "in-box-3"]);
  });
});

describe("sortForStudy: ties within a box", () => {
  it("orders Boxes 3, 1, 2, 1 as 1, 1, 2, 3 with the older Box 1 card first", () => {
    const cards = [
      card("box-3", 3, "2026-01-01T00:00:00Z"),
      card("box-1-newer", 1, "2026-01-05T00:00:00Z"),
      card("box-2", 2, "2026-01-02T00:00:00Z"),
      card("box-1-older", 1, "2026-01-03T00:00:00Z"),
    ];

    expect(sortForStudy(cards).map((c) => c.id)).toEqual([
      "box-1-older",
      "box-1-newer",
      "box-2",
      "box-3",
    ]);
  });

  it("does not change the array it was given", () => {
    const cards = [card("b", 2, "2026-01-01T00:00:00Z"), card("a", 1, "2026-01-02T00:00:00Z")];
    sortForStudy(cards);
    expect(cards.map((c) => c.id)).toEqual(["b", "a"]);
  });
});

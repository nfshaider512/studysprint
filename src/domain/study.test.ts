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

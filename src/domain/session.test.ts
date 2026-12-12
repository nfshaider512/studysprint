import { describe, expect, it } from "vitest";
import { currentCard, position, startStudySession } from "./session";

const cards = [
  { id: "a", front: "Q1", back: "A1" },
  { id: "b", front: "Q2", back: "A2" },
  { id: "c", front: "Q3", back: "A3" },
];

describe("study session: start", () => {
  it("starts on card 1 of N with only the front showing", () => {
    const session = startStudySession(cards);

    expect(currentCard(session)).toEqual(cards[0]);
    expect(position(session)).toEqual({ current: 1, total: 3 });
    expect(session.revealed).toBe(false);
  });
});

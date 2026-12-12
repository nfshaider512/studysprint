import { describe, expect, it } from "vitest";
import { advance, currentCard, position, reveal, startStudySession } from "./session";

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

describe("study session: reveal, then move on", () => {
  it("reveals the back of the current card", () => {
    const session = reveal(startStudySession(cards));

    expect(session.revealed).toBe(true);
    expect(currentCard(session)).toEqual(cards[0]);
  });

  it("does not move on before the answer is revealed", () => {
    const session = startStudySession(cards);

    expect(advance(session)).toEqual(session);
  });

  it("after an answer, shows the next card front-only and never goes back", () => {
    const afterFirst = advance(reveal(startStudySession(cards)));

    expect(currentCard(afterFirst)).toEqual(cards[1]);
    expect(position(afterFirst)).toEqual({ current: 2, total: 3 });
    expect(afterFirst.revealed).toBe(false);

    const afterSecond = advance(reveal(afterFirst));
    expect(currentCard(afterSecond)).toEqual(cards[2]);
  });
});

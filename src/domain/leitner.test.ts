import { describe, expect, it } from "vitest";
import { nextBox } from "./leitner";

describe("nextBox: Got it (correct)", () => {
  it("T1: moves a Box 2 card to Box 3", () => {
    expect(nextBox(2, "correct")).toBe(3);
  });

  it.each([
    [1, 2],
    [3, 4],
    [4, 5],
  ])("moves a Box %i card up to Box %i", (box, expected) => {
    expect(nextBox(box, "correct")).toBe(expected);
  });
});

describe("nextBox: Box 5 is the top", () => {
  it("T2: keeps a Box 5 card in Box 5 when answered correct", () => {
    expect(nextBox(5, "correct")).toBe(5);
  });
});

describe("nextBox: Missed it (incorrect)", () => {
  it("T3: resets a Box 4 card to Box 1", () => {
    expect(nextBox(4, "incorrect")).toBe(1);
  });

  it.each([1, 2, 3, 4, 5])("resets a Box %i card to Box 1", (box) => {
    expect(nextBox(box, "incorrect")).toBe(1);
  });
});

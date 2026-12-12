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

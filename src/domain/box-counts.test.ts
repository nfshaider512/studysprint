import { describe, expect, it } from "vitest";
import { countByBox } from "./box-counts";

describe("countByBox", () => {
  it("T9: counts cards in Boxes 1, 1, 3, 5 as 2, 0, 1, 0, 1", () => {
    expect(countByBox([1, 1, 3, 5])).toEqual({ 1: 2, 2: 0, 3: 1, 4: 0, 5: 1 });
  });

  it("T10: gives 0 in every box when there are no cards", () => {
    expect(countByBox([])).toEqual({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
  });
});

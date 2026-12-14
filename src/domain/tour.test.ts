import { describe, expect, it } from "vitest";
import { back, next, startTour } from "./tour";

describe("tour state", () => {
  it("starts at step 1 and moves one step at a time without going before step 1", () => {
    const start = startTour();
    expect(start).toEqual({ step: 1, open: true });
    expect(back(start)).toEqual({ step: 1, open: true });
    const second = next(start);
    expect(second).toEqual({ step: 2, open: true });
    expect(back(second)).toEqual({ step: 1, open: true });
  });
});

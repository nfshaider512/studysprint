import { describe, expect, it } from "vitest";
import { back, next, skip, startTour } from "./tour";

describe("tour state", () => {
  it("starts at step 1 and moves one step at a time without going before step 1", () => {
    const start = startTour();
    expect(start).toEqual({ step: 1, open: true });
    expect(back(start)).toEqual({ step: 1, open: true });
    const second = next(start);
    expect(second).toEqual({ step: 2, open: true });
    expect(back(second)).toEqual({ step: 1, open: true });
  });

  it("finishes when Next is pressed on step 4", () => {
    const fourth = next(next(next(startTour())));
    expect(fourth).toEqual({ step: 4, open: true });
    expect(next(fourth).open).toBe(false);
  });

  it("closes when skipped, from any step", () => {
    expect(skip(startTour()).open).toBe(false);
    expect(skip(next(next(startTour()))).open).toBe(false);
  });
});

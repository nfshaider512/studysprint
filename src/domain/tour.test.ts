import { describe, expect, it } from "vitest";
import { TOUR_STEPS, back, next, skip, startTour } from "./tour";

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

describe("tour steps", () => {
  it("has four steps in the order the student uses the app", () => {
    expect(TOUR_STEPS.map((s) => s.title)).toEqual([
      "Create a deck",
      "Add cards",
      "How the boxes work",
      "Study a deck",
    ]);
  });

  it("says each card has a question on the front and the answer on the back", () => {
    const text = TOUR_STEPS[1].body.join(" ");
    expect(text).toMatch(/question on the front/);
    expect(text).toMatch(/answer on the back/);
  });

  it("states the box rules L3, L4 and L5", () => {
    const text = TOUR_STEPS[2].body.join(" ");
    expect(text).toMatch(/Got it moves a card up one box, stopping at Box 5/);
    expect(text).toMatch(/Missed it sends it back to Box 1/);
    expect(text).toMatch(/lowest box first/);
  });
});

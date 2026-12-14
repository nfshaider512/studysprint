import { expect, it } from "vitest";

// Deliberately failing (ticket 06, AC44): proves the GitHub Actions run fails
// on a broken test. Reverted in the next commit.
it("fails on purpose to check that CI catches a failing test", () => {
  expect(1 + 1).toBe(3);
});

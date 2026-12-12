import { describe, expect, it } from "vitest";
import { validateCard } from "./card";

describe("validateCard", () => {
  it("trims spaces from both ends of the front and back", () => {
    expect(validateCard({ front: "  What is ATP?  ", back: "\tEnergy currency \n" })).toEqual({
      ok: true,
      value: { front: "What is ATP?", back: "Energy currency" },
    });
  });
});

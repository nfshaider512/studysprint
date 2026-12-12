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

describe("validateCard: front is required", () => {
  it("T5: rejects a card with an empty front", () => {
    expect(validateCard({ front: "", back: "Energy currency" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a whitespace-only front", () => {
    expect(validateCard({ front: "   ", back: "Energy currency" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });
});

describe("validateCard: back is required", () => {
  it.each(["", "  \n "])("rejects back %j", (back) => {
    expect(validateCard({ front: "What is ATP?", back })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("reports front and back errors together", () => {
    expect(validateCard({ front: " ", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });
});

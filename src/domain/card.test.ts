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

describe("validateCard: 200-character limit", () => {
  it("accepts a front and back of exactly 200 characters", () => {
    const text = "a".repeat(200);
    expect(validateCard({ front: text, back: text })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "a".repeat(201), back: "ok" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("counts each emoji as one character", () => {
    expect(validateCard({ front: "😀".repeat(200), back: "ok" }).ok).toBe(true);
    expect(validateCard({ front: "😀".repeat(201), back: "ok" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });
});

describe("validateCard: back length", () => {
  it("T6: rejects a card with a 201-character back", () => {
    expect(validateCard({ front: "What is ATP?", back: "a".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });
});

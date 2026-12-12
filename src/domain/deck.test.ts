import { describe, expect, it } from "vitest";
import { validateDeckName } from "./deck";

describe("validateDeckName", () => {
  it("trims spaces from both ends of the name", () => {
    expect(validateDeckName("  Biology  ")).toEqual({ ok: true, value: "Biology" });
  });
});

describe("validateDeckName: required", () => {
  it.each(["", "   ", "\t\n "])("rejects %j as missing", (input) => {
    expect(validateDeckName(input)).toEqual({ ok: false, error: "Deck name is required" });
  });
});

describe("validateDeckName: 80-character limit", () => {
  const tooLong = { ok: false, error: "Deck name must be 80 characters or fewer" };

  it("accepts a name of exactly 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("rejects a name of 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual(tooLong);
  });

  it("measures length after trimming", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(`   ${name}   `)).toEqual({ ok: true, value: name });
  });

  it("counts each emoji as one character, like PostgreSQL char_length", () => {
    expect(validateDeckName("😀".repeat(80))).toEqual({ ok: true, value: "😀".repeat(80) });
    expect(validateDeckName("😀".repeat(81))).toEqual(tooLong);
  });
});

import { describe, expect, it } from "vitest";
import { saveAnswer } from "./save-answer";

describe("saveAnswer: the save reaches the server", () => {
  it("returns the server's result when the answer is saved", async () => {
    expect(await saveAnswer(async () => ({ ok: true }))).toEqual({ ok: true });
  });

  it("returns the server's error unchanged when the server rejects the answer", async () => {
    const rejected = { ok: false as const, error: "This card no longer exists." };
    expect(await saveAnswer(async () => rejected)).toEqual(rejected);
  });
});

describe("saveAnswer: the save never reaches the server", () => {
  it("FR6: turns a dropped connection into the retry message instead of throwing", async () => {
    const result = await saveAnswer(async () => {
      throw new TypeError("Failed to fetch");
    });
    expect(result).toEqual({ ok: false, error: "Could not save your answer. Please try again." });
  });
});

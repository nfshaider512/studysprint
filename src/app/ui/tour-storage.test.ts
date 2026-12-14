import { describe, expect, it } from "vitest";
import { markTourDone, shouldAutoOpen } from "./tour-storage";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

describe("tour storage", () => {
  it("opens the tour on a first visit, and not once it has been marked done", () => {
    const storage = memoryStorage();
    expect(shouldAutoOpen(storage)).toBe(true);
    markTourDone(storage);
    expect(storage.data["studysprint.tour"]).toBe("done");
    expect(shouldAutoOpen(storage)).toBe(false);
  });

  it("still shows the tour, and doesn't throw, when storage is unavailable", () => {
    const broken = {
      getItem: (): string | null => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    expect(shouldAutoOpen(broken)).toBe(true);
    expect(() => markTourDone(broken)).not.toThrow();
    expect(shouldAutoOpen(undefined)).toBe(true);
  });
});

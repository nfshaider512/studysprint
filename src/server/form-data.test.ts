import { describe, expect, it } from "vitest";
import { readTextField } from "./form-data";

describe("readTextField", () => {
  it("returns the submitted text as-is", () => {
    const form = new FormData();
    form.set("front", "  What is ATP?  ");
    expect(readTextField(form, "front")).toBe("  What is ATP?  ");
  });

  it("returns an empty string when the field is missing", () => {
    expect(readTextField(new FormData(), "front")).toBe("");
  });

  it("returns an empty string for a file, so it fails validation instead of becoming \"[object File]\"", () => {
    const form = new FormData();
    form.set("front", new File(["not text"], "upload.txt"));
    expect(readTextField(form, "front")).toBe("");
  });
});

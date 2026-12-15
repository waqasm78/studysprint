import { describe, expect, it } from "vitest";
import { validateDeckInput } from "../../src/lib/domain/deck";

describe("validateDeckInput", () => {
  it("returns a valid name trimmed", () => {
    expect(validateDeckInput("  Spanish verbs  ")).toEqual({
      ok: true,
      value: { name: "Spanish verbs" },
    });
  });

  it.each(["", "   ", "\t\n "])("rejects an empty or whitespace-only name (%j)", (name) => {
    expect(validateDeckInput(name)).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("rejects a name longer than 80 characters after trimming", () => {
    expect(validateDeckInput("a".repeat(81))).toEqual({
      ok: false,
      errors: { name: "Name must be 80 characters or fewer" },
    });
  });

  it("accepts a name of exactly 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckInput(name)).toEqual({ ok: true, value: { name } });
  });

  it("measures length after trimming, so padded 80 characters is valid", () => {
    const name = "a".repeat(80);
    expect(validateDeckInput(`   ${name}   `)).toEqual({
      ok: true,
      value: { name },
    });
  });
});

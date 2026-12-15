import { describe, expect, it } from "vitest";
import { validateCardInput } from "../../src/lib/domain/card";

describe("validateCardInput", () => {
  it("returns a valid front and back trimmed", () => {
    expect(validateCardInput("  hola  ", "\thello\n")).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it.each(["", "   ", "\t\n "])("rejects an empty or whitespace-only front (%j)", (front) => {
    expect(validateCardInput(front, "hello")).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it.each(["", "   ", "\t\n "])("rejects an empty or whitespace-only back (%j)", (back) => {
    expect(validateCardInput("hola", back)).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("returns both errors when front and back are both empty", () => {
    expect(validateCardInput(" ", "")).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("rejects a front longer than 200 characters after trimming", () => {
    expect(validateCardInput("a".repeat(201), "hello")).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a back longer than 200 characters after trimming", () => {
    expect(validateCardInput("hola", "b".repeat(201))).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("returns both length errors together", () => {
    expect(validateCardInput("a".repeat(201), "b".repeat(201))).toEqual({
      ok: false,
      errors: {
        front: "Front must be 200 characters or fewer",
        back: "Back must be 200 characters or fewer",
      },
    });
  });

  it("accepts a front and back of exactly 200 characters", () => {
    const front = "a".repeat(200);
    const back = "b".repeat(200);
    expect(validateCardInput(front, back)).toEqual({
      ok: true,
      value: { front, back },
    });
  });

  it("measures length after trimming, so padded 200 characters is valid", () => {
    const front = "a".repeat(200);
    const back = "b".repeat(200);
    expect(validateCardInput(`  ${front}  `, `\t${back}\n`)).toEqual({
      ok: true,
      value: { front, back },
    });
  });
});

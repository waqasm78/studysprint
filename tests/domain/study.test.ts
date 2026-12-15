import { describe, expect, it } from "vitest";
import { nextBox, orderForStudy, summarise } from "../../src/lib/domain/study";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a correct card from box %i up to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps a correct card in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends a wrong card in box %i back to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

describe("orderForStudy", () => {
  const card = (id: string, box: number, created_at: string) => ({
    id,
    box,
    created_at,
  });

  it("puts lower boxes before higher boxes", () => {
    const cards = [
      card("a", 3, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-02T00:00:00Z"),
      card("c", 5, "2026-01-03T00:00:00Z"),
      card("d", 2, "2026-01-04T00:00:00Z"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["b", "d", "a", "c"]);
  });

  it("given cards in boxes 3, 1, 2, the next card is the box-1 card", () => {
    const cards = [
      card("three", 3, "2026-01-01T00:00:00Z"),
      card("one", 1, "2026-01-02T00:00:00Z"),
      card("two", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(orderForStudy(cards)[0].id).toBe("one");
  });

  it("orders cards in the same box oldest first", () => {
    const cards = [
      card("new", 2, "2026-03-01T00:00:00Z"),
      card("old", 2, "2026-01-01T00:00:00Z"),
      card("mid", 2, "2026-02-01T00:00:00Z"),
      card("low", 1, "2026-04-01T00:00:00Z"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual([
      "low",
      "old",
      "mid",
      "new",
    ]);
  });

  it("does not change the input", () => {
    const cards = [
      card("a", 2, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-02T00:00:00Z"),
    ];
    const copy = structuredClone(cards);
    const result = orderForStudy(cards);
    expect(cards).toEqual(copy);
    expect(result).not.toBe(cards);
  });

  it("orders cards created within the same millisecond by microseconds", () => {
    const cards = [
      card("later", 1, "2026-01-01T00:00:00.123789+00:00"),
      card("earlier", 1, "2026-01-01T00:00:00.123456+00:00"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["earlier", "later"]);
  });

  it("gives an empty array for empty input", () => {
    expect(orderForStudy([])).toEqual([]);
  });
});

describe("summarise", () => {
  it("counts right and wrong answers", () => {
    expect(summarise([true, false, true, true, false])).toEqual({
      right: 3,
      wrong: 2,
    });
  });

  it("counts all-right answers", () => {
    expect(summarise([true, true])).toEqual({ right: 2, wrong: 0 });
  });

  it("counts all-wrong answers", () => {
    expect(summarise([false])).toEqual({ right: 0, wrong: 1 });
  });

  it("gives zero counts when there are no answers", () => {
    expect(summarise([])).toEqual({ right: 0, wrong: 0 });
  });
});

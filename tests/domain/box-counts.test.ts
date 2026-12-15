import { describe, expect, it } from "vitest";
import {
  countByBox,
  countByBoxPerDeck,
  emptyBoxCounts,
} from "../../src/lib/domain/study";

const EMPTY = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

describe("countByBox", () => {
  it("gives zero for every box when there are no cards", () => {
    expect(countByBox([])).toEqual(EMPTY);
  });

  it("counts cards in each box", () => {
    const cards = [{ box: 1 }, { box: 3 }, { box: 1 }, { box: 5 }, { box: 1 }];
    expect(countByBox(cards)).toEqual({ 1: 3, 2: 0, 3: 1, 4: 0, 5: 1 });
  });

  it("always includes all five boxes", () => {
    expect(Object.keys(countByBox([{ box: 2 }]))).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
    ]);
  });

  it("does not change the input", () => {
    const cards = [{ box: 2 }, { box: 4 }];
    const copy = structuredClone(cards);
    countByBox(cards);
    expect(cards).toEqual(copy);
  });

  it("returns a fresh object each time", () => {
    const a = countByBox([]);
    a[1] = 99;
    expect(countByBox([])).toEqual(EMPTY);
  });
});

describe("countByBoxPerDeck", () => {
  it("gives an empty map for no rows", () => {
    expect(countByBoxPerDeck([]).size).toBe(0);
  });

  it("groups box counts by deck", () => {
    const rows = [
      { deck_id: "a", box: 1 },
      { deck_id: "b", box: 2 },
      { deck_id: "a", box: 1 },
      { deck_id: "a", box: 4 },
    ];
    const counts = countByBoxPerDeck(rows);
    expect(counts.get("a")).toEqual({ 1: 2, 2: 0, 3: 0, 4: 1, 5: 0 });
    expect(counts.get("b")).toEqual({ 1: 0, 2: 1, 3: 0, 4: 0, 5: 0 });
  });

  it("leaves out decks with no cards", () => {
    const counts = countByBoxPerDeck([{ deck_id: "a", box: 1 }]);
    expect(counts.has("empty-deck")).toBe(false);
  });
});

describe("emptyBoxCounts", () => {
  it("gives zero for all five boxes", () => {
    expect(emptyBoxCounts()).toEqual(EMPTY);
  });

  it("returns a fresh object each time", () => {
    const a = emptyBoxCounts();
    a[3] = 7;
    expect(emptyBoxCounts()).toEqual(EMPTY);
  });
});

// Pure domain logic for study sessions (Leitner boxes).
// No database, Next.js or React imports.

export const MIN_BOX = 1;
export const MAX_BOX = 5;

export function nextBox(box: number, correct: boolean): number {
  if (!correct) return MIN_BOX;
  return Math.min(box + 1, MAX_BOX);
}

export type StudyCard = { box: number; created_at: string };

function byCreatedAt(a: string, b: string): number {
  // Compare as instants; fall back to the raw strings for sub-millisecond ties.
  const diff = Date.parse(a) - Date.parse(b);
  if (diff !== 0) return diff;
  return a < b ? -1 : a > b ? 1 : 0;
}

export function orderForStudy<T extends StudyCard>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || byCreatedAt(a.created_at, b.created_at),
  );
}

export type Summary = { right: number; wrong: number };

// Each answer is true for "Got it" and false for "Missed it".
export function summarise(answers: readonly boolean[]): Summary {
  const right = answers.filter(Boolean).length;
  return { right, wrong: answers.length - right };
}

export type BoxNumber = 1 | 2 | 3 | 4 | 5;
export type BoxCounts = Record<BoxNumber, number>;
export const BOXES: readonly BoxNumber[] = [1, 2, 3, 4, 5];

// A row from the cards table: which deck a card is in, and its box.
export type DeckCardBox = { deck_id: string; box: number };

function isBox(box: number): box is BoxNumber {
  return (BOXES as readonly number[]).includes(box);
}

// A fresh all-zero count, so callers can change it safely.
export function emptyBoxCounts(): BoxCounts {
  return Object.fromEntries(BOXES.map((box) => [box, 0])) as BoxCounts;
}

// Always returns all five boxes, with 0 for empty ones.
export function countByBox(cards: readonly { box: number }[]): BoxCounts {
  const counts = emptyBoxCounts();
  for (const { box } of cards) {
    if (isBox(box)) counts[box] += 1;
  }
  return counts;
}

// Decks with no cards are absent from the map.
export function countByBoxPerDeck(
  rows: readonly DeckCardBox[],
): Map<string, BoxCounts> {
  const byDeck = new Map<string, DeckCardBox[]>();
  for (const row of rows) {
    const list = byDeck.get(row.deck_id) ?? [];
    list.push(row);
    byDeck.set(row.deck_id, list);
  }
  return new Map(
    [...byDeck].map(([deckId, cards]) => [deckId, countByBox(cards)]),
  );
}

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

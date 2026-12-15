// Pure domain logic for decks. No database, Next.js or React imports.

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

export type DeckInput = { name: string };

export const DECK_NAME_MAX = 80;

export function validateDeckInput(name: string): ValidationResult<DeckInput> {
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return { ok: false, errors: { name: "Name is required" } };
  }
  if (trimmed.length > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Name must be ${DECK_NAME_MAX} characters or fewer` },
    };
  }
  return { ok: true, value: { name: trimmed } };
}

// The "Are you sure?" text shown before a deck and its cards are deleted.
export function deleteDeckPrompt(name: string, cardCount: number): string {
  if (cardCount === 0) return `Delete “${name}”? It has no cards.`;
  const cards = cardCount === 1 ? "1 card" : `${cardCount} cards`;
  return `Delete “${name}” and its ${cards}?`;
}

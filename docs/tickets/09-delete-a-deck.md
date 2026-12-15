# 09: Delete a deck

**What to build:** A learner can delete a deck from its deck page. Clicking "Delete deck" first asks "Are you sure?" inline, saying how many cards will go with it. Confirming deletes the deck and all its cards and returns to the home page. Cancelling changes nothing.

**Blocked by:** [04: Deck page: list and add cards](04-deck-page-list-and-add-cards.md)

**Status:** ready-for-agent

- [x] Tests for `deleteDeckPrompt(name, cardCount)` are written first, in the pure domain module `src/lib/domain/deck.ts`.
  - [x] 0 cards: `Delete “Spanish”? It has no cards.`
  - [x] 1 card: `Delete “Spanish” and its 1 card?`
  - [x] N cards: `Delete “Spanish” and its 12 cards?`
- [x] `db.deleteDeck(id)` deletes the deck; its cards go via the existing `on delete cascade`. An invalid uuid deletes nothing and does not throw.
- [x] The `deleteDeck(deckId)` server action checks the id is a string, deletes the deck, revalidates `/` and redirects to `/`. A deck that is already gone still redirects home.
- [x] Deck page: a "Delete deck" button opens an inline confirm with the prompt, a "Yes, delete" button and a "Cancel" button. No `window.confirm`.
- [x] While deleting, "Yes, delete" is disabled and reads "Deleting…".
- [x] Manual check: Cancel keeps the deck. Confirm returns home without the deck; its deck and study URLs show not-found; home box counts no longer include its cards.
- [x] `npm test`, `npm run lint` and `npm run build` pass.

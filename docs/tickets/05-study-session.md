# 05: Study session

**What to build:** A learner studies a deck. Cards appear lowest box first, each card once. The learner sees the front, clicks "Show answer", then grades themselves with "Got it" or "Missed it". Each answer updates the card's Leitner box straight away. After the last card, a summary shows how many were right and wrong.

**Blocked by:** [04: Deck page: list and add cards](04-deck-page-list-and-add-cards.md)

**Status:** ready-for-agent

Leitner rules (from the PRD, `docs/PRD.md`):
- Boxes run from 1 to 5, and new cards start in box 1.
- Correct moves the card up one box. A card in box 5 stays in box 5.
- Wrong sends the card to box 1.
- Lowest box is shown first. Cards in the same box are ordered by `created_at`, oldest first.
- The order is fixed when the session starts, and each card is shown once.
- There are no due dates.

- [ ] Tests for `nextBox`, `orderForStudy` and `summarise` are written first, in the pure domain module.
- [ ] `nextBox(box, correct)`: correct moves 1→2, 2→3, 3→4, 4→5 and keeps 5 at 5. Wrong moves every box (1–5) to 1.
- [ ] `orderForStudy(cards)`:
  - [ ] Sorts by box ascending, then `created_at` ascending.
  - [ ] Doesn't change the input.
  - [ ] Empty input gives an empty output.
- [ ] `summarise(answers)` returns `{ right, wrong }`, and gives `{ right: 0, wrong: 0 }` when there are no answers.
- [ ] The `recordAnswer(cardId, correct)` server action reads the card's current box from the database, applies `nextBox`, and saves the result. The client never sends a box number.
- [ ] The study page loads and orders the cards on the server. A small client component handles the current card, revealing the answer, and tracking answers.
- [ ] The card shows its front first. "Show answer" reveals the back, then the "Got it" and "Missed it" buttons appear.
- [ ] A progress line shows "Card X of N".
- [ ] The summary shows the right and wrong counts, with "Study again" and "Back to deck" buttons.
- [ ] An empty deck shows a message asking the learner to add cards first.
- [ ] An unknown deck id shows a not-found page.
- [ ] Manual check: after a session, the boxes on the deck page match the Leitner rules.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.

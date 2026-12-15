# 08: Box counts per deck

**What to build:** Show how many cards are in each Leitner box (1–5) for every deck, both on the deck page and on each deck in the home page list, so the learner can see their progress at a glance.

**Blocked by:** [05: Study session](05-study-session.md)

**Status:** ready-for-agent

- [ ] Tests for `countByBox` and `countByBoxPerDeck` are written first, in the pure domain module `src/lib/domain/study.ts`.
- [ ] `countByBox(cards)`:
  - [ ] Always returns all five boxes, with 0 for empty boxes.
  - [ ] An empty deck gives `{ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }`.
  - [ ] Doesn't change the input.
- [ ] `countByBoxPerDeck(rows)` groups `{ deck_id, box }` rows into counts per deck id. Decks with no cards are simply absent.
- [ ] Deck page: a row of five pills ("Box 1 · 3", …) above the card list, computed from the cards already loaded.
- [ ] Home page: each deck in the list shows its five box counts. One extra query (`deck_id, box` for all cards), not one query per deck.
- [ ] The counts are readable by screen readers (not just bare numbers).
- [ ] Manual check: after a study session, the counts on both pages match the boxes on the deck page.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.

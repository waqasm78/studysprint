# 04: Deck page: list and add cards

**What to build:** A learner opens a deck and sees its name and every card's front, back and current box. They can add a card with a front and a back. New cards start in box 1 and appear right away. Invalid input shows errors next to the fields. The page links to Study.

**Blocked by:** [03: Create a deck](03-create-a-deck.md)

**Status:** ready-for-agent

- [ ] Tests for `validateCardInput(front, back)` are written first, in the pure domain module.
- [ ] An empty or only-whitespace front returns `"Front is required"`.
- [ ] An empty or only-whitespace back returns `"Back is required"`.
- [ ] A front longer than 200 characters after trimming returns `"Front must be 200 characters or fewer"`.
- [ ] A back longer than 200 characters after trimming returns `"Back must be 200 characters or fewer"`.
- [ ] Front and back are checked independently, so both errors can be returned together.
- [ ] Valid values are returned trimmed. Exactly 200 characters is valid.
- [ ] Success returns `{ ok: true, value: { front, back } }`. Failure returns `{ ok: false, errors: { front?, back? } }`.
- [ ] The deck page shows the deck name and its cards (front, back, box), or an empty-state message when there are none.
- [ ] An unknown deck id shows a not-found page.
- [ ] The `createCard` server action validates on the server and returns field errors.
- [ ] On success, the action saves the card in box 1 and revalidates the deck page.
- [ ] The form shows errors next to the fields and keeps the typed input when validation fails.
- [ ] A "Study" link goes to `/decks/[id]/study`.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.

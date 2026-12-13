# 03: Create a deck

**What to build:** On the home page, a learner types a deck name and submits the form. The deck is saved and appears in the list right away, linking to its deck page. Invalid names show an error next to the field, and the typed input is kept.

**Blocked by:** [01: Walking skeleton: home page lists decks](01-walking-skeleton.md)

**Status:** ready-for-agent

- [ ] Tests for `validateDeckInput(name)` are written first, in the pure domain module (no database, Next.js or React imports).
- [ ] An empty or only-whitespace name returns the error `"Name is required"`.
- [ ] A name longer than 80 characters after trimming returns the error `"Name must be 80 characters or fewer"`.
- [ ] A valid name is returned trimmed. Exactly 80 characters is valid.
- [ ] Success returns `{ ok: true, value: { name } }`. Failure returns `{ ok: false, errors: { name } }`.
- [ ] The `createDeck` server action validates on the server, even if the browser's form checks are bypassed, and returns field errors to the form.
- [ ] On success, the action saves the deck through the database module and revalidates the home page.
- [ ] The form shows the error next to the name field and keeps the typed input when validation fails.
- [ ] Each deck in the list links to its deck page (`/decks/[id]`).
- [ ] `npm test`, `npm run lint` and `npm run build` pass.

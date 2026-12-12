# Spec: StudySprint MVP

Status: ready-for-agent

## Problem Statement

A learner wants to memorise question/answer pairs (vocabulary, definitions, facts). Paper flashcards and ad-hoc notes don't track which cards they already know and which they keep getting wrong, so study time is wasted re-reviewing easy cards while hard ones get neglected.

## Solution

StudySprint is a tiny web app where anyone can create a deck, add cards to it (front = question, back = answer), and study the deck. Study mode uses Leitner boxes: every card sits in a box from 1 to 5. Answering correctly moves a card up one box; answering wrong sends it back to box 1. A study session shows cards from the lowest box first, so the cards the learner struggles with most come up first. There is no login: all decks are shared by everyone who opens the app.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work with.
2. As a learner, I want to create a deck by giving it a name, so that I can group related cards.
3. As a learner, I want the deck name to be required, so that I don't end up with unnamed decks.
4. As a learner, I want leading and trailing spaces trimmed from the deck name, so that names look tidy.
5. As a learner, I want a clear error if the deck name is longer than 80 characters, so that I know how to fix it.
6. As a learner, I want a newly created deck to appear in the deck list immediately, so that I know it was saved.
7. As a learner, I want to open a deck and see all its cards, so that I can review what's in it.
8. As a learner, I want to see each card's front, back and current box in the deck view, so that I can see my progress.
9. As a learner, I want to add a card with a front and a back, so that I can build up the deck.
10. As a learner, I want an error "Front is required" if I leave the front empty or only spaces, so that I don't save blank cards.
11. As a learner, I want an error "Back is required" if I leave the back empty or only spaces, so that every question has an answer.
12. As a learner, I want a clear error if the front or back is longer than 200 characters, so that cards stay short and readable.
13. As a learner, I want errors to appear next to the form field they belong to, so that I can fix them quickly.
14. As a learner, I want my typed input kept when validation fails, so that I don't have to retype it.
15. As a learner, I want a new card to start in box 1, so that it is studied soon.
16. As a learner, I want a newly added card to appear in the deck's card list immediately, so that I know it was saved.
17. As a learner, I want a "Study" link on the deck page, so that I can start a study session.
18. As a learner, I want a study session to show each card in the deck exactly once, so that a session has a clear end.
19. As a learner, I want cards from lower boxes shown first, so that I focus on the cards I know least.
20. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
21. As a learner, I want to see only the front of a card at first, so that I can try to recall the answer.
22. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
23. As a learner, I want "Got it" and "Missed it" buttons after revealing the answer, so that I can grade myself honestly.
24. As a learner, I want "Got it" to move the card up one box, so that cards I know are shown less urgently.
25. As a learner, I want a card already in box 5 to stay in box 5 when I get it right, so that the box never goes past the top.
26. As a learner, I want "Missed it" to send the card back to box 1, so that I review it again soon.
27. As a learner, I want each answer saved immediately, so that my progress is kept even if I leave mid-session.
28. As a learner, I want the session order to stay fixed once the session starts, so that a card I miss doesn't jump straight back in front of me.
29. As a learner, I want to see a progress indicator such as "Card 3 of 12", so that I know how far through the session I am.
30. As a learner, I want a summary at the end showing how many I got right and wrong, so that I can see how I did.
31. As a learner, I want "Study again" and "Back to deck" buttons on the summary screen, so that I can continue easily.
32. As a learner, I want a friendly message when I try to study an empty deck, so that I know to add cards first.
33. As a learner, I want a "not found" page if I open a deck that doesn't exist, so that I'm not shown a broken page.
34. As a learner, I want the home page to show a message when there are no decks yet, so that I know what to do first.

## Leitner Rules

- Every card has a box, an integer from 1 to 5.
- A new card starts in box 1.
- Correct ("Got it"): the box goes up by one. A card in box 5 stays in box 5.
- Wrong ("Missed it"): the box goes back to 1, whatever it was before.
- Study order: lowest box first. Cards in the same box are ordered by `created_at` ascending (oldest first).
- The order is computed once when the session starts and doesn't change during the session. Each card is shown exactly once per session.
- There are no due dates or time intervals. The box only decides the order.

## Implementation Decisions

- **Data ownership:** one global, shared dataset. There is no login and no ownership column. The README states this as a known limitation.
- **Schema** (Supabase Postgres, two tables, no review history):
  - `decks`: `id`, `name` (text, not null, check: trimmed length 1–80), `created_at`.
  - `cards`: `id`, `deck_id` (references `decks`, `on delete cascade`), `front` (text, not null, check: length 1–200), `back` (text, not null, check: length 1–200), `box` (int, not null, default 1, check 1–5), `created_at`.
  - The database check constraints mirror the server-side validation limits.
  - `on delete cascade` stays in the schema even though delete is out of scope, so delete can be added later without a migration.
  - RLS is enabled on both tables with no policies, so the public key can't read or write anything.
- **Pages** (Next.js App Router):
  - Home: lists decks and has a form to create one.
  - Deck page: lists the deck's cards, has a form to add one, and links to Study.
  - Study page: runs the study session.
- **Domain module** (pure TypeScript, no database, Next.js or React imports). This is the only test seam:
  - `validateDeckInput(name)` returns either `{ ok: true, value: { name } }` (trimmed) or `{ ok: false, errors: { name } }`.
  - `validateCardInput(front, back)` returns either `{ ok: true, value: { front, back } }` (trimmed) or `{ ok: false, errors: { front?, back? } }`. Both fields are checked, so both errors can appear at once.
  - `nextBox(box, correct)` returns the new box according to the Leitner Rules.
  - `orderForStudy(cards)` returns a new array sorted by box ascending, then `created_at` ascending, without changing the input.
  - `summarise(answers)` returns `{ right, wrong }` counts from a list of answer results.
- **Database module:** a single server-only module that creates the Supabase client with `SUPABASE_SECRET_KEY` from `process.env`. Its first line is `import "server-only"` (the `server-only` npm package is approved), so the build fails if a client component ever imports it. It exposes `listDecks`, `getDeck`, `createDeck`, `listCards`, `createCard`, `getCard` and `updateCardBox`.
- **Server actions:** `createDeck`, `createCard` and `recordAnswer`.
  - `createDeck` and `createCard` validate with the domain module, return field errors to the form on failure, and write and revalidate the page on success.
  - `recordAnswer(cardId, correct)` reads the card's current box on the server, computes the new box with `nextBox`, and saves it. The client never sends a box number.
- **Reads** happen in Server Components through the database module. There are no API routes and no Supabase calls from the browser.
- **Study session state:** the study page loads the cards on the server and orders them with `orderForStudy`. A small client component keeps track of the current card index, whether the answer is revealed, and the answers given so far. Each answer calls `recordAnswer`, and the summary is computed with `summarise`.

## Acceptance Criteria

- `validateDeckInput`:
  - Empty or only-whitespace name gives the error `"Name is required"`.
  - A name longer than 80 characters after trimming gives the error `"Name must be 80 characters or fewer"`.
  - A valid name is returned trimmed. Exactly 80 characters is valid.
- `validateCardInput`:
  - Empty or only-whitespace front gives the error `"Front is required"`.
  - Empty or only-whitespace back gives the error `"Back is required"`.
  - A front longer than 200 characters after trimming gives the error `"Front must be 200 characters or fewer"`.
  - A back longer than 200 characters after trimming gives the error `"Back must be 200 characters or fewer"`.
  - Front and back are checked independently, so both errors can be returned together.
  - Valid values are returned trimmed. Exactly 200 characters is valid.
- `nextBox`:
  - Correct moves 1→2, 2→3, 3→4 and 4→5. Box 5 stays 5.
  - Wrong moves any box (1–5) to box 1.
- `orderForStudy`:
  - Lower boxes come before higher boxes.
  - Cards in the same box are ordered by `created_at`, oldest first.
  - The input array is not changed.
  - An empty input gives an empty output.
- `summarise` counts right and wrong answers correctly, including when there are no answers.
- The server actions reject invalid input with the exact messages above, even if the browser's own form checks are bypassed.
- `recordAnswer` saves the box computed by `nextBox` from the box stored in the database.
- The study page shows cards in `orderForStudy` order, each card once, and then shows the summary.
- An empty deck's study page shows a message asking the learner to add cards first.
- An unknown deck id shows a not-found page.
- `npm test`, `npm run lint` and `npm run build` all pass.

## Testing Decisions

- A good test checks behaviour through the public interface (inputs in, outputs out). It doesn't check how the code works inside.
- Only the domain module gets unit tests (Vitest), and the tests are written first. This covers the validators, `nextBox`, `orderForStudy` and `summarise`, with every acceptance criterion above as a test case. Boundary cases (exactly 80 or 200 characters, box 5, whitespace-only input) are required.
- The database module, server actions and UI get no unit tests. They're checked by `npm run build` and a manual click-through: create a deck, add cards, study, and confirm the boxes changed.
- The `server-only` guard is checked once by temporarily importing the database module from a client component and confirming `npm run build` fails.
- There is no prior art in the repo yet. These are the first tests.

## Out of Scope

- Deleting decks or cards (a stretch goal; the schema already supports it).
- Editing cards, renaming decks, resetting progress, search.
- Login, per-user data and ownership.
- Due dates, spaced intervals and a "nothing due today" state.
- Review history, statistics and charts beyond the end-of-session summary.
- Typed answers or answer matching.
- Shuffling.
- AI features and paid APIs.

## Further Notes

- This is a 2-hour assignment, so keep every file under about 200 lines and prefer simple code.
- Secrets come only from `process.env`. `SUPABASE_SECRET_KEY` must never reach client code. Never print or commit `.env` files.
- The `server-only` package is approved. Ask before adding any other npm package.

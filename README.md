# StudySprint

A small flashcard app: create decks of cards and study them with Leitner boxes.

Built with Next.js (App Router, TypeScript), Tailwind, Supabase Postgres and Vitest.

## Known limitation: all data is shared

There is no login. Every deck and card is shared by everyone who opens the app,
and anyone can see and change them.

## Setup

1. `npm install`
2. Create a Supabase project and run `supabase/migrations/0001_init.sql` in its SQL editor.
3. Create a `.env.local` file in the project root (it is gitignored, never commit it)
   with these variables, filled in from your Supabase project:

   ```
   SUPABASE_URL=
   SUPABASE_SECRET_KEY=
   ```

   - `SUPABASE_URL`: the project URL
   - `SUPABASE_SECRET_KEY`: the secret key (server-only, never expose it to the browser)
4. `npm run dev` and open http://localhost:3000

Row Level Security is on for every table with no policies, so only server code using
the secret key can read or write data.

## Commands

| Command         | What it does              |
| --------------- | ------------------------- |
| `npm run dev`   | Start the dev server      |
| `npm test`      | Run the unit tests        |
| `npm run lint`  | Lint the code             |
| `npm run build` | Build for production      |

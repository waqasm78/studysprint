# 01: Walking skeleton: home page lists decks

**What to build:** The app runs locally and the home page shows every deck from Supabase, read on the server. If there are no decks, it shows a message inviting the learner to create the first one. This sets up the project, the database schema and the server-only database access that every later ticket builds on. See the PRD: `docs/PRD.md`.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [x] Next.js app (App Router, TypeScript, Tailwind) created, with Vitest set up and the `npm run dev`, `npm test`, `npm run lint` and `npm run build` scripts working.
- [x] `server-only` package installed (already approved). The database module's first line is `import "server-only"`.
- [x] The database module creates the Supabase client from `process.env` using `SUPABASE_SECRET_KEY`. No secrets are hard-coded, printed or committed.
- [x] SQL migration checked into the repo that creates:
  - [x] `decks(id, name, created_at)`, with `name` not null and a check that its trimmed length is 1–80.
  - [x] `cards(id, deck_id, front, back, box, created_at)`, with `deck_id` referencing `decks` `on delete cascade`, `front` and `back` not null with a length check of 1–200, and `box` int, not null, default 1, check 1–5.
  - [x] RLS enabled on both tables with no policies.
- [x] The home page lists decks by name, read in a Server Component through the database module.
- [x] The home page shows an empty-state message when there are no decks.
- [x] The README lists the environment variable names without values (no separate `.env.example`, by user decision).
- [x] The README says that all data is shared because there is no login.
- [x] Verified once: temporarily importing the database module from a `"use client"` component makes `npm run build` fail. Revert the change afterwards.
- [x] `npm test` (at least one smoke test), `npm run lint` and `npm run build` pass.

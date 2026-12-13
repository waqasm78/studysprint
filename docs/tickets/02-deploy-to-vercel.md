# 02: Deploy to Vercel

**What to build:** The app is live on a public Vercel URL, and the home page shows the deck list from the production Supabase database. Doing this early means deploy problems show up before the feature work is finished.

**Blocked by:** [01: Walking skeleton: home page lists decks](01-walking-skeleton.md)

**Status:** ready-for-agent

- [ ] Vercel project linked to the repo, with environment variables set in Vercel.
- [ ] `SUPABASE_SECRET_KEY` is not exposed to the browser (no `NEXT_PUBLIC_` prefix).
- [ ] The migration from 01 has been applied to the production Supabase database.
- [ ] The live URL loads the home page and shows the deck list or the empty-state message.
- [ ] The README lists the deploy steps and the required environment variable names, without values.

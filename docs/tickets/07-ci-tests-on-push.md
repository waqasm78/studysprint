# 07: Run tests on every push (GitHub Action)

**What to build:** A GitHub Actions workflow that runs `npm test` on every push, so a broken test shows up on GitHub straight away.

**Blocked by:** None

**Status:** ready-for-agent

- [ ] Workflow lives at `.github/workflows/test.yml`.
- [ ] Triggers on every push (all branches).
- [ ] Runs on `ubuntu-latest` with Node 24 via `actions/setup-node`, using the npm cache.
- [ ] Installs with `npm ci`, then runs `npm test`.
- [ ] Needs no secrets: the tests only cover pure domain modules, never Supabase.
- [ ] Manual check: after pushing, the run shows green on GitHub.

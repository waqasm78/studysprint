# 10: Code review fixes for tickets 08–09

**What to build:** Fix the findings from `/mattpocock-skills:code-review` on tickets 08 and 09 (base `a5d12aa`, commits `4a8edcf` and `78bc5cc`). No change in behaviour: this is a tidy-up.

**Blocked by:** [08: Box counts per deck](08-box-counts-per-deck.md), [09: Delete a deck](09-delete-a-deck.md)

**Status:** ready-for-agent

- [x] Shared styles: `dangerButton` and `dangerTextLink` live in `src/app/ui/styles.ts`, built on the shared button base, and `delete-deck-button.tsx` uses them instead of its own copies.
- [x] Domain owns the row shape: `DeckCardBox` (`{ deck_id, box }`) is defined in `src/lib/domain/study.ts` and reused by `db.ts` instead of a separate `CardBox` type.
- [x] One empty value: `emptyBoxCounts()` is exported from the domain (tests first), used by `countByBox` and the home page. The home page's `noCards` variable is gone.
- [x] The "has cards" colour choice is shared by `BoxCountPills` and `BoxCountStrip`.
- [x] Imports in `src/app/decks/[id]/page.tsx` are grouped lib, then ui, then local.
- [x] Tickets 07–09: tick the checkboxes that are verified. Manual checks stay unticked until the learner confirms them.
- [x] No existing test is changed or weakened. `npm test`, `npm run lint` and `npm run build` pass.

Left alone on purpose (see review): paging in `listCardBoxes`, the extra "can't be undone" text and a11y attributes, typing `Card.box` as `BoxNumber`, tests for the delete action (would need a mocked Supabase), and moving tickets out of `docs/tickets/`.

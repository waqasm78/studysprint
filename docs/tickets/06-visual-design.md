# 06: Calm visual design

**What to build:** Give the app a calm study-app look. Warm off-white background, one strong accent colour (deep teal), and a big readable card in the centre of study mode that flips to show the answer, with clear "Got it" / "Missed it" buttons. Every page must work on a phone screen.

**Blocked by:** [05: Study session](05-study-session.md)

**Status:** ready-for-agent

Styling and layout only: no behaviour changes, no schema changes, no new npm packages.

- [ ] Theme: warm off-white background, warm charcoal text, a single teal accent for primary actions, progress and focus rings.
- [ ] Interface text uses Geist; card text uses a readable serif (via `next/font/google`).
- [ ] Study mode shows a big centred card. "Show answer" flips it to the back with a 3D flip; with `prefers-reduced-motion` it fades instead.
- [ ] Only the visible side of the card is exposed to screen readers.
- [ ] After the flip, "Got it" (solid accent) and "Missed it" (outlined neutral) appear as large, equal-width buttons.
- [ ] Progress shows "Card X of N" and a progress bar.
- [ ] The summary, home page, deck page, forms and not-found page match the new style.
- [ ] Every page is usable at 375px wide, with tap targets at least 44px tall.
- [ ] `npm test`, `npm run lint` and `npm run build` all pass.

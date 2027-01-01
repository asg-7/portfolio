# Portfolio QA report

## Automated checks

- `npm run typecheck` — passed.
- `npm test` — passed, 8 tests.
- `npm run build` — passed; generated static route pages and the contact wheel bundle in `dist/`.
- `npm audit --audit-level=high` — passed; 0 vulnerabilities reported.
- `git diff --check` — passed after normalizing generated HTML whitespace.

## Browser checks

- Opened every production route directly at a 320 px viewport. All 14 pages had one H1 and no horizontal overflow.
- Checked the shared navigation and mobile menu at 390 px. The menu opens and closes, and focus returns to the menu trigger.
- Checked the Contact Volvelle at desktop and mobile widths. The center label is fully visible, Escape closes the wheel and returns focus, and the four destinations are available as direct links in the required order: Mail, LinkedIn, Instagram, GitHub.
- Checked the About interaction on mobile: selecting a quality updates its state and accessible label.
- Visually checked the homepage intro and card picker at a 320 px viewport.

## Content and remaining materials

- The certificates route is ready for the user's certificate files. It contains a factual empty state and no invented certificate entries.
- The original upload did not include audio, so the site does not show a nonfunctional music control.
- A manual screen-reader hardware pass and 200% browser zoom review were not available during this run.

## Delivery state

The work is on the local branch `codex/monochrome-portfolio-rebuild`. GitHub Pages is configured to build `dist/` from `main`; this branch has not been pushed and no deployment was started.

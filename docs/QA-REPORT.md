# Portfolio QA report

## Automated checks

- `npm run typecheck` — passed.
- `npm test` — passed, 13 tests after this refinement.
- `npm run build` — passed; generated static route pages and the contact wheel bundle in `dist/`.
- `npm audit --audit-level=high` — passed; 0 vulnerabilities reported.
- `git diff --check` — passed after normalizing generated HTML whitespace.

## Browser checks

- Opened every production route directly at a 320 px viewport. All 14 pages had one H1 and no horizontal overflow.
- Checked the shared navigation and mobile menu at 390 px. The menu opens and closes, and focus returns to the menu trigger.
- Checked the Contact Volvelle at desktop and mobile widths. The center label is fully visible, Escape closes the wheel and returns focus, and the four destinations are available as direct links in the required order: Mail, LinkedIn, Instagram, GitHub.
- Checked all four supplied About frames at desktop and mobile widths. Each checkbox count selects the matching zero, one, two or three quality blueprint; the three-choice state slides in the interactive contact wheel.
- Checked the homepage title on one line at 320 px, and confirmed the page has no horizontal overflow at that width.
- Checked the intro shutter animation, skip button, and picker with no card selected until a visitor clicks one.
- Checked homepage links for Projects, Experience and Connect and the full Volvelle mounting point on Home.
- Checked the short route-specific cross-document View Transitions and reduced-motion overrides.
- Checked the Make It Matter cards entering as Projects, Experience and Connect, then reversing to the phrase on scroll-up.
- Updated the shared Volvelle to open by default on Home and Connect while leaving keyboard focus on the page; outside clicks on Home do not collapse it while visitors use the intro.
- Visually checked the homepage intro and card picker at a 320 px viewport.

## Content and remaining materials

- The certificates route is ready for the user's certificate files. It contains a factual empty state and no invented certificate entries.
- The original upload did not include audio, so the site does not show a nonfunctional music control.
- A manual screen-reader hardware pass and 200% browser zoom review were not available during this run.

## Delivery state

The refinement was pushed to main at 900307. GitHub Pages workflow run [#22](https://github.com/asg-7/portfolio/actions/runs/53176829968) completed successfully.

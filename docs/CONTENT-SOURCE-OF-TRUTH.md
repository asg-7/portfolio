# Repository audit

Audit date: 2027-01-01
Repository: `https://github.com/asg-7/portfolio`
Checkout: `work/portfolio`, branch `main`, HEAD `fa769bc` (`Add radial contact and scroll handoff controls`)
Working tree at audit: clean; `main` tracks `origin/main`.

## Stack and hosting

- Plain static HTML, CSS and browser JavaScript. There is no `package.json`, lockfile, TypeScript config, bundler config or test runner.
- GitHub Pages is configured by `.github/workflows/pages.yml`, which deploys the repository root on pushes to `main` and on manual dispatch.
- Existing public route structure is directory index based. Preserve those paths and add `/resume/` and `/connect/` aliases as required by the new spec; the existing `/contact/` route is an incoming path and should continue to work.
- Existing shared code is `styles.css` and `site.js`; `script.js` is empty.

## Routes found

| Existing path | File | Current status |
|---|---|---|
| `/` | `index.html` | Home, intro, six-card picker and long-form sections combined |
| `/about/` | `about/index.html` | About page and What I Look For |
| `/projects/` | `projects/index.html` | Project index |
| `/projects/pujoatlas/` | `projects/pujoatlas/index.html` | Project detail |
| `/projects/ghosttrail/` | `projects/ghosttrail/index.html` | Project detail |
| `/projects/commitarchaeology/` | `projects/commitarchaeology/index.html` | Project detail; repository spelling is `CommitArchaelogy` |
| `/projects/salary-predictor/` | `projects/salary-predictor/index.html` | Project detail |
| `/projects/predictive-maintenance/` | `projects/predictive-maintenance/index.html` | Project detail |
| `/experience/` | `experience/index.html` | Experience page |
| `/certificates/` | `certificates/index.html` | Contains six unverified placeholder cards |
| `/accomplishments/` | `accomplishments/index.html` | Contains editorial scaffolding and unsupported/profile-placeholder copy |
| `/contact/` | `contact/index.html` | Contact page with radial interaction |

## Assets and content provenance

- `Anubhav_Sengupta_Technical_Resume.pdf` is present and linked from multiple pages.
- `assets/look-for/{zero,two,three}.jpg` are the current checkbox-state reference crops. They need grayscale conversion or replacement with original monochrome artwork; the one-selected state must be intentionally designed.
- No project screenshots, supplied font files, audio files or source logos are present in the repository.
- `data/intro-quote.txt` is a quote slot. No approved quote is in the handoff; leave it empty and omit the quote display until the owner supplies one.
- The supplied experience text is the source for the experience timeline. Dates and claims should be preserved as supplied and not embellished.
- Certificates have no verified entries in the repository or handoff; the production route must omit credential cards.
- The four fixed picker destinations are Projects, Experience, Certificates and Accomplishments. Home/About/Resume/Connect belong in the shared primary navigation, not additional picker cards.
- The Volvelle source is supplied in the handoff and must be integrated with its 11 source modules intact, with only documented integration/theme adaptations.

## Defects verified

- Six cards appear in both the intro picker and the home folder index.
- Existing palette includes warm ivory, gold and olive and violates strict monochrome.
- Existing route navigation is inconsistent; `/experience/` is labeled Resume, while About and Contact do not share the required Home/About/Resume/Connect shell.
- The certificate route contains placeholder slots; the accomplishments route contains editorial notes.
- What I Look For has separate presentations and image-based state handling with a missing one-selection state.
- Borders use small text glyphs, not legible original artwork.
- Motion is mostly local CSS transitions and scroll handling; no coherent route motion, reduced-motion coverage or tested keyboard flow exists.
- The current contact interaction must be replaced with the supplied exact Volvelle source while retaining visible fallback links.
- The GitHub Pages workflow would publish automatically if changes were pushed to `main`; work must remain local on a feature branch.

## Architecture decision

Keep static, direct-loadable directory routes and consolidate styles/behavior in shared CSS and JavaScript. The existing static site already maps to GitHub Pages without a server runtime, and this avoids a framework migration while preserving every established path. Implement stateful animations with the Web Animations and View Transitions APIs where supported, with CSS/DOM fallbacks. The supplied React Volvelle is the exception: it is a complete React component with internal hooks and spring logic. Integrate it as an isolated React island built as static assets, retaining all 11 uploaded modules and avoiding a site-wide framework migration. Document this boundary and test all directory routes in the static build.

## Phase A result

Audit complete. The implementation branch must be created from the audited `main` commit. No visual source was edited during this audit.

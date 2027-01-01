# Anubhav Sengupta — Portfolio

A static, responsive portfolio with direct GitHub Pages routes and a React island for the uploaded beUI Volvelle contact wheel.

## Development

- Node.js 22 or newer
- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm test`
- `npm run build`

The production build is written to `dist/`. It includes all route pages, shared assets, the technical resume PDF and the Volvelle bundle. The directory-index routes work as direct URLs on GitHub Pages.

## Route structure

- `/`
- `/about/`
- `/resume/`
- `/connect/` (the earlier `/contact/` route remains available)
- `/projects/` and its detail routes
- `/experience/`
- `/certificates/`
- `/accomplishments/`

The four entry cards open Projects, Experience, Certificates and Accomplishments. The shared header/footer use Home, About, Resume and Connect.

## Source and licensing

The contact wheel uses the original 11 user-supplied Volvelle modules. The modules retain their source comments and are integrated with a path alias and monochrome CSS tokens. The public beUI component license is included as `LICENSE.beUI`. The React wheel is the only React surface; page content stays static and direct-linkable.

## Content rules

No verified certificate entries or quote text were supplied, so neither is invented. Project details contain only source-backed information. Add a credential only when its title, issuer and date can be verified.

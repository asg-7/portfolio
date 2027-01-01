# Volvelle source and dependency record

- Component source: user-provided `Volvelle-Original-Source-From-Upload.txt` in the Codex portfolio handoff.
- Public reference: https://beui.dev/components/motion/volvelle
- Source library and license: https://github.com/starc007/ui-components ; public library MIT license, copyright Saurabh Chauhan (2026). The license notice is retained in `LICENSE.beUI`.
- Runtime dependencies for the component: React, Motion for React (`motion`), `clsx`, `tailwind-merge`.
- Build dependencies: Vite and its React plugin, TypeScript.
- The wheel's eleven uploaded modules are retained in `src/components/motion/volvelle/`, `src/lib/` and `src/lib/hooks/`. Only the path alias, item configuration, center label and theme integration were adapted. The geometry, wheel spring, pointer math, keyboard flow, resize logic and cleanup remain from the source.
- No paid beUI Pro source, component libraries, remote scripts or paid assets were added.
- Site-wide static-page transitions use CSS/View Transitions; the Volvelle engine alone owns its wheel motion.

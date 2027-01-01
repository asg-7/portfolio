# Motion matrix

| Element/state | Motion | Reduced-motion behavior | Owner |
|---|---|---|---|
| Fresh home intro | calm field → title/shutter → four cards, brief stagger | immediate content availability, short opacity fade | CSS/Web Animations |
| Skip intro | shutter/card shell recedes | immediate | CSS/Web Animations |
| Shutter star/die | restrained axis rotation and neutral highlight while visible | static artwork | CSS |
| Picker hover/focus/press/select | lift, outline and selected card emphasis | outline and immediate selection | CSS |
| Route navigation | outgoing content short fade/translate then incoming reveal | immediate | View Transitions API with CSS fallback |
| Header and mobile menu | active marker glide; panel and link stagger | immediate open/close, focus retained | CSS/Web Animations |
| Project cards | image mask/scale and metadata reveal | static media with focus/press feedback | CSS/IntersectionObserver |
| What I Look For | state composition crossfade/translate for all 8 combinations | immediate state replacement | CSS |
| Volvelle | source spring, radial pointer and keyboard motion | source-provided reduced mode | Uploaded Volvelle engine only |
| Links/buttons | underline, contrast and pressed feedback | immediate feedback | CSS |
| Resume link | native download and pressed feedback; no fake progress | same | native anchor/CSS |
| Scroll reveal | short opacity/translate, content visible if JS absent | no reveal animation | IntersectionObserver/CSS |

No infinite effects except a low-speed shutter motif while visible. Native scrolling stays enabled. Scroll reveals cannot hide content permanently. Route navigation remains real anchors so direct entry, browser history and fallback work.

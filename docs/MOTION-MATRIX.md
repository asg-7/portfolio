# Motion matrix

| Element/state | Motion | Reduced-motion behavior | Owner |
|---|---|---|---|
| Fresh home intro | calm field → title/shutter → four cards, brief stagger | immediate content availability, short opacity fade | CSS/Web Animations |
| Skip intro | shutter/card shell recedes | immediate | CSS/Web Animations |
| Shutter star/die | restrained axis rotation and neutral highlight while visible | static artwork | CSS |
| Picker hover/focus/press/select | lift, outline and selected card emphasis | outline and immediate selection | CSS |
| Route navigation | About sweep, project clip, experience stack, Connect orbit, certificates rise, accomplishments diagonal, Home cover; header/footer remain stable | immediate | cross-document View Transitions API; native navigation fallback |
| Home pathway cards | three responsive cards link to Projects, Experience and Connect; hover/focus lifts the card and moves its arrow | outline/instant state | CSS transitions |
| Header and mobile menu | active marker glide; panel and link stagger | immediate open/close, focus retained | CSS/Web Animations |
| Project cards | image mask/scale and metadata reveal | static media with focus/press feedback | CSS/IntersectionObserver |
| What I Look For | full painting remains present through all eight combinations; checkboxes carry selection state | immediate state replacement | CSS and checkbox interaction |
| Volvelle on Home and Connect | same source spring, radial pointer and keyboard motion on both routes | source-provided reduced mode | Uploaded Volvelle engine only |
| Links/buttons | underline, contrast and pressed feedback | immediate feedback | CSS |
| Resume link | native download and pressed feedback; no fake progress | same | native anchor/CSS |
| Scroll reveal | short opacity/translate, content visible if JS absent | no reveal animation | IntersectionObserver/CSS |

No infinite effects except a low-speed shutter motif while visible. Native scrolling stays enabled. Scroll reveals cannot hide content permanently. Route navigation remains real anchors so direct entry, browser history and fallback work.

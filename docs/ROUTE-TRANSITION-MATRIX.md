# Route transition matrix

| From → to | Choreography | Duration / easing | Reduced motion | Responsible component |
|---|---|---|---|---|
| First home entry | reveal title, shutter artwork, controls, then picker | 160–580ms steps; ease-out | no waiting; content shown | Home entry sequence |
| Shutter → picker | star/die scale away, cards emerge with short stagger | 380–580ms; standard ease | immediate | Entry controller |
| Picker → category | selected card rises and fades; page heading enters | 240–380ms | immediate | picker link + route enhancement |
| Category → detail | shared project image/title continuity where supported | 240–380ms | immediate | View Transitions API |
| Home → About | outgoing content lifts/fades; About sweeps in from the right | 200ms out + 420ms in; cubic-bezier(.2,.75,.25,1) | immediate | cross-document View Transitions API |
| Home/About → Projects | project page opens from a clipped vertical reveal | 200ms out + 480ms in; cubic-bezier(.2,.75,.25,1) | immediate | cross-document View Transitions API |
| Any route → Experience/Resume | incoming page rises as a compact neutral stack | 200ms out + 450ms in; cubic-bezier(.2,.75,.25,1) | immediate | cross-document View Transitions API |
| Any route → Connect | incoming page opens from a centered circular aperture around the wheel | 200ms out + 500ms in; cubic-bezier(.2,.75,.25,1) | immediate | cross-document View Transitions API |
| Any route → Certificates | short upward page reveal | 200ms out + 440ms in; cubic-bezier(.2,.75,.25,1) | immediate | cross-document View Transitions API |
| Any route → Accomplishments | diagonal neutral mask reveal | 200ms out + 480ms in; cubic-bezier(.2,.75,.25,1) | immediate | cross-document View Transitions API |
| Any route → Home | star-cover style top-down reveal; home intro is not restarted | 200ms out + 550ms in; cubic-bezier(.2,.75,.25,1) | immediate | cross-document View Transitions API |
| Header → mobile menu | panel enters, links stagger, focus first link | 180ms panel + 30ms stagger | instant | mobile navigation |
| Menu close | panel exits and focus returns to trigger | 160ms | instant | mobile navigation |
| What I Look For | full painting remains visible; checkbox state and accessible state label update | 220ms | immediate | checkbox interaction |
| Volvelle open/selection/close | original wheel physics and draw sequence | original engine | original reduced behavior | Uploaded Volvelle; no outer animation |

Anchors remain native. Header and footer use stable shared snapshots. No route animation blocks navigation. On browsers without cross-document View Transitions, normal navigation remains immediate and content stays visible. Reduced-motion disables all route snapshot animation. Browser scroll restoration is respected.

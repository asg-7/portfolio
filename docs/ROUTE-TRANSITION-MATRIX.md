# Route transition matrix

| From → to | Choreography | Duration / easing | Reduced motion | Responsible component |
|---|---|---|---|---|
| First home entry | reveal title, shutter artwork, controls, then picker | 160–580ms steps; ease-out | no waiting; content shown | Home entry sequence |
| Shutter → picker | star/die scale away, cards emerge with short stagger | 380–580ms; standard ease | immediate | Entry controller |
| Picker → category | selected card rises and fades; page heading enters | 240–380ms | immediate | picker link + route enhancement |
| Category → detail | shared project image/title continuity where supported | 240–380ms | immediate | View Transitions API |
| Any route → any route | short outgoing/incoming opacity and 12px vertical travel; shell stable | 180–300ms; ease-out | immediate | View Transitions API with CSS fallback |
| Header → mobile menu | panel enters, links stagger, focus first link | 180ms panel + 30ms stagger | instant | mobile navigation |
| Menu close | panel exits and focus returns to trigger | 160ms | instant | mobile navigation |
| What I Look For | art + selected count + labels crossfade together | 220ms | immediate | checkbox interaction |
| Volvelle open/selection/close | original wheel physics and draw sequence | original engine | original reduced behavior | Uploaded Volvelle; no outer animation |

Anchors remain native. No route animation blocks navigation. On `pageshow`/View Transition fallback, content remains visible and browser scroll restoration is respected.

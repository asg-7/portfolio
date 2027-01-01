# Route transition matrix

| From → to | Choreography | Duration / easing | Reduced motion | Responsible component |
|---|---|---|---|---|
| First home entry | reveal title, shutter artwork, controls, then picker | 160–580ms steps; ease-out | no waiting; content shown | Home entry sequence |
| Shutter → picker | star/die scale away, four cards appear with no selected card; selection only follows a visitor click | 380–580ms; standard ease | immediate | Entry controller |
| Picker → category | selected card rises and fades; page heading enters | 240–380ms | immediate | picker link + route enhancement |
| Category → detail | shared project image/title continuity where supported | 240–380ms | immediate | View Transitions API |
| Home → About | quick fade and rightward settle | 120ms out + 260ms in; cubic-bezier(.22,1,.36,1) | immediate | cross-document View Transitions API |
| Home/About → Projects | quick fade and short downward settle | 120ms out + 280ms in; cubic-bezier(.22,1,.36,1) | immediate | cross-document View Transitions API |
| Any route → Experience/Resume | quick fade and short upward settle | 120ms out + 270ms in; cubic-bezier(.22,1,.36,1) | immediate | cross-document View Transitions API |
| Any route → Connect | quick fade and subtle scale settle | 120ms out + 280ms in; cubic-bezier(.22,1,.36,1) | immediate | cross-document View Transitions API |
| Any route → Certificates | quick fade and short downward settle | 120ms out + 260ms in; cubic-bezier(.22,1,.36,1) | immediate | cross-document View Transitions API |
| Any route → Accomplishments | quick fade and leftward settle | 120ms out + 280ms in; cubic-bezier(.22,1,.36,1) | immediate | cross-document View Transitions API |
| Any route → Home | quick fade and short downward settle; home intro is not restarted | 120ms out + 280ms in; cubic-bezier(.22,1,.36,1) | immediate | cross-document View Transitions API |
| Header → mobile menu | panel enters, links stagger, focus first link | 180ms panel + 30ms stagger | instant | mobile navigation |
| Menu close | panel exits and focus returns to trigger | 160ms | instant | mobile navigation |
| What I Look For | supplied zero, one, two and three-selection frames; final state slides down a connect banner | 180ms image fade; 380ms banner settle | immediate | checkbox interaction |
| Make It Matter cards | cards drop into Projects, Experience and Connect; return to Make It Matter as they leave the viewport | 280–380ms | reverses on scroll | IntersectionObserver and CSS transitions |
| Volvelle open/selection/close | original wheel physics and draw sequence | original engine | original reduced behavior | Uploaded Volvelle; no outer animation |

Anchors remain native. Header and footer use stable shared snapshots. No route animation blocks navigation. On browsers without cross-document View Transitions, normal navigation remains immediate and content stays visible. Reduced-motion disables all route snapshot animation. Browser scroll restoration is respected.

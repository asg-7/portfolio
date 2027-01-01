# Reference research

Inspected: 2027-01-01. Sources below were inspected either in the supplied user files or at the linked public page. No third-party visuals, code or assets are copied into the portfolio.

## User-supplied references

### Portfolio reference PDF
- Source: `references/user-upload/portfolio references (1).pdf` (all 8 pages rendered and visually reviewed).
- Page 1 shows a global Home / About / Resume / Contact frame, a profile-led landing page and lower navigation tabs.
- Page 2 requests repeated illustrated side borders. Pages 3–5 show the What I Look For checkbox panel and its all/partial/zero-selected states; the one-selected artwork is blank in the reference and will be designed as a real state.
- Page 6 shows a loader with a quote field; the accompanying note says the owner will supply the quote. Leave it empty.
- Pages 7–8 show a monochrome shutter composition with large star and die, plus invert control. Its compact control treatment informs the new shutter.
- Older orange/red colors and the game-station motif are explicitly superseded in the handoff.

### Picker video
- Source: `references/user-upload/Video-99037.mp4`, 15.113 seconds, 720×1280 portrait. Reviewed at the supplied source and sampled frames across the opening sequence.
- The recording uses oversized centered typography, a dark field, a large playing-card motif and a staged reveal. Translate the pacing and card scale to the four fixed categories in monochrome; do not reproduce its light streaks, color or wording.

### Volvelle video
- Source: `references/user-upload/loom-video-1798700941270.mp4`, 25.195 seconds, 1920×1080. Reviewed at the supplied source and sampled the wheel demonstration.
- The wheel opens from a central control, highlights a radial segment and uses a selected label/value in the hub. This matches the supplied component source; retain the original pointer and keyboard behavior.

## Public references

| Reference | URL inspected | Notes and portfolio interpretation |
|---|---|---|
| Shutter Kif | https://shutterkif-oss.github.io/ | The page could not be opened by the research browser on inspection date. The owner-provided PDF and picker video were reviewed instead. Borrow only the idea of an authored shutter reveal; create original star/die artwork and timing. |
| Lando Norris | https://landonorris.com/ | Live page opened. Observed a high-impact vertical entry prompt, personal hero, large imagery, clear On Track / Off Track content split and branded pacing. Use a strong first frame and distinct sections; do not borrow identity, imagery, colors or sports presentation. The live interaction was not manually exercised in this pass. |
| Siena Film Foundation | https://siena.film/ | Live page opened. Observed film-led work index, concise metadata and case-study structure. Use editorial sequencing and project-specific layout rhythm; do not reuse its film stills, copy or branded interaction. Browser text extraction was available; no accessibility claim is made. |
| Mat Voyce | https://matvoyce.tv/ | Official portfolio located and opened via search. The supplied `matvoyce.com` address currently resolves to unrelated spam-like content and was not treated as canonical. The current official page foregrounds type design, animation, featured work and discipline-specific sections. Use expressive typography as a storytelling tool, with restrained motion and no copied artwork. |
| Uncommon | https://www.uncommon.studio/ | The supplied URL resolves to Uncommon Creative Studio. The page was opened via search result; extracted content presents Editorial, Shop, Live Feed and Info. This is not the studio reference at `uncommon.nl`; no claim is made that they are the same organization. Use chapter-level content pacing only; avoid copying visual identity. |
| Motion for React | https://motion.dev/docs/react | Current official documentation opened. Use Motion as the only general React motion system for the Volvelle island if site-wide React migration proves unnecessary. Native CSS/View Transitions handle static pages. Do not animate the wheel a second time. |
| beUI Volvelle | https://beui.dev/components/motion/volvelle | Direct page rendering was unavailable in the initial pass; the supplied Loom recording and exact uploaded source were inspected. The official About page, repository and terms were later checked: the public library is MIT licensed and requires retaining the copyright/license notice. `LICENSE.beUI` carries it. No Pro source was used. |

## Additional Section 17 source review

Inspected 2027-01-01 at the listed official pages. These were reviewed as implementation references and no source from them was imported:

- **Kobra Systems** — https://kobra.systems/ and https://kobra.systems/terms. The official catalogue marks free and paid material separately; the public terms say only listed Free components are free while other source requires a license. The site uses no Kobra source.
- **Libraries.dev** — https://libraries.dev/. Current product is a prompt-driven library/model catalogue. Its page says React packages are MIT licensed; separate on-device models have commercial-use restrictions, and Pro exposes additional customization. None are used.
- **BoardUI** — https://www.boardui.com/components. Catalogue has base components and explicitly marked Pro blocks, charts and templates. The site uses no BoardUI source or dependency.
- **Kokonut UI** — https://kokonutui.com/docs and https://kokonutui.com/terms. The free component registry is MIT licensed; Pro blocks and templates have separate terms. No Kokonut component is used.
- **Superhero Technologies** — https://superherotech.ai/elements/. This is a commercial site-building platform/library, not an independent React component dependency; the page lists plans starting at $299. It is only a motion/element reference.
- **Design Spells** — https://designspells.com/. This is an inspiration gallery of observed product interactions (361 entries visible on inspection), not a reusable component package. No assets or code are copied.
- **Anime.js** — https://animejs.com/documentation. Official docs cover animation, timelines, scroll, SVG, text, React and cleanup APIs. It was not installed because native CSS/View Transitions plus the supplied Volvelle meet the implementation needs.
- **BYOM Studio** — the supplied phrase remains ambiguous and `https://byom.studio/` did not open; no canonical relevant React source was verified. No BYOM dependency was used.
- **XMP** — no canonical URL or clearly identifiable React/motion source was supplied or resolved. It remains unresolved; no package was installed.

## Source-library policy

No paid or Pro component was imported. Kobra, Libraries.dev, BoardUI, Kokonut UI, Superhero, Design Spells, Anime.js, BYOM Studio and XMP are listed in the master spec as optional references, not runtime requirements. They were not all independently researched or installed. XMP has no canonical URL in the handoff and stays unresolved. BYOM Studio remains ambiguous. The exact Volvelle source is retained separately and will be integrated directly; native CSS/DOM is preferable for the rest of this static portfolio.

## Original visual direction

An authored monochrome archive: black and white anchors, neutral greys for depth, oversized editorial type, fine grid rules, selective halftone texture and calm negative space. The shutter provides the cinematic entry; the card picker provides the first navigation choice. Project pages prioritize evidence and source-backed content. Side artwork will use original geometric/typographic motifs, not scraped symbols or branded characters. Mobile uses a reflowed card grid and simplified borders.

## Trade-offs to test

- Long or continuous animation can disorient visitors; reduced-motion must preserve every state and route.
- Large halftone fields can reduce contrast and add paint cost; keep texture decorative, static, low-resolution and outside body copy.
- Route transitions must not interfere with browser history or direct links; retain ordinary anchors and use View Transitions only as progressive enhancement.
- The contact wheel's pointer physics must remain owned by its supplied engine. Test touch targets on narrow phones and keep the visible text links below it.

# design/

Production art for THE MARDEL CORRIDOR. Phase 2 output. The app (Phase 4) copies what it needs from here into `public/` or imports it as inline SVG.

Open `preview.html` in a browser to walk the quiet corridor: the intro, all eight doors on one baseline with a horizontal pan, the numbered index, the pixel clock and the MORE TO COME door.

## doors/

| File | What it is |
|---|---|
| `door-webdev.svg` | Web Developer |
| `door-engineer.svg` | Engineer |
| `door-industrial.svg` | Industrial Designer |
| `door-story.svg` | Story of Me (center, larger) |
| `door-fashion.svg` | Fashion Designer |
| `door-graphic.svg` | Graphic Designer (Tre's own revision) |
| `door-photographer.svg` | Photographer |
| `door-cinematography.svg` | Cinematography |
| `door-story-sketch.svg` | The pencil version of the Story door that the intro draws on the paper |

All doors share one artboard: `viewBox="0 0 1125 2436"`, no fixed width or height, so they scale to any size.

### Conventions

- **Every id is prefixed with the door's key** (`engineer-main-panel`, `story-arched-window`), so all eight doors can sit inline on one page without clashing.
- **Graphic family (Dec 14, round 2):** Web Developer and Graphic are LOCKED; the other six follow them. Each door defines `[door]-raised` (the Graphic door's offset 7/7, blur 5 shadow plus a 1 px top-left rim) and `[door]-inset` (one tight inner shadow); Industrial adds `-lift` for the acetate sheets. Flat fills only, no chrome gradients.
- **Insider details:** Engineer = Faith Surfer power-supply schematic on a recessed screen (`data-anim="pulse"` on the live node) + gear window; Industrial = backlit light table with acetate CAD sheets of the matchstick mic holder; Fashion = woven LOT 04 label + pinned fitting card with a red-marker note + selvedge edge; Photographer = recessed contact strip with a grease-pencil select; Cinematography = View-Master-style reel cut into the slab + one perforated edge; Story = HELLO NOTE-style card.
- **Texture slots:** each door ends with `<g data-part="texture" clip-path="url(#[door]-silhouette)">` holding two empty `<image>`s, `data-slot="material"` (multiply) and `data-slot="wear"` (screen), sized to the full artboard. Code sets `href` from `data-src` (`textures/[door]-material.webp`, `textures/[door]-wear.webp`) once Tre's 2250 x 4872 layers exist.
- **Story label:** the STORY NOTE card holds a placeholder rect `#story-handwriting`. It is replaced by Tre's scanned marker handwriting ("my story"), never a font.
- **Named parts** carry `data-part` so code can find them without knowing ids: `door-slab`, `header-band`, `header-top`, `header-plaque`, `main-panel`, `push-bar`, `knob-plate`, and on the Story door `arched-window`, `quote-plaque`, `lower-panel`. The Web Developer and Graphic doors come from Illustrator and are not split into parts yet.
- **Animation hooks** use `data-anim`. The Engineer gears are `data-anim="spin"` and `data-anim="spin-reverse"` with their own `transform-origin`, so rotating them needs only a CSS transform.
- **Text** stays live (`class="door-text"`) and its `font-family` reads the `next/font` CSS variables first (`--font-fraunces`, `--font-share-tech-mono`, `--font-archivo`), falling back to the font name.
- **Pencil drawing:** every line in `door-story-sketch.svg` has `pathLength="1"` and a `data-draw-order` number. To draw it, set `stroke-dasharray: 1` and animate `stroke-dashoffset` from `1` to `0` in that order (tie it to scroll with GSAP ScrollTrigger).
- **Content credentials:** the concept doors carry a C2PA manifest in `<metadata>`. Keep it.
- **Texture** comes later from Tre (Photoshop): a separate PNG layer per door at 2250 x 4872, with blend mode and opacity noted. Do not bake texture into these SVGs.

## intro/

- `paper.svg`: the lined sheet for the intro (1600 x 1000). The three door-shaped holes are cut with a mask, so whatever sits behind the paper shows through them. "“PORTFOLIO”" is live text in Archivo Expanded 800. Parts: `sheet`, `rules`, `margin`, `tooth` (paper grain), `title`, `hole`.

## vault/

The background of the wall: doors you haven't opened yet, plus things Tre loves.

- `ghost-doors.svg`: three plain door shapes (`ghost-door-plain`, `ghost-door-arched`, `ghost-door-window`) and a `ghost-rail`, as `<symbol>`s. Fill follows `currentColor`, so code tints and fades each one. Each door hangs from a hanger at its top center. Ghost doors are never labeled.
- Artifacts are off the wall (Dec 14, round 2). They become a "Things I love" catalog page with Tre's real photos: Eames lounge chair, Rams-style radio, work boot, denim jacket, five-panel cap, round glasses, View-Master, film camera, turntable, silver ring, sewing machine, VHS tape, toy race car, popcorn bucket and three buildings. The ghost-door symbols are kept for later but are not on the wall.
- `coming-soon-tape.svg`: two strips of caution tape reading COMING SOON, on the door artboard (1125 x 2436). Lay it over any real room that isn't ready yet; the door underneath gets pixelated in code.

## cursors/

32 x 32 SVG cursors. Each has `data-hotspot` with the click point: `pen-nib` (Graphic, 2 2), `crosshair` (Engineer, 16 16), `pencil` (Story and the intro, 2 30), `viewfinder` (Photographer and Cinematography, 16 16). Use as `cursor: url(pencil.svg) 2 30, auto`.

### Rebuilding

The Web Developer and Graphic files were cleaned from Tre's Illustrator exports; the other six were rebuilt by script on Dec 14. All are optimized with SVGO 4 (ids, metadata, titles, shapes and groups kept). If a door changes, re-export from Illustrator and run SVGO with `cleanupIds`, `removeMetadata`, `removeTitle`, `convertShapeToPath`, `mergePaths` and `collapseGroups` turned off.

# design/

Production art for THE MARDEL CORRIDOR. Phase 2 output. The app (Phase 4) copies what it needs from here into `public/` or imports it as inline SVG.

Open `preview.html` in a browser to see every door on the wall and the Story door sketch drawing itself.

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
- **Named parts** carry `data-part` so code can find them without knowing ids: `door-slab`, `header-band`, `header-top`, `header-plaque`, `main-panel`, `push-bar`, `knob-plate`, and on the Story door `arched-window`, `quote-plaque`, `lower-panel`. The Web Developer and Graphic doors come from Illustrator and are not split into parts yet.
- **Animation hooks** use `data-anim`. The Engineer gears are `data-anim="spin"` and `data-anim="spin-reverse"` with their own `transform-origin`, so rotating them needs only a CSS transform.
- **Text** stays live (`class="door-text"`) and its `font-family` reads the `next/font` CSS variables first (`--font-fraunces`, `--font-share-tech-mono`, `--font-archivo`), falling back to the font name.
- **Pencil drawing:** every line in `door-story-sketch.svg` has `pathLength="1"` and a `data-draw-order` number. To draw it, set `stroke-dasharray: 1` and animate `stroke-dashoffset` from `1` to `0` in that order (tie it to scroll with GSAP ScrollTrigger).
- **Content credentials:** the concept doors carry a C2PA manifest in `<metadata>`. Keep it.
- **Texture** comes later from Tre (Photoshop): a separate PNG layer per door at 2250 x 4872, with blend mode and opacity noted. Do not bake texture into these SVGs.

### Rebuilding

The files were cleaned from the approved concepts and optimized with SVGO 4 (ids, metadata, titles, shapes and groups kept). If a door changes, re-export from Illustrator and run SVGO with `cleanupIds`, `removeMetadata`, `removeTitle`, `convertShapeToPath`, `mergePaths` and `collapseGroups` turned off.

# Inspiration audit: the sites Tre loves

*Phase 1, December 14, 2026. Built from Tre's two lists ("Websites I love" and the "Websites I Love and why" PDF) and a live look at each site with Firecrawl (screenshots and the code each site loads). Draft for Tre's review; nothing here is final until Tre signs off.*

## The short version

Across 11 sites, Tre keeps naming the same seven things. These become the site's design rules:

1. **Negative space.** Named on 8 of 11 sites. One idea per screen, big type with room to breathe.
2. **Motion that reveals, not motion for show.** Masks that grow from small to big, loaders that preview the work, transitions between pages instead of hard cuts.
3. **Interfaces people already know.** Mac windows, file folders, a browser. Visitors know how to use it before they're told.
4. **Texture and depth.** Grain, filters, paper, layered posters. "I want a website that has depth and doesn't feel flat."
5. **Time is alive.** A live clock in the corner.
6. **Work in progress is shown honestly.** A pixelated filter over things not released yet.
7. **The why behind the work.** Not only what was made, but why, told with transparency.

All seven already fit the plan (doors, View-Master, horizontal scroll, paper crumple). Nothing here needs a new direction.

---

## Site by site

| Site | What Tre loves | How it's built (what we saw) | Where it goes in our site |
|---|---|---|---|
| **enso.readymag.com/eames** (Tre's favorite) | Simplicity, negative space, masks revealing text and images small to big, horizontal and vertical moves | Built in Readymag (no-code). Black screen, two white line portraits, a lone "&". | Room intros: clip-path mask reveals with GSAP ScrollTrigger on our horizontal track. The Story room especially. |
| **readymag.com** | The system and examples behind unique sites | Homepage blocked our scraper (451, legal block). Tre's note points to the Eames example above, so nothing is lost. | Reference only. |
| **mosbyfiles.com** | Speed, never leaves the page, files open like a real folder sliding out of a cabinet while the others stay put, pop-outs | Nuxt + Storyblok on Vercel, by Tubik Studio. Colored folder tabs stacked like a filing cabinet. | Project detail views open in place (overlay, no page load). Fits the Industrial and Engineer rooms: a project slides out like a file. |
| **cam-hicks.com** | Loader that flips through his work like a catalog, magazine layout, landscape for video vs portrait for photos, GIFs for speed | Next.js + Storyblok. Big bold name, row of mixed-ratio thumbnails. A fellow Virginian storyteller. | Our loader: a quick flip through Tre's work before the paper appears. Landscape tiles for Cinematography, portrait for Photography. We use short WebM loops instead of GIFs (smaller, sharper). |
| **canary---yellow.com** | Negative space, bold easy fonts, live time-zone clock, big text over background graphics, unique footer | Shopify theme with custom scripts named `crt-effect`, `pixelate-filter`, `foil-stamp`, `cursor-badge`, `invert-overlay`. Font: Simon Mono. | Live clock in IBM Plex Mono in the corner of the wall. A unique footer per room. The pixelate effect (see Public Domain). |
| **public---domain.com** | Mac windows everyone understands, big clock top left, browsing files through a file tree, horizontal shoe ticker, a pixelated filter over unreleased pieces | Nuxt. Draggable black Mac windows, desktop folder icons, a file list, a big digital clock. | Web Developer's mini browser (already planned). A horizontal ticker on the wall. **A "WIP" state for every room: unreleased pieces show pixelated**, so people can see what's coming. |
| **virgilabloh.com/codes** | Text scrolling up and down, hover fills in one color, wheatpaste-poster scroll like New York streets, gradients, texture moving under the type | Next.js on Vercel, same stack as ours. Giant blue type over dense poster lists. | Hover color fills on lists. A wheatpaste "poster goes up" transition is a strong fit for the Graphic room. Animated grain under type everywhere. |
| **virgilabloh.com** | Custom pointer, blue schematic layout, sections that animate in and out, snappy motion, grain | Next.js on Vercel. Deep blue, technical grid labels. | Custom cursor per room (a pen nib in Graphic, crosshair in Engineer). Snappy, short eases. Site-wide grain layer. |
| **post-modern.virgilabloh.com** | Color, windows, a spinning 3D logo, diagrams (flat world map with circles), the why behind his work, "a really cool PowerPoint" | Plain HTML and CSS. Red and black, retro windows, pie chart, dense columns. | The Story room's structure: chapters, simple diagrams, the why. We take the honesty, not the density (it's busier than Tre's "just right"). |
| **cipher.tv** | Negative space, loaders and transitions, a spinning oval of video GIFs, hover text that decodes like a cipher | Nuxt + Prismic. Fonts ABC Arizona and ABC Favorit. Black screen, ring of images. | Text-scramble reveal on door names and project titles (IBM Plex Mono is perfect for it). An orbit layout is a candidate for the Photographer disc picker. |
| **getty.edu/tracingart** | Negative space, art floating in the background as you scroll, more info appearing as you go | Nuxt. Serif headline centered, objects drifting at the edges. | Tre's mobile idea: on phones, doors fly past horizontally as you scroll (the Monsters, Inc. door-vault feeling) and you tap the one you want. |

---

## What this adds to the spec

- **Global layers:** grain overlay, custom cursor, live clock, scramble text, mask reveals, per-room footer.
- **States:** every work item can be `released` or `in progress` (pixelated, with a short note).
- **Loader:** catalog flip of real work, under 2 seconds, skipped on return visits.
- **Mobile:** horizontal door fly-by instead of the full wall.
- **Stack check:** two favorites (Virgil archive, Cam Hicks) run Next.js, as ours will. Storyblok shows up twice as the content source; we can start with local files and decide on a CMS later.

## What we leave out

- Density for its own sake (Post-Modern, Codes). Tre wants "just right."
- Anything that slows the site. Tre loves Mosby's speed, so every effect needs a fast fallback and respects reduced-motion settings.
- Copying any one site. These are ingredients, not templates.

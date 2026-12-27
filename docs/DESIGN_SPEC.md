# THE MARDEL CORRIDOR: Design Spec

*Version 1, December 14, 2026. Phase 1 output, approved in direction by Tre. This file is the source of truth for the build. If code and this file disagree, this file wins until Tre changes it.*

---

## 1. Purpose and filter

This is Tre's portfolio: one artist with several outlets, shown as a corridor of doors. Each door is a side of the same person.

- **It is about the creative side.** Software work at CarMax is part of the story (it opened space for the rest), but it is never the center of the site.
- **Story over style.** Every room explains the *why* behind the work, not only the what. Nothing is made for show.
- **Christ is the center, the brands are the vehicle, people are the point.** Faith shows up in the Story room as testimony and explained verses, never as decoration.
- **Warm, human, textured.** Not sterile, not cluttered. "Just right."

---

## 2. Design rules (from the inspiration audit)

See [inspiration-audit.md](inspiration-audit.md) for the site-by-site reasoning.

1. **Negative space.** One idea per screen. Big type with room to breathe.
2. **Motion reveals, it doesn't decorate.** Mask reveals that grow from small to big, loaders that preview real work, transitions instead of hard cuts. Snappy, short eases.
3. **Familiar interfaces.** A browser, a Layers panel, file folders, a View-Master. People should know how to use a room before they're told.
4. **Texture and depth.** A grain layer on every screen, paper, filters, layered surfaces. Never flat.
5. **Time is alive.** A live clock (visitor's local time) in IBM Plex Mono.
6. **Work in progress is shown honestly.** Unreleased pieces appear pixelated with an "in progress" tag.
7. **Show the why.** Every project has a short "why I made this" line.

**Leave out:** density for its own sake, anything that slows the site, copying any one reference.

---

## 3. Type and color

### Type (LOCKED, Dec 14, 2026; all Google Fonts, loaded with `next/font`)

| Role | Font |
|---|---|
| Headers and body | Schibsted Grotesk (600 to 800 for headers, tracking -3%; 400 for body) |
| Warm accent (a word or phrase, pull quotes, Story) | Fraunces italic, SOFT axis 100 |
| Labels, door names, index, numbers, clock | Tiny5 (pixel, NeueBit-style; swap for licensed NeueBit if Tre buys it) |

Revised Dec 14, 2026 (Tre APPROVED, from his Pinterest board): Archivo Expanded, IBM Plex Mono and Instrument Sans are retired site-wide. Archivo stays loaded only for the Graphic door's "5".

Each room swaps only the header (body and mono stay):

| Room | Header | Accent |
|---|---|---|
| Web Developer | Space Grotesk | JetBrains Mono, Pixelify Sans for tiny pixel labels |
| Engineer | IBM Plex Sans Condensed | B612 Mono |
| Industrial Designer | Barlow Condensed | Architects Daughter |
| Graphic Designer | Racing Sans One (one headline per screen) | Archivo |
| Story (center) | Fraunces | Newsreader, Caveat for margin notes only (never on the door label; the label uses Tre's own scanned handwriting) |
| Fashion Designer | Bodoni Moda | Jost |
| Photographer | DM Serif Display | Courier Prime |
| Cinematography | Instrument Serif italic | Share Tech Mono |

### Measured reference proportions (LOCKED, Dec 14, 2026)

Measured in Figma from html.to.design imports at a 1440 px viewport. Font families in those imports are substituted, so only sizes, spacing and ratios are used. virgilabloh.com/codes and mosbyfiles.com are not measured yet (import limit); add them when Tre captures them.

| Measure | public---domain | canary---yellow | virgilabloh.com | **Corridor uses** |
|---|---|---|---|---|
| Side gutter | 12 px | 20 px | 20 px | **20 px** (`--g`) |
| Metadata / caption size | 11.8 px | 12 px (dominant) | 10 to 13 px | **12 px** IBM Plex Mono, #181818 |
| Body size | 18 px | n/a | n/a | 16 to 18 px |
| Headline | n/a | 64 px, tracking -3%, line-height 88% | 85 px, tracking -4%, line-height 90% | **64 px** Archivo Expanded 800, -3%, 0.88 |
| Hero / wordmark | 34 px clock | 120 px footer, -3%, line-height 100% | 179 px, -6%, line-height 80% | **120 px** footer wordmark, -3%, 0.9 |
| Caption : headline ratio | n/a | 1 : 5.3 | 1 : 7 to 1 : 15 | **1 : 5.3** on the wall, up to 1 : 10 in rooms |
| Rules and strokes | 1 px | 1 px | 1 px | **1 px** at 14% ink |
| Clock | 34 px, top-left at (77, 72) | 13.7 px in the top bar, y = 20 | n/a | **13 px** mono, top bar, right gutter, viewer's time zone |

### Corridor palette (Dec 14, 2026, replaces the dark #1d1b19 wall)

| Token | Hex | Use |
|---|---|---|
| `--wall` | #EFECE6 | Sunlit gallery concrete, fine grain noise, warm daylight wash from the top left |
| `--rule` | #181818 at 14% | The single 1 px baseline the doors stand on (no floor slab) |
| `--ink` | #181818 | All corridor metadata, labels, clock |

Light comes from the top left. Doors get a soft 6/6 drop shadow on the wall and a small contact shadow on the baseline. Nothing else: no long floor shadows, no blur panels (`backdrop-filter` is banned).

### Color (from the approved door concepts)

| Room | Primary | Secondary | Accent |
|---|---|---|---|
| Web Developer | Green `#016D53` / `#06453A` | Tan `#A78869` | Red `#D51F26` |
| Engineer | Graphite `#45474B` / `#2C2E31` | Cream line `#ECD9B3` | Red `#E0412B` |
| Industrial Designer | Light table: frame `#23272C`, glow `#FFFFFF` to `#CDEFFA` | Acetate white at 50% | CAD blue `#0A6CFF`, cyan `#1FA7E0` |
| Graphic Designer | Checker greys `#A8ADB3` / `#939598` / `#CFCFCF` | Selection blue `#0000FF` | Ink `#1B1B1B` |
| Story (center) | Orange `#C2602B` | Deep rust `#8C3F17` / `#7A2A10` | Cream `#F3E3C3` |
| Fashion Designer | Navy `#1D2F52` / `#2E4775` | Bone `#EADFC6` | Orange `#E08A3C` |
| Photographer | Cream `#F6EAD2` | Bronze `#A8782A` / `#6B4A16` | Paper `#F8F1E2` |
| Cinematography | Dark walnut `#3E2C22` / `#271B14` | Amber `#E3A640` | Red `#D51F26` |

**Final door art (Dec 26, 2026):** Tre finished all eight doors in Illustrator. They replace the December 14 doors and are used as drawn. The site's copies are in `public/doors/`. A paper texture over all doors is still to come, from Tre's own footage.

---

## 4. Global systems

These are built once and used by every room.

| System | Behavior |
|---|---|
| **Horizontal track** | Inside rooms, scrolling moves left and right (wheel, trackpad, arrow keys, swipe). A nod to the time before everything was vertical. GSAP ScrollTrigger with a pinned horizontal container. |
| **View-Master viewer** | Each room opens inside a viewfinder frame with a slight filter look (vignette, warmth, faint grain). Moving between items uses a "click-over" animation. |
| **Grain layer** | Animated film grain over the whole site, very low opacity. Turns static when motion is reduced. |
| **Custom cursors** | One per room: pen nib (Graphic), crosshair (Engineer), pencil (Story), viewfinder corners (Photography, Cinematography), default elsewhere. Hidden on touch devices. |
| **Live clock** | Visitor's local time, Tiny5, top right of the wall and in room headers. |
| **Scramble text** | Door names and project titles decode like a cipher on hover and on first view. Mono fonts only. |
| **Mask reveals** | Clip-path reveals that grow from small to big, used for room intros and Story chapters. |
| **Detail view in place** | Opening a project never loads a new page. It slides out like a file from a cabinet, over the room, and closes back. URL updates so it can be shared. |
| **Room footers** | Each room has its own footer designed in its language (a circuit trace, a film strip, ruled paper). |
| **"In progress" state** | Any item marked in progress renders pixelated with a mono tag and a short note. Clear on hover is optional per room. |
| **Back to the corridor** | A small door icon top left always returns to the wall. |

**Motion and speed rules**
- Honor `prefers-reduced-motion`: replace big motion with fades, keep every feature usable.
- Video is WebM (MP4 fallback), never GIF. Loops are short, muted, and lazy-loaded.
- Speed budget: first view under 2.5 s on a mid-range phone (LCP), no layout shift, each room's heavy assets load only when its door is chosen.
- Every effect has a fast, plain fallback.

---

## 5. Home

### 5.1 Intro (first visit only; skip button always visible)

Reference: `portfolio/references/intro-light-streaks.gif` in the project files.

1. **Streaks.** Colored light streaks rush across the screen horizontally, fast.
2. **Lines.** The streaks slow and straighten into the blue lines of ruled school paper.
3. **Paper.** The full sheet settles in: lined paper whose punched holes on the left are door-shaped (arched tops). "PORTFOLIO" (with quote marks) sits on it in big bold type.
4. **Scroll: the pencil.** As the visitor scrolls, a pencil line draws the center Story door right on the paper: outline first, then the holes and margin line, the cross and the head. The pencil is the one from Tre's own Story door, and the lines are traced from that door's artwork.
5. **Lift.** The drawn door lifts off the page and becomes the real center door.
6. **Wall.** The paper falls away and the wall opens behind it: the other seven doors slide in on either side.

Return visits skip to the wall with a short fade. A small "Replay intro" button at the top of the wall ("Replay" on a phone) plays it again (Tre, Dec 27, 2026). Reduced motion: paper fades in, door appears, wall fades in.

### 5.2 The wall

**As built in Phase 4A (Dec 26, 2026):**

- Pressing a door walks up to it first, so its own parts (the runner game, the mannequins, the sofa logo) can be used. Pressing it again, or its knob on the Fashion and Photographer doors, opens it. "Step back", Escape and the browser's Back button return to the wall.
- On a phone the Story door comes first, and the index and door numbers are hidden.
- Left out for now: the "09 // MORE TO COME" door, because no art for it comes from Tre, and the ticker, which needs content.

- Eight doors. The Story door sits in the center and is larger. Order left to right is set in Sanity (proposed, not final: Web Developer, Engineer, Industrial, **Story**, Fashion, Graphic, Photographer, Cinematography).
- Hover: door name scrambles in, the door leans slightly forward. Click: that door's entry transition.
- Live clock and a horizontal ticker of recent work along the baseboard.
- **Quiet corridor (Dec 14, round 2, Tre APPROVED):** at least 70% of the screen is empty wall. Doors are 200 px wide (Story 250 px) with 140 px gaps, standing on one 1 px baseline at 72% of the viewport height; vertical scroll drives a horizontal pan with pointer tilt up to ±4°. The intro ("Hey, I'm Tre.") is the first thing on the track and pans away. An every : second-style numbered index (01 to 09, Tiny5) sits bottom right and highlights the door in view. The door in view shows its `01 // WEB DEVELOPER` label, which cipher-scrambles in. The hall ends with one pixelated "09 // MORE TO COME" door under the caution tape.
- **Removed from the wall:** the ghost-door rails and the floating artifacts. The artifacts move to a "Things I love" catalog page laid out like a Popeye spread, with Tre's real photos.
- **Door family rule:** every door follows the Web Developer and Graphic doors: flat fills, two planes (slab and raised part), the Graphic door's own shadow (offset 7/7, blur 5) plus a 1 px top-left rim, and one tight inner shadow for recesses. No chrome or multi-stop gradients (the Industrial light-table glow is the one exception, because it is light). At least 45% of each slab stays empty, and each door carries one or two insider details only. Each door has two empty texture slots, `[door]-material` (multiply) and `[door]-wear` (screen), at 2250 x 4872.

### 5.3 Phone version

Inspired by Getty's Tracing Art. The wall doesn't fit, so doors fly past **horizontally** as the visitor scrolls, the feeling of the door vault in a moving rail. Tap a door to enter. The Story door comes first.

---

## 6. Rooms

Every room has: a concept, an entry transition, a layout, interactions, the content it needs, and phone behavior.

### 6.1 Web Developer
- **Concept:** a mini browser with a Chrome-like feel and a colored header, on a pixel background that says "the internet."
- **Entry:** the browser window opens from the door's toolbar.
- **Layout:** a horizontal row of browser tabs. Each site plays a short WebM of someone surfing through it.
- **Detail view:** big image on the left, small images on the right, description at the bottom.
- **Content:** faithsurfer.com; the old serenitylasts.com; earlier concepts that never launched; the new Serenity Lasts and Genesis Labs sites (in progress, pixelated).
- **Phone:** one browser card per screen, swipe between them.

### 6.2 Engineer: "how things work"
- **Concept:** a dark CAD panel. This room is about how things are built, not about a job.
- **Entry:** the door's gears turn, then the panel slides open.
- **Main project: Faith Surfer** (the art project at faithsurfer.com), told in three diagrams that draw themselves:
  1. **Power:** a circuit that shows stepping voltage up and down for the lights.
  2. **Light:** a light map where animated rays show how light placement makes it bounce the way it needs to.
  3. **Fit:** an exploded view of Tre's first 3D-modeled parts and the fit checks.
- Each diagram has problem, approach, and result in B612 Mono readouts.
- **Toolkit panel:** how Tre builds today: code, AI, MCPs, APIs, plugins. Short, visual, no job titles.
- **Room for more:** later engineering projects drop in as new schematic cards.
- **Phone:** diagrams draw as you scroll, one per screen.
- *Faith Surfer also appears in Industrial Designer as form and blueprint. Same project, two lenses.*

### 6.3 Industrial Designer
- **Concept:** a big blueprint covered in working sketches.
- **Content:** Fusion designs and Tre's approach to designing physical products.
- **Detail view:** each product shown as a blueprint sketch view (orthographic views, callouts in Architects Daughter).
- **Phone:** one product sheet per screen, pinch to zoom.

### 6.4 Story of Me (center door)
- **Concept:** a well-made book on ruled paper. Fraunces, Newsreader, Caveat notes in the margins.
- **Entry:** the door's window opens and the paper slides out.
- **Layout:** horizontal chapters, revealed with masks that grow from small to big (Eames reference).
- **Chapters** (titles only here; the written story lives in Sanity, written with Tre):
  1. The doorknob
  2. Dreaming
  3. The wall
  4. VCU and the brands
  5. The room it made (the CarMax years and what they taught)
  6. Why I make
- **Testimony** runs through the chapters, not as a separate page.
- **Verses** appear only with Tre's own note on why each one matters.
- **Photos** from Tre's life, framed like taped-in pictures.
- **Diagrams:** simple Post-Modern-style diagrams where they help (a timeline, not a location map).
- **Phone:** chapters stack, still horizontal swipe within a chapter.

### 6.5 Fashion Designer
- **Build first (realistic):** flat views of every sample, plus full sketches, moving only left and right.
- **Stretch goal:** a 2D layered mannequin (a Black mannequin) in a studio set Tre chooses, wearing featured designs, with the background contrasting each piece.
- **Phone:** one look per screen.

### 6.6 Graphic Designer: the Grand Prix finish
- **Entry:** reference `portfolio/references/graphic-door-checker-tunnel.gif`. The screen fills with a red and white checker-flag grid that tunnels toward the visitor. As it slows, the grid becomes the grey transparency checkerboard and the room opens on it. **Our own rendition, built in code (canvas or WebGL), inspired by the finale of Speed Racer (2008). No film footage.**
- **Concept:** the room is an artboard. A Layers panel lists every piece (logos, flyers, PNGs, garment graphics).
- **Interactions:** selecting a piece gives it Tre's blue selection handles. Sliders are playful and useful:
  - **Sketch to final:** a wipe slider on desktop; on phone it scrubs as you scroll.
  - Extra playful sliders per piece (zoom into the pixels, swap a colorway).
- A wheatpaste "poster going up" transition between pieces is an option to test in Phase 3.
- **Phone:** layers become a bottom sheet; swipe between pieces.

### 6.7 Photographer
- **Concept:** View-Master reels. Multiple discs, each with a description in the middle and a View button.
- **Flow:** move left and right between discs. View starts at the first photo in full view. Left and right moves photo to photo with the viewfinder click-over animation.
- An orbit layout (Cipher reference) is a candidate for the disc picker.
- **Phone:** discs swipe; photos open full screen.

### 6.8 Cinematography
- **Concept:** a big film reel background.
- **Layout:** full-screen view of every film so far, each as a looping WebM preview (landscape tiles).
- **Detail view:** the film plays from YouTube inside a camera viewfinder frame (timecode and HUD in Share Tech Mono).
- **Phone:** one film per screen; tap to play.

---

## 7. Content and uploads (Sanity)

Tre must be able to add work from a phone with no code: open `/studio`, choose a room, add files, type a title and description, publish. Colors and layout stay in code.

- **CMS:** Sanity, free plan. Studio embedded in the Next.js app at `/studio`.
- **Files accepted:** JPEG, PNG, SVG (as images, originals kept at full quality; the site serves resized copies) and PDF (as files).
- **Publishing:** a Sanity webhook triggers on-demand revalidation so new work is live in seconds.

| Type | Fields |
|---|---|
| **Project** | room, title, slug, status (released / in progress), why line, description, cover, gallery (images), files (PDF), video loop (WebM), external link, YouTube ID, year, order |
| **Piece** (Graphic) | title, final image, sketch image (for the slider), colorways, notes, status, order |
| **Story Chapter** | number, title, body (rich text), margin notes, photos, verses (reference + Tre's why) |
| **Film** | title, preview loop, YouTube ID, description, year |
| **Photo Disc** | title, description, photos (ordered), order |
| **Site Settings** | door order, ticker items, intro on/off |

---

## 8. Accessibility and performance

- Everything works by keyboard: arrow keys move the horizontal track, Enter opens, Escape closes.
- Real text for every label (no text baked into images), alt text required in Sanity for every image.
- Color contrast AA for body text on every room palette.
- Reduced motion respected everywhere (see section 4).
- Lighthouse targets: Performance 90+, Accessibility 95+ on mobile.
- Playwright checks at every milestone: intro, wall, each room opens and closes, phone layout.

---

## 9. Open questions

1. Final textured door art (Tre, Photoshop) before Phase 2.
2. Story text and testimony: to be written with Tre; decide what is public.
3. Which Faith Surfer photos, circuit notes and 3D files exist.
4. Stretch goal call on the fashion mannequin after Phase 3 sandboxes.
5. Domain name.

# CLAUDE.md

Rules for any Claude session that works in this repository.

## What this is

THE MARDEL CORRIDOR is Tre's portfolio: a wall of eight doors, each a side of one artist (Web Developer, Engineer, Industrial Designer, Story of Me, Fashion Designer, Graphic Designer, Photographer, Cinematography). It is about Tre's creative side. Read these before writing any code:

1. `docs/DESIGN_SPEC.md`: the source of truth. If code and spec disagree, the spec wins until Tre changes it.
2. `docs/ASSET_CHECKLIST.md`: what assets exist and what is still missing.
3. `docs/inspiration-audit.md`: why the design rules exist.

## Approval gates (do not skip)

The build moves in phases: 0 calibration, 1 spec, 2 SVG doors and assets, 3 playground sandboxes, 4A to 4D milestone builds, 5 polish and launch.

- Do not start a phase, write code for a later phase, or spawn a new work thread until Tre types an explicit approval, such as `APPROVED: PROCEED TO PHASE 2`. Praise is not approval.
- Each phase goes: request inputs, propose, iterate, wait for sign-off.
- One code thread at a time.
- Propose before writing files. Open a pull request; never push to `main`.

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- GSAP + ScrollTrigger for scroll timelines and the horizontal track
- Framer Motion for UI state (panels, overlays, hover)
- Canvas or WebGL for the intro streaks and the Graphic room checker tunnel
- Sanity (free plan) for all content, Studio embedded at `/studio`
- Playwright for checks at every milestone
- Vercel for hosting

Framer Motion and Sanity are not installed yet. Add Framer Motion when a room needs it, and Sanity in the phase that brings in content; until then `content/corridor.ts` holds the few words on the wall and stands in for Sanity's Site Settings.

Commands: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` (Playwright, against the built site, so build first).

```
app/
  page.tsx                   the intro and the wall
  rooms/[room]/page.tsx      one route per door (placeholders until 4B)
components/
  corridor/                  the wall: camera, scrolling, walking up to a door
  intro/                     streaks, ruled paper, the pencil drawing
  doors/                     one face per door, its motion (*.motion.ts), and Door.tsx, which opens them
  global/                    clock and other shared pieces
content/corridor.ts          words and door order until Sanity
lib/rooms.ts                 the eight rooms: names, colors, artwork sizes
public/doors/                Tre's door art, as sized for the site
sandboxes/                   the Phase 3 door studies; not part of the site
tests/                       Playwright
docs/                        spec, asset checklist, audit
```

Add `?intro` to the address to replay the intro.

## Build rules

- **Fonts** load only through `next/font/google`, using the locked list in DESIGN_SPEC section 3. Do not add fonts.
- **Colors** come from the room palettes in DESIGN_SPEC section 3, set as Tailwind theme tokens per room. The corridor is quiet sunlit concrete (#EFECE6 wall, one 1 px baseline, #181818 ink), not dark, and never uses `backdrop-filter`.
- **Proportions** (gutters, type sizes, tracking, rules, clock) follow the locked "Measured reference proportions" table in DESIGN_SPEC section 3. Do not eyeball them.
- **Content** always comes from Sanity. Never hardcode project text, images or story copy in components.
- **Video** is WebM with an MP4 fallback. Never GIF. Lazy-load, muted, short loops.
- **Motion** must respect `prefers-reduced-motion` with a plain fallback that keeps every feature usable.
- **Performance:** each room loads its heavy assets only after its door is chosen. Mobile LCP under 2.5 s.
- **Accessibility:** keyboard works everywhere (arrows move the track, Enter opens, Escape closes); alt text required on every image.
- **Original work only.** The Graphic room tunnel and the intro streaks are built in code, inspired by references. Never copy film footage, another site's code, or another site's art.

## Privacy and tone

- The repo is public. Keep Tre's personal story, testimony text, money, exact location and politics out of commits. Story copy lives in Sanity, not in code or docs.
- CarMax appears only as one Story chapter about what Tre learned. It is never the center of the site.
- Faith shows up through Tre's own words and explained verses, never as decoration.

## Checks before a pull request

- `npm run lint`, `npm run typecheck`, `npm run build` pass.
- Playwright: intro (and skip), wall, each changed room opens and closes, phone viewport, reduced motion.
- Screenshots of changed screens in the PR description.

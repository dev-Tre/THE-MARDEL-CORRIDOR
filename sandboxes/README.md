# Playground sandboxes (Phase 3)

Each door's motion is tried here on its own before the corridor app is built in Phase 4. These are plain HTML, CSS and JavaScript with GSAP, so nothing needs installing. Serve a folder and open it:

```
npx serve sandboxes/cinematography
```

All artwork is Tre's, taken as is from the finished doors file (`Designed Doors.pdf`, page number = door number). Positions are shares of the door's own size, measured from the artboard.

## Cinematography (door 7)

- Three clips play inside the three frames. They load only when the door is on screen.
- Pressing the sofa logo shuts the clips off with Tre's TV static clip: static, white flash, a line, a dot, dark. Pressing again plays the same frames backwards and the clips return.
- The static is stored as one picture of 26 frames (`tv-static.webp`, 5 x 6 grid, 60 ms each), because browsers can't play video backwards reliably. Pressing midway simply turns it around.
- The logo never stops spinning. A press makes it whip around, then it eases back to its slow turn.
- With reduced motion, the door opens on its stills, the logo never turns, and pressing it still plays and pauses the clips.

**Notes**

- The three clips are GIF exports with a GIFRUN watermark. Tre is fine with them as they are.
- The TV static clip came from the web. Its owner is unknown, so it needs a license check or a replacement before launch.
- The paper overlay is not built yet. It waits for Tre's footage.

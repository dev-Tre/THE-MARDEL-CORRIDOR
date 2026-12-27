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

## Story (door 9)

- Pressing the door plays one sequence: the pencil lifts off, writes "Trevon Mardel" "Story", goes home, turns like a key in its own keyhole, springs back, and the door swings open. Pressing during it skips ahead; pressing the open door closes it.
- `door.webp` and `pencil.webp` are the two halves of the same artboard, split so the paper is whole under the pencil. The three small arches are real holes, so the wall shows through them.
- With reduced motion, the words appear and the door fades.

**Notes**

- The words are Tre's own handwriting, traced from a photo of a notebook page: 37 pen strokes in writing order, one path each inside `#writing`. The pencil draws each one and hops between them. `INK_SPEED` and `HOP_SECONDS` in `door.js` set the pace.
- The orange behind the door is a flat fill until the room is built in Phase 4.
- The red margin line ran past the bottom of the door on the artboard and is trimmed at the edge.

## Engineer (door 4)

- Each letter of the name is its own piece and rides one wave that travels left to right.
- The green dashes run along the four bands Tre drew. The head doesn't move.
- On the circuit panel, the three cream dots run the wire as current, going out of sight inside the parts. The LED rays blink in turn, the red dot pulses, and the scope line draws itself from AC wave to flat DC.
- Almost all of it is CSS. Only the current uses `door.js`. With reduced motion, the door is exactly as drawn.

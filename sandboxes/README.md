# Playground sandboxes (Phase 3)

Each door's motion is tried here on its own before the corridor app is built in Phase 4. These are plain HTML, CSS and JavaScript with GSAP, so nothing needs installing. Serve a folder and open it:

```
npx serve sandboxes/cinematography
```

All artwork is Tre's, taken as is from the finished doors file (`Designed Doors.pdf`, page number = door number). Positions are shares of the door's own size, measured from the artboard.

## Cinematography (door 7)

- Three clips play inside the three frames. They load only when the door is on screen.
- Pressing the sofa logo flips it: front means the clips are on, back means they are off.
- Between presses the logo either keeps spinning or stays still. Tre picks one, then the switch goes away.
- With reduced motion, the door opens on its stills, the logo never turns, and pressing it still plays and pauses the clips.

**Stand-ins to replace**

- All three clips are 520 px GIF exports with a GIFRUN watermark. They need the original video files.
- The bottom frame's still (the TV that says "He's immorally graceful") does not appear in any clip sent so far. `clip-bottom` is a different clip from The Making of The Faith Surfer.
- The paper overlay is not built yet. It waits for Tre's footage.

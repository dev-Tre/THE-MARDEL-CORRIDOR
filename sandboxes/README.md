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

## Web Developer (door 1)

- The three heads each turn slowly all the way around, 16 seconds a turn, starting a little apart.
- The screen in the middle holds a small runner game (`game.js`), a nod to the browser one you get with no internet. It is drawn only with this door's own parts: the head runs and jumps the door's keyholes. It plays itself until someone presses, taps, or uses the space bar or up arrow. Five seconds after a crash it goes back to playing itself.
- The search bar types "web development" in gold with a light sweeping across it, holds for seven seconds, clears and starts again (`search.js`). The font is JetBrains Mono, this door's accent font.
- Each head is a stack of the same picture, like the sofa logo. `DEPTH` in `door.js` sets how thick it looks. A plain grey strip through the middle keeps it from vanishing when it is exactly side-on.
- With reduced motion, the heads stay still, the gold words are simply there, and the game waits, not moving, until someone presses it.

## Fashion Designer (door 3)

- The sixteen measuring tapes slide out and back along the slopes they were drawn on, half from each side. The hoodie shows a second, brighter set of the same tapes, as in the artwork, so both move together.
- The mannequins pop up and pose under a mouse, a tap, or the keyboard: hand on heart, hands on hips, and a wave.
- The zipper is the knob. Pressing it runs the pull down, the teeth part above it, and the door opens. Pressing the open door, or Escape, zips it back up.
- With reduced motion, the tapes stay as drawn, the mannequins change pose without moving, and the door fades.

**Notes**

- The mannequin is Tre's photo cut at its own wooden joints: head, upper arm, forearm. The small patch of thigh hidden behind the hand is filled with wood copied from just below it.
- The zipper bird's left wing is solid black in the PDF. At Tre's request it uses the same metal gradient as the right wing here.
- The navy behind the door is the Fashion color from the spec, until the room is built.

## Industrial Designer (door 5)

- Three of Tre's drawings roll down through the lit panel, one at a time: Twist Top as laid out on the door, the metal button, and the DNA chain. Each holds for about 3.5 seconds. It is all CSS.
- The drawings, the title block and the blue ruler lines are trimmed at the frame. The drawings fade before they reach the title block, so the name stays readable.
- `metal-button.svg` and `dna-chain.svg` come straight from Tre's DWG files, drawn in the door's own blue.
- With reduced motion, the Twist Top drawing stays still.

**Notes**

- The diameter sign in the Twist Top dimensions shows as a crossed box in the source file, because its font has no such character. It needs a fix in Illustrator.

## Photographer (door 6)

- Five photos slide through the viewfinder from left to right, one every 4.4 seconds: the playground photo already on the door, then four more of Tre's, taking turns between color and black and white. The grid lines and zoom buttons stay put on top. It is all CSS.
- The head at the bottom left turns once with every photo.
- The shutter button is the knob. It presses in, the viewfinder blinks as if it took the picture, and the phone swings open. Pressing the open door, or Escape, closes it.
- With reduced motion, the door stays as drawn and fades when the shutter is pressed.

**Notes**

- The photos are only cropped to the viewfinder's shape, at 960 x 1521. The van photo is cropped tighter so the road sign, which names a place, is not in it. Location data is stripped from all of them.
- The bronze behind the door is the Photographer accent color from the spec, until the room is built.

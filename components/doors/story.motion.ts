import gsap from 'gsap';
import type { MountDoor } from './motion';
import { part } from './motion';

// Measured on the door art, in its own pixels.
export const STORY = { width: 1028, height: 2268, tip: { x: 669.5, y: 2154 }, keyhole: { x: 858, y: 1251 } };
const { width: WIDTH, height: HEIGHT, tip: TIP, keyhole: KEYHOLE } = STORY;

// Writing speed, in door pixels a second, and how long the pencil hops between strokes.
const INK_SPEED = 720;
const HOP_SECONDS = 0.05;
const HOP_SPEED = 2600;

const share = (value: number, whole: number) => `${(value / whole) * 100}%`;

interface Point { x: number; y: number }
interface Step { path?: SVGPathElement; length: number; from: Point; to: Point; start: number; seconds: number }

/** The pencil lifts off, writes in Tre's handwriting, goes home and turns like a key in its own keyhole. */
export const mountStory: MountDoor = (root, reduced) => {
  const strokes = [...part<SVGGElement>(root, 'writing').querySelectorAll('path')];
  const carry = part(root, 'carry');
  const shadow = part(root, 'shadow');
  const pencil = part(root, 'pencil');

  // Turn the strokes into one schedule: draw, hop, draw, hop.
  const steps: Step[] = [];
  let clock = 0;
  strokes.forEach((path, i) => {
    const length = path.getTotalLength();
    const from = path.getPointAtLength(0);
    if (i > 0) {
      const last = steps[steps.length - 1].to;
      const seconds = HOP_SECONDS + Math.hypot(from.x - last.x, from.y - last.y) / HOP_SPEED;
      steps.push({ length: 0, from: last, to: from, start: clock, seconds });
      clock += seconds;
    }
    const seconds = length / INK_SPEED;
    steps.push({ path, length, from, to: path.getPointAtLength(length), start: clock, seconds });
    clock += seconds;
    path.style.strokeDasharray = `${length} ${length}`;
  });
  const WRITE_SECONDS = clock;
  const start = steps[0].from;
  const end = steps[steps.length - 1].to;

  // Where the pencil sits: x and y are how far its tip has moved, lift is its height off the paper.
  // written is the number of seconds of the schedule already done.
  const hand = { x: 0, y: 0, lift: 0, hop: 0, written: 0 };

  function showInk() {
    for (const step of steps) {
      if (!step.path) continue;
      const done = gsap.utils.clamp(0, 1, (hand.written - step.start) / step.seconds);
      step.path.style.strokeDashoffset = String(step.length * (1 - done));
      step.path.style.visibility = done > 0 ? 'visible' : 'hidden';
    }
  }

  function place() {
    const lift = hand.lift + hand.hop;
    carry.style.transform = `translate(${share(hand.x, WIDTH)}, ${share(hand.y, HEIGHT)}) scale(${1 + lift * 0.04})`;
    shadow.style.transform = `translate(${share(hand.x + lift * 34, WIDTH)}, ${share(hand.y + lift * 40, HEIGHT)})`;
    shadow.style.opacity = String(lift);
  }

  function drawHand() {
    showInk();
    const step = steps.findLast((s) => s.start <= hand.written)!;
    const t = gsap.utils.clamp(0, 1, (hand.written - step.start) / step.seconds);
    const point = step.path
      ? step.path.getPointAtLength(step.length * t)
      : { x: gsap.utils.interpolate(step.from.x, step.to.x, t), y: gsap.utils.interpolate(step.from.y, step.to.y, t) };
    hand.x = point.x - TIP.x;
    hand.y = point.y - TIP.y;
    hand.hop = step.path ? 0 : Math.sin(Math.PI * t) * 0.35;
    place();
  }

  carry.style.transformOrigin = `${share(TIP.x, WIDTH)} ${share(TIP.y, HEIGHT)}`;
  pencil.style.transformOrigin = `${share(KEYHOLE.x, WIDTH)} ${share(KEYHOLE.y, HEIGHT)}`;
  showInk();

  if (reduced) {
    // No motion: the words are simply there while the door fades.
    const unlock = gsap.timeline().set(hand, { written: WRITE_SECONDS, onUpdate: showInk, onComplete: showInk });
    return { unlock, dispose: () => { unlock.kill(); } };
  }

  const unlock = gsap.timeline()
    // Lift off and move to the paper.
    .to(hand, { lift: 1, duration: 0.35, ease: 'power2.out', onUpdate: place })
    .to(hand, { x: start.x - TIP.x, y: start.y - TIP.y, duration: 0.55, ease: 'power2.inOut', onUpdate: place }, 0.25)
    .to(hand, { lift: 0.3, duration: 0.15, onUpdate: place })
    // Write.
    .to(hand, { written: WRITE_SECONDS, duration: WRITE_SECONDS, ease: 'none', onUpdate: drawHand })
    // Go home.
    .to(hand, { lift: 1, duration: 0.2, onUpdate: place })
    .fromTo(hand, { x: end.x - TIP.x, y: end.y - TIP.y }, { x: 0, y: 0, duration: 0.55, ease: 'power2.inOut', onUpdate: place, immediateRender: false }, '<0.1')
    .to(hand, { lift: 0, duration: 0.2, ease: 'power2.in', onUpdate: place })
    // Turn like a key, then spring back.
    .to(pencil, { rotation: 78, duration: 0.45, ease: 'power2.inOut' }, '+=0.1')
    .to(pencil, { rotation: 0, duration: 0.3, ease: 'power2.inOut' }, '+=0.1');

  return {
    unlock,
    dispose() {
      unlock.pause(0).kill();
      Object.assign(hand, { x: 0, y: 0, lift: 0, hop: 0, written: 0 });
      showInk();
      place();
    },
  };
};

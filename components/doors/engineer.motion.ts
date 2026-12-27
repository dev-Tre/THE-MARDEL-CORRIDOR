import type { MountDoor } from './motion';
import { part } from './motion';

const SPEED = 170; // artboard pixels a second
const SOURCE = 80; // the stretch inside the AC source, where a dot is out of sight
const TOP = 325.4;
// Parts the current goes into and comes back out of, as left and right edges on the top wire.
const PARTS = [[457, 545], [629, 721]];

/** Moves the three cream dots around the circuit like current. The rest of the door's motion is CSS. */
export const mountEngineer: MountDoor = (root, reduced) => {
  const wire = part<SVGPathElement>(root, 'wire');
  const dots = [...part<SVGGElement>(root, 'current').querySelectorAll('circle')];
  const length = wire.getTotalLength();
  const lap = length + SOURCE;
  const wireStart = wire.getPointAtLength(0).x;
  const home = dots.map((dot) => ({ x: dot.cx.baseVal.value, y: dot.cy.baseVal.value }));

  let frame = 0;
  let began = 0;

  const insidePart = (x: number, y: number) =>
    Math.round(y * 10) / 10 === TOP && PARTS.some(([left, right]) => x > left && x < right);

  function move(now: number) {
    began ||= now;
    const travelled = ((now - began) / 1000) * SPEED;
    dots.forEach((dot, i) => {
      const at = (home[i].x - wireStart + travelled) % lap;
      const point = wire.getPointAtLength(Math.min(at, length));
      dot.setAttribute('cx', String(point.x));
      dot.setAttribute('cy', String(point.y));
      dot.style.visibility = at > length || insidePart(point.x, point.y) ? 'hidden' : 'visible';
    });
    frame = requestAnimationFrame(move);
  }

  function rest() {
    cancelAnimationFrame(frame);
    began = 0;
    dots.forEach((dot, i) => {
      dot.setAttribute('cx', String(home[i].x));
      dot.setAttribute('cy', String(home[i].y));
      dot.style.visibility = 'visible';
    });
  }

  return {
    setRunning(running) {
      rest();
      if (running && !reduced) frame = requestAnimationFrame(move);
    },
    dispose: rest,
  };
};

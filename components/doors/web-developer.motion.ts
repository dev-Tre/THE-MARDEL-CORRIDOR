import type { MountDoor } from './motion';
import { part } from './motion';

// A runner game in the spirit of the browser one you get with no internet, made only from this door's own parts:
// the head runs, the door's keyholes are what it jumps. It plays itself until someone presses.

// The screen in artboard pixels.
const WIDTH = 870;
const HEIGHT = 488;
const GROUND = 400;
const BRONZE = '#a78869';
const GREEN = '#016d53';

const HEAD = { x: 120, width: 97, height: 138 };
const GRAVITY = 2900;
const JUMP = 1010;
const START_SPEED = 380;
const TOP_SPEED = 780;

// The keyhole from the door, moved so its foot sits at 0, 0. It is 50 wide and 95 tall.
const KEYHOLE = 'M50 -70C50 -83.8 38.8 -95 25 -95C11.2 -95 0 -83.8 0 -70C0 -63.2 2.6 -57.2 6.9 -52.7L0 0L50 0L43.7 -53.2C47.6 -57.6 50 -63.5 50 -70Z';

function mountGame(root: HTMLElement, reduced: boolean) {
  const button = part<HTMLButtonElement>(root, 'game');
  const canvas = part<HTMLCanvasElement>(root, 'screen');
  const pen = canvas.getContext('2d')!;
  const keyhole = new Path2D(KEYHOLE);
  const pixels = `52px ${getComputedStyle(document.documentElement).getPropertyValue('--font-tiny5') || 'monospace'}, monospace`;
  const head = new Image();
  head.src = '/doors/web-developer/head.webp';
  const listening = new AbortController();
  const { signal } = listening;

  let mode: 'demo' | 'play' | 'over' = 'demo';
  let y = 0;
  let velocity = 0;
  let speed = START_SPEED;
  let distance = 0;
  let gap = 500;
  let holes: { x: number; count: number }[] = [];
  let overFor = 0;
  let best = 0;
  let near = false;
  let running = false;
  let frame = 0;
  let last = 0;

  function restart(next: typeof mode) {
    mode = next;
    y = 0;
    velocity = 0;
    speed = START_SPEED;
    distance = 0;
    gap = 500;
    holes = [];
    overFor = 0;
  }

  const score = () => Math.floor(distance / 60);
  const digits = (n: number) => String(n).padStart(5, '0');

  function jump() {
    if (y === 0) velocity = JUMP;
  }

  function press() {
    // A short pause after a crash, so a late jump doesn't skip past the score.
    if (mode === 'over' && overFor < 0.4) return;
    if (mode !== 'play') restart('play');
    jump();
    start();
  }

  function step(seconds: number) {
    if (mode === 'over') {
      overFor += seconds;
      if (overFor > 5 && !reduced) restart('demo');
      return;
    }
    speed = mode === 'demo' ? START_SPEED : Math.min(TOP_SPEED, speed + 9 * seconds);
    distance += speed * seconds;

    velocity -= GRAVITY * seconds;
    y = Math.max(0, y + velocity * seconds);
    if (y === 0) velocity = 0;

    gap -= speed * seconds;
    if (gap <= 0) {
      const pair = mode === 'play' && score() > 60 && Math.random() < 0.35;
      holes.push({ x: WIDTH + 20, count: pair ? 2 : 1 });
      // Always leave room to land and jump again, more of it as the game speeds up.
      gap = speed * (1.15 + Math.random() * 1.1) + 80;
    }
    for (const hole of holes) hole.x -= speed * seconds;
    holes = holes.filter((hole) => hole.x > -140);

    for (const hole of holes) {
      const right = hole.x + hole.count * 54;
      if (mode === 'demo') {
        const away = hole.x - (HEAD.x + HEAD.width);
        if (away > 0 && away < speed * 0.2) jump();
      }
      // The jaw is narrower than the forehead, so the edges are forgiving.
      const hit = hole.x + 10 < HEAD.x + HEAD.width - 22 && right - 12 > HEAD.x + 22 && y < 84;
      if (hit && mode === 'play') {
        best = Math.max(best, score());
        mode = 'over';
        overFor = 0;
        return;
      }
    }
  }

  function text(words: string, x: number, top: number, align: CanvasTextAlign) {
    pen.font = pixels;
    pen.textAlign = align;
    pen.textBaseline = 'top';
    pen.fillStyle = BRONZE;
    pen.fillText(words, x, top);
  }

  function draw() {
    const scale = canvas.width / WIDTH;
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.clearRect(0, 0, WIDTH, HEIGHT);

    pen.lineWidth = 6;
    pen.strokeStyle = BRONZE;
    pen.beginPath();
    pen.moveTo(0, GROUND);
    pen.lineTo(WIDTH, GROUND);
    pen.stroke();
    // Dashes under the line, so the ground is seen to move.
    pen.lineWidth = 5;
    pen.setLineDash([26, 60, 10, 90]);
    pen.lineDashOffset = distance % 186;
    pen.beginPath();
    pen.moveTo(0, GROUND + 34);
    pen.lineTo(WIDTH, GROUND + 34);
    pen.stroke();
    pen.setLineDash([]);

    pen.fillStyle = GREEN;
    for (const hole of holes) {
      for (let i = 0; i < hole.count; i++) {
        pen.save();
        pen.translate(hole.x + i * 54, GROUND - 3);
        pen.fill(keyhole);
        pen.stroke(keyhole);
        pen.restore();
      }
    }

    // On the ground the head rocks from side to side, as if it were running.
    const rock = y > 0 ? -0.1 : mode === 'over' ? 0.3 : Math.sin(distance / 26) * 0.07;
    const hop = y > 0 || mode === 'over' ? 0 : Math.abs(Math.sin(distance / 26)) * 7;
    if (head.complete && head.naturalWidth) {
      pen.save();
      pen.translate(HEAD.x + HEAD.width / 2, GROUND - 3 - y - hop);
      pen.rotate(rock);
      pen.drawImage(head, -HEAD.width / 2, -HEAD.height * 0.973, HEAD.width, HEAD.height);
      pen.restore();
    }

    if (mode === 'demo') {
      // On the wall the words would be too small to read, and pressing walks up to the door instead.
      if (near) text('PRESS TO PLAY', WIDTH / 2, 34, 'center');
    } else {
      if (best) text(`HI ${digits(best)}`, WIDTH - 235, 34, 'right');
      text(digits(score()), WIDTH - 50, 34, 'right');
      if (mode === 'over') text('TRY AGAIN', WIDTH / 2, 140, 'center');
    }
  }

  function tick(now: number) {
    // Small fixed steps keep the jump the same on slow and fast screens.
    let seconds = Math.min(0.1, (now - last) / 1000);
    last = now;
    for (; seconds > 0; seconds -= 1 / 120) step(Math.min(seconds, 1 / 120));
    draw();
    const still = reduced && mode !== 'play';
    frame = running && !still ? requestAnimationFrame(tick) : 0;
  }

  function start() {
    if (frame || !running) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function rest() {
    // With reduced motion nothing moves until someone presses.
    restart('demo');
    if (reduced) holes.push({ x: 560, count: 1 });
    draw();
    start();
  }

  button.addEventListener('pointerdown', (event) => { if (event.button === 0) press(); }, { signal });
  button.addEventListener('click', (event) => {
    // Screen readers press with a click that has no pointer behind it.
    if (event.detail === 0) press();
  }, { signal });
  document.addEventListener('keydown', (event) => {
    if (!near) return;
    const onScreen = event.target === button;
    const onControl = !onScreen && event.target instanceof Element && event.target.closest('button, a');
    // The space bar still belongs to any other button that has the focus.
    if (event.key === ' ' ? onControl : event.key !== 'ArrowUp' && !(event.key === 'Enter' && onScreen)) return;
    event.preventDefault();
    if (!event.repeat) press();
  }, { signal });
  // The key is handled on the way down, so stop the browser's own press on the way up.
  button.addEventListener('keyup', (event) => { if (event.key === ' ') event.preventDefault(); }, { signal });

  // Sharp enough for the walked-up size, so nothing has to be redrawn on the way there.
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  head.addEventListener('load', draw, { signal });
  document.fonts.load(pixels).then(() => { if (!signal.aborted) draw(); }, () => {});
  rest();

  return {
    setNear(next: boolean) {
      near = next;
      if (!near) rest();
      else draw();
    },
    setRunning(next: boolean) {
      running = next;
      start();
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      listening.abort();
    },
  };
}

/** Types the words into the search bar, lets the gold shine for a while, clears them and starts again. */
function mountSearch(root: HTMLElement, reduced: boolean) {
  const typed = part(root, 'typed');
  const words = 'web development';
  let timer: ReturnType<typeof setTimeout> | undefined;

  function type(count: number) {
    typed.textContent = words.slice(0, count);
    // A little unevenness, so it feels like someone's hands.
    if (count < words.length) timer = setTimeout(type, 90 + Math.random() * 110, count + 1);
    else timer = setTimeout(clear, 7000, count - 1);
  }

  function clear(count: number) {
    typed.textContent = words.slice(0, count);
    if (count > 0) timer = setTimeout(clear, 45, count - 1);
    else timer = setTimeout(type, 900, 1);
  }

  return {
    setRunning(running: boolean) {
      clearTimeout(timer);
      if (running && !reduced) type(0);
      else typed.textContent = words;
    },
    dispose() {
      clearTimeout(timer);
      typed.textContent = words;
    },
  };
}

export const mountWebDeveloper: MountDoor = (root, reduced) => {
  const game = mountGame(root, reduced);
  const search = mountSearch(root, reduced);
  return {
    setNear: game.setNear,
    setRunning(running) {
      game.setRunning(running);
      search.setRunning(running);
    },
    dispose() {
      game.dispose();
      search.dispose();
    },
  };
};

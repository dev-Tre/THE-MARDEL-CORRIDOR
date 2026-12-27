// A runner game in the spirit of the browser one you get with no internet, made only from this door's own parts:
// the head runs, the door's keyholes are what it jumps. It plays itself until someone presses.
{
  const button = document.getElementById('game');
  const canvas = document.getElementById('screen');
  const pen = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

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
  const keyhole = new Path2D('M50 -70C50 -83.8 38.8 -95 25 -95C11.2 -95 0 -83.8 0 -70C0 -63.2 2.6 -57.2 6.9 -52.7L0 0L50 0L43.7 -53.2C47.6 -57.6 50 -63.5 50 -70Z');

  const head = new Image();
  head.src = 'assets/head.webp';

  let mode = 'demo'; // demo, play, over
  let y, velocity, speed, distance, gap, holes, overFor;
  let best = 0;

  function restart(next) {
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
  const digits = (n) => String(n).padStart(5, '0');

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

  function crash() {
    best = Math.max(best, score());
    mode = 'over';
    overFor = 0;
  }

  function step(seconds) {
    if (mode === 'over') {
      overFor += seconds;
      if (overFor > 5 && !reduced.matches) restart('demo');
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
      if (hole.x + 10 < HEAD.x + HEAD.width - 22 && right - 12 > HEAD.x + 22 && y < 84) {
        if (mode === 'play') return crash();
      }
    }
  }

  function text(words, x, top, align) {
    pen.font = '52px Tiny5, monospace';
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
    pen.save();
    pen.translate(HEAD.x + HEAD.width / 2, GROUND - 3 - y - hop);
    pen.rotate(rock);
    pen.drawImage(head, -HEAD.width / 2, -HEAD.height * 0.973, HEAD.width, HEAD.height);
    pen.restore();

    if (mode === 'demo') {
      text('PRESS TO PLAY', WIDTH / 2, 34, 'center');
    } else {
      if (best) text(`HI ${digits(best)}`, WIDTH - 235, 34, 'right');
      text(digits(score()), WIDTH - 50, 34, 'right');
      if (mode === 'over') text('TRY AGAIN', WIDTH / 2, 140, 'center');
    }
  }

  let frame = 0;
  let last = 0;
  let seen = true;

  function tick(now) {
    // Small fixed steps keep the jump the same on slow and fast screens.
    let seconds = Math.min(0.1, (now - last) / 1000);
    last = now;
    for (; seconds > 0; seconds -= 1 / 120) step(Math.min(seconds, 1 / 120));
    draw();
    const still = reduced.matches && mode !== 'play';
    frame = seen && !still ? requestAnimationFrame(tick) : 0;
  }

  function start() {
    if (frame || !seen) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function rest() {
    // With reduced motion nothing moves until someone presses.
    restart('demo');
    if (reduced.matches) holes.push({ x: 560, count: 1 });
    draw();
    start();
  }

  button.addEventListener('pointerdown', (event) => { if (event.button === 0) press(); });
  button.addEventListener('click', (event) => {
    // Screen readers press with a click that has no pointer behind it.
    if (event.detail === 0) press();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== ' ' && event.key !== 'ArrowUp' && !(event.key === 'Enter' && event.target === button)) return;
    event.preventDefault();
    if (!event.repeat) press();
  });
  // The key is handled on the way down, so stop the browser's own press on the way up.
  button.addEventListener('keyup', (event) => { if (event.key === ' ') event.preventDefault(); });

  new ResizeObserver(() => {
    const wide = Math.round(button.clientWidth * Math.min(devicePixelRatio, 2));
    canvas.width = wide;
    canvas.height = Math.round(wide * HEIGHT / WIDTH);
    draw();
  }).observe(button);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    start();
  }).observe(button);
  reduced.addEventListener('change', rest);
  Promise.all([head.decode(), document.fonts.load('52px Tiny5')]).catch(() => {}).then(draw);
  rest();
}

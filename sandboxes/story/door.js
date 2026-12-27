{
  const door = document.getElementById('door');
  const room = document.getElementById('room');
  const leaf = document.getElementById('leaf');
  const strokes = [...document.querySelectorAll('#writing path')];
  const carry = document.getElementById('carry');
  const shadow = document.getElementById('shadow');
  const pencil = document.getElementById('pencil');
  const hint = document.getElementById('hint');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // Measured on the door art, in its own pixels.
  const WIDTH = 1028;
  const HEIGHT = 2268;
  const TIP = { x: 669.5, y: 2154 };
  const KEYHOLE = { x: 858, y: 1251 };

  // Writing speed, in door pixels a second, and how long the pencil hops between strokes.
  const INK_SPEED = 720;
  const HOP_SECONDS = 0.05;
  const HOP_SPEED = 2600;

  // Turn the strokes into one schedule: draw, hop, draw, hop.
  const steps = [];
  let clock = 0;
  strokes.forEach((path, i) => {
    const length = path.getTotalLength();
    const from = path.getPointAtLength(0);
    if (i > 0) {
      const last = steps[steps.length - 1].to;
      const seconds = HOP_SECONDS + Math.hypot(from.x - last.x, from.y - last.y) / HOP_SPEED;
      steps.push({ from: last, to: from, start: clock, seconds });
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
  const share = (value, whole) => `${(value / whole) * 100}%`;

  function showInk() {
    for (const step of steps) {
      if (!step.path) continue;
      const done = gsap.utils.clamp(0, 1, (hand.written - step.start) / step.seconds);
      step.path.style.strokeDashoffset = step.length * (1 - done);
      step.path.style.visibility = done > 0 ? 'visible' : 'hidden';
    }
  }

  function drawHand() {
    showInk();
    const step = steps.findLast((s) => s.start <= hand.written);
    const t = gsap.utils.clamp(0, 1, (hand.written - step.start) / step.seconds);
    const point = step.path
      ? step.path.getPointAtLength(step.length * t)
      : { x: gsap.utils.interpolate(step.from.x, step.to.x, t), y: gsap.utils.interpolate(step.from.y, step.to.y, t) };
    hand.x = point.x - TIP.x;
    hand.y = point.y - TIP.y;
    hand.hop = step.path ? 0 : Math.sin(Math.PI * t) * 0.35;
    place();
  }

  function place() {
    const lift = hand.lift + hand.hop;
    carry.style.transform = `translate(${share(hand.x, WIDTH)}, ${share(hand.y, HEIGHT)}) scale(${1 + lift * 0.04})`;
    shadow.style.transform = `translate(${share(hand.x + lift * 34, WIDTH)}, ${share(hand.y + lift * 40, HEIGHT)})`;
    shadow.style.opacity = lift;
  }

  carry.style.transformOrigin = `${share(TIP.x, WIDTH)} ${share(TIP.y, HEIGHT)}`;
  gsap.set(pencil, { transformOrigin: `${share(KEYHOLE.x, WIDTH)} ${share(KEYHOLE.y, HEIGHT)}` });
  showInk();

  const story = gsap.timeline({ paused: true, onComplete: describe, onReverseComplete: describe })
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
    .to(pencil, { rotation: 0, duration: 0.3, ease: 'power2.inOut' }, '+=0.1')
    // Open.
    .addLabel('open', '-=0.05')
    .set(room, { opacity: 1 }, 'open')
    .to(leaf, { rotationY: 82, duration: 1, ease: 'power2.inOut' }, 'open');

  let open = false;

  function describe() {
    door.setAttribute('aria-expanded', String(open));
    const moving = story.isActive();
    hint.textContent = open
      ? (moving ? 'Press again to skip ahead.' : 'Press the door to close it.')
      : 'Press the door to open it.';
  }

  function press() {
    if (reduced.matches) {
      // No motion: the words are simply there and the door fades away.
      open = !open;
      hand.written = open ? WRITE_SECONDS : 0;
      showInk();
      room.style.opacity = open ? 1 : 0;
      gsap.to(leaf, { opacity: open ? 0 : 1, duration: 0.3, onComplete: describe });
      return;
    }
    if (open && story.isActive()) {
      story.timeScale(5);
      return;
    }
    open = !open;
    if (open) story.timeScale(1).play();
    else story.timeScale(3).reverse();
    describe();
  }

  function reset() {
    open = false;
    story.pause(0);
    gsap.killTweensOf(leaf, 'opacity');
    leaf.style.opacity = 1;
    room.style.opacity = 0;
    Object.assign(hand, { x: 0, y: 0, lift: 0, hop: 0, written: 0 });
    showInk();
    place();
    describe();
  }

  door.addEventListener('click', press);
  reduced.addEventListener('change', reset);
  describe();
}

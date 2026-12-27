{
  const door = document.getElementById('door');
  const room = document.getElementById('room');
  const leaf = document.getElementById('leaf');
  const line = document.getElementById('line');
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

  const length = line.getTotalLength();
  const start = line.getPointAtLength(0);

  // Where the pencil sits: x and y are how far its tip has moved, lift is its height off the paper.
  const hand = { x: 0, y: 0, lift: 0, written: 0 };
  const share = (value, whole) => `${(value / whole) * 100}%`;

  function drawHand() {
    if (hand.written > 0) {
      const point = line.getPointAtLength(length * hand.written);
      hand.x = point.x - TIP.x;
      hand.y = point.y - TIP.y;
    }
    line.style.strokeDashoffset = length * (1 - hand.written);
    line.style.visibility = hand.written > 0 ? 'visible' : 'hidden';
    place();
  }

  function place() {
    carry.style.transform = `translate(${share(hand.x, WIDTH)}, ${share(hand.y, HEIGHT)}) scale(${1 + hand.lift * 0.04})`;
    shadow.style.transform = `translate(${share(hand.x + hand.lift * 34, WIDTH)}, ${share(hand.y + hand.lift * 40, HEIGHT)})`;
    shadow.style.opacity = hand.lift;
  }

  line.style.strokeDasharray = `${length} ${length}`;
  carry.style.transformOrigin = `${share(TIP.x, WIDTH)} ${share(TIP.y, HEIGHT)}`;
  gsap.set(pencil, { transformOrigin: `${share(KEYHOLE.x, WIDTH)} ${share(KEYHOLE.y, HEIGHT)}` });
  drawHand();

  const end = line.getPointAtLength(length);
  const story = gsap.timeline({ paused: true, onComplete: describe, onReverseComplete: describe })
    // Lift off and move to the paper.
    .to(hand, { lift: 1, duration: 0.35, ease: 'power2.out', onUpdate: place })
    .to(hand, { x: start.x - TIP.x, y: start.y - TIP.y, duration: 0.55, ease: 'power2.inOut', onUpdate: place }, 0.25)
    .to(hand, { lift: 0.3, duration: 0.15, onUpdate: place })
    // Write.
    .to(hand, { written: 1, duration: 1.6, ease: 'sine.inOut', onUpdate: drawHand })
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
      // No motion: the line is simply there and the door fades away.
      open = !open;
      hand.written = open ? 1 : 0;
      line.style.strokeDashoffset = open ? 0 : length;
      line.style.visibility = open ? 'visible' : 'hidden';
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
    else story.timeScale(2).reverse();
    describe();
  }

  function reset() {
    open = false;
    story.pause(0);
    gsap.killTweensOf(leaf, 'opacity');
    leaf.style.opacity = 1;
    room.style.opacity = 0;
    Object.assign(hand, { x: 0, y: 0, lift: 0, written: 0 });
    drawHand();
    describe();
  }

  door.addEventListener('click', press);
  reduced.addEventListener('change', reset);
  describe();
}

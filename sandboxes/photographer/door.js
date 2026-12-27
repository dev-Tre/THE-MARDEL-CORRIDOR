{
  const door = document.getElementById('door');
  const room = document.getElementById('room');
  const leaf = document.getElementById('leaf');
  const head = document.getElementById('head');
  const shutter = document.getElementById('shutter');
  const cap = document.getElementById('cap');
  const blink = document.getElementById('blink');
  const hint = document.getElementById('hint');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const HINT = hint.textContent;

  // A flat drawing turned sideways would vanish, so the head is a stack of the same picture, a little thick.
  const LAYERS = 9;
  const DEPTH = 1.3; // percent of the artboard's width
  for (let i = 0; i < LAYERS; i++) {
    const layer = document.createElement('i');
    layer.style.transform = `translateZ(${(i / (LAYERS - 1) - 0.5) * DEPTH}cqw)`;
    head.append(layer);
  }

  // Press, blink like a camera taking the picture, then the phone swings open.
  const opening = gsap.timeline({ paused: true })
    .to(cap, { scale: 0.88, duration: 0.09, ease: 'power2.out' })
    .to(blink, { opacity: 1, duration: 0.05 })
    .to(cap, { scale: 1, duration: 0.22, ease: 'power2.out' })
    .to(blink, { opacity: 0, duration: 0.16 }, '<0.03')
    .set(room, { opacity: 1 })
    .to(leaf, { rotationY: 82, duration: 1, ease: 'power2.inOut' }, '+=0.12');
  const SWING = opening.duration() - 1;

  // Closing only swings the phone shut; it does not take the picture again.
  const closing = gsap.timeline({ paused: true, onComplete: () => opening.pause(0) })
    .fromTo(leaf, { rotationY: 82 }, { rotationY: 0, duration: 0.7, ease: 'power2.inOut', immediateRender: false })
    .set(room, { opacity: 0 });

  let open = false;

  function describe() {
    door.classList.toggle('open', open);
    shutter.setAttribute('aria-expanded', String(open));
    shutter.setAttribute('aria-label', `Shutter button: ${open ? 'close' : 'open'} the door`);
    hint.textContent = open ? 'Press the door to close it.' : HINT;
  }

  function toggle() {
    open = !open;
    describe();
    if (reduced.matches) {
      room.style.opacity = open ? 1 : 0;
      gsap.to(leaf, { opacity: open ? 0 : 1, duration: 0.3 });
    } else if (open) {
      closing.pause();
      opening.restart();
    } else if (opening.time() < opening.duration()) {
      // Pressed again before it finished opening: go back the way it came.
      opening.time() > SWING ? opening.reverse() : opening.pause(0);
    } else {
      closing.restart();
    }
  }

  function reset() {
    open = false;
    closing.pause();
    opening.pause(0);
    gsap.killTweensOf(leaf, 'opacity');
    leaf.style.opacity = 1;
    room.style.opacity = 0;
    describe();
  }

  // An open door closes wherever you press it; a closed one opens by its shutter button.
  door.addEventListener('click', (event) => {
    if (open || event.target.closest('#shutter')) toggle();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) toggle();
  });
  reduced.addEventListener('change', reset);
}

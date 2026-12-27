{
  const door = document.getElementById('door');
  const room = document.getElementById('room');
  const leaf = document.getElementById('leaf');
  const zipper = document.getElementById('zipper');
  const pull = document.getElementById('pull');
  const hint = document.getElementById('hint');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const HINT = hint.textContent;

  // Everything below is measured on Tre's artboard, in its own pixels.
  const WIDTH = 1125;
  const HEIGHT = 2436;

  // The tapes, back to front: every other one starts at the left edge, the rest at the right.
  const TAPE_HEIGHT = 132.8;
  const LEFT_TAPES = [256.9, 546.8, 836.8, 1125.7, 1417.9, 1713, 2017.5, 2321.9];
  const RIGHT_TAPES_LOWER = 41.7;
  const SLIDE = 460;

  function layTapes(parent, before, dx, dy) {
    LEFT_TAPES.forEach((bottom, row) => {
      for (const right of [false, true]) {
        const tape = document.createElement('i');
        tape.className = 'tape';
        tape.style.left = `${((right ? -877.6 : 38.9) + dx) / WIDTH * 100}%`;
        tape.style.top = `${(bottom + (right ? RIGHT_TAPES_LOWER : 0) + dy - TAPE_HEIGHT) / HEIGHT * 100}%`;
        tape.style.setProperty('--slope', right ? '2.653deg' : '-2.659deg');
        tape.style.setProperty('--pull', `${(right ? SLIDE : -SLIDE) / WIDTH * 100}cqw`);
        tape.style.animationDelay = `${row * -0.7 - (right ? 0.35 : 0)}s`;
        parent.insertBefore(tape, before);
      }
    });
  }
  const tapes = document.getElementById('tapes');
  layTapes(tapes, tapes.firstElementChild, 0, 0);
  layTapes(document.getElementById('hoodie'), null, 14.1, -94.5);

  // The zipper: 32 teeth a side and a stop at the bottom of each.
  const ZIP = { x: 860.5, y: 1051, width: 192, height: 638 };
  const SPLIT = 1095; // where the slider parts the teeth
  const TRAVEL = 400;
  const teeth = [];
  function addTooth(name, side, x, y, width) {
    const tooth = new Image();
    tooth.src = `assets/${name}.webp`;
    tooth.alt = '';
    tooth.style.cssText = `left:${(x - ZIP.x) / ZIP.width * 100}%;top:${(y - ZIP.y) / ZIP.height * 100}%;width:${width / ZIP.width * 100}%`;
    document.getElementById('teeth').append(tooth);
    teeth.push({ tooth, side, y, width });
  }
  for (let i = 0; i < 32; i++) {
    addTooth('tooth-r', 1, 951, 1127.3 + i * 16.67, 25.3);
    addTooth('tooth-l', -1, 938.3, 1134.9 + i * 16.67, 25);
  }
  addTooth('stop-r', 1, 958.3, 1664, 18);
  addTooth('stop-l', -1, 938, 1668.7, 18);

  const slider = { down: 0 };
  function slide() {
    pull.style.transform = `translateY(${slider.down / 264.5 * 100}%)`;
    for (const { tooth, side, y, width } of teeth) {
      const apart = Math.min(36, Math.max(0, SPLIT + slider.down - y) * 0.14);
      tooth.style.transform = apart ? `translateX(${side * apart / width * 100}%)` : '';
    }
  }

  const opening = gsap.timeline({ paused: true })
    .to(slider, { down: TRAVEL, duration: 1, ease: 'power2.inOut', onUpdate: slide })
    .set(room, { opacity: 1 })
    .to(leaf, { rotationY: 82, duration: 1, ease: 'power2.inOut' }, '+=0.05');

  let open = false;

  function describe() {
    door.classList.toggle('open', open);
    zipper.setAttribute('aria-expanded', String(open));
    hint.textContent = open ? 'Press the door to zip it back up.' : HINT;
  }

  function toggle() {
    open = !open;
    describe();
    if (reduced.matches) {
      room.style.opacity = open ? 1 : 0;
      gsap.to(leaf, { opacity: open ? 0 : 1, duration: 0.3 });
    } else if (open) {
      opening.timeScale(1).play();
    } else {
      opening.timeScale(1.6).reverse();
    }
  }

  function reset() {
    open = false;
    opening.pause(0);
    gsap.killTweensOf(leaf, 'opacity');
    leaf.style.opacity = 1;
    room.style.opacity = 0;
    describe();
  }

  // An open door closes wherever you press it; a closed one opens by its zipper.
  door.addEventListener('click', (event) => {
    if (open || event.target.closest('#zipper')) toggle();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) toggle();
  });
  reduced.addEventListener('change', reset);

  // Mannequins pose while a mouse is over them. A tap or a key press switches the pose on and off.
  for (const mannequin of document.querySelectorAll('.mannequin')) {
    const pose = (up) => {
      mannequin.classList.toggle('up', up);
      mannequin.setAttribute('aria-pressed', String(up));
    };
    let pointer = '';
    mannequin.addEventListener('pointerdown', (event) => { pointer = event.pointerType; });
    mannequin.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse' && !open) pose(true); });
    mannequin.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') pose(false); });
    mannequin.addEventListener('click', (event) => {
      if (open) return;
      // detail is 0 when the press came from the keyboard.
      if (event.detail === 0 || pointer !== 'mouse') pose(!mannequin.classList.contains('up'));
    });
  }
}

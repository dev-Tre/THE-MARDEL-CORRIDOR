{
  const door = document.getElementById('door');
  const button = document.getElementById('switch');
  const logo = document.getElementById('logo');
  const hint = document.getElementById('hint');
  const modes = document.getElementById('modes');
  const screens = [...door.querySelectorAll('.screen')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const SPIN_SECONDS = 14; // one full slow turn
  const FLIP_SECONDS = 0.8;

  // The artwork is a flat picture, so copies of it stacked front to back
  // stop it from vanishing when it turns side-on.
  const LAYERS = 15;
  const DEPTH = 5; // % of the door's width
  for (let i = 0; i < LAYERS; i++) {
    const layer = document.createElement('i');
    layer.style.transform = `translateZ(${(i / (LAYERS - 1) - 0.5) * DEPTH}cqw)`;
    // Only the back copy carries the head's soft shadow, or it would stack up to solid black.
    if (i === 0) layer.className = 'shadowed';
    logo.append(layer);
  }

  let on = !reduced.matches;
  let inView = false;
  let angle = { y: 0 };
  let flip;
  const turn = () => { logo.style.transform = `rotateY(${angle.y}deg)`; };

  const mode = () => modes.querySelector('input:checked').value;

  function syncVideos() {
    for (const v of screens) {
      // A refused play (iPhone Low Power Mode) just leaves the still showing.
      if (on && inView) v.play().catch(() => {});
      else v.pause();
    }
  }

  function describe() {
    button.setAttribute('aria-pressed', String(on));
    hint.textContent = on
      ? 'Press the sofa logo to turn the clips off.'
      : 'Press the sofa logo to turn the clips on.';
  }

  function rest() {
    if (on && mode() === 'spin' && !reduced.matches) {
      gsap.to(angle, { y: '+=360', duration: SPIN_SECONDS, ease: 'none', repeat: -1, onUpdate: turn });
    }
  }

  // Front of the logo means on, back means off. Always turns forward, at least a third of the way.
  function nextAngle() {
    const face = on ? 0 : 180;
    const from = angle.y + 120;
    return from + ((((face - from) % 360) + 360) % 360);
  }

  function setScreens(animate) {
    gsap.killTweensOf(screens);
    if (on) syncVideos();
    gsap.to(screens, {
      // With reduced motion the clips pause on their stills instead of going dark.
      opacity: on || reduced.matches ? 1 : 0,
      duration: animate ? 0.18 : 0,
      stagger: animate ? 0.09 : 0,
      ease: 'none',
      onComplete: syncVideos,
    });
  }

  function settle(animate) {
    flip?.kill();
    gsap.killTweensOf(angle);
    describe();
    if (!animate || reduced.matches) {
      angle.y = on || reduced.matches ? 0 : 180;
      turn();
      setScreens(false);
      rest();
      return;
    }
    flip = gsap.timeline({ onComplete: rest })
      .to(angle, { y: nextAngle(), duration: FLIP_SECONDS, ease: 'power3.inOut', onUpdate: turn })
      .call(setScreens, [true], FLIP_SECONDS / 2);
  }

  button.addEventListener('click', () => { on = !on; settle(true); });
  modes.addEventListener('change', () => { if (on) settle(true); });
  reduced.addEventListener('change', () => { on = !reduced.matches; settle(false); });

  const watcher = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncVideos();
  });
  watcher.observe(door);

  settle(false);
}

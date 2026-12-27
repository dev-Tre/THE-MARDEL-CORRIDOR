{
  const door = document.getElementById('door');
  const button = document.getElementById('switch');
  const logo = document.getElementById('logo');
  const hint = document.getElementById('hint');
  const screens = [...door.querySelectorAll('.screen')];
  const canvases = [...door.querySelectorAll('.static')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const SPIN_SECONDS = 14; // one full slow turn
  const WHIP = 14; // how many times faster the logo turns when pressed

  // The TV static: 26 frames in a 5 x 6 grid. The last frame is the dark screen.
  const FRAMES = 26;
  const COLUMNS = 5;
  const FRAME_WIDTH = 480;
  const FRAME_HEIGHT = 270;
  const FRAME_SECONDS = 0.06;

  let on = !reduced.matches;
  let inView = false;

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

  const angle = { y: 0 };
  const turn = () => { logo.style.transform = `rotateY(${angle.y}deg)`; };
  const spin = gsap.to(angle, {
    y: 360, duration: SPIN_SECONDS, ease: 'none', repeat: -1, onUpdate: turn, paused: true,
  });

  // power: 0 is the clip playing, FRAMES is the screen fully off.
  // Each screen starts one frame after the one above it.
  const power = { at: 0 };
  const END = FRAMES + screens.length - 1;
  const sheet = new Image();

  function drawStatic() {
    canvases.forEach((canvas, i) => {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const frame = Math.min(FRAMES, Math.floor(power.at) - i);
      if (frame < 1 || !sheet.naturalWidth) return;
      const n = frame - 1;
      const x = (n % COLUMNS) * FRAME_WIDTH + (FRAME_WIDTH - canvas.width) / 2;
      const y = Math.floor(n / COLUMNS) * FRAME_HEIGHT;
      ctx.globalAlpha = Math.min(1, frame / 3); // the first two frames let the clip show through
      ctx.drawImage(sheet, x, y, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
    });
  }
  sheet.onload = drawStatic;
  sheet.src = 'assets/tv-static.webp';

  function syncVideos() {
    const showing = reduced.matches ? on : power.at < END;
    for (const v of screens) {
      // A refused play (iPhone Low Power Mode) just leaves the still showing.
      if (showing && inView) v.play().catch(() => {});
      else v.pause();
    }
  }

  function describe() {
    button.setAttribute('aria-pressed', String(on));
    hint.textContent = on
      ? 'Press the sofa logo to turn the clips off.'
      : 'Press the sofa logo to turn the clips on.';
  }

  // With reduced motion there is no static and no spin: the clips play or pause on their stills.
  function reset() {
    on = !reduced.matches;
    gsap.killTweensOf([power, spin]);
    power.at = 0;
    drawStatic();
    spin.timeScale(1);
    if (reduced.matches) {
      spin.pause(0);
      turn();
    } else {
      spin.play();
    }
    describe();
    syncVideos();
  }

  function press() {
    on = !on;
    describe();
    if (reduced.matches) {
      syncVideos();
      return;
    }

    gsap.killTweensOf(spin);
    gsap.to(spin, {
      keyframes: [
        { timeScale: WHIP, duration: 0.25, ease: 'power2.out' },
        { timeScale: 1, duration: 0.95, ease: 'power2.out' },
      ],
    });

    const target = on ? 0 : END;
    gsap.killTweensOf(power);
    gsap.to(power, {
      at: target,
      duration: Math.abs(target - power.at) * FRAME_SECONDS,
      ease: 'none',
      onStart: syncVideos,
      onUpdate: drawStatic,
      onComplete: syncVideos,
    });
  }

  button.addEventListener('click', press);
  reduced.addEventListener('change', reset);

  const watcher = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncVideos();
  });
  watcher.observe(door);

  reset();
}

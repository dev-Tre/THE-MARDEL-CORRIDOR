import gsap from 'gsap';
import type { MountDoor } from './motion';
import { part, parts } from './motion';

const SPIN_SECONDS = 14; // one full slow turn
const WHIP = 14; // how many times faster the logo turns when pressed

// The TV static: 26 frames in a 5 x 6 grid. The last frame is the dark screen.
const FRAMES = 26;
const COLUMNS = 5;
const FRAME_WIDTH = 480;
const FRAME_HEIGHT = 270;
const FRAME_SECONDS = 0.06;

export const mountCinematography: MountDoor = (root, reduced) => {
  const button = part<HTMLButtonElement>(root, 'switch');
  const logo = part(root, 'logo');
  const clips = parts<HTMLVideoElement>(root, 'clip');
  const canvases = parts<HTMLCanvasElement>(root, 'static');

  let on = !reduced;
  let running = false;

  const spin = gsap.fromTo(logo, { rotationY: 0 }, { rotationY: 360, duration: SPIN_SECONDS, ease: 'none', repeat: -1, paused: true });

  // power: 0 is the clip playing, FRAMES is the screen fully off.
  // Each screen starts one frame after the one above it.
  const power = { at: 0 };
  const END = FRAMES + clips.length - 1;
  let sheet: HTMLImageElement | undefined;

  function drawStatic() {
    canvases.forEach((canvas, i) => {
      const pen = canvas.getContext('2d')!;
      pen.clearRect(0, 0, canvas.width, canvas.height);
      const frame = Math.min(FRAMES, Math.floor(power.at) - i);
      if (frame < 1 || !sheet?.naturalWidth) return;
      const n = frame - 1;
      const x = (n % COLUMNS) * FRAME_WIDTH + (FRAME_WIDTH - canvas.width) / 2;
      const y = Math.floor(n / COLUMNS) * FRAME_HEIGHT;
      pen.globalAlpha = Math.min(1, frame / 3); // the first two frames let the clip show through
      pen.drawImage(sheet, x, y, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
    });
  }

  function syncClips() {
    const showing = reduced ? on : power.at < END;
    for (const clip of clips) {
      // A refused play (iPhone Low Power Mode) just leaves the still showing.
      if (showing && running) clip.play().catch(() => {});
      else clip.pause();
    }
  }

  function describe() {
    button.setAttribute('aria-pressed', String(on));
  }

  function press() {
    on = !on;
    describe();
    if (reduced) {
      syncClips();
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
      onStart: syncClips,
      onUpdate: drawStatic,
      onComplete: syncClips,
    });
  }

  button.addEventListener('click', press);
  describe();

  return {
    setRunning(next) {
      running = next;
      if (running && !reduced) spin.play();
      else spin.pause();
      syncClips();
    },
    setNear(near) {
      // The static is only needed once the logo can be pressed.
      if (!near || sheet || reduced) return;
      sheet = new Image();
      sheet.onload = drawStatic;
      sheet.src = '/doors/cinematography/tv-static.webp';
    },
    dispose() {
      running = false;
      syncClips();
      button.removeEventListener('click', press);
      gsap.killTweensOf([power, spin]);
      spin.revert();
    },
  };
};

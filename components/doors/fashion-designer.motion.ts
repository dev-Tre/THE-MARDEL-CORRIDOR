import gsap from 'gsap';
import type { MountDoor } from './motion';
import { part } from './motion';
import s from './FashionDesigner.module.css';

// Everything below is measured on Tre's artboard, in its own pixels.
const WIDTH = 1125;
const HEIGHT = 2436;

// The tapes, back to front: every other one starts at the left edge, the rest at the right.
const TAPE_HEIGHT = 132.8;
const LEFT_TAPES = [256.9, 546.8, 836.8, 1125.7, 1417.9, 1713, 2017.5, 2321.9];
const RIGHT_TAPES_LOWER = 41.7;
const SLIDE = 460;

// The zipper: 32 teeth a side and a stop at the bottom of each.
const ZIP = { x: 860.5, y: 1051, width: 192, height: 638 };
const SPLIT = 1095; // where the slider parts the teeth
const TRAVEL = 400;

const share = (value: number, whole: number) => `${(value / whole) * 100}%`;

export const mountFashionDesigner: MountDoor = (root, reduced) => {
  const pull = part(root, 'pull');
  const added: HTMLElement[] = [];
  const listening = new AbortController();
  const { signal } = listening;

  function layTapes(parent: Element, before: Element | null, dx: number, dy: number) {
    LEFT_TAPES.forEach((bottom, row) => {
      for (const right of [false, true]) {
        const tape = document.createElement('i');
        tape.className = s.tape;
        tape.style.left = share((right ? -877.6 : 38.9) + dx, WIDTH);
        tape.style.top = share(bottom + (right ? RIGHT_TAPES_LOWER : 0) + dy - TAPE_HEIGHT, HEIGHT);
        tape.style.setProperty('--slope', right ? '2.653deg' : '-2.659deg');
        tape.style.setProperty('--pull', `${((right ? SLIDE : -SLIDE) / WIDTH) * 100}cqw`);
        tape.style.animationDelay = `${row * -0.7 - (right ? 0.35 : 0)}s`;
        parent.insertBefore(tape, before);
        added.push(tape);
      }
    });
  }
  const tapes = part(root, 'tapes');
  layTapes(tapes, tapes.firstElementChild, 0, 0);
  layTapes(part(root, 'hoodie'), null, 14.1, -94.5);

  const teeth: { tooth: HTMLElement; side: number; y: number; width: number }[] = [];
  function addTooth(name: string, side: number, x: number, y: number, width: number) {
    const tooth = new Image();
    tooth.src = `/doors/fashion/${name}.webp`;
    tooth.alt = '';
    tooth.style.left = share(x - ZIP.x, ZIP.width);
    tooth.style.top = share(y - ZIP.y, ZIP.height);
    tooth.style.width = share(width, ZIP.width);
    part(root, 'teeth').append(tooth);
    added.push(tooth);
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
    pull.style.transform = `translateY(${(slider.down / 264.5) * 100}%)`;
    for (const { tooth, side, y, width } of teeth) {
      const apart = Math.min(36, Math.max(0, SPLIT + slider.down - y) * 0.14);
      tooth.style.transform = apart ? `translateX(${((side * apart) / width) * 100}%)` : '';
    }
  }
  const unlock = gsap.timeline().to(slider, { down: TRAVEL, duration: reduced ? 0 : 1, ease: 'power2.inOut', onUpdate: slide });

  // Mannequins pose while a mouse is over them. A tap or a key press switches the pose on and off.
  const poses = ['heart', 'hips', 'wave'].map((name) => {
    const mannequin = part<HTMLButtonElement>(root, name);
    const pose = (up: boolean) => {
      mannequin.classList.toggle(s.up, up);
      mannequin.setAttribute('aria-pressed', String(up));
    };
    let pointer = '';
    mannequin.addEventListener('pointerdown', (event) => { pointer = event.pointerType; }, { signal });
    mannequin.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') pose(true); }, { signal });
    mannequin.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') pose(false); }, { signal });
    mannequin.addEventListener('click', (event) => {
      // detail is 0 when the press came from the keyboard.
      if (event.detail === 0 || pointer !== 'mouse') pose(mannequin.getAttribute('aria-pressed') !== 'true');
    }, { signal });
    return pose;
  });

  return {
    unlock,
    setNear(near) { if (!near) poses.forEach((pose) => pose(false)); },
    dispose() {
      listening.abort();
      unlock.pause(0).kill();
      slider.down = 0;
      slide();
      added.forEach((element) => element.remove());
    },
  };
};

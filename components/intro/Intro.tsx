'use client';

import gsap from 'gsap';
import { useEffect, useRef, type RefObject } from 'react';
import { STORY } from '@/components/doors/story.motion';
import { isIntroSeen } from '@/lib/intro-seen';
import s from './Intro.module.css';
import { SKETCH } from './sketch';
import { playStreaks } from './streaks';

const SCREENS = 4; // how many screens of scrolling the drawing takes
const { width: WIDTH, height: HEIGHT, tip: TIP } = STORY;

interface Props {
  reduced: boolean;
  /** The wall underneath, so the drawn door lands exactly on the real one. */
  wall: RefObject<HTMLElement | null>;
  onDone: () => void;
}

/** Streaks, ruled paper, then the visitor scrolls and Tre's pencil draws the Story door, which lifts off onto the wall. */
export function Intro({ reduced, wall, onDone }: Props) {
  const layer = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const streaks = useRef<HTMLCanvasElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLParagraphElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const door = useRef<HTMLDivElement>(null);
  const sketch = useRef<SVGSVGElement>(null);
  const painted = useRef<HTMLImageElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const pencil = useRef<HTMLImageElement>(null);
  const leave = useRef<() => void>(onDone);

  useEffect(() => {
    if (isIntroSeen()) return;
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    let story: gsap.core.Timeline | undefined;
    let stopStreaks: (() => void) | undefined;
    let left = false;
    const real = wall.current!.querySelector<HTMLElement>('[data-door="story"] [data-doorway]')!;

    leave.current = () => {
      if (left) return;
      left = true;
      gsap.to(layer.current, { autoAlpha: 0, duration: 0.4, onComplete: onDone });
    };

    const context = gsap.context(() => {
      if (reduced) {
        // No streaks and no drawing: the paper, then the wall.
        gsap.set(sheet.current, { visibility: 'visible' });
        gsap.delayedCall(2.4, () => leave.current());
        return;
      }
      gsap.set(pencil.current, { autoAlpha: 0 });
      stopStreaks = playStreaks(streaks.current!, () => {
        gsap.set(sheet.current, { visibility: 'visible' });
        gsap.set(layer.current, { background: 'transparent' });
        gsap.set(streaks.current, { display: 'none' });
        gsap.fromTo(title.current, { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.out' });
        gsap.set(hint.current, { opacity: 0.7 });
        story = drawing();
        spacer.current!.style.height = `${SCREENS * 100}lvh`;
        addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', onResize);
      });
    });

    /** Puts the drawing exactly over the real Story door. */
    function fit() {
      const box = real.getBoundingClientRect();
      Object.assign(door.current!.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` });
    }

    function drawing() {
      fit();
      const paths = [...sketch.current!.querySelectorAll('path')];
      const lengths = paths.map((path) => path.getTotalLength());
      paths.forEach((path, i) => { path.style.strokeDasharray = `${lengths[i]} ${lengths[i]}`; });

      // Long lines get less time than their length asks for, so the small ones on the face can be followed.
      const shares = lengths.map((length) => Math.sqrt(length));
      const total = shares.reduce((a, b) => a + b, 0);
      const hand = { drawn: 0 };
      const point = { x: 0, y: 0 };

      const place = () => gsap.set(pencil.current, { xPercent: ((point.x - TIP.x) / WIDTH) * 100, yPercent: ((point.y - TIP.y) / HEIGHT) * 100 });
      const draw = () => {
        let before = 0;
        paths.forEach((path, i) => {
          const done = gsap.utils.clamp(0, 1, (hand.drawn * total - before) / shares[i]);
          path.style.strokeDashoffset = String(lengths[i] * (1 - done));
          path.style.visibility = done > 0 ? 'visible' : 'hidden';
          if (done > 0) Object.assign(point, { x: path.getPointAtLength(lengths[i] * done).x, y: path.getPointAtLength(lengths[i] * done).y });
          before += shares[i];
        });
        place();
      };
      draw();
      const first = paths[0].getPointAtLength(0);
      const lastPath = paths[paths.length - 1];
      const end = lastPath.getPointAtLength(lengths[lengths.length - 1]);

      const others = [...wall.current!.querySelectorAll<HTMLElement>('[data-door]:not([data-door="story"])')];
      const words = wall.current!.querySelectorAll('header, [data-hello] > *, [data-index] ol');
      const middle = window.innerWidth / 2;
      const away = others.map((other) => (other.getBoundingClientRect().left < middle ? -1 : 1) * window.innerWidth);

      return gsap.timeline({ paused: true, defaults: { ease: 'none' } })
        // The page moves up to its empty half.
        .to(sheet.current, { yPercent: -50, duration: 2 }, 0)
        .set(title.current, { autoAlpha: 0 }, 2)
        .to(hint.current, { autoAlpha: 0, duration: 0.3 }, 2)
        // The pencil comes in and draws.
        .set(pencil.current, { autoAlpha: 1 }, 1.4)
        .fromTo(point, { x: first.x + 900, y: first.y + 900 }, { x: first.x, y: first.y, duration: 0.8, ease: 'power2.out', immediateRender: false, onUpdate: place }, 1.4)
        .to(hand, { drawn: 1, duration: 5, onUpdate: draw }, 2.2)
        // It goes to its own place on the door, and the door fills in under it.
        .fromTo(point, { x: end.x, y: end.y }, { x: TIP.x, y: TIP.y, duration: 0.7, ease: 'power2.inOut', immediateRender: false, onUpdate: place }, 7.2)
        .to(painted.current, { opacity: 1, duration: 0.7 }, 7.3)
        .to(sketch.current, { opacity: 0, duration: 0.3 }, 7.9)
        // The door lifts off the page, the page falls away, and the wall opens on both sides.
        .set(real, { visibility: 'hidden' }, 0)
        .fromTo(others, { x: (i: number) => away[i] }, { x: 0, duration: 1.5, ease: 'power2.out' }, 8.6)
        .to(skip.current, { autoAlpha: 0, duration: 0.2 }, 9.4)
        .fromTo(words, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 9.6)
        .to(door.current, { scale: 1.06, transformOrigin: '50% 100%', filter: 'drop-shadow(14px 18px 16px rgb(40 30 20 / 34%))', duration: 0.5, ease: 'power2.out' }, 8.1)
        .to(sheet.current, { yPercent: 52, rotation: 2.5, duration: 1.2, ease: 'power2.in' }, 8.5)
        .to(door.current, { scale: 1, filter: 'drop-shadow(6px 6px 6px rgb(40 30 20 / 16%))', duration: 0.4, ease: 'power2.in' }, 9.7);
    }

    function onScroll() {
      if (!story || left) return;
      const progress = gsap.utils.clamp(0, 1, window.scrollY / (document.documentElement.scrollHeight - window.innerHeight - 2));
      gsap.to(story, {
        progress,
        duration: 0.5,
        ease: 'power2.out',
        overwrite: true,
        onComplete: () => {
          if (progress < 1 || left) return;
          left = true;
          onDone();
        },
      });
    }

    function onResize() {
      const progress = story?.progress() ?? 0;
      context.add(() => {
        story?.pause(0).revert();
        story = drawing().progress(progress);
      });
    }

    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') leave.current(); };
    addEventListener('keydown', onKey);

    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onResize);
      stopStreaks?.();
      if (story) gsap.killTweensOf(story);
      context.revert();
    };
  }, [onDone, reduced, wall]);

  return (
    <div data-intro-layer>
      <div ref={spacer} aria-hidden="true" />
      <div ref={layer} className={s.layer}>
        <canvas ref={streaks} className={s.streaks} aria-hidden="true" />
        <div ref={sheet} className={s.sheet}>
          {[14, 45, 76, 114, 145, 176].map((top) => <span key={top} className={s.hole} style={{ top: `${top}svh` }} />)}
          <p ref={title} className={s.title}>“PORTFOLIO”</p>
        </div>
        <p ref={hint} className={`${s.hint} pixel`}>Scroll</p>
        <div ref={door} className={s.door} aria-hidden="true">
          <img ref={painted} className={s.painted} src="/doors/story/door.webp" alt="" />
          <svg ref={sketch} className={s.sketch} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
            {SKETCH.map((line) => <path key={line} d={line} visibility="hidden" />)}
          </svg>
          <img ref={pencil} src="/doors/story/pencil.webp" alt="" style={{ visibility: 'hidden' }} />
        </div>
      </div>
      <button ref={skip} type="button" className={`${s.skip} pixel`} onClick={() => leave.current()}>Skip intro</button>
    </div>
  );
}

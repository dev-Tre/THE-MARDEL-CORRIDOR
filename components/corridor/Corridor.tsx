'use client';

import gsap from 'gsap';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Door } from '@/components/doors/Door';
import { Clock } from '@/components/global/Clock';
import { Intro } from '@/components/intro/Intro';
import { corridor } from '@/content/corridor';
import { markIntroSeen, replayIntro, useIntroSeen } from '@/lib/intro-seen';
import { rooms, type RoomSlug } from '@/lib/rooms';
import { scramble } from '@/lib/scramble';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import s from './Corridor.module.css';

const HOME: RoomSlug = 'story';
const PHONE = 760;
const { greeting } = corridor;

const number = (i: number) => String(i + 1).padStart(2, '0');
const inAddress = () => rooms.find(({ slug }) => location.hash === `#${slug}`)?.slug;

/**
 * The wall. The page scrolls down, the wall moves sideways.
 * camera.center is the point of the wall in the middle of the screen; camera.near goes from 0, on the wall, to 1, up close.
 */
export function Corridor() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const introSeen = useIntroSeen();
  const [active, setActive] = useState<RoomSlug>(HOME);
  const [near, setNear] = useState<RoomSlug | null>(null);
  const [opening, setOpening] = useState(false);

  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const hello = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const spots = useRef(new Map<RoomSlug, HTMLElement>());
  const camera = useRef({ center: 0, near: 0 });
  const nearDoor = useRef<RoomSlug | null>(null);
  const introPlaying = useRef(true);

  const centerOf = useCallback((slug: RoomSlug) => {
    const spot = spots.current.get(slug)!;
    return spot.offsetLeft + spot.offsetWidth / 2;
  }, []);
  /** The doors as they stand, left to right. On a phone Story comes first. */
  const inOrder = useCallback(() => rooms.map(({ slug }) => slug).sort((a, b) => centerOf(a) - centerOf(b)), [centerOf]);

  const draw = useCallback(() => {
    const wide = stage.current!.clientWidth;
    const tall = stage.current!.clientHeight;
    const track = scene.current!.firstElementChild as HTMLElement;
    const line = track.offsetHeight;
    const { center, near: t } = camera.current;

    let zoom = 1;
    let floor = line;
    if (nearDoor.current) {
      // Up close the door fills the height, with room underneath for the words on a phone.
      const door = spots.current.get(nearDoor.current)!;
      const phone = wide <= PHONE;
      const under = phone ? 170 : 40;
      const room = { width: Math.min(wide - 40, 460), height: Math.min(tall - under - 64, 1000) };
      const target = Math.min(room.width / door.offsetWidth, room.height / door.offsetHeight);
      zoom = gsap.utils.interpolate(1, target, t);
      floor = gsap.utils.interpolate(line, tall - under, t);
      if (panel.current) panel.current.style.left = `${wide / 2 + (door.offsetWidth * target) / 2 + 40}px`;
    }
    scene.current!.style.transform = `translate(${wide / 2 - center * zoom}px, ${floor - line * zoom}px) scale(${zoom})`;
    hello.current!.style.opacity = String(Math.max(0, 1 - Math.abs(center - centerOf(HOME)) / 220) * (1 - t));
  }, [centerOf]);

  /** Reads the wall's place from the scroll bar. */
  const follow = useCallback(() => {
    if (introPlaying.current || nearDoor.current) return;
    const order = inOrder();
    camera.current.center = centerOf(order[0]) + window.scrollY;
    draw();
    const { center } = camera.current;
    setActive(order.reduce((best, slug) => (Math.abs(centerOf(slug) - center) < Math.abs(centerOf(best) - center) ? slug : best)));
  }, [centerOf, draw, inOrder]);

  const goTo = useCallback((slug: RoomSlug, smooth = true) => {
    window.scrollTo({ top: centerOf(slug) - centerOf(inOrder()[0]), behavior: smooth && !reduced ? 'smooth' : 'instant' });
  }, [centerOf, inOrder, reduced]);

  // The page is as tall as the wall is long. The intro brings its own height.
  useLayoutEffect(() => {
    introPlaying.current = !introSeen;
    if (!introSeen) {
      spacer.current!.style.height = '0';
      camera.current.center = centerOf(HOME);
      draw();
      const redraw = () => { camera.current.center = centerOf(HOME); draw(); };
      addEventListener('resize', redraw);
      return () => removeEventListener('resize', redraw);
    }

    history.scrollRestoration = 'manual';
    let place: RoomSlug = inAddress() ?? HOME;
    const measure = () => {
      const order = inOrder();
      const length = centerOf(order[order.length - 1]) - centerOf(order[0]);
      spacer.current!.style.height = `${window.innerHeight + length}px`;
    };
    measure();
    goTo(place, false);
    follow();

    const onScroll = () => { follow(); };
    let width = window.innerWidth;
    const onResize = () => {
      // A phone's address bar changes only the height; that must not move the visitor along the wall.
      if (window.innerWidth !== width) {
        width = window.innerWidth;
        place = nearDoor.current ?? inOrder().reduce((a, b) => (Math.abs(centerOf(b) - camera.current.center) < Math.abs(centerOf(a) - camera.current.center) ? b : a));
        measure();
        goTo(place, false);
        camera.current.center = centerOf(place);
      }
      follow();
      draw();
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onResize);
    };
  }, [centerOf, draw, follow, goTo, inOrder, introSeen]);

  // The door in view decodes its name.
  useEffect(() => {
    if (!introSeen || reduced) return;
    const label = spots.current.get(active)?.querySelector<HTMLElement>('[data-name]');
    if (label) scramble(label, label.dataset.name!);
  }, [active, introSeen, reduced]);

  const moveCamera = useCallback((slug: RoomSlug | null) => {
    const { current: view } = camera;
    gsap.killTweensOf(view);
    if (slug) {
      nearDoor.current = slug;
      goTo(slug, false);
    }
    gsap.to(view, {
      center: centerOf(slug ?? nearDoor.current ?? HOME),
      near: slug ? 1 : 0,
      duration: reduced ? 0 : 0.9,
      ease: 'power3.inOut',
      onUpdate: draw,
      onComplete: () => {
        if (!slug) nearDoor.current = null;
        draw();
      },
    });
  }, [centerOf, draw, goTo, reduced]);

  // Walking up to a door is a step in the browser's history, so Back steps away from it.
  function approach(slug: RoomSlug) {
    history.pushState({ door: slug }, '', `#${slug}`);
    router.prefetch(`/rooms/${slug}`);
    setNear(slug);
    moveCamera(slug);
  }

  const stepBack = useCallback(() => {
    if (history.state?.door) history.back();
  }, []);

  useEffect(() => {
    const onPop = () => {
      const slug = (history.state?.door ?? null) as RoomSlug | null;
      setOpening(false);
      setNear(slug);
      if (slug || nearDoor.current) moveCamera(slug);
    };
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, [moveCamera]);

  function replay() {
    // Without the door in the address, the wall ends on Story, where the intro leaves off.
    history.replaceState(null, '', location.pathname);
    setActive(HOME);
    replayIntro();
  }

  // Up close the page stays put, and the panel takes the keyboard.
  useEffect(() => {
    document.documentElement.style.overflow = near ? 'hidden' : '';
    if (near) panel.current?.querySelector('button')?.focus({ preventScroll: true });
    return () => { document.documentElement.style.overflow = ''; };
  }, [near]);

  // Arrow keys walk door to door, a sideways swipe on a trackpad moves the wall, and Escape steps back.
  useEffect(() => {
    if (!introSeen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && near) stepBack();
      if (near || event.altKey || event.ctrlKey || event.metaKey) return;
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      const order = inOrder();
      const next = order[gsap.utils.clamp(0, order.length - 1, order.indexOf(active) + step)];
      goTo(next);
    };
    const onWheel = (event: WheelEvent) => {
      if (near || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      window.scrollBy(0, event.deltaX);
    };
    addEventListener('keydown', onKey);
    addEventListener('wheel', onWheel, { passive: false });
    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('wheel', onWheel);
    };
  }, [active, goTo, inOrder, introSeen, near, stepBack]);

  // A finger can also push the wall sideways. Up and down is the browser's own scrolling.
  useEffect(() => {
    const { current: surface } = stage;
    if (!introSeen || near || !surface) return;
    const glide = { at: 0 };
    let last: { x: number; time: number } | null = null;
    let speed = 0;
    let moved = 0;
    const down = (event: PointerEvent) => {
      gsap.killTweensOf(glide);
      if (event.pointerType === 'mouse') return;
      last = { x: event.clientX, time: event.timeStamp };
      speed = 0;
      moved = 0;
    };
    const move = (event: PointerEvent) => {
      if (!last) return;
      const dx = event.clientX - last.x;
      moved += Math.abs(dx);
      speed = dx / Math.max(1, event.timeStamp - last.time);
      last = { x: event.clientX, time: event.timeStamp };
      if (moved > 6) window.scrollBy(0, -dx);
    };
    const up = () => {
      if (!last) return;
      last = null;
      if (moved <= 6 || reduced) return;
      glide.at = window.scrollY;
      gsap.to(glide, { at: glide.at - speed * 320, duration: 0.8, ease: 'power3.out', onUpdate: () => window.scrollTo(0, glide.at) });
    };
    // A push that ends on a door is not a press.
    const click = (event: MouseEvent) => {
      if (moved > 6 && event.detail > 0) event.stopPropagation();
      moved = 0;
    };
    surface.addEventListener('pointerdown', down);
    surface.addEventListener('pointermove', move);
    surface.addEventListener('pointerup', up);
    surface.addEventListener('pointercancel', () => { last = null; });
    surface.addEventListener('click', click, true);
    return () => {
      gsap.killTweensOf(glide);
      surface.removeEventListener('pointerdown', down);
      surface.removeEventListener('pointermove', move);
      surface.removeEventListener('pointerup', up);
      surface.removeEventListener('click', click, true);
    };
  }, [introSeen, near, reduced]);

  // Doors lean up to 4 degrees with a mouse.
  useEffect(() => {
    const { current: surface } = scene;
    if (reduced || near || !surface || !matchMedia('(hover: hover)').matches) return;
    const lean = { by: 0 };
    const onMove = (event: PointerEvent) => {
      gsap.to(lean, {
        by: (event.clientX / window.innerWidth - 0.5) * 8,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: () => surface.style.setProperty('--lean', `${lean.by.toFixed(2)}deg`),
      });
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => {
      removeEventListener('pointermove', onMove);
      gsap.killTweensOf(lean);
      surface.style.removeProperty('--lean');
    };
  }, [near, reduced]);

  // Once a door has swung open, its room grows from the doorway to the whole screen.
  function enter(slug: RoomSlug) {
    const cover = veil.current!;
    const { top, right, bottom, left } = spots.current.get(slug)!.querySelector('[data-doorway]')!.getBoundingClientRect();
    const go = () => router.push(`/rooms/${slug}`);
    cover.style.background = rooms.find((room) => room.slug === slug)!.color;
    cover.hidden = false;
    if (reduced) {
      go();
      return;
    }
    gsap.fromTo(cover,
      { clipPath: `inset(${top}px ${window.innerWidth - right}px ${window.innerHeight - bottom}px ${left}px)` },
      { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.6, ease: 'power3.inOut', onComplete: go });
  }

  const nearRoom = rooms.find(({ slug }) => slug === near);

  return (
    <>
      <div ref={spacer} aria-hidden="true" />
      <div ref={stage} className={s.stage} inert={!introSeen}>
        <main>
          <div ref={scene} className={s.scene}>
            <div className={s.track}>
              {rooms.map((room, i) => (
                <section
                  key={room.slug}
                  data-door={room.slug}
                  ref={(spot) => { if (spot) spots.current.set(room.slug, spot); }}
                  className={[
                    s.spot,
                    room.slug === HOME && s.story,
                    room.slug === active && s.active,
                    room.slug === near && s.near,
                    near && room.slug !== near && s.away,
                  ].filter(Boolean).join(' ')}
                  onFocus={(event) => {
                    // Moving with the Tab key brings each door to the middle.
                    if (!near && event.target.matches(':focus-visible')) goTo(room.slug);
                  }}
                  onPointerEnter={(event) => {
                    const label = event.currentTarget.querySelector<HTMLElement>('[data-name]');
                    if (event.pointerType === 'mouse' && !reduced && label) scramble(label, label.dataset.name!);
                  }}
                >
                  <div className={s.contact} />
                  <div className={s.lean}>
                    <div className={s.step}>
                      <Door
                        room={room}
                        near={near === room.slug}
                        opening={opening && near === room.slug}
                        reduced={reduced}
                        onApproach={() => approach(room.slug)}
                        onOpen={() => setOpening(true)}
                        onOpened={() => enter(room.slug)}
                      />
                    </div>
                  </div>
                  <p className={`${s.label} pixel`} aria-hidden="true">
                    <span className={s.number}>{number(i)} {'//'} </span><span data-name={room.name}>{room.name}</span>
                  </p>
                </section>
              ))}
            </div>
          </div>
          <div className={s.line} style={{ visibility: near ? 'hidden' : undefined }} />

          <div ref={hello} data-hello className={s.greeting}>
            <h1 className="text-[clamp(40px,4.45vw,64px)] font-bold leading-[.88] tracking-[-.03em]">{greeting.headline}</h1>
            <p className="mt-5 text-base leading-[1.45] min-[1200px]:text-lg">
              {greeting.before}<em className="font-serif text-[1.08em]" style={{ '--soft': 100, fontVariationSettings: "'SOFT' 100" } as CSSProperties}>{greeting.accent}</em>{greeting.after}
            </p>
          </div>

          <nav aria-label="Doors" data-index className={s.index} inert={near !== null} style={{ opacity: near ? 0 : undefined }}>
            <ol className="pixel text-sm leading-[1.55]">
              {rooms.map(({ slug, name }, i) => (
                <li key={slug}>
                  <button
                    type="button"
                    aria-current={slug === active ? 'true' : undefined}
                    className="cursor-pointer uppercase opacity-60 transition-opacity hover:opacity-100 aria-[current]:opacity-100"
                    onClick={() => goTo(slug)}
                  >
                    <span className="inline-block w-[2.2em] text-left">{number(i)}</span>{name}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          {nearRoom && (
            <div ref={panel} className={`${s.panel} max-[760px]:!top-auto top-1/2 min-[761px]:-translate-y-1/2`}>
              <h2 className="text-[32px] font-bold leading-[1.05] tracking-[-.03em]">{nearRoom.name}</h2>
              <p className="mt-2 text-base leading-snug">{nearRoom.hint}</p>
              <div className="mt-4 flex gap-5 text-base font-semibold">
                <button type="button" className="cursor-pointer underline underline-offset-4" onClick={() => setOpening(true)} disabled={opening}>
                  {opening ? 'Opening' : 'Open the door'}
                </button>
                <button type="button" className="cursor-pointer underline underline-offset-4" onClick={stepBack}>Step back</button>
              </div>
            </div>
          )}
        </main>

        <header className="absolute inset-x-0 top-0 flex items-center justify-between whitespace-nowrap px-5 py-4">
          <span className="text-xs font-semibold uppercase tracking-[.06em]">{corridor.title}</span>
          {introSeen && !near && (
            <button type="button" className="pixel relative cursor-pointer p-2 text-[13px] opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100" onClick={replay}>Replay<span className="max-[430px]:sr-only"> intro</span></button>
          )}
          <Clock />
        </header>
      </div>
      {!introSeen && <Intro reduced={reduced} wall={stage} onDone={markIntroSeen} />}
      <div ref={veil} className={s.veil} hidden />
    </>
  );
}

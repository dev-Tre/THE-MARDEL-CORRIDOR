'use client';

import gsap from 'gsap';
import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import type { Room } from '@/lib/rooms';
import { FACES } from '.';
import s from './Door.module.css';
import type { DoorMotion } from './motion';

const ARTBOARD = { width: 1125, height: 2436 };
const percent = (value: number) => `${(value * 100).toFixed(3)}%`;

interface Props {
  room: Room;
  /** The visitor has walked up to this door. */
  near: boolean;
  opening: boolean;
  reduced: boolean;
  onApproach: () => void;
  onOpen: () => void;
  onOpened: () => void;
}

export function Door({ room, near, opening, reduced, onApproach, onOpen, onOpened }: Props) {
  const { Face, mount } = FACES[room.slug];
  const { door, artboard = ARTBOARD } = room;
  const doorway = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const motion = useRef<DoorMotion | undefined>(undefined);
  const swing = useRef<gsap.core.Timeline | undefined>(undefined);
  const opened = useRef(onOpened);

  useEffect(() => { opened.current = onOpened; });

  useEffect(() => {
    const root = doorway.current!;
    const [behind, leaf] = root.children;
    const parts = mount?.(face.current!, reduced);
    motion.current = parts;

    const timeline = gsap.timeline({ paused: true, onComplete: () => opened.current() });
    if (parts?.unlock) timeline.add(parts.unlock);
    timeline.set(behind, { opacity: 1 });
    if (reduced) timeline.to(leaf, { opacity: 0, duration: 0.3 });
    else timeline.to(leaf, { rotationY: 82, duration: 1, ease: 'power2.inOut' }, '+=0.05');
    swing.current = timeline;

    // Only doors on the screen move.
    const watcher = new IntersectionObserver(([entry]) => {
      root.dataset.running = String(entry.isIntersecting);
      parts?.setRunning?.(entry.isIntersecting);
    });
    watcher.observe(root);

    return () => {
      watcher.disconnect();
      timeline.pause(0).kill();
      parts?.dispose();
    };
  }, [mount, reduced]);

  useEffect(() => { motion.current?.setNear?.(near); }, [near, reduced]);

  useEffect(() => {
    if (opening) swing.current?.timeScale(1).play();
    else swing.current?.pause(0);
  }, [opening, reduced]);

  function press(event: MouseEvent) {
    if (!near) return;
    if (opening) {
      // Pressing again while it opens skips ahead.
      swing.current?.timeScale(5);
      return;
    }
    const target = event.target as Element;
    const knob = face.current!.querySelector('[data-knob]');
    if (knob ? knob.contains(target) : !target.closest('button')) onOpen();
  }

  const knobbed = room.slug === 'fashion-designer' || room.slug === 'photographer';
  const placement: CSSProperties = {
    left: percent(-door.x / door.width),
    top: percent(-door.y / door.height),
    width: percent(artboard.width / door.width),
    aspectRatio: `${artboard.width} / ${artboard.height}`,
  };

  return (
    <div
      ref={doorway}
      data-doorway
      data-running="false"
      className={[s.doorway, near && s.near, knobbed && s.knobbed].filter(Boolean).join(' ')}
      style={{ aspectRatio: `${door.width} / ${door.height}` }}
      onClick={press}
    >
      <div className={s.room} style={{ background: room.color, borderRadius: room.radius }} />
      <div className={s.leaf}>
        <div ref={face} className={s.face} style={placement} inert={!near}><Face /></div>
      </div>
      {!near && (
        <button type="button" className={s.cover} style={{ borderRadius: room.radius }} aria-label={`${room.name}: walk up to the door`} onClick={onApproach} />
      )}
    </div>
  );
}

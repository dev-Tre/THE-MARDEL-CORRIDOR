'use client';

import { useEffect, useRef } from 'react';

/** The visitor's own local time. */
export function Clock() {
  const clock = useRef<HTMLTimeElement>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZoneName: 'short' });
    const tick = () => { if (clock.current) clock.current.textContent = format.format(new Date()); };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return <time ref={clock} role="timer" aria-live="off" aria-label="Your local time" className="pixel text-[13px] tabular-nums">--:--:--</time>;
}

import s from './Engineer.module.css';

export function Engineer() {
  return (
    <>
      <img className={s.full} src="/doors/engineer/door.webp" alt="" />
      <img className={s.letter} src="/doors/engineer/trevon-t.webp" alt="" style={{ left: '12.711%', top: '30.501%', width: '9.778%', animationDelay: '-4.63s' }} />
      <img className={s.letter} src="/doors/engineer/trevon-r.webp" alt="" style={{ left: '23.378%', top: '29.844%', width: '12.089%', animationDelay: '-4.24s' }} />
      <img className={s.letter} src="/doors/engineer/trevon-e.webp" alt="" style={{ left: '36.356%', top: '29.187%', width: '12.533%', animationDelay: '-3.81s' }} />
      <img className={s.letter} src="/doors/engineer/trevon-v.webp" alt="" style={{ left: '49.689%', top: '29.187%', width: '14.400%', animationDelay: '-3.35s' }} />
      <img className={s.letter} src="/doors/engineer/trevon-o.webp" alt="" style={{ left: '65.156%', top: '31.568%', width: '12.178%', animationDelay: '-2.88s' }} />
      <img className={s.letter} src="/doors/engineer/trevon-n.webp" alt="" style={{ left: '78.133%', top: '31.363%', width: '12.178%', animationDelay: '-2.46s' }} />
      <img className={s.letter} src="/doors/engineer/lamb-l.webp" alt="" style={{ left: '12.711%', top: '37.685%', width: '12.089%', animationDelay: '-4.59s' }} />
      <img className={s.letter} src="/doors/engineer/lamb-a.webp" alt="" style={{ left: '25.511%', top: '37.808%', width: '12.444%', animationDelay: '-4.17s' }} />
      <img className={s.letter} src="/doors/engineer/lamb-m.webp" alt="" style={{ left: '39.022%', top: '37.767%', width: '14.400%', animationDelay: '-3.70s' }} />
      <img className={s.letter} src="/doors/engineer/lamb-b.webp" alt="" style={{ left: '54.400%', top: '37.726%', width: '12.267%', animationDelay: '-3.23s' }} />
      <svg className={s.full} viewBox="0 0 1125 2436" aria-hidden="true">
        <path className={s.trace} data-part="trace" pathLength="1" transform="translate(151.6 445.4)" d="M0 -0 4 -5.6 8 -10.6 12 -14.6 16 -17.1 20 -18 24 -17.1 28 -14.6 32 -10.6 36 -5.6 40 -0 44 5.6 48 10.6 52 14.6 56 17.1 60 18 64 17.1 68 14.6 72 10.6 76 5.6 80 -0 84 -5.6 88 -10.6 92 -14.6 96 -17.1 100 -18 104 -17.1 108 -14.6 112 -10.6 116 -5.6 120 -0 124 5.6 128 10.6 132 14.6 136 17.1 140 18 144 17.1 148 14.6 152 10.6 156 5.6 160 -0 164 -5.6 168 -10.6 172 -14.6 176 -17.1 180 -18 184 -17.1 188 -14.6 192 -10.6 196 -5.6 200 -0 204 5.6 208 10.6 212 14.6 216 17.1 220 18 224 17.1 228 14.6 232 10.6 236 5.6 240 -0 244 -5.6 248 -10.6 252 -14.6 256 -17.1 260 -18 264 -17.1 268 -14.6 272 -10.6 276 -5.6 280 -0 284 -5.6 288 -10.6 292 -14.6 296 -17.1 300 -18 304 -17.1 308 -14.6 312 -10.6 316 -5.6 320 -0 324 -5.6 328 -10.6 332 -14.6 336 -17.1 340 -18 344 -17.1 348 -14.6 352 -10.6 356 -5.6 360 -0 364 -5.6 368 -10.6 372 -14.6 376 -17.1 380 -18 384 -17.1 388 -14.6 392 -10.6 396 -5.6 400 -0 404 -5.6 408 -10.6 412 -14.6 416 -17.1 420 -18 424 -17.1 428 -14.6 432 -10.6 436 -5.6 440 -0 444 -5.6 448 -10.6 452 -14.6 456 -17.1 460 -18 464 -17.1 468 -14.6 472 -10.6 476 -5.6 480 -0 484 -5.6 488 -10.6 492 -14.6 496 -17.1 510 -18 825 -18" />
        <g className={s.leds} data-part="leds">
          <path d="M0 0h2v2M-10 14 2 0M-14 -4h2v2M-24 10 -12 -4" transform="translate(829.6 282.4)" />
          <path d="M0 0h2v2M-10 14 2 0M-14 -4h2v2M-24 10 -12 -4" transform="translate(879.6 282.4)" />
          <path d="M0 0h2v2M-10 14 2 0M-14 -4h2v2M-24 10 -12 -4" transform="translate(929.6 282.4)" />
        </g>
        <circle className={s.alarm} data-part="alarm" cx="757.6" cy="325.4" r="11" />
        {/* The current's route: out of the source, through the parts, back along the bottom. */}
        <path data-part="wire" d="M231 325.4H973V401.4H197V359" />
        <g className={s.current} data-part="current">
          <circle cx="301.6" cy="325.4" r="7" />
          <circle cx="453.6" cy="325.4" r="7" />
          <circle cx="793.6" cy="325.4" r="7" />
        </g>
        <g className={s.bands} data-part="bands">
          <path d="M0 0C0 0 -69.1 19.5 0 34.2C0 34.2 199.8 81.8 507.8 34.8C511.2 34.3 514.4 32.7 516.7 30.1C521 25.4 522.9 17.3 498.7 9.3" transform="translate(315.2 1683.05)" />
          <path d="M0 0C0 0 -69.1 19.5 0 34.2C0 34.2 199.8 81.8 507.8 34.8C511.2 34.3 514.4 32.7 516.7 30.1C521 25.4 522.9 17.3 498.7 9.3" transform="translate(315.2 1657.24)" />
          <path d="M0 0C0 0 -69.1 19.5 0 34.2C0 34.2 199.8 81.8 507.8 34.8C511.2 34.3 514.4 32.7 516.7 30.1C521 25.4 522.9 17.3 498.7 9.3" transform="translate(315.2 1628.75)" />
          <path d="M0 0C0 0 -69.1 19.5 0 34.2C0 34.2 199.8 81.8 507.8 34.8C511.2 34.3 514.4 32.7 516.7 30.1C521 25.4 522.9 17.3 498.7 9.3" transform="translate(315.2 1597.12)" />
        </g>
      </svg>
    </>
  );
}

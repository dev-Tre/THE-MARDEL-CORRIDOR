import gsap from 'gsap';
import type { MountDoor } from './motion';
import { part } from './motion';

/** The shutter presses in and the viewfinder blinks like a camera taking the picture. The photos and the head are CSS. */
export const mountPhotographer: MountDoor = (root) => {
  const cap = part(root, 'cap');
  const blink = part(root, 'blink');
  const unlock = gsap.timeline()
    .to(cap, { scale: 0.88, duration: 0.09, ease: 'power2.out' })
    .to(blink, { opacity: 1, duration: 0.05 })
    .to(cap, { scale: 1, duration: 0.22, ease: 'power2.out' })
    .to(blink, { opacity: 0, duration: 0.16 }, '<0.03');
  return { unlock, dispose: () => { unlock.revert(); } };
};

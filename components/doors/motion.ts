import type gsap from 'gsap';

export interface DoorMotion {
  /** What the knob does before the door swings: the zipper, the shutter, the pencil. */
  unlock?: gsap.core.Timeline;
  /** Called when the door comes on or off the screen. */
  setRunning?: (running: boolean) => void;
  /** Called when the visitor walks up to the door or steps back from it. */
  setNear?: (near: boolean) => void;
  dispose: () => void;
}

export type MountDoor = (root: HTMLElement, reduced: boolean) => DoorMotion;

/** Finds a part of a door by its data-part name. */
export function part<T extends Element = HTMLElement>(root: HTMLElement, name: string) {
  const found = root.querySelector<T>(`[data-part="${name}"]`);
  if (!found) throw new Error(`This door has no part called ${name}`);
  return found;
}

export const parts = <T extends Element = HTMLElement>(root: HTMLElement, name: string) =>
  [...root.querySelectorAll<T>(`[data-part="${name}"]`)];

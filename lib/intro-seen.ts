'use client';

import { useSyncExternalStore } from 'react';
import { KEY } from './intro-script';

const listeners = new Set<() => void>();

function subscribe(changed: () => void) {
  listeners.add(changed);
  return () => { listeners.delete(changed); };
}

export const isIntroSeen = () => document.documentElement.dataset.intro === 'seen';

export function markIntroSeen() {
  document.documentElement.dataset.intro = 'seen';
  try {
    localStorage.setItem(KEY, 'seen');
  } catch {
    // Private windows can refuse storage. The intro then simply plays again next time.
  }
  listeners.forEach((changed) => changed());
}

export const useIntroSeen = () => useSyncExternalStore(subscribe, isIntroSeen, () => false);

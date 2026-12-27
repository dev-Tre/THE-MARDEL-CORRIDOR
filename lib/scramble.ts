const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*+';
const running = new WeakMap<HTMLElement, ReturnType<typeof setInterval>>();

/** Decodes a label like a cipher, left to right. Returns nothing; the label always ends on its own words. */
export function scramble(label: HTMLElement, words: string) {
  const STEPS = 16;
  let step = 0;
  clearInterval(running.get(label));
  const timer = setInterval(() => {
    step++;
    label.textContent = step >= STEPS
      ? words
      : [...words].map((letter, i) => (
        letter === ' ' || letter === '/' || i < (step * words.length) / STEPS
          ? letter
          : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      )).join('');
    if (step >= STEPS) clearInterval(timer);
  }, 40);
  running.set(label, timer);
}

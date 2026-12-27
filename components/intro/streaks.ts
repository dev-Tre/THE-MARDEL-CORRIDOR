import gsap from 'gsap';

// Colored light rushing past, which slows down and straightens into the blue lines of ruled paper.
const COLORS = ['#3f7bff', '#e08a3c', '#f0c96a', '#1fa37c', '#d51f26', '#8fb4ff'];
const NIGHT = '#14110f';
const PAPER = '#f7f2e6';
const RULE = '#9fb7d9';
const RULE_GAP = 40; // the same spacing as the sheet in Intro.module.css
const RULE_OFFSET = 39;
const RUSH_SECONDS = 1.5;
const SETTLE_SECONDS = 1.3;

/** Plays once on the canvas and calls done when only the ruled lines are left. Returns a way to stop it. */
export function playStreaks(canvas: HTMLCanvasElement, done: () => void) {
  const pen = canvas.getContext('2d')!;
  const scale = Math.min(devicePixelRatio, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * scale;
  canvas.height = height * scale;
  pen.scale(scale, scale);

  const rules = Math.ceil(height / RULE_GAP);
  const streaks = Array.from({ length: rules + Math.round(height / 6) }, (_, i) => {
    const ruled = i < rules;
    return {
      ruled,
      y: Math.random() * height,
      ruleY: i * RULE_GAP + RULE_OFFSET,
      x: Math.random() * width * 2 - width,
      length: width * gsap.utils.random(0.25, 0.9),
      speed: width * gsap.utils.random(1.6, 4),
      thick: gsap.utils.random(0.8, 2.6),
      color: gsap.utils.random(COLORS),
      toRule: gsap.utils.interpolate(gsap.utils.random(COLORS), RULE),
    };
  });
  const background = gsap.utils.interpolate(NIGHT, PAPER);

  const state = { settle: 0 };
  let last = 0;

  function draw(time: number) {
    const seconds = Math.min(0.05, time - (last || time));
    last = time;
    const { settle } = state;
    pen.fillStyle = background(settle);
    pen.fillRect(0, 0, width, height);
    for (const streak of streaks) {
      streak.x += streak.speed * seconds * (1 - settle);
      if (streak.x > width) streak.x = -streak.length * gsap.utils.random(1, 2);
      const y = streak.ruled ? gsap.utils.interpolate(streak.y, streak.ruleY, settle) : streak.y;
      // A ruled line stretches out to both edges; the others fade away.
      const left = streak.ruled ? gsap.utils.interpolate(streak.x, 0, settle) : streak.x;
      const right = streak.ruled ? gsap.utils.interpolate(streak.x + streak.length, width, settle) : streak.x + streak.length;
      const color = streak.ruled ? streak.toRule(settle) : streak.color;
      const glow = pen.createLinearGradient(left, 0, right, 0);
      glow.addColorStop(0, streak.ruled ? withAlpha(color, settle) : withAlpha(color, 0));
      glow.addColorStop(1, color);
      pen.globalAlpha = streak.ruled ? 1 : 1 - settle;
      pen.fillStyle = glow;
      const thick = streak.ruled ? gsap.utils.interpolate(streak.thick, 2, settle) : streak.thick;
      pen.fillRect(left, y - thick / 2, right - left, thick);
    }
    pen.globalAlpha = 1;
  }

  gsap.ticker.add(draw);
  const settling = gsap.to(state, { settle: 1, delay: RUSH_SECONDS, duration: SETTLE_SECONDS, ease: 'power2.inOut', onComplete: finish });

  function stop() {
    gsap.ticker.remove(draw);
    settling.kill();
  }
  function finish() {
    draw(gsap.ticker.time);
    stop();
    done();
  }
  return stop;
}

function withAlpha(color: string, alpha: number) {
  const [r, g, b] = gsap.utils.splitColor(color);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

import confetti from 'canvas-confetti';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const NEON_COLORS = ['#a855f7', '#ec4899', '#22d3ee', '#facc15', '#38bdf8', '#fb7185'];

export function fireCelebrationBurst(origin = { x: 0.5, y: 0.55 }) {
  if (prefersReducedMotion()) return;
  confetti({
    particleCount: 95,
    spread: 78,
    startVelocity: 42,
    gravity: 0.9,
    ticks: 220,
    origin,
    colors: NEON_COLORS,
    zIndex: 90,
  });
}

export function fireGiftExplosion() {
  if (prefersReducedMotion()) return;
  const end = Date.now() + 900;
  const frame = () => {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 58,
      origin: { x: 0.1, y: 0.65 },
      colors: NEON_COLORS,
      zIndex: 90,
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 58,
      origin: { x: 0.9, y: 0.65 },
      colors: NEON_COLORS,
      zIndex: 90,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
  fireCelebrationBurst({ x: 0.5, y: 0.45 });
}

export function fireGoldStarShower() {
  if (prefersReducedMotion()) return;
  confetti({
    particleCount: 60,
    spread: 110,
    startVelocity: 32,
    shapes: ['star', 'circle'],
    colors: ['#facc15', '#fef08a', '#f472b6', '#e879f9', '#67e8f9'],
    origin: { x: 0.5, y: 0.25 },
    zIndex: 90,
  });
}

export function fireSideCannons() {
  if (prefersReducedMotion()) return;
  confetti({
    particleCount: 55,
    angle: 62,
    spread: 55,
    origin: { x: 0, y: 0.72 },
    colors: NEON_COLORS,
    zIndex: 90,
  });
  confetti({
    particleCount: 55,
    angle: 118,
    spread: 55,
    origin: { x: 1, y: 0.72 },
    colors: NEON_COLORS,
    zIndex: 90,
  });
}

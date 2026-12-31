import { useEffect, useRef } from 'react';

const PALETTES = [
  ['#a855f7', '#e879f9', '#f0abfc'],
  ['#ec4899', '#fb7185', '#fde047'],
  ['#22d3ee', '#38bdf8', '#a5f3fc'],
  ['#facc15', '#fbbf24', '#fef08a'],
  ['#818cf8', '#c084fc', '#67e8f9'],
];

/**
 * Full-viewport ambient fireworks + twinkling starfield canvas.
 * Listen for CustomEvent('ny2027:firework', { detail: { count } }) to trigger bursts on demand.
 */
export function FireworksCanvas({ intensity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let stars = [];
    let rockets = [];
    let particles = [];
    let lastLaunch = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = width < 640 ? 60 : 125;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.35,
        alpha: Math.random() * 0.65 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008,
        hue: Math.random() > 0.72 ? '#facc15' : Math.random() > 0.45 ? '#67e8f9' : '#f5d0fe',
      }));
    };

    const explode = (x, y, scale = 1) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const isMobile = width < 640;
      const count = Math.floor((isMobile ? 28 : 52) * scale);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = (Math.random() * 3.4 + 1.4) * scale;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: Math.random() * 0.012 + 0.009,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: Math.random() * 2.4 + 1.1,
          trail: [],
        });
      }
      // Inner glittering core
      const coreCount = isMobile ? 10 : 18;
      for (let i = 0; i < coreCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.8 + 0.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.95,
          decay: Math.random() * 0.018 + 0.014,
          color: '#ffffff',
          size: Math.random() * 1.6 + 0.8,
          trail: [],
        });
      }
      // Cap total particles for smooth 60fps
      if (particles.length > 520) {
        particles = particles.slice(particles.length - 520);
      }
    };

    const launchRocket = (targetX, targetY) => {
      const startX = targetX ?? width * (0.12 + Math.random() * 0.76);
      const goalY = targetY ?? height * (0.12 + Math.random() * 0.34);
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(Math.random() * 3.2 + 8.6),
        goalY,
        color: PALETTES[Math.floor(Math.random() * PALETTES.length)][0],
        trail: [],
      });
    };

    const onCustomBurst = (e) => {
      if (reducedMotion) return;
      const count = Math.min(e?.detail?.count || 3, 6);
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          explode(
            width * (0.16 + Math.random() * 0.68),
            height * (0.14 + Math.random() * 0.4),
            1.15
          );
        }, i * 160);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('ny2027:firework', onCustomBurst);

    const drawStaticStars = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (reducedMotion) {
      drawStaticStars();
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('ny2027:firework', onCustomBurst);
      };
    }

    // Immediate welcoming burst
    setTimeout(() => launchRocket(width * 0.25, height * 0.24), 250);
    setTimeout(() => launchRocket(width * 0.76, height * 0.22), 650);

    const animate = (ts) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        s.phase += s.speed;
        const twinkle = 0.55 + Math.sin(s.phase) * 0.45;
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Launch periodic fireworks
      const interval = Math.max(950, (width < 640 ? 2200 : 1450) / intensity);
      if (ts - lastLaunch > interval) {
        launchRocket();
        if (Math.random() > 0.65 && width >= 768) {
          launchRocket();
        }
        lastLaunch = ts;
      }

      // Update rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.992;

        ctx.beginPath();
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          if (t === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.goalY || r.vy > -1.4) {
          explode(r.x, r.y, width < 640 ? 0.85 : 1.05);
          rockets.splice(i, 1);
        }
      }

      // Update explosion particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.048;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.life * 0.48;
          ctx.lineWidth = p.size * 0.7;
          ctx.stroke();
        }

        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + p.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('ny2027:firework', onCustomBurst);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full"
    />
  );
}

export function triggerFireworksShow(count = 4) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ny2027:firework', { detail: { count } }));
  }
}

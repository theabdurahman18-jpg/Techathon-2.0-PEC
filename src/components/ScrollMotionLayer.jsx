import { useEffect, useRef } from 'react';

/**
 * Global dynamic scroll-reactive ambient animation layer:
 * - Delicate Hidden Leaf autumn petals that drift continuously AND react
 *   to your actual mouse-wheel / touch scroll velocity with smooth physics!
 * - Zero arrow icons, zero layout shift, GPU-smooth Canvas, respects reduced motion.
 */
export function ScrollMotionLayer() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth < 768) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      // Inject gentle capped scroll momentum into leaf drift & spin
      scrollVelocity = Math.max(-18, Math.min(18, scrollVelocity + delta * 0.14));
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const count = w < 768 ? 10 : 20;
    const palette = ['#F59E0B', '#EA580C', '#DC2626', '#1F7A5B', '#F0BE59'];

    const leaves = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 4 + Math.random() * 6,
      vx: 0.35 + Math.random() * 0.5,
      vy: 0.4 + Math.random() * 0.65,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      color: palette[i % palette.length],
      alpha: 0.18 + Math.random() * 0.28,
      depth: 0.5 + Math.random() * 0.9,
    }));

    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        // Smooth damping of scroll velocity
        scrollVelocity *= 0.91;

        for (const lf of leaves) {
          lf.x += lf.vx + Math.sin(lf.y * 0.01) * 0.35 + scrollVelocity * 0.06 * lf.depth;
          lf.y += lf.vy - scrollVelocity * 0.38 * lf.depth;
          lf.angle += lf.spin + scrollVelocity * 0.008 * lf.depth;

          if (lf.y > h + 24) {
            lf.y = -20;
            lf.x = Math.random() * w;
          } else if (lf.y < -24) {
            lf.y = h + 20;
            lf.x = Math.random() * w;
          }
          if (lf.x > w + 24) lf.x = -20;
          else if (lf.x < -24) lf.x = w + 20;

          ctx.save();
          ctx.translate(lf.x, lf.y);
          ctx.rotate(lf.angle);
          ctx.globalAlpha = lf.alpha;
          ctx.fillStyle = lf.color;
          ctx.beginPath();
          ctx.moveTo(0, -lf.size);
          ctx.quadraticCurveTo(lf.size * 0.95, 0, 0, lf.size);
          ctx.quadraticCurveTo(-lf.size * 0.95, 0, 0, -lf.size);
          ctx.fill();
          ctx.restore();
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] hidden h-full w-full md:block"
    />
  );
}

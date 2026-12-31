import { useEffect, useRef } from 'react';

const CURSOR_SRC = '/assets/kunai-cursor.png';

/**
 * Mobile touch cursor using the desktop kunai asset (/assets/kunai-cursor.png).
 * Uses passive listeners, GPU-composited transforms, and pointer-events: none
 * so scrolling, tapping, and navigation remain completely unaffected.
 */
export function MobileTouchCursor() {
  const cursorRef = useRef(null);
  const rippleRef = useRef(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    const rippleEl = rippleRef.current;
    if (!cursorEl || !rippleEl) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let hideTimer = 0;
    let targetX = -100;
    let targetY = -100;
    let lastX = 0;
    let tiltDeg = 0;
    let active = false;

    const applyTransform = (scale = 1) => {
      cursorEl.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0) rotate(${tiltDeg}deg) scale(${scale})`;
    };

    const triggerRipple = (x, y) => {
      if (reducedMotion) return;
      rippleEl.style.transition = 'none';
      rippleEl.style.opacity = '0.85';
      rippleEl.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0) scale(0.35)`;
      // Force style flush so the CSS transition restarts cleanly on rapid taps
      void rippleEl.offsetWidth;
      rippleEl.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease-out';
      rippleEl.style.opacity = '0';
      rippleEl.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0) scale(1.65)`;
    };

    const onTouchStart = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      window.clearTimeout(hideTimer);
      active = true;
      targetX = touch.clientX;
      targetY = touch.clientY;
      lastX = targetX;
      tiltDeg = -6;

      cursorEl.style.transition = reducedMotion
        ? 'opacity 120ms ease-out'
        : 'opacity 120ms ease-out, transform 110ms cubic-bezier(0.22, 1, 0.36, 1)';
      cursorEl.style.opacity = '1';
      applyTransform(1.08);
      triggerRipple(targetX, targetY);
    };

    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      const dx = touch.clientX - lastX;
      lastX = touch.clientX;
      targetX = touch.clientX;
      targetY = touch.clientY;
      tiltDeg = reducedMotion ? 0 : Math.max(-18, Math.min(18, dx * 0.9));

      if (!active) {
        active = true;
        cursorEl.style.opacity = '1';
      }

      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        cursorEl.style.transition = 'opacity 120ms ease-out';
        applyTransform(1);
        rafId = 0;
      });
    };

    const onTouchEnd = () => {
      window.clearTimeout(hideTimer);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      tiltDeg = 0;
      cursorEl.style.transition = reducedMotion
        ? 'opacity 220ms ease-out'
        : 'opacity 260ms ease-out, transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';
      applyTransform(0.88);
      hideTimer = window.setTimeout(() => {
        active = false;
        cursorEl.style.opacity = '0';
      }, 220);
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.clearTimeout(hideTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden md:hidden"
    >
      <span
        ref={rippleRef}
        className="absolute top-0 left-0 h-9 w-9 rounded-full border-2 border-flare bg-flare/20 opacity-0 will-change-transform"
      />
      <img
        ref={cursorRef}
        src={CURSOR_SRC}
        alt=""
        draggable={false}
        className="absolute top-0 left-0 h-9 w-9 select-none opacity-0 will-change-transform"
        style={{
          transformOrigin: '3px 3px',
          filter: 'drop-shadow(0 0 8px rgba(245, 158, 11, 0.75))',
        }}
      />
    </div>
  );
}

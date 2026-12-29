import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../config/content';

/**
 * Modern, creative window-like floating scroll navigator & progress HUD.
 * Appears on wide viewports (xl+) to elevate mouse-wheel scrolling beyond a plain scrollbar.
 */
export function ScrollWindowHUD({ activeId, onNavigate }) {
  const [pct, setPct] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let raf = 0;
    let idleTimer = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setPct(Math.round(ratio * 100));
      raf = 0;
    };
    const onScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIsScrolling(false), 260);
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(idleTimer);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const activeItem = NAV_ITEMS.find((n) => n.id === activeId) || NAV_ITEMS[0];

  return (
    <aside
      aria-label="Page scroll window navigator"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <div className="glass-cinema flex w-14 flex-col items-center gap-3 rounded-2xl border border-gold/25 px-2 py-3.5 shadow-[0_14px_40px_rgba(10,4,6,0.65)]">
        {/* Mini window chrome dots */}
        <div aria-hidden="true" className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
          <span className="h-1.5 w-1.5 rounded-full bg-flare" />
          <span className="h-1.5 w-1.5 rounded-full bg-jade" />
        </div>

        {/* Live spinning chakra ring reacts while actively scrolling */}
        <div
          aria-hidden="true"
          className={`flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-gold/60 transition-transform duration-300 ${
            isScrolling ? 'scale-110 border-flare animate-rasengan-spin' : 'scale-100'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              isScrolling ? 'bg-flare shadow-[0_0_8px_rgba(245,158,11,0.95)]' : 'bg-gold/60'
            }`}
          />
        </div>

        {/* Live Scroll Percentage */}
        <div className="font-mono-cfg text-[10px] font-bold tracking-wider text-gold">
          {String(pct).padStart(2, '0')}%
        </div>

        {/* Mini window viewport aperture track */}
        <div className="relative flex w-full flex-col items-center gap-1.5 py-1">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                title={item.label}
                aria-label={`Jump to ${item.label}`}
                className="group relative flex h-4 w-full items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-1.5 w-8 bg-gradient-to-r from-flare via-ember to-crimson shadow-[0_0_10px_rgba(245,158,11,0.85)]'
                      : 'h-1 w-3.5 bg-rice/25 group-hover:w-6 group-hover:bg-gold/75'
                  }`}
                />
                {/* Hover tooltip */}
                <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-md border border-gold/30 bg-eclipse/95 px-2.5 py-1 font-mono-cfg text-[10px] font-bold uppercase tracking-wider text-rice opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tiny vertical aperture progress bar */}
        <div
          aria-hidden="true"
          className="relative h-12 w-1 overflow-hidden rounded-full bg-rice/10"
        >
          <div
            className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-flare via-ember to-jade transition-[height] duration-150"
            style={{ height: `${Math.max(8, pct)}%` }}
          />
        </div>

        {/* Current chapter short label */}
        <span className="max-w-full truncate font-mono-cfg text-[8px] font-bold uppercase tracking-wider text-silver">
          {activeItem.label.slice(0, 6)}
        </span>
      </div>
    </aside>
  );
}

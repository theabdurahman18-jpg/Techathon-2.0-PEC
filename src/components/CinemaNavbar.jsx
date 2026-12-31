import { useEffect, useState } from 'react';
import { Flame, Menu, RotateCcw, Sparkles, X } from 'lucide-react';
import { ANNOUNCEMENTS, EVENT_INFO, NAV_ITEMS } from '../config/content';
import { ShinobiEclipseMark } from './CinematicIntro';

export function CinemaNavbar({ activeId, onNavigate, onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
        raf = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40">
        {/* Animated Announcement Ticker */}
        <div
          className="ticker-pause overflow-hidden bg-gradient-to-r from-crimson via-ember to-flare text-eclipse"
          aria-label="Live event announcements"
        >
          <div className="ticker-left flex items-center gap-8 py-1.5 font-mono-cfg text-[11px] font-bold uppercase tracking-[0.15em]">
            {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((text, idx) => (
              <span key={idx} className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{text}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Translucent Floating Cinema Header */}
        <header
          className={`transition-all duration-300 ${
            scrolled
              ? 'border-b border-rice/10 bg-eclipse/88 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl'
              : 'bg-gradient-to-b from-eclipse/80 to-transparent'
          }`}
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => go('home')}
              className="flex min-h-[44px] items-center gap-2.5 text-left"
            >
              <ShinobiEclipseMark className="h-11 w-auto shrink-0" />
            </button>

            <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.filter((i) => i.id !== 'register').map((item) => {
                const active = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? 'bg-flare/15 text-flare'
                        : 'text-rice/80 hover:bg-rice/5 hover:text-rice'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onReplayIntro}
                title="Replay opening intro"
                aria-label="Replay opening intro"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-rice/15 bg-obsidian/70 text-rice/75 transition-colors hover:border-flare hover:text-flare sm:inline-flex"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={EVENT_INFO.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-flare hidden min-h-[40px] items-center gap-1.5 rounded-full px-5 text-xs font-extrabold uppercase tracking-wider sm:inline-flex"
              >
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Register</span>
              </a>

              <button
                type="button"
                onClick={() => go('register')}
                aria-label="Register and Squad Pass"
                className="btn-flare inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 py-1.5 font-mono-cfg text-[10px] font-extrabold uppercase tracking-wider sm:hidden"
              >
                <Flame className="h-3 w-3" aria-hidden="true" />
                <span>Register</span>
              </button>

              <button
                type="button"
                onClick={onReplayIntro}
                aria-label="Back to Entry"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-flare/50 bg-flare/15 px-3 py-1.5 font-mono-cfg text-[10px] font-bold uppercase tracking-wider text-flare transition-colors hover:bg-flare/25 md:hidden"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Entry</span>
              </button>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-rice/20 bg-obsidian/80 text-rice md:inline-flex lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Glowing Hidden Leaf Scroll Progress Line */}
          <div aria-hidden="true" className="h-[2px] w-full bg-rice/5">
            <div
              className="h-full origin-left bg-gradient-to-r from-flare via-crimson to-jade"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </header>

        {/* Mobile-only Fixed College & Department Header (homepage only) */}
        {activeId === 'home' && (
          <div className="border-b border-gold/25 bg-eclipse/92 px-3 py-2 shadow-[0_6px_20px_rgba(0,0,0,0.55)] md:hidden">
            <div className="mx-auto max-w-md">
              <div className="flex items-center justify-center gap-2">
                <img
                  src="/assets/pec-logo.png"
                  alt={EVENT_INFO.college}
                  width="44"
                  height="44"
                  decoding="async"
                  className="h-11 w-11 shrink-0 rounded-full border border-gold/60 bg-white p-0.5 shadow-[0_0_14px_rgba(245,158,11,0.38)]"
                />
                <div className="min-w-0 text-center">
                  <p className="text-[13px] font-extrabold uppercase leading-tight tracking-[0.06em] text-white drop-shadow-[0_2px_10px_rgba(245,158,11,0.5)]">
                    {EVENT_INFO.college}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-1 h-[1px] w-full bg-gradient-to-r from-transparent via-gold/75 to-transparent"
                  />
                </div>
              </div>
              <div className="mt-1.5 flex justify-center">
                <p className="rounded-lg border border-gold/65 bg-obsidian/85 px-3 py-1 text-center text-[10px] font-bold uppercase leading-tight tracking-[0.07em] text-[#FDE68A] shadow-[0_0_14px_rgba(245,158,11,0.18)]">
                  {EVENT_INFO.department}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-screen Cinematic Mobile Menu */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-eclipse/96 p-6 backdrop-blur-xl lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-rice/10 pb-4">
            <div className="flex items-center gap-2.5">
              <ShinobiEclipseMark className="h-10 w-auto shrink-0" />
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-rice/20 text-rice"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-1" aria-label="Mobile links">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`flex min-h-[52px] items-center justify-between border-b border-rice/8 px-1 font-display-cfg text-2xl tracking-wider transition-colors ${
                  activeId === item.id ? 'text-flare' : 'text-rice hover:text-flare'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono-cfg text-xs text-silver">0{i + 1}</span>
              </button>
            ))}
          </nav>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onReplayIntro();
              }}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-rice/20 text-xs font-bold uppercase tracking-widest text-silver"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
            <a
              href={EVENT_INFO.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-flare flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full text-sm font-extrabold uppercase tracking-widest"
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>Register Squad</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}

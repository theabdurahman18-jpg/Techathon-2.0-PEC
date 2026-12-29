import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, EVENT_INFO } from '../config/content';

/**
 * TECHATHON X 2.0 Official Scroll Logo
 */
export function ShinobiEclipseMark({ className = 'h-10 w-auto' }) {
  return (
    <img
      src={ASSETS.techathonLogo}
      alt="TECHATHON X 2.0"
      className={`${className} object-contain select-none`}
    />
  );
}

/**
 * Opening Naruto vs Sasuke Rasengan-Chidori battle animation that automatically
 * transitions into the Hidden Leaf Village website.
 */
export function CinematicIntro({ onComplete }) {
  const [phase, setPhase] = useState('dash'); // 'dash' -> 'impact' -> 'opening'

  const triggerEnter = useCallback(() => {
    setPhase((prev) => {
      if (prev === 'opening') return prev;
      try {
        sessionStorage.setItem('konoha_battle_intro_v3', '1');
      } catch {
        // Ignore storage failures
      }
      window.setTimeout(() => {
        document.body.style.overflow = '';
        onComplete();
      }, 950);
      return 'opening';
    });
  }, [onComplete]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const impactTimer = window.setTimeout(() => setPhase((p) => (p === 'dash' ? 'impact' : p)), 1050);
    const enterTimer = window.setTimeout(() => triggerEnter(), 3300);

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        triggerEnter();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(impactTimer);
      window.clearTimeout(enterTimer);
      document.body.style.overflow = prev || '';
      window.removeEventListener('keydown', onKey);
    };
  }, [triggerEnter]);

  const opening = phase === 'opening';
  const impacted = phase === 'impact' || opening;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="TECHATHON X 2.0 Naruto vs Sasuke Opening Battle"
      className="fixed inset-0 z-[100] overflow-hidden bg-eclipse"
    >
      {/* Twin sliding Hidden Leaf Village gate doors */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 border-r border-flare/30 bg-eclipse ${
          opening ? 'gate-left-exit' : ''
        }`}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(20,14,16,0.45), rgba(20,14,16,0.28)), url('/assets/bg-konoha-village.jpg')",
          backgroundSize: '200% 100%',
          backgroundPosition: 'left center',
        }}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 w-1/2 border-l border-flare/30 bg-eclipse ${
          opening ? 'gate-right-exit' : ''
        }`}
        style={{
          backgroundImage:
            "linear-gradient(to left, rgba(20,14,16,0.45), rgba(20,14,16,0.28)), url('/assets/bg-konoha-village.jpg')",
          backgroundSize: '200% 100%',
          backgroundPosition: 'right center',
        }}
      />

      {/* Battle arena stage */}
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-4 transition-opacity duration-300 ${
          opening ? 'pointer-events-none opacity-0' : 'opacity-100'
        } ${impacted && !opening ? 'animate-battle-shake' : ''}`}
      >
        {/* Top event badge */}
        <p className="font-kanji-cfg relative z-20 mb-3 text-center text-xs font-bold tracking-[0.4em] text-gold drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-sm">
          木ノ葉隠れの里 • {EVENT_INFO.shortDates}
        </p>

        {/* Naruto vs Sasuke Clash Arena */}
        <div className="relative flex w-full max-w-5xl items-center justify-center">
          {/* Naruto (Left -> Right Rasengan lunge) */}
          <div className="animate-naruto-dash relative z-10 -mr-10 flex items-center sm:-mr-16">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-flare/35 blur-3xl"
            />
            <img
              src="/assets/naruto.webp"
              alt="Naruto Rasengan"
              className="relative h-56 w-auto object-contain drop-shadow-[0_0_28px_rgba(255,159,28,0.65)] sm:h-80 md:h-96"
            />
          </div>

          {/* Center Rasengan × Chidori Impact Flash */}
          {impacted && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="animate-clash-flash h-40 w-40 rounded-full bg-gradient-to-r from-flare via-rice to-chakra opacity-80 blur-xl sm:h-56 sm:w-56" />
              <img
                src="/assets/rasengan.webp"
                alt=""
                className="animate-rasengan-spin absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 object-contain brightness-125 drop-shadow-[0_0_35px_rgba(56,189,248,0.95)] sm:h-32 sm:w-32"
              />
            </div>
          )}

          {/* Sasuke (Right -> Left Chidori lunge) */}
          <div className="animate-sasuke-dash relative z-10 -ml-10 flex items-center sm:-ml-16">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-chakra/35 blur-3xl"
            />
            <img
              src="/assets/sasuke.webp"
              alt="Sasuke Chidori"
              className="relative h-56 w-auto object-contain drop-shadow-[0_0_28px_rgba(56,189,248,0.75)] sm:h-80 md:h-96"
            />
          </div>
        </div>

        {/* Scroll Logo Reveal on Impact */}
        <div
          className={`relative z-20 -mt-6 text-center transition-all duration-500 sm:-mt-10 ${
            impacted ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-95 opacity-0'
          }`}
        >
          <img
            src={ASSETS.techathonLogo}
            alt="TECHATHON X 2.0"
            className="mx-auto h-auto w-[min(86vw,420px)] object-contain drop-shadow-[0_14px_34px_rgba(0,0,0,0.85)]"
          />
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={triggerEnter}
              className="btn-flare group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.16em] sm:text-sm"
            >
              <span>ENTER THE VILLAGE</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Chakra shockwave burst when transitioning into the website */}
      {opening && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
        >
          <span className="animate-chakra-shockwave absolute h-40 w-40 rounded-full border-4 border-chakra shadow-[0_0_60px_rgba(56,189,248,0.85)]" />
          <img
            src="/assets/rasengan.webp"
            alt=""
            className="animate-rasengan-burst h-48 w-48 object-contain brightness-125 drop-shadow-[0_0_45px_rgba(56,189,248,0.95)]"
          />
          <span className="font-kanji-cfg absolute text-2xl font-black tracking-[0.4em] text-rice drop-shadow-[0_0_24px_rgba(56,189,248,0.95)] sm:text-4xl">
            開門
          </span>
        </div>
      )}
    </div>
  );
}

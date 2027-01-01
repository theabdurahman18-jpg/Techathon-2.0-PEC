import { useEffect, useRef, useState } from 'react';
import { Calendar, Flame, MapPin, Play } from 'lucide-react';
import { ASSETS, EVENT_INFO } from '../config/content';

function getTimeLeft() {
  const diff = Math.max(0, new Date(EVENT_INFO.targetDateISO).getTime() - Date.now());
  return [
    { label: 'DAYS', value: String(Math.floor(diff / 86400000)).padStart(2, '0') },
    { label: 'HRS', value: String(Math.floor((diff / 3600000) % 24)).padStart(2, '0') },
    { label: 'MIN', value: String(Math.floor((diff / 60000) % 60)).padStart(2, '0') },
    { label: 'SEC', value: String(Math.floor((diff / 1000) % 60)).padStart(2, '0') },
  ];
}

function FloatingEmbers() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize, { passive: true });

    const count = window.innerWidth < 768 ? 16 : 32;
    const parts = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.35 + Math.random() * 0.85),
      r: i % 5 === 0 ? 2.4 : 1.2 + Math.random() * 1.4,
      c: i % 6 === 0 ? '#38BDF8' : i % 2 === 0 ? '#FF9F1C' : '#DC2626',
      a: 0.35 + Math.random() * 0.5,
    }));

    const draw = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        for (const p of parts) {
          p.x += p.vx + Math.sin(p.y * 0.015) * 0.25;
          p.y += p.vy;
          if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
          ctx.globalAlpha = p.a;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}

export function CinemaHero({ onRegister, onWatchReel }) {
  const [time, setTime] = useState(getTimeLeft);
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const narutoRef = useRef(null);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;

    const applyParallax = () => {
      raf = 0;
      const maxScroll = heroRef.current ? heroRef.current.offsetHeight : window.innerHeight;
      const y = Math.min(maxScroll, Math.max(0, window.scrollY));

      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${y * 0.28}px, 0) scale(${1.04 + y * 0.00025})`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(0, ${y * -0.08}px, 0)`;
      }
      if (narutoRef.current) {
        narutoRef.current.style.transform = `translate3d(0, ${y * -0.14}px, 0)`;
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(applyParallax);
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-32 pb-20 sm:justify-center sm:pt-36 sm:pb-24"
    >
      {/* Full-bleed responsive backdrop with smooth scroll parallax */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="responsive-site-bg pointer-events-none absolute -inset-y-16 inset-x-0 will-change-transform"
        style={{
          transform: 'translate3d(0, 0, 0) scale(1.04)',
        }}
      />

      {/* Lighter Hidden Leaf twilight crimson-amber-jade gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,18,20,0.38) 0%, rgba(36,22,26,0.18) 45%, rgba(28,20,22,0.64) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 15% 45%, rgba(28,18,20,0.62) 0%, rgba(44,24,26,0.22) 55%, transparent 80%)',
        }}
      />

      {/* Floating embers & chakra sparks */}
      <FloatingEmbers />

      {/* Subtle vertical Japanese rail */}
      <span
        aria-hidden="true"
        className="vertical-kanji font-kanji-cfg pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 select-none text-xs tracking-[0.55em] text-rice/30 xl:block"
      >
        木ノ葉隠れの里・第二回
      </span>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div
          ref={contentRef}
          className="max-w-3xl will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0)' }}
        >
          {/* 1. Prathyusha Engineering College + Logo + Department (scrolls naturally in hero) */}
          <div className="flex flex-col items-start">
            {/* Mobile-only layout: Logo on left, tighter centered college name + divider, department in golden border */}
            <div className="w-full md:hidden">
              <div className="mx-auto flex max-w-md items-center justify-center gap-2">
                <img
                  src={ASSETS.pecLogo}
                  alt={EVENT_INFO.college}
                  width="48"
                  height="48"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-full border border-gold/60 bg-white p-0.5 shadow-[0_0_16px_rgba(245,158,11,0.4)]"
                />
                <div className="min-w-0 text-center">
                  <p className="text-[14px] font-extrabold uppercase leading-snug tracking-[0.07em] text-white drop-shadow-[0_2px_12px_rgba(245,158,11,0.55)]">
                    {EVENT_INFO.college}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold tracking-[0.08em] text-[#FDE68A]/90">
                    (An Autonomous Institution)
                  </p>
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-1.5 h-[1px] w-full bg-gradient-to-r from-transparent via-gold/75 to-transparent"
                  />
                </div>
              </div>
              <div className="mt-2.5 flex w-full justify-center">
                <p className="rounded-xl border border-gold/65 bg-eclipse/75 px-3.5 py-1.5 text-center text-[11px] font-bold uppercase leading-snug tracking-[0.07em] text-[#FDE68A] shadow-[0_0_18px_rgba(245,158,11,0.22)]">
                  {EVENT_INFO.department}
                </p>
              </div>
            </div>

            {/* Tablet & Desktop layout */}
            <div className="hidden flex-col items-start md:flex">
              <div className="flex items-center gap-3.5">
                <img
                  src={ASSETS.pecLogo}
                  alt={EVENT_INFO.college}
                  width="56"
                  height="56"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-full bg-rice p-0.5 shadow-[0_0_18px_rgba(245,158,11,0.35)] sm:h-14 sm:w-14"
                />
                <div>
                  <p className="text-base font-extrabold uppercase leading-tight tracking-[0.09em] text-white drop-shadow-[0_2px_12px_rgba(245,158,11,0.6)] sm:text-xl md:text-2xl">
                    {EVENT_INFO.college}
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.08em] text-[#FDE68A]/90 sm:text-sm">
                    (An Autonomous Institution)
                  </p>
                </div>
              </div>
              <p className="mt-3 inline-block rounded-md border border-flare/50 bg-flare/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.08em] text-[#FDE68A] shadow-[0_0_16px_rgba(234,88,12,0.28)] sm:text-sm md:text-[15px]">
                {EVENT_INFO.department}
              </p>
            </div>

            <div className="mt-4 inline-flex max-w-full items-center gap-2.5 rounded-full border border-flare/50 bg-eclipse/75 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full bg-flare" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-flare" />
              </span>
              <span className="font-mono-cfg text-[10px] font-bold uppercase tracking-[0.16em] text-rice sm:text-xs">
                THE GATES ARE OPEN • REGISTRATIONS LIVE
              </span>
            </div>
          </div>

          {/* Front Page Scroll Logo */}
          <h1 className="mt-5">
            <span className="sr-only">TECHATHON X 2.0</span>
            <img
              src={ASSETS.techathonLogo}
              alt="TECHATHON X 2.0"
              decoding="async"
              className="h-auto w-[min(92vw,540px)] object-contain drop-shadow-[0_14px_34px_rgba(255,159,28,0.28)]"
            />
          </h1>

          <p className="mt-4 text-base font-semibold uppercase tracking-[0.2em] text-gold sm:text-xl">
            {EVENT_INFO.tagline}
          </p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-rice/85 sm:text-base">
            24 Hours. One Mission. Unlimited Innovation. Enter a cinematic national-level
            hackathon across six elemental domains at Thiruvallur&apos;s premier campus.
          </p>

          {/* Info strip */}
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-rice/90 sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-rice/15 bg-eclipse/65 px-3.5 py-2 backdrop-blur-md">
              <Calendar className="h-4 w-4 text-flare" aria-hidden="true" />
              {EVENT_INFO.datesDisplay}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-rice/15 bg-eclipse/65 px-3.5 py-2 backdrop-blur-md">
              <MapPin className="h-4 w-4 text-chakra" aria-hidden="true" />
              {EVENT_INFO.eventType}
            </span>
          </div>

          {/* CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onRegister}
              className="btn-flare inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full px-8 text-sm font-extrabold uppercase tracking-[0.14em]"
            >
              <Flame className="h-5 w-5" aria-hidden="true" />
              <span>Claim Mission Spot</span>
            </button>
          </div>
        </div>

        {/* Naruto Shinobi Sealing Scroll Countdown */}
        <div className="cinema-cut mt-10 max-w-xl border border-flare/45 bg-gradient-to-br from-[#1b1012]/90 via-[#241316]/88 to-[#121c19]/90 p-3.5 shadow-[0_0_32px_rgba(234,88,12,0.22)] backdrop-blur-xl sm:p-4">
          <div className="mb-2.5 flex items-center justify-between px-1">
            <span className="font-mono-cfg text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              封印 • CHAKRA SEAL COUNTDOWN
            </span>
            <span className="font-kanji-cfg text-xs font-bold text-crimson">忍</span>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {time.map((t, idx) => {
              const kanjiUnits = ['日', '時', '分', '秒'];
              return (
                <div
                  key={t.label}
                  className="relative overflow-hidden rounded-lg border border-gold/25 bg-eclipse/80 py-2.5 text-center shadow-inner sm:py-3"
                >
                  <span
                    aria-hidden="true"
                    className="font-kanji-cfg pointer-events-none absolute right-1.5 top-1 text-[11px] font-bold text-flare/25"
                  >
                    {kanjiUnits[idx]}
                  </span>
                  <div className="font-mono-cfg text-2xl font-bold leading-none text-flare drop-shadow-[0_0_10px_rgba(255,159,28,0.45)] sm:text-3xl">
                    {t.value}
                  </div>
                  <div className="mt-1 font-mono-cfg text-[10px] font-bold tracking-[0.18em] text-rice/80">
                    {t.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Naruto character accent (responsive on mobile & desktop) */}
      <div
        ref={narutoRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-[5] block will-change-transform lg:right-2 xl:right-10"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <div
          className="absolute right-4 bottom-6 h-44 w-44 rounded-full opacity-25 blur-3xl lg:right-8 lg:bottom-12 lg:h-80 lg:w-80 lg:opacity-30"
          style={{
            background:
              'radial-gradient(circle at 65% 45%, rgba(56,189,248,0.65) 0%, rgba(255,159,28,0.38) 45%, transparent 72%)',
          }}
        />
        <img
          src={ASSETS.narutoHero}
          alt="Naruto Uzumaki"
          decoding="async"
          className="animate-float-slow relative h-[210px] w-auto object-contain opacity-45 drop-shadow-[0_16px_40px_rgba(255,159,28,0.35)] sm:h-[300px] sm:opacity-70 lg:h-[430px] lg:opacity-95 xl:h-[520px]"
        />
      </div>

    </section>
  );
}

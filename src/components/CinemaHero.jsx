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
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        setScrollY(Math.min(400, window.scrollY));
        raf = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-x-clip pt-32 pb-20 sm:justify-center sm:pt-36 sm:pb-24"
    >
      {/* Full-bleed Hidden Leaf Village backdrop with scroll parallax */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: "url('/assets/bg-konoha-village.jpg')",
          transform: `translate3d(0, ${scrollY * 0.28}px, 0) scale(${1.04 + scrollY * 0.00025})`,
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
          className="max-w-3xl will-change-transform"
          style={{ transform: `translate3d(0, ${scrollY * -0.08}px, 0)` }}
        >
          {/* Live Beacon Pill */}
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-flare/50 bg-eclipse/75 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full bg-flare" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-flare" />
            </span>
            <span className="font-mono-cfg text-[10px] font-bold uppercase tracking-[0.16em] text-rice sm:text-xs">
              THE GATES ARE OPEN • REGISTRATIONS LIVE
            </span>
          </div>

          {/* College lockup */}
          <div className="mt-5 flex items-center gap-3">
            <img
              src={ASSETS.pecLogo}
              alt={EVENT_INFO.college}
              width="40"
              height="40"
              className="h-10 w-10 shrink-0 rounded-full bg-rice p-0.5 shadow-lg"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold sm:text-sm">
                {EVENT_INFO.college}
              </p>
              <p className="text-[11px] font-medium text-rice/80 sm:text-xs">
                {EVENT_INFO.department}
              </p>
            </div>
          </div>

          {/* Front Page Scroll Logo */}
          <h1 className="mt-4">
            <span className="sr-only">TECHATHON X 2.0</span>
            <img
              src={ASSETS.techathonLogo}
              alt="TECHATHON X 2.0"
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
            <button
              type="button"
              onClick={onWatchReel}
              className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-rice/30 bg-eclipse/65 px-7 text-sm font-bold uppercase tracking-[0.12em] text-rice backdrop-blur-md transition-colors hover:border-chakra hover:text-chakra"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Watch Campus &amp; X&apos;26 Films</span>
            </button>
          </div>
        </div>

        {/* Bottom Glass Countdown Telemetry Bar */}
        <div className="glass-cinema mt-10 grid max-w-xl grid-cols-4 gap-2 rounded-xl p-3 sm:gap-3 sm:p-4">
          {time.map((t) => (
            <div
              key={t.label}
              className="rounded-lg bg-eclipse/70 py-2.5 text-center sm:py-3"
            >
              <div className="font-mono-cfg text-2xl font-bold leading-none text-flare sm:text-3xl">
                {t.value}
              </div>
              <div className="mt-1 font-mono-cfg text-[10px] font-bold tracking-[0.18em] text-silver">
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Single Naruto character accent (desktop hero only — matches orange & chakra-blue palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-0 z-[5] hidden lg:block xl:right-10"
        style={{ transform: `translate3d(0, ${scrollY * -0.14}px, 0)` }}
      >
        <div
          className="absolute right-8 bottom-12 h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 65% 45%, rgba(56,189,248,0.65) 0%, rgba(255,159,28,0.38) 45%, transparent 72%)',
          }}
        />
        <img
          src={ASSETS.narutoHero}
          alt="Naruto Uzumaki"
          className="animate-float-slow relative h-[430px] w-auto object-contain opacity-95 drop-shadow-[0_16px_40px_rgba(255,159,28,0.35)] xl:h-[520px]"
        />
      </div>

      {/* Clickable Glowing Blue Rasengan Energy Sphere Scroll Button */}
      <button
        type="button"
        onClick={() => {
          const next = document.getElementById('story') || document.querySelector('section:nth-of-type(2)');
          if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
          else window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
        }}
        aria-label="Scroll down to explore TECHATHON X 2.0"
        className="group absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 rounded-full focus-visible:outline-2 focus-visible:outline-chakra sm:bottom-6"
      >
        <span className="relative flex h-14 w-14 items-center justify-center sm:h-16 sm:w-16">
          {/* Outer pulsing chakra aura */}
          <span
            aria-hidden="true"
            className="animate-rasengan-pulse absolute inset-0 rounded-full bg-chakra/50 blur-lg"
          />
          <span
            aria-hidden="true"
            className="animate-spin-ccw absolute -inset-1 rounded-full border border-dashed border-chakra/70"
          />
          {/* Core glowing blue Rasengan sphere */}
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full shadow-[0_0_24px_rgba(56,189,248,0.85),0_0_48px_rgba(56,189,248,0.45)] transition-transform duration-200 group-hover:scale-110 group-active:scale-95 sm:h-14 sm:w-14">
            <img
              src="/assets/rasengan.webp"
              alt=""
              className="animate-rasengan-spin h-full w-full object-contain brightness-110 drop-shadow-[0_0_12px_rgba(56,189,248,0.95)]"
            />
          </span>
        </span>
        <span className="font-mono-cfg text-[9px] font-bold uppercase tracking-[0.28em] text-chakra/90 drop-shadow-[0_0_6px_rgba(56,189,248,0.6)] transition-colors group-hover:text-rice">
          SCROLL
        </span>
      </button>
    </section>
  );
}

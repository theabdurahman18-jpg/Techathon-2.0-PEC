import { useEffect, useRef } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { EVENT_INFO } from '../config/content';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';

function StatBlock({ target, suffix = '', label, active }) {
  const val = useCountUp(target, active);
  return (
    <div className="glass-cinema cinema-cut p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1.5">
      <div className="font-display-cfg text-4xl text-flare sm:text-5xl">
        {val}
        {suffix}
      </div>
      <div className="mt-1 font-mono-cfg text-[11px] font-bold uppercase tracking-[0.16em] text-silver">
        {label}
      </div>
    </div>
  );
}

export function StorySection() {
  const [ref, inView] = useInView();
  const sectionRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const el = sectionRef.current;
        const wm = watermarkRef.current;
        if (el && wm) {
          const rect = el.getBoundingClientRect();
          const offsetY = Math.max(-90, Math.min(90, (rect.top - window.innerHeight * 0.4) * 0.14));
          wm.style.transform = `translate3d(0, ${offsetY}px, 0) rotate(${offsetY * 0.04}deg)`;
        }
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

  return (
    <section
      id="story"
      ref={(node) => {
        ref.current = node;
        sectionRef.current = node;
      }}
      className="section-band-navy film-grain relative scroll-mt-20 overflow-x-clip py-20 sm:py-28"
    >
      {/* Scroll-parallax watermark kanji */}
      <span
        ref={watermarkRef}
        aria-hidden="true"
        className="font-kanji-cfg pointer-events-none absolute -left-8 top-12 select-none text-[14rem] font-black leading-none text-rice/[0.045] will-change-transform sm:text-[22rem]"
        style={{ transform: 'translate3d(0, 0, 0) rotate(0deg)' }}
      >
        火
      </span>

      <div
        className={`scene-reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 ${
          inView ? 'in-view' : ''
        }`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-flare">
              CHAPTER 2 // THE WILL OF FIRE
            </span>
            <h2 className="font-display-cfg mt-3 text-[clamp(2.2rem,7vw,4.5rem)] leading-[0.95] text-rice">
              WHERE IDEAS IGNITE INTO{' '}
              <span className="text-flare">LEGEND</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-rice/85 sm:text-lg">
              Organized by the{' '}
              <strong className="text-gold">{EVENT_INFO.department}</strong> at{' '}
              <strong className="text-rice">{EVENT_INFO.college}</strong>,{' '}
              <strong>{EVENT_INFO.eventName}</strong> is a{' '}
              <strong>{EVENT_INFO.eventType}</strong> happening on{' '}
              <strong className="text-flare">{EVENT_INFO.datesDisplay}</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-silver sm:text-base">
              Just as shinobi squads combine unique strengths to conquer S-rank missions,
              teams of 2 to 4 builders enter a 24-hour cinematic crucible to ideate,
              architect, and deploy working technology solutions judged by industry leaders.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={EVENT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-rice/20 bg-obsidian px-5 text-xs font-bold uppercase tracking-wider text-rice transition-colors hover:border-chakra hover:text-chakra"
              >
                <MapPin className="h-4 w-4 text-chakra" aria-hidden="true" />
                <span>Prathyusha Engineering College – Thiruvallur Campus</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-2 font-mono-cfg text-[11px] font-bold uppercase tracking-wider text-gold">
                {EVENT_INFO.motto}
              </span>
            </div>
          </div>

          {/* Animated Count-Up Milestones */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <StatBlock target={24} label="Hours Non-Stop" active={inView} />
            <StatBlock target={6} suffix="" label="Mission Domains" active={inView} />
            <StatBlock target={30} suffix="K+" label="2026 Prize Legacy" active={inView} />
          </div>
        </div>
      </div>
    </section>
  );
}

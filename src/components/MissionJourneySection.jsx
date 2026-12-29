import { useEffect, useRef, useState } from 'react';
import { JOURNEY_STEPS } from '../config/content';

export function MissionJourneySection() {
  const [day, setDay] = useState('all');
  const [lineProgress, setLineProgress] = useState(0);
  const trackRef = useRef(null);

  const steps =
    day === 'all' ? JOURNEY_STEPS : JOURNEY_STEPS.filter((s) => s.dayKey === day);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const pct = (vh * 0.72 - rect.top) / rect.height;
      setLineProgress(Math.max(0, Math.min(1, pct)));
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [day]);

  return (
    <section
      id="journey"
      className="section-band-sapphire relative scroll-mt-20 overflow-x-clip border-t border-indigoaccent/20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-chakra">
            CHAPTER V // NINJA MISSION JOURNEY
          </span>
          <h2 className="font-display-cfg mt-2 text-[clamp(2.3rem,7vw,4.5rem)] leading-[0.95] text-rice">
            THE 24-HOUR <span className="text-flare">CAMPAIGN</span>
          </h2>
          <p className="mt-2 text-xs text-gold sm:text-sm">
            * Timings below are editable placeholders combining checkpoints and hospitality breaks.
          </p>

          <div className="mt-6 inline-flex flex-wrap justify-center gap-2">
            {[
              { k: 'all', l: 'Full Journey' },
              { k: 'day1', l: 'Day 01 • Feb 25' },
              { k: 'day2', l: 'Day 02 • Feb 26' },
            ].map((t) => (
              <button
                key={t.k}
                type="button"
                onClick={() => setDay(t.k)}
                className={`min-h-[42px] rounded-full border px-5 font-mono-cfg text-xs font-bold uppercase tracking-wider transition-colors ${
                  day === t.k
                    ? 'border-flare bg-flare text-eclipse'
                    : 'border-rice/20 bg-obsidian text-rice/80 hover:border-gold'
                }`}
              >
                {t.l}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll-drawn central Chakra Mission Path */}
        <div ref={trackRef} className="relative">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 bottom-0 w-1 rounded-full bg-rice/10 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-reactive glowing chakra line */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 bottom-0 w-1 origin-top rounded-full bg-gradient-to-b from-chakra via-flare to-crimson shadow-[0_0_18px_rgba(255,159,28,0.75)] md:left-1/2 md:-translate-x-1/2"
            style={{ transform: `scaleY(${lineProgress})` }}
          />

          <div className="space-y-6 sm:space-y-8">
            {steps.map((step, i) => {
              const leftSide = i % 2 === 0;
              return (
                <div
                  key={step.id}
                  className={`relative flex md:items-center ${
                    leftSide ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Waypoint orb */}
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-5 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-flare bg-eclipse shadow-[0_0_14px_rgba(255,159,28,0.7)] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-flare" />
                  </span>

                  <article
                    className={`ml-10 w-full rounded-xl border border-rice/12 bg-obsidian/90 p-5 shadow-xl transition-colors hover:border-flare/55 md:ml-0 md:w-[45%] ${
                      leftSide ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        leftSide ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      <span className="rounded-full bg-flare/15 px-2.5 py-0.5 font-mono-cfg text-[10px] font-bold text-flare">
                        {step.code}
                      </span>
                      <span className="font-mono-cfg text-xs font-bold text-gold">
                        {step.day} • {step.time}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-rice sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-silver sm:text-sm">
                      {step.desc}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

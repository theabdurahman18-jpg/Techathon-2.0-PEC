import { Sparkles } from 'lucide-react';
import { LEGACY_COPY } from '../config/content';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';

function DynamicLegacyStat({ target, suffix = '', label, active }) {
  const val = useCountUp(target, active);
  return (
    <div className="glass-cinema rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-flare/55">
      <div className="font-display-cfg text-3xl text-flare sm:text-4xl">
        {val}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-medium text-silver">{label}</div>
    </div>
  );
}

export function LegacySection() {
  const [ref, inView] = useInView();

  const stats = [
    { target: 24, suffix: ' HRS', label: 'Continuous National Sprint' },
    { target: 6, suffix: '', label: 'Innovation Domains' },
    { target: 30, suffix: 'K+', label: '2026 Prize Pool Legacy' },
    { target: 17, suffix: '+', label: 'Partners & Campus Bodies' },
  ];

  return (
    <section
      id="legacy"
      ref={ref}
      className="section-band-navy relative scroll-mt-20 overflow-x-clip border-t border-gold/20 py-20 sm:py-28"
    >
      {/* Subtle warm ambient orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EA580C 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #1F7A5B 0%, transparent 70%)', animationDelay: '3s' }}
      />

      <div
        className={`scene-reveal relative z-10 mx-auto max-w-6xl px-4 sm:px-6 ${
          inView ? 'in-view' : ''
        }`}
      >
        {/* Clean focused heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-gold">
            <Sparkles className="h-4 w-4 text-flare" aria-hidden="true" />
            {LEGACY_COPY.eyebrow}
          </span>
          <h2 className="font-display-cfg mt-3 text-[clamp(2.2rem,6vw,4.2rem)] leading-[0.98] text-rice">
            {LEGACY_COPY.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-silver sm:text-base">
            {LEGACY_COPY.subhead}
          </p>
        </div>

        {/* Dynamic Animated Count-Up Legacy Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <DynamicLegacyStat
              key={s.label}
              target={s.target}
              suffix={s.suffix}
              label={s.label}
              active={inView}
            />
          ))}
        </div>

        {/* Moment Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {LEGACY_COPY.moments.map((m, idx) => (
            <article
              key={m.title}
              className="glass-cinema cinema-cut p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-flare/55"
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <span className="font-mono-cfg text-[10px] font-bold uppercase tracking-widest text-gold">
                {m.tag}
              </span>
              <h3 className="mt-2 text-lg font-bold text-rice">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver">{m.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

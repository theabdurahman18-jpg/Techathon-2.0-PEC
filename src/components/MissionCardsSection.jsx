import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Glasses,
  Heart,
  Leaf,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { DOMAINS } from '../config/content';
import { useInView } from '../hooks/useInView';

const ICONS = { cpu: Cpu, glasses: Glasses, leaf: Leaf, shield: Shield, sparkles: Sparkles, heart: Heart };

export function MissionCardsSection({ onSelectDomain }) {
  const [selected, setSelected] = useState(null);
  const [ref, inView] = useInView();

  useEffect(() => {
    if (!selected) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section
      id="domains"
      ref={ref}
      className="section-band-purple film-grain relative scroll-mt-20 overflow-x-clip border-t border-indigoaccent/20 py-20 sm:py-28"
    >
      <div
        className={`scene-reveal mx-auto max-w-7xl px-4 sm:px-6 ${
          inView ? 'in-view' : ''
        }`}
      >
        <div className="mb-12 text-center">
          <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-flare">
            CHAPTER IV // SIX ELEMENTAL MISSIONS
          </span>
          <h2 className="font-display-cfg mt-2 text-[clamp(2.3rem,7vw,4.5rem)] leading-[0.95] text-rice">
            CHOOSE YOUR <span className="text-flare">MISSION SCROLL</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-silver sm:text-base">
            Tap any interactive mission card to inspect objectives and lock your track into
            your Shinobi Squad Pass.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((m) => {
            const Icon = ICONS[m.icon] || Cpu;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelected(m)}
                className="cinema-cut group relative flex h-full flex-col justify-between overflow-hidden border border-rice/12 bg-gradient-to-br from-panel via-obsidian to-eclipse p-6 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
              >
                {/* Hover aura */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-35"
                  style={{ backgroundColor: m.color }}
                />

                {/* Top glowing stripe */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: m.color }}
                />

                {/* Watermark Kanji */}
                <span
                  aria-hidden="true"
                  className="font-kanji-cfg pointer-events-none absolute -right-2 -bottom-4 select-none text-8xl font-black text-rice/[0.04] transition-transform duration-300 group-hover:scale-110"
                >
                  {m.kanji}
                </span>

                <div className="relative z-10 w-full">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-cfg text-xs font-bold text-silver">
                      SCROLL {m.number}
                    </span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono-cfg text-[10px] font-bold uppercase tracking-wider"
                      style={{ borderColor: `${m.color}66`, color: m.color }}
                    >
                      {m.rank}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-3.5">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-eclipse shadow-lg transition-transform duration-200 group-hover:scale-110"
                      style={{ color: m.color }}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-rice sm:text-xl">
                        {m.title}
                      </h3>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                        {m.element}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-silver">
                    {m.shortDesc}
                  </p>
                </div>

                <div
                  className="relative z-10 mt-6 flex w-full items-center justify-between border-t border-rice/10 pt-4 text-xs font-bold uppercase tracking-wider"
                  style={{ color: m.color }}
                >
                  <span>Open Mission Brief</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mission Brief Drawer / Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/85 backdrop-blur-md sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-sheet-rise relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border-t-2 bg-obsidian p-6 text-rice shadow-2xl sm:rounded-2xl sm:border-2 sm:p-8"
            style={{ borderColor: selected.color }}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close mission brief"
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-panel text-rice hover:text-flare"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-12">
              <span
                className="rounded-full px-3 py-1 font-mono-cfg text-[10px] font-bold uppercase tracking-widest text-eclipse"
                style={{ backgroundColor: selected.color }}
              >
                {selected.rank}
              </span>
              <span className="font-mono-cfg text-xs font-bold text-gold">
                {selected.element}
              </span>
            </div>

            <h3 className="font-display-cfg mt-3 text-3xl text-rice sm:text-4xl">
              {selected.title}
            </h3>
            <p className="mt-1 text-sm font-semibold" style={{ color: selected.color }}>
              {selected.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-rice/85 sm:text-base">
              {selected.brief}
            </p>

            <h4 className="mt-6 mb-3 font-mono-cfg text-[11px] font-bold uppercase tracking-[0.2em] text-silver">
              Key Mission Objectives
            </h4>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {selected.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2.5 rounded-lg border border-rice/10 bg-panel p-3 text-xs text-rice/90 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: selected.color }} />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-rice/10 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[48px] rounded-full border border-rice/20 px-6 text-xs font-bold uppercase tracking-wider text-silver hover:text-rice"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selected.title;
                  setSelected(null);
                  onSelectDomain(title);
                }}
                className="btn-flare inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-xs font-extrabold uppercase tracking-wider"
              >
                <span>Select Track &amp; Build Pass</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

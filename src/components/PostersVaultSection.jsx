import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Eye, Layers, X } from 'lucide-react';
import { ASSETS } from '../config/content';
import { useInView } from '../hooks/useInView';

const POSTER_ITEMS = [
  {
    key: 'v2',
    badge: 'OFFICIAL 2.0 • 2027',
    title: 'TECHATHON X 2.0 Official Poster',
    subtitle: 'February 25 & 26, 2027 • Hidden Leaf Village Edition',
    src: ASSETS.poster2027,
    filename: 'TECHATHON_X_2_0_Poster.jpg',
    accent: '#F59E0B',
  },
  {
    key: 'v1',
    badge: 'LEGACY • 2K26',
    title: "TECHATHON X'26 Edition Poster",
    subtitle: 'March 4th & 5th, 2026 • Inaugural National Edition',
    src: ASSETS.poster2026,
    filename: 'TECHATHON_X_2K26_Poster.png',
    accent: '#1F7A5B',
  },
];

export function PostersVaultSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [ref, inView] = useInView();

  const activePoster = activeIndex !== null ? POSTER_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % POSTER_ITEMS.length);
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i - 1 + POSTER_ITEMS.length) % POSTER_ITEMS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  return (
    <section
      id="posters"
      ref={ref}
      className="section-band-navy film-grain relative scroll-mt-20 overflow-x-clip border-t border-gold/20 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EA580C 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -left-24 bottom-16 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #1F7A5B 0%, transparent 70%)', animationDelay: '4s' }}
      />

      <div
        className={`scene-reveal relative z-10 mx-auto max-w-6xl px-4 sm:px-6 ${
          inView ? 'in-view' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-gold">
            <Layers className="h-4 w-4 text-flare" aria-hidden="true" />
            OFFICIAL POSTERS ARCHIVE
          </span>
          <h2 className="font-display-cfg mt-3 text-[clamp(2.2rem,6.5vw,4.3rem)] leading-[0.96] text-rice">
            TECHATHON <span className="text-flare">POSTERS</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-silver sm:text-base">
            Click either official poster below to open it in full-screen high resolution.
          </p>
        </div>

        {/* Dedicated Organized Dual-Poster Vault Grid */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 lg:gap-10">
          {POSTER_ITEMS.map((poster, idx) => (
            <button
              key={poster.key}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="glass-cinema cinema-cut group flex flex-col overflow-hidden p-4 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_64px_rgba(0,0,0,0.65)]"
            >
              <div className="relative w-full overflow-hidden rounded-xl bg-eclipse/80">
                <span
                  className="absolute top-3 left-3 z-10 rounded-full bg-eclipse/90 px-3 py-1 font-mono-cfg text-[10px] font-bold uppercase tracking-widest backdrop-blur-md"
                  style={{ color: poster.accent, border: `1px solid ${poster.accent}55` }}
                >
                  {poster.badge}
                </span>
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={poster.src}
                    alt={poster.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="absolute inset-0 flex items-center justify-center bg-eclipse/0 transition-colors duration-300 group-hover:bg-eclipse/45">
                  <span className="inline-flex scale-90 items-center gap-2 rounded-full bg-flare px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-eclipse opacity-0 shadow-xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Open Poster</span>
                  </span>
                </span>
              </div>

              <div className="mt-4 flex w-full items-center justify-between gap-3 px-1">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-rice sm:text-lg">
                    {poster.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-silver">{poster.subtitle}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-eclipse/70 text-gold transition-colors group-hover:border-flare group-hover:bg-flare group-hover:text-eclipse">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Full-Screen Poster Lightbox with Prev/Next & Download */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-eclipse/92 p-4 backdrop-blur-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-sheet-rise relative flex max-h-[92svh] w-full max-w-xl flex-col rounded-2xl border border-gold/45 bg-panel p-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close poster viewer"
              className="absolute -top-3 -right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-crimson text-rice shadow-lg transition-transform hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative overflow-hidden rounded-xl bg-eclipse">
              <img
                src={activePoster.src}
                alt={activePoster.title}
                className="mx-auto max-h-[72svh] w-full object-contain"
              />
              {/* Prev / Next arrows */}
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((i) => (i - 1 + POSTER_ITEMS.length) % POSTER_ITEMS.length)
                }
                aria-label="Previous poster"
                className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-rice/25 bg-eclipse/80 text-rice backdrop-blur-sm transition-colors hover:border-flare hover:text-flare"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i + 1) % POSTER_ITEMS.length)}
                aria-label="Next poster"
                className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-rice/25 bg-eclipse/80 text-rice backdrop-blur-sm transition-colors hover:border-flare hover:text-flare"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
              <div>
                <div className="font-mono-cfg text-[10px] font-bold uppercase tracking-widest text-gold">
                  {activePoster.badge}
                </div>
                <div className="text-sm font-bold text-rice">{activePoster.title}</div>
              </div>
              <a
                href={activePoster.src}
                download={activePoster.filename}
                className="btn-flare inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-xs font-extrabold uppercase tracking-wider"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

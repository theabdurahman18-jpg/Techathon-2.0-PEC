export function MissionJourneySection() {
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
            The Hokage&apos;s official 24-hour mission scroll is currently being inscribed.
          </p>
        </div>

        {/* Naruto-Style Coming Soon Scroll Board */}
        <div className="glass-cinema relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gold/35 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141012]">
            <img
              src="/assets/kakashi-coming-soon.jpg"
              alt="Kakashi Hatake leaning on a Hidden Leaf Coming Soon mission board"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#120D0F] via-transparent to-[#120D0F]/35"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-between gap-4 border-t border-gold/20 bg-[#161114]/95 px-6 py-6 text-center sm:flex-row sm:text-left">
            <div>
              <div className="font-mono-cfg text-xs font-bold uppercase tracking-[0.2em] text-flare">
                MISSION SCHEDULE • COMING SOON
              </div>
              <p className="mt-1 text-sm text-rice/85">
                Checkpoints, mentor rounds, and battle timings for{' '}
                <strong className="text-gold">February 25 &amp; 26, 2027</strong> will be revealed
                shortly.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-flare/50 bg-flare/15 px-4 py-2 font-mono-cfg text-xs font-bold uppercase tracking-widest text-flare">
              Stay Tuned, Shinobi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

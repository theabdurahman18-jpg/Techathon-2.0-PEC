import { PARTNER_LOGOS_ROW_1, PARTNER_LOGOS_ROW_2 } from '../config/content';

/**
 * Dual-row opposing-direction infinite scrolling logo marquee featuring
 * ALL 17 real sponsor, company, community & institutional accreditation logos.
 */
export function SponsorMarquee() {
  return (
    <section
      aria-label="Sponsors, partners and accreditations"
      className="section-band-sapphire ticker-pause relative overflow-x-clip border-y border-indigoaccent/20 py-10 sm:py-12"
    >
      <p className="mb-6 text-center font-mono-cfg text-[11px] font-bold uppercase tracking-[0.26em] text-gold">
        ACADEMY PARTNERS
      </p>

      {/* Edge fade masks matching twilight obsidian-jade band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-28"
        style={{ background: 'linear-gradient(to right, rgba(22,24,21,0.96), transparent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-28"
        style={{ background: 'linear-gradient(to left, rgba(22,24,21,0.96), transparent)' }}
      />

      {/* Row 1 scrolling left */}
      <div className="mb-4 overflow-hidden">
        <div className="ticker-left flex items-center gap-4 sm:gap-6">
          {[...PARTNER_LOGOS_ROW_1, ...PARTNER_LOGOS_ROW_1].map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-obsidian/70 px-4 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-flare/55 sm:h-[72px] sm:w-44"
              title={logo.name}
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className="max-h-11 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 scrolling right */}
      <div className="overflow-hidden">
        <div className="ticker-right flex items-center gap-4 sm:gap-6">
          {[...PARTNER_LOGOS_ROW_2, ...PARTNER_LOGOS_ROW_2].map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-obsidian/70 px-4 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-flare/55 sm:h-[72px] sm:w-44"
              title={logo.name}
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className="max-h-11 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

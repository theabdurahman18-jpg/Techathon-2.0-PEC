import { useState } from 'react';
import { Award, ShieldCheck, Trophy } from 'lucide-react';
import { ASSETS, GUILD_MEMBERS, PRIZES } from '../config/content';
import { useInView } from '../hooks/useInView';

export function PrizesGuildSection() {
  const [guildTab, setGuildTab] = useState('judges');
  const [ref, inView] = useInView();

  const members = guildTab === 'judges' ? GUILD_MEMBERS.judges : GUILD_MEMBERS.mentors;

  return (
    <section
      id="prizes"
      ref={ref}
      className="section-band-navy relative scroll-mt-20 overflow-x-clip border-t border-indigoaccent/20 py-20 sm:py-28"
    >
      {/* Original AI-generated night innovation dojo courtyard art blended with navy-purple gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-32"
        style={{ backgroundImage: `url('${ASSETS.dojoNightArt}')` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(22,14,17,0.9) 0%, rgba(30,20,18,0.74) 55%, rgba(20,26,23,0.94) 100%)',
        }}
      />

      <div
        className={`scene-reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 ${
          inView ? 'in-view' : ''
        }`}
      >
        {/* PRIZES PODIUM */}
        <div className="mb-12 text-center">
          <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-gold">
            CHAPTER VI // GLORY &amp; REWARDS
          </span>
          <h2 className="font-display-cfg mt-2 text-[clamp(2.3rem,7vw,4.5rem)] leading-[0.95] text-rice">
            PRIZE POOL &amp; <span className="text-flare">HONORS</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-rice/80 sm:text-base">
            Exciting prizes await! (Our 2026 edition awarded 30K+ in prizes &amp; goodies.
            Final 2027 cash pool will be revealed shortly.)
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3 lg:items-end lg:gap-6">
          {PRIZES.map((p) => (
            <article
              key={p.rank}
              className={`cinema-cut relative overflow-hidden border p-7 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-2 ${
                p.featured
                  ? 'border-flare bg-gradient-to-b from-panel/92 to-eclipse/95 shadow-[0_24px_65px_rgba(255,159,28,0.28)] lg:pb-12'
                  : 'border-rice/15 bg-obsidian/85'
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ backgroundColor: p.color }}
              />
              <div className="flex items-start justify-between">
                <span className="font-display-cfg text-5xl leading-none" style={{ color: p.color }}>
                  {p.rank}
                </span>
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-eclipse"
                  style={{ color: p.color }}
                >
                  {p.featured ? (
                    <Trophy className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Award className="h-6 w-6" aria-hidden="true" />
                  )}
                </span>
              </div>

              <div className="mt-5 font-mono-cfg text-[11px] font-bold uppercase tracking-[0.2em] text-silver">
                {p.shinobiRank}
              </div>
              <h3 className="font-display-cfg mt-1 text-3xl text-rice">{p.label}</h3>
              <div
                className="mt-4 inline-block rounded-full border px-3 py-1 font-mono-cfg text-xs font-bold"
                style={{ borderColor: `${p.color}66`, color: p.color }}
              >
                {p.cash}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-rice/85">{p.reward}</p>
            </article>
          ))}
        </div>

        {/* JUDGES & MENTORS GUILD */}
        <div id="guild" className="mt-24 scroll-mt-24 border-t border-rice/12 pt-16">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-chakra">
                JUDGES &amp; MENTORS
              </span>
              <h3 className="font-display-cfg mt-1 text-3xl text-rice sm:text-4xl">
                THE SHINOBI GUILD
              </h3>
            </div>
            <div className="inline-flex rounded-full border border-rice/15 bg-eclipse/80 p-1 backdrop-blur-md">
              {[
                { key: 'judges', label: 'Kage Judges' },
                { key: 'mentors', label: 'Jonin Mentors' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setGuildTab(t.key)}
                  className={`min-h-[40px] rounded-full px-5 font-mono-cfg text-xs font-bold uppercase tracking-wider transition-colors ${
                    guildTab === t.key
                      ? 'bg-flare text-eclipse'
                      : 'text-silver hover:text-rice'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m) => (
              <div
                key={m.id}
                className="glass-cinema rounded-xl border border-indigoaccent/25 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-chakra/60"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-flare/15 px-2.5 py-0.5 font-mono-cfg text-[10px] font-bold text-flare">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    {m.badge}
                  </span>
                  <span className="font-kanji-cfg text-lg text-indigoaccent/40">忍</span>
                </div>
                <div className="coming-soon-pill mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono-cfg text-[11px] font-bold uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-chakra animate-pulse" />
                  <span>{m.name}</span>
                </div>
                <div className="mt-2 text-xs text-silver">{m.role}</div>
                <div className="mt-4 border-t border-indigoaccent/20 pt-3 font-mono-cfg text-[10px] font-bold uppercase tracking-wider text-chakra">
                  {m.track}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

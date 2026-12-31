import { useEffect, useRef, useState } from 'react';
import { Film, Music, Pause, Play } from 'lucide-react';
import { ASSETS, VIDEO_REELS } from '../config/content';
import { useInView } from '../hooks/useInView';

export function VideoTheaterSection() {
  const [activeReel, setActiveReel] = useState(VIDEO_REELS[0]);
  const [ref, inView] = useInView();

  // Subtle instrumental background music state (for Prathyusha Engineering College film only)
  const audioRef = useRef(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.22);

  const isCampusReel = Boolean(activeReel.useInstrumentalMusic);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = musicVolume;
  }, [musicVolume]);

  // Automatically pause instrumental music when switching away from the campus film
  useEffect(() => {
    if (!isCampusReel && audioRef.current) {
      audioRef.current.pause();
      setMusicPlaying(false);
    }
  }, [isCampusReel]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      try {
        audio.volume = musicVolume;
        await audio.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    }
  };

  const handleVideoPlay = async () => {
    if (isCampusReel && audioRef.current && musicVolume > 0 && !musicPlaying) {
      try {
        audioRef.current.volume = musicVolume;
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch {
        // Ignore autoplay restrictions
      }
    }
  };

  const handleVideoPause = () => {
    if (isCampusReel && audioRef.current && musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    }
  };

  return (
    <section
      id="cinema"
      ref={ref}
      className="section-band-purple relative scroll-mt-20 overflow-x-clip border-t border-indigoaccent/20 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EA580C 0%, transparent 70%)' }}
      />

      <div
        className={`scene-reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 ${
          inView ? 'in-view' : ''
        }`}
      >
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono-cfg text-xs font-bold uppercase tracking-[0.22em] text-chakra">
              <Film className="h-4 w-4" aria-hidden="true" />
              CHAPTER 3 // CINEMA REEL
            </span>
            <h2 className="font-display-cfg mt-2 text-[clamp(2.2rem,6.5vw,4.2rem)] leading-[0.96] text-rice">
              CAMPUS &amp; <span className="text-flare">TECHATHON X&apos;26</span> FILMS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-silver">
            Actual footage from Prathyusha Engineering College and our 2026 edition.
            Videos stream on demand when you press play to keep mobile data fast.
          </p>
        </div>

        {/* Main Cinema Stage */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden border border-rice/20 bg-eclipse md:cinema-cut md:shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
              <div className="aspect-video w-full bg-eclipse">
                <video
                  key={activeReel.src}
                  controls
                  playsInline
                  webkit-playsinline="true"
                  muted={isCampusReel}
                  preload="metadata"
                  poster={activeReel.poster}
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onEnded={handleVideoPause}
                  onVolumeChange={(e) => {
                    if (isCampusReel && (!e.currentTarget.muted || e.currentTarget.volume > 0)) {
                      e.currentTarget.muted = true;
                      e.currentTarget.volume = 0;
                    }
                  }}
                  className={`h-full w-full transform-gpu object-cover ${isCampusReel ? 'campus-video-no-mute' : ''}`}
                >
                  <source src={activeReel.src} type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rice/12 bg-obsidian/95 px-5 py-4">
                <div>
                  <span className="font-mono-cfg text-[10px] font-bold uppercase tracking-[0.18em] text-flare">
                    {activeReel.tag} • {activeReel.duration}
                  </span>
                  <h3 className="text-lg font-bold text-rice sm:text-xl">
                    {activeReel.title}
                  </h3>
                  <p className="text-xs text-silver sm:text-sm">{activeReel.subtitle}</p>
                </div>

                {/* Subtle Instrumental Music Controls (Campus section only — no Sound Off/Mute button shown) */}
                {isCampusReel && (
                  <div
                    className="flex flex-wrap items-center gap-2 rounded-full border border-gold/30 bg-eclipse/90 px-3 py-1.5"
                    aria-label="Campus instrumental background music controls"
                  >
                    <audio ref={audioRef} src={ASSETS.collegeMusic} loop preload="none" />
                    <Music className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span className="hidden font-mono-cfg text-[10px] font-bold uppercase tracking-wider text-silver sm:inline">
                      Ambient BGM
                    </span>
                    <button
                      type="button"
                      onClick={toggleMusic}
                      aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-flare/15 px-3 font-mono-cfg text-[10px] font-bold uppercase tracking-wider text-flare transition-colors hover:bg-flare hover:text-eclipse"
                    >
                      {musicPlaying ? (
                        <>
                          <Pause className="h-3 w-3" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="0.6"
                      step="0.02"
                      value={musicVolume}
                      onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                      aria-label="Background music volume"
                      className="h-1 w-16 cursor-pointer accent-[#FF9F1C]"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Reel Selector List */}
          <div className="space-y-3 lg:col-span-4">
            {VIDEO_REELS.map((reel, idx) => {
              const selected = reel.id === activeReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className={`group flex w-full items-center gap-4 rounded-xl border p-3.5 text-left transition-all ${
                    selected
                      ? 'border-flare bg-panel shadow-[0_0_24px_rgba(255,159,28,0.18)]'
                      : 'border-rice/12 bg-obsidian/75 hover:border-rice/35'
                  }`}
                >
                  <div className="relative flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-eclipse">
                    <img
                      src={reel.poster}
                      alt={reel.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-75 transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm ${
                        selected
                          ? 'bg-flare text-eclipse'
                          : 'bg-eclipse/75 text-rice'
                      }`}
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-cfg text-[10px] font-bold uppercase tracking-widest text-gold">
                      0{idx + 1} • {reel.tag}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-rice">
                      {reel.title}
                    </div>
                    <div className="mt-0.5 text-xs text-silver">{reel.duration}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

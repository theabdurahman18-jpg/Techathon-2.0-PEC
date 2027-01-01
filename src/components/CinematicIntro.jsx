import { useEffect, useRef, useState } from 'react';
import { FastForward, Volume2, VolumeX } from 'lucide-react';

export function ShinobiEclipseMark({ className = 'h-12 w-auto' }) {
  return (
    <img
      src="/assets/techathon-logo.webp"
      alt="TECHATHON X 2.0"
      className={className}
    />
  );
}

export function CinematicIntro({ onComplete }) {
  const videoRef = useRef(null);
  const [exiting, setExiting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const finish = () => {
    if (exiting) return;
    setExiting(true);
    try {
      sessionStorage.setItem('techathon_x2_intro_seen', '1');
    } catch {
      // ignore storage errors
    }
    window.setTimeout(() => {
      onComplete();
    }, 500);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    const vid = videoRef.current;
    if (!vid) return undefined;

    const startPlayback = () => {
      setIsReady(true);
      vid.muted = false;
      vid.volume = 1.0;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Browser blocked unmuted autoplay: fall back to muted autoplay & show Sound toggle
          vid.muted = true;
          setIsMuted(true);
          vid.play().catch(() => {});
        });
      }
    };

    if (vid.readyState >= 3) {
      startPlayback();
      return undefined;
    }

    vid.addEventListener('canplay', startPlayback, { once: true });
    vid.load();
    return () => {
      vid.removeEventListener('canplay', startPlayback);
    };
  }, []);

  const toggleSound = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    if (!nextMuted) {
      vid.volume = 1.0;
      vid.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };

  return (
    <div
      role="dialog"
      aria-label="TECHATHON X 2.0 Opening Video"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#161013] transition-opacity duration-500 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Mobile ambient orange glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,107,26,0.22),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(220,38,38,0.18),transparent_55%)] md:hidden"
      />

      {/* Mobile Top Branding */}
      <div className="pointer-events-none absolute inset-x-0 top-14 z-10 flex flex-col items-center px-6 text-center md:hidden">
        <img
          src="/assets/pec-logo.png"
          alt="Prathyusha Engineering College"
          className="mx-auto mb-1.5 h-10 w-auto object-contain drop-shadow-[0_2px_10px_rgba(255,107,26,0.35)]"
        />
        <span className="font-mono-cfg text-sm font-extrabold uppercase tracking-[0.18em] text-flare sm:text-base">
          Prathyusha Engineering College
        </span>
        <span className="mt-0.5 font-mono-cfg text-[11px] font-semibold tracking-[0.12em] text-[#FDE68A]/90">
          (An Autonomous Institution)
        </span>
        <img
          src="/assets/techathon-logo.png"
          alt="TECHATHON X 2.0"
          className="mt-3.5 h-12 w-auto object-contain drop-shadow-[0_2px_12px_rgba(255,107,26,0.35)]"
        />
      </div>

      <video
        ref={videoRef}
        src="/assets/intro-video.mp4"
        playsInline
        webkit-playsinline="true"
        preload="auto"
        disablePictureInPicture
        onCanPlay={() => setIsReady(true)}
        onEnded={finish}
        onError={finish}
        className={`relative z-10 w-screen transform-gpu will-change-transform [backface-visibility:hidden] border-y border-flare/30 object-contain shadow-[0_0_40px_rgba(255,107,26,0.2)] transition-opacity duration-300 md:h-screen md:border-0 md:object-cover md:shadow-none ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Mobile Bottom Tagline */}
      <div className="pointer-events-none absolute inset-x-0 bottom-10 z-10 flex flex-col items-center px-6 text-center md:hidden">
        <p className="font-mono-cfg text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/90">
          24-Hour National Level Hackathon
        </p>
        <p className="mt-1 text-xs text-silver/80">
          Department of Artificial Intelligence &amp; Data Science
        </p>
      </div>

      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(0,0,0,0.55)_100%)]"
      />

      {/* Sound Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
        className="fixed left-3 top-[max(0.75rem,env(safe-area-inset-top))] z-20 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/70 px-3.5 py-2 font-mono-cfg text-[11px] font-bold uppercase tracking-wider text-rice backdrop-blur-md transition-colors hover:border-flare hover:text-flare sm:left-5 sm:top-5 sm:px-4 sm:text-xs"
      >
        {isMuted ? (
          <>
            <VolumeX className="h-3.5 w-3.5 text-flare" aria-hidden="true" />
            <span>Tap for Sound</span>
          </>
        ) : (
          <>
            <Volume2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Sound On</span>
          </>
        )}
      </button>

      {/* Skip Intro */}
      <button
        type="button"
        onClick={finish}
        className="fixed right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-20 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/70 px-3.5 py-2 font-mono-cfg text-[11px] font-bold uppercase tracking-wider text-rice backdrop-blur-md transition-colors hover:border-flare hover:text-flare sm:right-5 sm:top-5 sm:px-4 sm:text-xs"
      >
        <span>Skip Intro</span>
        <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

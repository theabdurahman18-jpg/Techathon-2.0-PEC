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
    if (!vid) return;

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
      <video
        ref={videoRef}
        src="/assets/intro-video.mp4"
        autoPlay
        playsInline
        webkit-playsinline="true"
        preload="auto"
        onEnded={finish}
        onError={finish}
        className="h-[100dvh] w-screen transform-gpu object-contain md:h-screen md:object-cover md:brightness-[1.04] md:contrast-[1.08] md:saturate-[1.12]"
      />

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

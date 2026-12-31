import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS, DOMAINS, EVENT_INFO, NAV_ITEMS } from './config/content';
import { useMediaQuery } from './hooks/useMediaQuery';
import { CinematicIntro } from './components/CinematicIntro';
import { CinemaNavbar } from './components/CinemaNavbar';
import { CinemaHero } from './components/CinemaHero';
import { SponsorMarquee } from './components/SponsorMarquee';
import { StorySection } from './components/StorySection';
import { VideoTheaterSection } from './components/VideoTheaterSection';
import { LegacySection } from './components/LegacySection';
import { MissionCardsSection } from './components/MissionCardsSection';
import { MissionJourneySection } from './components/MissionJourneySection';
import { PrizesGuildSection } from './components/PrizesGuildSection';
import { RegisterFooterSection } from './components/RegisterFooterSection';
import { ScrollMotionLayer } from './components/ScrollMotionLayer';
import { MobileActionBar } from './components/MobileActionBar';
import { MobileTouchCursor } from './components/MobileTouchCursor';

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return sessionStorage.getItem('techathon_x2_intro_seen') !== '1';
    } catch {
      return false;
    }
  });
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [activeId, setActiveId] = useState('home');
  const [registerTab, setRegisterTab] = useState('qr');
  const [passDomain, setPassDomain] = useState(DOMAINS[0].title);
  const bgmRef = useRef(null);

  // Auto-play website background music on both desktop and mobile (with first-gesture fallback if blocked by browser autoplay policy)
  useEffect(() => {
    const audio = bgmRef.current;
    if (!audio) return undefined;

    if (showIntro) {
      audio.pause();
      return undefined;
    }

    audio.volume = 0.25;
    let unlocked = false;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('keydown', tryPlay);
    };

    const tryPlay = () => {
      if (unlocked) return;
      audio
        .play()
        .then(() => {
          unlocked = true;
          removeUnlockListeners();
        })
        .catch(() => {
          // Wait for first user gesture if browser blocks unmuted autoplay
        });
    };

    tryPlay();
    window.addEventListener('pointerdown', tryPlay, { passive: true });
    window.addEventListener('touchstart', tryPlay, { passive: true });
    window.addEventListener('keydown', tryPlay, { passive: true });

    return removeUnlockListeners;
  }, [showIntro]);

  useEffect(() => {
    if (isMobile) return undefined;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        let bestId = NAV_ITEMS[0].id;
        let bestDist = Infinity;
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (!el) continue;
          const dist = Math.abs(el.getBoundingClientRect().top - 140);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = item.id;
          }
        }
        setActiveId(bestId);
        raf = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  const handleNavigate = useCallback(
    (id) => {
      if (isMobile) {
        setActiveId(id);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (NAV_ITEMS.some((n) => n.id === id)) setActiveId(id);
      }
    },
    [isMobile]
  );

  const handleSelectDomain = useCallback(
    (domainTitle) => {
      setPassDomain(domainTitle);
      setRegisterTab('pass');
      handleNavigate('register');
    },
    [handleNavigate]
  );

  // Guarantee body scroll is unlocked whenever intro is not showing
  useEffect(() => {
    if (!showIntro) {
      document.body.style.overflow = '';
    }
  }, [showIntro]);

  return (
    <div className="bg-tech-cosmos relative min-h-screen w-full overflow-x-clip text-rice">
      <audio ref={bgmRef} src={ASSETS.collegeMusic} loop preload="auto" playsInline />
      {/* Persistent lighter Hidden Leaf Village / mobile Naruto backdrop */}
      <div
        aria-hidden="true"
        className="responsive-site-bg pointer-events-none fixed inset-0 z-0 opacity-65 md:opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 15%, rgba(255,159,28,0.16), transparent 65%), linear-gradient(180deg, rgba(34,22,24,0.32) 0%, rgba(30,22,24,0.42) 55%, rgba(24,36,32,0.50) 100%)',
        }}
      />
      <ScrollMotionLayer />
      <MobileTouchCursor />
      {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}

      <CinemaNavbar
        activeId={activeId}
        onNavigate={handleNavigate}
        onReplayIntro={() => setShowIntro(true)}
      />

      <main className={`relative z-10 ${isMobile ? 'min-h-[100dvh] pb-20' : ''}`}>
        {(!isMobile || activeId === 'home') && (
          <>
            <CinemaHero
              onRegister={() => handleNavigate('register')}
              onWatchReel={() => handleNavigate('cinema')}
            />
            <SponsorMarquee />
          </>
        )}
        {(!isMobile || activeId === 'story') && <StorySection />}
        {(!isMobile || activeId === 'cinema') && (
          <>
            <VideoTheaterSection />
            <LegacySection />
          </>
        )}
        {(!isMobile || activeId === 'domains') && (
          <MissionCardsSection onSelectDomain={handleSelectDomain} />
        )}
        {(!isMobile || activeId === 'journey') && <MissionJourneySection />}
        {(!isMobile || activeId === 'prizes') && <PrizesGuildSection />}
        {(!isMobile || activeId === 'register') && (
          <RegisterFooterSection
            activeTab={registerTab}
            setActiveTab={setRegisterTab}
            passDomain={passDomain}
            setPassDomain={setPassDomain}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <MobileActionBar activeId={activeId} onNavigate={handleNavigate} />
    </div>
  );
}

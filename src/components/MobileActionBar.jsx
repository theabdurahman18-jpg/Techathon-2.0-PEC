import { useEffect, useState } from 'react';
import { Compass, Flame } from 'lucide-react';
import { EVENT_INFO } from '../config/content';

export function MobileActionBar({ onNavigate }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div
      className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-rice/15 bg-eclipse/95 px-3 pt-2.5 backdrop-blur-xl md:hidden"
      aria-label="Mobile quick actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate('domains')}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-rice/20 bg-obsidian text-xs font-bold uppercase tracking-wider text-rice"
        >
          <Compass className="h-4 w-4 text-chakra" aria-hidden="true" />
          <span>Missions</span>
        </button>
        <a
          href={EVENT_INFO.googleFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-flare inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider"
        >
          <Flame className="h-4 w-4" aria-hidden="true" />
          <span>Register</span>
        </a>
      </div>
    </div>
  );
}

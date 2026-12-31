import {
  Award,
  BookOpen,
  Compass,
  Film,
  Flame,
  History,
  Home,
} from 'lucide-react';

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'story', label: 'Story', icon: BookOpen },
  { id: 'cinema', label: 'Videos', icon: Film },
  { id: 'legacy', label: 'X26', icon: History },
  { id: 'journey', label: 'Journey', icon: Compass },
  { id: 'prizes', label: 'Prizes', icon: Award },
  { id: 'register', label: 'Register', icon: Flame, isCta: true },
];

export function MobileActionBar({ activeId = 'home', onNavigate }) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-rice/15 bg-obsidian/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(0,0,0,0.6)] md:hidden"
    >
      <div className="flex items-center gap-1 overflow-x-auto px-2 py-2 no-scrollbar">
        {MOBILE_NAV_ITEMS.map(({ id, label, icon: Icon, isCta }) => {
          const isActive = activeId === id;
          if (isCta) {
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`ml-auto flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-flare text-eclipse shadow-[0_0_16px_rgba(255,107,26,0.5)]'
                    : 'bg-flare/20 text-flare border border-flare/50'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          }

          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`flex min-w-[54px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                isActive
                  ? 'bg-rice/15 text-flare'
                  : 'text-silver hover:text-rice'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

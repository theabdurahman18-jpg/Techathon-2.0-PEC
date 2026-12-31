import {
  Award,
  BookOpen,
  Compass,
  Film,
  Home,
  Layers,
} from 'lucide-react';

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'story', label: 'Story', icon: BookOpen },
  { id: 'cinema', label: 'X26 Media', icon: Film },
  { id: 'domains', label: 'Domains', icon: Layers },
  { id: 'journey', label: 'Machine Journey', icon: Compass },
  { id: 'prizes', label: 'Prizes', icon: Award },
];

export function MobileActionBar({ activeId = 'home', onNavigate }) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-rice/15 bg-obsidian/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(0,0,0,0.6)] md:hidden"
    >
      <div className="grid grid-cols-6 items-stretch gap-0.5 px-1 py-1.5">
        {MOBILE_NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeId === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-center text-[9px] font-bold uppercase leading-[1.15] tracking-wide transition-colors ${
                isActive
                  ? 'bg-flare/20 text-flare ring-1 ring-flare/45 shadow-[0_0_12px_rgba(255,107,26,0.25)]'
                  : 'text-silver hover:bg-rice/5 hover:text-rice'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="line-clamp-2 break-words">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

import React from 'react';
import { Home, Compass, BookMarked, User } from 'lucide-react';

export type AcademyTab = 'home' | 'explore' | 'library' | 'profile';

interface BottomNavProps {
  activeTab: AcademyTab;
  onSelect: (tab: AcademyTab) => void;
  enrolledCount?: number;
}

const ITEMS: { id: AcademyTab; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'explore', label: 'Explore', Icon: Compass },
  { id: 'library', label: 'Library', Icon: BookMarked },
  { id: 'profile', label: 'Profile', Icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelect, enrolledCount = 0 }) => {
  return (
    <nav
      aria-label="Primary mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-plum-100 pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
        {ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                isActive ? 'text-[#2d1b4e]' : 'text-[#7c7091] hover:text-[#4c2e82]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 w-10 h-0.5 rounded-full bg-[#2d1b4e]" />
              )}
              <div className="relative">
                <Icon className="w-5 h-5" />
                {id === 'library' && enrolledCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#f59e0b] text-[#2d1b4e] text-[10px] font-bold flex items-center justify-center leading-none">
                    {enrolledCount > 9 ? '9+' : enrolledCount}
                  </span>
                )}
              </div>
              <span className={`text-[11px] leading-none ${isActive ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

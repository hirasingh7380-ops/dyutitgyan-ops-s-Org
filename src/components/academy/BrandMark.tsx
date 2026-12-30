import React from 'react';
import { BookOpen } from 'lucide-react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  light?: boolean;
  showSubtext?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 'md',
  light = false,
  showSubtext = false,
}) => {
  const iconBox =
    size === 'sm'
      ? 'w-8 h-8 rounded-xl'
      : size === 'lg'
        ? 'w-14 h-14 rounded-2xl'
        : 'w-10 h-10 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';
  const titleSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} ${
          light
            ? 'bg-gradient-gold text-[#2d1b4e] shadow-md'
            : 'bg-gradient-brand text-white shadow-sm'
        } flex items-center justify-center shrink-0`}
      >
        <BookOpen className={iconSize} strokeWidth={2.4} />
      </div>
      <div className="leading-tight min-w-0">
        <div
          className={`font-display font-extrabold tracking-tight truncate ${titleSize} ${
            light ? 'text-white' : 'text-[#2d1b4e]'
          }`}
        >
          Dyudit Gyan
        </div>
        {showSubtext && (
          <div
            className={`text-[11px] font-medium tracking-wide uppercase truncate ${
              light ? 'text-purple-200' : 'text-[#6c5f82]'
            }`}
          >
            Academy
          </div>
        )}
      </div>
    </div>
  );
};

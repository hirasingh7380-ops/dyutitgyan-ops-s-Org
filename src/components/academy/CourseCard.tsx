import React, { useState } from 'react';
import { Star, Clock, Users, Gamepad2 } from 'lucide-react';
import {
  CourseItem,
  resolveCourseThumbnail,
  formatInr,
  getDiscountPercent,
} from '../../data/academyData';

interface CourseCardProps {
  course: CourseItem;
  onSelect: (course: CourseItem) => void;
  enrolled?: boolean;
  compact?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onSelect,
  enrolled = false,
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imgSrc = resolveCourseThumbnail(course);
  const discount = getDiscountPercent(course.priceInr, course.originalPriceInr);

  return (
    <button
      type="button"
      onClick={() => onSelect(course)}
      className="group w-full text-left bg-white rounded-2xl border border-plum-100/90 shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden flex flex-col cursor-pointer active:scale-[0.99]"
    >
      <div className={`relative w-full overflow-hidden bg-gradient-hero ${compact ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
        {!imgFailed ? (
          <img
            src={imgSrc}
            alt={course.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 text-white/90 font-display font-bold text-center text-sm">
            {course.category}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
          {course.isKidsGame && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-400 text-[#2d1b4e] text-[11px] font-bold shadow-sm">
              <Gamepad2 className="w-3 h-3" />
              Playable
            </span>
          )}
          {enrolled && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-500 text-white text-[11px] font-bold shadow-sm">
              Enrolled
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="text-[11px] font-semibold text-[#6b43b0] uppercase tracking-wider mb-1 truncate">
          {course.category}
        </div>
        <h3 className="font-display font-bold text-[15px] leading-snug text-[#1b1426] line-clamp-2 mb-1.5 group-hover:text-[#3d2469] transition-colors">
          {course.title}
        </h3>
        <div className="text-xs text-[#6c5f82] mb-3 truncate">{course.instructor}</div>

        <div className="mt-auto pt-2.5 border-t border-plum-50 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-[#4b3e61] whitespace-nowrap">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
            <span className="font-bold">{course.rating.toFixed(1)}</span>
            <span className="text-[#9b8faf]">·</span>
            <Clock className="w-3 h-3 text-[#7c7091] shrink-0" />
            <span>{course.durationHours}h</span>
            {!compact && (
              <>
                <span className="text-[#9b8faf] hidden sm:inline">·</span>
                <Users className="w-3 h-3 text-[#7c7091] hidden sm:inline shrink-0" />
                <span className="hidden sm:inline">
                  {course.studentsCount.toLocaleString('en-IN')}
                </span>
              </>
            )}
          </div>
          <div className="flex items-baseline gap-1.5 shrink-0">
            <span className={`font-display font-extrabold text-sm ${course.priceInr === 0 ? 'text-emerald-700' : 'text-[#2d1b4e]'}`}>
              {formatInr(course.priceInr)}
            </span>
            {course.priceInr > 0 && course.originalPriceInr > course.priceInr && (
              <span className="text-[11px] text-[#9b8faf] line-through">
                ₹{course.originalPriceInr.toLocaleString('en-IN')}
              </span>
            )}
            {discount > 0 && course.priceInr > 0 && (
              <span className="hidden lg:inline text-[11px] font-bold text-emerald-700">
                {discount}% off
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
};

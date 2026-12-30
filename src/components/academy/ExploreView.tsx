import React from 'react';
import { Search, Gamepad2, Play, X } from 'lucide-react';
import {
  ACADEMY_CATEGORIES,
  CategorySlug,
  CourseItem,
} from '../../data/academyData';
import { CourseCard } from './CourseCard';

interface ExploreViewProps {
  courses: CourseItem[];
  enrolledIds: Set<string>;
  selectedCategory: CategorySlug | 'all';
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategorySlug | 'all') => void;
  onSelectCourse: (course: CourseItem) => void;
  onLaunchGame: () => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  courses,
  enrolledIds,
  selectedCategory,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onSelectCourse,
  onLaunchGame,
}) => {
  const filterCats = ACADEMY_CATEGORIES.filter((c) => c.slug !== 'donation');
  const activeMeta =
    selectedCategory === 'all'
      ? null
      : filterCats.find((c) => c.slug === selectedCategory) ?? null;

  const q = searchQuery.trim().toLowerCase();
  const filtered = courses.filter((course) => {
    const matchesCat =
      selectedCategory === 'all' ||
      (activeMeta ? course.category === activeMeta.dbValue : true);
    const matchesSearch =
      q.length === 0 ||
      course.title.toLowerCase().includes(q) ||
      course.instructor.toLowerCase().includes(q) ||
      course.category.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2d1b4e]">
            {activeMeta ? activeMeta.name : 'Explore Courses'}
          </h1>
          <p className="text-sm text-[#6c5f82] mt-1">
            {activeMeta
              ? activeMeta.tagline
              : `${filtered.length} ${filtered.length === 1 ? 'course' : 'courses'} ready to learn`}
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#7c7091] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search courses or teachers..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-plum-100 text-sm text-[#1b1426] placeholder:text-[#8b7fa0] focus:outline-none focus:border-[#6b43b0] shadow-card"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7c7091] hover:text-[#2d1b4e] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#2d1b4e] text-white shadow-sm'
              : 'bg-white text-[#5b4f6e] border border-plum-100 hover:border-[#6b43b0]/40'
          }`}
        >
          All Categories
        </button>
        {filterCats.map((cat) => {
          const isActive = selectedCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                isActive
                  ? 'bg-[#2d1b4e] text-white shadow-sm'
                  : 'bg-white text-[#5b4f6e] border border-plum-100 hover:border-[#6b43b0]/40'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Prominent Kids Game Banner inside Kids Class category */}
      {(selectedCategory === 'kids' || selectedCategory === 'all') && (
        <div className="rounded-2xl bg-gradient-hero text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-gold text-[#2d1b4e] flex items-center justify-center shrink-0">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display font-bold text-base sm:text-lg">
                Interactive Kids Learning Game
              </div>
              <div className="text-xs sm:text-sm text-purple-100/85">
                Hindi Swar/Vyanjan · English A–Z Picture Voice · Math 1–50 & Tables · Drawing
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onLaunchGame}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-gold text-[#2d1b4e] font-display font-extrabold text-sm hover:brightness-105 active:scale-[0.98] transition shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-[#2d1b4e]" />
            Launch Game
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-plum-100 p-10 text-center shadow-card">
          <h3 className="font-display font-bold text-lg text-[#2d1b4e] mb-1">
            {courses.length === 0 ? 'No courses published yet' : 'No matching courses'}
          </h3>
          <p className="text-sm text-[#6c5f82] mb-4">
            {courses.length === 0
              ? 'Courses added by admins will appear here automatically.'
              : 'Try another keyword or switch back to all categories.'}
          </p>
          {courses.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('all');
              }}
              className="px-4 py-2 rounded-xl bg-plum-100 text-[#2d1b4e] text-xs font-bold hover:bg-plum-100/80 transition cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              enrolled={enrolledIds.has(course.id)}
              onSelect={onSelectCourse}
            />
          ))}
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  Search,
  Gamepad2,
  Play,
  GraduationCap,
  Baby,
  BookOpenText,
  Languages,
  Monitor,
  HeartHandshake,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import {
  ACADEMY_CATEGORIES,
  CategorySlug,
  CourseItem,
  HERO_BANNER_IMAGE,
} from '../../data/academyData';
import { CourseCard } from './CourseCard';

interface HomeViewProps {
  firstName: string;
  courses: CourseItem[];
  enrolledIds: Set<string>;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSubmitSearch: () => void;
  onSelectCategory: (slug: CategorySlug) => void;
  onSelectCourse: (course: CourseItem) => void;
  onOpenExplore: () => void;
  onLaunchGame: () => void;
  onOpenDonate: () => void;
}

const CAT_ICONS: Record<CategorySlug, React.ComponentType<{ className?: string }>> = {
  navodaya: GraduationCap,
  kids: Baby,
  story: BookOpenText,
  english: Languages,
  computer: Monitor,
  donation: HeartHandshake,
};

export const HomeView: React.FC<HomeViewProps> = ({
  firstName,
  courses,
  enrolledIds,
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  onSelectCategory,
  onSelectCourse,
  onOpenExplore,
  onLaunchGame,
  onOpenDonate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const featured = courses.filter((c) => c.isFeatured);
  const popular = courses.length > 0 ? courses.slice(0, 6) : [];

  return (
    <div className="space-y-8 pb-8">
      {/* Greeting + Search Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-hero text-white p-6 sm:p-8 lg:p-10 shadow-card">
        {!heroImgFailed && (
          <img
            src={HERO_BANNER_IMAGE}
            alt="Students learning at Dyudit Gyan Academy"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity pointer-events-none"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2d1b4e]/95 via-[#3d2469]/80 to-[#2d1b4e]/55 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
          <div>
            <p className="text-xs sm:text-sm font-medium text-amber-300 mb-1.5">
              Namaste, {firstName || 'Learner'}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight mb-3">
              Learn Smarter, Grow Stronger Every Day
            </h1>
            <p className="text-sm text-purple-100/90 max-w-xl leading-relaxed mb-5">
              Explore Navodaya batches, English speaking, computer basics, moral stories, and our interactive voice-guided Kids Learning Game.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmitSearch();
              }}
              className="flex items-center gap-2 max-w-lg bg-white rounded-2xl p-1.5 shadow-lg"
            >
              <Search className="w-4 h-4 text-[#7c7091] ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Navodaya, English, Computer, Kids..."
                className="flex-1 min-w-0 bg-transparent text-sm text-[#1b1426] placeholder:text-[#8b7fa0] focus:outline-none py-2"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-brand text-white text-xs font-bold hover:opacity-95 transition shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>

          {/* Embedded Kids Game Hero Launch Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-gold text-[#2d1b4e] flex items-center justify-center shrink-0 shadow-md">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-base text-white truncate">
                  Kids Learning Game
                </div>
                <div className="text-xs text-purple-200 truncate">
                  Hindi · English · Math · Drawing
                </div>
              </div>
            </div>
            <p className="text-xs text-purple-100/85 leading-relaxed mb-4">
              Play interactive voice lessons right inside the academy — phonics, A–Z picture cards, tables, addition, and balloon pop.
            </p>
            <button
              type="button"
              onClick={onLaunchGame}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-gold text-[#2d1b4e] font-display font-extrabold text-sm flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.99] transition shadow-md cursor-pointer"
            >
              <Play className="w-4 h-4 fill-[#2d1b4e]" />
              Play Now (Free)
            </button>
          </div>
        </div>
      </section>

      {/* Categories Grid (Exact 6 from reference) */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2d1b4e]">
            Categories
          </h2>
          <button
            type="button"
            onClick={onOpenExplore}
            className="text-xs font-bold text-[#6b43b0] hover:text-[#2d1b4e] inline-flex items-center gap-0.5 cursor-pointer"
          >
            All Courses <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {ACADEMY_CATEGORIES.map((cat) => {
            const Icon = CAT_ICONS[cat.slug];
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className="group bg-white rounded-2xl border border-plum-100 p-4 text-left shadow-card hover:shadow-card-hover hover:border-[#6b43b0]/30 transition-all cursor-pointer active:scale-[0.98]"
              >
                <div className={`w-10 h-10 rounded-xl ${cat.accentBg} ${cat.accentText} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display font-bold text-sm text-[#1b1426] leading-tight truncate">
                  {cat.name}
                </div>
                <div className="text-[11px] text-[#6c5f82] mt-0.5 truncate">
                  {cat.tagline}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Courses */}
      {featured.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2d1b4e] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Featured Courses
            </h2>
            <button
              type="button"
              onClick={onOpenExplore}
              className="text-xs font-bold text-[#6b43b0] hover:text-[#2d1b4e] inline-flex items-center gap-0.5 cursor-pointer"
            >
              See all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.slice(0, 4).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                enrolled={enrolledIds.has(course.id)}
                onSelect={onSelectCourse}
              />
            ))}
          </div>
        </section>
      )}

      {/* Empty Courses State when no courses are published */}
      {courses.length === 0 && (
        <section className="bg-white rounded-3xl border border-plum-100 shadow-card p-8 sm:p-10 text-center">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2d1b4e] mb-1.5">
            No Courses Published Yet
          </h2>
          <p className="text-sm text-[#6c5f82] max-w-md mx-auto">
            New batches will appear here once published. Meanwhile, play the free Kids Learning Game above!
          </p>
        </section>
      )}

      {/* Popular Catalog */}
      {popular.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2d1b4e]">
              Popular Learning Tracks
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popular.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                enrolled={enrolledIds.has(course.id)}
                onSelect={onSelectCourse}
                compact
              />
            ))}
          </div>
        </section>
      )}

      {/* Community Mission Donation Banner */}
      <section className="rounded-3xl bg-white border border-plum-100 shadow-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#6b43b0] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base sm:text-lg text-[#2d1b4e]">
              Support Free Education for Every Child
            </h3>
            <p className="text-xs sm:text-sm text-[#5b4f6e] mt-1 max-w-xl leading-relaxed">
              Your small contribution helps us keep Hindi, English & Math learning games free for rural and young students across India.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenDonate}
          className="px-5 py-3 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 active:scale-[0.99] transition shrink-0 cursor-pointer"
        >
          Donate Now
        </button>
      </section>
    </div>
  );
};

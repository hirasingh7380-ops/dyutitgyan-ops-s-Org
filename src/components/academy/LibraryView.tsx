import React from 'react';
import { BookMarked, Play, Compass, Gamepad2, CheckCircle2 } from 'lucide-react';
import {
  EnrollmentItem,
  THUMBNAIL_MAP,
} from '../../data/academyData';

interface LibraryViewProps {
  isSignedIn: boolean;
  enrollments: EnrollmentItem[];
  onSignIn: () => void;
  onExplore: () => void;
  onOpenCourseId: (courseId: string) => void;
  onLaunchGame: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  isSignedIn,
  enrollments,
  onSignIn,
  onExplore,
  onOpenCourseId,
  onLaunchGame,
}) => {
  if (!isSignedIn) {
    return (
      <div className="bg-white rounded-3xl border border-plum-100 shadow-card p-8 sm:p-12 text-center max-w-xl mx-auto mt-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-plum-50 text-[#4c2e82] flex items-center justify-center mb-4">
          <BookMarked className="w-7 h-7" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#2d1b4e] mb-2">
          Your Learning Library
        </h1>
        <p className="text-sm text-[#5b4f6e] leading-relaxed mb-6">
          Sign in with Google to view your enrolled courses and track completed lessons across devices.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onSignIn}
            className="px-5 py-2.5 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 cursor-pointer"
          >
            Sign In with Google
          </button>
          <button
            type="button"
            onClick={onLaunchGame}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-100 text-[#2d1b4e] text-sm font-bold hover:bg-amber-200 cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4" />
            Play Kids Game
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2d1b4e]">
            My Library
          </h1>
          <p className="text-sm text-[#6c5f82] mt-1">
            {enrollments.length} enrolled {enrollments.length === 1 ? 'course' : 'courses'}
          </p>
        </div>
        <button
          type="button"
          onClick={onLaunchGame}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-gold text-[#2d1b4e] text-xs font-extrabold hover:brightness-105 cursor-pointer"
        >
          <Gamepad2 className="w-4 h-4" />
          Open Kids Game
        </button>
      </div>

      {enrollments.length === 0 ? (
        <div className="bg-white rounded-3xl border border-plum-100 shadow-card p-10 text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-plum-50 text-[#4c2e82] flex items-center justify-center mb-3">
            <Compass className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-lg text-[#2d1b4e] mb-1">
            No enrolled courses yet
          </h2>
          <p className="text-sm text-[#6c5f82] mb-5">
            Explore Navodaya, English Speaking, Computer Course, and Kids Class to start learning.
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="px-5 py-2.5 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 cursor-pointer"
          >
            Explore Courses
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enrollments.map((item) => {
            const total = Math.max(item.courseLessonsCount, 1);
            const done = item.completedLessonIds.length;
            const pct = Math.min(100, Math.round((done / total) * 100));
            const thumb = (item.courseThumbnailKey && THUMBNAIL_MAP[item.courseThumbnailKey]) || THUMBNAIL_MAP.hero;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-plum-100 shadow-card p-4 flex gap-4 items-center"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gradient-hero shrink-0">
                  <img
                    src={thumb}
                    alt={item.courseTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6b43b0] truncate">
                    {item.courseCategory}
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-[15px] text-[#1b1426] line-clamp-2 mt-0.5">
                    {item.courseTitle}
                  </h3>
                  <div className="text-xs text-[#6c5f82] mt-1 truncate">
                    {item.courseInstructor} · {item.courseDurationHours}h
                  </div>

                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#4b3e61] mb-1">
                      <span className="inline-flex items-center gap-1">
                        {item.status === 'completed' && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                        {done}/{total} lessons
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-plum-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-brand transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCourseId(item.courseId)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#2d1b4e] hover:text-[#6b43b0] cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {item.status === 'completed' ? 'Review Course' : 'Resume Learning'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

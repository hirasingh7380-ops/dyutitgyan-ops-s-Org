import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Star,
  Clock,
  Users,
  BookOpen,
  Play,
  FileText,
  Gamepad2,
  HelpCircle,
  CheckCircle2,
  Circle,
  Lock,
  Loader2,
  Send,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  CourseItem,
  CourseReviewItem,
  EnrollmentItem,
  LessonItem,
  SEED_LESSONS,
  formatInr,
  getDiscountPercent,
  resolveCourseThumbnail,
} from '../../data/academyData';
import {
  db,
  clampText,
  handleFirestoreError,
  OperationType,
  sanitizeId,
} from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

interface CourseDetailViewProps {
  course: CourseItem;
  isPersistedInDb: boolean;
  enrollment: EnrollmentItem | null;
  onBack: () => void;
  onLaunchGame: () => void;
  onEnrollmentChanged: (enrollment: EnrollmentItem) => void;
  onRequireSignIn: () => void;
}

const LESSON_ICON: Record<LessonItem['type'], React.ComponentType<{ className?: string }>> = {
  video: Play,
  pdf: FileText,
  game: Gamepad2,
  quiz: HelpCircle,
};

function getSafeExternalUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

function getYouTubeEmbedUrl(raw?: string): string | null {
  const safe = getSafeExternalUrl(raw);
  if (!safe) return null;
  try {
    const u = new URL(safe);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '').trim();
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) {
        return `https://www.youtube.com/embed/${v}`;
      }
      const embedMatch = u.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
      if (embedMatch) return `https://www.youtube.com/embed/${embedMatch[1]}`;
    }
  } catch {
    return null;
  }
  return null;
}

export const CourseDetailView: React.FC<CourseDetailViewProps> = ({
  course,
  isPersistedInDb,
  enrollment,
  onBack,
  onLaunchGame,
  onEnrollmentChanged,
  onRequireSignIn,
}) => {
  const { user, profile } = useAuth();
  const [imgFailed, setImgFailed] = useState(false);
  const [lessons, setLessons] = useState<LessonItem[]>([]);
  const [reviews, setReviews] = useState<CourseReviewItem[]>([]);
  const [loadingMeta, setLoadingMeta] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [togglingLessonId, setTogglingLessonId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [activeLesson, setActiveLesson] = useState<LessonItem | null>(null);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const imgSrc = resolveCourseThumbnail(course);
  const discount = getDiscountPercent(course.priceInr, course.originalPriceInr);
  const completedIds = enrollment?.completedLessonIds ?? [];
  const totalLessons = Math.max(lessons.length, course.lessonsCount, 1);
  const progressPct = Math.min(100, Math.round((completedIds.length / totalLessons) * 100));

  useEffect(() => {
    let active = true;
    const loadDetails = async () => {
      setLoadingMeta(true);
      try {
        if (isPersistedInDb) {
          const lessonSnap = await getDocs(
            query(
              collection(db, 'courses', course.id, 'lessons'),
              orderBy('orderIndex', 'asc'),
              limit(50)
            )
          );
          if (active) {
            if (!lessonSnap.empty) {
              setLessons(
                lessonSnap.docs.map((d) => ({
                  ...(d.data() as LessonItem),
                  id: d.id,
                  courseId: course.id,
                }))
              );
            } else {
              const fallback = SEED_LESSONS[course.id] ?? [];
              setLessons(fallback.map((l) => ({ ...l, courseId: course.id })));
            }
          }

          const reviewSnap = await getDocs(
            query(
              collection(db, 'courses', course.id, 'reviews'),
              orderBy('createdAt', 'desc'),
              limit(25)
            )
          );
          if (active) {
            setReviews(
              reviewSnap.docs.map((d) => {
                const raw = d.data();
                return {
                  id: d.id,
                  courseId: course.id,
                  userId: String(raw.userId || ''),
                  userName: String(raw.userName || 'Learner'),
                  rating: Number(raw.rating || 5),
                  comment: String(raw.comment || ''),
                  createdAtMs: raw.createdAt?.toMillis?.() ?? Date.now(),
                };
              })
            );
          }
        } else if (active) {
          const fallback = SEED_LESSONS[course.id] ?? [];
          setLessons(fallback.map((l) => ({ ...l, courseId: course.id })));
          setReviews([]);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, `courses/${course.id}`, {
          rethrow: false,
        });
        if (active) {
          const fallback = SEED_LESSONS[course.id] ?? [];
          setLessons(fallback.map((l) => ({ ...l, courseId: course.id })));
        }
      } finally {
        if (active) setLoadingMeta(false);
      }
    };
    void loadDetails();
    return () => {
      active = false;
    };
  }, [course.id, isPersistedInDb]);

  const handleEnroll = async () => {
    setNotice(null);
    if (!user) {
      onRequireSignIn();
      return;
    }
    if (!user.emailVerified) {
      setNotice({ type: 'err', text: 'Please use a verified Google account to enroll.' });
      return;
    }
    if (!isPersistedInDb) {
      setNotice({
        type: 'err',
        text: 'This is a preview course. An admin can publish sample courses in Profile → Admin Panel to enable cloud enrollment.',
      });
      return;
    }

    setEnrolling(true);
    try {
      const enrollId = `${sanitizeId(user.uid)}_${sanitizeId(course.id)}`.slice(0, 256);
      const enrollRef = doc(db, 'enrollments', enrollId);
      await setDoc(enrollRef, {
        id: enrollId,
        userId: user.uid,
        courseId: course.id,
        courseTitle: clampText(course.title, 140),
        courseCategory: clampText(course.category, 64),
        courseInstructor: clampText(course.instructor, 80),
        courseThumbnailKey: course.thumbnailKey || 'hero',
        courseDurationHours: Number(course.durationHours) || 0,
        courseLessonsCount: Number(Math.max(lessons.length, course.lessonsCount)) || 0,
        pricePaidInr: Number(course.priceInr) || 0,
        status: 'active',
        completedLessonIds: [],
        enrolledAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      onEnrollmentChanged({
        id: enrollId,
        userId: user.uid,
        courseId: course.id,
        courseTitle: course.title,
        courseCategory: course.category,
        courseInstructor: course.instructor,
        courseThumbnailKey: course.thumbnailKey || 'hero',
        courseDurationHours: course.durationHours,
        courseLessonsCount: Math.max(lessons.length, course.lessonsCount),
        pricePaidInr: course.priceInr,
        status: 'active',
        completedLessonIds: [],
      });
      setNotice({
        type: 'ok',
        text: 'Enrolled! This course is now saved in your Library.',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'enrollments', { rethrow: false });
      setNotice({ type: 'err', text: 'Could not complete enrollment. Please try again.' });
    } finally {
      setEnrolling(false);
    }
  };

  const handleToggleLessonComplete = async (lesson: LessonItem) => {
    if (!enrollment || !user || !isPersistedInDb) return;
    setTogglingLessonId(lesson.id);
    setNotice(null);
    const exists = completedIds.includes(lesson.id);
    const nextIds = exists
      ? completedIds.filter((id) => id !== lesson.id)
      : [...completedIds, lesson.id].slice(0, 50);
    const nextStatus: 'active' | 'completed' =
      nextIds.length >= totalLessons ? 'completed' : 'active';

    try {
      await updateDoc(doc(db, 'enrollments', enrollment.id), {
        completedLessonIds: nextIds,
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      onEnrollmentChanged({
        ...enrollment,
        completedLessonIds: nextIds,
        status: nextStatus,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `enrollments/${enrollment.id}`, {
        rethrow: false,
      });
      setNotice({ type: 'err', text: 'Unable to update lesson progress.' });
    } finally {
      setTogglingLessonId(null);
    }
  };

  const handleOpenLesson = (lesson: LessonItem) => {
    if (lesson.type === 'game') {
      onLaunchGame();
      return;
    }
    if (!lesson.isFreePreview && !enrollment) {
      setNotice({ type: 'err', text: 'Enroll in this course to unlock all lessons.' });
      return;
    }
    setNotice(null);
    setActiveLesson(lesson);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onRequireSignIn();
      return;
    }
    if (!isPersistedInDb) {
      setNotice({
        type: 'err',
        text: 'Publish courses from Admin Panel before saving reviews.',
      });
      return;
    }
    const cleanComment = clampText(reviewComment, 500);
    if (cleanComment.length < 3) {
      setNotice({ type: 'err', text: 'Please write a short review (at least 3 characters).' });
      return;
    }
    setSubmittingReview(true);
    setNotice(null);
    const reviewId = sanitizeId(`rev-${user.uid}`);
    const userName = clampText(profile?.displayName || user.displayName || 'Learner', 80);

    try {
      await setDoc(doc(db, 'courses', course.id, 'reviews', reviewId), {
        id: reviewId,
        courseId: course.id,
        userId: user.uid,
        userName,
        rating: reviewRating,
        comment: cleanComment,
        createdAt: serverTimestamp(),
      });
      setReviews((prev) => [
        {
          id: reviewId,
          courseId: course.id,
          userId: user.uid,
          userName,
          rating: reviewRating,
          comment: cleanComment,
          createdAtMs: Date.now(),
        },
        ...prev.filter((r) => r.id !== reviewId),
      ]);
      setReviewComment('');
      setNotice({ type: 'ok', text: 'Thank you for your review!' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `courses/${course.id}/reviews/${reviewId}`, {
        rethrow: false,
      });
      setNotice({ type: 'err', text: 'Could not submit review right now.' });
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5b4f6e] hover:text-[#2d1b4e] transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {/* Course Overview Card */}
      <div className="bg-white rounded-3xl border border-plum-100 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] bg-gradient-hero">
          {!imgFailed ? (
            <img
              src={imgSrc}
              alt={course.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-white font-display font-bold text-lg text-center">
              {course.category}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          {course.isKidsGame && (
            <button
              type="button"
              onClick={onLaunchGame}
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-gold text-[#2d1b4e] font-display font-extrabold text-xs shadow-lg hover:brightness-105 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-[#2d1b4e]" />
              Play Game Inside App
            </button>
          )}
        </div>

        <div className="p-6 sm:p-8 flex flex-col">
          <div className="text-xs font-bold uppercase tracking-wider text-[#6b43b0] mb-2">
            {course.category}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1b1426] leading-tight mb-2">
            {course.title}
          </h1>
          <div className="text-sm font-medium text-[#5b4f6e] mb-4">
            Instructor: <span className="text-[#2d1b4e] font-semibold">{course.instructor}</span>
          </div>
          <p className="text-sm text-[#4b3e61] leading-relaxed mb-5">{course.description}</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#4b3e61] mb-6">
            <span className="inline-flex items-center gap-1 font-bold">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              {course.rating.toFixed(1)}
            </span>
            <span className="text-[#b5a9c7]">·</span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-4 h-4 text-[#7c7091]" />
              {course.studentsCount.toLocaleString('en-IN')} students
            </span>
            <span className="text-[#b5a9c7]">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-4 h-4 text-[#7c7091]" />
              {course.durationHours} hours
            </span>
            <span className="text-[#b5a9c7]">·</span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-[#7c7091]" />
              {totalLessons} lessons
            </span>
          </div>

          {enrollment && (
            <div className="mb-5 p-3.5 rounded-2xl bg-plum-50 border border-plum-100">
              <div className="flex items-center justify-between text-xs font-bold text-[#2d1b4e] mb-2">
                <span>Your Progress</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-brand transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-plum-50">
            <div className="flex items-baseline gap-2">
              <span className={`font-display text-2xl font-extrabold ${course.priceInr === 0 ? 'text-emerald-700' : 'text-[#2d1b4e]'}`}>
                {formatInr(course.priceInr)}
              </span>
              {course.priceInr > 0 && course.originalPriceInr > course.priceInr && (
                <>
                  <span className="text-sm text-[#9b8faf] line-through">
                    ₹{course.originalPriceInr.toLocaleString('en-IN')}
                  </span>
                  {discount > 0 && (
                    <span className="text-xs font-bold text-emerald-700">{discount}% off</span>
                  )}
                </>
              )}
            </div>

            {enrollment ? (
              <button
                type="button"
                onClick={course.isKidsGame ? onLaunchGame : () => {
                  const first = lessons[0];
                  if (first) handleOpenLesson(first);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 active:scale-[0.99] transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                {course.isKidsGame ? 'Play Kids Game' : 'Continue Learning'}
              </button>
            ) : (
              <button
                type="button"
                disabled={enrolling}
                onClick={handleEnroll}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 active:scale-[0.99] transition disabled:opacity-60 cursor-pointer"
              >
                {enrolling && <Loader2 className="w-4 h-4 animate-spin" />}
                {course.priceInr === 0 ? 'Enroll Free' : 'Enroll Now'}
              </button>
            )}
          </div>
        </div>
      </div>

      {notice && (
        <div
          className={`p-3.5 rounded-2xl text-sm font-medium border ${
            notice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-amber-50 border-amber-200 text-amber-800'
          }`}
        >
          {notice.text}
        </div>
      )}

      {activeLesson && (
        <section className="bg-white rounded-3xl border border-plum-200 shadow-card p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6b43b0] capitalize">
                {activeLesson.type} Lesson · {activeLesson.durationMinutes} min
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#2d1b4e] mt-0.5">
                {activeLesson.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveLesson(null)}
              aria-label="Close lesson viewer"
              className="p-2 rounded-xl bg-plum-50 text-[#4c2e82] hover:bg-plum-100 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {(() => {
            const embedUrl = getYouTubeEmbedUrl(activeLesson.contentUrl);
            const safeLink = getSafeExternalUrl(activeLesson.contentUrl);
            if (embedUrl) {
              return (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900">
                  <iframe
                    src={embedUrl}
                    title={activeLesson.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              );
            }
            return (
              <div className="rounded-2xl bg-plum-50/70 border border-plum-100 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#4b3e61] leading-relaxed">
                  {safeLink
                    ? 'Open the attached study resource below, then mark this lesson complete when you finish.'
                    : activeLesson.type === 'quiz'
                      ? 'Practice this topic thoroughly and mark this quiz lesson complete once finished.'
                      : 'Review this lesson with your teacher or notes, then mark it complete when ready.'}
                </p>
                {safeLink && (
                  <a
                    href={safeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2d1b4e] text-white text-xs font-bold hover:opacity-95 shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Resource
                  </a>
                )}
              </div>
            );
          })()}

          {enrollment && (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={togglingLessonId === activeLesson.id}
                onClick={() => void handleToggleLessonComplete(activeLesson)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  completedIds.includes(activeLesson.id)
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-gradient-brand text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completedIds.includes(activeLesson.id) ? 'Completed' : 'Mark as Complete'}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Lessons Curriculum */}
      <section className="bg-white rounded-3xl border border-plum-100 shadow-card p-6 sm:p-7">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-extrabold text-[#2d1b4e]">
            Course Curriculum
          </h2>
          {loadingMeta && <Loader2 className="w-4 h-4 animate-spin text-[#6b43b0]" />}
        </div>

        {lessons.length === 0 ? (
          <p className="text-sm text-[#6c5f82]">No lessons added to this course yet.</p>
        ) : (
          <div className="divide-y divide-plum-50">
            {lessons.map((lesson, idx) => {
              const Icon = LESSON_ICON[lesson.type];
              const isCompleted = completedIds.includes(lesson.id);
              const unlocked = lesson.isFreePreview || Boolean(enrollment) || lesson.type === 'game';
              return (
                <div
                  key={lesson.id}
                  className="py-3.5 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenLesson(lesson)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left group cursor-pointer"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        lesson.type === 'game'
                          ? 'bg-amber-100 text-amber-700'
                          : unlocked
                            ? 'bg-plum-50 text-[#4c2e82]'
                            : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {unlocked ? <Icon className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#1b1426] truncate group-hover:text-[#4c2e82]">
                        {idx + 1}. {lesson.title}
                      </div>
                      <div className="text-xs text-[#7c7091] mt-0.5 capitalize">
                        {lesson.type} · {lesson.durationMinutes} min
                        {lesson.isFreePreview ? ' · Free preview' : ''}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    {lesson.type === 'game' && (
                      <button
                        type="button"
                        onClick={onLaunchGame}
                        className="px-3 py-1.5 rounded-lg bg-amber-400 text-[#2d1b4e] text-xs font-bold hover:bg-amber-300 cursor-pointer"
                      >
                        Play
                      </button>
                    )}
                    {enrollment && (
                      <button
                        type="button"
                        disabled={togglingLessonId === lesson.id}
                        onClick={() => handleToggleLessonComplete(lesson)}
                        title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                        className="p-1.5 rounded-lg hover:bg-plum-50 transition cursor-pointer"
                      >
                        {togglingLessonId === lesson.id ? (
                          <Loader2 className="w-5 h-5 animate-spin text-[#6b43b0]" />
                        ) : isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#c2b8d1]" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Reviews */}
      <section className="bg-white rounded-3xl border border-plum-100 shadow-card p-6 sm:p-7 space-y-5">
        <h2 className="font-display text-lg font-extrabold text-[#2d1b4e]">
          Student Reviews ({reviews.length})
        </h2>

        <form onSubmit={handleSubmitReview} className="space-y-3 bg-plum-50/70 rounded-2xl p-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#4b3e61]">Your Rating:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setReviewRating(star)}
                className="p-0.5 cursor-pointer"
                aria-label={`${star} star`}
              >
                <Star
                  className={`w-5 h-5 ${
                    star <= reviewRating
                      ? 'text-amber-500 fill-amber-500'
                      : 'text-[#d2c8e0]'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              maxLength={500}
              placeholder={user ? 'Share what you liked about this course...' : 'Sign in to leave a review'}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-plum-100 text-sm text-[#1b1426] focus:outline-none focus:border-[#6b43b0]"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2d1b4e] text-white text-xs font-bold hover:opacity-95 disabled:opacity-60 shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Post Review
            </button>
          </div>
        </form>

        {reviews.length === 0 ? (
          <p className="text-sm text-[#6c5f82]">No reviews yet. Be the first learner to share feedback.</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl border border-plum-50 bg-[#fcfbfe]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-semibold text-sm text-[#2d1b4e]">{rev.userName}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {rev.rating.toFixed(1)}
                  </span>
                </div>
                <p className="text-sm text-[#4b3e61] leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

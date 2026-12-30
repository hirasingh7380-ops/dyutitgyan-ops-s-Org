import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Database,
  Loader2,
  Users,
  HeartHandshake,
  BookOpen,
  CheckCircle2,
  Pencil,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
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
  COURSE_CATEGORY_OPTIONS,
  CourseCategoryDb,
  CourseItem,
  DonationItem,
  LessonItem,
  LessonType,
  SEED_COURSES,
  SEED_LESSONS,
  ThumbnailKey,
} from '../../data/academyData';
import { db, clampText, handleFirestoreError, OperationType, sanitizeId } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

interface AdminViewProps {
  onBack: () => void;
  onCoursesMutated: () => Promise<void>;
}

type AdminTab = 'courses' | 'users' | 'donations';

interface UserRow {
  uid: string;
  displayName: string;
}

export const AdminView: React.FC<AdminViewProps> = ({ onBack, onCoursesMutated }) => {
  const { user, isAdmin } = useAuth();
  const [tab, setTab] = useState<AdminTab>('courses');
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [usersList, setUsersList] = useState<UserRow[]>([]);
  const [donationsList, setDonationsList] = useState<DonationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Course editor form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');
  const [category, setCategory] = useState<CourseCategoryDb>('Navodaya');
  const [description, setDescription] = useState('');
  const [priceInr, setPriceInr] = useState('499');
  const [originalPriceInr, setOriginalPriceInr] = useState('1499');
  const [durationHours, setDurationHours] = useState('20');
  const [lessonsCount, setLessonsCount] = useState('4');
  const [thumbnailKey, setThumbnailKey] = useState<ThumbnailKey>('navodaya');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isKidsGame, setIsKidsGame] = useState(false);
  const [savingCourse, setSavingCourse] = useState(false);

  // Lesson quick-add state
  const [lessonCourseId, setLessonCourseId] = useState<string | null>(null);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonType, setLessonType] = useState<LessonType>('video');
  const [lessonDuration, setLessonDuration] = useState('20');
  const [lessonContentUrl, setLessonContentUrl] = useState('');
  const [lessonFree, setLessonFree] = useState(true);
  const [courseLessons, setCourseLessons] = useState<LessonItem[]>([]);

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const cSnap = await getDocs(query(collection(db, 'courses'), limit(50)));
      setCourses(cSnap.docs.map((d) => ({ ...(d.data() as CourseItem), id: d.id })));

      const uSnap = await getDocs(query(collection(db, 'users'), limit(50)));
      setUsersList(
        uSnap.docs.map((d) => ({
          uid: d.id,
          displayName: String(d.data().displayName || 'Learner'),
        }))
      );

      const dSnap = await getDocs(
        query(collection(db, 'donations'), orderBy('createdAt', 'desc'), limit(50))
      );
      setDonationsList(
        dSnap.docs.map((d) => {
          const raw = d.data();
          return {
            id: d.id,
            userId: String(raw.userId || ''),
            donorName: String(raw.donorName || 'Supporter'),
            amountInr: Number(raw.amountInr || 0),
            note: typeof raw.note === 'string' ? raw.note : undefined,
            status: raw.status === 'completed' ? 'completed' : 'pledged',
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'admin', { rethrow: false });
      setMessage({ type: 'err', text: 'Failed to load admin records.' });
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl border border-plum-100 shadow-card p-8 text-center mt-8">
        <h1 className="font-display text-xl font-bold text-[#2d1b4e] mb-2">Admin Access Required</h1>
        <p className="text-sm text-[#6c5f82] mb-5">
          This area is restricted to authorized academy administrators.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl bg-gradient-brand text-white text-sm font-bold cursor-pointer"
        >
          Go Back
        </button>
      </div>
    );
  }

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setInstructor('');
    setCategory('Navodaya');
    setDescription('');
    setPriceInr('499');
    setOriginalPriceInr('1499');
    setDurationHours('20');
    setLessonsCount('4');
    setThumbnailKey('navodaya');
    setIsFeatured(true);
    setIsKidsGame(false);
  };

  const handleSeedSamples = async () => {
    if (!user) return;
    setSeeding(true);
    setMessage(null);
    try {
      for (const course of SEED_COURSES) {
        await setDoc(doc(db, 'courses', course.id), {
          id: course.id,
          title: clampText(course.title, 140),
          instructor: clampText(course.instructor, 80),
          category: course.category,
          description: clampText(course.description, 1200),
          priceInr: course.priceInr,
          originalPriceInr: course.originalPriceInr,
          rating: course.rating,
          studentsCount: course.studentsCount,
          durationHours: course.durationHours,
          lessonsCount: course.lessonsCount,
          thumbnailKey: course.thumbnailKey || 'hero',
          isFeatured: course.isFeatured,
          isKidsGame: Boolean(course.isKidsGame),
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const lessons = SEED_LESSONS[course.id] ?? [];
        for (const l of lessons) {
          await setDoc(doc(db, 'courses', course.id, 'lessons', l.id), {
            id: l.id,
            courseId: course.id,
            title: clampText(l.title, 140),
            type: l.type,
            ...(l.contentUrl ? { contentUrl: clampText(l.contentUrl, 500) } : {}),
            durationMinutes: l.durationMinutes,
            orderIndex: l.orderIndex,
            isFreePreview: l.isFreePreview,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
      await loadAll();
      await onCoursesMutated();
      setMessage({ type: 'ok', text: 'Sample courses and lessons published to Firestore!' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'courses/seed', { rethrow: false });
      setMessage({ type: 'err', text: 'Could not publish sample courses.' });
    } finally {
      setSeeding(false);
    }
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingCourse(true);
    setMessage(null);

    const cleanTitle = clampText(title, 140);
    const cleanInstructor = clampText(instructor, 80);
    const cleanDesc = clampText(description, 1200);
    const price = Math.max(0, Math.min(500000, Number(priceInr) || 0));
    const orig = Math.max(price, Math.min(500000, Number(originalPriceInr) || price));
    const hours = Math.max(0, Math.min(1000, Number(durationHours) || 0));
    const lCount = Math.max(0, Math.min(1000, Number(lessonsCount) || 0));

    try {
      if (editingId) {
        await updateDoc(doc(db, 'courses', editingId), {
          title: cleanTitle,
          instructor: cleanInstructor,
          category,
          description: cleanDesc,
          priceInr: price,
          originalPriceInr: orig,
          durationHours: hours,
          lessonsCount: lCount,
          thumbnailKey,
          isFeatured,
          isKidsGame,
          updatedAt: serverTimestamp(),
        });
        setMessage({ type: 'ok', text: 'Course updated!' });
      } else {
        const newId = sanitizeId(`${cleanTitle.slice(0, 24)}-${Date.now()}`);
        await setDoc(doc(db, 'courses', newId), {
          id: newId,
          title: cleanTitle,
          instructor: cleanInstructor,
          category,
          description: cleanDesc,
          priceInr: price,
          originalPriceInr: orig,
          rating: 4.8,
          studentsCount: 0,
          durationHours: hours,
          lessonsCount: lCount,
          thumbnailKey,
          isFeatured,
          isKidsGame,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setMessage({ type: 'ok', text: 'Course created!' });
      }
      resetForm();
      await loadAll();
      await onCoursesMutated();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'courses', { rethrow: false });
      setMessage({ type: 'err', text: 'Could not save course. Check fields and try again.' });
    } finally {
      setSavingCourse(false);
    }
  };

  const handleEditCourse = (c: CourseItem) => {
    setEditingId(c.id);
    setTitle(c.title);
    setInstructor(c.instructor);
    setCategory(c.category);
    setDescription(c.description);
    setPriceInr(String(c.priceInr));
    setOriginalPriceInr(String(c.originalPriceInr));
    setDurationHours(String(c.durationHours));
    setLessonsCount(String(c.lessonsCount));
    setThumbnailKey((c.thumbnailKey as ThumbnailKey) || 'navodaya');
    setIsFeatured(c.isFeatured);
    setIsKidsGame(Boolean(c.isKidsGame));
  };

  const handleDeleteCourse = async (courseId: string) => {
    try {
      await deleteDoc(doc(db, 'courses', courseId));
      setMessage({ type: 'ok', text: 'Course deleted.' });
      await loadAll();
      await onCoursesMutated();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${courseId}`, { rethrow: false });
      setMessage({ type: 'err', text: 'Failed to delete course.' });
    }
  };

  const openLessonsManager = async (courseId: string) => {
    setLessonCourseId(courseId);
    try {
      const snap = await getDocs(
        query(collection(db, 'courses', courseId, 'lessons'), orderBy('orderIndex', 'asc'), limit(50))
      );
      setCourseLessons(snap.docs.map((d) => ({ ...(d.data() as LessonItem), id: d.id, courseId })));
    } catch {
      setCourseLessons([]);
    }
  };

  const handleAddLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonCourseId) return;
    const id = sanitizeId(`les-${Date.now()}`);
    const cleanUrl = clampText(lessonContentUrl, 500);
    const hasSafeUrl = /^https?:\/\//i.test(cleanUrl);
    try {
      await setDoc(doc(db, 'courses', lessonCourseId, 'lessons', id), {
        id,
        courseId: lessonCourseId,
        title: clampText(lessonTitle, 140),
        type: lessonType,
        ...(hasSafeUrl ? { contentUrl: cleanUrl } : {}),
        durationMinutes: Math.max(0, Math.min(600, Number(lessonDuration) || 10)),
        orderIndex: courseLessons.length + 1,
        isFreePreview: lessonFree,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setLessonTitle('');
      setLessonContentUrl('');
      await openLessonsManager(lessonCourseId);
      setMessage({ type: 'ok', text: 'Lesson added.' });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `courses/${lessonCourseId}/lessons`, {
        rethrow: false,
      });
      setMessage({ type: 'err', text: 'Failed to add lesson.' });
    }
  };

  const handleDeleteLesson = async (courseId: string, lessonId: string) => {
    try {
      await deleteDoc(doc(db, 'courses', courseId, 'lessons', lessonId));
      await openLessonsManager(courseId);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${courseId}/lessons/${lessonId}`, {
        rethrow: false,
      });
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl bg-white border border-plum-100 text-[#2d1b4e] hover:bg-plum-50 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#2d1b4e]">Admin Panel</h1>
            <p className="text-xs text-[#6c5f82]">Manage courses, lessons, users & donations</p>
          </div>
        </div>

        <button
          type="button"
          disabled={seeding}
          onClick={handleSeedSamples}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 text-[#2d1b4e] text-xs font-extrabold hover:bg-amber-300 disabled:opacity-60 cursor-pointer"
        >
          {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
          Seed Sample Courses
        </button>
      </div>

      <div className="flex items-center gap-2">
        {(
          [
            { id: 'courses', label: `Courses (${courses.length})`, Icon: BookOpen },
            { id: 'users', label: `Users (${usersList.length})`, Icon: Users },
            { id: 'donations', label: `Donations (${donationsList.length})`, Icon: HeartHandshake },
          ] as const
        ).map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === id
                ? 'bg-[#2d1b4e] text-white'
                : 'bg-white border border-plum-100 text-[#5b4f6e]'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {message && (
        <div
          className={`p-3 rounded-2xl text-sm flex items-center gap-2 border ${
            message.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-amber-50 border-amber-200 text-amber-800'
          }`}
        >
          {message.type === 'ok' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-sm text-[#6c5f82]">
          <Loader2 className="w-4 h-4 animate-spin" />
          Loading records...
        </div>
      )}

      {tab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-6">
          <form onSubmit={handleSaveCourse} className="bg-white rounded-3xl border border-plum-100 shadow-card p-6 space-y-3.5 h-fit">
            <h2 className="font-display font-bold text-base text-[#2d1b4e]">
              {editingId ? 'Edit Course' : 'Add New Course'}
            </h2>
            <input
              required
              minLength={2}
              maxLength={140}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course title"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm focus:outline-none focus:border-[#6b43b0]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                minLength={2}
                maxLength={80}
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
                placeholder="Instructor"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm focus:outline-none focus:border-[#6b43b0]"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CourseCategoryDb)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm focus:outline-none focus:border-[#6b43b0]"
              >
                {COURSE_CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <textarea
              required
              minLength={2}
              maxLength={1200}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Course description..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm focus:outline-none focus:border-[#6b43b0]"
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <input type="number" min={0} value={priceInr} onChange={(e) => setPriceInr(e.target.value)} placeholder="Price ₹" className="px-3 py-2 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm" />
              <input type="number" min={0} value={originalPriceInr} onChange={(e) => setOriginalPriceInr(e.target.value)} placeholder="MRP ₹" className="px-3 py-2 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm" />
              <input type="number" min={0} value={durationHours} onChange={(e) => setDurationHours(e.target.value)} placeholder="Hours" className="px-3 py-2 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm" />
              <input type="number" min={0} value={lessonsCount} onChange={(e) => setLessonsCount(e.target.value)} placeholder="Lessons" className="px-3 py-2 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm" />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#4b3e61]">
              <label className="inline-flex items-center gap-1.5">
                <span>Cover:</span>
                <select value={thumbnailKey} onChange={(e) => setThumbnailKey(e.target.value as ThumbnailKey)} className="px-2 py-1 rounded-lg bg-[#faf9fd] border border-plum-100">
                  <option value="navodaya">Navodaya</option>
                  <option value="kids">Kids</option>
                  <option value="story">Story</option>
                  <option value="english">English</option>
                  <option value="computer">Computer</option>
                  <option value="hero">Hero</option>
                </select>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
                Featured
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={isKidsGame} onChange={(e) => setIsKidsGame(e.target.checked)} />
                Kids Game
              </label>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={savingCourse}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-brand text-white text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                {savingCourse ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                {editingId ? 'Update Course' : 'Publish Course'}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="px-4 py-2.5 rounded-xl bg-plum-50 text-[#2d1b4e] text-xs font-bold cursor-pointer">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-plum-100 shadow-card p-5 space-y-2.5">
              <h2 className="font-display font-bold text-base text-[#2d1b4e]">Published Courses</h2>
              {courses.length === 0 ? (
                <p className="text-sm text-[#6c5f82]">No courses in Firestore yet. Click &ldquo;Seed Sample Courses&rdquo; above to add the starter catalog.</p>
              ) : (
                courses.map((c) => (
                  <div key={c.id} className="p-3 rounded-2xl border border-plum-50 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#1b1426] truncate">{c.title}</div>
                      <div className="text-xs text-[#6c5f82] truncate">
                        {c.category} · ₹{c.priceInr}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button type="button" onClick={() => void openLessonsManager(c.id)} className="px-2.5 py-1 rounded-lg bg-plum-50 text-[#2d1b4e] text-[11px] font-bold cursor-pointer">
                        Lessons
                      </button>
                      <button type="button" onClick={() => handleEditCourse(c)} className="p-1.5 rounded-lg hover:bg-plum-50 text-[#4c2e82] cursor-pointer">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => void handleDeleteCourse(c.id)} className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {lessonCourseId && (
              <div className="bg-white rounded-3xl border border-plum-100 shadow-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-sm text-[#2d1b4e]">
                    Manage Lessons
                  </h3>
                  <button type="button" onClick={() => setLessonCourseId(null)} className="text-xs text-[#6c5f82] hover:text-[#2d1b4e] cursor-pointer">
                    Close
                  </button>
                </div>
                <form onSubmit={handleAddLesson} className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-2">
                  <input required minLength={2} maxLength={140} value={lessonTitle} onChange={(e) => setLessonTitle(e.target.value)} placeholder="Lesson title" className="px-3 py-2 rounded-xl bg-[#faf9fd] border border-plum-100 text-xs" />
                  <select value={lessonType} onChange={(e) => setLessonType(e.target.value as LessonType)} className="px-2.5 py-2 rounded-xl bg-[#faf9fd] border border-plum-100 text-xs">
                    <option value="video">Video</option>
                    <option value="pdf">PDF</option>
                    <option value="game">Game</option>
                    <option value="quiz">Quiz</option>
                  </select>
                  <button type="submit" className="px-3.5 py-2 rounded-xl bg-[#2d1b4e] text-white text-xs font-bold cursor-pointer">
                    Add
                  </button>
                </form>
                <input
                  type="url"
                  maxLength={500}
                  value={lessonContentUrl}
                  onChange={(e) => setLessonContentUrl(e.target.value)}
                  placeholder="Optional YouTube or PDF link (https://...)"
                  className="w-full px-3 py-2 rounded-xl bg-[#faf9fd] border border-plum-100 text-xs"
                />
                <div className="flex items-center gap-3 text-xs text-[#5b4f6e]">
                  <label className="inline-flex items-center gap-1">
                    Minutes:
                    <input type="number" min={0} max={600} value={lessonDuration} onChange={(e) => setLessonDuration(e.target.value)} className="w-16 px-2 py-1 rounded-lg bg-[#faf9fd] border border-plum-100" />
                  </label>
                  <label className="inline-flex items-center gap-1 cursor-pointer">
                    <input type="checkbox" checked={lessonFree} onChange={(e) => setLessonFree(e.target.checked)} />
                    Free preview
                  </label>
                </div>
                <div className="divide-y divide-plum-50">
                  {courseLessons.map((l, idx) => (
                    <div key={l.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-[#1b1426]">
                        {idx + 1}. {l.title} ({l.type}, {l.durationMinutes}m)
                      </span>
                      <button type="button" onClick={() => void handleDeleteLesson(lessonCourseId, l.id)} className="text-rose-600 p-1 cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white rounded-3xl border border-plum-100 shadow-card p-6">
          <h2 className="font-display font-bold text-base text-[#2d1b4e] mb-3">Registered Learners</h2>
          {usersList.length === 0 ? (
            <p className="text-sm text-[#6c5f82]">No learners yet.</p>
          ) : (
            <div className="divide-y divide-plum-50">
              {usersList.map((u) => (
                <div key={u.uid} className="py-3 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#1b1426]">{u.displayName}</span>
                  <span className="text-xs text-[#7c7091] font-mono">{u.uid.slice(0, 12)}…</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'donations' && (
        <div className="bg-white rounded-3xl border border-plum-100 shadow-card p-6">
          <h2 className="font-display font-bold text-base text-[#2d1b4e] mb-3">Donation Pledges</h2>
          {donationsList.length === 0 ? (
            <p className="text-sm text-[#6c5f82]">No donation pledges recorded yet.</p>
          ) : (
            <div className="divide-y divide-plum-50">
              {donationsList.map((d) => (
                <div key={d.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <div className="font-semibold text-[#1b1426] truncate">{d.donorName}</div>
                    <div className="text-xs text-[#6c5f82] truncate">
                      {d.note || 'Mission support'} · <span className={d.status === 'completed' ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>{d.status}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="font-display font-extrabold text-[#2d1b4e]">
                      ₹{d.amountInr.toLocaleString('en-IN')}
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const nextStatus = d.status === 'completed' ? 'pledged' : 'completed';
                        try {
                          await updateDoc(doc(db, 'donations', d.id), {
                            status: nextStatus,
                            ...(d.note ? { note: d.note } : {}),
                          });
                          setDonationsList((prev) =>
                            prev.map((row) => (row.id === d.id ? { ...row, status: nextStatus } : row))
                          );
                          setMessage({ type: 'ok', text: `Donation marked as ${nextStatus}.` });
                        } catch (err) {
                          handleFirestoreError(err, OperationType.UPDATE, `donations/${d.id}`, {
                            rethrow: false,
                          });
                          setMessage({ type: 'err', text: 'Failed to update donation status.' });
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg bg-plum-50 hover:bg-plum-100 text-[#2d1b4e] text-[11px] font-bold cursor-pointer"
                    >
                      {d.status === 'completed' ? 'Mark Pledged' : 'Mark Completed'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

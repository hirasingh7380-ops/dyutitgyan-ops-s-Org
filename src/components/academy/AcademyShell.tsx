import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  collection,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import {
  Gamepad2,
  ShieldCheck,
  HeartHandshake,
  LogIn,
} from 'lucide-react';
import {
  CategorySlug,
  CourseItem,
  EnrollmentItem,
} from '../../data/academyData';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { BrandMark } from './BrandMark';
import { AcademyTab, BottomNav } from './BottomNav';
import { OnboardingAuthView } from './OnboardingAuthView';
import { HomeView } from './HomeView';
import { ExploreView } from './ExploreView';
import { CourseDetailView } from './CourseDetailView';
import { LibraryView } from './LibraryView';
import { DonateView } from './DonateView';
import { ProfileView } from './ProfileView';
import { PWAInstallButton, OfflineIndicator } from './PWAInstallButton';

const AdminView = lazy(() =>
  import('./AdminView').then((m) => ({ default: m.AdminView }))
);
const KidsGameApp = lazy(() =>
  import('../KidsGameApp').then((m) => ({ default: m.KidsGameApp }))
);

type ShellView =
  | 'onboarding'
  | 'home'
  | 'explore'
  | 'course'
  | 'library'
  | 'donate'
  | 'profile'
  | 'admin'
  | 'kids-game';

export const AcademyShell: React.FC = () => {
  const { user, profile, isAuthReady, isAdmin } = useAuth();
  const [view, setView] = useState<ShellView>('home');
  const [previousView, setPreviousView] = useState<ShellView>('home');
  const [authInitialStep, setAuthInitialStep] = useState<'welcome' | 'auth'>('welcome');
  const [didInitRoute, setDidInitRoute] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const [dbCourses, setDbCourses] = useState<CourseItem[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentItem[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  // Quick branded splash (1.1s max)
  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  const loadCourses = useCallback(async () => {
    try {
      const snap = await getDocs(query(collection(db, 'courses'), limit(50)));
      const loaded = snap.docs.map((d) => ({
        ...(d.data() as CourseItem),
        id: d.id,
      }));
      setDbCourses(loaded);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'courses', { rethrow: false });
      setDbCourses([]);
    }
  }, []);

  const loadEnrollments = useCallback(async (uid: string) => {
    try {
      const snap = await getDocs(
        query(
          collection(db, 'enrollments'),
          where('userId', '==', uid),
          limit(50)
        )
      );
      setEnrollments(
        snap.docs.map((d) => {
          const raw = d.data();
          return {
            id: d.id,
            userId: String(raw.userId || ''),
            courseId: String(raw.courseId || ''),
            courseTitle: String(raw.courseTitle || 'Course'),
            courseCategory: String(raw.courseCategory || 'Course'),
            courseInstructor: String(raw.courseInstructor || ''),
            courseThumbnailKey:
              typeof raw.courseThumbnailKey === 'string' ? raw.courseThumbnailKey : 'hero',
            courseDurationHours: Number(raw.courseDurationHours || 0),
            courseLessonsCount: Number(raw.courseLessonsCount || 0),
            pricePaidInr: Number(raw.pricePaidInr || 0),
            status: raw.status === 'completed' ? 'completed' : 'active',
            completedLessonIds: Array.isArray(raw.completedLessonIds)
              ? raw.completedLessonIds.filter((x): x is string => typeof x === 'string')
              : [],
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'enrollments', { rethrow: false });
    }
  }, []);

  useEffect(() => {
    if (!isAuthReady) return;
    void loadCourses();
  }, [isAuthReady, loadCourses]);

  useEffect(() => {
    if (!isAuthReady) return;
    if (user && user.emailVerified) {
      void loadEnrollments(user.uid);
    } else {
      setEnrollments([]);
    }
  }, [isAuthReady, user, loadEnrollments]);

  useEffect(() => {
    if (!isAuthReady || didInitRoute) return;
    setDidInitRoute(true);
    if (!user) {
      setAuthInitialStep('welcome');
      setView('onboarding');
    } else {
      setView('home');
    }
  }, [isAuthReady, didInitRoute, user]);

  // Always transition into the app once authentication completes (Google GIS, popup, redirect, or email signup)
  useEffect(() => {
    if (isAuthReady && user && view === 'onboarding') {
      setView('home');
    }
  }, [isAuthReady, user, view]);

  const handleContinueAsGuest = useCallback(() => setView('home'), []);
  const handleSignedIn = useCallback(() => setView('home'), []);
  const handleLaunchGameFromAuth = useCallback(() => {
    setPreviousView((prev) => (prev === 'kids-game' ? 'home' : 'onboarding'));
    setView('kids-game');
  }, []);

  // Show only real courses published in Firestore (zero hardcoded preview courses on screen)
  const dbCourseIds = useMemo(() => new Set(dbCourses.map((c) => c.id)), [dbCourses]);
  const courses = dbCourses;

  const enrolledIds = useMemo(
    () => new Set(enrollments.map((e) => e.courseId)),
    [enrollments]
  );

  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) ?? null,
    [courses, selectedCourseId]
  );

  const activeEnrollment = useMemo(
    () => enrollments.find((e) => e.courseId === selectedCourseId) ?? null,
    [enrollments, selectedCourseId]
  );

  const firstName = useMemo(() => {
    const raw = profile?.displayName || user?.displayName || '';
    return raw.trim().split(/\s+/)[0] || 'Learner';
  }, [profile, user]);

  const navigate = (next: ShellView) => {
    if (next !== view) setPreviousView(view);
    setView(next);
  };

  const handleSelectCategory = (slug: CategorySlug) => {
    if (slug === 'donation') {
      navigate('donate');
      return;
    }
    setSelectedCategory(slug);
    navigate('explore');
  };

  const handleSelectCourse = (course: CourseItem) => {
    setSelectedCourseId(course.id);
    navigate('course');
  };

  const handleOpenCourseById = (courseId: string) => {
    setSelectedCourseId(courseId);
    navigate('course');
  };

  const handleEnrollmentChanged = (updated: EnrollmentItem) => {
    setEnrollments((prev) => {
      const idx = prev.findIndex((e) => e.id === updated.id);
      if (idx === -1) return [updated, ...prev];
      const clone = [...prev];
      clone[idx] = updated;
      return clone;
    });
  };

  const handleTabSelect = (tab: AcademyTab) => {
    if (tab === 'explore') {
      setSelectedCategory('all');
    }
    navigate(tab);
  };

  const activeBottomTab: AcademyTab =
    view === 'explore' || view === 'course'
      ? 'explore'
      : view === 'library'
        ? 'library'
        : view === 'profile' || view === 'admin'
          ? 'profile'
          : 'home';

  if (showSplash || !isAuthReady) {
    return (
      <div className="min-h-[100dvh] w-full bg-gradient-hero text-white flex flex-col items-center justify-center p-6">
        <BrandMark size="lg" light showSubtext />
        <p className="mt-4 text-xs tracking-[0.2em] uppercase text-purple-200/80 font-semibold">
          Learn · Play · Succeed
        </p>
      </div>
    );
  }

  // Embedded Kids Learning Game mode (full landscape screen)
  if (view === 'kids-game') {
    return (
      <Suspense
        fallback={
          <div className="min-h-[100dvh] w-full bg-gradient-hero text-white flex flex-col items-center justify-center p-6">
            <BrandMark size="lg" light showSubtext />
            <p className="mt-4 text-xs font-semibold text-amber-300">Loading Kids Game...</p>
          </div>
        }
      >
        <KidsGameApp
          onExitToAcademy={() => setView(previousView === 'kids-game' ? 'home' : previousView)}
        />
      </Suspense>
    );
  }

  // Welcome (3x Next) + Log In / Sign Up screen
  if (view === 'onboarding') {
    return (
      <OnboardingAuthView
        initialStep={authInitialStep}
        onContinueAsGuest={handleContinueAsGuest}
        onLaunchGame={handleLaunchGameFromAuth}
        onSignedIn={handleSignedIn}
      />
    );
  }

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-[#f8f6fc] text-[#1b1426] flex flex-col">
      {/* Responsive Top Header */}
      <header className="sticky top-0 z-30 bg-white/92 backdrop-blur-md border-b border-plum-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left cursor-pointer shrink-0"
          >
            <BrandMark size="sm" showSubtext />
          </button>

          {/* Desktop navigation */}
          <nav aria-label="Desktop navigation" className="hidden md:flex items-center gap-1">
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'explore', label: 'Explore' },
                { id: 'library', label: 'My Library' },
                { id: 'donate', label: 'Donate' },
              ] as const
            ).map((item) => {
              const isActive =
                view === item.id || (item.id === 'explore' && view === 'course');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'explore') setSelectedCategory('all');
                    navigate(item.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-plum-100 text-[#2d1b4e]'
                      : 'text-[#5b4f6e] hover:text-[#2d1b4e] hover:bg-plum-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  view === 'admin'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                Admin
              </button>
            )}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="header" />
            <button
              type="button"
              onClick={() => navigate('kids-game')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-gold text-[#2d1b4e] text-xs font-extrabold hover:brightness-105 active:scale-[0.98] transition cursor-pointer shadow-xs"
            >
              <Gamepad2 className="w-4 h-4" />
              <span className="hidden sm:inline">Kids Game</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('donate')}
              className="md:hidden p-2 rounded-xl bg-plum-50 text-[#6b43b0] hover:bg-plum-100 cursor-pointer"
              title="Donate"
            >
              <HeartHandshake className="w-4 h-4" />
            </button>

            {user ? (
              <button
                type="button"
                onClick={() => navigate('profile')}
                className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl border border-plum-100 bg-white hover:bg-plum-50 transition cursor-pointer"
              >
                {profile?.photoURL ? (
                  <img
                    src={profile.photoURL}
                    alt={profile.displayName}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-gradient-brand text-white flex items-center justify-center text-xs font-bold">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="hidden sm:inline text-xs font-bold text-[#2d1b4e] max-w-[100px] truncate">
                  {firstName}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthInitialStep('auth');
                  navigate('onboarding');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2d1b4e] text-white text-xs font-bold hover:opacity-95 transition cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Log In</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12">
        {user && !user.emailVerified && view !== 'profile' && (
          <div className="mb-4 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-wrap items-center justify-between gap-2">
            <span>
              Please verify your email address (check inbox/spam) to unlock enrollments and saved progress.
            </span>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="font-bold text-[#6b43b0] hover:text-[#2d1b4e] underline cursor-pointer shrink-0"
            >
              Verify in Profile
            </button>
          </div>
        )}

        {view === 'home' && (
          <HomeView
            firstName={firstName}
            courses={courses}
            enrolledIds={enrolledIds}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSubmitSearch={() => {
              setSelectedCategory('all');
              navigate('explore');
            }}
            onSelectCategory={handleSelectCategory}
            onSelectCourse={handleSelectCourse}
            onOpenExplore={() => {
              setSelectedCategory('all');
              navigate('explore');
            }}
            onLaunchGame={() => navigate('kids-game')}
            onOpenDonate={() => navigate('donate')}
          />
        )}

        {view === 'explore' && (
          <ExploreView
            courses={courses}
            enrolledIds={enrolledIds}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectCategory={setSelectedCategory}
            onSelectCourse={handleSelectCourse}
            onLaunchGame={() => navigate('kids-game')}
          />
        )}

        {view === 'course' && selectedCourse && (
          <CourseDetailView
            course={selectedCourse}
            isPersistedInDb={dbCourseIds.has(selectedCourse.id)}
            enrollment={activeEnrollment}
            onBack={() =>
              navigate(previousView === 'course' || previousView === 'kids-game' ? 'explore' : previousView)
            }
            onLaunchGame={() => navigate('kids-game')}
            onEnrollmentChanged={handleEnrollmentChanged}
            onRequireSignIn={() => {
              setAuthInitialStep('auth');
              navigate('onboarding');
            }}
          />
        )}

        {view === 'library' && (
          <LibraryView
            isSignedIn={Boolean(user)}
            enrollments={enrollments}
            onSignIn={() => {
              setAuthInitialStep('auth');
              navigate('onboarding');
            }}
            onExplore={() => {
              setSelectedCategory('all');
              navigate('explore');
            }}
            onOpenCourseId={handleOpenCourseById}
            onLaunchGame={() => navigate('kids-game')}
          />
        )}

        {view === 'donate' && (
          <DonateView
            onBack={() => navigate('home')}
            onRequireSignIn={() => {
              setAuthInitialStep('auth');
              navigate('onboarding');
            }}
          />
        )}

        {view === 'profile' && (
          <ProfileView
            enrolledCount={enrollments.length}
            onOpenAdmin={() => navigate('admin')}
            onOpenDonate={() => navigate('donate')}
            onLaunchGame={() => navigate('kids-game')}
            onRequireSignIn={() => {
              setAuthInitialStep('auth');
              navigate('onboarding');
            }}
          />
        )}

        {view === 'admin' && (
          <Suspense
            fallback={
              <div className="p-8 text-center text-sm text-[#6c5f82]">Loading Admin Panel...</div>
            }
          >
            <AdminView
              onBack={() => navigate('profile')}
              onCoursesMutated={loadCourses}
            />
          </Suspense>
        )}
      </main>

      <BottomNav
        activeTab={activeBottomTab}
        onSelect={handleTabSelect}
        enrolledCount={enrollments.length}
      />
      <OfflineIndicator />
    </div>
  );
};

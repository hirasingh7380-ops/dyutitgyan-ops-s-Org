import React, { useState } from 'react';
import {
  GraduationCap,
  Gamepad2,
  Sparkles,
  ArrowRight,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { HERO_BANNER_IMAGE } from '../../data/academyData';
import { useAuth } from '../../context/AuthContext';

interface OnboardingAuthViewProps {
  onContinueAsGuest: () => void;
  onLaunchGame: () => void;
  onSignedIn: () => void;
}

const SLIDES = [
  {
    id: 'learn',
    title: 'Master Navodaya, English & Computers',
    body: 'Structured lessons designed by dedicated educators for school toppers, foundation learners, and career starters.',
    Icon: GraduationCap,
  },
  {
    id: 'play',
    title: 'Play & Learn — Kids Game Built In',
    body: 'Hindi Swar/Vyanjan pictures, English A–Z phonics, Math tables & addition, and drawing canvas with teacher voice.',
    Icon: Gamepad2,
  },
  {
    id: 'grow',
    title: 'Track Every Lesson in Your Library',
    body: 'Sign in with Google to save enrolled courses, lesson completion progress, reviews, and support free education.',
    Icon: Sparkles,
  },
];

export const OnboardingAuthView: React.FC<OnboardingAuthViewProps> = ({
  onContinueAsGuest,
  onLaunchGame,
  onSignedIn,
}) => {
  const { signInWithGoogle, isSigningIn, authError, clearAuthError } = useAuth();
  const [slideIdx, setSlideIdx] = useState(0);
  const [bannerError, setBannerError] = useState(false);

  const slide = SLIDES[slideIdx];
  const SlideIcon = slide.Icon;

  const handleGoogleLogin = async () => {
    clearAuthError();
    const loggedInUser = await signInWithGoogle();
    if (loggedInUser) {
      onSignedIn();
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-hero text-white flex flex-col lg:flex-row">
      {/* Visual Side */}
      <div className="relative lg:w-[54%] min-h-[38vh] lg:min-h-[100dvh] flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
        {!bannerError && (
          <img
            src={HERO_BANNER_IMAGE}
            alt="Dyudit Gyan Academy learning scene"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b0f30] via-[#2d1b4e]/65 to-[#2d1b4e]/50" />

        <div className="relative z-10 flex items-center justify-between">
          <BrandMark size="md" light showSubtext />
          <button
            type="button"
            onClick={onLaunchGame}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold text-amber-200 transition cursor-pointer"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            Quick Play Game
          </button>
        </div>

        <div className="relative z-10 max-w-lg mt-10 lg:mt-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-gold text-[#2d1b4e] flex items-center justify-center mb-5 shadow-lg">
            <SlideIcon className="w-6 h-6" strokeWidth={2.2} />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-4">
            {slide.title}
          </h1>
          <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed mb-7">
            {slide.body}
          </p>

          <div className="flex items-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % SLIDES.length)}
              className="ml-3 text-xs font-semibold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1 cursor-pointer"
            >
              Next <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sign-In Panel */}
      <div className="flex-1 bg-[#f8f6fc] text-[#1b1426] rounded-t-[2rem] lg:rounded-none flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2d1b4e] mb-2">
            Welcome to Dyudit Gyan
          </h2>
          <p className="text-sm text-[#5b4f6e] leading-relaxed mb-7">
            Sign in to enroll in courses, save your learning progress, and explore our full academy.
          </p>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            disabled={isSigningIn}
            onClick={handleGoogleLogin}
            className="w-full py-3.5 px-4 rounded-xl bg-white border border-plum-200 shadow-card hover:shadow-card-hover text-[#1b1426] font-semibold text-sm flex items-center justify-center gap-3 transition active:scale-[0.99] disabled:opacity-60 cursor-pointer mb-3"
          >
            {isSigningIn ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#2d1b4e]" />
            ) : (
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
              </svg>
            )}
            <span>{isSigningIn ? 'Signing in...' : 'Continue with Google'}</span>
          </button>

          <button
            type="button"
            onClick={onContinueAsGuest}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-brand text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm hover:opacity-95 active:scale-[0.99] transition cursor-pointer"
          >
            Browse Courses as Guest
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="mt-6 pt-6 border-t border-plum-100 flex items-center justify-between text-xs text-[#6c5f82]">
            <span>Hindi · English · Math · JNVST</span>
            <button
              type="button"
              onClick={onLaunchGame}
              className="font-semibold text-[#6b43b0] hover:text-[#2d1b4e] cursor-pointer"
            >
              Open Kids Game →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

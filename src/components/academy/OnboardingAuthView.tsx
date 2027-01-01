import React, { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  Gamepad2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { HERO_BANNER_IMAGE } from '../../data/academyData';
import { useAuth } from '../../context/AuthContext';
import { FIREBASE_CONFIG_META } from '../../lib/firebase';

interface GoogleCredentialResponse {
  credential?: string;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string;
            callback: (response: GoogleCredentialResponse) => void;
            ux_mode?: 'popup' | 'redirect';
            auto_select?: boolean;
            cancel_on_tap_outside?: boolean;
            context?: 'signin' | 'signup' | 'use';
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              type?: 'standard' | 'icon';
              theme?: 'outline' | 'filled_blue' | 'filled_black';
              size?: 'large' | 'medium' | 'small';
              text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
              shape?: 'rectangular' | 'pill' | 'circle' | 'square';
              logo_alignment?: 'left' | 'center';
              width?: number;
            }
          ) => void;
          cancel?: () => void;
        };
      };
    };
  }
}

interface OnboardingAuthViewProps {
  initialStep?: 'welcome' | 'auth';
  onContinueAsGuest: () => void;
  onLaunchGame: () => void;
  onSignedIn: () => void;
}

type AuthMode = 'login' | 'signup' | 'reset';

const SLIDES = [
  {
    id: 'learn',
    title: 'Welcome to Dyudit Gyan Academy',
    body: 'Learn Navodaya (JNVST), English Speaking, Computer Courses, and Moral Stories with clear step-by-step guidance.',
    Icon: GraduationCap,
  },
  {
    id: 'play',
    title: 'Play & Learn — Kids Game Built In',
    body: 'Interactive Hindi Swar/Vyanjan pictures, English A–Z phonics, Math tables & addition, and drawing canvas with teacher voice.',
    Icon: Gamepad2,
  },
  {
    id: 'grow',
    title: 'Start Your Learning Journey',
    body: 'Log in or create your free account in seconds to track courses, lessons, progress, and support free education.',
    Icon: Sparkles,
  },
];

export const OnboardingAuthView: React.FC<OnboardingAuthViewProps> = ({
  initialStep = 'welcome',
  onContinueAsGuest,
  onLaunchGame,
  onSignedIn,
}) => {
  const {
    signInWithGoogle,
    signInWithGoogleIdToken,
    signInWithEmail,
    signUpWithEmail,
    sendPasswordReset,
    isSigningIn,
    authError,
    clearAuthError,
  } = useAuth();

  const gisBtnRef = useRef<HTMLDivElement | null>(null);
  const [gisReady, setGisReady] = useState(false);

  const onSignedInRef = useRef(onSignedIn);
  const signInWithGoogleIdTokenRef = useRef(signInWithGoogleIdToken);
  const clearAuthErrorRef = useRef(clearAuthError);
  useEffect(() => {
    onSignedInRef.current = onSignedIn;
    signInWithGoogleIdTokenRef.current = signInWithGoogleIdToken;
    clearAuthErrorRef.current = clearAuthError;
  });

  const [step, setStep] = useState<'welcome' | 'auth'>(initialStep);
  const [slideIdx, setSlideIdx] = useState(0);
  const [bannerError, setBannerError] = useState(false);

  const [mode, setMode] = useState<AuthMode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const slide = SLIDES[slideIdx];
  const SlideIcon = slide.Icon;

  useEffect(() => {
    if (step !== 'auth') {
      setGisReady(false);
      return;
    }

    const clientId = FIREBASE_CONFIG_META.oAuthClientId;
    if (!clientId) return;

    let cancelled = false;
    let initialized = false;
    let attempts = 0;
    const maxAttempts = 25;

    const tryInitGis = () => {
      if (cancelled || initialized) return true;
      const gsi = window.google?.accounts?.id;
      const container = gisBtnRef.current;
      if (!gsi || !container) return false;

      try {
        initialized = true;
        gsi.initialize({
          client_id: clientId,
          callback: async (response: GoogleCredentialResponse) => {
            if (!response?.credential) return;
            setLocalError(null);
            setSuccessMsg(null);
            clearAuthErrorRef.current();
            const loggedInUser = await signInWithGoogleIdTokenRef.current(response.credential);
            if (loggedInUser) {
              onSignedInRef.current();
            }
          },
          ux_mode: 'popup',
          auto_select: false,
          cancel_on_tap_outside: true,
          context: 'use',
        });

        container.innerHTML = '';
        const parentWidth = container.parentElement?.clientWidth || container.clientWidth || 320;
        const btnWidth = Math.round(Math.min(380, Math.max(220, parentWidth)));
        gsi.renderButton(container, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'rectangular',
          logo_alignment: 'left',
          width: btnWidth,
        });
        setGisReady(true);
        return true;
      } catch {
        setGisReady(false);
        return true;
      }
    };

    if (tryInitGis()) {
      return () => {
        cancelled = true;
      };
    }

    const timer = window.setInterval(() => {
      attempts += 1;
      if (tryInitGis() || attempts >= maxAttempts) {
        window.clearInterval(timer);
      }
    }, 150);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [step]);

  const handleNextSlide = () => {
    if (slideIdx < SLIDES.length - 1) {
      setSlideIdx((prev) => prev + 1);
    } else {
      // After 3rd Next tap -> immediately open Log In / Sign Up screen
      setStep('auth');
    }
  };

  const handlePrevSlide = () => {
    if (slideIdx > 0) {
      setSlideIdx((prev) => prev - 1);
    }
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setLocalError(null);
    setSuccessMsg(null);
    clearAuthError();
  };

  const handleGoogleLogin = async () => {
    setLocalError(null);
    setSuccessMsg(null);
    clearAuthError();
    const loggedInUser = await signInWithGoogle();
    if (loggedInUser) {
      onSignedIn();
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setSuccessMsg(null);
    clearAuthError();

    if (mode === 'reset') {
      const ok = await sendPasswordReset(email);
      if (ok) {
        setSuccessMsg('Password reset link sent! Please check your email inbox (and spam folder).');
      }
      return;
    }

    if (mode === 'login') {
      const loggedIn = await signInWithEmail(email, password);
      if (loggedIn) {
        onSignedIn();
      }
      return;
    }

    if (fullName.trim().length < 2) {
      setLocalError('Please enter your full name.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    const result = await signUpWithEmail(fullName, email, password);
    if (result) {
      setSuccessMsg(
        result.verificationSent
          ? 'Account created! A verification link has been sent to your email.'
          : 'Account created! Open Profile to send a verification email.'
      );
      onSignedInRef.current();
    }
  };

  const activeError = localError || authError;

  // Phase 1: Full-screen 3-step Welcome Screen (3x Next -> Log In / Sign Up)
  if (step === 'welcome') {
    return (
      <div className="relative min-h-[100dvh] w-full bg-gradient-hero text-white flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
        {!bannerError && (
          <img
            src={HERO_BANNER_IMAGE}
            alt="Dyudit Gyan Academy welcome scene"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity pointer-events-none"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b0f30] via-[#2d1b4e]/75 to-[#2d1b4e]/55 pointer-events-none" />

        <div className="relative z-10 max-w-4xl w-full mx-auto flex items-center justify-between">
          <BrandMark size="md" light showSubtext />
          <span className="text-xs font-bold text-purple-200/90 tabular-nums">
            {slideIdx + 1} / {SLIDES.length}
          </span>
        </div>

        <div className="relative z-10 max-w-xl w-full mx-auto text-center py-10 flex flex-col items-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-gold text-[#2d1b4e] flex items-center justify-center mb-7 shadow-xl">
            <SlideIcon className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={2.2} />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-4">
            {slide.title}
          </h1>
          <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-md">
            {slide.body}
          </p>
        </div>

        <div className="relative z-10 max-w-md w-full mx-auto space-y-5">
          <div className="flex items-center justify-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Welcome slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? 'w-9 bg-amber-400' : 'w-2.5 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            {slideIdx > 0 && (
              <button
                type="button"
                onClick={handlePrevSlide}
                className="px-4 py-3.5 rounded-2xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            )}
            <button
              type="button"
              onClick={handleNextSlide}
              className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-gold text-[#2d1b4e] font-display font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-xl hover:brightness-105 active:scale-[0.99] transition cursor-pointer"
            >
              <span>{slideIdx === SLIDES.length - 1 ? 'Next — Log In / Sign Up' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 2: Log In / Sign Up Screen
  return (
    <div className="min-h-[100dvh] w-full bg-gradient-hero text-white flex flex-col lg:flex-row">
      {/* Compact Brand Side */}
      <div className="relative lg:w-[46%] min-h-[22vh] lg:min-h-[100dvh] flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
        {!bannerError && (
          <img
            src={HERO_BANNER_IMAGE}
            alt="Dyudit Gyan Academy learning scene"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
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
            Kids Game
          </button>
        </div>

        <div className="relative z-10 max-w-md mt-6 lg:mt-0 hidden lg:block">
          <h1 className="font-display text-4xl font-extrabold tracking-tight leading-tight mb-3">
            Learn, Play & Succeed Together
          </h1>
          <p className="text-sm text-purple-100/90 leading-relaxed">
            Access your enrolled courses, track lessons, and enjoy our interactive Kids Learning Game anytime.
          </p>
        </div>
      </div>

      {/* Auth Form Panel */}
      <div className="flex-1 bg-[#f8f6fc] text-[#1b1426] rounded-t-[2rem] lg:rounded-none flex items-center justify-center p-6 sm:p-10 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2d1b4e]">
              {mode === 'login'
                ? 'Log In to Continue'
                : mode === 'signup'
                  ? 'Create Your Account'
                  : 'Reset Password'}
            </h2>
            <p className="text-sm text-[#5b4f6e] mt-1">
              {mode === 'login'
                ? 'Enter your email or continue with Google.'
                : mode === 'signup'
                  ? 'Sign up free to join Dyudit Gyan Academy.'
                  : 'Enter your registered email to get a password reset link.'}
            </p>
          </div>

          {/* Login / Sign Up Switcher */}
          {mode !== 'reset' && (
            <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-plum-100/80 mb-5">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white text-[#2d1b4e] shadow-xs'
                    : 'text-[#6c5f82] hover:text-[#2d1b4e]'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-white text-[#2d1b4e] shadow-xs'
                    : 'text-[#6c5f82] hover:text-[#2d1b4e]'
                }`}
              >
                Sign Up
              </button>
            </div>
          )}

          {activeError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{activeError}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleEmailSubmit} className="space-y-3.5 mb-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-[#4b3e61] mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[#7c7091] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-white border border-plum-200/80 text-sm text-[#1b1426] placeholder:text-[#9b8faf] focus:outline-none focus:border-[#6b43b0]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#4b3e61] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#7c7091] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-white border border-plum-200/80 text-sm text-[#1b1426] placeholder:text-[#9b8faf] focus:outline-none focus:border-[#6b43b0]"
                />
              </div>
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-[#4b3e61]">
                    Password
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchMode('reset')}
                      className="text-xs font-semibold text-[#6b43b0] hover:text-[#2d1b4e] cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#7c7091] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-plum-200/80 text-sm text-[#1b1426] placeholder:text-[#9b8faf] focus:outline-none focus:border-[#6b43b0]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7c7091] hover:text-[#2d1b4e] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-[#4b3e61] mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#7c7091] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-white border border-plum-200/80 text-sm text-[#1b1426] placeholder:text-[#9b8faf] focus:outline-none focus:border-[#6b43b0]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSigningIn}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-brand text-white font-display font-bold text-sm flex items-center justify-center gap-2 shadow-sm hover:opacity-95 active:scale-[0.99] transition disabled:opacity-60 cursor-pointer"
            >
              {isSigningIn && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === 'login'
                ? 'Log In'
                : mode === 'signup'
                  ? 'Create Account'
                  : 'Send Reset Link'}
            </button>

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="w-full py-2 text-xs font-semibold text-[#6b43b0] hover:text-[#2d1b4e] cursor-pointer"
              >
                ← Back to Log In
              </button>
            )}
          </form>

          <div className="relative my-4 flex items-center justify-center">
            <div className="border-t border-plum-200/70 w-full" />
            <span className="bg-[#f8f6fc] px-3 text-[11px] font-semibold uppercase tracking-wider text-[#7c7091] absolute">
              Or
            </span>
          </div>

          {isSigningIn && (
            <div className="mb-3 p-2.5 rounded-xl bg-plum-100/80 text-[#2d1b4e] text-xs font-semibold flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Signing you in...</span>
            </div>
          )}

          <div
            ref={gisBtnRef}
            className={
              gisReady
                ? 'w-full flex justify-center mb-2 min-h-[44px]'
                : 'hidden'
            }
          />

          <button
            type="button"
            disabled={isSigningIn}
            onClick={handleGoogleLogin}
            className={
              gisReady
                ? 'w-full py-2 px-3 text-[11px] font-semibold text-[#6b43b0] hover:text-[#2d1b4e] text-center mb-3 cursor-pointer disabled:opacity-50'
                : 'w-full py-3 px-4 rounded-xl bg-white border border-plum-200 shadow-card hover:shadow-card-hover text-[#1b1426] font-semibold text-sm flex items-center justify-center gap-3 transition active:scale-[0.99] disabled:opacity-60 cursor-pointer mb-3'
            }
          >
            {gisReady ? (
              <span>Google button not working? Try Popup Login</span>
            ) : (
              <>
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          {activeError &&
            (activeError.toLowerCase().includes('missing initial state') ||
              activeError.toLowerCase().includes('popup storage') ||
              activeError.toLowerCase().includes('in-app browser')) && (
              <p className="text-[11px] text-[#5b4f6e] text-center mb-3 leading-relaxed">
                Tip: Email/Password Log In works directly inside Android apps without any browser popup.
              </p>
            )}

          <button
            type="button"
            onClick={onContinueAsGuest}
            className="w-full py-2.5 px-4 rounded-xl bg-plum-100/70 hover:bg-plum-100 text-[#2d1b4e] font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            Continue as Guest
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="mt-5 pt-4 border-t border-plum-100 flex items-center justify-between text-xs text-[#6c5f82]">
            <button
              type="button"
              onClick={() => {
                setSlideIdx(0);
                setStep('welcome');
              }}
              className="font-semibold text-[#6b43b0] hover:text-[#2d1b4e] cursor-pointer"
            >
              ← View Welcome
            </button>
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

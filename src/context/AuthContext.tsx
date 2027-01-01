import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signInWithCredential,
  getRedirectResult,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  updateProfile as updateFirebaseProfile,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  testConnection,
  handleFirestoreError,
  OperationType,
  clampText,
} from '../lib/firebase';

export const ADMIN_EMAILS = [
  'sraj4922071@gmail.com',
  'hirasingh7380@gmail.com',
  'dgyan65655@gmail.com',
  'yp855955@gmail.com',
];

export interface UserProfileData {
  uid: string;
  displayName: string;
  photoURL?: string;
  email: string;
  phone: string;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfileData | null;
  isAuthReady: boolean;
  isAdmin: boolean;
  isSigningIn: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<User | null>;
  signInWithGoogleIdToken: (idToken: string) => Promise<User | null>;
  signInWithEmail: (email: string, password: string) => Promise<User | null>;
  signUpWithEmail: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ user: User; verificationSent: boolean } | null>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  resendVerificationEmail: () => Promise<boolean>;
  refreshEmailVerification: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  updateUserProfile: (updates: { displayName: string; phone: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function formatAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
  const message = error instanceof Error ? error.message : String(error ?? '');

  switch (code) {
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled in Firebase Console yet. Enable it under Authentication → Sign-in method, or use Continue with Google.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please switch to Log In instead.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please check your details and try again.';
    case 'auth/weak-password':
      return 'Password is too weak. Please use at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Please allow popups, open in Chrome, or use Email/Password Log In.';
    case 'auth/operation-not-supported-in-this-environment':
    case 'auth/web-storage-unsupported':
      return 'This in-app browser blocked Google Sign-In storage. Please open the app directly in Chrome or use Email/Password Log In.';
    case 'auth/unauthorized-domain': {
      const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
      return `Domain "${host}" is not authorized in Firebase Authentication. Add it in Firebase Console → Authentication → Settings → Authorized domains.`;
    }
    case 'auth/missing-initial-state':
      return 'Android browser blocked popup storage for Google Login. Please try the Email/Password option or open the app directly in Chrome (not in-app browser).';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return '';
    default:
      if (message.toLowerCase().includes('redirect_uri_mismatch')) {
        const handler =
          typeof window !== 'undefined'
            ? `${window.location.origin}/__/auth/handler`
            : '/__/auth/handler';
        return `Add "${handler}" under Authorized redirect URIs in Google Cloud Console OAuth settings, or use Email/Password Log In.`;
      }
      if (message.toLowerCase().includes('missing initial state')) {
        return 'Android browser blocked popup storage for Google Login. Please try the Email/Password option or open the app directly in Chrome (not in-app browser).';
      }
      if (message.includes('popup-closed-by-user')) return '';
      return message.replace(/^Firebase:\s*/i, '') || 'Authentication failed. Please try again.';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const syncUserRecords = useCallback(async (firebaseUser: User) => {
    const uid = firebaseUser.uid;
    const emailLower = firebaseUser.email?.toLowerCase() || '';
    const isEmailAdmin =
      firebaseUser.emailVerified && ADMIN_EMAILS.includes(emailLower);

    // Check /admins/{uid} marker only if not already email admin
    let markerAdmin = false;
    if (!isEmailAdmin && firebaseUser.emailVerified) {
      try {
        const adminSnap = await getDoc(doc(db, 'admins', uid));
        markerAdmin = adminSnap.exists();
      } catch {
        markerAdmin = false;
      }
    }
    setIsAdmin(isEmailAdmin || markerAdmin);

    const fallbackName = clampText(
      firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Learner',
      80
    );
    const email = clampText(firebaseUser.email || '', 160);
    const photoURL = firebaseUser.photoURL ? clampText(firebaseUser.photoURL, 500) : undefined;

    if (!firebaseUser.emailVerified) {
      setProfile({
        uid,
        displayName: fallbackName,
        photoURL,
        email,
        phone: '',
      });
      return;
    }

    const userRef = doc(db, 'users', uid);
    const privateRef = doc(db, 'users', uid, 'private', 'info');

    let displayName = fallbackName;
    let storedPhoto = photoURL;
    let phone = '';

    try {
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        displayName = typeof data.displayName === 'string' ? data.displayName : fallbackName;
        if (typeof data.photoURL === 'string' && data.photoURL.length > 0) {
          storedPhoto = data.photoURL;
        }
      } else {
        const payload: Record<string, unknown> = {
          uid,
          displayName: fallbackName,
          updatedAt: serverTimestamp(),
        };
        if (photoURL) payload.photoURL = photoURL;
        await setDoc(userRef, payload);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`, { rethrow: false });
    }

    try {
      const privSnap = await getDoc(privateRef);
      if (privSnap.exists()) {
        const data = privSnap.data();
        phone = typeof data.phone === 'string' ? data.phone : '';
      } else if (email.length >= 3) {
        await setDoc(privateRef, {
          uid,
          email,
          phone: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}/private/info`, {
        rethrow: false,
      });
    }

    setProfile({
      uid,
      displayName,
      photoURL: storedPhoto,
      email,
      phone,
    });
  }, []);

  useEffect(() => {
    void testConnection();
    let mounted = true;

    // Never leave Android users stuck on splash if auth init is delayed offline/WebView
    const readyTimer = window.setTimeout(() => {
      if (mounted) setIsAuthReady(true);
    }, 3500);

    // Safely recover any pending mobile redirect login if a browser ever used redirect
    getRedirectResult(auth)
      .then((result) => {
        if (mounted && result?.user) {
          setUser(result.user);
        }
      })
      .catch((error) => {
        if (!mounted) return;
        const code =
          typeof error === 'object' && error !== null && 'code' in error
            ? String((error as { code?: unknown }).code)
            : '';
        // Ignore benign missing-initial-state on fresh app opens when no redirect was initiated
        if (code === 'auth/missing-initial-state') return;
        const friendly = formatAuthError(error);
        if (friendly) setAuthError(friendly);
      });

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!mounted) return;
      window.clearTimeout(readyTimer);
      setUser(firebaseUser);

      if (firebaseUser) {
        const emailLower = firebaseUser.email?.toLowerCase() || '';
        const fallbackName = clampText(
          firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Learner',
          80
        );
        setProfile((prev) =>
          prev && prev.uid === firebaseUser.uid
            ? prev
            : {
                uid: firebaseUser.uid,
                displayName: fallbackName,
                photoURL: firebaseUser.photoURL
                  ? clampText(firebaseUser.photoURL, 500)
                  : undefined,
                email: clampText(firebaseUser.email || '', 160),
                phone: '',
              }
        );
        setIsAdmin(firebaseUser.emailVerified && ADMIN_EMAILS.includes(emailLower));
        setIsAuthReady(true);
        // Sync Firestore profile in background so slow mobile networks never block entering the app
        void syncUserRecords(firebaseUser);
      } else {
        setProfile(null);
        setIsAdmin(false);
        setIsAuthReady(true);
      }
    });

    return () => {
      mounted = false;
      window.clearTimeout(readyTimer);
      unsubscribe();
    };
  }, [syncUserRecords]);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      return credential.user;
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      const isProxyHost =
        typeof window !== 'undefined' &&
        window.location.protocol === 'https:' &&
        window.location.hostname.endsWith('.run.app');
      if (code === 'auth/popup-blocked' && isProxyHost) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return null;
        } catch (redirectError) {
          const friendly = formatAuthError(redirectError);
          if (friendly) setAuthError(friendly);
          return null;
        }
      }
      const friendly = formatAuthError(error);
      if (friendly) setAuthError(friendly);
      return null;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signInWithGoogleIdToken = useCallback(async (idToken: string): Promise<User | null> => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      const credential = GoogleAuthProvider.credential(idToken);
      const result = await signInWithCredential(auth, credential);
      return result.user;
    } catch (error) {
      const friendly = formatAuthError(error);
      if (friendly) setAuthError(friendly);
      return null;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<User | null> => {
      setAuthError(null);
      setIsSigningIn(true);
      try {
        const cleanEmail = email.trim();
        const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
        return credential.user;
      } catch (error) {
        const friendly = formatAuthError(error);
        if (friendly) setAuthError(friendly);
        return null;
      } finally {
        setIsSigningIn(false);
      }
    },
    []
  );

  const signUpWithEmail = useCallback(
    async (
      name: string,
      email: string,
      password: string
    ): Promise<{ user: User; verificationSent: boolean } | null> => {
      setAuthError(null);
      setIsSigningIn(true);
      try {
        const cleanName = clampText(name, 80);
        const cleanEmail = email.trim();
        if (cleanName.length < 2) {
          setAuthError('Please enter your full name (at least 2 characters).');
          return null;
        }
        if (password.length < 6) {
          setAuthError('Password must be at least 6 characters long.');
          return null;
        }

        const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        try {
          await updateFirebaseProfile(credential.user, { displayName: cleanName });
        } catch {
          // Non-fatal if profile name update fails
        }

        let verificationSent = false;
        try {
          await sendEmailVerification(credential.user);
          verificationSent = true;
        } catch {
          verificationSent = false;
        }

        setProfile({
          uid: credential.user.uid,
          displayName: cleanName,
          email: cleanEmail,
          phone: '',
        });

        return { user: credential.user, verificationSent };
      } catch (error) {
        const friendly = formatAuthError(error);
        if (friendly) setAuthError(friendly);
        return null;
      } finally {
        setIsSigningIn(false);
      }
    },
    []
  );

  const sendPasswordReset = useCallback(async (email: string): Promise<boolean> => {
    setAuthError(null);
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setAuthError('Please enter your email address to receive a password reset link.');
      return false;
    }
    setIsSigningIn(true);
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      return true;
    } catch (error) {
      const friendly = formatAuthError(error);
      if (friendly) setAuthError(friendly);
      return false;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const resendVerificationEmail = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    setAuthError(null);
    try {
      await sendEmailVerification(auth.currentUser);
      return true;
    } catch (error) {
      const friendly = formatAuthError(error);
      if (friendly) setAuthError(friendly);
      return false;
    }
  }, []);

  const refreshEmailVerification = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    try {
      await auth.currentUser.reload();
      await auth.currentUser.getIdToken(true);
      const updated = auth.currentUser;
      setUser(updated);
      if (updated.emailVerified) {
        await syncUserRecords(updated);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [syncUserRecords]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const updateUserProfile = useCallback(
    async (updates: { displayName: string; phone: string }) => {
      if (!user) throw new Error('Please sign in first.');
      const cleanName = clampText(updates.displayName, 80);
      const cleanPhone = clampText(updates.phone, 20);
      if (cleanName.length < 1) throw new Error('Name cannot be empty.');

      if (!user.emailVerified) {
        throw new Error('Please verify your email address first to save profile changes.');
      }

      const uid = user.uid;
      try {
        await updateDoc(doc(db, 'users', uid), {
          displayName: cleanName,
          ...(profile?.photoURL ? { photoURL: clampText(profile.photoURL, 500) } : {}),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
      }

      try {
        const privRef = doc(db, 'users', uid, 'private', 'info');
        const privSnap = await getDoc(privRef);
        const email = clampText(user.email || profile?.email || '', 160);
        if (privSnap.exists()) {
          await updateDoc(privRef, {
            phone: cleanPhone,
            email,
            updatedAt: serverTimestamp(),
          });
        } else if (email.length >= 3) {
          await setDoc(privRef, {
            uid,
            email,
            phone: cleanPhone,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${uid}/private/info`);
      }

      try {
        await updateFirebaseProfile(user, { displayName: cleanName });
      } catch {
        // Non-fatal if Firebase Auth displayName update fails
      }

      setProfile((prev) =>
        prev
          ? { ...prev, displayName: cleanName, phone: cleanPhone }
          : {
              uid,
              displayName: cleanName,
              email: user.email || '',
              phone: cleanPhone,
              photoURL: user.photoURL || undefined,
            }
      );
    },
    [user, profile]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAuthReady,
        isAdmin,
        isSigningIn,
        authError,
        clearAuthError,
        signInWithGoogle,
        signInWithGoogleIdToken,
        signInWithEmail,
        signUpWithEmail,
        sendPasswordReset,
        resendVerificationEmail,
        refreshEmailVerification,
        signOutUser,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

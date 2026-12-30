import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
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
  signOutUser: () => Promise<void>;
  updateUserProfile: (updates: { displayName: string; phone: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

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
    if (!isEmailAdmin) {
      try {
        const adminSnap = await getDoc(doc(db, 'admins', uid));
        markerAdmin = adminSnap.exists();
      } catch {
        markerAdmin = false;
      }
    }
    setIsAdmin(isEmailAdmin || markerAdmin);

    const fallbackName = clampText(firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Learner', 80);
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
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}/private/info`, { rethrow: false });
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
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await syncUserRecords(firebaseUser);
      } else {
        setProfile(null);
        setIsAdmin(false);
      }
      setIsAuthReady(true);
    });
    return unsubscribe;
  }, [syncUserRecords]);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      return credential.user;
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Sign-in failed.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg.replace(/^Firebase:\s*/i, ''));
      }
      return null;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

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

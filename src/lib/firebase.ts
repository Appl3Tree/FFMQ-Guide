import type { Auth, User } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { GUIDE_SLUG } from '../data/guideMeta';
import type { GuideStateV2 } from '../types/guide';
import { sanitizeCompanionText } from './storage';

const SLUG_RE = /^[a-z0-9-]+$/;

function readEnv(key: keyof ImportMetaEnv): string {
  const val = import.meta.env[key];
  return typeof val === 'string' ? val.trim() : '';
}

const FIREBASE_CONFIG = {
  apiKey: readEnv('VITE_FIREBASE_API_KEY'),
  authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: readEnv('VITE_FIREBASE_PROJECT_ID'),
  storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID'),
  appId: readEnv('VITE_FIREBASE_APP_ID'),
  measurementId: readEnv('VITE_FIREBASE_MEASUREMENT_ID') || undefined,
};

const rawSlug = readEnv('VITE_GUIDE_SLUG') || GUIDE_SLUG;
export const ACTIVE_GUIDE_SLUG = SLUG_RE.test(rawSlug) ? rawSlug : GUIDE_SLUG;

export const isFirebaseConfigured = Boolean(
  FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.authDomain &&
    FIREBASE_CONFIG.projectId &&
    FIREBASE_CONFIG.appId,
);

interface FirebaseServices {
  auth: Auth;
  db: Firestore;
  authMod: typeof import('firebase/auth');
  fsMod: typeof import('firebase/firestore');
}

let servicesPromise: Promise<FirebaseServices | null> | null = null;

async function getServices(): Promise<FirebaseServices | null> {
  if (!isFirebaseConfigured) return null;
  if (!servicesPromise) {
    servicesPromise = (async () => {
      const [appMod, authMod, fsMod] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
      ]);
      const app =
        appMod.getApps().length > 0
          ? appMod.getApp()
          : appMod.initializeApp(FIREBASE_CONFIG);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app);
      return { auth, db, authMod, fsMod };
    })().catch(() => {
      servicesPromise = null;
      return null;
    });
  }
  return servicesPromise;
}

export function mapAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  switch (code) {
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Allow popups or use Email/Password.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in popup was closed before completing.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network unavailable. Your progress remains safely stored locally.';
    default:
      return 'Authentication could not complete. Please try again.';
  }
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  if (!isFirebaseConfigured) {
    callback(null);
    return () => {};
  }
  let unsub: (() => void) | null = null;
  let cancelled = false;
  void getServices().then((s) => {
    if (cancelled) return;
    if (!s) {
      callback(null);
      return;
    }
    unsub = s.authMod.onAuthStateChanged(s.auth, callback);
  });
  return () => {
    cancelled = true;
    unsub?.();
  };
}

export async function signInWithGoogle(): Promise<User> {
  const s = await getServices();
  if (!s) throw new Error('Cloud sync is not configured.');
  const provider = new s.authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await s.authMod.signInWithPopup(s.auth, provider);
  return cred.user;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const s = await getServices();
  if (!s) throw new Error('Cloud sync is not configured.');
  const cred = await s.authMod.signInWithEmailAndPassword(s.auth, email.trim(), password);
  return cred.user;
}

export async function registerWithEmail(email: string, password: string): Promise<User> {
  const s = await getServices();
  if (!s) throw new Error('Cloud sync is not configured.');
  const cred = await s.authMod.createUserWithEmailAndPassword(s.auth, email.trim(), password);
  return cred.user;
}

export async function sendResetEmail(email: string): Promise<void> {
  const s = await getServices();
  if (!s) throw new Error('Cloud sync is not configured.');
  await s.authMod.sendPasswordResetEmail(s.auth, email.trim());
}

export async function signOutUser(): Promise<void> {
  const s = await getServices();
  if (!s) return;
  await s.authMod.signOut(s.auth);
}

export async function fetchCloudState(uid: string): Promise<Record<string, unknown> | null> {
  const s = await getServices();
  if (!s) return null;
  const ref = s.fsMod.doc(s.db, 'users', uid, 'guides', ACTIVE_GUIDE_SLUG);
  const snap = await s.fsMod.getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as Record<string, unknown>;
}

export async function saveCloudState(uid: string, state: GuideStateV2): Promise<void> {
  const s = await getServices();
  if (!s) return;
  const ref = s.fsMod.doc(s.db, 'users', uid, 'guides', ACTIVE_GUIDE_SLUG);
  await s.fsMod.setDoc(
    ref,
    {
      schemaVersion: 2,
      guideSlug: ACTIVE_GUIDE_SLUG,
      checked: state.checked,
      preferences: state.preferences,
      notes: sanitizeCompanionText(state.notes),
      lastVisitedStopId: state.lastVisitedStopId ?? '',
      clientUpdatedAt: state.updatedAt,
      updatedAt: s.fsMod.serverTimestamp(),
    },
    { merge: false },
  );
}

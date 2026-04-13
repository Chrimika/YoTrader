import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  User,
  GoogleAuthProvider,
  signInWithCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import { UserProfile } from '../types';

// ─── INSCRIPTION EMAIL ────────────────────────────────────────────────────────

export async function registerWithEmail(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  try {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);

    await updateProfile(user, { displayName });
    await createUserProfile(user, displayName);

    return user;
  } catch (error) {
    console.error('[AuthService] registerWithEmail:', error);
    throw error;
  }
}

// ─── CONNEXION EMAIL ──────────────────────────────────────────────────────────

export async function loginWithEmail(
  email: string,
  password: string
): Promise<User> {
  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    return user;
  } catch (error) {
    console.error('[AuthService] loginWithEmail:', error);
    throw error;
  }
}

// ─── CONNEXION GOOGLE ─────────────────────────────────────────────────────────

export async function loginWithGoogle(idToken: string): Promise<User> {
  try {
    const credential = GoogleAuthProvider.credential(idToken);
    const { user } = await signInWithCredential(auth, credential);

    // Crée le profil seulement si c'est la première connexion
    const exists = await userProfileExists(user.uid);
    if (!exists) {
      await createUserProfile(user, user.displayName ?? 'Trader');
    }

    return user;
  } catch (error) {
    console.error('[AuthService] loginWithGoogle:', error);
    throw error;
  }
}

// ─── DÉCONNEXION ─────────────────────────────────────────────────────────────

export async function logout(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('[AuthService] logout:', error);
    throw error;
  }
}

// ─── OBSERVER AUTH STATE ─────────────────────────────────────────────────────

export function onAuthStateChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// ─── PROFIL FIRESTORE ─────────────────────────────────────────────────────────

async function createUserProfile(user: User, displayName: string): Promise<void> {
  const userRef = doc(db, 'users', user.uid);

  const profile: Omit<UserProfile, 'uid'> = {
    displayName,
    email: user.email ?? '',
    photoURL: user.photoURL,
    createdAt: serverTimestamp() as any,
    subscription: 'free',
    defaultCurrency: 'USD',
    totalCapital: 0,
    riskPerTrade: 2, // 2% par défaut — bonne pratique
  };

  await setDoc(userRef, profile);
}

async function userProfileExists(uid: string): Promise<boolean> {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists();
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return { uid, ...snap.data() } as UserProfile;
  } catch (error) {
    console.error('[AuthService] getUserProfile:', error);
    throw error;
  }
}

// ─── MESSAGES D'ERREUR LISIBLES ───────────────────────────────────────────────

export function getAuthErrorMessage(code: string): string {
  const messages: Record<string, string> = {
    'auth/email-already-in-use':  'Cet email est déjà utilisé.',
    'auth/invalid-email':         'Adresse email invalide.',
    'auth/weak-password':         'Mot de passe trop faible (min. 6 caractères).',
    'auth/user-not-found':        'Aucun compte avec cet email.',
    'auth/wrong-password':        'Mot de passe incorrect.',
    'auth/too-many-requests':     'Trop de tentatives. Réessaie plus tard.',
    'auth/network-request-failed':'Pas de connexion internet.',
  };
  return messages[code] ?? 'Une erreur est survenue. Réessaie.';
}

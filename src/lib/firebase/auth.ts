import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  PhoneAuthProvider,
  signInWithPopup,
  signInWithCredential,
  signInWithPhoneNumber as firebaseSignInWithPhone,
  signOut,
  onAuthStateChanged,
  getAuth,
  RecaptchaVerifier,
  type User,
  type ConfirmationResult,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from './firebase';
const googleProvider = new GoogleAuthProvider();

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  role: 'user' | 'admin';
  planId: 'free' | 'basic' | 'plus' | 'premium';
  createdAt: Date;
  lastLoginAt: Date;
  preferences?: {
    notifications: boolean;
    voiceFeedback: boolean;
    highContrast: boolean;
    textSize: number;
  };
}

// Create user profile in Firestore
async function createUserProfile(user: User): Promise<void> {
  const userRef = doc(db, 'users', user.uid);
  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) {
    const userProfile: Omit<UserProfile, 'uid'> = {
      email: user.email!,
      displayName: user.displayName,
      role: 'user',
      planId: 'free',
      createdAt: new Date(),
      lastLoginAt: new Date(),
      preferences: {
        notifications: true,
        voiceFeedback: true,
        highContrast: false,
        textSize: 1,
      },
    };

    await setDoc(userRef, {
      ...userProfile,
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    });
  } else {
    // Update last login time
    await setDoc(userRef, {
      lastLoginAt: serverTimestamp(),
    }, { merge: true });
  }
}

// Email/Password signup
export async function signUpWithEmail(
  email: string,
  password: string
): Promise<User> {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await createUserProfile(user);
  return user;
}

// Email/Password login
export async function loginWithEmail(
  email: string,
  password: string
): Promise<User> {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  await createUserProfile(user); // This will just update lastLoginAt
  return user;
}

// Google signup/login
export async function signInWithGoogle(): Promise<User> {
  const { user } = await signInWithPopup(auth, googleProvider);
  await createUserProfile(user);
  return user;
}

// Sign out
export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

// Get current user profile
export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  const user = auth.currentUser;
  if (!user) return null;

  const userRef = doc(db, 'users', user.uid);
  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) return null;

  return {
    uid: user.uid,
    ...userSnapshot.data(),
  } as UserProfile;
}

// Update user profile
export async function updateUserProfile(
  uid: string,
  updates: Partial<UserProfile>
): Promise<void> {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, updates, { merge: true });
}

// Update user preferences
export async function updateUserPreferences(
  uid: string,
  preferences: UserProfile['preferences']
): Promise<void> {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, { preferences }, { merge: true });
}

// Phone number authentication step 1: Send verification code
export async function signInWithPhoneNumber(
  phoneNumber: string,
  recaptchaVerifier: RecaptchaVerifier
): Promise<ConfirmationResult> {
  try {
    return await firebaseSignInWithPhone(auth, phoneNumber, recaptchaVerifier);
  } catch (error) {
    console.error('Error sending verification code:', error);
    throw error;
  }
}

// Phone number authentication step 2: Verify code
export async function verifyPhoneCode(
  verificationId: string,
  verificationCode: string
): Promise<User> {
  try {
    const credential = PhoneAuthProvider.credential(
      verificationId,
      verificationCode
    );
    const { user } = await signInWithCredential(auth, credential);
    await createUserProfile(user);
    return user;
  } catch (error) {
    console.error('Error verifying phone code:', error);
    throw error;
  }
}

// Auth state observer
export function onAuthStateChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// src/lib/firebase/auth-service.ts
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';

type UserRole = 'patient' | 'doctor' | 'admin';

export class AuthService {
  private static setBrowserSession(user: User, role: UserRole, userData: Record<string, any> = {}) {
    if (typeof window === 'undefined') return;

    const sessionData = {
      uid: user.uid,
      email: user.email,
      role,
      emailVerified: user.emailVerified,
      isActive: userData.isActive ?? true,
    };

    document.cookie = `session=${encodeURIComponent(JSON.stringify(sessionData))}; path=/; max-age=1209600; SameSite=Lax`;
  }

  private static clearBrowserSession() {
    if (typeof window === 'undefined') return;
    document.cookie = 'session=; path=/; max-age=0; SameSite=Lax';
  }

  private static async ensureUserProfile(user: User, role: UserRole, userData: Record<string, any> = {}) {
    const userRef = doc(db, 'users', user.uid);
    const existingDoc = await getDoc(userRef);
    const existingData = existingDoc.exists() ? existingDoc.data() : {};

    const profileData = {
      email: user.email,
      role,
      ...existingData,
      ...userData,
      createdAt: existingData.createdAt ?? new Date().toISOString(),
      emailVerified: user.emailVerified,
      isActive: userData.isActive ?? existingData.isActive ?? true,
    };

    await setDoc(userRef, profileData, { merge: true });
    return profileData;
  }

  static async registerWithEmail(email: string, password: string, role: 'patient' | 'doctor', userData: any) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await sendEmailVerification(user);

      const profile = await this.ensureUserProfile(user, role, {
        ...userData,
        emailVerified: false,
        isActive: true,
      });

      if (role === 'doctor') {
        await setDoc(doc(db, 'doctors', user.uid), {
          uid: user.uid,
          status: 'pending_approval',
          ...profile,
        });
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  static async loginWithEmail(email: string, password: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const existingData = userDoc.exists() ? userDoc.data() : {};
      const role = (existingData.role as UserRole | undefined) ?? 'patient';
      const profile = await this.ensureUserProfile(user, role, existingData as Record<string, any>);
      this.setBrowserSession(user, role, profile);
      return user;
    } catch (error) {
      throw error;
    }
  }

  static async loginWithGoogle() {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const existingData = userDoc.exists() ? userDoc.data() : {};
      const role = (existingData.role as UserRole | undefined) ?? 'patient';
      const profile = await this.ensureUserProfile(user, role, existingData as Record<string, any>);
      this.setBrowserSession(user, role, profile);
      return user;
    } catch (error) {
      throw error;
    }
  }

  static async resetPassword(email: string) {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      throw error;
    }
  }

  static async getUserProfile(uid: string) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data();
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  static async logout() {
    try {
      await signOut(auth);
      this.clearBrowserSession();
    } catch (error) {
      throw error;
    }
  }
}
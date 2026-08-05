// src/lib/firebase/config.ts

import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Fix: Remove or safely handle messaging
// Firebase Messaging is optional - only load it when needed
// let messaging: any = null;

// if (typeof window !== 'undefined') {
//   try {
//     // Dynamic import to avoid SSR issues
//     import('firebase/messaging').then(({ getMessaging }) => {
//       try {
//         messaging = getMessaging(app);
//       } catch (e) {
//         console.warn('Firebase Messaging not available in this browser');
//       }
//     }).catch(() => {
//       console.warn('Firebase Messaging module not loaded');
//     });
//   } catch (e) {
//     console.warn('Firebase Messaging initialization skipped');
//   }
// }

export { app, auth, db };
// src/lib/firebase/admin.ts

import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

// Initialize Firebase Admin
function getFirebaseAdmin() {
  if (getApps().length === 0) {
    // For production, use environment variables
    if (process.env.FIREBASE_ADMIN_PRIVATE_KEY) {
      initializeApp({
        credential: cert({
          projectId: process.env.FIREBASE_ADMIN_PROJECT_ID!,
          clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL!,
          privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY!.replace(/\\n/g, '\n'),
        }),
      });
    } 
    // For development, use service account file
    else if (process.env.NODE_ENV === 'development') {
      // You can use application default credentials
      initializeApp({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      });
    } 
    else {
      throw new Error('Firebase Admin credentials not found');
    }
  }

  return {
    auth: getAuth(),
    db: getFirestore(),
  };
}

export const admin = getFirebaseAdmin();
export const adminAuth = admin.auth;
export const adminDb = admin.db;
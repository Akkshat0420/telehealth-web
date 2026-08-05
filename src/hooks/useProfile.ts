// src/hooks/useProfile.ts
'use client';

import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '@/lib/firebase/config';

export function useProfile() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [doctorProfile, setDoctorProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        
        // Fetch user profile from Firestore
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setProfile(userData);

          // If doctor, fetch doctor profile
          if (userData.role === 'doctor') {
            const doctorDoc = await getDoc(doc(db, 'doctors', firebaseUser.uid));
            if (doctorDoc.exists()) {
              setDoctorProfile(doctorDoc.data());
            }
          }
        }
      } else {
        setUser(null);
        setProfile(null);
        setDoctorProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, profile, doctorProfile, loading };
}
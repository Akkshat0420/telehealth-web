// src/app/consultation/[appointmentId]/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ConsultationRoom } from '@/components/consultation/ConsultationRoom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '@/lib/firebase/config';
import {
  AlertCircle, Loader2, Video, User, Calendar, ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';

enum ConsultationState {
  LOADING = 'loading',
  PRE_JOIN = 'pre_join',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  ERROR = 'error',
}

export default function ConsultationPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const appointmentId = params.appointmentId as string;

  const [state, setState] = useState<ConsultationState>(ConsultationState.LOADING);
  const [appointment, setAppointment] = useState<Record<string, any> | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState<string>('');
  const [isJoining, setIsJoining] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState<'good' | 'fair' | 'poor'>('good');

  // Get REAL authenticated user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setCurrentUser(firebaseUser);
        
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data() as Record<string, any>);
        }
      } else {
        router.push('/login?redirect=/consultation/' + appointmentId);
      }
    });

    return () => unsubscribe();
  }, [appointmentId, router]);

  // Fetch real appointment data
  useEffect(() => {
    if (!appointmentId || !currentUser) return;
    initializeConsultation();
  }, [appointmentId, currentUser]);

  const initializeConsultation = async () => {
    try {
      setState(ConsultationState.LOADING);
      
      const appointmentRef = doc(db, 'appointments', appointmentId);
      const appointmentSnap = await getDoc(appointmentRef);
      
      if (!appointmentSnap.exists()) {
        setError('Appointment not found');
        setState(ConsultationState.ERROR);
        return;
      }

      // ✅ Cast to Record<string, any> to avoid TypeScript errors
      const data = appointmentSnap.data() as Record<string, any>;
      
      const appointmentData: Record<string, any> = {
        appointmentId: appointmentSnap.id,
        ...data,
      };

      // ✅ Verify this user is part of this appointment
      if (currentUser.uid !== data['patientId'] && 
          currentUser.uid !== data['doctorId']) {
        setError('You are not authorized to join this consultation');
        setState(ConsultationState.ERROR);
        return;
      }

      setAppointment(appointmentData);

      // Check appointment status
      if (data['status'] === 'completed') {
        setState(ConsultationState.COMPLETED);
        return;
      }

      if (data['status'] === 'cancelled') {
        setError('This appointment has been cancelled');
        setState(ConsultationState.ERROR);
        return;
      }

      // If appointment is confirmed or in_progress, allow joining
      if (data['status'] === 'confirmed' || data['status'] === 'in_progress') {
        await checkConnectionQuality();
        setState(ConsultationState.PRE_JOIN);
        return;
      }

      // Check time
      const appointmentTime = new Date(`${data['date']}T${data['time']}`);
      const now = new Date();
      const timeDiff = appointmentTime.getTime() - now.getTime();
      const minutesUntil = Math.floor(timeDiff / (1000 * 60));

      if (minutesUntil > 15) {
        setState(ConsultationState.PRE_JOIN);
        return;
      }

      await checkConnectionQuality();
      setState(ConsultationState.PRE_JOIN);

    } catch (err: any) {
      console.error('Error initializing consultation:', err);
      setError(err.message || 'Failed to load consultation');
      setState(ConsultationState.ERROR);
    }
  };

  const checkConnectionQuality = async () => {
    try {
      const startTime = Date.now();
      await fetch('https://www.google.com/favicon.ico', { mode: 'no-cors' });
      const latency = Date.now() - startTime;
      if (latency < 100) setConnectionQuality('good');
      else if (latency < 300) setConnectionQuality('fair');
      else setConnectionQuality('poor');
    } catch {
      setConnectionQuality('poor');
    }
  };

  const handleJoinConsultation = async () => {
    try {
      setIsJoining(true);

      const appointmentRef = doc(db, 'appointments', appointmentId);
      await updateDoc(appointmentRef, {
        status: 'in_progress',
        updatedAt: new Date().toISOString(),
      });

      setState(ConsultationState.IN_PROGRESS);

      toast({
        title: 'Joined consultation',
        description: 'You are now in the consultation room',
      });
    } catch (err: any) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to join consultation',
        variant: 'destructive',
      });
    } finally {
      setIsJoining(false);
    }
  };

  const handleEndConsultation = async () => {
    try {
      const appointmentRef = doc(db, 'appointments', appointmentId);
      await updateDoc(appointmentRef, {
        status: 'completed',
        updatedAt: new Date().toISOString(),
      });
      
      setState(ConsultationState.COMPLETED);
      
      toast({
        title: 'Consultation ended',
        description: 'The consultation has been completed successfully',
      });

      const role = userProfile?.['role'] || 'patient';
      setTimeout(() => {
        router.push(`/${role}/dashboard`);
      }, 3000);
    } catch (err: any) {
      toast({
        title: 'Error',
        description: 'Failed to end consultation',
        variant: 'destructive',
      });
    }
  };

  // Get user role and name from real profile
  const userRole = userProfile?.['role'] || 'patient';
  const userName = userProfile?.['fullName'] || 'User';

  // Loading State
  if (state === ConsultationState.LOADING || !currentUser) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Preparing consultation room</h2>
          <p className="text-gray-400">Setting up secure connection...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (state === ConsultationState.ERROR) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Unable to Join</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link href={`/${userRole}/appointments`}>
              <Button className="w-full">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Appointments
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Pre-Join State
  if (state === ConsultationState.PRE_JOIN && appointment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full border-2">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <Video className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h1 className="text-2xl font-bold">Consultation Room</h1>
              <p className="text-gray-600">You're about to join the consultation</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-6 space-y-4">
              <div className="flex items-center space-x-3">
                <User className="h-10 w-10 text-blue-600" />
                <div>
                  <p className="font-semibold">
                    {userRole === 'doctor' 
                      ? appointment['patientName'] || 'Patient'
                      : appointment['doctorName'] || 'Doctor'}
                  </p>
                  <p className="text-sm text-gray-600">
                    {userRole === 'doctor' 
                      ? 'Patient'
                      : appointment['doctorSpecialization'] || 'Specialist'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>{appointment['date']} at {appointment['time']}</span>
                <span>•</span>
                <span className="capitalize">{appointment['type']} Consultation</span>
              </div>
            </div>

            <Button
              className="w-full h-14 text-lg"
              onClick={handleJoinConsultation}
              disabled={isJoining}
            >
              {isJoining ? (
                <><Loader2 className="h-5 w-5 mr-2 animate-spin" /> Joining...</>
              ) : (
                <><Video className="h-5 w-5 mr-2" /> Join Now</>
              )}
            </Button>

            <Link href={`/${userRole}/appointments`}>
              <Button variant="outline" className="w-full mt-3">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  // In Progress State
  if (state === ConsultationState.IN_PROGRESS) {
    return (
      <ConsultationRoom
        appointmentId={appointmentId}
        userId={currentUser.uid}
        role={userRole}
        userName={userName}
        onEndCall={handleEndConsultation}
      />
    );
  }

  // Completed State
  if (state === ConsultationState.COMPLETED) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold mb-2">Consultation Completed</h2>
            <p className="text-gray-600 mb-6">Redirecting to dashboard...</p>
            <Link href={`/${userRole}/dashboard`}>
              <Button className="w-full">Go to Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
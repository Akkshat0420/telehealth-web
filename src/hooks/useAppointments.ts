// src/hooks/useAppointments.ts
'use client';

import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, DocumentData } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

// ✅ Define the Appointment interface
interface Appointment {
  appointmentId: string;
  doctorId: string;
  patientId: string;
  patientName?: string;
  doctorName?: string;
  doctorSpecialization?: string;
  date: string;
  time: string;
  duration: number;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'rescheduled';
  type: 'video' | 'audio';
  symptoms?: string;
  meetingRoomId?: string;
  createdAt: string;
  updatedAt: string;
}

interface AppointmentStats {
  total: number;
  today: number;
  pending: number;
  confirmed: number;
  upcoming: number;
  completed: number;
  cancelled: number;
}

export function useAppointments(userId: string, role: string) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    console.log('🔵 Fetching appointments for:', userId, 'role:', role);

    // Simple query - just filter by user ID
    const fieldToFilter = role === 'doctor' ? 'doctorId' : 'patientId';
    
    const q = query(
      collection(db, 'appointments'),
      where(fieldToFilter, '==', userId)
    );

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        console.log('✅ Appointments fetched:', snapshot.size);
        
        // ✅ Type the data properly
        const apps: Appointment[] = snapshot.docs.map(doc => {
          const data = doc.data() as DocumentData;
          return {
            appointmentId: doc.id,
            doctorId: data['doctorId'] || '',
            patientId: data['patientId'] || '',
            patientName: data['patientName'] || '',
            doctorName: data['doctorName'] || '',
            doctorSpecialization: data['doctorSpecialization'] || '',
            date: data['date'] || '',
            time: data['time'] || '',
            duration: data['duration'] || 30,
            status: data['status'] || 'pending',
            type: data['type'] || 'video',
            symptoms: data['symptoms'] || '',
            meetingRoomId: data['meetingRoomId'] || '',
            createdAt: data['createdAt'] || '',
            updatedAt: data['updatedAt'] || '',
          };
        });

        // Sort by date and time in JavaScript
        apps.sort((a, b) => {
          const dateTimeA = new Date(`${a.date}T${a.time || '00:00'}`);
          const dateTimeB = new Date(`${b.date}T${b.time || '00:00'}`);
          return dateTimeB.getTime() - dateTimeA.getTime();
        });

        setAppointments(apps);
        setLoading(false);
      },
      (error) => {
        console.error('❌ Error fetching appointments:', error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [userId, role]);

  const today = new Date().toISOString().split('T')[0];

  const stats: AppointmentStats = {
    total: appointments.length,
    today: appointments.filter(a => a.date === today).length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    upcoming: appointments.filter(a => ['pending', 'confirmed', 'in_progress'].includes(a.status)).length,
    completed: appointments.filter(a => a.status === 'completed').length,
    cancelled: appointments.filter(a => a.status === 'cancelled').length,
  };

  return { appointments, stats, loading };
}
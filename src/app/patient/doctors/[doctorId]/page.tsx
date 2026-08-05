// src/app/patient/doctors/[doctorId]/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { doc, getDoc, collection, addDoc, query, where, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Star, Clock, Award, Languages, DollarSign, Video, Calendar, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function BookAppointmentPage() {
  const router = useRouter();
  const params = useParams();
  const doctorId = params.doctorId as string;
  const { toast } = useToast();
  const { user, profile } = useProfile();
  
  const [doctor, setDoctor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  
  // Booking form
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [consultationType, setConsultationType] = useState<'video' | 'audio'>('video');
  const [step, setStep] = useState(1);

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  ];

  useEffect(() => {
    fetchDoctorDetails();
  }, [doctorId]);

  const fetchDoctorDetails = async () => {
    try {
      const docRef = doc(db, 'doctors', doctorId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setDoctor({ uid: docSnap.id, ...docSnap.data() });
      } else {
        toast({ title: 'Error', description: 'Doctor not found', variant: 'destructive' });
        router.push('/patient/doctors');
      }
    } catch (error) {
      console.error('Error fetching doctor:', error);
      toast({ title: 'Error', description: 'Failed to load doctor details', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const checkSlotAvailability = async () => {
    const q = query(
      collection(db, 'appointments'),
      where('doctorId', '==', doctorId),
      where('date', '==', selectedDate),
      where('time', '==', selectedTime),
      where('status', 'in', ['pending', 'confirmed'])
    );
    const snapshot = await getDocs(q);
    return snapshot.empty;
  };

  const handleBookAppointment = async () => {
    if (!user || !profile) {
      toast({ title: 'Login Required', description: 'Please login to book an appointment', variant: 'destructive' });
      router.push('/login');
      return;
    }

    if (!selectedDate || !selectedTime) {
      toast({ title: 'Required', description: 'Please select date and time', variant: 'destructive' });
      return;
    }

    try {
      setBooking(true);

      // Check if slot is available
      const isAvailable = await checkSlotAvailability();
      if (!isAvailable) {
        toast({ title: 'Slot Taken', description: 'This time slot is already booked. Please choose another.', variant: 'destructive' });
        setBooking(false);
        return;
      }

      // Create appointment in Firestore
      const appointmentData = {
        doctorId: doctorId,
        patientId: user.uid,
        patientName: profile.fullName || 'Patient',
        doctorName: doctor.fullName || 'Doctor',
        doctorSpecialization: doctor.specialization || '',
        date: selectedDate,
        time: selectedTime,
        duration: doctor.averageConsultationTime || 30,
        status: 'pending',
        type: consultationType,
        symptoms: symptoms,
        meetingRoomId: `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const docRef = await addDoc(collection(db, 'appointments'), appointmentData);
      console.log('✅ Appointment created:', docRef.id);

      // Create notification for doctor
      await addDoc(collection(db, 'notifications'), {
        userId: doctorId,
        title: 'New Appointment Request',
        message: `${profile.fullName || 'A patient'} has requested an appointment on ${selectedDate} at ${selectedTime}`,
        type: 'appointment',
        data: { appointmentId: docRef.id },
        read: false,
        createdAt: new Date().toISOString(),
      });

      toast({
        title: '🎉 Appointment Booked!',
        description: `Your appointment has been requested for ${selectedDate} at ${selectedTime}. Waiting for doctor confirmation.`,
      });

      router.push('/patient/appointments');
    } catch (error: any) {
      console.error('❌ Booking error:', error);
      toast({ 
        title: 'Booking Failed', 
        description: error.message || 'Please try again', 
        variant: 'destructive' 
      });
    } finally {
      setBooking(false);
    }
  };

  // Get tomorrow's date for min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  
  // Max date (30 days from now)
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!doctor) return null;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Back Button */}
      <Link href="/patient/doctors" className="inline-flex items-center text-gray-600 hover:text-gray-900">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Doctors
      </Link>

      {/* Doctor Profile */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start space-x-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl font-bold">
                {(doctor.fullName || 'D').charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{doctor.fullName}</h2>
              <p className="text-blue-600 font-medium text-lg">{doctor.specialization}</p>
              
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="ml-1 font-semibold">{doctor.rating?.toFixed(1) || '0.0'}</span>
                  <span className="text-sm text-gray-500 ml-1">({doctor.totalReviews || 0} reviews)</span>
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-sm text-gray-600">{doctor.experience || 0} years exp.</span>
                <span className="text-gray-300">|</span>
                <span className="text-sm font-bold text-green-600">${doctor.consultationFee || 0}/visit</span>
              </div>

              <div className="flex flex-wrap gap-2 mt-3">
                {(doctor.languages || ['English']).map((lang: string) => (
                  <Badge key={lang} variant="secondary" className="text-xs">{lang}</Badge>
                ))}
              </div>

              {doctor.about && (
                <p className="text-gray-600 mt-4 text-sm leading-relaxed">{doctor.about}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Booking Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Book Appointment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Select Date */}
          <div>
            <Label className="text-base font-semibold">1. Select Date</Label>
            <Input 
              type="date" 
              className="mt-2 h-12 rounded-xl" 
              min={minDate}
              max={maxDateStr}
              value={selectedDate} 
              onChange={e => {
                setSelectedDate(e.target.value);
                setSelectedTime('');
                setStep(2);
              }} 
            />
          </div>

          {/* Step 2: Select Time */}
          {selectedDate && (
            <div>
              <Label className="text-base font-semibold">2. Select Time Slot</Label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-2">
                {timeSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => {
                      setSelectedTime(time);
                      setStep(3);
                    }}
                    className={`p-3 rounded-xl text-sm font-medium border transition-all ${
                      selectedTime === time
                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:text-blue-600'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Details */}
          {selectedTime && (
            <div className="space-y-4">
              <div>
                <Label className="text-base font-semibold">3. Consultation Type</Label>
                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => setConsultationType('video')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      consultationType === 'video'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <Video className="h-6 w-6 mx-auto mb-1" />
                    <span className="font-medium">Video Call</span>
                  </button>
                  <button
                    onClick={() => setConsultationType('audio')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      consultationType === 'audio'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <svg className="h-6 w-6 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="font-medium">Audio Call</span>
                  </button>
                </div>
              </div>

              <div>
                <Label className="text-base font-semibold">4. Symptoms (Optional)</Label>
                <Textarea 
                  placeholder="Briefly describe your symptoms or reason for visit..." 
                  className="mt-2 rounded-xl" 
                  rows={3}
                  value={symptoms} 
                  onChange={e => setSymptoms(e.target.value)} 
                />
              </div>

              {/* Summary */}
              <div className="bg-blue-50 rounded-xl p-4 space-y-2">
                <h4 className="font-semibold text-blue-900">Appointment Summary</h4>
                <div className="text-sm text-blue-800 space-y-1">
                  <p>👨‍⚕️ Doctor: {doctor.fullName}</p>
                  <p>📅 Date: {selectedDate}</p>
                  <p>⏰ Time: {selectedTime}</p>
                  <p>📹 Type: {consultationType === 'video' ? 'Video Consultation' : 'Audio Consultation'}</p>
                  <p>💰 Fee: ${doctor.consultationFee || 0}</p>
                </div>
              </div>

              <Button 
                className="w-full h-14 rounded-xl text-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-600/25"
                onClick={handleBookAppointment}
                disabled={booking}
              >
                {booking ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                    Booking...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    Confirm Booking - ${doctor.consultationFee || 0}
                  </span>
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
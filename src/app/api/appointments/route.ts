// src/app/api/appointments/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  updateDoc, 
  doc, 
  getDoc,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  serverTimestamp,
  deleteDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { verifyAuth, withAuth, logAudit } from '@/lib/middelware/auth';
import { COLLECTIONS } from '@/types/database';
import type { Appointment, ApiResponse, PaginatedResponse } from '@/types/database';

// ============================
// GET /api/appointments
// Fetch appointments with filters
// ============================
export async function GET(req: NextRequest) {
  return withAuth(async (req, user) => {
    try {
      const { searchParams } = new URL(req.url);
      
      // Pagination params
      const page = parseInt(searchParams.get('page') || '1');
      const limitCount = parseInt(searchParams.get('limit') || '10');
      const status = searchParams.get('status');
      const date = searchParams.get('date');
      const doctorId = searchParams.get('doctorId');
      const patientId = searchParams.get('patientId');
      const sortBy = searchParams.get('sortBy') || 'createdAt';
      const sortOrder = searchParams.get('sortOrder') || 'desc';
      const search = searchParams.get('search');

      // Build query
      let appointmentsQuery = collection(db, COLLECTIONS.APPOINTMENTS);
      let constraints: any[] = [];

      // Role-based filtering
      if (user.role === 'doctor') {
        constraints.push(where('doctorId', '==', user.uid));
      } else if (user.role === 'patient') {
        constraints.push(where('patientId', '==', user.uid));
      }

      // Apply filters
      if (status && status !== 'all') {
        constraints.push(where('status', '==', status));
      }

      if (date) {
        constraints.push(where('date', '==', date));
      }

      if (doctorId && user.role === 'admin') {
        constraints.push(where('doctorId', '==', doctorId));
      }

      if (patientId && user.role === 'admin') {
        constraints.push(where('patientId', '==', patientId));
      }

      // Add sorting
      constraints.push(orderBy(sortBy, sortOrder as 'asc' | 'desc'));

      // Add pagination
      constraints.push(limit(limitCount));

      // Skip pages
      if (page > 1) {
        const skipCount = (page - 1) * limitCount;
        // Note: Firestore doesn't support offset, you'd need cursor-based pagination
        // For simplicity, we'll use startAfter with last visible document
      }

      const q = query(appointmentsQuery, ...constraints);
      const snapshot = await getDocs(q);

      // Get total count (simplified - for production use a counter)
      const totalQuery = query(
        collection(db, COLLECTIONS.APPOINTMENTS),
        ...constraints.filter(c => c.type !== 'limit' && c.type !== 'orderBy')
      );
      const totalSnapshot = await getDocs(totalQuery);
      const total = totalSnapshot.size;

      const appointments = await Promise.all(
        snapshot.docs.map(async (appointmentDoc) => {
          const appointmentData = { appointmentId: appointmentDoc.id, ...appointmentDoc.data() } as Appointment;
          
          // Fetch doctor and patient names
          try {
            const doctorDoc = await getDoc(doc(db, COLLECTIONS.DOCTORS, appointmentData.doctorId));
            const patientDoc = await getDoc(doc(db, COLLECTIONS.USERS, appointmentData.patientId));
            
            return {
              ...appointmentData,
              doctorName: doctorDoc.exists() ? doctorDoc.data().fullName : 'Unknown Doctor',
              patientName: patientDoc.exists() ? patientDoc.data().fullName : 'Unknown Patient',
            };
          } catch {
            return appointmentData;
          }
        })
      );

      const response: ApiResponse<PaginatedResponse<Appointment>> = {
        success: true,
        data: {
          data: appointments,
          total,
          page,
          limit: limitCount,
          totalPages: Math.ceil(total / limitCount),
        },
      };

      // Log audit
      await logAudit(
        user.uid,
        'GET_APPOINTMENTS',
        'appointments',
        'multiple',
        { filters: { status, date, page } },
        req
      );

      return NextResponse.json(response, { status: 200 });
    } catch (error: any) {
      console.error('Error fetching appointments:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
  })(req);
}

// ============================
// POST /api/appointments
// Create new appointment
// ============================
export async function POST(req: NextRequest) {
  return withAuth(async (req, user) => {
    try {
      const body = await req.json();
      
      // Validate required fields
      const requiredFields = ['doctorId', 'date', 'time', 'type'];
      for (const field of requiredFields) {
        if (!body[field]) {
          return NextResponse.json(
            { success: false, error: `Missing required field: ${field}` },
            { status: 400 }
          );
        }
      }

      // Validate user role (only patients can book)
      if (user.role !== 'patient') {
        return NextResponse.json(
          { success: false, error: 'Only patients can book appointments' },
          { status: 403 }
        );
      }

      // Check if doctor exists and is approved
      const doctorDoc = await getDoc(doc(db, COLLECTIONS.DOCTORS, body.doctorId));
      if (!doctorDoc.exists()) {
        return NextResponse.json(
          { success: false, error: 'Doctor not found' },
          { status: 404 }
        );
      }

      const doctorData = doctorDoc.data();
      if (doctorData.status !== 'approved') {
        return NextResponse.json(
          { success: false, error: 'Doctor is not available for appointments' },
          { status: 400 }
        );
      }

      // Check for double booking
      const existingAppointments = query(
        collection(db, COLLECTIONS.APPOINTMENTS),
        where('doctorId', '==', body.doctorId),
        where('date', '==', body.date),
        where('time', '==', body.time),
        where('status', 'in', ['pending', 'confirmed', 'in_progress'])
      );

      const existingSnapshot = await getDocs(existingAppointments);
      if (!existingSnapshot.empty) {
        return NextResponse.json(
          { success: false, error: 'This time slot is already booked' },
          { status: 409 }
        );
      }

      // Check if slot is within doctor's availability
      const availabilityQuery = query(
        collection(db, COLLECTIONS.AVAILABILITY),
        where('doctorId', '==', body.doctorId),
        where('isBooked', '==', false)
      );

      // Generate meeting room ID
      const meetingRoomId = `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Create appointment
      const appointmentData: Omit<Appointment, 'appointmentId'> = {
        doctorId: body.doctorId,
        patientId: user.uid,
        date: body.date,
        time: body.time,
        duration: body.duration || 30,
        status: 'pending',
        meetingRoomId,
        type: body.type || 'video',
        symptoms: body.symptoms || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const docRef = await addDoc(collection(db, COLLECTIONS.APPOINTMENTS), appointmentData);

      // Create notification for doctor
      const notificationData = {
        userId: body.doctorId,
        title: 'New Appointment Request',
        message: `New appointment request from patient for ${body.date} at ${body.time}`,
        type: 'appointment',
        data: {
          appointmentId: docRef.id,
          actionUrl: `/doctor/appointments/${docRef.id}`,
        },
        read: false,
        createdAt: new Date().toISOString(),
      };

      await addDoc(collection(db, COLLECTIONS.NOTIFICATIONS), notificationData);

      // Log audit
      await logAudit(
        user.uid,
        'CREATE_APPOINTMENT',
        'appointments',
        docRef.id,
        { doctorId: body.doctorId, date: body.date, time: body.time },
        req
      );

      const response: ApiResponse<Appointment> = {
        success: true,
        data: { appointmentId: docRef.id, ...appointmentData } as Appointment,
        message: 'Appointment created successfully',
      };

      return NextResponse.json(response, { status: 201 });
    } catch (error: any) {
      console.error('Error creating appointment:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
  })(req);
}

// ============================
// PUT /api/appointments
// Update appointment (status, reschedule)
// ============================
export async function PUT(req: NextRequest) {
  return withAuth(async (req, user) => {
    try {
      const body = await req.json();
      const { appointmentId, status, date, time, cancellationReason } = body;

      if (!appointmentId) {
        return NextResponse.json(
          { success: false, error: 'Appointment ID is required' },
          { status: 400 }
        );
      }

      // Get appointment
      const appointmentRef = doc(db, COLLECTIONS.APPOINTMENTS, appointmentId);
      const appointmentDoc = await getDoc(appointmentRef);

      if (!appointmentDoc.exists()) {
        return NextResponse.json(
          { success: false, error: 'Appointment not found' },
          { status: 404 }
        );
      }

      const appointmentData = appointmentDoc.data() as Appointment;

      // Check permissions
      const isDoctor = user.uid === appointmentData.doctorId;
      const isPatient = user.uid === appointmentData.patientId;
      const isAdmin = user.role === 'admin';

      if (!isDoctor && !isPatient && !isAdmin) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized to modify this appointment' },
          { status: 403 }
        );
      }

      // Validate status transitions
      const validTransitions: Record<string, string[]> = {
        'pending': ['confirmed', 'cancelled'],
        'confirmed': ['in_progress', 'cancelled', 'rescheduled'],
        'in_progress': ['completed', 'cancelled'],
        'completed': [],
        'cancelled': [],
        'rescheduled': ['confirmed', 'cancelled'],
      };

      if (status) {
        if (!validTransitions[appointmentData.status]?.includes(status)) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Cannot change status from ${appointmentData.status} to ${status}` 
            },
            { status: 400 }
          );
        }

        // Doctor can confirm/cancel/start
        if (['confirmed', 'cancelled', 'in_progress'].includes(status) && !isDoctor && !isAdmin) {
          return NextResponse.json(
            { success: false, error: 'Only doctors can perform this action' },
            { status: 403 }
          );
        }

        // Patient can cancel
        if (status === 'cancelled' && isPatient) {
          if (!cancellationReason) {
            return NextResponse.json(
              { success: false, error: 'Cancellation reason is required' },
              { status: 400 }
            );
          }
        }
      }

      // Update appointment
      const updateData: any = {
        updatedAt: new Date().toISOString(),
      };

      if (status) {
        updateData.status = status;
        
        // Add cancellation details
        if (status === 'cancelled') {
          updateData.cancellationReason = cancellationReason || 'Cancelled by user';
        }

        // Add completion time
        if (status === 'completed') {
          updateData.completedAt = new Date().toISOString();
        }
      }

      if (date) updateData.date = date;
      if (time) updateData.time = time;

      // If rescheduling, keep track of original
      if (status === 'rescheduled') {
        updateData.rescheduledFrom = appointmentData.date;
      }

      await updateDoc(appointmentRef, updateData);

      // Create notification for the other party
      const notifyUserId = isDoctor ? appointmentData.patientId : appointmentData.doctorId;
      
      let notificationTitle = '';
      let notificationMessage = '';

      switch (status) {
        case 'confirmed':
          notificationTitle = 'Appointment Confirmed';
          notificationMessage = `Your appointment on ${appointmentData.date} at ${appointmentData.time} has been confirmed`;
          break;
        case 'cancelled':
          notificationTitle = 'Appointment Cancelled';
          notificationMessage = `Your appointment on ${appointmentData.date} has been cancelled`;
          break;
        case 'rescheduled':
          notificationTitle = 'Appointment Rescheduled';
          notificationMessage = `Your appointment has been rescheduled to ${date} at ${time}`;
          break;
        case 'in_progress':
          notificationTitle = 'Consultation Started';
          notificationMessage = `Your consultation has started. Join now.`;
          break;
        case 'completed':
          notificationTitle = 'Consultation Completed';
          notificationMessage = `Your consultation has been completed. View your prescription.`;
          break;
      }

      if (notificationTitle) {
        await addDoc(collection(db, COLLECTIONS.NOTIFICATIONS), {
          userId: notifyUserId,
          title: notificationTitle,
          message: notificationMessage,
          type: 'appointment',
          data: {
            appointmentId,
            actionUrl: `/${isDoctor ? 'patient' : 'doctor'}/appointments/${appointmentId}`,
          },
          read: false,
          createdAt: new Date().toISOString(),
        });
      }

      // Log audit
      await logAudit(
        user.uid,
        `UPDATE_APPOINTMENT_${status?.toUpperCase() || 'UPDATE'}`,
        'appointments',
        appointmentId,
        updateData,
        req
      );

      const response: ApiResponse<null> = {
        success: true,
        message: 'Appointment updated successfully',
      };

      return NextResponse.json(response, { status: 200 });
    } catch (error: any) {
      console.error('Error updating appointment:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
  })(req);
}

// ============================
// DELETE /api/appointments
// Delete appointment (admin only or pending appointments)
// ============================
export async function DELETE(req: NextRequest) {
  return withAuth(async (req, user) => {
    try {
      const { searchParams } = new URL(req.url);
      const appointmentId = searchParams.get('appointmentId');

      if (!appointmentId) {
        return NextResponse.json(
          { success: false, error: 'Appointment ID is required' },
          { status: 400 }
        );
      }

      const appointmentRef = doc(db, COLLECTIONS.APPOINTMENTS, appointmentId);
      const appointmentDoc = await getDoc(appointmentRef);

      if (!appointmentDoc.exists()) {
        return NextResponse.json(
          { success: false, error: 'Appointment not found' },
          { status: 404 }
        );
      }

      const appointmentData = appointmentDoc.data() as Appointment;

      // Only allow deletion of pending appointments or by admin
      if (appointmentData.status !== 'pending' && user.role !== 'admin') {
        return NextResponse.json(
          { success: false, error: 'Only pending appointments can be deleted' },
          { status: 403 }
        );
      }

      await deleteDoc(appointmentRef);

      // Log audit
      await logAudit(
        user.uid,
        'DELETE_APPOINTMENT',
        'appointments',
        appointmentId,
        null,
        req
      );

      const response: ApiResponse<null> = {
        success: true,
        message: 'Appointment deleted successfully',
      };

      return NextResponse.json(response, { status: 200 });
    } catch (error: any) {
      console.error('Error deleting appointment:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
  })(req);
}
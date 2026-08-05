// src/app/api/appointments/[appointmentId]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { withAuth, logAudit } from '@/lib/middelware/auth';
import { COLLECTIONS } from '@/types/database';
import type { Appointment, ApiResponse } from '@/types/database';

// ============================
// GET /api/appointments/[appointmentId]
// Get single appointment details
// ============================
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ appointmentId: string }> }
) {
  return withAuth(async (req, user) => {
    try {
      const { appointmentId } = await context.params;

      const appointmentRef = doc(db, COLLECTIONS.APPOINTMENTS, appointmentId);
      const appointmentDoc = await getDoc(appointmentRef);

      if (!appointmentDoc.exists()) {
        return NextResponse.json(
          { success: false, error: 'Appointment not found' },
          { status: 404 }
        );
      }

      const appointmentData = { 
        appointmentId: appointmentDoc.id, 
        ...appointmentDoc.data() 
      } as Appointment;

      // Check access permissions
      const isDoctor = user.uid === appointmentData.doctorId;
      const isPatient = user.uid === appointmentData.patientId;
      const isAdmin = user.role === 'admin';

      if (!isDoctor && !isPatient && !isAdmin) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized' },
          { status: 403 }
        );
      }

      // Get related data
      const [doctorDoc, patientDoc] = await Promise.all([
        getDoc(doc(db, COLLECTIONS.DOCTORS, appointmentData.doctorId)),
        getDoc(doc(db, COLLECTIONS.USERS, appointmentData.patientId)),
      ]);

      const appointmentWithDetails = {
        ...appointmentData,
        doctor: doctorDoc.exists() ? doctorDoc.data() : null,
        patient: patientDoc.exists() ? patientDoc.data() : null,
      };

      const response: ApiResponse<typeof appointmentWithDetails> = {
        success: true,
        data: appointmentWithDetails,
      };

      return NextResponse.json(response, { status: 200 });
    } catch (error: any) {
      console.error('Error fetching appointment:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
  })(req);
}

// ============================
// PATCH /api/appointments/[appointmentId]
// Update specific appointment fields
// ============================
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ appointmentId: string }> }
) {
  return withAuth(async (req, user) => {
    try {
      const { appointmentId } = await context.params;
      const body = await req.json();

      const appointmentRef = doc(db, COLLECTIONS.APPOINTMENTS, appointmentId);
      const appointmentDoc = await getDoc(appointmentRef);

      if (!appointmentDoc.exists()) {
        return NextResponse.json(
          { success: false, error: 'Appointment not found' },
          { status: 404 }
        );
      }

      const updateData = {
        ...body,
        updatedAt: new Date().toISOString(),
      };

      await updateDoc(appointmentRef, updateData);

      // Log audit
      await logAudit(
        user.uid,
        'UPDATE_APPOINTMENT',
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
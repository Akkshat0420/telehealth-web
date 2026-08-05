// src/lib/services/appointment-service.ts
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
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase/config';

export interface Appointment {
  appointmentId?: string;
  doctorId: string;
  patientId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'rescheduled';
  meetingRoomId: string;
  symptoms?: string;
  type: 'video' | 'audio';
  createdAt: string;
  updatedAt: string;
}

export class AppointmentService {
  static async createAppointment(appointmentData: Omit<Appointment, 'appointmentId' | 'status' | 'meetingRoomId' | 'createdAt' | 'updatedAt'>) {
    try {
      const meetingRoomId = `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const appointment: Omit<Appointment, 'appointmentId'> = {
        ...appointmentData,
        status: 'pending',
        meetingRoomId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Check for double booking
      const isAvailable = await this.checkSlotAvailability(
        appointmentData.doctorId,
        appointmentData.date,
        appointmentData.time
      );

      if (!isAvailable) {
        throw new Error('This slot is already booked. Please select another time.');
      }

      const docRef = await addDoc(collection(db, 'appointments'), appointment);
      
      // Update availability
      await this.markSlotAsBooked(
        appointmentData.doctorId,
        appointmentData.date,
        appointmentData.time
      );

      return { appointmentId: docRef.id, ...appointment };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async getDoctorAppointments(doctorId: string, date?: string) {
    try {
      let q = query(
        collection(db, 'appointments'),
        where('doctorId', '==', doctorId),
        orderBy('createdAt', 'desc')
      );

      if (date) {
        q = query(q, where('date', '==', date));
      }

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        appointmentId: doc.id,
        ...doc.data()
      })) as Appointment[];
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async getPatientAppointments(patientId: string) {
    try {
      const q = query(
        collection(db, 'appointments'),
        where('patientId', '==', patientId),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        appointmentId: doc.id,
        ...doc.data()
      })) as Appointment[];
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async updateAppointmentStatus(appointmentId: string, status: Appointment['status']) {
    try {
      const appointmentRef = doc(db, 'appointments', appointmentId);
      await updateDoc(appointmentRef, {
        status,
        updatedAt: new Date().toISOString(),
      });
      return true;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async checkSlotAvailability(doctorId: string, date: string, time: string): Promise<boolean> {
    try {
      const q = query(
        collection(db, 'appointments'),
        where('doctorId', '==', doctorId),
        where('date', '==', date),
        where('time', '==', time),
        where('status', 'in', ['pending', 'confirmed', 'in_progress'])
      );

      const snapshot = await getDocs(q);
      return snapshot.empty;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async markSlotAsBooked(doctorId: string, date: string, time: string) {
    try {
      const availabilityRef = doc(db, 'availability', `${doctorId}_${date}_${time}`);
      await updateDoc(availabilityRef, {
        isBooked: true,
        bookedAt: new Date().toISOString(),
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async getAppointmentById(appointmentId: string): Promise<Appointment | null> {
    try {
      const docRef = doc(db, 'appointments', appointmentId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { appointmentId: docSnap.id, ...docSnap.data() } as Appointment;
      }
      return null;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
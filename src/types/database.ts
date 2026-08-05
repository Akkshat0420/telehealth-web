// src/types/database.ts

// ============================
// Firestore Database Schema
// ============================

// users collection
export interface User {
  uid: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  fullName: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  profileImageUrl?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: string;
  updatedAt: string;
  emailVerified: boolean;
  isActive: boolean;
  fcmTokens: string[];
}

// doctors collection
export interface Doctor {
  uid: string;
  specialization: string;
  qualifications: string[];
  experience: number; // years
  licenseNumber: string;
  certificates: {
    url: string;
    publicId: string;
    verified: boolean;
    uploadedAt: string;
  }[];
  consultationFee: number;
  rating: number;
  totalReviews: number;
  languages: string[];
  about: string;
  status: 'pending_approval' | 'approved' | 'rejected' | 'blocked';
  stripeAccountId?: string;
  averageConsultationTime: number; // minutes
  totalConsultations: number;
  createdAt: string;
  updatedAt: string;
}

// availability collection
export interface AvailabilitySlot {
  startTime: string; // "09:00"
  endTime: string;   // "10:00"
  isBooked: boolean;
  appointmentId?: string;
}

export interface Availability {
  availabilityId: string;
  doctorId: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  slots: AvailabilitySlot[];
  isRecurring: boolean;
  specificDate?: string; // "2024-01-15"
  createdAt: string;
  updatedAt: string;
}

// appointments collection
export interface Appointment {
  appointmentId: string;
  doctorId: string;
  patientId: string;
  date: string;       // "2024-01-15"
  time: string;       // "09:00"
  duration: number;   // minutes (default: 30)
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'rescheduled';
  meetingRoomId: string;
  type: 'video' | 'audio';
  symptoms: string;
  cancellationReason?: string;
  rescheduledFrom?: string;
  doctorName?: string;
  patientName?: string;
  createdAt: string;
  updatedAt: string;
}

// consultationNotes collection
export interface MedicationNote {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  prescribed: boolean;
}

export interface ConsultationNotes {
  noteId: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  symptoms: string;
  diagnosis: string;
  observations: string;
  medications: MedicationNote[];
  recommendations: string;
  followUp: string;
  aiGenerated: boolean;
  aiProvider?: 'openai' | 'gemini' | 'claude';
  createdAt: string;
  updatedAt: string;
}

// prescriptions collection
export interface PrescriptionMedication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface Prescription {
  prescriptionId: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  medications: PrescriptionMedication[];
  diagnosis: string;
  notes: string;
  pdfUrl: string;
  publicId: string;
  issuedAt: string;
  validUntil: string;
  createdAt: string;
}

// consultationChat collection
export interface ChatMessage {
  messageId: string;
  appointmentId: string;
  senderId: string;
  senderRole: 'doctor' | 'patient';
  senderName?: string;
  message: string;
  attachmentUrl?: string;
  attachmentPublicId?: string;
  attachmentType?: 'image' | 'pdf' | 'document';
  attachmentName?: string;
  timestamp: string;
  read: boolean;
}

// medicalReports collection
export interface MedicalReport {
  reportId: string;
  patientId: string;
  doctorId?: string;
  appointmentId?: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  cloudinaryUrl: string;
  publicId: string;
  category: 'lab_report' | 'scan' | 'prescription' | 'other';
  description: string;
  uploadedBy: string;
  uploadedAt: string;
}

// notifications collection
export interface Notification {
  notificationId: string;
  userId: string;
  title: string;
  message: string;
  type: 'appointment' | 'prescription' | 'chat' | 'report' | 'system';
  data?: {
    appointmentId?: string;
    prescriptionId?: string;
    reportId?: string;
    actionUrl?: string;
  };
  read: boolean;
  createdAt: string;
}

// calls collection (WebRTC Signaling)
export interface Call {
  callId: string;
  appointmentId: string;
  offer?: RTCSessionDescriptionInit;
  answer?: RTCSessionDescriptionInit;
  iceCandidates: RTCIceCandidateInit[];
  callerId: string;
  calleeId: string;
  status: 'ringing' | 'active' | 'ended';
  startedAt?: string;
  endedAt?: string;
  createdAt: string;
}

// ICE Candidates subcollection
export interface IceCandidate {
  candidateId: string;
  callId: string;
  senderId: string;
  candidate: RTCIceCandidateInit;
  timestamp: string;
}

// reviews collection
export interface Review {
  reviewId: string;
  doctorId: string;
  patientId: string;
  appointmentId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

// auditLogs collection
export interface AuditLog {
  logId: string;
  userId: string;
  userRole?: string;
  action: string;
  resource: string;
  resourceId: string;
  details?: any;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
}

// ============================
// Helper Types
// ============================

// User with role specific data
export type UserProfile = User & {
  doctorProfile?: Doctor;
};

// Appointment with user details
export type AppointmentWithDetails = Appointment & {
  doctor?: Doctor;
  patient?: User;
};

// Dashboard statistics
export interface DashboardStats {
  totalAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  totalPatients: number;
  totalDoctors: number;
  revenue: number;
}

// Pagination
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Search filters
export interface DoctorSearchFilters {
  name?: string;
  specialization?: string;
  language?: string;
  minExperience?: number;
  maxFee?: number;
  minRating?: number;
  availableDate?: string;
  page?: number;
  limit?: number;
}

// Date range
export interface DateRange {
  startDate: string;
  endDate: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ============================
// Collection Names Constants
// ============================

export const COLLECTIONS = {
  USERS: 'users',
  DOCTORS: 'doctors',
  AVAILABILITY: 'availability',
  APPOINTMENTS: 'appointments',
  CONSULTATION_NOTES: 'consultationNotes',
  PRESCRIPTIONS: 'prescriptions',
  CONSULTATION_CHAT: 'consultationChat',
  MEDICAL_REPORTS: 'medicalReports',
  NOTIFICATIONS: 'notifications',
  CALLS: 'calls',
  ICE_CANDIDATES: 'iceCandidates',
  REVIEWS: 'reviews',
  AUDIT_LOGS: 'auditLogs',
} as const;
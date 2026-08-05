// src/lib/middleware/auth.ts

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/firebase/config';
import { DecodedIdToken } from 'firebase-admin/auth';
import { getDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

// Types
interface UserSession {
  uid: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  emailVerified: boolean;
  isActive: boolean;
}

interface AuthResult {
  success: boolean;
  user?: UserSession;
  error?: string;
  status?: number;
}

// ============================
// Token Verification
// ============================

/**
 * Verify Firebase ID token from request
 */
export async function verifyIdToken(token: string): Promise<DecodedIdToken | null> {
  try {
    // Dynamic import to avoid edge runtime issues
    const { getAuth } = await import('firebase-admin/auth');
    const adminAuth = getAuth();
    return await adminAuth.verifyIdToken(token);
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
}

/**
 * Extract token from request headers or cookies
 */
export function extractToken(req: NextRequest): string | null {
  // Try Authorization header first
  const authHeader = req.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.split('Bearer ')[1];
  }

  // Try cookie
  const sessionCookie = req.cookies.get('session')?.value;
  if (sessionCookie) {
    return sessionCookie;
  }

  return null;
}

// ============================
// Session Management
// ============================

/**
 * Create session cookie
 */
export function createSessionCookie(token: string, expiresIn: number = 60 * 60 * 24 * 14 * 1000): string {
  return `session=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${expiresIn}`;
}

/**
 * Create session response with cookie
 */
export function setSessionCookie(response: NextResponse, token: string): NextResponse {
  response.cookies.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 14, // 14 days
    path: '/',
  });
  return response;
}

/**
 * Clear session cookie
 */
export function clearSessionCookie(response: NextResponse): NextResponse {
  response.cookies.set('session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/',
  });
  return response;
}

// ============================
// User Authentication
// ============================

/**
 * Get current user from request
 */
export async function getCurrentUser(req: NextRequest): Promise<UserSession | null> {
  try {
    const token = extractToken(req);
    if (!token) return null;

    const decodedToken = await verifyIdToken(token);
    if (!decodedToken) return null;

    // Get user profile from Firestore
    const userDoc = await getDoc(doc(db, 'users', decodedToken.uid));
    if (!userDoc.exists()) return null;

    const userData = userDoc.data();
    
    return {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      role: userData.role,
      emailVerified: decodedToken.email_verified || false,
      isActive: userData.isActive || false,
    };
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

// ============================
// Middleware Auth Verification
// ============================

/**
 * Verify authentication for API routes
 */
export async function verifyAuth(
  req: NextRequest,
  options?: {
    requiredRole?: 'patient' | 'doctor' | 'admin';
    requireEmailVerified?: boolean;
    requireActive?: boolean;
  }
): Promise<AuthResult> {
  try {
    // Extract token
    const token = extractToken(req);
    if (!token) {
      return {
        success: false,
        error: 'Authentication required',
        status: 401,
      };
    }

    // Verify token
    const decodedToken = await verifyIdToken(token);
    if (!decodedToken) {
      return {
        success: false,
        error: 'Invalid or expired token',
        status: 401,
      };
    }

    // Get user profile
    const userDoc = await getDoc(doc(db, 'users', decodedToken.uid));
    if (!userDoc.exists()) {
      return {
        success: false,
        error: 'User not found',
        status: 404,
      };
    }

    const userData = userDoc.data();

    // Check if user is active
    if (options?.requireActive !== false && !userData.isActive) {
      return {
        success: false,
        error: 'Account is deactivated',
        status: 403,
      };
    }

    // Check email verification
    if (options?.requireEmailVerified && !decodedToken.email_verified) {
      return {
        success: false,
        error: 'Email verification required',
        status: 403,
      };
    }

    // Check role
    if (options?.requiredRole && userData.role !== options.requiredRole) {
      return {
        success: false,
        error: `Access denied. Required role: ${options.requiredRole}`,
        status: 403,
      };
    }

    return {
      success: true,
      user: {
        uid: decodedToken.uid,
        email: decodedToken.email || '',
        role: userData.role,
        emailVerified: decodedToken.email_verified || false,
        isActive: userData.isActive || false,
      },
    };
  } catch (error: any) {
    console.error('Auth verification error:', error);
    return {
      success: false,
      error: 'Authentication failed',
      status: 500,
    };
  }
}

// ============================
// Role-Based Access Control
// ============================

/**
 * Check if user has required role
 */
export function hasRole(user: UserSession | null, requiredRole: 'patient' | 'doctor' | 'admin'): boolean {
  if (!user) return false;
  return user.role === requiredRole;
}

/**
 * Check if user is admin
 */
export function isAdmin(user: UserSession | null): boolean {
  return hasRole(user, 'admin');
}

/**
 * Check if user is doctor
 */
export function isDoctor(user: UserSession | null): boolean {
  return hasRole(user, 'doctor');
}

/**
 * Check if user is patient
 */
export function isPatient(user: UserSession | null): boolean {
  return hasRole(user, 'patient');
}

// ============================
// Route Protection Helpers
// ============================

/**
 * Protected API route handler
 */
export function withAuth(
  handler: (req: NextRequest, user: UserSession) => Promise<NextResponse>,
  options?: {
    requiredRole?: 'patient' | 'doctor' | 'admin';
    requireEmailVerified?: boolean;
  }
) {
  return async (req: NextRequest): Promise<NextResponse> => {
    const authResult = await verifyAuth(req, options);
    
    if (!authResult.success || !authResult.user) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status || 401 }
      );
    }

    return handler(req, authResult.user);
  };
}

/**
 * Admin only route handler
 */
export function withAdminAuth(
  handler: (req: NextRequest, user: UserSession) => Promise<NextResponse>
) {
  return withAuth(handler, { requiredRole: 'admin' });
}

/**
 * Doctor only route handler
 */
export function withDoctorAuth(
  handler: (req: NextRequest, user: UserSession) => Promise<NextResponse>
) {
  return withAuth(handler, { requiredRole: 'doctor' });
}

/**
 * Patient only route handler
 */
export function withPatientAuth(
  handler: (req: NextRequest, user: UserSession) => Promise<NextResponse>
) {
  return withAuth(handler, { requiredRole: 'patient' });
}

// ============================
// Rate Limiting
// ============================

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

/**
 * Simple rate limiter
 */
export function rateLimit(
  req: NextRequest,
  limit: number = 100,
  windowMs: number = 60 * 1000 // 1 minute
): { success: boolean; remaining: number } {
  const forwardedFor = req.headers.get('x-forwarded-for')?.split(',')[0].trim();
  const ip = forwardedFor || req.headers.get('x-real-ip') || 'unknown';
  const key = `${ip}:${req.nextUrl.pathname}`;
  const now = Date.now();

  const currentLimit = rateLimitMap.get(key);

  if (!currentLimit || now > currentLimit.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + windowMs });
    return { success: true, remaining: limit - 1 };
  }

  if (currentLimit.count >= limit) {
    return { success: false, remaining: 0 };
  }

  currentLimit.count++;
  return { success: true, remaining: limit - currentLimit.count };
}

// Clean up rate limit map periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateLimitMap.entries()) {
    if (now > value.resetTime) {
      rateLimitMap.delete(key);
    }
  }
}, 60 * 1000); // Clean up every minute

// ============================
// Audit Logging
// ============================

/**
 * Log user actions for audit trail
 */
export async function logAudit(
  userId: string,
  action: string,
  resource: string,
  resourceId: string,
  details?: any,
  req?: NextRequest
): Promise<void> {
  try {
    const { collection, addDoc } = await import('firebase/firestore');
    const { db } = await import('@/lib/firebase/config');

    const auditLog = {
      userId,
      action,
      resource,
      resourceId,
      details: details || null,
      ipAddress: req?.headers.get('x-forwarded-for') || 'unknown',
      userAgent: req?.headers.get('user-agent') || 'unknown',
      timestamp: new Date().toISOString(),
    };

    await addDoc(collection(db, 'auditLogs'), auditLog);
  } catch (error) {
    console.error('Audit logging failed:', error);
  }
}

// ============================
// Security Headers
// ============================

/**
 * Add security headers to response
 */
export function addSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://res.cloudinary.com; media-src 'self' blob:; connect-src 'self' https://*.firebaseio.com wss://*.firebaseio.com https://*.googleapis.com;"
  );
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains'
  );
  
  return response;
}
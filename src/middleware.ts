// // src/middleware.ts
// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';

// export function middleware(request: NextRequest) {
//   const { pathname } = request.nextUrl;
//   const session = request.cookies.get('session');

//   // Protected routes
//   const protectedPaths = ['/patient', '/doctor', '/admin', '/consultation'];
  
//   const isProtectedPath = protectedPaths.some(path => 
//     pathname.startsWith(path)
//   );

//   if (isProtectedPath && !session) {
//     const loginUrl = new URL('/login', request.url);
//     loginUrl.searchParams.set('redirect', pathname);
//     return NextResponse.redirect(loginUrl);
//   }

//   // Role-based access control
//   if (session) {
//     try {
//       const sessionData = JSON.parse(session.value);
      
//       if (pathname.startsWith('/admin') && sessionData.role !== 'admin') {
//         return NextResponse.redirect(new URL('/', request.url));
//       }
      
//       if (pathname.startsWith('/doctor') && sessionData.role !== 'doctor') {
//         return NextResponse.redirect(new URL('/', request.url));
//       }
      
//       if (pathname.startsWith('/patient') && sessionData.role !== 'patient') {
//         return NextResponse.redirect(new URL('/', request.url));
//       }
//     } catch (error) {
//       return NextResponse.redirect(new URL('/login', request.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     '/patient/:path*',
//     '/doctor/:path*',
//     '/admin/:path*',
//     '/consultation/:path*',
//   ],
// };

// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get('session');

  // Public paths - no auth needed
  const publicPaths = [
    '/', 
    '/login', 
    '/register', 
    '/forgot-password',
    '/_next',
    '/api/auth',
    '/favicon.ico',
    '/hero-doctor.svg',
  ];

  if (publicPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Protected paths
  const protectedPaths = ['/patient', '/doctor', '/admin', '/consultation'];
  const isProtectedPath = protectedPaths.some(path => pathname.startsWith(path));

  if (isProtectedPath) {
    // No session - redirect to login
    if (!sessionCookie) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Parse session
    try {
      const sessionData = JSON.parse(decodeURIComponent(sessionCookie.value));
      const userRole = sessionData.role;

      // Role-based access control
      if (pathname.startsWith('/admin') && userRole !== 'admin') {
        return NextResponse.redirect(new URL(`/${userRole}/dashboard`, request.url));
      }

      if (pathname.startsWith('/doctor') && userRole !== 'doctor') {
        return NextResponse.redirect(new URL(`/${userRole}/dashboard`, request.url));
      }

      if (pathname.startsWith('/patient') && userRole !== 'patient') {
        return NextResponse.redirect(new URL(`/${userRole}/dashboard`, request.url));
      }

      // Consultation - both doctor and patient can access
      if (pathname.startsWith('/consultation')) {
        if (userRole !== 'doctor' && userRole !== 'patient') {
          return NextResponse.redirect(new URL(`/${userRole}/dashboard`, request.url));
        }
      }
    } catch (error) {
      // Invalid session
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public|api).*)',
  ],
};
// src/app/doctor/layout.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DoctorSidebar } from '@/components/dashboard/DoctorSideBar';
import { DoctorHeader } from '@/components/dashboard/DoctorHeader';
import { useProfile } from '@/hooks/useProfile';
import { Loader2 } from 'lucide-react';

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { profile, loading } = useProfile();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!profile) {
        // Not logged in
        router.push('/login?redirect=/doctor/dashboard');
      } else if (profile.role !== 'doctor') {
        // Wrong role
        router.push(`/${profile.role}/dashboard`);
      } else {
        setIsAuthorized(true);
      }
    }
  }, [profile, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DoctorHeader />
      <div className="flex">
        <DoctorSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          {children}
        </main>
      </div>
    </div>
  );
}
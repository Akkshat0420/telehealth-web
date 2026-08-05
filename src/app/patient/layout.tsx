// src/app/(patient)/layout.tsx

import React from 'react';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { PatientSidebar } from '@/components/dashboard/PatientSideBar';
import { PatientHeader } from '@/components/dashboard/PatientHeader';

export const metadata: Metadata = {
  title: 'Patient Dashboard - TeleHealth Pro',
  description: 'Manage your healthcare with TeleHealth Pro',
};

export default async function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');

  if (!session) {
    redirect('/login?redirect=/patient/dashboard');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PatientHeader />
      <div className="flex">
        <PatientSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          {children}
        </main>
      </div>
    </div>
  );
}
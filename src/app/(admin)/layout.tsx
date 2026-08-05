// src/app/(admin)/layout.tsx

import React from 'react';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { AdminSidebar } from '@/components/dashboard/AdminSideBar';
import { AdminHeader } from '@/components/dashboard/AdminHeader';

export const metadata: Metadata = {
  title: 'Admin Dashboard - TeleHealth Pro',
  description: 'Manage your TeleHealth Pro platform',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');

  if (!session) {
    redirect('/login?redirect=/admin/dashboard');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          {children}
        </main>
      </div>
    </div>
  );
}
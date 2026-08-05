// src/app/(auth)/layout.tsx

import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Authentication - TeleHealth Pro',
  description: 'Login or register to TeleHealth Pro platform',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.14),_transparent_30%),linear-gradient(135deg,_#f8fbff_0%,_#eff6ff_45%,_#ffffff_100%)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-900 to-cyan-700 p-10 text-white lg:flex">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent_35%)]" />
            <div className="relative z-10">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <span className="text-xl font-semibold tracking-tight">TeleHealth Pro</span>
              </Link>
            </div>

            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-blue-50">
                Trusted care, delivered beautifully
              </div>
              <div className="space-y-3">
                <h2 className="text-3xl font-semibold leading-tight">
                  Connect with clinicians and access care on your schedule.
                </h2>
                <p className="max-w-md text-sm leading-6 text-blue-100/90">
                  Secure virtual visits, reminders, prescriptions, and follow-ups in one calm, modern experience.
                </p>
              </div>
            </div>

            <div className="relative z-10 grid gap-3 text-sm text-blue-50/90 sm:grid-cols-2">
              {['Secure video visits', 'Instant prescriptions', '24/7 support', 'HIPAA-grade privacy'].map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center p-5 sm:p-8 lg:p-10">
            <div className="w-full max-w-[480px]">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
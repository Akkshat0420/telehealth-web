// src/app/(landing)/layout.tsx

import React from 'react';
import { Metadata } from 'next';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

export const metadata: Metadata = {
  title: {
    default: 'TeleHealth Pro - Online Doctor Consultation & Healthcare Services',
    template: '%s | TeleHealth Pro',
  },
  description: 'Connect with top doctors instantly through secure video consultations. Book appointments, get prescriptions, and access quality healthcare from anywhere.',
  keywords: [
    'telehealth',
    'online doctor consultation',
    'video consultation',
    'healthcare',
    'medical appointment',
    'doctor online',
    'telemedicine',
    'virtual healthcare',
    'prescription online',
    'health platform',
  ],
  authors: [{ name: 'TeleHealth Pro' }],
  creator: 'TeleHealth Pro',
  publisher: 'TeleHealth Pro',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://telehealthpro.com',
    siteName: 'TeleHealth Pro',
    title: 'TeleHealth Pro - Online Doctor Consultation',
    description: 'Connect with top doctors instantly through secure video consultations.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TeleHealth Pro',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TeleHealth Pro - Online Doctor Consultation',
    description: 'Connect with top doctors instantly through secure video consultations.',
    images: ['/twitter-image.jpg'],
    creator: '@telehealthpro',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
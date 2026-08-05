// src/app/(landing)/page.tsx

import React from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { TrustedBy } from '@/components/landing/TrustedBy';
import { Specializations } from '@/components/landing/Specializations';
import { Features } from '@/components/landing/Features';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Stats } from '@/components/landing/Stats';
import { Testimonials } from '@/components/landing/Testimonials';
import { Doctors } from '@/components/landing/Doctors';
import { Pricing } from '@/components/landing/Pricing';
import { FAQ } from '@/components/landing/FAQ';
import { CTASection } from '@/components/landing/CTASection';
import { ContactSection } from '@/components/landing/ContactsSection';
import { AppDownload } from '@/components/landing/AppDownload';
import { BlogSection } from '@/components/landing/BlogSection';
import { Partners } from '@/components/landing/Partners';
import { Newsletter } from '@/components/landing/Newsletter';

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <TrustedBy />
      <Specializations />
      <Features />
      <HowItWorks />
      <Stats />
      <Doctors />
      <Testimonials />
      <Pricing />
      <AppDownload />
      <FAQ />
      <Partners />
      <BlogSection />
      <CTASection />
      <ContactSection />
      <Newsletter />
    </div>
  );
}
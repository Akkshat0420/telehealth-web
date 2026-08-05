// src/app/page.tsx

import React from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { TrustedBy } from '@/components/landing/TrustedBy';
import { Specializations } from '@/components/landing/Specializations';
import { Features } from '@/components/landing/Features';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Stats } from '@/components/landing/Stats';
import { Doctors } from '@/components/landing/Doctors';
import { Testimonials } from '@/components/landing/Testimonials';
import { Pricing } from '@/components/landing/Pricing';
import { FAQ } from '@/components/landing/FAQ';
import { CTASection } from '@/components/landing/CTASection';
import { ContactSection } from '@/components/landing/ContactsSection';
import { AppDownload } from '@/components/landing/AppDownload';
import { BlogSection } from '@/components/landing/BlogSection';
import { Partners } from '@/components/landing/Partners';
import { Newsletter } from '@/components/landing/Newsletter';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { FloatingActionButton } from '@/components/landing/FloatingActionButton';
import { ScrollToTop } from '@/components/landing/ScrollToTop';
import { ChatWidget } from '@/components/landing/ChatWidget';

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      {/* Fixed Navigation */}
      <Navbar />
      
      {/* Hero Section with Animated Background */}
      <HeroSection />
      
      {/* Trusted By Section */}
      <TrustedBy />
      
      {/* Medical Specializations Grid */}
      <Specializations />
      
      {/* Features Showcase */}
      <Features />
      
      {/* How It Works - Step by Step */}
      <HowItWorks />
      
      {/* Platform Statistics */}
      <Stats />
      
      {/* Featured Doctors */}
      <Doctors />
      
      {/* Patient Testimonials */}
      <Testimonials />
      
      {/* Pricing Plans */}
      <Pricing />
      
      {/* Mobile App Download */}
      <AppDownload />
      
      {/* Frequently Asked Questions */}
      <FAQ />
      
      {/* Partners & Integrations */}
      <Partners />
      
      {/* Latest Blog Posts */}
      <BlogSection />
      
      {/* Call to Action */}
      <CTASection />
      
      {/* Contact Section */}
      <ContactSection />
      
      {/* Newsletter Subscription */}
      <Newsletter />
      
      {/* Footer */}
      <Footer />
      
      {/* Floating UI Elements */}
      <FloatingActionButton />
      <ScrollToTop />
      <ChatWidget />
    </main>
  );
}
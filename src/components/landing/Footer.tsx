// src/components/landing/Footer.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ChevronRight,
  
  Sparkles,
  Shield,
  Award,
  Globe,
  Star,
  Send,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';
import {  FaFacebook,  FaTwitter,  FaInstagram,  FaLinkedin,  FaYoutube,  FaGithub  } from 'react-icons/fa';
const footerLinks = {
  product: {
    title: 'Product',
    links: [
      { name: 'Features', href: '/features' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'For Patients', href: '/patient/dashboard' },
      { name: 'For Doctors', href: '/doctor/dashboard' },
      { name: 'Integrations', href: '/integrations' },
      { name: 'API Documentation', href: '/docs/api' },
      { name: 'Release Notes', href: '/releases' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers', badge: 'Hiring' },
      { name: 'Blog', href: '/blog' },
      { name: 'Press Kit', href: '/press' },
      { name: 'Contact', href: '/contact' },
      { name: 'Partners', href: '/partners' },
    ],
  },
  resources: {
    title: 'Resources',
    links: [
      { name: 'Help Center', href: '/help' },
      { name: 'Community', href: '/community' },
      { name: 'Webinars', href: '/webinars' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'Medical Library', href: '/library' },
      { name: 'FAQ', href: '/faq' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'HIPAA Compliance', href: '/hipaa' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Accessibility', href: '/accessibility' },
      { name: 'Sitemap', href: '/sitemap' },
    ],
  },
};

const specialties = [
  'Cardiology',
  'Dermatology',
  'Neurology',
  'Pediatrics',
  'Psychiatry',
  'Orthopedics',
  'General Medicine',
  'Gynecology',
];

const socialLinks = [
  { icon: FaFacebook, href: '#', label: 'Facebook', hoverColor: 'hover:text-blue-600' },
  { icon: FaTwitter, href: '#', label: 'Twitter', hoverColor: 'hover:text-blue-400' },
  { icon: FaInstagram, href: '#', label: 'Instagram', hoverColor: 'hover:text-pink-500' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn', hoverColor: 'hover:text-blue-700' },
  { icon: FaYoutube, href: '#', label: 'YouTube', hoverColor: 'hover:text-red-600' },
  { icon: FaGithub, href: '#', label: 'GitHub', hoverColor: 'hover:text-gray-900' },
];

export function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) return;

    try {
      setIsSubscribing(true);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: 'Successfully subscribed!',
        description: 'Thank you for subscribing to our newsletter.',
      });

      setEmail('');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to subscribe. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Top Section */}
      <div className="container mx-auto px-4 py-16">
        {/* Newsletter & CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Stay Updated with TeleHealth Pro
              </h3>
              <p className="text-blue-100 text-lg">
                Get the latest health tips, platform updates, and exclusive offers delivered to your inbox.
              </p>
              <div className="flex items-center space-x-2 mt-4">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="text-blue-100 text-sm">No spam, unsubscribe anytime</span>
              </div>
            </div>
            <div>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 h-12"
                />
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-white text-blue-600 hover:bg-gray-100 h-12 px-6"
                >
                  {isSubscribing ? (
                    'Subscribing...'
                  ) : (
                    <>
                      Subscribe
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
              <p className="text-blue-200 text-sm mt-3">
                Join 50,000+ healthcare professionals and patients
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">TeleHealth</span>
                <span className="text-sm text-blue-400 ml-1">Pro</span>
              </div>
            </Link>
            
            <p className="text-gray-400 text-sm mb-6 leading-relaxed max-w-sm">
              Revolutionizing healthcare delivery through secure, accessible, 
              and convenient telemedicine solutions. Connecting patients with 
              top doctors worldwide.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a
                href="tel:+15551234567"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </a>
              <a
                href="mailto:support@telehealthpro.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                <span>support@telehealthpro.com</span>
              </a>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA 94105</span>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-green-600/20 text-green-400 border-green-600/30">
                <Shield className="h-3 w-3 mr-1" />
                HIPAA Compliant
              </Badge>
              <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/30">
                <Award className="h-3 w-3 mr-1" />
                ISO 27001
              </Badge>
              <Badge className="bg-purple-600/20 text-purple-400 border-purple-600/30">
                <Star className="h-3 w-3 mr-1" />
                Top Rated
              </Badge>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm flex items-center space-x-2 group"
                    >
                      <span>{link.name}</span>
                      {link && (
                        <Badge className="bg-blue-600/20 text-blue-400 text-xs border-0">
                          
                        </Badge>
                      )}
                      <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Specialties Cloud */}
        <div className="mb-12 pb-12 border-b border-gray-800">
          <h4 className="text-white font-semibold mb-4">Popular Specialties</h4>
          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <Link
                key={specialty}
                href={`/patient/doctors?specialization=${specialty.toLowerCase()}`}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full text-sm text-gray-400 hover:text-white transition-colors"
              >
                {specialty}
              </Link>
            ))}
            <Link
              href="/patient/doctors"
              className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 rounded-full text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              View All →
            </Link>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'p-2 rounded-lg bg-gray-800 text-gray-400 transition-all duration-300 hover:scale-110 hover:bg-gray-700',
                  social.hoverColor
                )}
                title={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <Globe className="h-4 w-4 mr-2" />
              English (US)
            </Button>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} TeleHealth Pro. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
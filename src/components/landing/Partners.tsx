// src/components/landing/Partners.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Building2,
  Hospital,
  Stethoscope,
  Activity,
  Shield,
  Award,
  Star,
  Heart,
  ArrowRight,
  ChevronRight,
  Globe,
  Handshake,
  Zap,
  Users,
  TrendingUp,
  Mail,
  Phone,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface Partner {
  id: string;
  name: string;
  logo?: string;
  type: 'hospital' | 'clinic' | 'insurance' | 'pharmacy' | 'technology' | 'education';
  description: string;
  website: string;
  partnership: string;
  since: string;
  featured?: boolean;
}

const partnerCategories = [
  { id: 'all', name: 'All Partners', icon: Handshake },
  { id: 'hospital', name: 'Hospitals', icon: Hospital },
  { id: 'insurance', name: 'Insurance', icon: Shield },
  { id: 'pharmacy', name: 'Pharmacies', icon: Activity },
  { id: 'technology', name: 'Technology', icon: Zap },
];

const partners: Partner[] = [
  {
    id: '1',
    name: 'Mayo Clinic',
    type: 'hospital',
    description: 'World-renowned medical center partnering with us for telemedicine services.',
    website: 'https://mayoclinic.org',
    partnership: 'Strategic Healthcare Partner',
    since: '2020',
    featured: true,
  },
  {
    id: '2',
    name: 'Cleveland Clinic',
    type: 'hospital',
    description: 'Leading academic medical center providing specialized consultations.',
    website: 'https://clevelandclinic.org',
    partnership: 'Clinical Partner',
    since: '2021',
  },
  {
    id: '3',
    name: 'UnitedHealth Group',
    type: 'insurance',
    description: 'Major health insurance provider offering telehealth coverage.',
    website: 'https://unitedhealthgroup.com',
    partnership: 'Insurance Partner',
    since: '2019',
    featured: true,
  },
  {
    id: '4',
    name: 'CVS Health',
    type: 'pharmacy',
    description: 'Largest pharmacy chain providing prescription fulfillment.',
    website: 'https://cvshealth.com',
    partnership: 'Pharmacy Partner',
    since: '2020',
  },
  {
    id: '5',
    name: 'Microsoft Health',
    type: 'technology',
    description: 'Cloud infrastructure and AI solutions for healthcare.',
    website: 'https://microsoft.com/health',
    partnership: 'Technology Partner',
    since: '2021',
    featured: true,
  },
  {
    id: '6',
    name: 'Kaiser Permanente',
    type: 'insurance',
    description: 'Integrated managed care consortium providing telehealth options.',
    website: 'https://kaiserpermanente.org',
    partnership: 'Insurance Partner',
    since: '2020',
  },
  {
    id: '7',
    name: 'Walgreens',
    type: 'pharmacy',
    description: 'National pharmacy chain with prescription delivery services.',
    website: 'https://walgreens.com',
    partnership: 'Pharmacy Partner',
    since: '2021',
  },
  {
    id: '8',
    name: 'Google Health',
    type: 'technology',
    description: 'AI and machine learning solutions for healthcare analytics.',
    website: 'https://health.google',
    partnership: 'Technology Partner',
    since: '2022',
  },
  {
    id: '9',
    name: 'Johns Hopkins Medicine',
    type: 'hospital',
    description: 'Premier academic medical center for specialized care.',
    website: 'https://hopkinsmedicine.org',
    partnership: 'Academic Partner',
    since: '2020',
    featured: true,
  },
  {
    id: '10',
    name: 'Aetna',
    type: 'insurance',
    description: 'Health insurance provider with comprehensive telehealth coverage.',
    website: 'https://aetna.com',
    partnership: 'Insurance Partner',
    since: '2021',
  },
  {
    id: '11',
    name: 'Stanford Health Care',
    type: 'hospital',
    description: 'Leading academic health system for innovative care.',
    website: 'https://stanfordhealthcare.org',
    partnership: 'Research Partner',
    since: '2022',
  },
  {
    id: '12',
    name: 'Apple Health',
    type: 'technology',
    description: 'Health technology integration and wearable device connectivity.',
    website: 'https://apple.com/health',
    partnership: 'Technology Partner',
    since: '2022',
    featured: true,
  },
];

const benefits = [
  {
    icon: Users,
    title: 'Expand Reach',
    description: 'Access millions of patients worldwide',
  },
  {
    icon: TrendingUp,
    title: 'Grow Revenue',
    description: 'New revenue streams through telehealth',
  },
  {
    icon: Shield,
    title: 'Reduce Risk',
    description: 'HIPAA-compliant secure platform',
  },
  {
    icon: Zap,
    title: 'Quick Integration',
    description: 'Seamless API integration in days',
  },
];

export function Partners() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);

  const filteredPartners =
    activeCategory === 'all'
      ? partners
      : partners.filter((partner) => partner.type === activeCategory);

  const featuredPartners = partners.filter((partner) => partner.featured);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="bg-blue-100 text-blue-700 mb-4">
            <Handshake className="h-4 w-4 mr-2" />
            Our Partners
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Industry
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Leaders
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            We partner with the world's leading healthcare organizations, 
            technology companies, and insurance providers.
          </p>
        </motion.div>

        {/* Featured Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900 flex items-center">
              <Star className="h-6 w-6 text-yellow-500 mr-2" />
              Featured Partners
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPartners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                onMouseEnter={() => setHoveredPartner(partner.id)}
                onMouseLeave={() => setHoveredPartner(null)}
              >
                <Card
                  className={cn(
                    'h-full transition-all duration-300 border-2',
                    hoveredPartner === partner.id
                      ? 'border-blue-300 shadow-xl scale-105'
                      : 'border-gray-100'
                  )}
                >
                  <CardContent className="p-6">
                    {/* Logo */}
                    <div className="h-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl mb-4 flex items-center justify-center">
                      {partner.logo ? (
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="h-12 w-auto"
                        />
                      ) : (
                        <Building2 className="h-10 w-10 text-gray-400" />
                      )}
                    </div>

                    {/* Info */}
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {partner.name}
                    </h3>
                    <Badge
                      className={cn(
                        'mb-3',
                        partner.type === 'hospital' && 'bg-blue-100 text-blue-700',
                        partner.type === 'insurance' && 'bg-green-100 text-green-700',
                        partner.type === 'pharmacy' && 'bg-purple-100 text-purple-700',
                        partner.type === 'technology' && 'bg-orange-100 text-orange-700'
                      )}
                    >
                      {partner.type.charAt(0).toUpperCase() + partner.type.slice(1)}
                    </Badge>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {partner.description}
                    </p>

                    {/* Partnership Details */}
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Partnership:</span>
                        <span className="font-medium text-gray-900">
                          {partner.partnership}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm mt-1">
                        <span className="text-gray-600">Since:</span>
                        <span className="font-medium text-gray-900">
                          {partner.since}
                        </span>
                      </div>
                    </div>

                    {/* Website Link */}
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <Globe className="h-4 w-4 mr-1" />
                      Visit Website
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {partnerCategories.map((category) => (
            <Badge
              key={category.id}
              className={cn(
                'cursor-pointer transition-all px-4 py-2 text-sm flex items-center space-x-2',
                activeCategory === category.id
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border'
              )}
              onClick={() => setActiveCategory(category.id)}
            >
              <category.icon className="h-4 w-4" />
              <span>{category.name}</span>
            </Badge>
          ))}
        </motion.div>

        {/* All Partners Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filteredPartners.map((partner, index) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl border p-4 hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="h-16 bg-gray-50 rounded-lg mb-3 flex items-center justify-center">
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-8 w-auto"
                  />
                ) : (
                  <Building2 className="h-8 w-8 text-gray-400" />
                )}
              </div>
              <h4 className="font-semibold text-sm text-gray-900">
                {partner.name}
              </h4>
              <p className="text-xs text-gray-500 mt-1">{partner.type}</p>
              <p className="text-xs text-gray-400 mt-1">Since {partner.since}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Become a Partner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left */}
              <div className="text-white">
                <Handshake className="h-12 w-12 mb-4 text-white/80" />
                <h3 className="text-3xl font-bold mb-4">
                  Become a Partner
                </h3>
                <p className="text-blue-100 mb-6">
                  Join our network of healthcare organizations, technology companies, 
                  and service providers. Together, we can transform healthcare delivery.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="flex items-start space-x-2"
                    >
                      <benefit.icon className="h-5 w-5 text-blue-200 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm">{benefit.title}</p>
                        <p className="text-xs text-blue-200">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="bg-white text-blue-600 hover:bg-gray-100">
                    Partner With Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="text-white border-white/30 hover:bg-white/10"
                  >
                    Learn More
                  </Button>
                </div>
              </div>

              {/* Right - Contact Info */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h4 className="text-xl font-bold text-white mb-6">
                  Get in Touch
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-white/80">
                    <Mail className="h-5 w-5" />
                    <span className="text-sm">partnerships@telehealthpro.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/80">
                    <Phone className="h-5 w-5" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/80">
                    <Globe className="h-5 w-5" />
                    <span className="text-sm">partners.telehealthpro.com</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/20">
                  <h5 className="font-semibold text-white mb-3">
                    Current Partners
                  </h5>
                  <div className="flex items-center space-x-2">
                    {[
                      { value: '500+', label: 'Partners' },
                      { value: '50+', label: 'Countries' },
                      { value: '10M+', label: 'Patients' },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="flex-1 text-center bg-white/10 rounded-lg p-3"
                      >
                        <div className="text-lg font-bold text-white">
                          {stat.value}
                        </div>
                        <div className="text-xs text-blue-200">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
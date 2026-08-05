// src/components/landing/HowItWorks.tsx
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Calendar,
  Video,
  FileText,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Find a Doctor',
    description: 'Browse through our network of verified doctors and specialists. Filter by specialty, language, rating, and availability.',
    details: [
      '10,000+ verified doctors',
      'Filter by specialization',
      'Read patient reviews',
      'Check availability',
    ],
    color: 'from-blue-500 to-blue-600',
  },
  {
    step: '02',
    icon: Calendar,
    title: 'Book Appointment',
    description: 'Select a convenient date and time slot. Choose between video or audio consultation based on your preference.',
    details: [
      'Instant booking',
      'Flexible scheduling',
      'Reminders via SMS/Email',
      'Easy rescheduling',
    ],
    color: 'from-green-500 to-green-600',
  },
  {
    step: '03',
    icon: Video,
    title: 'Consult Online',
    description: 'Join the secure video consultation room at your scheduled time. Discuss your health concerns with the doctor.',
    details: [
      'HD video quality',
      'Screen sharing',
      'Chat with doctor',
      'Upload documents',
    ],
    color: 'from-purple-500 to-purple-600',
  },
  {
    step: '04',
    icon: FileText,
    title: 'Get Prescription',
    description: 'Receive digital prescriptions and medical notes after the consultation. Access them anytime from your dashboard.',
    details: [
      'Digital prescription',
      'Download as PDF',
      'Medical records',
      'Follow-up care',
    ],
    color: 'from-orange-500 to-orange-600',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="bg-green-100 text-green-700 mb-4">
            Simple Process
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How it
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Works
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Getting quality healthcare has never been easier. Follow these simple steps 
            to connect with a doctor in minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-orange-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {/* Step Card */}
                <div className="bg-white rounded-2xl border-2 hover:border-blue-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 h-full">
                  {/* Step Number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-bold text-gray-400">
                      {step.step}
                    </span>
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Details List */}
                  <ul className="space-y-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-center space-x-2 text-sm text-gray-700">
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow (between steps) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <div className="h-8 w-8 bg-white rounded-full border-2 border-blue-200 flex items-center justify-center">
                      <ArrowRight className="h-4 w-4 text-blue-500" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/register">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
              Start Your First Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="text-sm text-gray-500 mt-3">
            No credit card required • Free registration
          </p>
        </motion.div>
      </div>
    </section>
  );
}
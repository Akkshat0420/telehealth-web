// src/components/landing/Features.tsx
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Video,
  FileText,
  Shield,
  Clock,
  Smartphone,
  Users,
  Heart,
  Zap,
  Lock,
  Cloud,
  MessageSquare,
  Activity,
  Star,
} from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Video,
    title: 'HD Video Consultations',
    description: 'Crystal clear video calls with your doctor. Share screens, discuss reports, and get personalized care.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    icon: FileText,
    title: 'Digital Prescriptions',
    description: 'Receive prescriptions instantly after consultation. Download, print, or share with your pharmacy.',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    textColor: 'text-green-600',
  },
  {
    icon: Shield,
    title: 'HIPAA Compliant',
    description: 'Your health data is protected with enterprise-grade security and encryption. 100% confidential.',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Access healthcare anytime, anywhere. Emergency consultations available round the clock.',
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600',
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description: 'Access TeleHealth Pro on any device. Seamless experience across desktop, tablet, and mobile.',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-600',
  },
  {
    icon: Heart,
    title: 'Personalized Care',
    description: 'Get treatment plans tailored to your health needs. AI-powered health insights and recommendations.',
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50',
    textColor: 'text-red-600',
  },
  {
    icon: Cloud,
    title: 'Medical Records',
    description: 'Store and access all your medical records, reports, and prescriptions in one secure place.',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
    textColor: 'text-indigo-600',
  },
  {
    icon: MessageSquare,
    title: 'Chat with Doctors',
    description: 'Secure messaging with your healthcare providers. Share images, documents, and get quick responses.',
    color: 'from-teal-500 to-teal-600',
    bgColor: 'bg-teal-50',
    textColor: 'text-teal-600',
  },
];

export function Features() {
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
            Features
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything you need for
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}better healthcare
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Experience healthcare reimagined with our comprehensive suite of features 
            designed for both patients and doctors.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 h-full">
                <CardHeader>
                  <div className={`h-14 w-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`h-7 w-7 ${feature.textColor}`} />
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-50 rounded-full px-6 py-3">
            <Zap className="h-5 w-5 text-blue-600" />
            <span className="text-blue-700 font-medium">
              New: AI-powered health insights now available!
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
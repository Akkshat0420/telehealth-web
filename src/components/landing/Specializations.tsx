// src/components/landing/Specializations.tsx
'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Heart,
  Brain,
  Eye,
  Baby,
  Stethoscope,
  Bone,
  Activity,
  Shield,
  Smile,
  Flower2,
  Pill,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const specializations = [
  {
    icon: Heart,
    name: 'Cardiology',
    description: 'Heart and cardiovascular',
    doctors: '250+ Doctors',
    color: 'from-red-500 to-pink-500',
    bgColor: 'bg-red-50',
    href: '/patient/doctors?specialization=cardiology',
  },
  {
    icon: Brain,
    name: 'Neurology',
    description: 'Brain and nervous system',
    doctors: '180+ Doctors',
    color: 'from-purple-500 to-indigo-500',
    bgColor: 'bg-purple-50',
    href: '/patient/doctors?specialization=neurology',
  },
  {
    icon: Eye,
    name: 'Ophthalmology',
    description: 'Eye care and vision',
    doctors: '120+ Doctors',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    href: '/patient/doctors?specialization=ophthalmology',
  },
  {
    icon: Baby,
    name: 'Pediatrics',
    description: 'Child healthcare',
    doctors: '200+ Doctors',
    color: 'from-green-500 to-teal-500',
    bgColor: 'bg-green-50',
    href: '/patient/doctors?specialization=pediatrics',
  },
  {
    icon: Stethoscope,
    name: 'General Medicine',
    description: 'Primary healthcare',
    doctors: '500+ Doctors',
    color: 'from-orange-500 to-yellow-500',
    bgColor: 'bg-orange-50',
    href: '/patient/doctors?specialization=general',
  },
  {
    icon: Bone,
    name: 'Orthopedics',
    description: 'Bones and joints',
    doctors: '160+ Doctors',
    color: 'from-gray-500 to-slate-500',
    bgColor: 'bg-gray-50',
    href: '/patient/doctors?specialization=orthopedics',
  },
  {
    icon: Activity,
    name: 'Dermatology',
    description: 'Skin, hair and nails',
    doctors: '190+ Doctors',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    href: '/patient/doctors?specialization=dermatology',
  },
  {
    icon: Shield,
    name: 'Psychiatry',
    description: 'Mental health and wellness',
    doctors: '140+ Doctors',
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'bg-indigo-50',
    href: '/patient/doctors?specialization=psychiatry',
  },
  {
    icon: Smile,
    name: 'Dentistry',
    description: 'Dental care and oral health',
    doctors: '170+ Doctors',
    color: 'from-teal-500 to-green-500',
    bgColor: 'bg-teal-50',
    href: '/patient/doctors?specialization=dentistry',
  },
  {
    icon: Flower2,
    name: 'Gynecology',
    description: "Women's health",
    doctors: '210+ Doctors',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-50',
    href: '/patient/doctors?specialization=gynecology',
  },
  {
    icon: Pill,
    name: 'ENT',
    description: 'Ear, nose and throat',
    doctors: '130+ Doctors',
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-50',
    href: '/patient/doctors?specialization=ent',
  },
  {
    icon: Users,
    name: 'Nutrition',
    description: 'Diet and nutrition planning',
    doctors: '90+ Doctors',
    color: 'from-lime-500 to-green-500',
    bgColor: 'bg-lime-50',
    href: '/patient/doctors?specialization=nutrition',
  },
];

export function Specializations() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="bg-purple-100 text-purple-700 mb-4">
            Specializations
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find the right
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Specialist
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Connect with expert doctors across 30+ medical specialties. 
            All our doctors are verified and licensed professionals.
          </p>
        </motion.div>

        {/* Specializations Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {specializations.map((spec, index) => (
            <motion.div
              key={spec.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link href={spec.href}>
                <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-blue-200 h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${spec.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <spec.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {spec.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {spec.description}
                        </p>
                        <p className="text-xs text-blue-600 font-medium mt-2">
                          {spec.doctors}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link href="/patient/doctors">
            <Badge className="bg-white border-2 border-blue-200 text-blue-600 px-6 py-3 text-sm font-medium hover:bg-blue-50 transition-colors cursor-pointer">
              View All Specializations →
            </Badge>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
// src/components/landing/TrustedBy.tsx
'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';
import {
  Star,
  Award,
  Shield,
  Heart,
  Building2,
  Hospital,
  Stethoscope,
  Activity,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Partner {
  name: string;
  logo?: string;
  type: 'hospital' | 'clinic' | 'insurance' | 'pharmacy' | 'tech';
}

interface Rating {
  platform: string;
  rating: number;
  reviews: number;
  logo?: string;
  color: string;
}

const partners: Partner[] = [
  { name: 'Mayo Clinic', type: 'hospital' },
  { name: 'Cleveland Clinic', type: 'hospital' },
  { name: 'Johns Hopkins', type: 'hospital' },
  { name: 'Kaiser Permanente', type: 'insurance' },
  { name: 'UnitedHealth', type: 'insurance' },
  { name: 'CVS Health', type: 'pharmacy' },
  { name: 'Walgreens', type: 'pharmacy' },
  { name: 'Microsoft Health', type: 'tech' },
  { name: 'Google Health', type: 'tech' },
  { name: 'Apple Health', type: 'tech' },
  { name: 'Stanford Health', type: 'hospital' },
  { name: 'Mount Sinai', type: 'hospital' },
];

const ratings: Rating[] = [
  {
    platform: 'Google Reviews',
    rating: 4.9,
    reviews: 12500,
    color: 'text-yellow-500',
  },
  {
    platform: 'Trustpilot',
    rating: 4.8,
    reviews: 8300,
    color: 'text-green-500',
  },
  {
    platform: 'G2',
    rating: 4.7,
    reviews: 5600,
    color: 'text-orange-500',
  },
  {
    platform: 'Capterra',
    rating: 4.8,
    reviews: 4200,
    color: 'text-blue-500',
  },
];

const achievements = [
  {
    icon: Award,
    title: 'Best Telehealth Platform 2024',
    organization: 'Healthcare Tech Awards',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'HIPAA Compliance Certified',
    organization: 'HHS Certified',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Star,
    title: 'Top Rated Medical App',
    organization: 'App Store & Play Store',
    color: 'from-blue-500 to-purple-500',
  },
  {
    icon: Heart,
    title: 'Patient Choice Award',
    organization: 'Healthgrades',
    color: 'from-red-500 to-pink-500',
  },
];

export function TrustedBy() {
  return (
    <section className="py-16 bg-white border-y">
      <div className="container mx-auto px-4">
        {/* Trusted By Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-blue-100 text-blue-700 mb-4">
            Trusted Worldwide
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Trusted by Leading Healthcare Organizations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join thousands of healthcare providers, hospitals, and insurance companies 
            who trust TeleHealth Pro for their telemedicine needs.
          </p>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition-all duration-300"
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 w-auto opacity-60 hover:opacity-100 transition-opacity"
                />
              ) : (
                <div className="text-center">
                  <Building2 className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                  <span className="text-sm font-semibold text-gray-600">
                    {partner.name}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Ratings & Achievements */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Ratings */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              What Our Users Say
            </h3>
            <div className="space-y-4">
              {ratings.map((rating) => (
                <div
                  key={rating.platform}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      {rating.platform}
                    </p>
                    <p className="text-sm text-gray-600">
                      {rating.reviews.toLocaleString()}+ reviews
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'h-5 w-5',
                            i < Math.floor(rating.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-2xl font-bold text-gray-900">
                      {rating.rating}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Awards & Recognition
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border hover:shadow-lg transition-all duration-300"
                >
                  <div
                    className={cn(
                      'h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-3',
                      achievement.color
                    )}
                  >
                    <achievement.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-1">
                    {achievement.title}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {achievement.organization}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '99.9%', label: 'Uptime', icon: Activity },
            { value: '50M+', label: 'Consultations', icon: Stethoscope },
            { value: '150+', label: 'Countries', icon: Building2 },
            { value: '15K+', label: 'Doctors', icon: Hospital },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="h-8 w-8 mx-auto mb-3 text-blue-600" />
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
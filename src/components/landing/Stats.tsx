// src/components/landing/Stats.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Users,
  Stethoscope,
  Video,
  Globe,
  Shield,
  Award,
  Clock,
  Heart,
  Star,
  TrendingUp,
  Building2,
  Activity,
} from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Stat {
  icon: any;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description: string;
  color: string;
  bgColor: string;
}

const stats: Stat[] = [
  {
    icon: Users,
    value: 1000000,
    suffix: '+',
    label: 'Active Patients',
    description: 'Trusted by over a million patients worldwide',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Stethoscope,
    value: 15000,
    suffix: '+',
    label: 'Verified Doctors',
    description: 'Expert doctors across all major specialties',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Video,
    value: 5000000,
    suffix: '+',
    label: 'Consultations',
    description: 'Successful video consultations completed',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Globe,
    value: 50,
    suffix: '+',
    label: 'Countries',
    description: 'Available in multiple languages worldwide',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    icon: Shield,
    value: 100,
    suffix: '%',
    label: 'Secure',
    description: 'HIPAA compliant and fully encrypted',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    icon: Clock,
    value: 24,
    suffix: '/7',
    label: 'Availability',
    description: 'Round-the-clock healthcare access',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    icon: Award,
    value: 98,
    suffix: '%',
    label: 'Satisfaction',
    description: 'Patient satisfaction rate',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
  },
  {
    icon: TrendingUp,
    value: 40,
    suffix: '%',
    label: 'Cost Savings',
    description: 'Average savings vs in-person visits',
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
  },
];

// Animated Counter Component
function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 2,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(value * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, value, duration]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <span ref={ref}>
      {prefix}
      {formatNumber(count)}
      {suffix}
    </span>
  );
}

// Individual Stat Card
function StatCard({ stat, index }: { stat: Stat; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Card className="group h-full border-2 hover:border-blue-200 transition-all duration-300 hover:shadow-xl">
        <CardContent className="p-6">
          {/* Icon */}
          <div
            className={cn(
              'h-14 w-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300',
              stat.bgColor
            )}
          >
            <stat.icon className={cn('h-7 w-7', stat.color)} />
          </div>

          {/* Value */}
          <div className="mb-2">
            <span className="text-3xl md:text-4xl font-bold text-gray-900">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
              />
            </span>
          </div>

          {/* Label */}
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {stat.label}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600">{stat.description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" />
      
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-50 rounded-full px-4 py-2 mb-4">
            <Activity className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">
              Platform Statistics
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Millions
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Our platform has revolutionized healthcare delivery, connecting patients 
            with doctors across the globe. Here's what we've achieved together.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Additional Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {/* Quality Card */}
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0">
            <CardContent className="p-8">
              <Star className="h-10 w-10 mb-4 text-yellow-400 fill-current" />
              <h3 className="text-xl font-bold mb-2">Top Quality Care</h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                All our doctors are board-certified and undergo rigorous verification 
                before joining our platform.
              </p>
            </CardContent>
          </Card>

          {/* Speed Card */}
          <Card className="bg-gradient-to-br from-green-600 to-green-700 text-white border-0">
            <CardContent className="p-8">
              <Clock className="h-10 w-10 mb-4 text-green-200" />
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-green-100 text-sm leading-relaxed">
                Average wait time of less than 5 minutes to connect with a doctor. 
                Emergency consultations prioritized.
              </p>
            </CardContent>
          </Card>

          {/* Global Card */}
          <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-white border-0">
            <CardContent className="p-8">
              <Globe className="h-10 w-10 mb-4 text-purple-200" />
              <h3 className="text-xl font-bold mb-2">Global Network</h3>
              <p className="text-purple-100 text-sm leading-relaxed">
                Access healthcare from anywhere in the world. Multi-language support 
                and international prescriptions available.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Trusted By Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-gray-500 mb-8 uppercase tracking-wider font-semibold">
            Trusted by leading healthcare organizations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-50">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
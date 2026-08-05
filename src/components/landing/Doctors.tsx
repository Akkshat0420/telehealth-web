// src/components/landing/Doctors.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Star,
  Clock,
  Video,
  MessageCircle,
  Award,
  Languages,
  MapPin,
  ChevronRight,
  Heart,
  ThumbsUp,
  GraduationCap,
  Calendar,
  DollarSign,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualifications: string[];
  experience: number;
  rating: number;
  totalReviews: number;
  totalPatients: number;
  consultationFee: number;
  languages: string[];
  location: string;
  about: string;
  availability: 'available' | 'busy' | 'offline';
  nextAvailable: string;
  image?: string;
  featured?: boolean;
  badges?: string[];
}

const featuredDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    qualifications: ['MD - Cardiology', 'FACC', 'FSCAI'],
    experience: 15,
    rating: 4.9,
    totalReviews: 234,
    totalPatients: 15000,
    consultationFee: 150,
    languages: ['English', 'Spanish', 'French'],
    location: 'New York, USA',
    about: 'Board-certified cardiologist with 15+ years of experience in treating complex cardiac conditions.',
    availability: 'available',
    nextAvailable: 'Today',
    featured: true,
    badges: ['Top Rated', 'Most Booked'],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Neurologist',
    qualifications: ['MD - Neurology', 'PhD - Neuroscience'],
    experience: 12,
    rating: 4.8,
    totalReviews: 189,
    totalPatients: 12000,
    consultationFee: 180,
    languages: ['English', 'Mandarin', 'Cantonese'],
    location: 'San Francisco, USA',
    about: 'Expert neurologist specializing in headache disorders and neurodegenerative diseases.',
    availability: 'available',
    nextAvailable: 'Today',
    badges: ['Research Expert'],
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrician',
    qualifications: ['MD - Pediatrics', 'FAAP'],
    experience: 10,
    rating: 4.9,
    totalReviews: 312,
    totalPatients: 20000,
    consultationFee: 120,
    languages: ['English', 'Spanish'],
    location: 'Miami, USA',
    about: 'Compassionate pediatrician dedicated to providing exceptional care for children of all ages.',
    availability: 'busy',
    nextAvailable: 'Tomorrow',
    featured: true,
    badges: ['Patient Favorite', 'Quick Response'],
  },
  {
    id: '4',
    name: 'Dr. James Anderson',
    specialization: 'Dermatologist',
    qualifications: ['MD - Dermatology', 'FAAD'],
    experience: 18,
    rating: 4.7,
    totalReviews: 156,
    totalPatients: 18000,
    consultationFee: 140,
    languages: ['English', 'German'],
    location: 'Chicago, USA',
    about: 'Experienced dermatologist skilled in both medical and cosmetic dermatology treatments.',
    availability: 'available',
    nextAvailable: 'Today',
    badges: ['Top Specialist'],
  },
  {
    id: '5',
    name: 'Dr. Aisha Patel',
    specialization: 'Gynecologist',
    qualifications: ['MD - OB/GYN', 'MRCOG'],
    experience: 14,
    rating: 4.8,
    totalReviews: 278,
    totalPatients: 16000,
    consultationFee: 130,
    languages: ['English', 'Hindi', 'Gujarati'],
    location: 'London, UK',
    about: 'Dedicated women\'s health specialist providing comprehensive gynecological care.',
    availability: 'available',
    nextAvailable: 'Today',
    featured: true,
    badges: ['Women\'s Health Expert'],
  },
  {
    id: '6',
    name: 'Dr. Robert Kim',
    specialization: 'Orthopedic Surgeon',
    qualifications: ['MD - Orthopedics', 'MS - Ortho'],
    experience: 20,
    rating: 4.9,
    totalReviews: 445,
    totalPatients: 25000,
    consultationFee: 200,
    languages: ['English', 'Korean', 'Japanese'],
    location: 'Seoul, South Korea',
    about: 'Renowned orthopedic surgeon specializing in sports injuries and joint replacements.',
    availability: 'available',
    nextAvailable: 'Today',
    badges: ['25K+ Patients', 'Expert Surgeon'],
  },
];

const specializations = [
  'All',
  'Cardiology',
  'Neurology',
  'Pediatrics',
  'Dermatology',
  'Gynecology',
  'Orthopedics',
];

export function Doctors() {
  const [activeSpecialization, setActiveSpecialization] = useState('All');
  const [hoveredDoctor, setHoveredDoctor] = useState<string | null>(null);
  const [favoriteDoctors, setFavoriteDoctors] = useState<string[]>([]);

  const filteredDoctors =
    activeSpecialization === 'All'
      ? featuredDoctors
      : featuredDoctors.filter(
          (doc) => doc.specialization === activeSpecialization
        );

  const toggleFavorite = (doctorId: string) => {
    setFavoriteDoctors((prev) =>
      prev.includes(doctorId)
        ? prev.filter((id) => id !== doctorId)
        : [...prev, doctorId]
    );
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'bg-green-500';
      case 'busy':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-gray-500';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'Available Now';
      case 'busy':
        return 'In Consultation';
      case 'offline':
        return 'Offline';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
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
            Our Doctors
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Expert Doctors
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            All our doctors are verified, licensed, and highly experienced. 
            They're here to provide you with the best possible care.
          </p>
        </motion.div>

        {/* Specialization Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {specializations.map((spec) => (
            <Badge
              key={spec}
              className={cn(
                'cursor-pointer transition-all px-4 py-2 text-sm',
                activeSpecialization === spec
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border'
              )}
              onClick={() => setActiveSpecialization(spec)}
            >
              {spec}
            </Badge>
          ))}
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredDoctor(doctor.id)}
              onMouseLeave={() => setHoveredDoctor(null)}
            >
              <Card
                className={cn(
                  'group h-full transition-all duration-300 relative overflow-hidden',
                  doctor.featured && 'border-blue-200',
                  hoveredDoctor === doctor.id && 'shadow-xl scale-[1.02]'
                )}
              >
                {/* Featured Badge */}
                {doctor.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white border-0">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Featured
                    </Badge>
                  </div>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(doctor.id)}
                  className="absolute top-4 left-4 z-10 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  <Heart
                    className={cn(
                      'h-5 w-5 transition-colors',
                      favoriteDoctors.includes(doctor.id)
                        ? 'text-red-500 fill-current'
                        : 'text-gray-400 hover:text-red-500'
                    )}
                  />
                </button>

                <CardContent className="p-6">
                  {/* Doctor Header */}
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="relative">
                      <Avatar className="h-20 w-20 ring-4 ring-gray-100">
                        <AvatarImage src={doctor.image} />
                        <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                          {doctor.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={cn(
                          'absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white',
                          getAvailabilityColor(doctor.availability)
                        )}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {doctor.name}
                          </h3>
                          <p className="text-sm text-gray-600 font-medium">
                            {doctor.specialization}
                          </p>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center mt-2 space-x-2">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="ml-1 font-semibold text-sm">
                            {doctor.rating}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">
                          ({doctor.totalReviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Qualifications */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {doctor.qualifications.slice(0, 2).map((qual) => (
                      <Badge
                        key={qual}
                        variant="secondary"
                        className="text-xs bg-blue-50 text-blue-700"
                      >
                        <GraduationCap className="h-3 w-3 mr-1" />
                        {qual}
                      </Badge>
                    ))}
                    {doctor.qualifications.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{doctor.qualifications.length - 2} more
                      </Badge>
                    )}
                  </div>

                  {/* Doctor Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <Award className="h-4 w-4 mr-2" />
                        <span>{doctor.experience} years exp.</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="h-4 w-4 mr-2" />
                        <span>{doctor.totalPatients.toLocaleString()} patients</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <Languages className="h-4 w-4 mr-2" />
                        <span>{doctor.languages.slice(0, 2).join(', ')}</span>
                        {doctor.languages.length > 2 && (
                          <span className="text-xs text-gray-400 ml-1">
                            +{doctor.languages.length - 2}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span className="truncate max-w-[120px]">
                          {doctor.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* About */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {doctor.about}
                  </p>

                  {/* Availability */}
                  <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div
                        className={cn(
                          'h-2 w-2 rounded-full',
                          getAvailabilityColor(doctor.availability)
                        )}
                      />
                      <span className="text-sm font-medium">
                        {getAvailabilityText(doctor.availability)}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{doctor.nextAvailable}</span>
                    </div>
                  </div>

                  {/* Badges */}
                  {doctor.badges && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {doctor.badges.map((badge) => (
                        <Badge
                          key={badge}
                          className="text-xs bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border-blue-200"
                        >
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>

                {/* Footer */}
                <CardFooter className="p-6 pt-0 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">
                      ${doctor.consultationFee}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">/visit</span>
                  </div>
                  <Link href={`/patient/doctors/${doctor.id}`}>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Now
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/patient/doctors">
            <Button variant="outline" size="lg" className="border-2">
              View All 15,000+ Doctors
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
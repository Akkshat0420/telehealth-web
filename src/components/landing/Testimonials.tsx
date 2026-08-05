// src/components/landing/Testimonials.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Heart,
  ThumbsUp,
  MessageCircle,
  Award,
  Users,
  TrendingUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  consultationType: string;
  doctorName: string;
  helpful: number;
  tags: string[];
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Patient',
    rating: 5,
    title: 'Life-changing healthcare experience',
    content: 'I was able to consult with a specialist within minutes. The video quality was excellent, and the doctor was very thorough. I received my prescription digitally right after the consultation. This platform has completely changed how I approach healthcare.',
    date: '2 weeks ago',
    verified: true,
    consultationType: 'Video Consultation',
    doctorName: 'Dr. Michael Brown',
    helpful: 124,
    tags: ['Cardiology', 'Quick Response', 'Professional'],
  },
  {
    id: '2',
    name: 'James Wilson',
    role: 'Patient',
    rating: 5,
    title: 'Saved me hours of waiting',
    content: 'No more waiting rooms! I booked an appointment at 8 PM and was talking to a doctor by 8:15 PM. The prescription was sent to my pharmacy immediately. This is the future of healthcare delivery.',
    date: '1 month ago',
    verified: true,
    consultationType: 'Audio Consultation',
    doctorName: 'Dr. Emily White',
    helpful: 98,
    tags: ['General Medicine', 'Fast Service', 'Convenient'],
  },
  {
    id: '3',
    name: 'Maria Garcia',
    role: 'Patient',
    rating: 5,
    title: 'Excellent pediatric consultation',
    content: 'As a mother, I was worried about my childs fever at night. TeleHealth Pro connected me with a pediatrician within 10 minutes. The doctor was patient, asked all the right questions, and provided clear instructions. Highly recommended for parents!',
    date: '3 weeks ago',
    verified: true,
    consultationType: 'Video Consultation',
    doctorName: 'Dr. Lisa Anderson',
    helpful: 156,
    tags: ['Pediatrics', 'Emergency', 'Child Care'],
  },
  {
    id: '4',
    name: 'Robert Taylor',
    role: 'Patient',
    rating: 4,
    title: 'Great dermatology consultation',
    content: 'Uploaded photos of my skin condition and got a diagnosis within minutes. The doctor prescribed medication that worked perfectly. The follow-up feature is amazing for tracking progress.',
    date: '2 months ago',
    verified: true,
    consultationType: 'Video Consultation',
    doctorName: 'Dr. Sarah Johnson',
    helpful: 87,
    tags: ['Dermatology', 'Photo Upload', 'Follow-up'],
  },
  {
    id: '5',
    name: 'Jennifer Lee',
    role: 'Patient',
    rating: 5,
    title: 'Best mental health support',
    content: 'Finding a therapist was always challenging, but TeleHealth Pro made it so easy. I can now have regular sessions from the comfort of my home. The privacy and security features give me complete peace of mind.',
    date: '1 month ago',
    verified: true,
    consultationType: 'Video Consultation',
    doctorName: 'Dr. David Kim',
    helpful: 203,
    tags: ['Psychiatry', 'Mental Health', 'Regular Sessions'],
  },
  {
    id: '6',
    name: 'Dr. Ahmed Hassan',
    role: 'Doctor',
    rating: 5,
    title: 'Transformed my medical practice',
    content: 'As a doctor, TeleHealth Pro has allowed me to reach patients I couldnt before. The platform is intuitive, the video quality is excellent, and the prescription management system saves me hours of paperwork. My practice has grown significantly.',
    date: '3 weeks ago',
    verified: true,
    consultationType: 'Doctor Platform',
    doctorName: 'Platform Review',
    helpful: 178,
    tags: ['Doctor Review', 'Practice Growth', 'Efficient'],
  },
  {
    id: '7',
    name: 'Emily Chen',
    role: 'Patient',
    rating: 5,
    title: 'Chronic condition management made easy',
    content: 'Managing my diabetes has become so much easier. I have regular check-ups with my endocrinologist, track my reports online, and get prescriptions refilled without any hassle. The medical records feature is a game-changer.',
    date: '2 weeks ago',
    verified: true,
    consultationType: 'Video Consultation',
    doctorName: 'Dr. Robert Wilson',
    helpful: 145,
    tags: ['Chronic Care', 'Diabetes', 'Regular Monitoring'],
  },
  {
    id: '8',
    name: 'David Park',
    role: 'Patient',
    rating: 4,
    title: 'Great for second opinions',
    content: 'Used TeleHealth Pro to get a second opinion on my diagnosis. The specialist reviewed all my reports and provided valuable insights. The ability to share medical records securely was very helpful.',
    date: '1 month ago',
    verified: true,
    consultationType: 'Video Consultation',
    doctorName: 'Dr. James Anderson',
    helpful: 92,
    tags: ['Second Opinion', 'Specialist', 'Reports Upload'],
  },
];

const stats = [
  { icon: Star, value: '4.9', label: 'Average Rating' },
  { icon: Users, value: '50,000+', label: 'Happy Patients' },
  { icon: MessageCircle, value: '100,000+', label: 'Consultations' },
  { icon: Award, value: '98%', label: 'Satisfaction Rate' },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const slidesPerView = 3;
  const maxIndex = testimonials.length - slidesPerView;

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      if (currentIndex < maxIndex) {
        setDirection(1);
        setCurrentIndex(prev => prev + 1);
      } else {
        setDirection(-1);
        setCurrentIndex(0);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying, maxIndex]);

  const handlePrevious = () => {
    setDirection(-1);
    setIsAutoPlaying(false);
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleNext = () => {
    setDirection(1);
    setIsAutoPlaying(false);
    if (currentIndex < maxIndex) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const filteredTestimonials = selectedTag
    ? testimonials.filter(t => t.tags.includes(selectedTag))
    : testimonials;

  const allTags = Array.from(
    new Set(testimonials.flatMap(t => t.tags))
  ).sort();

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="bg-yellow-100 text-yellow-700 mb-4">
            Testimonials
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What our
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Patients Say
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Real stories from real patients who have experienced healthcare 
            transformation with TeleHealth Pro.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="text-center p-6 bg-white rounded-2xl border shadow-sm"
            >
              <stat.icon className="h-8 w-8 mx-auto mb-3 text-blue-600" />
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Filter Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <Badge
            className={cn(
              'cursor-pointer transition-all px-4 py-2',
              !selectedTag
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white text-gray-600 hover:bg-gray-100 border'
            )}
            onClick={() => setSelectedTag(null)}
          >
            All Reviews
          </Badge>
          {allTags.map((tag) => (
            <Badge
              key={tag}
              className={cn(
                'cursor-pointer transition-all px-4 py-2',
                selectedTag === tag
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border'
              )}
              onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
            >
              {tag}
            </Badge>
          ))}
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 z-10 hidden lg:block">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full shadow-lg bg-white hover:bg-blue-50 border-2"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </div>

          <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 z-10 hidden lg:block">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full shadow-lg bg-white hover:bg-blue-50 border-2"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredTestimonials
                  .slice(currentIndex, currentIndex + slidesPerView)
                  .map((testimonial, index) => (
                    <motion.div
                      key={testimonial.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onMouseEnter={() => setHoveredId(testimonial.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      <Card
                        className={cn(
                          'h-full transition-all duration-300 border-2',
                          hoveredId === testimonial.id
                            ? 'border-blue-300 shadow-xl scale-105'
                            : 'border-gray-100 shadow-sm'
                        )}
                      >
                        <CardContent className="p-6">
                          {/* Quote Icon */}
                          <div className="mb-4">
                            <Quote className="h-8 w-8 text-blue-200" />
                          </div>

                          {/* Rating */}
                          <div className="flex items-center mb-4">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  'h-5 w-5',
                                  i < testimonial.rating
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                )}
                              />
                            ))}
                            <span className="ml-2 text-sm text-gray-500">
                              {testimonial.date}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {testimonial.title}
                          </h3>

                          {/* Content */}
                          <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-4">
                            "{testimonial.content}"
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {testimonial.tags.slice(0, 3).map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="text-xs"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {/* Consultation Info */}
                          <div className="flex items-center space-x-2 text-xs text-gray-500 mb-4">
                            <Heart className="h-3 w-3 text-red-400" />
                            <span>{testimonial.consultationType}</span>
                            <span>•</span>
                            <span>{testimonial.doctorName}</span>
                          </div>

                          {/* User Info */}
                          <div className="flex items-center justify-between pt-4 border-t">
                            <div className="flex items-center space-x-3">
                              <Avatar>
                                <AvatarImage src={testimonial.avatar} />
                                <AvatarFallback className="bg-blue-100 text-blue-600">
                                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="flex items-center space-x-1">
                                  <p className="font-semibold text-sm">
                                    {testimonial.name}
                                  </p>
                                  {testimonial.verified && (
                                    <svg
                                      className="h-4 w-4 text-blue-500"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                  )}
                                </div>
                                <p className="text-xs text-gray-500">
                                  {testimonial.role}
                                </p>
                              </div>
                            </div>

                            {/* Helpful Count */}
                            <div className="flex items-center space-x-1 text-gray-400">
                              <ThumbsUp className="h-4 w-4" />
                              <span className="text-xs">{testimonial.helpful}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center space-x-2 mt-8">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                onClick={() => handleDotClick(i)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  i === currentIndex
                    ? 'w-8 bg-blue-600'
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                )}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl shadow-xl"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Join thousands of satisfied patients
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Experience the future of healthcare. Get connected with top doctors 
            in minutes and take control of your health today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6"
            >
              Get Started Free
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-blue-700 text-lg px-8 py-6"
            >
              Read More Reviews
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
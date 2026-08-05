// src/components/landing/Newsletter.tsx
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Mail,
  Send,
  Sparkles,
  Shield,
  CheckCircle2,
  Star,
  ArrowRight,
  Heart,
  Zap,
  Gift,
  TrendingUp,
  Users,
  Clock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';

const benefits = [
  {
    icon: Heart,
    title: 'Weekly Health Tips',
    description: 'Expert advice for a healthier lifestyle',
  },
  {
    icon: TrendingUp,
    title: 'Latest Research',
    description: 'Stay updated with medical breakthroughs',
  },
  {
    icon: Gift,
    title: 'Exclusive Offers',
    description: 'Special discounts for subscribers',
  },
  {
    icon: Zap,
    title: 'Platform Updates',
    description: 'Be the first to try new features',
  },
];

const testimonials = [
  {
    name: 'Dr. Sarah Johnson',
    role: 'Medical Professional',
    content: 'The newsletter keeps me updated with the latest in telemedicine. Highly recommended!',
  },
  {
    name: 'Mark Thompson',
    role: 'Patient',
    content: 'I love the weekly health tips. They\'ve helped me maintain a healthier lifestyle.',
  },
  {
    name: 'Lisa Chen',
    role: 'Healthcare Administrator',
    content: 'Great insights and industry updates. A must-read for healthcare professionals.',
  },
];

const stats = [
  { icon: Users, value: '50,000+', label: 'Subscribers' },
  { icon: Star, value: '4.9/5', label: 'Rating' },
  { icon: Clock, value: 'Weekly', label: 'Updates' },
];

export function Newsletter() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [preferences, setPreferences] = useState({
    healthTips: true,
    research: true,
    offers: false,
    updates: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) return;

    try {
      setIsSubmitting(true);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast({
        title: 'Welcome aboard! 🎉',
        description: 'Check your email for a confirmation link.',
      });

      setIsSubmitted(true);
      setEmail('');
      setName('');

      setTimeout(() => setIsSubmitted(false), 8000);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to subscribe. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Header */}
              <div>
                <Badge className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 mb-4">
                  <Mail className="h-4 w-4 mr-2" />
                  Newsletter
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Stay Informed,
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {' '}Stay Healthy
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Join our community of health-conscious individuals. Get weekly insights, 
                  expert tips, and the latest in telemedicine delivered straight to your inbox.
                </p>
              </div>

              {/* Benefits Grid */}
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-3 p-4 bg-white rounded-xl border hover:shadow-md transition-all"
                  >
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-gray-900">
                        {benefit.title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Side - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-3xl shadow-2xl border-2 p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-8"
                    >
                      <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="h-10 w-10 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        You're Subscribed!
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Welcome to the TeleHealth Pro community! Check your email for a confirmation link.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-green-50 rounded-xl p-4 text-left">
                          <h4 className="font-semibold text-green-900 mb-2">
                            What's next?
                          </h4>
                          <ul className="space-y-2">
                            {[
                              'Check your inbox for confirmation',
                              'Add us to your contacts',
                              'Look out for your first newsletter',
                            ].map((step, index) => (
                              <li
                                key={index}
                                className="flex items-center space-x-2 text-sm text-green-700"
                              >
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Button
                          onClick={() => setIsSubmitted(false)}
                          variant="outline"
                          className="w-full"
                        >
                          Subscribe Another Email
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Form Header */}
                      <div className="text-center mb-8">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <Mail className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          Subscribe Now
                        </h3>
                        <p className="text-gray-600 mt-2">
                          It's free and always will be.
                        </p>
                      </div>

                      {/* Form */}
                      <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                          <Label htmlFor="name">Name (Optional)</Label>
                          <Input
                            id="name"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-1"
                          />
                        </div>

                        {/* Preferences */}
                        <div>
                          <Label className="mb-3 block">
                            I'm interested in:
                          </Label>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="healthTips"
                                checked={preferences.healthTips}
                                onCheckedChange={(checked) =>
                                  setPreferences({
                                    ...preferences,
                                    healthTips: checked as boolean,
                                  })
                                }
                              />
                              <Label htmlFor="healthTips" className="text-sm">
                                Weekly Health Tips
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="research"
                                checked={preferences.research}
                                onCheckedChange={(checked) =>
                                  setPreferences({
                                    ...preferences,
                                    research: checked as boolean,
                                  })
                                }
                              />
                              <Label htmlFor="research" className="text-sm">
                                Medical Research Updates
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="offers"
                                checked={preferences.offers}
                                onCheckedChange={(checked) =>
                                  setPreferences({
                                    ...preferences,
                                    offers: checked as boolean,
                                  })
                                }
                              />
                              <Label htmlFor="offers" className="text-sm">
                                Exclusive Offers & Discounts
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="updates"
                                checked={preferences.updates}
                                onCheckedChange={(checked) =>
                                  setPreferences({
                                    ...preferences,
                                    updates: checked as boolean,
                                  })
                                }
                              />
                              <Label htmlFor="updates" className="text-sm">
                                Platform Updates & New Features
                              </Label>
                            </div>
                          </div>
                        </div>

                        {/* Submit */}
                        <Button
                          type="submit"
                          disabled={isSubmitting || !email}
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 text-lg"
                        >
                          {isSubmitting ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                                className="mr-2"
                              >
                                <Sparkles className="h-5 w-5" />
                              </motion.div>
                              Subscribing...
                            </>
                          ) : (
                            <>
                              Subscribe Free
                              <Send className="ml-2 h-5 w-5" />
                            </>
                          )}
                        </Button>

                        {/* Trust Badges */}
                        <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Shield className="h-4 w-4 text-green-500 mr-1" />
                            No spam
                          </div>
                          <div className="flex items-center">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mr-1" />
                            Unsubscribe anytime
                          </div>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-20"
          >
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              What Our Subscribers Say
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="bg-white rounded-xl p-6 border hover:shadow-lg transition-all"
                >
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
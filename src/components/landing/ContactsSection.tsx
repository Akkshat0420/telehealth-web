// src/components/landing/ContactSection.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  MessageSquare,
  Building2,
  Globe,
  ArrowRight,
  Heart,
  HelpCircle,
  FileText,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '@/lib/utils';
import {  FaFacebook,  FaTwitter,  FaInstagram,  FaLinkedin,  FaYoutube,  FaGithub  } from 'react-icons/fa';
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  category: z.string().min(1, 'Please select a category'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    details: ['support@telehealthpro.com', 'info@telehealthpro.com'],
    description: 'We typically respond within 2 hours',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
    description: 'Available 24/7 for urgent matters',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['123 Healthcare Street', 'San Francisco, CA 94105'],
    description: 'Monday - Friday, 9:00 AM - 6:00 PM',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['24/7 Support Available', 'Live Chat Always Online'],
    description: 'Emergency support available round the clock',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

const socialLinks = [
  { icon: FaFacebook, href: '#', label: 'Facebook', hoverColor: 'hover:text-blue-600' },
  { icon: FaTwitter, href: '#', label: 'Twitter', hoverColor: 'hover:text-blue-400' },
  { icon: FaInstagram, href: '#', label: 'Instagram', hoverColor: 'hover:text-pink-500' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn', hoverColor: 'hover:text-blue-700' },
  { icon: FaYoutube, href: '#', label: 'YouTube', hoverColor: 'hover:text-red-600' },
  { icon: FaGithub, href: '#', label: 'GitHub', hoverColor: 'hover:text-gray-900' },
];

const quickLinks = [
  { icon: HelpCircle, label: 'Help Center', href: '/help' },
  { icon: FileText, label: 'Documentation', href: '/docs' },
  { icon: MessageSquare, label: 'Live Chat', href: '/chat' },
  { icon: Users, label: 'Community', href: '/community' },
];

export function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedOffice, setSelectedOffice] = useState('sf');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setIsSubmitting(true);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log('Form submitted:', data);

      toast({
        title: 'Message sent successfully!',
        description: "We'll get back to you within 2 hours.",
      });

      setIsSubmitted(true);
      reset();

      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const offices = {
    sf: {
      name: 'San Francisco (HQ)',
      address: '123 Healthcare Street, San Francisco, CA 94105',
      phone: '+1 (555) 123-4567',
      hours: 'Monday - Friday, 9:00 AM - 6:00 PM PST',
    },
    ny: {
      name: 'New York Office',
      address: '456 Medical Avenue, New York, NY 10001',
      phone: '+1 (555) 987-6543',
      hours: 'Monday - Friday, 9:00 AM - 6:00 PM EST',
    },
    london: {
      name: 'London Office',
      address: '789 Health Street, London, UK EC1A 1BB',
      phone: '+44 20 1234 5678',
      hours: 'Monday - Friday, 9:00 AM - 6:00 PM GMT',
    },
  };

  return (
    <section className="py-20 bg-white">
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
            Contact Us
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get in
            <span className="bg-linear-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Touch
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Have questions or need help? Our support team is here for you. 
            Reach out through any channel below and we'll respond promptly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="border-2">
              <CardContent className="p-8">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="h-10 w-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Thank you for reaching out. We'll get back to you within 2 hours.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          {...register('name')}
                          className={errors.name && 'border-red-500'}
                        />
                        {errors.name && (
                          <p className="text-sm text-red-500">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          {...register('email')}
                          className={errors.email && 'border-red-500'}
                        />
                        {errors.email && (
                          <p className="text-sm text-red-500">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number (Optional)</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          {...register('phone')}
                        />
                      </div>

                      {/* Category */}
                      <div className="space-y-2">
                        <Label htmlFor="category">Category *</Label>
                        <Select
                          onValueChange={(value) =>
                            register('category').onChange({
                              target: { value, name: 'category' },
                            })
                          }
                        >
                          <SelectTrigger
                            className={errors.category && 'border-red-500'}
                          >
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Inquiry</SelectItem>
                            <SelectItem value="support">Technical Support</SelectItem>
                            <SelectItem value="billing">Billing & Payments</SelectItem>
                            <SelectItem value="partnership">Partnership</SelectItem>
                            <SelectItem value="press">Press & Media</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.category && (
                          <p className="text-sm text-red-500">
                            {errors.category.message}
                          </p>
                        )}
                      </div>

                      {/* Subject */}
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          placeholder="How can we help you?"
                          {...register('subject')}
                          className={errors.subject && 'border-red-500'}
                        />
                        {errors.subject && (
                          <p className="text-sm text-red-500">
                            {errors.subject.message}
                          </p>
                        )}
                      </div>

                      {/* Message */}
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us more about your inquiry..."
                          rows={5}
                          {...register('message')}
                          className={errors.message && 'border-red-500'}
                        />
                        {errors.message && (
                          <p className="text-sm text-red-500">
                            {errors.message.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500">
                        * Required fields
                      </p>
                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={cn('p-3 rounded-xl', info.bgColor)}>
                        <info.icon className={cn('h-6 w-6', info.color)} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {info.title}
                        </h3>
                        {info.details.map((detail) => (
                          <p
                            key={detail}
                            className="text-sm text-gray-600"
                          >
                            {detail}
                          </p>
                        ))}
                        <p className="text-xs text-gray-400 mt-2">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Office Location Selector */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Our Offices
                </h3>
                <div className="space-y-2 mb-4">
                  {Object.entries(offices).map(([key, office]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedOffice(key)}
                      className={cn(
                        'w-full text-left p-3 rounded-lg transition-colors',
                        selectedOffice === key
                          ? 'bg-blue-50 text-blue-700'
                          : 'hover:bg-gray-50 text-gray-700'
                      )}
                    >
                      <p className="font-medium text-sm">{office.name}</p>
                    </button>
                  ))}
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start space-x-2 mb-2">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                    <p className="text-sm text-gray-600">
                      {offices[selectedOffice as keyof typeof offices].address}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <p className="text-sm text-gray-600">
                      {offices[selectedOffice as keyof typeof offices].phone}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <p className="text-sm text-gray-600">
                      {offices[selectedOffice as keyof typeof offices].hours}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Quick Links
                </h3>
                <div className="space-y-2">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-600 hover:text-blue-600"
                    >
                      <link.icon className="h-4 w-4" />
                      <span className="text-sm">{link.label}</span>
                      <ArrowRight className="h-4 w-4 ml-auto" />
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Follow Us
                </h3>
                <div className="flex items-center space-x-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'p-3 rounded-xl bg-gray-50 text-gray-600 transition-all duration-300 hover:scale-110',
                        social.hoverColor
                      )}
                      title={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="h-96 bg-gray-200 relative">
                {/* Placeholder for map */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500 font-medium">
                      Interactive Map
                    </p>
                    <p className="text-sm text-gray-400">
                      Google Maps integration here
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16 bg-linear-to-r from-blue-50 to-purple-50 rounded-3xl p-8 text-center"
        >
          <Heart className="h-8 w-8 mx-auto text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            We're Here to Help
          </h3>
          <p className="text-gray-600 mb-6">
            Our dedicated support team is available 24/7 to assist you with any 
            questions or concerns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <MessageSquare className="mr-2 h-4 w-4" />
              Start Live Chat
            </Button>
            <Button variant="outline">
              <Phone className="mr-2 h-4 w-4" />
              Schedule a Call
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
// src/components/landing/AppDownload.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Smartphone,
  Monitor,
  Tablet,
  Apple,
  PlayCircle,
  QrCode,
  Download,
  Star,
  Shield,
  Zap,
  Wifi,
  ArrowRight,
  CheckCircle2,
  Send,
  Sparkles,
  Users,
  Clock,
  Heart,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';

const platforms = [
  {
    id: 'ios',
    name: 'iOS App',
    icon: Apple,
    description: 'Available on App Store',
    rating: 4.9,
    reviews: '12.5K reviews',
    version: 'v2.4.1',
    size: '45 MB',
    requirements: 'iOS 14.0 or later',
    features: [
      'HD Video Consultations',
      'Digital Prescriptions',
      'Medical Records Access',
      'Push Notifications',
      'Face ID / Touch ID',
      'Widget Support',
    ],
  },
  {
    id: 'android',
    name: 'Android App',
    icon: PlayCircle,
    description: 'Available on Google Play',
    rating: 4.8,
    reviews: '18.3K reviews',
    version: 'v2.4.1',
    size: '42 MB',
    requirements: 'Android 8.0 or later',
    features: [
      'HD Video Consultations',
      'Digital Prescriptions',
      'Medical Records Access',
      'Push Notifications',
      'Fingerprint Unlock',
      'Dark Mode',
    ],
  },
  {
    id: 'web',
    name: 'Web App',
    icon: Monitor,
    description: 'Access from any browser',
    rating: 4.9,
    reviews: '25.1K reviews',
    version: 'v2.4.1',
    size: 'No download',
    requirements: 'Modern browser',
    features: [
      'Full Functionality',
      'Screen Sharing',
      'File Upload',
      'Keyboard Shortcuts',
      'Multi-tab Support',
      'No Installation',
    ],
  },
];

const benefits = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Connect with doctors in under 2 minutes',
  },
  {
    icon: Shield,
    title: '100% Secure',
    description: 'End-to-end encryption & HIPAA compliant',
  },
  {
    icon: Wifi,
    title: 'Works Offline',
    description: 'Access records even without internet',
  },
  {
    icon: Users,
    title: 'Family Sharing',
    description: 'Manage health for your entire family',
  },
];

const screenshots = [
  { title: 'Doctor Search', description: 'Find the right specialist' },
  { title: 'Video Call', description: 'HD quality consultations' },
  { title: 'Prescriptions', description: 'Digital prescriptions' },
  { title: 'Health Records', description: 'All in one place' },
];

export function AppDownload() {
  const { toast } = useToast();
  const [activePlatform, setActivePlatform] = useState('ios');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const handleSendLink = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneNumber) return;

    try {
      setIsSending(true);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast({
        title: 'Download link sent!',
        description: `We've sent the download link to ${phoneNumber}`,
      });

      setPhoneNumber('');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send link. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSending(false);
    }
  };

  const activeApp = platforms.find((p) => p.id === activePlatform) || platforms[0];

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
          <Badge className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 mb-4">
            <Smartphone className="h-4 w-4 mr-2" />
            Mobile Apps
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Take Healthcare
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Everywhere
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Download the TeleHealth Pro app and access quality healthcare anytime, 
            anywhere. Available on all your devices.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Side - App Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Platform Tabs */}
            <Tabs value={activePlatform} onValueChange={setActivePlatform}>
              <TabsList className="grid grid-cols-3 w-full max-w-md">
                <TabsTrigger value="ios" className="flex items-center space-x-2">
                  <Apple className="h-4 w-4" />
                  <span>iOS</span>
                </TabsTrigger>
                <TabsTrigger value="android" className="flex items-center space-x-2">
                  <PlayCircle className="h-4 w-4" />
                  <span>Android</span>
                </TabsTrigger>
                <TabsTrigger value="web" className="flex items-center space-x-2">
                  <Monitor className="h-4 w-4" />
                  <span>Web</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activePlatform} className="mt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlatform}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* App Info Card */}
                    <Card className="border-2">
                      <CardContent className="p-8">
                        <div className="flex items-start space-x-4 mb-6">
                          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                            <activeApp.icon className="h-8 w-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900">
                              {activeApp.name}
                            </h3>
                            <p className="text-gray-600">{activeApp.description}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={cn(
                                      'h-4 w-4',
                                      i < Math.floor(activeApp.rating)
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300'
                                    )}
                                  />
                                ))}
                              </div>
                              <span className="font-bold text-gray-900">
                                {activeApp.rating}
                              </span>
                              <span className="text-sm text-gray-500">
                                ({activeApp.reviews})
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* App Details */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-xs text-gray-500">Version</p>
                            <p className="font-medium text-gray-900">
                              {activeApp.version}
                            </p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3">
                            <p className="text-xs text-gray-500">Size</p>
                            <p className="font-medium text-gray-900">
                              {activeApp.size}
                            </p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 col-span-2">
                            <p className="text-xs text-gray-500">Requirements</p>
                            <p className="font-medium text-gray-900">
                              {activeApp.requirements}
                            </p>
                          </div>
                        </div>

                        {/* Features List */}
                        <div className="space-y-2 mb-6">
                          {activeApp.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-center space-x-2 text-sm text-gray-700"
                            >
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* Download Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3">
                          {activePlatform !== 'web' ? (
                            <>
                              <Button className="flex-1 bg-gray-900 hover:bg-gray-800">
                                {activePlatform === 'ios' ? (
                                  <Apple className="mr-2 h-5 w-5" />
                                ) : (
                                  <PlayCircle className="mr-2 h-5 w-5" />
                                )}
                                Download Now
                              </Button>
                              <Button
                                variant="outline"
                                className="flex-1"
                                onClick={() => setShowQR(!showQR)}
                              >
                                <QrCode className="mr-2 h-5 w-5" />
                                QR Code
                              </Button>
                            </>
                          ) : (
                            <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                              <Monitor className="mr-2 h-5 w-5" />
                              Launch Web App
                              <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                          )}
                        </div>

                        {/* QR Code Modal */}
                        <AnimatePresence>
                          {showQR && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-6 p-6 bg-gray-50 rounded-xl text-center"
                            >
                              <div className="h-48 w-48 bg-white rounded-xl mx-auto mb-4 flex items-center justify-center border-2">
                                <QrCode className="h-32 w-32 text-gray-900" />
                              </div>
                              <p className="text-sm text-gray-600">
                                Scan with your phone camera to download
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            </Tabs>

            {/* SMS Download */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Get the download link via SMS
                </h3>
                <form onSubmit={handleSendLink} className="flex gap-3">
                  <Input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={isSending}>
                    {isSending ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Side - App Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            {/* Phone Mockup */}
            <div className="relative mx-auto w-72">
              {/* Phone Frame */}
              <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                {/* Notch */}
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10" />
                
                {/* Screen */}
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-[2.5rem] overflow-hidden aspect-[9/16] relative">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center px-6 py-2 text-white text-xs">
                    <span>9:41</span>
                    <div className="flex items-center space-x-1">
                      <span>●●●●○</span>
                      <span>WiFi</span>
                      <span>🔋</span>
                    </div>
                  </div>

                  {/* App Content Preview */}
                  <div className="p-6 space-y-6">
                    <div className="text-center">
                      <Heart className="h-12 w-12 mx-auto text-white mb-3" />
                      <h3 className="text-white font-bold text-xl">
                        TeleHealth Pro
                      </h3>
                      <p className="text-blue-100 text-sm mt-1">
                        Your health, our priority
                      </p>
                    </div>

                    {/* Feature Previews */}
                    <div className="space-y-3">
                      {[
                        { icon: Users, title: 'Find Doctors', color: 'bg-white/20' },
                        { icon: Clock, title: 'Book Instantly', color: 'bg-white/20' },
                        { icon: Heart, title: 'Get Care', color: 'bg-white/20' },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className={cn(
                            'flex items-center space-x-3 p-3 rounded-xl backdrop-blur-sm',
                            item.color
                          )}
                        >
                          <item.icon className="h-5 w-5 text-white" />
                          <span className="text-white text-sm font-medium">
                            {item.title}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-bold">4.9</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="flex items-center space-x-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  <span className="font-bold text-sm">1M+ Downloads</span>
                </div>
              </motion.div>
            </div>

            {/* Screenshot Carousel (simplified) */}
            <div className="mt-12">
              <h3 className="text-xl font-bold text-center mb-6">
                Everything you need in one app
              </h3>
              <div className="grid grid-cols-4 gap-4">
                {screenshots.map((screen) => (
                  <motion.div
                    key={screen.title}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <div className="h-32 bg-gray-200 rounded-xl mb-2 flex items-center justify-center">
                      <Smartphone className="h-8 w-8 text-gray-400" />
                    </div>
                    <p className="font-medium text-sm">{screen.title}</p>
                    <p className="text-xs text-gray-500">{screen.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white rounded-2xl border hover:shadow-lg transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-7 w-7 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  {benefit.title}
                </h4>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
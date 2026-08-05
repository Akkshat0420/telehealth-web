// src/components/landing/FloatingActionButton.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Stethoscope,
  Calendar,
  Heart,
  MessageCircle,
  X,
  Plus,
  Sparkles,
  Zap,
  Star,
  ArrowUp,
} from 'lucide-react';

// 🎨 UNIQUE: Holographic Ripple Effect FAB with Magnetic Attraction
export function FloatingActionButton() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [sparkleCount, setSparkleCount] = useState(0);
  const fabRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  // 🎯 Magnetic effect - button follows cursor slightly
  const handleMouseMove = (e: React.MouseEvent) => {
    if (fabRef.current) {
      const rect = fabRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      setMousePosition({ x: x * 0.3, y: y * 0.3 });
    }
  };

  // ✨ Particle burst effect on click
  const createParticles = () => {
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 150,
      y: (Math.random() - 0.5) * 150,
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1000);
  };

  // 🌟 Floating animation
  useEffect(() => {
    controls.start({
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    });
  }, [controls]);

  // 💫 Sparkle effect on hover
  useEffect(() => {
    if (isHovered) {
      const interval = setInterval(() => {
        setSparkleCount((prev) => (prev + 1) % 5);
      }, 800);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  const menuItems = [
    {
      icon: Stethoscope,
      label: 'Find Doctor',
      color: 'from-blue-500 to-cyan-500',
      bgGlow: 'shadow-blue-500/50',
      action: () => router.push('/patient/doctors'),
    },
    {
      icon: Calendar,
      label: 'Book Appointment',
      color: 'from-purple-500 to-pink-500',
      bgGlow: 'shadow-purple-500/50',
      action: () => router.push('/patient/appointments'),
    },
    {
      icon: Heart,
      label: 'Health Check',
      color: 'from-red-500 to-rose-500',
      bgGlow: 'shadow-red-500/50',
      action: () => router.push('/patient/health-check'),
    },
    {
      icon: MessageCircle,
      label: 'Chat Support',
      color: 'from-green-500 to-emerald-500',
      bgGlow: 'shadow-green-500/50',
      action: () => router.push('/chat'),
    },
  ];

  return (
    <div
      ref={fabRef}
      className="fixed bottom-8 right-8 z-50"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ✨ Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            animate={{
              opacity: 0,
              scale: 0,
              x: particle.x,
              y: particle.y,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full"
            style={{
              background: `hsl(${Math.random() * 360}, 70%, 60%)`,
              filter: 'blur(1px)',
            }}
          />
        ))}
      </AnimatePresence>

      {/* 🌈 Holographic Ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #f59e0b, #10b981, #3b82f6)',
          filter: 'blur(8px)',
          opacity: 0.5,
        }}
        animate={{
          rotate: [0, 360],
          scale: isOpen ? [1, 1.5, 1] : 1,
        }}
        transition={{
          rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
          scale: { duration: 0.5 },
        }}
      />

      {/* 💿 Glass Disc Background */}
      <motion.div
        className="absolute inset-0 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl"
        animate={{
          boxShadow: isOpen
            ? '0 0 30px rgba(59, 130, 246, 0.5), 0 0 60px rgba(139, 92, 246, 0.3)'
            : '0 0 20px rgba(59, 130, 246, 0.3)',
        }}
      />

      {/* 🎯 Magnetic Offset Wrapper */}
      <motion.div
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      >
        {/* Menu Items */}
        <AnimatePresence>
          {isOpen && (
            <div className="absolute bottom-20 right-0 space-y-3">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0,
                    y: 20,
                    transition: { delay: index * 0.05 },
                  }}
                  transition={{
                    delay: index * 0.08,
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                  }}
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
                    onClick={() => {
                      item.action();
                      setIsOpen(false);
                      createParticles();
                    }}
                    className="flex items-center space-x-3 group"
                  >
                    <span className="bg-white dark:bg-gray-800 text-sm font-medium px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity -mr-2 whitespace-nowrap">
                      {item.label}
                    </span>
                    <div
                      className={`h-12 w-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg ${item.bgGlow} hover:shadow-2xl transition-all duration-300`}
                    >
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Main FAB Button */}
        <motion.button
          animate={controls}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setIsOpen(!isOpen);
            if (!isOpen) createParticles();
          }}
          className="relative h-16 w-16 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden"
        >
          {/* Inner shimmer */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent" />

          {/* Sparkles */}
          <AnimatePresence>
            {isHovered && (
              <>
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={sparkleCount + i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      x: (Math.random() - 0.5) * 40,
                      y: (Math.random() - 0.5) * 40,
                    }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="absolute w-1.5 h-1.5 bg-yellow-300 rounded-full"
                  />
                ))}
              </>
            )}
          </AnimatePresence>

          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isOpen ? (
              <X className="h-7 w-7 text-white" />
            ) : (
              <Plus className="h-7 w-7 text-white" />
            )}
          </motion.div>

          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-white/30"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.button>
      </motion.div>
    </div>
  );
}
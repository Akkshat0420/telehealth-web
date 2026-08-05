// src/components/landing/ScrollToTop.tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { ArrowUp, Rocket, Zap } from 'lucide-react';

// 🚀 UNIQUE: Rocket-Powered Scroll Progress Indicator
export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);
  const controls = useAnimation();

  // 📊 Calculate scroll progress
  const handleScroll = useCallback(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    
    setScrollProgress(progress);
    setIsVisible(scrollTop > 300);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // ✨ Generate stars on launch
  const createStars = () => {
    const newStars = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 120,
      y: -(Math.random() * 100 + 20),
      size: Math.random() * 4 + 2,
    }));
    setStars(newStars);
    setTimeout(() => setStars([]), 1500);
  };

  // 🚀 Launch animation
  const handleScrollToTop = () => {
    setIsLaunching(true);
    createStars();

    // Smooth scroll to top
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    // Launch animation sequence
    controls.start({
      y: [-20, -window.innerHeight],
      opacity: [1, 0],
      transition: { duration: 0.8, ease: 'easeIn' },
    });

    setTimeout(() => {
      setIsLaunching(false);
      controls.start({
        y: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      });
    }, 1000);
  };

  // 🌊 Orbital ring animation
  useEffect(() => {
    if (isVisible) {
      controls.start({
        rotate: [0, 360],
        transition: {
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        },
      });
    }
  }, [isVisible, controls]);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-28 right-8 z-50">
          {/* 🌟 Stars */}
          <AnimatePresence>
            {stars.map((star) => (
              <motion.div
                key={star.id}
                initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  scale: 0,
                  x: star.x,
                  y: star.y,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="absolute top-1/2 left-1/2 rounded-full bg-yellow-300"
                style={{
                  width: star.size,
                  height: star.size,
                  filter: 'blur(1px)',
                }}
              />
            ))}
          </AnimatePresence>

          {/* 🌈 Orbital Ring */}
          <motion.div
            className="absolute inset-0 -m-3"
            animate={controls}
          >
            <svg width="70" height="70" viewBox="0 0 70 70">
              <motion.circle
                cx="35"
                cy="35"
                r="32"
                fill="none"
                stroke="url(#orbitGradient)"
                strokeWidth="2"
                strokeDasharray={`${scrollProgress * 2} ${200 - scrollProgress * 2}`}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
              <defs>
                <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* 📊 Progress Text */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: isHovered ? 0 : 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <span className="text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {Math.round(scrollProgress)}%
            </span>
          </motion.div>

          {/* 🚀 Rocket Button */}
          <motion.button
            animate={controls}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            onClick={handleScrollToTop}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 overflow-hidden group"
          >
            {/* 🔥 Rocket Flame */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2"
                >
                  <div className="relative">
                    <motion.div
                      className="w-4 h-8 bg-gradient-to-t from-orange-500 via-yellow-500 to-transparent rounded-full"
                      animate={{
                        height: [8, 16, 8],
                        opacity: [0.8, 1, 0.8],
                      }}
                      transition={{
                        duration: 0.3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    <motion.div
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-6 bg-gradient-to-t from-red-500 to-transparent rounded-full"
                      animate={{
                        height: [6, 12, 6],
                        opacity: [0.9, 1, 0.9],
                      }}
                      transition={{
                        duration: 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 0.1,
                      }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Rocket/Zap Icon */}
            <motion.div
              animate={{
                y: isHovered ? -2 : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              {isHovered ? (
                <Rocket className="h-6 w-6 text-white" />
              ) : (
                <ArrowUp className="h-6 w-6 text-white" />
              )}
            </motion.div>

            {/* ✨ Shimmer Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          {/* 💡 Tooltip */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10, x: '-50%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute -top-14 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full whitespace-nowrap shadow-xl"
              >
                {scrollProgress > 99 ? '🚀 Destination reached!' : `🚀 Launch to top • ${Math.round(scrollProgress)}%`}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
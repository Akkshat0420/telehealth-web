// src/components/landing/ChatWidget.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  MessageCircle,
  X,
  Send,
  Smile,
  Paperclip,
  Bot,
  User,
  Sparkles,
  Heart,
  Zap,
  Coffee,
  Moon,
  Sun,
} from 'lucide-react';

// 🤖 UNIQUE: AI Chat Companion with Personality & Mood System
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  mood?: 'happy' | 'excited' | 'helpful' | 'calm';
}

const botPersonalities = {
  happy: { emoji: '😊', color: 'text-yellow-500', bg: 'bg-yellow-100' },
  excited: { emoji: '🤩', color: 'text-purple-500', bg: 'bg-purple-100' },
  helpful: { emoji: '🤓', color: 'text-blue-500', bg: 'bg-blue-100' },
  calm: { emoji: '😌', color: 'text-green-500', bg: 'bg-green-100' },
};

const quickReplies = [
  'How do I book an appointment?',
  'What are your pricing plans?',
  'Is my data secure?',
  'Can I talk to a doctor now?',
  'How does telemedicine work?',
];

const botResponses: Record<string, { text: string; mood: keyof typeof botPersonalities }> = {
  'How do I book an appointment?': {
    text: 'Booking is super easy! 🎉 Just click "Find a Doctor", browse specialists, pick a time slot, and you\'re all set! I can help you find the right doctor right now if you\'d like!',
    mood: 'excited',
  },
  'What are your pricing plans?': {
    text: 'We have flexible plans! 🎯 Basic is FREE, Premium is $29/month for unlimited consultations, and Enterprise is $79/month for families. Want me to help you choose the best one?',
    mood: 'helpful',
  },
  'Is my data secure?': {
    text: 'Absolutely! 🔒 We\'re HIPAA compliant with end-to-end encryption. Your health data is protected with military-grade security. Your privacy is our top priority!',
    mood: 'calm',
  },
  'Can I talk to a doctor now?': {
    text: 'Yes! 🏃‍♂️ There are doctors available right now. Click "Find a Doctor" and filter by "Available Now" to connect within minutes. Need immediate assistance?',
    mood: 'excited',
  },
  'How does telemedicine work?': {
    text: 'It\'s like a regular doctor visit, but online! 💻 You book an appointment, join a secure video call, discuss your symptoms, and get prescriptions digitally. All from home!',
    mood: 'happy',
  },
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [botMood, setBotMood] = useState<keyof typeof botPersonalities>('happy');
  const [unreadCount, setUnreadCount] = useState(0);
  const [showEmojis, setShowEmojis] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 🌅 Detect time of day for greeting
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('morning');
    else if (hour < 17) setTimeOfDay('afternoon');
    else if (hour < 21) setTimeOfDay('evening');
    else setTimeOfDay('night');
  }, []);

  // 🎯 Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // 🎪 Initial greeting based on time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        const greetings = {
          morning: { text: '☀️ Good morning! Ready to take charge of your health today? How can I help you?', mood: 'happy' as const },
          afternoon: { text: '🌤️ Good afternoon! Hope you\'re having a great day! What health questions can I answer for you?', mood: 'helpful' as const },
          evening: { text: '🌅 Good evening! Winding down? Let me help you with any health concerns before the day ends!', mood: 'calm' as const },
          night: { text: '🌙 Late night health questions? No worries, I\'m here 24/7! What\'s on your mind?', mood: 'calm' as const },
        };
        const greeting = greetings[timeOfDay];
        addBotMessage(greeting.text, greeting.mood);
      }, 500);
    }
  }, [isOpen]);

  // 📬 Show unread count when minimized
  useEffect(() => {
    if (!isOpen && messages.length > 0) {
      setUnreadCount((prev) => prev + 1);
    } else if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen, messages.length]);

  const addBotMessage = (text: string, mood: keyof typeof botPersonalities = 'helpful') => {
    setIsTyping(true);
    setBotMood(mood);
    
    // Simulate typing delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text,
          sender: 'bot',
          timestamp: new Date(),
          mood,
        },
      ]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1500);
  };

  const addUserMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        text,
        sender: 'user',
        timestamp: new Date(),
      },
    ]);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    addUserMessage(userText);
    setInputValue('');

    // Find matching response or use default
    const matchedResponse = botResponses[userText];
    if (matchedResponse) {
      addBotMessage(matchedResponse.text, matchedResponse.mood);
    } else {
      const defaultResponses = [
        { text: 'That\'s a great question! 🤔 Let me connect you with a specialist who can help you better. In the meantime, is there anything else I can assist with?', mood: 'helpful' as const },
        { text: 'I\'d love to help! 💙 Could you tell me more about what you\'re looking for? I can guide you to the right resources.', mood: 'helpful' as const },
        { text: 'I understand! 😊 Let me suggest booking a consultation with one of our doctors who can address your specific needs. Would you like me to help with that?', mood: 'calm' as const },
      ];
      const random = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
      addBotMessage(random.text, random.mood);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickReply = (reply: string) => {
    addUserMessage(reply);
    const matchedResponse = botResponses[reply];
    if (matchedResponse) {
      addBotMessage(matchedResponse.text, matchedResponse.mood);
    }
  };

  const moodEmojis = ['😊', '🤩', '🤓', '😌', '😎', '🥳', '💪', '🧠'];

  return (
    <div className="fixed bottom-8 right-24 z-50">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10 border-2 border-white">
                      <AvatarFallback className="bg-white text-blue-600">
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <motion.div
                      className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">HealthBot AI</h3>
                    <p className="text-xs text-blue-100 flex items-center">
                      <Sparkles className="h-3 w-3 mr-1" />
                      {isTyping ? 'Typing...' : 'Online'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-lg">{botPersonalities[botMood].emoji}</span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'bot' && (
                    <Avatar className="h-8 w-8 mr-2 flex-shrink-0">
                      <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-md'
                        : message.mood
                        ? `${botPersonalities[message.mood].bg} text-gray-800 rounded-bl-md`
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-md'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  {message.sender === 'user' && (
                    <Avatar className="h-8 w-8 ml-2 flex-shrink-0">
                      <AvatarFallback className="bg-green-100 text-green-600 text-xs">
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </motion.div>
              ))}

              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start space-x-2"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-bl-md px-4 py-3">
                      <div className="flex space-x-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="h-2 w-2 bg-gray-400 rounded-full"
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: i * 0.15,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                <p className="text-xs text-gray-500 mb-2">💡 Quick questions:</p>
                <div className="flex flex-wrap gap-1.5">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs px-3 py-1.5 bg-white dark:bg-gray-700 border rounded-full hover:bg-blue-50 hover:border-blue-300 transition-colors text-gray-700 dark:text-gray-300"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowEmojis(!showEmojis)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <Smile className="h-5 w-5" />
                </button>
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <Paperclip className="h-5 w-5" />
                </button>
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 border-0 focus-visible:ring-0 bg-transparent"
                />
                <Button
                  size="icon"
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="bg-blue-600 hover:bg-blue-700 h-8 w-8"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>

              {/* Emoji Picker */}
              <AnimatePresence>
                {showEmojis && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2"
                  >
                    <div className="flex flex-wrap gap-1">
                      {moodEmojis.map((emoji) => (
                        <button
                          key={emoji}
                          onClick={() => {
                            setInputValue((prev) => prev + emoji);
                            setShowEmojis(false);
                            inputRef.current?.focus();
                          }}
                          className="text-xl hover:scale-125 transition-transform p-1"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative h-14 w-14 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="h-6 w-6 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="h-6 w-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unread Badge */}
        <AnimatePresence>
          {unreadCount > 0 && !isOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white"
            >
              {unreadCount}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse Animation */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-emerald-300"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Sparkle */}
        <motion.div
          className="absolute -top-1 -right-1"
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        >
          <Sparkles className="h-4 w-4 text-yellow-300" />
        </motion.div>
      </motion.button>
    </div>
  );
}
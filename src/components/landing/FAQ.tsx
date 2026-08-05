// // src/components/landing/FAQ.tsx
// 'use client';

// import React, { useState } from 'react';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Input } from '@/components/ui/input';
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from '@/components/ui/accordion';
// import {
//   Search,
//   HelpCircle,
//   ChevronDown,
//   ChevronRight,
//   MessageCircle,
//   Phone,
//   Mail,
//   ArrowRight,
//   ThumbsUp,
//   ThumbsDown,
//   Copy,
//   Check,
//   Share2,
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { cn } from '@/lib/utils';
// import Link from 'next/link';

// interface FAQItem {
//   id: string;
//   question: string;
//   answer: string;
//   category: string;
//   helpful?: number;
//   notHelpful?: number;
// }

// interface FAQCategory {
//   id: string;
//   name: string;
//   icon: any;
//   description: string;
// }

// const categories: FAQCategory[] = [
//   {
//     id: 'general',
//     name: 'General',
//     icon: HelpCircle,
//     description: 'General questions about TeleHealth Pro',
//   },
//   {
//     id: 'appointments',
//     name: 'Appointments',
//     icon: ChevronRight,
//     description: 'Booking and managing appointments',
//   },
//   {
//     id: 'consultations',
//     name: 'Consultations',
//     icon: MessageCircle,
//     description: 'Video consultations and prescriptions',
//   },
//   {
//     id: 'payment',
//     name: 'Payments',
//     icon: ChevronDown,
//     description: 'Billing, insurance, and payments',
//   },
//   {
//     id: 'technical',
//     name: 'Technical',
//     icon: Share2,
//     description: 'Technical requirements and troubleshooting',
//   },
//   {
//     id: 'privacy',
//     name: 'Privacy & Security',
//     icon: Copy,
//     description: 'Data protection and security measures',
//   },
// ];

// const faqs: FAQItem[] = [
//   {
//     id: '1',
//     question: 'What is TeleHealth Pro and how does it work?',
//     answer: 'TeleHealth Pro is a comprehensive telemedicine platform that connects patients with licensed healthcare providers through secure video consultations. Simply create an account, browse available doctors, book an appointment, and join your consultation at the scheduled time. Our platform handles everything from appointment scheduling to prescription management.',
//     category: 'general',
//     helpful: 245,
//     notHelpful: 12,
//   },
//   {
//     id: '2',
//     question: 'Is TeleHealth Pro HIPAA compliant and secure?',
//     answer: 'Yes, absolutely! TeleHealth Pro is fully HIPAA compliant and employs enterprise-grade security measures including end-to-end encryption for all video consultations, secure data storage with AES-256 encryption, two-factor authentication, regular security audits, and strict access controls. Your health information is always protected and confidential.',
//     category: 'privacy',
//     helpful: 189,
//     notHelpful: 8,
//   },
//   {
//     id: '3',
//     question: 'How do I book an appointment with a doctor?',
//     answer: "Booking an appointment is simple: 1) Sign up for a free account, 2) Browse doctors by specialty, language, or availability, 3) Select a convenient date and time slot, 4) Provide brief information about your symptoms or reason for visit, 5) Confirm your booking. You'll receive immediate confirmation and reminders via email and SMS.",
//     category: 'appointments',
//     helpful: 312,
//     notHelpful: 15,
//   },
//   {
//     id: '4',
//     question: 'What do I need for a video consultation?',
//     answer: 'For a smooth video consultation, you need: 1) A device with a camera and microphone (smartphone, tablet, or computer), 2) A stable internet connection (minimum 1 Mbps for standard quality), 3) An updated web browser (Chrome, Firefox, Safari, or Edge), 4) A quiet, well-lit environment. No additional software installation is required.',
//     category: 'technical',
//     helpful: 178,
//     notHelpful: 22,
//   },
//   {
//     id: '5',
//     question: 'Can I get a prescription through TeleHealth Pro?',
//     answer: 'Yes! After your video consultation, if the doctor determines that medication is necessary, they can issue a digital prescription. The prescription will be available in your dashboard immediately after the consultation. You can download it as a PDF, print it, or have it sent directly to your preferred pharmacy (where supported).',
//     category: 'consultations',
//     helpful: 267,
//     notHelpful: 18,
//   },
//   {
//     id: '6',
//     question: 'How much does a consultation cost?',
//     answer: 'Consultation fees vary by doctor and specialty, typically ranging from $50 to $200 per visit. Each doctor sets their own rates, which are clearly displayed before booking. We also offer subscription plans (Premium at $29/month, Enterprise at $79/month) that include unlimited consultations. Many insurance plans are accepted - check with your provider for coverage details.',
//     category: 'payment',
//     helpful: 198,
//     notHelpful: 25,
//   },
//   {
//     id: '7',
//     question: 'Can I cancel or reschedule my appointment?',
//     answer: 'Yes, you can cancel or reschedule appointments up to 2 hours before the scheduled time without any charge. For cancellations within 2 hours, a small fee may apply. You can manage all your appointments from your dashboard - just click on the appointment and select "Reschedule" or "Cancel". You\'ll receive confirmation of any changes via email.',
//     category: 'appointments',
//     helpful: 156,
//     notHelpful: 14,
//   },
//   {
//     id: '8',
//     question: 'What if I have technical issues during my consultation?',
//     answer: 'If you experience technical difficulties: 1) Try refreshing your browser, 2) Check your internet connection, 3) Switch to audio-only mode if video is unstable, 4) Use our built-in chat feature to communicate with the doctor. Our 24/7 technical support team is also available via live chat, phone (+1-555-123-4567), or email (support@telehealthpro.com) to assist you immediately.',
//     category: 'technical',
//     helpful: 134,
//     notHelpful: 19,
//   },
//   {
//     id: '9',
//     question: 'Are the doctors on TeleHealth Pro licensed and verified?',
//     answer: 'Absolutely! All doctors on our platform undergo a rigorous verification process including: 1) Medical license verification, 2) Board certification check, 3) Background screening, 4) Credential verification, 5) Peer references. We continuously monitor and re-verify credentials to ensure the highest quality of care. You can view each doctor\'s credentials on their profile.',
//     category: 'general',
//     helpful: 289,
//     notHelpful: 6,
//   },
//   {
//     id: '10',
//     question: 'How are my medical records stored and can I access them?',
//     answer: 'Your medical records are securely stored in encrypted cloud storage with multiple backups. You can access all your records anytime from your patient dashboard, including: consultation history, prescriptions, lab reports, uploaded documents, and doctor notes. You can also download, share, or print any of your records. We never share your data without your explicit consent.',
//     category: 'privacy',
//     helpful: 167,
//     notHelpful: 11,
//   },
//   {
//     id: '11',
//     question: 'Can I consult with doctors in different languages?',
//     answer: 'Yes! TeleHealth Pro supports multilingual consultations. Many of our doctors speak multiple languages including English, Spanish, French, Mandarin, Hindi, Arabic, and many more. You can filter doctors by language when searching. We also offer translation services for certain language pairs to ensure effective communication.',
//     category: 'general',
//     helpful: 145,
//     notHelpful: 9,
//   },
//   {
//     id: '12',
//     question: 'Is there a mobile app for TeleHealth Pro?',
//     answer: 'Yes! TeleHealth Pro is available as a progressive web app (PWA) that works on all devices. You can also install it on your home screen for quick access. We have dedicated mobile apps for iOS and Android coming soon. The current web platform is fully optimized for mobile use with all features available on smartphones and tablets.',
//     category: 'technical',
//     helpful: 123,
//     notHelpful: 17,
//   },
// ];

// export function FAQ() {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [activeCategory, setActiveCategory] = useState('all');
//   const [expandedItems, setExpandedItems] = useState<string[]>([]);
//   const [helpfulClicks, setHelpfulClicks] = useState<Record<string, boolean>>({});
//   const [copiedId, setCopiedId] = useState<string | null>(null);

//   const filteredFAQs = faqs.filter((faq) => {
//     const matchesSearch =
//       searchTerm === '' ||
//       faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesCategory =
//       activeCategory === 'all' || faq.category === activeCategory;

//     return matchesSearch && matchesCategory;
//   });

//   const handleCopyLink = (faqId: string) => {
//     const url = `${window.location.origin}/faq#faq-${faqId}`;
//     navigator.clipboard.writeText(url);
//     setCopiedId(faqId);
//     setTimeout(() => setCopiedId(null), 2000);
//   };

//   const handleHelpfulClick = (faqId: string, isHelpful: boolean) => {
//     setHelpfulClicks((prev) => ({ ...prev, [faqId]: isHelpful }));
//   };

//   const popularQuestions = faqs
//     .sort((a, b) => (b.helpful || 0) - (a.helpful || 0))
//     .slice(0, 5);

//   return (
//     <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
//       <div className="container mx-auto px-4">
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center max-w-3xl mx-auto mb-12"
//         >
//           <Badge className="bg-blue-100 text-blue-700 mb-4">
//             FAQ
//           </Badge>
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Frequently Asked
//             <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
//               {' '}Questions
//             </span>
//           </h2>
//           <p className="text-lg text-gray-600">
//             Find answers to common questions about our platform, services, 
//             and how to get the most out of your telehealth experience.
//           </p>
//         </motion.div>

//         {/* Search Bar */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.2 }}
//           className="max-w-2xl mx-auto mb-12"
//         >
//           <div className="relative">
//             <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
//             <Input
//               placeholder="Search for answers..."
//               className="pl-12 pr-4 py-6 text-lg rounded-xl border-2 focus:border-blue-500"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </motion.div>

//         <div className="grid lg:grid-cols-4 gap-8">
//           {/* Categories Sidebar */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.3 }}
//             className="lg:col-span-1"
//           >
//             <Card className="sticky top-24">
//               <CardContent className="p-4">
//                 <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
//                 <div className="space-y-1">
//                   <button
//                     onClick={() => setActiveCategory('all')}
//                     className={cn(
//                       'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
//                       activeCategory === 'all'
//                         ? 'bg-blue-50 text-blue-700 font-medium'
//                         : 'text-gray-600 hover:bg-gray-50'
//                     )}
//                   >
//                     All Questions
//                     <span className="float-right text-xs text-gray-400">
//                       ({faqs.length})
//                     </span>
//                   </button>
//                   {categories.map((category) => (
//                     <button
//                       key={category.id}
//                       onClick={() => setActiveCategory(category.id)}
//                       className={cn(
//                         'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
//                         activeCategory === category.id
//                           ? 'bg-blue-50 text-blue-700 font-medium'
//                           : 'text-gray-600 hover:bg-gray-50'
//                       )}
//                     >
//                       <div className="flex items-center space-x-2">
//                         <category.icon className="h-4 w-4" />
//                         <span>{category.name}</span>
//                       </div>
//                       <span className="text-xs text-gray-400 ml-6">
//                         {faqs.filter((f) => f.category === category.id).length} questions
//                       </span>
//                     </button>
//                   ))}
//                 </div>

//                 {/* Popular Questions */}
//                 <div className="mt-6 pt-6 border-t">
//                   <h3 className="font-semibold text-gray-900 mb-3">Popular Questions</h3>
//                   <div className="space-y-2">
//                     {popularQuestions.map((faq) => (
//                       <button
//                         key={faq.id}
//                         onClick={() => {
//                           setSearchTerm(faq.question);
//                           setActiveCategory('all');
//                         }}
//                         className="w-full text-left text-sm text-gray-600 hover:text-blue-600 transition-colors line-clamp-2"
//                       >
//                         {faq.question}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </motion.div>

//           {/* FAQ List */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.4 }}
//             className="lg:col-span-3"
//           >
//             {filteredFAQs.length === 0 ? (
//               <div className="text-center py-16">
//                 <HelpCircle className="h-16 w-16 mx-auto text-gray-300 mb-4" />
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                   No questions found
//                 </h3>
//                 <p className="text-gray-600 mb-4">
//                   Try adjusting your search or browse a different category
//                 </p>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     setSearchTerm('');
//                     setActiveCategory('all');
//                   }}
//                 >
//                   Clear Filters
//                 </Button>
//               </div>
//             ) : (
//               <Accordion type="multiple" className="space-y-4">
//                 {filteredFAQs.map((faq, index) => (
//                   <motion.div
//                     key={faq.id}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: index * 0.05 }}
//                     id={`faq-${faq.id}`}
//                   >
//                     <AccordionItem
//                       value={faq.id}
//                       className="border rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
//                     >
//                       <AccordionTrigger className="px-6 py-4 hover:bg-gray-50 transition-colors">
//                         <div className="flex items-start space-x-4 text-left">
//                           <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
//                             <HelpCircle className="h-4 w-4 text-blue-600" />
//                           </div>
//                           <div>
//                             <h3 className="text-lg font-semibold text-gray-900">
//                               {faq.question}
//                             </h3>
//                             <div className="flex items-center space-x-2 mt-1">
//                               <Badge variant="secondary" className="text-xs">
//                                 {categories.find((c) => c.id === faq.category)?.name}
//                               </Badge>
//                             </div>
//                           </div>
//                         </div>
//                       </AccordionTrigger>
//                       <AccordionContent className="px-6 pb-6">
//                         <div className="pl-12">
//                           <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
//                             {faq.answer}
//                           </div>

//                           {/* Action Buttons */}
//                           <div className="flex items-center justify-between mt-6 pt-4 border-t">
//                             <div className="flex items-center space-x-4">
//                               <span className="text-sm text-gray-500">
//                                 Was this helpful?
//                               </span>
//                               <button
//                                 onClick={() => handleHelpfulClick(faq.id, true)}
//                                 className={cn(
//                                   'flex items-center space-x-1 px-3 py-1 rounded-full text-sm transition-colors',
//                                   helpfulClicks[faq.id] === true
//                                     ? 'bg-green-100 text-green-700'
//                                     : 'text-gray-500 hover:bg-gray-100'
//                                 )}
//                               >
//                                 <ThumbsUp className="h-4 w-4" />
//                                 <span>{faq.helpful || 0}</span>
//                               </button>
//                               <button
//                                 onClick={() => handleHelpfulClick(faq.id, false)}
//                                 className={cn(
//                                   'flex items-center space-x-1 px-3 py-1 rounded-full text-sm transition-colors',
//                                   helpfulClicks[faq.id] === false
//                                     ? 'bg-red-100 text-red-700'
//                                     : 'text-gray-500 hover:bg-gray-100'
//                                 )}
//                               >
//                                 <ThumbsDown className="h-4 w-4" />
//                                 <span>{faq.notHelpful || 0}</span>
//                               </button>
//                             </div>

//                             <button
//                               onClick={() => handleCopyLink(faq.id)}
//                               className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
//                             >
//                               {copiedId === faq.id ? (
//                                 <>
//                                   <Check className="h-4 w-4" />
//                                   <span>Copied!</span>
//                                 </>
//                               ) : (
//                                 <>
//                                   <Copy className="h-4 w-4" />
//                                   <span>Copy link</span>
//                                 </>
//                               )}
//                             </button>
//                           </div>
//                         </div>
//                       </AccordionContent>
//                     </AccordionItem>
//                   </motion.div>
//                 ))}
//               </Accordion>
//             )}
//           </motion.div>
//         </div>

//         {/* Still Have Questions */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.6 }}
//           className="mt-16 text-center"
//         >
//           <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-12">
//             <h3 className="text-2xl font-bold text-gray-900 mb-4">
//               Still have questions?
//             </h3>
//             <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
//               Can't find the answer you're looking for? Our support team is here to help. 
//               Reach out to us through any of the channels below.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
//                 <MessageCircle className="mr-2 h-5 w-5" />
//                 Start Live Chat
//               </Button>
//               <Button size="lg" variant="outline">
//                 <Mail className="mr-2 h-5 w-5" />
//                 Email Support
//               </Button>
//               <Button size="lg" variant="outline">
//                 <Phone className="mr-2 h-5 w-5" />
//                 Call Us
//               </Button>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// src/components/landing/FAQ.tsx

// Find and REPLACE the entire component with this fixed version
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Search,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// ✅ Define FAQs OUTSIDE the component (static data)
const faqs: FAQItem[] = [
  {
    id: '1',
    question: 'What is TeleHealth Pro and how does it work?',
    answer: 'TeleHealth Pro is a comprehensive telemedicine platform that connects patients with licensed healthcare providers through secure video consultations. Simply create an account, browse available doctors, book an appointment, and join your consultation at the scheduled time.',
    category: 'general',
  },
  {
    id: '2',
    question: 'Is TeleHealth Pro HIPAA compliant and secure?',
    answer: 'Yes, absolutely! TeleHealth Pro is fully HIPAA compliant and employs enterprise-grade security measures including end-to-end encryption for all video consultations, secure data storage, and strict access controls.',
    category: 'privacy',
  },
  {
    id: '3',
    question: 'How do I book an appointment with a doctor?',
    answer: 'Booking an appointment is simple: 1) Sign up for a free account, 2) Browse doctors by specialty, 3) Select a convenient date and time slot, 4) Provide brief information about your symptoms, 5) Confirm your booking.',
    category: 'appointments',
  },
  {
    id: '4',
    question: 'What do I need for a video consultation?',
    answer: 'You need: 1) A device with camera and microphone, 2) Stable internet connection, 3) Updated web browser (Chrome, Firefox, Safari, Edge). No additional software installation is required.',
    category: 'technical',
  },
  {
    id: '5',
    question: 'Can I get a prescription through TeleHealth Pro?',
    answer: 'Yes! After your video consultation, if the doctor determines medication is necessary, they can issue a digital prescription available immediately in your dashboard.',
    category: 'consultations',
  },
  {
    id: '6',
    question: 'How much does a consultation cost?',
    answer: 'Consultation fees vary by doctor and specialty, typically ranging from $50 to $200. Each doctor sets their own rates, clearly displayed before booking. We also offer subscription plans for unlimited consultations.',
    category: 'payment',
  },
  {
    id: '7',
    question: 'Can I cancel or reschedule my appointment?',
    answer: 'Yes, you can cancel or reschedule up to 2 hours before the scheduled time without charge. Manage all appointments from your dashboard.',
    category: 'appointments',
  },
  {
    id: '8',
    question: 'What if I have technical issues during my consultation?',
    answer: 'Try refreshing your browser, checking your internet, or switching to audio-only mode. Our 24/7 support team is available via live chat or phone.',
    category: 'technical',
  },
];

const categories = [
  { id: 'all', name: 'All Questions' },
  { id: 'general', name: 'General' },
  { id: 'appointments', name: 'Appointments' },
  { id: 'consultations', name: 'Consultations' },
  { id: 'payment', name: 'Payments' },
  { id: 'technical', name: 'Technical' },
  { id: 'privacy', name: 'Privacy' },
];

export function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [mounted, setMounted] = useState(false);

  // ✅ Fix hydration: Only render after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ Stable filtered FAQs with consistent sort
  const filteredFAQs = faqs
    .filter((faq) => {
      const matchesSearch =
        searchTerm === '' ||
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory =
        activeCategory === 'all' || faq.category === activeCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => a.id.localeCompare(b.id)); // ✅ Stable sort by ID

  // ✅ Don't render motion components until mounted
  if (!mounted) {
    return (
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {faqs.slice(0, 4).map((faq) => (
              <div key={faq.id} className="border rounded-xl p-6 mb-4 bg-white">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <Badge className="bg-blue-100 text-blue-700 mb-4">FAQ</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our platform and services.
          </p>
        </motion.div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search for answers..."
              className="pl-12 h-14 rounded-xl border-2 focus:border-blue-500 text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                  : 'bg-white text-gray-600 border hover:border-blue-300 hover:text-blue-600'
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No questions found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search or select a different category
              </p>
            </div>
          ) : (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFAQs.map((faq) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <AccordionItem
                    value={faq.id}
                    className="border rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="px-6 py-4 hover:bg-gray-50 transition-colors text-left">
                      <div className="flex items-start gap-4">
                        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <HelpCircle className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {faq.question}
                          </h3>
                          <Badge variant="secondary" className="mt-1 text-xs">
                            {faq.category}
                          </Badge>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="pl-12">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          )}
        </div>

        {/* Still Have Questions */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl h-12 px-6">
                <MessageCircle className="mr-2 h-5 w-5" />
                Start Live Chat
              </Button>
              <Button variant="outline" className="rounded-xl h-12 px-6">
                <Mail className="mr-2 h-5 w-5" />
                Email Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
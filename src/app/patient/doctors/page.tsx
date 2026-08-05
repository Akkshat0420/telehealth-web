// // src/app/(patient)/doctors/page.tsx
// 'use client';

// import React, { useState, useEffect, useCallback } from 'react';
// import { useRouter } from 'next/navigation';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Slider } from '@/components/ui/slider';
// import { Checkbox } from '@/components/ui/checkbox';
// import { Label } from '@/components/ui/label';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import {
//   Sheet,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from '@/components/ui/sheet';
// import { Skeleton } from '@/components/ui/skeleton';
// import {
//   Search,
//   Filter,
//   Star,
//   Clock,
//   DollarSign,
//   MapPin,
//   Languages,
//   Award,
//   ChevronRight,
//   SlidersHorizontal,
//   X,
//   Loader2,
//   Stethoscope,
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useToast } from '@/components/ui/use-toast';
// import Link from 'next/link';
// import { debounce } from 'lodash';

// interface Doctor {
//   doctorId: string;
//   fullName: string;
//   specialization: string;
//   qualifications: string[];
//   experience: number;
//   consultationFee: number;
//   rating: number;
//   totalReviews: number;
//   languages: string[];
//   about: string;
//   profileImage?: string;
//   availableSlots: number;
//   nextAvailable: string;
// }

// const SPECIALIZATIONS = [
//   'Cardiology',
//   'Dermatology',
//   'Neurology',
//   'Pediatrics',
//   'Psychiatry',
//   'Orthopedics',
//   'General Medicine',
//   'ENT',
//   'Ophthalmology',
//   'Gynecology',
// ];

// const LANGUAGES = [
//   'English',
//   'Spanish',
//   'French',
//   'German',
//   'Hindi',
//   'Mandarin',
//   'Arabic',
// ];

// export default function PatientDoctorsPage() {
//   const router = useRouter();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(true);
//   const [doctors, setDoctors] = useState<Doctor[]>([]);
//   const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);

//   // Filters
//   const [filters, setFilters] = useState({
//     specialization: '',
//     language: '',
//     minExperience: 0,
//     maxFee: 500,
//     minRating: 0,
//     availability: false,
//   });

//   useEffect(() => {
//     fetchDoctors();
//   }, [page]);

//   useEffect(() => {
//     applyFilters();
//   }, [searchTerm, filters, doctors]);

//   const fetchDoctors = async () => {
//     try {
//       setIsLoading(true);
      
//       // Simulated API call
//       await new Promise(resolve => setTimeout(resolve, 2000));
      
//       const mockDoctors: Doctor[] = [
//         {
//           doctorId: '1',
//           fullName: 'Dr. Sarah Johnson',
//           specialization: 'Cardiology',
//           qualifications: ['MD - Cardiology', 'FACC'],
//           experience: 15,
//           consultationFee: 150,
//           rating: 4.9,
//           totalReviews: 234,
//           languages: ['English', 'Spanish'],
//           about: 'Experienced cardiologist with 15+ years of practice...',
//           availableSlots: 5,
//           nextAvailable: 'Today',
//         },
//         {
//           doctorId: '2',
//           fullName: 'Dr. Michael Brown',
//           specialization: 'Dermatology',
//           qualifications: ['MD - Dermatology', 'FAAD'],
//           experience: 12,
//           consultationFee: 120,
//           rating: 4.8,
//           totalReviews: 189,
//           languages: ['English', 'French'],
//           about: 'Board-certified dermatologist specializing in...',
//           availableSlots: 3,
//           nextAvailable: 'Tomorrow',
//         },
//         {
//           doctorId: '3',
//           fullName: 'Dr. Emily White',
//           specialization: 'Pediatrics',
//           qualifications: ['MD - Pediatrics', 'FAAP'],
//           experience: 10,
//           consultationFee: 100,
//           rating: 4.7,
//           totalReviews: 156,
//           languages: ['English'],
//           about: 'Dedicated pediatrician focused on child healthcare...',
//           availableSlots: 7,
//           nextAvailable: 'Today',
//         },
//         {
//           doctorId: '4',
//           fullName: 'Dr. James Wilson',
//           specialization: 'Neurology',
//           qualifications: ['MD - Neurology', 'PhD'],
//           experience: 20,
//           consultationFee: 200,
//           rating: 4.9,
//           totalReviews: 312,
//           languages: ['English', 'German', 'French'],
//           about: 'Senior neurologist with extensive research background...',
//           availableSlots: 2,
//           nextAvailable: 'Next week',
//         },
//         {
//           doctorId: '5',
//           fullName: 'Dr. Lisa Anderson',
//           specialization: 'General Medicine',
//           qualifications: ['MD - General Medicine'],
//           experience: 8,
//           consultationFee: 80,
//           rating: 4.6,
//           totalReviews: 98,
//           languages: ['English', 'Hindi'],
//           about: 'Compassionate general practitioner focused on...',
//           availableSlots: 10,
//           nextAvailable: 'Today',
//         },
//         {
//           doctorId: '6',
//           fullName: 'Dr. Robert Taylor',
//           specialization: 'Orthopedics',
//           qualifications: ['MD - Orthopedics', 'MS'],
//           experience: 18,
//           consultationFee: 180,
//           rating: 4.8,
//           totalReviews: 267,
//           languages: ['English'],
//           about: 'Expert orthopedic surgeon specializing in sports injuries...',
//           availableSlots: 4,
//           nextAvailable: 'Tomorrow',
//         },
//       ];

//       setDoctors(prev => page === 1 ? mockDoctors : [...prev, ...mockDoctors]);
//       setHasMore(page < 3); // Simulate pagination
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to load doctors',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const applyFilters = useCallback(() => {
//     let filtered = [...doctors];

//     // Search filter
//     if (searchTerm) {
//       const search = searchTerm.toLowerCase();
//       filtered = filtered.filter(
//         doctor =>
//           doctor.fullName.toLowerCase().includes(search) ||
//           doctor.specialization.toLowerCase().includes(search) ||
//           doctor.languages.some(lang => lang.toLowerCase().includes(search))
//       );
//     }

//     // Specialization filter
//     if (filters.specialization) {
//       filtered = filtered.filter(
//         doctor => doctor.specialization === filters.specialization
//       );
//     }

//     // Language filter
//     if (filters.language) {
//       filtered = filtered.filter(
//         doctor => doctor.languages.includes(filters.language)
//       );
//     }

//     // Experience filter
//     if (filters.minExperience > 0) {
//       filtered = filtered.filter(
//         doctor => doctor.experience >= filters.minExperience
//       );
//     }

//     // Fee filter
//     filtered = filtered.filter(
//       doctor => doctor.consultationFee <= filters.maxFee
//     );

//     // Rating filter
//     if (filters.minRating > 0) {
//       filtered = filtered.filter(
//         doctor => doctor.rating >= filters.minRating
//       );
//     }

//     // Availability filter
//     if (filters.availability) {
//       filtered = filtered.filter(
//         doctor => doctor.availableSlots > 0
//       );
//     }

//     setFilteredDoctors(filtered);
//   }, [searchTerm, filters, doctors]);

//   const handleSearch = debounce((value: string) => {
//     setSearchTerm(value);
//     setPage(1);
//   }, 300);

//   const clearFilters = () => {
//     setFilters({
//       specialization: '',
//       language: '',
//       minExperience: 0,
//       maxFee: 500,
//       minRating: 0,
//       availability: false,
//     });
//     setSearchTerm('');
//   };

//   const loadMore = () => {
//     setPage(prev => prev + 1);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//       >
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold tracking-tight">Find a Doctor</h1>
//             <p className="text-gray-500 mt-1">
//               Search and book appointments with top doctors
//             </p>
//           </div>
//           <Sheet>
//             <SheetTrigger asChild>
//               <Button variant="outline" className="lg:hidden">
//                 <Filter className="h-4 w-4 mr-2" />
//                 Filters
//               </Button>
//             </SheetTrigger>
//             <SheetContent side="left">
//               <SheetHeader>
//                 <SheetTitle>Filters</SheetTitle>
//                 <SheetDescription>
//                   Refine your doctor search
//                 </SheetDescription>
//               </SheetHeader>
//               <div className="mt-6 space-y-6">
//                 {/* Mobile filters - same as desktop */}
//                 <FilterContent
//                   filters={filters}
//                   setFilters={setFilters}
//                   clearFilters={clearFilters}
//                 />
//               </div>
//             </SheetContent>
//           </Sheet>
//         </div>
//       </motion.div>

//       {/* Search Bar */}
//       <Card>
//         <CardContent className="p-4">
//           <div className="relative">
//             <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//             <Input
//               placeholder="Search doctors by name, specialization, or language..."
//               className="pl-10 text-lg"
//               onChange={(e) => handleSearch(e.target.value)}
//             />
//           </div>
//         </CardContent>
//       </Card>

//       <div className="grid gap-6 lg:grid-cols-4">
//         {/* Filters Sidebar - Desktop */}
//         <Card className="hidden lg:block lg:col-span-1 h-fit">
//           <CardHeader>
//             <div className="flex items-center justify-between">
//               <CardTitle>Filters</CardTitle>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={clearFilters}
//               >
//                 Clear all
//               </Button>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <FilterContent
//               filters={filters}
//               setFilters={setFilters}
//               clearFilters={clearFilters}
//             />
//           </CardContent>
//         </Card>

//         {/* Doctors List */}
//         <div className="lg:col-span-3 space-y-4">
//           {/* Results Count */}
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-gray-600">
//               {filteredDoctors.length} doctors found
//             </p>
//             <Select defaultValue="rating">
//               <SelectTrigger className="w-[180px]">
//                 <SlidersHorizontal className="h-4 w-4 mr-2" />
//                 <SelectValue placeholder="Sort by" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="rating">Rating: High to Low</SelectItem>
//                 <SelectItem value="experience">Experience: High to Low</SelectItem>
//                 <SelectItem value="fee_low">Fee: Low to High</SelectItem>
//                 <SelectItem value="fee_high">Fee: High to Low</SelectItem>
//                 <SelectItem value="available">Availability</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {/* Doctor Cards */}
//           {isLoading ? (
//             <div className="space-y-4">
//               {[...Array(4)].map((_, i) => (
//                 <Card key={i}>
//                   <CardContent className="p-6">
//                     <div className="flex items-start space-x-4">
//                       <Skeleton className="h-16 w-16 rounded-full" />
//                       <div className="flex-1 space-y-2">
//                         <Skeleton className="h-6 w-48" />
//                         <Skeleton className="h-4 w-32" />
//                         <Skeleton className="h-4 w-full" />
//                         <Skeleton className="h-4 w-3/4" />
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           ) : filteredDoctors.length === 0 ? (
//             <Card>
//               <CardContent className="p-12 text-center">
//                 <Stethoscope className="h-16 w-16 mx-auto text-gray-400 mb-4" />
//                 <h3 className="text-lg font-medium text-gray-900">
//                   No doctors found
//                 </h3>
//                 <p className="text-gray-500 mt-1">
//                   Try adjusting your filters or search criteria
//                 </p>
//                 <Button
//                   variant="outline"
//                   className="mt-4"
//                   onClick={clearFilters}
//                 >
//                   Clear Filters
//                 </Button>
//               </CardContent>
//             </Card>
//           ) : (
//             <AnimatePresence>
//               {filteredDoctors.map((doctor, index) => (
//                 <motion.div
//                   key={doctor.doctorId}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: index * 0.05 }}
//                 >
//                   <Link href={`/patient/doctors/${doctor.doctorId}`}>
//                     <Card className="hover:shadow-lg transition-all cursor-pointer hover:border-blue-500">
//                       <CardContent className="p-6">
//                         <div className="flex items-start justify-between">
//                           <div className="flex items-start space-x-4 flex-1">
//                             <Avatar className="h-16 w-16">
//                               <AvatarImage src={doctor.profileImage} />
//                               <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
//                                 {doctor.fullName.split(' ').map(n => n[0]).join('')}
//                               </AvatarFallback>
//                             </Avatar>
                            
//                             <div className="flex-1">
//                               <div className="flex items-start justify-between">
//                                 <div>
//                                   <h3 className="text-lg font-semibold">
//                                     {doctor.fullName}
//                                   </h3>
//                                   <p className="text-sm text-gray-600">
//                                     {doctor.specialization}
//                                   </p>
//                                 </div>
//                                 <div className="flex items-center">
//                                   <Star className="h-5 w-5 text-yellow-500 fill-current" />
//                                   <span className="ml-1 font-semibold">{doctor.rating}</span>
//                                   <span className="text-sm text-gray-500 ml-1">
//                                     ({doctor.totalReviews})
//                                   </span>
//                                 </div>
//                               </div>

//                               <div className="mt-2 flex flex-wrap gap-2">
//                                 <Badge variant="secondary" className="flex items-center">
//                                   <Award className="h-3 w-3 mr-1" />
//                                   {doctor.experience} years exp.
//                                 </Badge>
//                                 <Badge variant="secondary" className="flex items-center">
//                                   <Languages className="h-3 w-3 mr-1" />
//                                   {doctor.languages.join(', ')}
//                                 </Badge>
//                                 {doctor.availableSlots > 0 && (
//                                   <Badge variant="secondary" className="flex items-center bg-green-50 text-green-700 border-green-200">
//                                     <Clock className="h-3 w-3 mr-1" />
//                                     {doctor.nextAvailable}
//                                   </Badge>
//                                 )}
//                               </div>

//                               <p className="text-sm text-gray-600 mt-2 line-clamp-2">
//                                 {doctor.about}
//                               </p>

//                               <div className="flex items-center justify-between mt-4">
//                                 <div className="flex items-center space-x-4">
//                                   <p className="text-lg font-bold text-blue-600">
//                                     ${doctor.consultationFee}
//                                   </p>
//                                   <p className="text-sm text-gray-500">
//                                     per consultation
//                                   </p>
//                                 </div>
//                                 <Button>
//                                   Book Appointment
//                                   <ChevronRight className="h-4 w-4 ml-1" />
//                                 </Button>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </Link>
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           )}

//           {/* Load More */}
//           {hasMore && !isLoading && filteredDoctors.length > 0 && (
//             <div className="flex justify-center pt-4">
//               <Button
//                 variant="outline"
//                 size="lg"
//                 onClick={loadMore}
//               >
//                 Load More Doctors
//               </Button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // Filter Content Component
// function FilterContent({ filters, setFilters, clearFilters }: any) {
//   return (
//     <div className="space-y-6">
//       {/* Specialization */}
//       <div>
//         <Label>Specialization</Label>
//         <Select
//           value={filters.specialization}
//           onValueChange={(value) =>
//             setFilters({ ...filters, specialization: value })
//           }
//         >
//           <SelectTrigger className="mt-1">
//             <SelectValue placeholder="All Specializations" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="">All Specializations</SelectItem>
//             {SPECIALIZATIONS.map((spec) => (
//               <SelectItem key={spec} value={spec}>
//                 {spec}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>

//       {/* Language */}
//       <div>
//         <Label>Language</Label>
//         <Select
//           value={filters.language}
//           onValueChange={(value) =>
//             setFilters({ ...filters, language: value })
//           }
//         >
//           <SelectTrigger className="mt-1">
//             <SelectValue placeholder="All Languages" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="">All Languages</SelectItem>
//             {LANGUAGES.map((lang) => (
//               <SelectItem key={lang} value={lang}>
//                 {lang}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>

//       {/* Experience */}
//       <div>
//         <Label>Minimum Experience (years)</Label>
//         <div className="mt-2">
//           <Slider
//             value={[filters.minExperience]}
//             onValueChange={([value]) =>
//               setFilters({ ...filters, minExperience: value })
//             }
//             max={30}
//             step={1}
//           />
//           <p className="text-sm text-gray-600 mt-1">
//             {filters.minExperience}+ years
//           </p>
//         </div>
//       </div>

//       {/* Consultation Fee */}
//       <div>
//         <Label>Maximum Consultation Fee ($)</Label>
//         <div className="mt-2">
//           <Slider
//             value={[filters.maxFee]}
//             onValueChange={([value]) =>
//               setFilters({ ...filters, maxFee: value })
//             }
//             max={500}
//             step={10}
//           />
//           <p className="text-sm text-gray-600 mt-1">
//             Up to ${filters.maxFee}
//           </p>
//         </div>
//       </div>

//       {/* Rating */}
//       <div>
//         <Label>Minimum Rating</Label>
//         <div className="mt-2">
//           <Slider
//             value={[filters.minRating]}
//             onValueChange={([value]) =>
//               setFilters({ ...filters, minRating: value })
//             }
//             max={5}
//             step={0.5}
//           />
//           <div className="flex items-center mt-1">
//             <Star className="h-4 w-4 text-yellow-500 fill-current" />
//             <span className="text-sm text-gray-600 ml-1">
//               {filters.minRating}+
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Availability */}
//       <div className="flex items-center space-x-2">
//         <Checkbox
//           id="availability"
//           checked={filters.availability}
//           onCheckedChange={(checked) =>
//             setFilters({ ...filters, availability: checked })
//           }
//         />
//         <Label htmlFor="availability">Available Today</Label>
//       </div>

//       <Button
//         variant="outline"
//         className="w-full"
//         onClick={clearFilters}
//       >
//         <X className="h-4 w-4 mr-2" />
//         Clear All Filters
//       </Button>
//     </div>
//   );
// }


// src/app/patient/doctors/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/components/ui/use-toast';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Search, Star, Clock, Video, ChevronRight, Stethoscope, Award, Languages, MapPin, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Doctor {
  uid: string;
  fullName: string;
  specialization: string;
  qualifications: string[];
  experience: number;
  consultationFee: number;
  rating: number;
  totalReviews: number;
  languages: string[];
  about: string;
  status: string;
  averageConsultationTime: number;
}

export default function FindDoctorsPage() {
  const { toast } = useToast();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const specialties = ['all', 'Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'General Medicine', 'Orthopedics', 'Psychiatry', 'Gynecology'];

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    filterDoctors();
  }, [search, selectedSpecialty, doctors]);

  const fetchDoctors = async () => {
    try {
      setLoading(true);

      const doctorSnapshot = await getDocs(collection(db, 'doctors'));
      const doctorsFromCollection: Doctor[] = doctorSnapshot.docs.map(doc => ({
        uid: doc.id,
        ...(doc.data() as Omit<Doctor, 'uid'>),
      }));

      const userSnapshot = await getDocs(query(collection(db, 'users'), where('role', '==', 'doctor')));
      const doctorsFromUsers: Doctor[] = userSnapshot.docs
        .filter(doc => !doctorSnapshot.docs.some(doctorDoc => doctorDoc.id === doc.id))
        .map(doc => ({
          uid: doc.id,
          ...(doc.data() as Omit<Doctor, 'uid'>),
        }));

      const mergedDoctors = [...doctorsFromCollection, ...doctorsFromUsers]
        .filter((doctor, index, self) => index === self.findIndex(item => item.uid === doctor.uid));

      const normalizedDoctors = mergedDoctors.map(doctor => ({
        ...doctor,
        fullName: doctor.fullName || 'Doctor',
        specialization: doctor.specialization || 'General Medicine',
        languages: doctor.languages || ['English'],
        experience: doctor.experience || 0,
        consultationFee: doctor.consultationFee || 0,
        rating: doctor.rating || 0,
        totalReviews: doctor.totalReviews || 0,
        averageConsultationTime: doctor.averageConsultationTime || 30,
        status: doctor.status || 'approved',
      }));

      normalizedDoctors.sort((a, b) => (b.rating || 0) - (a.rating || 0));

      setDoctors(normalizedDoctors);
      setFilteredDoctors(normalizedDoctors);
    } catch (error: any) {
      console.error('❌ Error fetching doctors:', error);
      toast({ title: 'Error', description: error.message || 'Failed to load doctors', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const filterDoctors = () => {
    let filtered = [...doctors];
    
    if (search.trim()) {
      const s = search.toLowerCase();
      filtered = filtered.filter(d => 
        (d.fullName || '').toLowerCase().includes(s) ||
        (d.specialization || '').toLowerCase().includes(s) ||
        (d.languages || []).some(l => l.toLowerCase().includes(s))
      );
    }
    
    if (selectedSpecialty !== 'all') {
      filtered = filtered.filter(d => d.specialization === selectedSpecialty);
    }
    
    setFilteredDoctors(filtered);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find a Doctor</h1>
        <p className="text-gray-500 mt-1">Book appointments with verified specialists</p>
      </div>

      {/* Search & Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input 
                placeholder="Search by name, specialty, or language..." 
                className="pl-10 h-12 rounded-xl text-base" 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {specialties.map(spec => (
                <Badge 
                  key={spec} 
                  className={`cursor-pointer px-4 py-2 text-sm font-medium transition-all ${
                    selectedSpecialty === spec 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-white text-gray-600 border hover:border-blue-300 hover:text-blue-600'
                  }`} 
                  onClick={() => setSelectedSpecialty(spec)}
                >
                  {spec === 'all' ? '🔍 All Specialties' : spec}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Skeleton className="h-16 w-16 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredDoctors.length === 0 ? (
        <Card>
          <CardContent className="p-16 text-center">
            <Stethoscope className="h-16 w-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No doctors found</h3>
            <p className="text-gray-500 mb-4">
              {doctors.length === 0 
                ? 'No doctors have been approved yet. Please check back later.' 
                : 'Try adjusting your search or filter criteria.'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <p className="text-sm text-gray-600">{filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <motion.div key={doctor.uid} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Link href={`/patient/doctors/${doctor.uid}`}>
                  <Card className="hover:shadow-xl transition-all cursor-pointer h-full border-2 hover:border-blue-300">
                    <CardContent className="p-6">
                      {/* Doctor Header */}
                      <div className="flex items-start space-x-4 mb-4">
                        <Avatar className="h-16 w-16">
                          <AvatarFallback className="bg-blue-100 text-blue-600 text-xl font-bold">
                            {(doctor.fullName || 'D').charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900">{doctor.fullName || 'Doctor'}</h3>
                          <p className="text-sm text-blue-600 font-medium">{doctor.specialization || 'Specialist'}</p>
                          <div className="flex items-center mt-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="ml-1 font-semibold">{doctor.rating?.toFixed(1) || '0.0'}</span>
                            <span className="text-xs text-gray-500 ml-1">({doctor.totalReviews || 0} reviews)</span>
                          </div>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Award className="h-4 w-4 mr-2 text-gray-400" />
                          <span>{doctor.experience || 0} years experience</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Languages className="h-4 w-4 mr-2 text-gray-400" />
                          <span>{(doctor.languages || ['English']).join(', ')}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-2 text-gray-400" />
                          <span>{doctor.averageConsultationTime || 30} min consultation</span>
                        </div>
                      </div>

                      {doctor.about && (
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{doctor.about}</p>
                      )}

                      {/* Fee & Book Button */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                          <span className="text-2xl font-bold text-blue-600">${doctor.consultationFee || 0}</span>
                          <span className="text-sm text-gray-500 ml-1">/visit</span>
                        </div>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          <Video className="h-4 w-4 mr-2" />
                          Book Now
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
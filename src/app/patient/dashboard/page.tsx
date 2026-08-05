// // src/app/(patient)/dashboard/page.tsx
// 'use client';

// import React, { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Skeleton } from '@/components/ui/skeleton';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// //import { Progress } from '@/components/ui/progress';
// import {
//   Calendar,
//   Clock,
//   Video,
//   FileText,
//   Pill,
//   Activity,
//   Heart,
//   Bell,
//   ChevronRight,
//   Search,
//   Star,
//   Phone,
//   MessageSquare,
//   AlertCircle,
//   CheckCircle2,
//   TrendingUp,
//   Plus,
//   User,
//   Settings,
// } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { useToast } from '@/components/ui/use-toast';
// import { format, isToday, isTomorrow, parseISO } from 'date-fns';
// import Link from 'next/link';

// interface DashboardStats {
//   upcomingAppointments: number;
//   completedConsultations: number;
//   activePrescriptions: number;
//   medicalRecords: number;
//   totalSpent: number;
//   healthScore: number;
// }

// interface UpcomingAppointment {
//   appointmentId: string;
//   doctorName: string;
//   doctorSpecialization: string;
//   doctorImage?: string;
//   date: string;
//   time: string;
//   status: string;
//   type: string;
//   meetingRoomId: string;
// }

// export default function PatientDashboardPage() {
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(true);
//   const [stats, setStats] = useState<DashboardStats>({
//     upcomingAppointments: 2,
//     completedConsultations: 15,
//     activePrescriptions: 3,
//     medicalRecords: 8,
//     totalSpent: 450,
//     healthScore: 85,
//   });
//   const [upcomingAppointments, setUpcomingAppointments] = useState<UpcomingAppointment[]>([]);
//   const [recentPrescriptions, setRecentPrescriptions] = useState<any[]>([]);
//   const [recommendedDoctors, setRecommendedDoctors] = useState<any[]>([]);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       setIsLoading(true);
      
//       // Simulated API calls
//       await new Promise(resolve => setTimeout(resolve, 1500));

//       setUpcomingAppointments([
//         {
//           appointmentId: '1',
//           doctorName: 'Dr. Sarah Johnson',
//           doctorSpecialization: 'Cardiologist',
//           date: new Date().toISOString(),
//           time: '10:00 AM',
//           status: 'confirmed',
//           type: 'video',
//           meetingRoomId: 'room_123',
//         },
//         {
//           appointmentId: '2',
//           doctorName: 'Dr. Michael Brown',
//           doctorSpecialization: 'Dermatologist',
//           date: new Date(Date.now() + 86400000).toISOString(),
//           time: '02:30 PM',
//           status: 'pending',
//           type: 'video',
//           meetingRoomId: 'room_456',
//         },
//       ]);

//       setRecentPrescriptions([
//         {
//           prescriptionId: '1',
//           doctorName: 'Dr. Emily White',
//           date: '2024-01-15',
//           medications: ['Amoxicillin 500mg', 'Ibuprofen 400mg'],
//           status: 'active',
//         },
//         {
//           prescriptionId: '2',
//           doctorName: 'Dr. James Wilson',
//           date: '2024-01-10',
//           medications: ['Cetirizine 10mg'],
//           status: 'completed',
//         },
//       ]);

//       setRecommendedDoctors([
//         {
//           doctorId: '1',
//           name: 'Dr. Lisa Anderson',
//           specialization: 'General Physician',
//           rating: 4.9,
//           experience: 12,
//           consultationFee: 100,
//           image: null,
//         },
//         {
//           doctorId: '2',
//           name: 'Dr. Robert Taylor',
//           specialization: 'Neurologist',
//           rating: 4.8,
//           experience: 15,
//           consultationFee: 150,
//           image: null,
//         },
//       ]);
//     } catch (error) {
//       console.error('Error fetching dashboard:', error);
//       toast({
//         title: 'Error',
//         description: 'Failed to load dashboard data',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Welcome Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="flex items-center justify-between"
//       >
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">
//             Welcome back, John!
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Here's your health overview
//           </p>
//         </div>
//         <div className="flex items-center space-x-3">
//           <Link href="/patient/doctors">
//             <Button>
//               <Search className="h-4 w-4 mr-2" />
//               Find a Doctor
//             </Button>
//           </Link>
//           <Button variant="outline" size="icon">
//             <Bell className="h-4 w-4" />
//           </Button>
//         </div>
//       </motion.div>

//       {/* Health Score Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.1 }}
//       >
//         <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <div className="flex items-center space-x-2 mb-2">
//                   <Heart className="h-6 w-6" />
//                   <h3 className="text-xl font-semibold">Health Score</h3>
//                 </div>
//                 <p className="text-4xl font-bold">{stats.healthScore}%</p>
//                 <p className="text-blue-200 mt-1">Excellent</p>
//               </div>
//               <div className="text-right">
//                 <div className="space-y-2">
//                   <div className="flex items-center space-x-2">
//                     <CheckCircle2 className="h-4 w-4 text-green-400" />
//                     <span className="text-sm">Regular checkups</span>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <CheckCircle2 className="h-4 w-4 text-green-400" />
//                     <span className="text-sm">Active lifestyle</span>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <AlertCircle className="h-4 w-4 text-yellow-400" />
//                     <span className="text-sm">Schedule follow-up</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </motion.div>

//       {/* Stats Grid */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//         {isLoading ? (
//           <>
//             {[...Array(4)].map((_, i) => (
//               <Card key={i}>
//                 <CardHeader className="pb-2">
//                   <Skeleton className="h-4 w-24" />
//                 </CardHeader>
//                 <CardContent>
//                   <Skeleton className="h-8 w-16 mb-2" />
//                   <Skeleton className="h-3 w-20" />
//                 </CardContent>
//               </Card>
//             ))}
//           </>
//         ) : (
//           <>
//             {[
//               {
//                 title: 'Upcoming Appointments',
//                 value: stats.upcomingAppointments,
//                 icon: Calendar,
//                 color: 'text-blue-600',
//                 bgColor: 'bg-blue-100',
//                 link: '/patient/appointments',
//               },
//               {
//                 title: 'Active Prescriptions',
//                 value: stats.activePrescriptions,
//                 icon: Pill,
//                 color: 'text-green-600',
//                 bgColor: 'bg-green-100',
//                 link: '/patient/prescriptions',
//               },
//               {
//                 title: 'Medical Records',
//                 value: stats.medicalRecords,
//                 icon: FileText,
//                 color: 'text-purple-600',
//                 bgColor: 'bg-purple-100',
//                 link: '/patient/medical-records',
//               },
//               {
//                 title: 'Total Consultations',
//                 value: stats.completedConsultations,
//                 icon: Activity,
//                 color: 'text-orange-600',
//                 bgColor: 'bg-orange-100',
//                 link: '/patient/appointments',
//               },
//             ].map((stat, index) => (
//               <motion.div
//                 key={stat.title}
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.1 * (index + 1) }}
//               >
//                 <Link href={stat.link}>
//                   <Card className="hover:shadow-lg transition-shadow cursor-pointer">
//                     <CardHeader className="flex flex-row items-center justify-between pb-2">
//                       <CardTitle className="text-sm font-medium text-gray-500">
//                         {stat.title}
//                       </CardTitle>
//                       <div className={`p-2 rounded-lg ${stat.bgColor}`}>
//                         <stat.icon className={`h-4 w-4 ${stat.color}`} />
//                       </div>
//                     </CardHeader>
//                     <CardContent>
//                       <div className="text-2xl font-bold">{stat.value}</div>
//                       <p className="text-xs text-gray-500 mt-1">
//                         View details
//                       </p>
//                     </CardContent>
//                   </Card>
//                 </Link>
//               </motion.div>
//             ))}
//           </>
//         )}
//       </div>

//       {/* Main Content Grid */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         {/* Upcoming Appointments */}
//         <div className="lg:col-span-2 space-y-6">
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <CardTitle>Upcoming Appointments</CardTitle>
//                   <CardDescription>
//                     Your scheduled consultations
//                   </CardDescription>
//                 </div>
//                 <Link href="/patient/appointments">
//                   <Button variant="outline" size="sm">
//                     View All
//                     <ChevronRight className="h-4 w-4 ml-1" />
//                   </Button>
//                 </Link>
//               </div>
//             </CardHeader>
//             <CardContent>
//               {isLoading ? (
//                 <div className="space-y-4">
//                   {[...Array(2)].map((_, i) => (
//                     <Skeleton key={i} className="h-24 w-full" />
//                   ))}
//                 </div>
//               ) : upcomingAppointments.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900">
//                     No upcoming appointments
//                   </h3>
//                   <p className="text-gray-500 mt-1">
//                     Book an appointment with a doctor
//                   </p>
//                   <Link href="/patient/doctors">
//                     <Button className="mt-4">
//                       <Search className="h-4 w-4 mr-2" />
//                       Find a Doctor
//                     </Button>
//                   </Link>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {upcomingAppointments.map((appointment, index) => (
//                     <motion.div
//                       key={appointment.appointmentId}
//                       initial={{ opacity: 0, x: -20 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       transition={{ delay: index * 0.1 }}
//                       className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                     >
//                       <div className="flex items-center space-x-4">
//                         <Avatar className="h-12 w-12">
//                           <AvatarImage src={appointment.doctorImage} />
//                           <AvatarFallback className="bg-blue-100 text-blue-600">
//                             {appointment.doctorName.split(' ').map(n => n[0]).join('')}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div>
//                           <h4 className="font-medium">{appointment.doctorName}</h4>
//                           <p className="text-sm text-gray-600">
//                             {appointment.doctorSpecialization}
//                           </p>
//                           <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
//                             <Clock className="h-3 w-3" />
//                             <span>
//                               {format(parseISO(appointment.date), 'MMM dd, yyyy')} at {appointment.time}
//                             </span>
//                             <span>•</span>
//                             {appointment.type === 'video' ? (
//                               <Video className="h-3 w-3" />
//                             ) : (
//                               <Phone className="h-3 w-3" />
//                             )}
//                             <span className="capitalize">{appointment.type}</span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="flex items-center space-x-3">
//                         <Badge
//                           variant={
//                             appointment.status === 'confirmed'
//                               ? 'default'
//                               : appointment.status === 'pending'
//                               ? 'secondary'
//                               : 'outline'
//                           }
//                         >
//                           {appointment.status}
//                         </Badge>

//                         {appointment.status === 'confirmed' && (
//                           <Link href={`/consultation/${appointment.appointmentId}`}>
//                             <Button size="sm">
//                               <Video className="h-4 w-4 mr-1" />
//                               Join
//                             </Button>
//                           </Link>
//                         )}

//                         <Link href={`/patient/appointments/${appointment.appointmentId}`}>
//                           <Button variant="ghost" size="sm">
//                             Details
//                           </Button>
//                         </Link>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Recent Prescriptions */}
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <CardTitle>Recent Prescriptions</CardTitle>
//                   <CardDescription>
//                     Your active and past prescriptions
//                   </CardDescription>
//                 </div>
//                 <Link href="/patient/prescriptions">
//                   <Button variant="outline" size="sm">
//                     View All
//                     <ChevronRight className="h-4 w-4 ml-1" />
//                   </Button>
//                 </Link>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {recentPrescriptions.map((prescription, index) => (
//                   <div
//                     key={prescription.prescriptionId}
//                     className="flex items-center justify-between p-4 bg-white rounded-lg border"
//                   >
//                     <div className="flex items-center space-x-4">
//                       <div className={`p-2 rounded-lg ${
//                         prescription.status === 'active' 
//                           ? 'bg-green-100' 
//                           : 'bg-gray-100'
//                       }`}>
//                         <Pill className={`h-5 w-5 ${
//                           prescription.status === 'active'
//                             ? 'text-green-600'
//                             : 'text-gray-600'
//                         }`} />
//                       </div>
//                       <div>
//                         <h4 className="font-medium">
//                           Dr. {prescription.doctorName}
//                         </h4>
//                         <p className="text-sm text-gray-600">
//                           {prescription.medications.join(', ')}
//                         </p>
//                         <p className="text-xs text-gray-500 mt-1">
//                           {format(parseISO(prescription.date), 'MMM dd, yyyy')}
//                         </p>
//                       </div>
//                     </div>
//                     <Badge variant={prescription.status === 'active' ? 'default' : 'secondary'}>
//                       {prescription.status}
//                     </Badge>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Right Sidebar */}
//         <div className="space-y-6">
//           {/* Quick Actions */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               <Link href="/patient/doctors">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Search className="h-4 w-4 mr-2" />
//                   Find a Doctor
//                 </Button>
//               </Link>
//               <Link href="/patient/appointments/new">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Calendar className="h-4 w-4 mr-2" />
//                   Book Appointment
//                 </Button>
//               </Link>
//               <Link href="/patient/medical-records/upload">
//                 <Button variant="outline" className="w-full justify-start">
//                   <FileText className="h-4 w-4 mr-2" />
//                   Upload Medical Records
//                 </Button>
//               </Link>
//               <Link href="/patient/prescriptions">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Pill className="h-4 w-4 mr-2" />
//                   View Prescriptions
//                 </Button>
//               </Link>
//             </CardContent>
//           </Card>

//           {/* Recommended Doctors */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Recommended Doctors</CardTitle>
//               <CardDescription>Based on your preferences</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {recommendedDoctors.map((doctor) => (
//                   <Link
//                     key={doctor.doctorId}
//                     href={`/patient/doctors/${doctor.doctorId}`}
//                   >
//                     <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
//                       <Avatar>
//                         <AvatarFallback className="bg-blue-100 text-blue-600">
//                           {doctor.name.split(' ').map((n: string) => n[0]).join('')}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div className="flex-1 min-w-0">
//                         <p className="font-medium text-sm truncate">
//                           {doctor.name}
//                         </p>
//                         <p className="text-xs text-gray-600">
//                           {doctor.specialization}
//                         </p>
//                         <div className="flex items-center space-x-2 mt-1">
//                           <div className="flex items-center">
//                             <Star className="h-3 w-3 text-yellow-500 fill-current" />
//                             <span className="text-xs ml-1">{doctor.rating}</span>
//                           </div>
//                           <span className="text-xs text-gray-400">•</span>
//                           <span className="text-xs text-gray-600">
//                             {doctor.experience} yrs
//                           </span>
//                           <span className="text-xs text-gray-400">•</span>
//                           <span className="text-xs font-medium text-green-600">
//                             ${doctor.consultationFee}
//                           </span>
//                         </div>
//                       </div>
//                       <ChevronRight className="h-4 w-4 text-gray-400" />
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Health Tips */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Health Tips</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {[
//                   {
//                     tip: 'Stay Hydrated',
//                     description: 'Drink at least 8 glasses of water daily',
//                     icon: Activity,
//                   },
//                   {
//                     tip: 'Regular Exercise',
//                     description: '30 minutes of physical activity recommended',
//                     icon: Heart,
//                   },
//                   {
//                     tip: 'Healthy Diet',
//                     description: 'Include more fruits and vegetables in your diet',
//                     icon: TrendingUp,
//                   },
//                 ].map((item, index) => (
//                   <div key={index} className="flex items-start space-x-3">
//                     <div className="p-2 rounded-lg bg-blue-50">
//                       <item.icon className="h-4 w-4 text-blue-600" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-sm">{item.tip}</p>
//                       <p className="text-xs text-gray-600">{item.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/app/patient/dashboard/page.tsx
// 'use client';

// import React, { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';
// import { Skeleton } from '@/components/ui/skeleton';
// import { useToast } from '@/components/ui/use-toast';
// import { useProfile } from '@/hooks/useProfile';
// import { useAppointments } from '@/hooks/useAppointments';
// import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
// import { db } from '@/lib/firebase/config';
// import {
//   Calendar, Clock, Video, FileText, Pill, Activity,
//   Heart, Bell, ChevronRight, Search, Star, Phone,
//   MessageSquare, AlertCircle, CheckCircle2, TrendingUp,
//   Plus, User, Settings, Loader2,
// } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { format, parseISO } from 'date-fns';
// import Link from 'next/link';

// export default function PatientDashboardPage() {
//   const router = useRouter();
//   const { toast } = useToast();
//   const { user, profile, loading: profileLoading } = useProfile();
//   const { appointments, stats, loading: appointmentsLoading } = useAppointments(
//     user?.uid || '', 
//     'patient'
//   );

//   const [prescriptions, setPrescriptions] = useState<any[]>([]);
//   const [recommendedDoctors, setRecommendedDoctors] = useState<any[]>([]);
//   const [prescriptionsLoading, setPrescriptionsLoading] = useState(true);
//   const [doctorsLoading, setDoctorsLoading] = useState(true);

//   // Redirect if not patient
//   useEffect(() => {
//     if (!profileLoading && profile && profile.role !== 'patient') {
//       router.push('/login');
//     }
//   }, [profile, profileLoading, router]);

//   // Fetch real prescriptions
//   useEffect(() => {
//     if (!user?.uid) return;

//     const q = query(
//       collection(db, 'prescriptions'),
//       where('patientId', '==', user.uid),
//       orderBy('createdAt', 'desc')
//     );

//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const prescriptionData = snapshot.docs.map(doc => ({
//         prescriptionId: doc.id,
//         ...doc.data(),
//       }));
//       setPrescriptions(prescriptionData);
//       setPrescriptionsLoading(false);
//     }, (error) => {
//       console.error('Error fetching prescriptions:', error);
//       setPrescriptionsLoading(false);
//     });

//     return () => unsubscribe();
//   }, [user?.uid]);

//   // Fetch recommended doctors (approved doctors)
//   useEffect(() => {
//     const q = query(
//       collection(db, 'doctors'),
//       where('status', '==', 'approved'),
//       orderBy('rating', 'desc')
//     );
//    useEffect(() => {
//   if (!user?.uid) return;
  
//   const q = query(
//     collection(db, 'prescriptions'),
//     where('patientId', '==', user.uid),
//     orderBy('createdAt', 'desc')
//   );
  
//   const unsubscribe = onSnapshot(q, (snapshot) => {
//     setPrescriptions(snapshot.docs.map(doc => ({ prescriptionId: doc.id, ...doc.data() })));
//   });
  
//   return () => unsubscribe();
// }, [user?.uid]);
//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const doctorData = snapshot.docs.slice(0, 4).map(doc => ({
//         doctorId: doc.id,
//         ...doc.data(),
//       }));
//       setRecommendedDoctors(doctorData);
//       setDoctorsLoading(false);
//     }, (error) => {
//       console.error('Error fetching doctors:', error);
//       setDoctorsLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   const isLoading = profileLoading || appointmentsLoading;

//   // Get upcoming appointments
//   const upcomingAppointments = appointments
//     .filter(a => ['pending', 'confirmed', 'in_progress'].includes(a.status))
//     .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())
//     .slice(0, 3);

//   // Active prescriptions
//   const activePrescriptions = prescriptions.filter(p => p.status === 'active');

//   if (profileLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-[60vh]">
//         <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Welcome Header - REAL USER DATA */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="flex items-center justify-between"
//       >
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">
//             Welcome back, {profile?.fullName?.split(' ')[0] || 'Patient'}!
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Here's your health overview
//           </p>
//         </div>
//         <div className="flex items-center space-x-3">
//           <Link href="/patient/doctors">
//             <Button>
//               <Search className="h-4 w-4 mr-2" />
//               Find a Doctor
//             </Button>
//           </Link>
//           <Button variant="outline" size="icon">
//             <Bell className="h-4 w-4" />
//           </Button>
//         </div>
//       </motion.div>

//       {/* Health Score Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.1 }}
//       >
//         <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
//           <CardContent className="p-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <div className="flex items-center space-x-2 mb-2">
//                   <Heart className="h-6 w-6" />
//                   <h3 className="text-xl font-semibold">Health Summary</h3>
//                 </div>
//                 <div className="space-y-1">
//                   <p className="text-3xl font-bold">{stats.total} Appointments</p>
//                   <p className="text-blue-200">{stats.completed} completed</p>
//                 </div>
//               </div>
//               <div className="text-right">
//                 <div className="space-y-2">
//                   <div className="flex items-center space-x-2">
//                     <CheckCircle2 className="h-4 w-4 text-green-400" />
//                     <span className="text-sm">{activePrescriptions.length} active prescriptions</span>
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <CheckCircle2 className="h-4 w-4 text-green-400" />
//                     <span className="text-sm">{stats.pending || 0} upcoming</span>
//                   </div>
//                   {stats.pending > 0 && (
//                     <div className="flex items-center space-x-2">
//                       <AlertCircle className="h-4 w-4 text-yellow-400" />
//                       <span className="text-sm">{stats.pending} pending confirmation</span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </motion.div>

//       {/* Stats Grid - REAL DATA */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//         {isLoading ? (
//           [...Array(4)].map((_, i) => (
//             <Card key={i}>
//               <CardHeader className="pb-2">
//                 <Skeleton className="h-4 w-24" />
//               </CardHeader>
//               <CardContent>
//                 <Skeleton className="h-8 w-16 mb-2" />
//                 <Skeleton className="h-3 w-20" />
//               </CardContent>
//             </Card>
//           ))
//         ) : (
//           <>
//             <Link href="/patient/appointments">
//               <Card className="hover:shadow-lg transition-shadow cursor-pointer">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">Upcoming Appointments</CardTitle>
//                   <div className="p-2 rounded-lg bg-blue-100">
//                     <Calendar className="h-4 w-4 text-blue-600" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.today}</div>
//                   <p className="text-xs text-gray-500 mt-1">View details</p>
//                 </CardContent>
//               </Card>
//             </Link>

//             <Link href="/patient/prescriptions">
//               <Card className="hover:shadow-lg transition-shadow cursor-pointer">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">Active Prescriptions</CardTitle>
//                   <div className="p-2 rounded-lg bg-green-100">
//                     <Pill className="h-4 w-4 text-green-600" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{activePrescriptions.length}</div>
//                   <p className="text-xs text-gray-500 mt-1">View details</p>
//                 </CardContent>
//               </Card>
//             </Link>

//             <Link href="/patient/medical-records">
//               <Card className="hover:shadow-lg transition-shadow cursor-pointer">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">Medical Records</CardTitle>
//                   <div className="p-2 rounded-lg bg-purple-100">
//                     <FileText className="h-4 w-4 text-purple-600" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{profile?.medicalRecords || 0}</div>
//                   <p className="text-xs text-gray-500 mt-1">View details</p>
//                 </CardContent>
//               </Card>
//             </Link>

//             <Link href="/patient/appointments">
//               <Card className="hover:shadow-lg transition-shadow cursor-pointer">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">Total Consultations</CardTitle>
//                   <div className="p-2 rounded-lg bg-orange-100">
//                     <Activity className="h-4 w-4 text-orange-600" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.completed}</div>
//                   <p className="text-xs text-gray-500 mt-1">View details</p>
//                 </CardContent>
//               </Card>
//             </Link>
//           </>
//         )}
//       </div>

//       {/* Main Content Grid */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         {/* Upcoming Appointments - REAL DATA */}
//         <div className="lg:col-span-2 space-y-6">
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <CardTitle>Upcoming Appointments</CardTitle>
//                   <CardDescription>Your scheduled consultations</CardDescription>
//                 </div>
//                 <Link href="/patient/appointments">
//                   <Button variant="outline" size="sm">
//                     View All
//                     <ChevronRight className="h-4 w-4 ml-1" />
//                   </Button>
//                 </Link>
//               </div>
//             </CardHeader>
//             <CardContent>
//               {isLoading ? (
//                 <div className="space-y-4">
//                   {[...Array(2)].map((_, i) => (
//                     <Skeleton key={i} className="h-24 w-full" />
//                   ))}
//                 </div>
//               ) : upcomingAppointments.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900">No upcoming appointments</h3>
//                   <p className="text-gray-500 mt-1">Book an appointment with a doctor</p>
//                   <Link href="/patient/doctors">
//                     <Button className="mt-4">
//                       <Search className="h-4 w-4 mr-2" /> Find a Doctor
//                     </Button>
//                   </Link>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {upcomingAppointments.map((appointment) => (
//                     <div
//                       key={appointment.appointmentId}
//                       className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                     >
//                       <div className="flex items-center space-x-4">
//                         <Avatar className="h-12 w-12">
//                           <AvatarFallback className="bg-blue-100 text-blue-600">
//                             {(appointment.doctorName || 'D').charAt(0)}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div>
//                           <h4 className="font-medium">{appointment.doctorName || 'Doctor'}</h4>
//                           <p className="text-sm text-gray-600">
//                             {appointment.doctorSpecialization || 'Specialist'}
//                           </p>
//                           <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
//                             <Clock className="h-3 w-3" />
//                             <span>{appointment.date} at {appointment.time}</span>
//                             <span>•</span>
//                             {appointment.type === 'video' ? (
//                               <Video className="h-3 w-3" />
//                             ) : (
//                               <Phone className="h-3 w-3" />
//                             )}
//                             <span className="capitalize">{appointment.type}</span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="flex items-center space-x-3">
//                         <Badge variant={
//                           appointment.status === 'confirmed' ? 'default' :
//                           appointment.status === 'pending' ? 'secondary' : 'outline'
//                         }>
//                           {appointment.status}
//                         </Badge>

//                         {appointment.status === 'confirmed' && (
//                           <Link href={`/consultation/${appointment.appointmentId}`}>
//                             <Button size="sm">
//                               <Video className="h-4 w-4 mr-1" /> Join
//                             </Button>
//                           </Link>
//                         )}

//                         <Link href={`/patient/appointments/${appointment.appointmentId}`}>
//                           <Button variant="ghost" size="sm">Details</Button>
//                         </Link>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Recent Prescriptions - REAL DATA */}
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <CardTitle>Recent Prescriptions</CardTitle>
//                   <CardDescription>Your active and past prescriptions</CardDescription>
//                 </div>
//                 <Link href="/patient/prescriptions">
//                   <Button variant="outline" size="sm">
//                     View All
//                     <ChevronRight className="h-4 w-4 ml-1" />
//                   </Button>
//                 </Link>
//               </div>
//             </CardHeader>
//             <CardContent>
//               {prescriptionsLoading ? (
//                 <div className="space-y-4">
//                   {[...Array(2)].map((_, i) => (
//                     <Skeleton key={i} className="h-20 w-full" />
//                   ))}
//                 </div>
//               ) : prescriptions.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Pill className="h-12 w-12 mx-auto text-gray-400 mb-4" />
//                   <p className="text-gray-500">No prescriptions yet</p>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {prescriptions.slice(0, 3).map((prescription) => (
//                     <div
//                       key={prescription.prescriptionId}
//                       className="flex items-center justify-between p-4 bg-white rounded-lg border"
//                     >
//                       <div className="flex items-center space-x-4">
//                         <div className={`p-2 rounded-lg ${
//                           prescription.status === 'active' ? 'bg-green-100' : 'bg-gray-100'
//                         }`}>
//                           <Pill className={`h-5 w-5 ${
//                             prescription.status === 'active' ? 'text-green-600' : 'text-gray-600'
//                           }`} />
//                         </div>
//                         <div>
//                           <h4 className="font-medium">Dr. {prescription.doctorName || 'Doctor'}</h4>
//                           <p className="text-sm text-gray-600">
//                             {prescription.diagnosis || 'Prescription'}
//                           </p>
//                           <p className="text-xs text-gray-500 mt-1">
//                             {prescription.createdAt ? format(parseISO(prescription.createdAt), 'MMM dd, yyyy') : 'Recent'}
//                           </p>
//                         </div>
//                       </div>
//                       <div className="flex items-center space-x-2">
//                         <Badge variant={prescription.status === 'active' ? 'default' : 'secondary'}>
//                           {prescription.status || 'active'}
//                         </Badge>
//                         {prescription.pdfUrl && (
//                           <a href={prescription.pdfUrl} target="_blank" rel="noopener noreferrer">
//                             <Button variant="ghost" size="sm">
//                               <FileText className="h-4 w-4" />
//                             </Button>
//                           </a>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         </div>

//         {/* Right Sidebar */}
//         <div className="space-y-6">
//           {/* Quick Actions */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               <Link href="/patient/doctors">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Search className="h-4 w-4 mr-2" /> Find a Doctor
//                 </Button>
//               </Link>
//               <Link href="/patient/doctors">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Calendar className="h-4 w-4 mr-2" /> Book Appointment
//                 </Button>
//               </Link>
//               <Link href="/patient/medical-records">
//                 <Button variant="outline" className="w-full justify-start">
//                   <FileText className="h-4 w-4 mr-2" /> Upload Medical Records
//                 </Button>
//               </Link>
//               <Link href="/patient/prescriptions">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Pill className="h-4 w-4 mr-2" /> View Prescriptions
//                 </Button>
//               </Link>
//             </CardContent>
//           </Card>

//           {/* Recommended Doctors - REAL DATA */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Top Rated Doctors</CardTitle>
//               <CardDescription>Highest rated specialists</CardDescription>
//             </CardHeader>
//             <CardContent>
//               {doctorsLoading ? (
//                 <div className="space-y-4">
//                   {[...Array(3)].map((_, i) => (
//                     <Skeleton key={i} className="h-16 w-full" />
//                   ))}
//                 </div>
//               ) : recommendedDoctors.length === 0 ? (
//                 <p className="text-sm text-gray-500 text-center py-4">No doctors available</p>
//               ) : (
//                 <div className="space-y-4">
//                   {recommendedDoctors.map((doctor) => (
//                     <Link key={doctor.doctorId} href={`/patient/doctors/${doctor.doctorId}`}>
//                       <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
//                         <Avatar>
//                           <AvatarFallback className="bg-blue-100 text-blue-600">
//                             {(doctor.fullName || 'D').charAt(0)}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div className="flex-1 min-w-0">
//                           <p className="font-medium text-sm truncate">{doctor.fullName || 'Doctor'}</p>
//                           <p className="text-xs text-gray-600">{doctor.specialization || 'Specialist'}</p>
//                           <div className="flex items-center space-x-2 mt-1">
//                             <div className="flex items-center">
//                               <Star className="h-3 w-3 text-yellow-500 fill-current" />
//                               <span className="text-xs ml-1">{doctor.rating?.toFixed(1) || '0.0'}</span>
//                             </div>
//                             <span className="text-xs text-gray-400">•</span>
//                             <span className="text-xs text-gray-600">{doctor.experience || 0} yrs</span>
//                             <span className="text-xs text-gray-400">•</span>
//                             <span className="text-xs font-medium text-green-600">
//                               ${doctor.consultationFee || 0}
//                             </span>
//                           </div>
//                         </div>
//                         <ChevronRight className="h-4 w-4 text-gray-400" />
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Profile Card */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Your Profile</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="flex items-center space-x-3 mb-4">
//                 <Avatar className="h-12 w-12">
//                   <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
//                     {(profile?.fullName || 'P').charAt(0)}
//                   </AvatarFallback>
//                 </Avatar>
//                 <div>
//                   <p className="font-semibold">{profile?.fullName || 'Patient'}</p>
//                   <p className="text-sm text-gray-500">{profile?.email || ''}</p>
//                 </div>
//               </div>
//               <div className="space-y-2 text-sm">
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Phone</span>
//                   <span className="font-medium">{profile?.phoneNumber || 'N/A'}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Date of Birth</span>
//                   <span className="font-medium">{profile?.dateOfBirth || 'N/A'}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Gender</span>
//                   <span className="font-medium capitalize">{profile?.gender || 'N/A'}</span>
//                 </div>
//               </div>
//               <Link href="/patient/profile">
//                 <Button variant="outline" className="w-full mt-4">
//                   <Settings className="h-4 w-4 mr-2" /> Edit Profile
//                 </Button>
//               </Link>
//             </CardContent>
//           </Card>

//           {/* Health Tips */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Health Tips</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {[
//                   { tip: 'Stay Hydrated', description: 'Drink at least 8 glasses of water daily', icon: Activity },
//                   { tip: 'Regular Exercise', description: '30 minutes of physical activity recommended', icon: Heart },
//                   { tip: 'Healthy Diet', description: 'Include more fruits and vegetables in your diet', icon: TrendingUp },
//                 ].map((item, index) => (
//                   <div key={index} className="flex items-start space-x-3">
//                     <div className="p-2 rounded-lg bg-blue-50">
//                       <item.icon className="h-4 w-4 text-blue-600" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-sm">{item.tip}</p>
//                       <p className="text-xs text-gray-600">{item.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/app/patient/dashboard/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import {
  Calendar, Clock, Video, FileText, Pill, Activity,
  Heart, Bell, ChevronRight, Search, Star, Phone,
  CheckCircle2, AlertCircle, TrendingUp,
  Loader2, User, Settings,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PatientDashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile, loading: profileLoading } = useProfile();
  
  const [appointments, setAppointments] = useState<any[]>([]);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [recommendedDoctors, setRecommendedDoctors] = useState<any[]>([]);
  const [appointmentsLoading, setAppointmentsLoading] = useState(true);
  const [prescriptionsLoading, setPrescriptionsLoading] = useState(true);
  const [doctorsLoading, setDoctorsLoading] = useState(true);

  // ✅ Redirect if not patient
  useEffect(() => {
    if (!profileLoading && profile && profile.role !== 'patient') {
      router.push('/login');
    }
  }, [profile, profileLoading, router]);

  // ✅ Fetch appointments
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'appointments'),
      where('patientId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({
        appointmentId: doc.id,
        ...doc.data()
      }));
      apps.sort((a: any, b: any) => 
        new Date(`${b.date}T${b.time}`).getTime() - new Date(`${a.date}T${a.time}`).getTime()
      );
      setAppointments(apps);
      setAppointmentsLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  // ✅ Fetch prescriptions
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'prescriptions'),
      where('patientId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setPrescriptions(snapshot.docs.map(doc => ({
        prescriptionId: doc.id,
        ...doc.data()
      })));
      setPrescriptionsLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  // ✅ Fetch recommended doctors
  useEffect(() => {
    const q = query(
      collection(db, 'doctors'),
      where('status', '==', 'approved')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        doctorId: doc.id,
        ...doc.data()
      }));
      docs.sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0));
      setRecommendedDoctors(docs.slice(0, 4));
      setDoctorsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const isLoading = profileLoading || appointmentsLoading;

  // Stats
  const stats = {
    upcoming: appointments.filter(a => ['pending', 'confirmed', 'in_progress'].includes(a.status)).length,
    completed: appointments.filter(a => a.status === 'completed').length,
    activeRx: prescriptions.filter(p => p.status === 'active').length,
    totalRecords: 0,
  };

  // Upcoming appointments
  const upcomingAppointments = appointments
    .filter(a => ['pending', 'confirmed', 'in_progress'].includes(a.status))
    .slice(0, 3);

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {profile?.fullName?.split(' ')[0] || 'Patient'}!</h1>
          <p className="text-gray-500 mt-1">Here's your health overview</p>
        </div>
        <div className="flex items-center space-x-3">
          <Link href="/patient/doctors">
            <Button><Search className="h-4 w-4 mr-2" /> Find a Doctor</Button>
          </Link>
        </div>
      </motion.div>

      {/* Health Summary */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="h-6 w-6" />
                <h3 className="text-xl font-semibold">Health Summary</h3>
              </div>
              <p className="text-3xl font-bold">{stats.completed} Consultations</p>
              <p className="text-blue-200">{stats.upcoming} upcoming</p>
            </div>
            <div className="text-right space-y-2">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
                <span className="text-sm">{stats.activeRx} active prescriptions</span>
              </div>
              {stats.upcoming > 0 && (
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm">{stats.upcoming} appointments</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Upcoming', value: stats.upcoming, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100', link: '/patient/appointments' },
          { label: 'Active Prescriptions', value: stats.activeRx, icon: Pill, color: 'text-green-600', bg: 'bg-green-100', link: '/patient/prescriptions' },
          { label: 'Medical Records', value: stats.totalRecords, icon: FileText, color: 'text-purple-600', bg: 'bg-purple-100', link: '/patient/medical-records' },
          { label: 'Completed', value: stats.completed, icon: Activity, color: 'text-orange-600', bg: 'bg-orange-100', link: '/patient/appointments' },
        ].map((stat) => (
          <Link key={stat.label} href={stat.link}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">{stat.label}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Appointments */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Upcoming Appointments</CardTitle>
                </div>
                <Link href="/patient/appointments">
                  <Button variant="outline" size="sm">View All <ChevronRight className="h-4 w-4 ml-1" /></Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">{[1,2].map(i => <Skeleton key={i} className="h-24 w-full" />)}</div>
              ) : upcomingAppointments.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">No upcoming appointments</p>
                  <Link href="/patient/doctors"><Button className="mt-4">Find a Doctor</Button></Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingAppointments.map((app) => (
                    <div key={app.appointmentId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Avatar><AvatarFallback className="bg-blue-100 text-blue-600">{(app.doctorName || 'D').charAt(0)}</AvatarFallback></Avatar>
                        <div>
                          <h4 className="font-medium">{app.doctorName}</h4>
                          <p className="text-sm text-gray-600">{app.doctorSpecialization}</p>
                          <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                            <Clock className="h-3 w-3" />
                            <span>{app.date} at {app.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={app.status === 'confirmed' ? 'default' : 'secondary'}>{app.status}</Badge>
                        {app.status === 'confirmed' && (
                          <Link href={`/consultation/${app.appointmentId}`}>
                            <Button size="sm"><Video className="h-4 w-4 mr-1" /> Join</Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Prescriptions */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Prescriptions</CardTitle>
                <Link href="/patient/prescriptions"><Button variant="outline" size="sm">View All</Button></Link>
              </div>
            </CardHeader>
            <CardContent>
              {prescriptionsLoading ? (
                <Skeleton className="h-20 w-full" />
              ) : prescriptions.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No prescriptions yet</p>
              ) : (
                <div className="space-y-3">
                  {prescriptions.slice(0, 3).map((rx) => (
                    <div key={rx.prescriptionId} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-green-100"><Pill className="h-5 w-5 text-green-600" /></div>
                        <div>
                          <h4 className="font-medium text-sm">Dr. {rx.doctorName || 'Doctor'}</h4>
                          <p className="text-xs text-gray-500">{rx.diagnosis || 'Prescription'}</p>
                        </div>
                      </div>
                      <Badge variant={rx.status === 'active' ? 'default' : 'secondary'}>{rx.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader><CardTitle className="text-lg">Quick Actions</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <Link href="/patient/doctors"><Button variant="outline" className="w-full justify-start"><Search className="h-4 w-4 mr-2" /> Find a Doctor</Button></Link>
              <Link href="/patient/appointments"><Button variant="outline" className="w-full justify-start"><Calendar className="h-4 w-4 mr-2" /> My Appointments</Button></Link>
              <Link href="/patient/prescriptions"><Button variant="outline" className="w-full justify-start"><Pill className="h-4 w-4 mr-2" /> Prescriptions</Button></Link>
              <Link href="/patient/medical-records"><Button variant="outline" className="w-full justify-start"><FileText className="h-4 w-4 mr-2" /> Medical Records</Button></Link>
            </CardContent>
          </Card>

          {/* Profile */}
          <Card>
            <CardHeader><CardTitle className="text-lg">Your Profile</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">{(profile?.fullName || 'P').charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{profile?.fullName}</p>
                  <p className="text-sm text-gray-500">{profile?.email}</p>
                </div>
              </div>
              <Link href="/patient/profile"><Button variant="outline" className="w-full"><Settings className="h-4 w-4 mr-2" /> Edit Profile</Button></Link>
            </CardContent>
          </Card>

          {/* Recommended Doctors */}
          <Card>
            <CardHeader><CardTitle className="text-lg">Top Doctors</CardTitle></CardHeader>
            <CardContent>
              {doctorsLoading ? (
                <Skeleton className="h-16 w-full" />
              ) : recommendedDoctors.length === 0 ? (
                <p className="text-sm text-gray-500">No doctors available</p>
              ) : (
                <div className="space-y-3">
                  {recommendedDoctors.map((doc: any) => (
                    <Link key={doc.doctorId} href={`/patient/doctors/${doc.doctorId}`}>
                      <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                        <Avatar><AvatarFallback className="bg-blue-100 text-blue-600 text-xs">{(doc.fullName || 'D').charAt(0)}</AvatarFallback></Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{doc.fullName}</p>
                          <p className="text-xs text-gray-600">{doc.specialization}</p>
                          <div className="flex items-center mt-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span className="text-xs ml-1">{(doc.rating || 0).toFixed(1)}</span>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
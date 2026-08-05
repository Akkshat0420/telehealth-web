// // src/app/(patient)/appointments/page.tsx
// 'use client';

// import React, { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import {
//   Calendar,
//   Clock,
//   Video,
//   Phone,
//   FileText,
//   Pill,
//   Star,
//   ChevronRight,
//   XCircle,
//   RefreshCw,
//   CheckCircle2,
//   AlertCircle,
//   Loader2,
//   Plus,
// } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { useToast } from '@/components/ui/use-toast';
// import { format, parseISO, isPast, isFuture } from 'date-fns';
// import Link from 'next/link';

// export default function PatientAppointmentsPage() {
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('upcoming');
//   const [appointments, setAppointments] = useState<any[]>([]);

//   useEffect(() => {
//     fetchAppointments();
//   }, [activeTab]);

//   const fetchAppointments = async () => {
//     try {
//       setIsLoading(true);
      
//       // Simulated API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       setAppointments([
//         {
//           appointmentId: '1',
//           doctorName: 'Dr. Sarah Johnson',
//           doctorSpecialization: 'Cardiologist',
//           date: new Date(Date.now() + 86400000).toISOString(),
//           time: '10:00 AM',
//           duration: 30,
//           status: 'confirmed',
//           type: 'video',
//           symptoms: 'Chest pain, shortness of breath',
//           meetingRoomId: 'room_123',
//         },
//         {
//           appointmentId: '2',
//           doctorName: 'Dr. Michael Brown',
//           doctorSpecialization: 'Dermatologist',
//           date: new Date(Date.now() + 172800000).toISOString(),
//           time: '02:30 PM',
//           duration: 30,
//           status: 'pending',
//           type: 'video',
//           symptoms: 'Skin rash, itching',
//           meetingRoomId: 'room_456',
//         },
//         {
//           appointmentId: '3',
//           doctorName: 'Dr. Emily White',
//           doctorSpecialization: 'Pediatrician',
//           date: new Date(Date.now() - 86400000).toISOString(),
//           time: '11:00 AM',
//           duration: 30,
//           status: 'completed',
//           type: 'video',
//           symptoms: 'Fever, cold',
//           meetingRoomId: 'room_789',
//         },
//         {
//           appointmentId: '4',
//           doctorName: 'Dr. James Wilson',
//           doctorSpecialization: 'Neurologist',
//           date: new Date(Date.now() - 172800000).toISOString(),
//           time: '09:00 AM',
//           duration: 45,
//           status: 'cancelled',
//           type: 'audio',
//           symptoms: 'Headache, dizziness',
//           meetingRoomId: 'room_101',
//         },
//       ]);
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to load appointments',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleCancelAppointment = async (appointmentId: string) => {
//     try {
//       toast({
//         title: 'Success',
//         description: 'Appointment cancelled successfully',
//       });
//       fetchAppointments();
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to cancel appointment',
//         variant: 'destructive',
//       });
//     }
//   };

//   const handleReschedule = async (appointmentId: string) => {
//     try {
//       toast({
//         title: 'Reschedule',
//         description: 'Please select a new date and time',
//       });
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to reschedule',
//         variant: 'destructive',
//       });
//     }
//   };

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
//       pending: 'secondary',
//       confirmed: 'default',
//       completed: 'outline',
//       cancelled: 'destructive',
//     };

//     return (
//       <Badge variant={variants[status] || 'outline'}>
//         {status}
//       </Badge>
//     );
//   };

//   const getStatusColor = (status: string) => {
//     const colors: Record<string, string> = {
//       pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
//       confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
//       completed: 'bg-green-100 text-green-800 border-green-200',
//       cancelled: 'bg-red-100 text-red-800 border-red-200',
//     };
//     return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
//   };

//   const filteredAppointments = appointments.filter(app => {
//     if (activeTab === 'upcoming') {
//       return ['pending', 'confirmed'].includes(app.status) && isFuture(parseISO(app.date));
//     } else if (activeTab === 'past') {
//       return ['completed', 'cancelled'].includes(app.status) || isPast(parseISO(app.date));
//     }
//     return true;
//   });

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="flex items-center justify-between"
//       >
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">My Appointments</h1>
//           <p className="text-gray-500 mt-1">
//             Manage your doctor appointments
//           </p>
//         </div>
//         <Link href="/patient/doctors">
//           <Button>
//             <Plus className="h-4 w-4 mr-2" />
//             Book New Appointment
//           </Button>
//         </Link>
//       </motion.div>

//       {/* Tabs */}
//       <Tabs value={activeTab} onValueChange={setActiveTab}>
//         <TabsList>
//           <TabsTrigger value="upcoming">
//             Upcoming
//             {appointments.filter(a => 
//               ['pending', 'confirmed'].includes(a.status) && isFuture(parseISO(a.date))
//             ).length > 0 && (
//               <Badge variant="secondary" className="ml-2">
//                 {appointments.filter(a => 
//                   ['pending', 'confirmed'].includes(a.status) && isFuture(parseISO(a.date))
//                 ).length}
//               </Badge>
//             )}
//           </TabsTrigger>
//           <TabsTrigger value="past">Past</TabsTrigger>
//           <TabsTrigger value="all">All</TabsTrigger>
//         </TabsList>

//         <TabsContent value={activeTab} className="mt-6">
//           {isLoading ? (
//             <div className="flex justify-center py-12">
//               <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//             </div>
//           ) : filteredAppointments.length === 0 ? (
//             <Card>
//               <CardContent className="p-12 text-center">
//                 <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
//                 <h3 className="text-lg font-medium text-gray-900">
//                   No appointments found
//                 </h3>
//                 <p className="text-gray-500 mt-1">
//                   {activeTab === 'upcoming'
//                     ? "You don't have any upcoming appointments"
//                     : 'No past appointments'}
//                 </p>
//                 {activeTab === 'upcoming' && (
//                   <Link href="/patient/doctors">
//                     <Button className="mt-4">
//                       <Plus className="h-4 w-4 mr-2" />
//                       Book an Appointment
//                     </Button>
//                   </Link>
//                 )}
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="space-y-4">
//               {filteredAppointments.map((appointment, index) => (
//                 <motion.div
//                   key={appointment.appointmentId}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: index * 0.05 }}
//                 >
//                   <Card className="hover:shadow-md transition-shadow">
//                     <CardContent className="p-6">
//                       <div className="flex items-start justify-between">
//                         <div className="flex items-start space-x-4 flex-1">
//                           <Avatar className="h-12 w-12">
//                             <AvatarFallback className="bg-blue-100 text-blue-600">
//                               {appointment.doctorName.split(' ').map((n: string) => n[0]).join('')}
//                             </AvatarFallback>
//                           </Avatar>
                          
//                           <div className="flex-1">
//                             <div className="flex items-start justify-between">
//                               <div>
//                                 <h3 className="font-semibold text-lg">
//                                   {appointment.doctorName}
//                                 </h3>
//                                 <p className="text-sm text-gray-600">
//                                   {appointment.doctorSpecialization}
//                                 </p>
//                               </div>
//                               <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
//                                 {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
//                               </span>
//                             </div>

//                             <div className="grid grid-cols-2 gap-4 mt-4">
//                               <div className="flex items-center space-x-2 text-sm">
//                                 <Calendar className="h-4 w-4 text-gray-400" />
//                                 <span>
//                                   {format(parseISO(appointment.date), 'MMMM dd, yyyy')}
//                                 </span>
//                               </div>
//                               <div className="flex items-center space-x-2 text-sm">
//                                 <Clock className="h-4 w-4 text-gray-400" />
//                                 <span>{appointment.time}</span>
//                                 <span className="text-gray-400">({appointment.duration} min)</span>
//                               </div>
//                               <div className="flex items-center space-x-2 text-sm">
//                                 {appointment.type === 'video' ? (
//                                   <Video className="h-4 w-4 text-gray-400" />
//                                 ) : (
//                                   <Phone className="h-4 w-4 text-gray-400" />
//                                 )}
//                                 <span className="capitalize">{appointment.type} Consultation</span>
//                               </div>
//                             </div>

//                             {appointment.symptoms && (
//                               <div className="mt-3">
//                                 <p className="text-sm">
//                                   <span className="font-medium">Symptoms:</span>{' '}
//                                   <span className="text-gray-600">{appointment.symptoms}</span>
//                                 </p>
//                               </div>
//                             )}

//                             {/* Actions */}
//                             <div className="flex items-center space-x-2 mt-4">
//                               {appointment.status === 'confirmed' && (
//                                 <>
//                                   <Link href={`/consultation/${appointment.appointmentId}`}>
//                                     <Button size="sm">
//                                       <Video className="h-4 w-4 mr-1" />
//                                       Join Now
//                                     </Button>
//                                   </Link>
//                                   <Button
//                                     variant="outline"
//                                     size="sm"
//                                     onClick={() => handleReschedule(appointment.appointmentId)}
//                                   >
//                                     <RefreshCw className="h-4 w-4 mr-1" />
//                                     Reschedule
//                                   </Button>
//                                   <Button
//                                     variant="outline"
//                                     size="sm"
//                                     className="text-red-600 hover:text-red-700"
//                                     onClick={() => handleCancelAppointment(appointment.appointmentId)}
//                                   >
//                                     <XCircle className="h-4 w-4 mr-1" />
//                                     Cancel
//                                   </Button>
//                                 </>
//                               )}

//                               {appointment.status === 'completed' && (
//                                 <>
//                                   <Link href={`/patient/prescriptions?appointment=${appointment.appointmentId}`}>
//                                     <Button variant="outline" size="sm">
//                                       <Pill className="h-4 w-4 mr-1" />
//                                       View Prescription
//                                     </Button>
//                                   </Link>
//                                   <Button variant="outline" size="sm">
//                                     <Star className="h-4 w-4 mr-1" />
//                                     Rate Doctor
//                                   </Button>
//                                 </>
//                               )}

//                               {appointment.status === 'pending' && (
//                                 <>
//                                   <Button
//                                     variant="outline"
//                                     size="sm"
//                                     className="text-red-600 hover:text-red-700"
//                                     onClick={() => handleCancelAppointment(appointment.appointmentId)}
//                                   >
//                                     <XCircle className="h-4 w-4 mr-1" />
//                                     Cancel
//                                   </Button>
//                                 </>
//                               )}

//                               <Link href={`/patient/appointments/${appointment.appointmentId}`}>
//                                 <Button variant="ghost" size="sm">
//                                   View Details
//                                   <ChevronRight className="h-4 w-4 ml-1" />
//                                 </Button>
//                               </Link>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               ))}
//             </div>
//           )}
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }


// src/app/patient/appointments/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '@/lib/firebase/config';
import {
  Calendar, Clock, Video, Phone, XCircle, Loader2, Plus, ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format, parseISO, isPast, isFuture } from 'date-fns';
import Link from 'next/link';

export default function PatientAppointmentsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [appointments, setAppointments] = useState<any[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string>('');

  // ✅ Get current user and fetch REAL appointments
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUserId(user.uid);
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  // ✅ Fetch real appointments from Firestore
  useEffect(() => {
    if (!currentUserId) return;

    setIsLoading(true);

    const q = query(
      collection(db, 'appointments'),
      where('patientId', '==', currentUserId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          appointmentId: doc.id,
          ...data,
        };
      });

      // Sort by date/time (newest first)
      apps.sort((a: any, b: any) => {
        const dateA = new Date(`${a.date || ''}T${a.time || '00:00'}`);
        const dateB = new Date(`${b.date || ''}T${b.time || '00:00'}`);
        return dateB.getTime() - dateA.getTime();
      });

      setAppointments(apps);
      setIsLoading(false);
    }, (error) => {
      console.error('Error fetching appointments:', error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [currentUserId]);

  // ✅ Real cancel appointment
  const handleCancelAppointment = async (appointmentId: string) => {
    try {
      const ref = doc(db, 'appointments', appointmentId);
      await updateDoc(ref, {
        status: 'cancelled',
        updatedAt: new Date().toISOString(),
      });
      toast({
        title: 'Appointment Cancelled',
        description: 'Your appointment has been cancelled.',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to cancel',
        variant: 'destructive',
      });
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
      in_progress: 'bg-green-100 text-green-800 border-green-200',
      completed: 'bg-gray-100 text-gray-800 border-gray-200',
      cancelled: 'bg-red-100 text-red-800 border-red-200',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredAppointments = appointments.filter((app: any) => {
    if (activeTab === 'upcoming') {
      return ['pending', 'confirmed', 'in_progress'].includes(app.status);
    } else if (activeTab === 'past') {
      return ['completed', 'cancelled'].includes(app.status);
    }
    return true;
  });

  const upcomingCount = appointments.filter((a: any) =>
    ['pending', 'confirmed', 'in_progress'].includes(a.status)
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Appointments</h1>
          <p className="text-gray-500 mt-1">
            {appointments.length > 0 
              ? `${appointments.length} appointment${appointments.length !== 1 ? 's' : ''}`
              : 'Manage your doctor appointments'}
          </p>
        </div>
        <Link href="/patient/doctors">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Book New Appointment
          </Button>
        </Link>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="upcoming">
            Upcoming
            {upcomingCount > 0 && (
              <Badge variant="secondary" className="ml-2">{upcomingCount}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          ) : filteredAppointments.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">
                  No appointments found
                </h3>
                <p className="text-gray-500 mt-1">
                  {activeTab === 'upcoming'
                    ? "You don't have any upcoming appointments"
                    : activeTab === 'past'
                    ? 'No past appointments'
                    : 'No appointments yet'}
                </p>
                {activeTab === 'upcoming' && (
                  <Link href="/patient/doctors">
                    <Button className="mt-4">
                      <Plus className="h-4 w-4 mr-2" />
                      Book an Appointment
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredAppointments.map((appointment: any, index: number) => (
                <motion.div
                  key={appointment.appointmentId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="bg-blue-100 text-blue-600">
                              {(appointment.doctorName || 'D').charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-lg">
                                  {appointment.doctorName || 'Doctor'}
                                </h3>
                                <p className="text-sm text-gray-600">
                                  {appointment.doctorSpecialization || 'Specialist'}
                                </p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                                {(appointment.status || 'pending').replace('_', ' ')}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div className="flex items-center space-x-2 text-sm">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                <span>{appointment.date || 'N/A'}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm">
                                <Clock className="h-4 w-4 text-gray-400" />
                                <span>{appointment.time || 'N/A'}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm">
                                {appointment.type === 'video' ? (
                                  <Video className="h-4 w-4 text-gray-400" />
                                ) : (
                                  <Phone className="h-4 w-4 text-gray-400" />
                                )}
                                <span className="capitalize">{appointment.type || 'video'} Consultation</span>
                              </div>
                            </div>

                            {appointment.symptoms && (
                              <p className="text-sm text-gray-500 mt-2">
                                <span className="font-medium">Symptoms:</span> {appointment.symptoms}
                              </p>
                            )}

                            {/* Actions */}
                            <div className="flex items-center space-x-2 mt-4">
                              {(appointment.status === 'confirmed' || appointment.status === 'in_progress') && (
                                <Link href={`/consultation/${appointment.appointmentId}`}>
                                  <Button size="sm">
                                    <Video className="h-4 w-4 mr-1" />
                                    {appointment.status === 'in_progress' ? 'Rejoin' : 'Join Now'}
                                  </Button>
                                </Link>
                              )}

                              {['pending', 'confirmed'].includes(appointment.status) && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-red-600 hover:text-red-700"
                                  onClick={() => handleCancelAppointment(appointment.appointmentId)}
                                >
                                  <XCircle className="h-4 w-4 mr-1" />
                                  Cancel
                                </Button>
                              )}

                              <Link href={`/patient/appointments/${appointment.appointmentId}`}>
                                <Button variant="ghost" size="sm">
                                  Details
                                  <ChevronRight className="h-4 w-4 ml-1" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
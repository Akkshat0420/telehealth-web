// // src/app/(doctor)/appointments/page.tsx
// 'use client';

// import React, { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Calendar } from '@/components/ui/calendar';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import {
//   Search,
//   Filter,
//   Video,
//   Phone,
//   Clock,
//   Calendar as CalendarIcon,
//   ChevronLeft,
//   ChevronRight,
//   CheckCircle2,
//   XCircle,
//   Eye,
//   Loader2,
// } from 'lucide-react';
// import { format, parseISO, isToday, isTomorrow, isThisWeek } from 'date-fns';
// import { useToast } from '@/components/ui/use-toast';
// import Link from 'next/link';

// export default function DoctorAppointmentsPage() {
//   const router = useRouter();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(true);
//   const [appointments, setAppointments] = useState<any[]>([]);
//   const [activeTab, setActiveTab] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

//   useEffect(() => {
//     fetchAppointments();
//   }, [activeTab, selectedDate]);

//   const fetchAppointments = async () => {
//     try {
//       setIsLoading(true);
//       // Replace with actual API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       setAppointments([
//         {
//           appointmentId: '1',
//           patientName: 'John Smith',
//           patientEmail: 'john@example.com',
//           date: new Date().toISOString(),
//           time: '09:00 AM',
//           duration: 30,
//           status: 'confirmed',
//           type: 'video',
//           symptoms: 'Fever and headache',
//         },
//         // Add more mock data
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

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
//       pending: 'secondary',
//       confirmed: 'default',
//       in_progress: 'default',
//       completed: 'outline',
//       cancelled: 'destructive',
//       rescheduled: 'secondary',
//     };

//     return (
//       <Badge variant={variants[status] || 'outline'}>
//         {status.replace('_', ' ')}
//       </Badge>
//     );
//   };

//   const getStatusColor = (status: string) => {
//     const colors: Record<string, string> = {
//       pending: 'bg-yellow-100 text-yellow-800',
//       confirmed: 'bg-blue-100 text-blue-800',
//       in_progress: 'bg-green-100 text-green-800',
//       completed: 'bg-gray-100 text-gray-800',
//       cancelled: 'bg-red-100 text-red-800',
//       rescheduled: 'bg-purple-100 text-purple-800',
//     };
//     return colors[status] || 'bg-gray-100 text-gray-800';
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
//           <p className="text-gray-500 mt-1">
//             Manage your patient appointments
//           </p>
//         </div>
//       </div>

//       {/* Filters */}
//       <Card>
//         <CardContent className="p-4">
//           <div className="flex flex-col lg:flex-row gap-4">
//             <div className="flex-1 relative">
//               <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//               <Input
//                 placeholder="Search patients..."
//                 className="pl-10"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
            
//             <div className="flex gap-2">
//               <Select defaultValue="all">
//                 <SelectTrigger className="w-[150px]">
//                   <Filter className="h-4 w-4 mr-2" />
//                   <SelectValue placeholder="Status" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Status</SelectItem>
//                   <SelectItem value="pending">Pending</SelectItem>
//                   <SelectItem value="confirmed">Confirmed</SelectItem>
//                   <SelectItem value="in_progress">In Progress</SelectItem>
//                   <SelectItem value="completed">Completed</SelectItem>
//                   <SelectItem value="cancelled">Cancelled</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select defaultValue="all">
//                 <SelectTrigger className="w-[150px]">
//                   <Video className="h-4 w-4 mr-2" />
//                   <SelectValue placeholder="Type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Types</SelectItem>
//                   <SelectItem value="video">Video Call</SelectItem>
//                   <SelectItem value="audio">Audio Call</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Main Content */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         {/* Calendar */}
//         <Card className="lg:col-span-1">
//           <CardHeader>
//             <CardTitle>Calendar</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <Calendar
//               mode="single"
//               selected={selectedDate}
//               onSelect={setSelectedDate}
//               className="rounded-md border"
//             />
//             <div className="mt-4 space-y-2">
//               <Button
//                 variant="ghost"
//                 className="w-full justify-start"
//                 onClick={() => setSelectedDate(new Date())}
//               >
//                 <CalendarIcon className="h-4 w-4 mr-2" />
//                 Today
//               </Button>
//               <Button
//                 variant="ghost"
//                 className="w-full justify-start"
//                 onClick={() => setSelectedDate(new Date(Date.now() + 86400000))}
//               >
//                 <CalendarIcon className="h-4 w-4 mr-2" />
//                 Tomorrow
//               </Button>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Appointments List */}
//         <div className="lg:col-span-2">
//           <Card>
//             <CardHeader>
//               <Tabs value={activeTab} onValueChange={setActiveTab}>
//                 <TabsList>
//                   <TabsTrigger value="all">All</TabsTrigger>
//                   <TabsTrigger value="pending">Pending</TabsTrigger>
//                   <TabsTrigger value="today">Today</TabsTrigger>
//                   <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
//                 </TabsList>
//               </Tabs>
//             </CardHeader>
//             <CardContent>
//               {isLoading ? (
//                 <div className="flex justify-center py-8">
//                   <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//                 </div>
//               ) : appointments.length === 0 ? (
//                 <div className="text-center py-8">
//                   <CalendarIcon className="h-12 w-12 mx-auto text-gray-400 mb-4" />
//                   <h3 className="text-lg font-medium text-gray-900">
//                     No appointments found
//                   </h3>
//                   <p className="text-gray-500 mt-1">
//                     No appointments scheduled for this period
//                   </p>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {appointments.map((appointment) => (
//                     <div
//                       key={appointment.appointmentId}
//                       className="flex items-center justify-between p-4 bg-white rounded-lg border hover:border-blue-500 transition-colors"
//                     >
//                       <div className="flex items-center space-x-4">
//                         <Avatar>
//                           <AvatarFallback>
//                             {appointment.patientName.split(' ').map((n: string) => n[0]).join('')}
//                           </AvatarFallback>
//                         </Avatar>
                        
//                         <div>
//                           <h4 className="font-medium">{appointment.patientName}</h4>
//                           <div className="flex items-center space-x-3 text-sm text-gray-600">
//                             <div className="flex items-center">
//                               <Clock className="h-3 w-3 mr-1" />
//                               {appointment.time}
//                             </div>
//                             <div className="flex items-center">
//                               {appointment.type === 'video' ? (
//                                 <Video className="h-3 w-3 mr-1" />
//                               ) : (
//                                 <Phone className="h-3 w-3 mr-1" />
//                               )}
//                               {appointment.type}
//                             </div>
//                             <div>{appointment.duration} min</div>
//                           </div>
//                           {appointment.symptoms && (
//                             <p className="text-xs text-gray-500 mt-1">
//                               {appointment.symptoms}
//                             </p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="flex items-center space-x-2">
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
//                           {appointment.status.replace('_', ' ')}
//                         </span>

//                         <div className="flex space-x-1">
//                           <Link href={`/doctor/appointments/${appointment.appointmentId}`}>
//                             <Button variant="ghost" size="sm">
//                               <Eye className="h-4 w-4" />
//                             </Button>
//                           </Link>

//                           {appointment.status === 'pending' && (
//                             <>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 className="text-green-600"
//                               >
//                                 <CheckCircle2 className="h-4 w-4" />
//                               </Button>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 className="text-red-600"
//                               >
//                                 <XCircle className="h-4 w-4" />
//                               </Button>
//                             </>
//                           )}

//                           {(appointment.status === 'confirmed' || appointment.status === 'in_progress') && (
//                             <Link href={`/consultation/${appointment.appointmentId}`}>
//                               <Button size="sm">
//                                 <Video className="h-4 w-4 mr-1" />
//                                 {appointment.status === 'in_progress' ? 'Join' : 'Start'}
//                               </Button>
//                             </Link>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}

//               {/* Pagination */}
//               <div className="flex items-center justify-between mt-4">
//                 <Button variant="outline" size="sm" disabled>
//                   <ChevronLeft className="h-4 w-4 mr-1" />
//                   Previous
//                 </Button>
//                 <span className="text-sm text-gray-600">Page 1 of 5</span>
//                 <Button variant="outline" size="sm">
//                   Next
//                   <ChevronRight className="h-4 w-4 ml-1" />
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/app/doctor/appointments/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Calendar, Clock, Video, Phone, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DoctorAppointmentsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile } = useProfile();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'appointments'),
      where('doctorId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({
        appointmentId: doc.id,
        ...doc.data()
      }));
      setAppointments(apps);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  const handleAction = async (appointmentId: string, action: 'confirmed' | 'cancelled') => {
    try {
      await updateDoc(doc(db, 'appointments', appointmentId), {
        status: action,
        updatedAt: new Date().toISOString(),
      });

      // Notify patient
      const appointment = appointments.find(a => a.appointmentId === appointmentId);
      if (appointment) {
        await addDoc(collection(db, 'notifications'), {
          userId: appointment.patientId,
          title: action === 'confirmed' ? 'Appointment Confirmed! 🎉' : 'Appointment Cancelled',
          message: action === 'confirmed' 
            ? `Your appointment on ${appointment.date} at ${appointment.time} has been confirmed.`
            : `Your appointment has been cancelled by the doctor.`,
          type: 'appointment',
          data: { appointmentId },
          read: false,
          createdAt: new Date().toISOString(),
        });
      }

      toast({ title: 'Success', description: `Appointment ${action}` });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update', variant: 'destructive' });
    }
  };

  const pendingApps = appointments.filter(a => a.status === 'pending');
  const upcomingApps = appointments.filter(a => ['confirmed', 'in_progress'].includes(a.status));
  const pastApps = appointments.filter(a => ['completed', 'cancelled'].includes(a.status));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Appointments</h1>
        <p className="text-gray-500 mt-1">Manage your patient appointments</p>
      </div>

      {/* Pending Requests */}
      {pendingApps.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Badge className="mr-2 bg-yellow-500">{pendingApps.length}</Badge>
            Pending Requests
          </h2>
          <div className="space-y-4">
            {pendingApps.map(app => (
              <Card key={app.appointmentId}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarFallback>{(app.patientName || 'P').charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{app.patientName}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar className="h-3 w-3" />
                          <span>{app.date} at {app.time}</span>
                          <span>•</span>
                          {app.type === 'video' ? <Video className="h-3 w-3" /> : <Phone className="h-3 w-3" />}
                          <span>{app.type}</span>
                        </div>
                        {app.symptoms && <p className="text-sm text-gray-500 mt-1">{app.symptoms}</p>}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button onClick={() => handleAction(app.appointmentId, 'confirmed')} className="bg-green-600 hover:bg-green-700">
                        <CheckCircle2 className="h-4 w-4 mr-1" /> Accept
                      </Button>
                      <Button onClick={() => handleAction(app.appointmentId, 'cancelled')} variant="destructive">
                        <XCircle className="h-4 w-4 mr-1" /> Reject
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Upcoming Appointments</h2>
        {upcomingApps.length === 0 ? (
          <Card><CardContent className="p-8 text-center text-gray-500">No upcoming appointments</CardContent></Card>
        ) : (
          <div className="space-y-4">
            {upcomingApps.map(app => (
              <Card key={app.appointmentId}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar><AvatarFallback>{(app.patientName || 'P').charAt(0)}</AvatarFallback></Avatar>
                      <div>
                        <h3 className="font-semibold">{app.patientName}</h3>
                        <p className="text-sm text-gray-600">{app.date} at {app.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={app.status === 'confirmed' ? 'default' : 'secondary'}>{app.status}</Badge>
                      <Link href={`/consultation/${app.appointmentId}`}>
                        <Button size="sm"><Video className="h-4 w-4 mr-1" /> Start</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
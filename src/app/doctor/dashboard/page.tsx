// // src/app/(doctor)/dashboard/page.tsx
// 'use client';

// import React, { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Skeleton } from '@/components/ui/skeleton';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import {
//   Calendar,
//   Users,
//   Video,
//   Clock,
//   DollarSign,
//   TrendingUp,
//   Star,
//   Activity,
//   FileText,
//   Bell,
//   ChevronRight,
//   Plus,
//   CheckCircle2,
//   XCircle,
//   AlertCircle,
//   BarChart3,
// } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { useToast } from '@/components/ui/use-toast';
// import { AppointmentService } from '@/lib/services/appointment_service';
// import { format, isToday, isTomorrow, parseISO } from 'date-fns';
// import Link from 'next/link';

// interface DashboardStats {
//   todayAppointments: number;
//   totalPatients: number;
//   completedConsultations: number;
//   pendingAppointments: number;
//   totalRevenue: number;
//   averageRating: number;
//   monthlyGrowth: number;
// }

// interface UpcomingAppointment {
//   appointmentId: string;
//   patientName: string;
//   patientImage?: string;
//   date: string;
//   time: string;
//   status: string;
//   type: string;
//   symptoms: string;
// }

// export default function DoctorDashboardPage() {
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(true);
//   const [stats, setStats] = useState<DashboardStats>({
//     todayAppointments: 0,
//     totalPatients: 0,
//     completedConsultations: 0,
//     pendingAppointments: 0,
//     totalRevenue: 0,
//     averageRating: 0,
//     monthlyGrowth: 0,
//   });
//   const [upcomingAppointments, setUpcomingAppointments] = useState<UpcomingAppointment[]>([]);
//   const [recentPatients, setRecentPatients] = useState<any[]>([]);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       setIsLoading(true);
      
//       // Simulated API calls - replace with actual API calls
//       await new Promise(resolve => setTimeout(resolve, 1500));

//       // Mock data
//       setStats({
//         todayAppointments: 8,
//         totalPatients: 256,
//         completedConsultations: 1240,
//         pendingAppointments: 3,
//         totalRevenue: 45000,
//         averageRating: 4.8,
//         monthlyGrowth: 12,
//       });

//       setUpcomingAppointments([
//         {
//           appointmentId: '1',
//           patientName: 'John Smith',
//           date: new Date().toISOString(),
//           time: '09:00 AM',
//           status: 'confirmed',
//           type: 'video',
//           symptoms: 'Fever and headache',
//         },
//         {
//           appointmentId: '2',
//           patientName: 'Sarah Johnson',
//           date: new Date().toISOString(),
//           time: '10:00 AM',
//           status: 'in_progress',
//           type: 'video',
//           symptoms: 'Back pain',
//         },
//         {
//           appointmentId: '3',
//           patientName: 'Mike Wilson',
//           date: new Date().toISOString(),
//           time: '11:30 AM',
//           status: 'pending',
//           type: 'audio',
//           symptoms: 'Skin rash',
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

//   const handleAppointmentAction = async (appointmentId: string, action: 'accept' | 'reject' | 'start') => {
//     try {
//       const statusMap = {
//         accept: 'confirmed',
//         reject: 'cancelled',
//         start: 'in_progress',
//       };

//       await AppointmentService.updateAppointmentStatus(appointmentId, statusMap[action] as any);
      
//       toast({
//         title: 'Success',
//         description: `Appointment ${action}ed successfully`,
//       });

//       fetchDashboardData();
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to update appointment',
//         variant: 'destructive',
//       });
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="flex items-center justify-between"
//       >
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">Doctor Dashboard</h1>
//           <p className="text-gray-500 mt-1">
//             Welcome back, Dr. Smith
//           </p>
//         </div>
//         <div className="flex items-center space-x-3">
//           <Button variant="outline" size="sm">
//             <Bell className="h-4 w-4 mr-2" />
//             Notifications
//           </Button>
//           <Link href="/doctor/availability">
//             <Button size="sm">
//               <Plus className="h-4 w-4 mr-2" />
//               Update Availability
//             </Button>
//           </Link>
//         </div>
//       </motion.div>

//       {/* Stats Cards */}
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
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.1 }}
//             >
//               <Card className="hover:shadow-lg transition-shadow">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">
//                     Today's Appointments
//                   </CardTitle>
//                   <Calendar className="h-4 w-4 text-blue-600" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.todayAppointments}</div>
//                   <p className="text-xs text-gray-500 mt-1">
//                     {stats.pendingAppointments} pending
//                   </p>
//                 </CardContent>
//               </Card>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2 }}
//             >
//               <Card className="hover:shadow-lg transition-shadow">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">
//                     Total Patients
//                   </CardTitle>
//                   <Users className="h-4 w-4 text-green-600" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.totalPatients}</div>
//                   <div className="flex items-center text-xs text-green-600 mt-1">
//                     <TrendingUp className="h-3 w-3 mr-1" />
//                     <span>+{stats.monthlyGrowth}% this month</span>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.3 }}
//             >
//               <Card className="hover:shadow-lg transition-shadow">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">
//                     Total Revenue
//                   </CardTitle>
//                   <DollarSign className="h-4 w-4 text-purple-600" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
//                   <p className="text-xs text-gray-500 mt-1">
//                     From {stats.completedConsultations} consultations
//                   </p>
//                 </CardContent>
//               </Card>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.4 }}
//             >
//               <Card className="hover:shadow-lg transition-shadow">
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-500">
//                     Rating
//                   </CardTitle>
//                   <Star className="h-4 w-4 text-yellow-500 fill-current" />
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold">{stats.averageRating}</div>
//                   <div className="flex items-center mt-1">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className={`h-3 w-3 ${
//                           i < Math.floor(stats.averageRating)
//                             ? 'text-yellow-500 fill-current'
//                             : 'text-gray-300'
//                         }`}
//                       />
//                     ))}
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </>
//         )}
//       </div>

//       {/* Main Content */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         {/* Upcoming Appointments */}
//         <div className="lg:col-span-2">
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <CardTitle>Upcoming Appointments</CardTitle>
//                   <CardDescription>
//                     Your scheduled appointments for today
//                   </CardDescription>
//                 </div>
//                 <Link href="/doctor/appointments">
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
//                   {[...Array(3)].map((_, i) => (
//                     <Skeleton key={i} className="h-24 w-full" />
//                   ))}
//                 </div>
//               ) : upcomingAppointments.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
//                   <p className="text-gray-500">No appointments scheduled for today</p>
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
//                         <Avatar>
//                           <AvatarImage src={appointment.patientImage} />
//                           <AvatarFallback>
//                             {appointment.patientName.split(' ').map(n => n[0]).join('')}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div>
//                           <h4 className="font-medium">{appointment.patientName}</h4>
//                           <div className="flex items-center space-x-2 text-sm text-gray-600">
//                             <Clock className="h-3 w-3" />
//                             <span>{appointment.time}</span>
//                             <span>•</span>
//                             <Video className="h-3 w-3" />
//                             <span className="capitalize">{appointment.type}</span>
//                           </div>
//                           {appointment.symptoms && (
//                             <p className="text-xs text-gray-500 mt-1">
//                               Symptoms: {appointment.symptoms}
//                             </p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="flex items-center space-x-2">
//                         <Badge
//                           variant={
//                             appointment.status === 'confirmed'
//                               ? 'default'
//                               : appointment.status === 'pending'
//                               ? 'secondary'
//                               : appointment.status === 'in_progress'
//                               ? 'default'
//                               : 'outline'
//                           }
//                         >
//                           {appointment.status.replace('_', ' ')}
//                         </Badge>

//                         {appointment.status === 'pending' && (
//                           <div className="flex space-x-1">
//                             <Button
//                               size="sm"
//                               onClick={() => handleAppointmentAction(appointment.appointmentId, 'accept')}
//                             >
//                               <CheckCircle2 className="h-4 w-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleAppointmentAction(appointment.appointmentId, 'reject')}
//                             >
//                               <XCircle className="h-4 w-4" />
//                             </Button>
//                           </div>
//                         )}

//                         {appointment.status === 'confirmed' && (
//                           <Link href={`/consultation/${appointment.appointmentId}`}>
//                             <Button size="sm">
//                               <Video className="h-4 w-4 mr-1" />
//                               Start
//                             </Button>
//                           </Link>
//                         )}

//                         {appointment.status === 'in_progress' && (
//                           <Link href={`/consultation/${appointment.appointmentId}`}>
//                             <Button size="sm" variant="secondary">
//                               <Activity className="h-4 w-4 mr-1" />
//                               Join
//                             </Button>
//                           </Link>
//                         )}
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         </div>

//         {/* Right Sidebar */}
//         <div className="space-y-6">
//           {/* Quick Stats */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               <Link href="/doctor/availability">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Calendar className="h-4 w-4 mr-2" />
//                   Manage Availability
//                 </Button>
//               </Link>
//               <Link href="/doctor/appointments">
//                 <Button variant="outline" className="w-full justify-start">
//                   <FileText className="h-4 w-4 mr-2" />
//                   View All Appointments
//                 </Button>
//               </Link>
//               <Link href="/doctor/patients">
//                 <Button variant="outline" className="w-full justify-start">
//                   <Users className="h-4 w-4 mr-2" />
//                   Patient Records
//                 </Button>
//               </Link>
//               <Link href="/doctor/analytics">
//                 <Button variant="outline" className="w-full justify-start">
//                   <BarChart3 className="h-4 w-4 mr-2" />
//                   View Analytics
//                 </Button>
//               </Link>
//             </CardContent>
//           </Card>

//           {/* Recent Activity */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Recent Activity</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {[
//                   { action: 'Consultation completed', patient: 'John Smith', time: '5 min ago' },
//                   { action: 'Prescription sent', patient: 'Sarah Johnson', time: '1 hour ago' },
//                   { action: 'New appointment booked', patient: 'Mike Wilson', time: '2 hours ago' },
//                   { action: 'Report uploaded', patient: 'Emma Davis', time: '3 hours ago' },
//                 ].map((activity, index) => (
//                   <div key={index} className="flex items-start space-x-3">
//                     <div className="h-2 w-2 mt-2 rounded-full bg-blue-600" />
//                     <div>
//                       <p className="text-sm font-medium">{activity.action}</p>
//                       <p className="text-xs text-gray-500">
//                         {activity.patient} • {activity.time}
//                       </p>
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


// src/app/(doctor)/dashboard/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { useAppointments } from '@/hooks/useAppointments';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import {
  Calendar, Users, Video, Clock, DollarSign,
  TrendingUp, Star, Activity, FileText, Bell,
  ChevronRight, Plus, CheckCircle2, XCircle,
  BarChart3, Loader2, Stethoscope,
  User,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import Link from 'next/link';

export default function DoctorDashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile, doctorProfile, loading: profileLoading } = useProfile();
  const { appointments, stats, loading: appointmentsLoading } = useAppointments(
    user?.uid || '', 
    'doctor'
  );

  const [doctorStats, setDoctorStats] = useState({
    totalPatients: 0,
    totalRevenue: 0,
    averageRating: 0,
    monthlyGrowth: 0,
  });

  // Redirect if not doctor
  useEffect(() => {
    if (!profileLoading && profile && profile.role !== 'doctor') {
      router.push('/login');
    }
  }, [profile, profileLoading, router]);

  // Fetch doctor stats
  useEffect(() => {
    if (!doctorProfile) return;

    const fetchStats = async () => {
      try {
        // Get total unique patients
        const uniquePatients = new Set(appointments.map(a => a.patientId));
        
        // Calculate revenue from completed appointments
        const completedApps = appointments.filter(a => a.status === 'completed');
        const revenue = completedApps.length * (doctorProfile.consultationFee || 0);

        setDoctorStats({
          totalPatients: uniquePatients.size,
          totalRevenue: revenue,
          averageRating: doctorProfile.rating || 0,
          monthlyGrowth: 12, // Calculate from actual data
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, [appointments, doctorProfile]);

  const handleAppointmentAction = async (appointmentId: string, action: 'accept' | 'reject' | 'start') => {
    try {
      const statusMap = {
        accept: 'confirmed',
        reject: 'cancelled',
        start: 'in_progress',
      };

      await updateDoc(doc(db, 'appointments', appointmentId), {
        status: statusMap[action],
        updatedAt: new Date().toISOString(),
      });

      toast({
        title: 'Success',
        description: `Appointment ${action}ed successfully`,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update appointment',
        variant: 'destructive',
      });
    }
  };

  const isLoading = profileLoading || appointmentsLoading;

  // Get upcoming appointments (today + future)
  const upcomingAppointments = appointments
    .filter(a => ['pending', 'confirmed', 'in_progress'].includes(a.status))
    .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())
    .slice(0, 5);

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header - REAL USER DATA */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, Dr. {profile?.fullName?.split(' ').pop() || 'Doctor'}
          </h1>
          <p className="text-gray-500 mt-1">
            {doctorProfile?.specialization || 'Healthcare Professional'}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
          <Link href="/doctor/availability">
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Update Availability
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats Cards - REAL DATA */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              Today's Appointments
            </CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <div className="text-2xl font-bold">{stats.today}</div>
                <p className="text-xs text-gray-500 mt-1">{stats.pending} pending</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorStats.totalPatients}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>+{doctorStats.monthlyGrowth}% this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${doctorStats.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">From {stats.completed} consultations</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Rating</CardTitle>
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorStats.averageRating.toFixed(1)}</div>
            <div className="flex items-center mt-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(doctorStats.averageRating)
                      ? 'text-yellow-500 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointments - REAL DATA */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Upcoming Appointments</CardTitle>
                  <CardDescription>Your scheduled consultations</CardDescription>
                </div>
                <Link href="/doctor/appointments">
                  <Button variant="outline" size="sm">
                    View All
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              ) : upcomingAppointments.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">No upcoming appointments</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div
                      key={appointment.appointmentId}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {(appointment.patientName || 'P').charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{appointment.patientName}</h4>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Clock className="h-3 w-3" />
                            <span>{appointment.date} at {appointment.time}</span>
                            <span>•</span>
                            <Video className="h-3 w-3" />
                            <span className="capitalize">{appointment.type}</span>
                          </div>
                          {appointment.symptoms && (
                            <p className="text-xs text-gray-500 mt-1">
                              {appointment.symptoms}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Badge variant={
                          appointment.status === 'confirmed' ? 'default' :
                          appointment.status === 'pending' ? 'secondary' : 'outline'
                        }>
                          {appointment.status}
                        </Badge>

                        {appointment.status === 'pending' && (
                          <div className="flex space-x-1">
                            <Button size="sm" onClick={() => handleAppointmentAction(appointment.appointmentId, 'accept')}>
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => handleAppointmentAction(appointment.appointmentId, 'reject')}>
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        )}

                        {(appointment.status === 'confirmed' || appointment.status === 'in_progress') && (
                          <Link href={`/consultation/${appointment.appointmentId}`}>
                            <Button size="sm">
                              <Video className="h-4 w-4 mr-1" />
                              {appointment.status === 'in_progress' ? 'Join' : 'Start'}
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/doctor/availability">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" /> Manage Availability
                </Button>
              </Link>
              <Link href="/doctor/appointments">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" /> View All Appointments
                </Button>
              </Link>
              <Link href="/doctor/patients">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" /> Patient Records
                </Button>
              </Link>
              <Link href="/doctor/analytics">
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" /> View Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Profile Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Your Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                    {(profile?.fullName || 'D').charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{profile?.fullName || 'Doctor'}</p>
                  <p className="text-sm text-gray-500">{doctorProfile?.specialization || ''}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium">{doctorProfile?.experience || 0} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Consultation Fee</span>
                  <span className="font-medium">${doctorProfile?.consultationFee || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <Badge variant={doctorProfile?.status === 'approved' ? 'default' : 'secondary'}>
                    {doctorProfile?.status || 'pending'}
                  </Badge>
                </div>
              </div>
              <Link href="/doctor/profile">
                <Button variant="outline" className="w-full mt-4">
                  <User className="h-4 w-4 mr-2" /> Edit Profile
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
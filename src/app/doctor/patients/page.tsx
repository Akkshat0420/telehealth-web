// // src/app/(doctor)/patients/page.tsx
// 'use client';

// import React, { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
//   Users,
//   Eye,
//   FileText,
//   Calendar,
//   Loader2,
//   ChevronLeft,
//   ChevronRight,
// } from 'lucide-react';
// import { useToast } from '@/components/ui/use-toast';
// import Link from 'next/link';

// export default function DoctorPatientsPage() {
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(true);
//   const [patients, setPatients] = useState<any[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');

//   useEffect(() => {
//     fetchPatients();
//   }, []);

//   const fetchPatients = async () => {
//     try {
//       setIsLoading(true);
//       // Replace with actual API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       setPatients([
//         {
//           patientId: '1',
//           fullName: 'John Smith',
//           email: 'john@example.com',
//           phoneNumber: '+1 234 567 890',
//           lastVisit: '2024-01-15',
//           totalVisits: 5,
//           nextAppointment: '2024-01-20',
//         },
//         // Add more mock data
//       ]);
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to load patients',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">My Patients</h1>
//           <p className="text-gray-500 mt-1">
//             View and manage your patient records
//           </p>
//         </div>
//         <div className="flex items-center space-x-2">
//           <Users className="h-5 w-5 text-gray-500" />
//           <span className="text-lg font-semibold">{patients.length} Patients</span>
//         </div>
//       </div>

//       {/* Search and Filters */}
//       <div className="flex gap-4">
//         <div className="flex-1 relative">
//           <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//           <Input
//             placeholder="Search patients by name, email, or phone..."
//             className="pl-10"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
//         <Button variant="outline">
//           <Filter className="h-4 w-4 mr-2" />
//           Filters
//         </Button>
//       </div>

//       {/* Patients Table */}
//       <Card>
//         <CardContent className="p-0">
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Patient</TableHead>
//                 <TableHead>Contact</TableHead>
//                 <TableHead>Last Visit</TableHead>
//                 <TableHead>Total Visits</TableHead>
//                 <TableHead>Next Appointment</TableHead>
//                 <TableHead className="text-right">Actions</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {isLoading ? (
//                 <TableRow>
//                   <TableCell colSpan={6} className="text-center py-8">
//                     <Loader2 className="h-8 w-8 animate-spin mx-auto" />
//                   </TableCell>
//                 </TableRow>
//               ) : patients.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={6} className="text-center py-8">
//                     <Users className="h-12 w-12 mx-auto text-gray-400 mb-2" />
//                     <p className="text-gray-500">No patients found</p>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 patients.map((patient) => (
//                   <TableRow key={patient.patientId}>
//                     <TableCell>
//                       <div className="flex items-center space-x-3">
//                         <Avatar>
//                           <AvatarFallback>
//                             {patient.fullName.split(' ').map((n: string) => n[0]).join('')}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div>
//                           <p className="font-medium">{patient.fullName}</p>
//                           <p className="text-xs text-gray-500">ID: {patient.patientId}</p>
//                         </div>
//                       </div>
//                     </TableCell>
//                     <TableCell>
//                       <p className="text-sm">{patient.email}</p>
//                       <p className="text-xs text-gray-500">{patient.phoneNumber}</p>
//                     </TableCell>
//                     <TableCell>
//                       <div className="flex items-center">
//                         <Calendar className="h-3 w-3 mr-1 text-gray-400" />
//                         <span className="text-sm">{patient.lastVisit}</span>
//                       </div>
//                     </TableCell>
//                     <TableCell>
//                       <Badge variant="secondary">{patient.totalVisits} visits</Badge>
//                     </TableCell>
//                     <TableCell>
//                       <span className="text-sm">{patient.nextAppointment || 'Not scheduled'}</span>
//                     </TableCell>
//                     <TableCell className="text-right">
//                       <div className="flex justify-end space-x-2">
//                         <Link href={`/doctor/patients/${patient.patientId}`}>
//                           <Button variant="ghost" size="sm">
//                             <Eye className="h-4 w-4" />
//                           </Button>
//                         </Link>
//                         <Link href={`/doctor/patients/${patient.patientId}/records`}>
//                           <Button variant="ghost" size="sm">
//                             <FileText className="h-4 w-4" />
//                           </Button>
//                         </Link>
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>

//       {/* Pagination */}
//       {patients.length > 0 && (
//         <div className="flex items-center justify-between">
//           <p className="text-sm text-gray-600">
//             Showing 1-{patients.length} of {patients.length} patients
//           </p>
//           <div className="flex items-center space-x-2">
//             <Button variant="outline" size="sm" disabled>
//               <ChevronLeft className="h-4 w-4 mr-1" />
//               Previous
//             </Button>
//             <Button variant="outline" size="sm" disabled>
//               Next
//               <ChevronRight className="h-4 w-4 ml-1" />
//             </Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/app/doctor/patients/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Search, Users, Mail, Phone, Calendar, Loader2, Eye, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function DoctorPatientsPage() {
  const { toast } = useToast();
  const { user, profile } = useProfile();
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (user?.uid) {
      fetchPatients();
    }
  }, [user?.uid]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      console.log('🔵 Fetching patients for doctor:', user?.uid);

      // ✅ Get all appointments for this doctor
      const appointmentsQuery = query(
        collection(db, 'appointments'),
        where('doctorId', '==', user?.uid),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(appointmentsQuery);
      console.log('✅ Appointments found:', snapshot.size);

      // Extract unique patients from appointments
      const patientMap = new Map<string, any>();
      
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        const patientId = data['patientId'];
        const patientName = data['patientName'] || 'Unknown Patient';
        
        if (patientId && !patientMap.has(patientId)) {
          patientMap.set(patientId, {
            patientId,
            fullName: patientName,
            email: data['patientEmail'] || '',
            phoneNumber: data['patientPhone'] || '',
            lastVisit: data['date'] || '',
            totalVisits: 1,
            lastStatus: data['status'] || '',
          });
        } else if (patientId) {
          // Increment visit count
          const existing = patientMap.get(patientId);
          existing.totalVisits += 1;
          if (data['date'] > existing.lastVisit) {
            existing.lastVisit = data['date'];
          }
        }
      });

      const patientList = Array.from(patientMap.values());
      console.log('✅ Unique patients:', patientList.length);
      
      setPatients(patientList);
    } catch (error: any) {
      console.error('❌ Error fetching patients:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to load patients',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter(p => 
    !search || (p.fullName || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Patients</h1>
        <p className="text-gray-500 mt-1">
          {patients.length} patient{patients.length !== 1 ? 's' : ''} from your consultations
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search patients by name..."
          className="pl-10 h-12 rounded-xl"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Patients List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : filteredPatients.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="h-16 w-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No patients yet</h3>
            <p className="text-gray-500 mt-1">
              {patients.length === 0 
                ? 'Patients will appear here after you have consultations.'
                : 'No patients match your search.'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredPatients.map((patient) => (
            <Card key={patient.patientId} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {(patient.fullName || 'P').charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{patient.fullName}</h3>
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          Last visit: {patient.lastVisit || 'N/A'}
                        </span>
                        <span>•</span>
                        <span>{patient.totalVisits} visit{patient.totalVisits !== 1 ? 's' : ''}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={patient.lastStatus === 'completed' ? 'default' : 'secondary'}>
                    {patient.lastStatus}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
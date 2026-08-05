// src/app/(admin)/patients/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Search,
  Filter,
  MoreVertical,
  Eye,
  Ban,
  UserCheck,
  UserX,
  Users,
  Activity,
  Calendar,
  Clock,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Download,
  Mail,
  Phone,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import Link from 'next/link';

interface Patient {
  patientId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  totalAppointments: number;
  lastAppointment: string;
  status: 'active' | 'inactive' | 'blocked';
  joinedAt: string;
  isActive: boolean;
}

export default function AdminPatientsPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setPatients([
        {
          patientId: '1',
          fullName: 'John Smith',
          email: 'john.smith@example.com',
          phoneNumber: '+1 (555) 111-2233',
          dateOfBirth: '1985-03-15',
          gender: 'Male',
          totalAppointments: 12,
          lastAppointment: '2024-01-18',
          status: 'active',
          joinedAt: '2023-06-10',
          isActive: true,
        },
        {
          patientId: '2',
          fullName: 'Emma Wilson',
          email: 'emma.wilson@example.com',
          phoneNumber: '+1 (555) 222-3344',
          dateOfBirth: '1990-07-22',
          gender: 'Female',
          totalAppointments: 8,
          lastAppointment: '2024-01-15',
          status: 'active',
          joinedAt: '2023-08-05',
          isActive: true,
        },
        {
          patientId: '3',
          fullName: 'Michael Brown',
          email: 'michael.brown@example.com',
          phoneNumber: '+1 (555) 333-4455',
          dateOfBirth: '1978-11-30',
          gender: 'Male',
          totalAppointments: 5,
          lastAppointment: '2023-12-20',
          status: 'inactive',
          joinedAt: '2023-04-15',
          isActive: false,
        },
        {
          patientId: '4',
          fullName: 'Sarah Davis',
          email: 'sarah.davis@example.com',
          phoneNumber: '+1 (555) 444-5566',
          dateOfBirth: '1992-01-08',
          gender: 'Female',
          totalAppointments: 3,
          lastAppointment: '2024-01-10',
          status: 'active',
          joinedAt: '2023-11-20',
          isActive: true,
        },
        {
          patientId: '5',
          fullName: 'David Lee',
          email: 'david.lee@example.com',
          phoneNumber: '+1 (555) 555-6677',
          dateOfBirth: '1988-09-14',
          gender: 'Male',
          totalAppointments: 0,
          lastAppointment: '-',
          status: 'blocked',
          joinedAt: '2023-09-01',
          isActive: false,
        },
      ]);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load patients',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStatus = async (patient: Patient) => {
    try {
      toast({
        title: patient.isActive ? 'Patient Blocked' : 'Patient Unblocked',
        description: `${patient.fullName} has been ${patient.isActive ? 'blocked' : 'unblocked'} successfully`,
      });
      fetchPatients();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update patient status',
        variant: 'destructive',
      });
    }
  };

  const filteredPatients = patients.filter((patient) => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      patient.fullName.toLowerCase().includes(search) ||
      patient.email.toLowerCase().includes(search) ||
      patient.phoneNumber.includes(search)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Patients</h1>
          <p className="text-gray-500 mt-1">
            View and manage all patients on the platform
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export List
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Patients</p>
                <p className="text-2xl font-bold">{patients.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Patients</p>
                <p className="text-2xl font-bold text-green-600">
                  {patients.filter((p) => p.isActive).length}
                </p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Appointments</p>
                <p className="text-2xl font-bold text-purple-600">
                  {patients.reduce((sum, p) => sum + p.totalAppointments, 0)}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search patients by name, email, or phone..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Patients Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Date of Birth</TableHead>
                <TableHead>Appointments</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                  </TableCell>
                </TableRow>
              ) : filteredPatients.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <Users className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                    <p className="text-gray-500">No patients found</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredPatients.map((patient) => (
                  <TableRow key={patient.patientId}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback className="bg-green-100 text-green-600">
                            {patient.fullName.split(' ').map((n) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{patient.fullName}</p>
                          <p className="text-xs text-gray-500">{patient.gender}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center text-sm">
                          <Mail className="h-3 w-3 mr-1 text-gray-400" />
                          {patient.email}
                        </div>
                        <div className="flex items-center text-sm">
                          <Phone className="h-3 w-3 mr-1 text-gray-400" />
                          {patient.phoneNumber}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{patient.dateOfBirth}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{patient.totalAppointments}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm">
                        <Clock className="h-3 w-3 mr-1 text-gray-400" />
                        {patient.lastAppointment}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          patient.status === 'active'
                            ? 'default'
                            : patient.status === 'inactive'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {patient.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{patient.joinedAt}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <Link href={`/admin/patients/${patient.patientId}`}>
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                          </Link>
                          <DropdownMenuItem
                            onClick={() => handleToggleStatus(patient)}
                          >
                            {patient.isActive ? (
                              <>
                                <Ban className="h-4 w-4 mr-2 text-red-600" />
                                Block
                              </>
                            ) : (
                              <>
                                <UserCheck className="h-4 w-4 mr-2 text-green-600" />
                                Unblock
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filteredPatients.length} of {patients.length} patients
        </p>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
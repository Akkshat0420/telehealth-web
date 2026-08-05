// src/app/(admin)/doctors/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Eye,
  Ban,
  Trash2,
  Download,
  Star,
  Shield,
  AlertTriangle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  UserX,
  Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import Link from 'next/link';

interface Doctor {
  doctorId: string;
  fullName: string;
  email: string;
  specialization: string;
  qualification: string;
  experience: number;
  licenseNumber: string;
  consultationFee: number;
  rating: number;
  totalConsultations: number;
  status: 'pending_approval' | 'approved' | 'rejected' | 'blocked';
  joinedAt: string;
  lastActive: string;
  isActive: boolean;
}

export default function AdminDoctorsPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [showBlockDialog, setShowBlockDialog] = useState(false);
  const [actionReason, setActionReason] = useState('');

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setDoctors([
        {
          doctorId: '1',
          fullName: 'Dr. Sarah Johnson',
          email: 'sarah.johnson@example.com',
          specialization: 'Cardiology',
          qualification: 'MD - Cardiology, FACC',
          experience: 15,
          licenseNumber: 'MED-2020-001',
          consultationFee: 150,
          rating: 4.9,
          totalConsultations: 234,
          status: 'approved',
          joinedAt: '2023-01-15',
          lastActive: '2024-01-20T10:30:00Z',
          isActive: true,
        },
        {
          doctorId: '2',
          fullName: 'Dr. Michael Chen',
          email: 'michael.chen@example.com',
          specialization: 'Neurology',
          qualification: 'MD - Neurology, PhD',
          experience: 12,
          licenseNumber: 'MED-2021-002',
          consultationFee: 180,
          rating: 4.8,
          totalConsultations: 189,
          status: 'approved',
          joinedAt: '2023-03-20',
          lastActive: '2024-01-20T09:15:00Z',
          isActive: true,
        },
        {
          doctorId: '3',
          fullName: 'Dr. Emily Rodriguez',
          email: 'emily.rodriguez@example.com',
          specialization: 'Pediatrics',
          qualification: 'MD - Pediatrics, FAAP',
          experience: 10,
          licenseNumber: 'MED-2022-003',
          consultationFee: 120,
          rating: 4.9,
          totalConsultations: 312,
          status: 'pending_approval',
          joinedAt: '2024-01-10',
          lastActive: '2024-01-19T14:45:00Z',
          isActive: true,
        },
        {
          doctorId: '4',
          fullName: 'Dr. James Anderson',
          email: 'james.anderson@example.com',
          specialization: 'Dermatology',
          qualification: 'MD - Dermatology, FAAD',
          experience: 18,
          licenseNumber: 'MED-2019-004',
          consultationFee: 140,
          rating: 4.7,
          totalConsultations: 156,
          status: 'approved',
          joinedAt: '2022-11-05',
          lastActive: '2024-01-18T16:20:00Z',
          isActive: true,
        },
        {
          doctorId: '5',
          fullName: 'Dr. Robert Wilson',
          email: 'robert.wilson@example.com',
          specialization: 'Orthopedics',
          qualification: 'MD - Orthopedics',
          experience: 22,
          licenseNumber: 'MED-2018-005',
          consultationFee: 200,
          rating: 4.6,
          totalConsultations: 89,
          status: 'blocked',
          joinedAt: '2022-06-15',
          lastActive: '2024-01-15T11:00:00Z',
          isActive: false,
        },
      ]);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load doctors',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedDoctor) return;
    
    try {
      // API call to approve doctor
      toast({
        title: 'Doctor Approved',
        description: `${selectedDoctor.fullName} has been approved successfully`,
      });
      setShowApproveDialog(false);
      fetchDoctors();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to approve doctor',
        variant: 'destructive',
      });
    }
  };

  const handleReject = async () => {
    if (!selectedDoctor) return;
    
    try {
      // API call to reject doctor
      toast({
        title: 'Doctor Rejected',
        description: `${selectedDoctor.fullName} has been rejected`,
      });
      setShowRejectDialog(false);
      fetchDoctors();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to reject doctor',
        variant: 'destructive',
      });
    }
  };

  const handleBlock = async () => {
    if (!selectedDoctor) return;
    
    try {
      // API call to block/unblock doctor
      toast({
        title: selectedDoctor.isActive ? 'Doctor Blocked' : 'Doctor Unblocked',
        description: `${selectedDoctor.fullName} has been ${selectedDoctor.isActive ? 'blocked' : 'unblocked'} successfully`,
      });
      setShowBlockDialog(false);
      fetchDoctors();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update doctor status',
        variant: 'destructive',
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending_approval: 'secondary',
      approved: 'default',
      rejected: 'destructive',
      blocked: 'destructive',
    };

    return (
      <Badge variant={variants[status]}>
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      searchTerm === '' ||
      doctor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus =
      statusFilter === 'all' || doctor.status === statusFilter;

    return matchesSearch && matchesStatus;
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
          <h1 className="text-3xl font-bold tracking-tight">Manage Doctors</h1>
          <p className="text-gray-500 mt-1">
            Approve, manage, and monitor all doctors on the platform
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
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Doctors</p>
                <p className="text-2xl font-bold">{doctors.length}</p>
              </div>
              <Shield className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Approved</p>
                <p className="text-2xl font-bold text-green-600">
                  {doctors.filter((d) => d.status === 'approved').length}
                </p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Approval</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {doctors.filter((d) => d.status === 'pending_approval').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Blocked</p>
                <p className="text-2xl font-bold text-red-600">
                  {doctors.filter((d) => d.status === 'blocked').length}
                </p>
              </div>
              <Ban className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search doctors..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending_approval">Pending Approval</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Doctors Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Specialization</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Consultations</TableHead>
                <TableHead>Rating</TableHead>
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
              ) : filteredDoctors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <Shield className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                    <p className="text-gray-500">No doctors found</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredDoctors.map((doctor) => (
                  <TableRow key={doctor.doctorId}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {doctor.fullName.split(' ').map((n) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{doctor.fullName}</p>
                          <p className="text-xs text-gray-500">{doctor.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{doctor.specialization}</p>
                        <p className="text-xs text-gray-500">{doctor.qualification}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{doctor.experience} years</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{doctor.totalConsultations}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span className="text-sm">{doctor.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(doctor.status)}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{doctor.joinedAt}</span>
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
                          <Link href={`/admin/doctors/${doctor.doctorId}`}>
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                          </Link>
                          {doctor.status === 'pending_approval' && (
                            <>
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedDoctor(doctor);
                                  setShowApproveDialog(true);
                                }}
                              >
                                <CheckCircle2 className="h-4 w-4 mr-2 text-green-600" />
                                Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedDoctor(doctor);
                                  setShowRejectDialog(true);
                                }}
                              >
                                <XCircle className="h-4 w-4 mr-2 text-red-600" />
                                Reject
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedDoctor(doctor);
                              setShowBlockDialog(true);
                            }}
                          >
                            {doctor.isActive ? (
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
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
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
          Showing {filteredDoctors.length} of {doctors.length} doctors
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

      {/* Approve Dialog */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Doctor</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve {selectedDoctor?.fullName}?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-gray-600">
              This doctor will be able to:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mt-2 space-y-1">
              <li>Accept patient appointments</li>
              <li>Conduct video consultations</li>
              <li>Write prescriptions</li>
              <li>Access patient records</li>
            </ul>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Doctor</DialogTitle>
            <DialogDescription>
              Are you sure you want to reject {selectedDoctor?.fullName}?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <label className="text-sm font-medium">Reason for rejection</label>
            <Input
              placeholder="Enter reason..."
              value={actionReason}
              onChange={(e) => setActionReason(e.target.value)}
              className="mt-2"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleReject} variant="destructive">
              <XCircle className="h-4 w-4 mr-2" />
              Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Block Dialog */}
      <Dialog open={showBlockDialog} onOpenChange={setShowBlockDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedDoctor?.isActive ? 'Block' : 'Unblock'} Doctor
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to {selectedDoctor?.isActive ? 'block' : 'unblock'}{' '}
              {selectedDoctor?.fullName}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBlockDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleBlock}
              variant={selectedDoctor?.isActive ? 'destructive' : 'default'}
            >
              {selectedDoctor?.isActive ? (
                <>
                  <Ban className="h-4 w-4 mr-2" />
                  Block
                </>
              ) : (
                <>
                  <UserCheck className="h-4 w-4 mr-2" />
                  Unblock
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
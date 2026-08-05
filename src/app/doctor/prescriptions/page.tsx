// src/app/doctor/prescriptions/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Pill, Search, Loader2, Calendar, User, Clock, ChevronRight, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DoctorPrescriptionsPage() {
  const { user } = useProfile();
  const { toast } = useToast();
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // ✅ Fetch all prescriptions by this doctor
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'prescriptions'),
      where('doctorId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const rxData = snapshot.docs.map(doc => ({
        prescriptionId: doc.id,
        ...doc.data()
      }));
      setPrescriptions(rxData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  const filteredPrescriptions = prescriptions.filter(rx => {
    const matchesSearch = !searchTerm || 
      (rx.patientName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (rx.diagnosis || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || rx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: prescriptions.length,
    active: prescriptions.filter(r => r.status === 'active').length,
    completed: prescriptions.filter(r => r.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Prescriptions</h1>
        <p className="text-gray-500 mt-1">{prescriptions.length} prescription{prescriptions.length !== 1 ? 's' : ''} issued</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'All', count: statusCounts.all, value: 'all' },
          { label: 'Active', count: statusCounts.active, value: 'active' },
          { label: 'Completed', count: statusCounts.completed, value: 'completed' },
        ].map(stat => (
          <button
            key={stat.value}
            onClick={() => setStatusFilter(stat.value)}
            className={`p-4 rounded-xl text-center transition-all ${
              statusFilter === stat.value
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white border hover:border-blue-300'
            }`}
          >
            <p className="text-2xl font-bold">{stat.count}</p>
            <p className="text-sm">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
        <Input
          placeholder="Search by patient name or diagnosis..."
          className="pl-10 h-12 rounded-xl"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Prescriptions List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : filteredPrescriptions.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Pill className="h-16 w-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No prescriptions found</h3>
            <p className="text-gray-500 mt-1">
              {prescriptions.length === 0
                ? 'You haven\'t issued any prescriptions yet. Prescriptions created during consultations will appear here.'
                : 'No prescriptions match your search criteria.'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredPrescriptions.map((rx) => (
            <motion.div key={rx.prescriptionId} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <Badge className="bg-green-100 text-green-700">
                              {rx.status || 'active'}
                            </Badge>
                            <span className="text-sm text-gray-500">
                              ID: {rx.prescriptionId?.slice(-8)}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-sm text-gray-600">
                            <Calendar className="h-4 w-4 mr-1" />
                            {rx.createdAt ? new Date(rx.createdAt).toLocaleDateString() : 'N/A'}
                          </div>
                        </div>
                      </div>

                      {/* Patient Info */}
                      <div className="flex items-center space-x-2 text-sm">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{rx.patientName || 'Patient'}</span>
                      </div>

                      {/* Diagnosis */}
                      {rx.diagnosis && (
                        <div>
                          <p className="text-sm font-medium text-gray-700">Diagnosis:</p>
                          <p className="text-sm text-gray-600">{rx.diagnosis}</p>
                        </div>
                      )}

                      {/* Medications */}
                      {rx.medications && rx.medications.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Medications:</p>
                          <div className="space-y-2">
                            {rx.medications.map((med: any, i: number) => (
                              <div key={i} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                                <Pill className="h-4 w-4 text-blue-600 flex-shrink-0" />
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{med.name}</p>
                                  <p className="text-xs text-gray-600">
                                    {med.dosage} - {med.frequency} - {med.duration}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Notes */}
                      {rx.notes && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Notes:</span> {rx.notes}
                        </p>
                      )}

                      {/* Link to appointment */}
                      <Link href={`/consultation/${rx.appointmentId}`} className="inline-block">
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-1" /> View Consultation
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
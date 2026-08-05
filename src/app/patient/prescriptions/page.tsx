// src/app/patient/prescriptions/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Pill, Calendar, Loader2, Download, Eye } from 'lucide-react';

export default function PatientPrescriptionsPage() {
  const { user } = useProfile();
  const { toast } = useToast();
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  if (loading) {
    return <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Prescriptions</h1>
        <p className="text-gray-500 mt-1">{prescriptions.length} prescription{prescriptions.length !== 1 ? 's' : ''}</p>
      </div>

      {prescriptions.length === 0 ? (
        <Card><CardContent className="p-12 text-center"><Pill className="h-16 w-16 mx-auto text-gray-300 mb-4" /><p className="text-gray-500">No prescriptions yet</p></CardContent></Card>
      ) : (
        <div className="space-y-4">
          {prescriptions.map((rx) => (
            <Card key={rx.prescriptionId}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Dr. {rx.doctorName || 'Doctor'}</h3>
                    <p className="text-sm text-gray-600 flex items-center mt-1">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(rx.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant={rx.status === 'active' ? 'default' : 'secondary'}>{rx.status}</Badge>
                </div>
                {rx.diagnosis && <p className="text-sm text-gray-700 mb-3"><strong>Diagnosis:</strong> {rx.diagnosis}</p>}
                {rx.medications && rx.medications.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-medium text-sm">Medications:</p>
                    {rx.medications.map((med: any, i: number) => (
                      <div key={i} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                        <Pill className="h-4 w-4 text-blue-600" />
                        <div>
                          <p className="font-medium text-sm">{med.name}</p>
                          <p className="text-xs text-gray-600">{med.dosage} - {med.frequency} - {med.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {rx.notes && <p className="text-sm text-gray-600 mt-3"><strong>Notes:</strong> {rx.notes}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
// src/app/doctor/notes/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot, doc, setDoc, getDoc, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { ClipboardList, Search, Loader2, Save, Eye, Calendar, User, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DoctorClinicalNotesPage() {
  const { user } = useProfile();
  const { toast } = useToast();
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    symptoms: '',
    diagnosis: '',
    observations: '',
    medications: '',
    recommendations: '',
    followUp: '',
  });

  // ✅ Fetch all clinical notes for this doctor
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'consultationNotes'),
      where('doctorId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notesData = snapshot.docs.map(doc => ({
        noteId: doc.id,
        ...doc.data()
      }));
      // Sort by most recent first
      notesData.sort((a: any, b: any) => {
        return new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime();
      });
      setNotes(notesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  // View a specific note
  const viewNote = async (note: any) => {
    setSelectedNote(note);
    setEditData({
      symptoms: note.symptoms || '',
      diagnosis: note.diagnosis || '',
      observations: note.observations || '',
      medications: note.medications || '',
      recommendations: note.recommendations || '',
      followUp: note.followUp || '',
    });
    setIsEditing(false);
  };

  // Save edited note
  const saveNote = async () => {
    if (!selectedNote) return;

    try {
      const noteRef = doc(db, 'consultationNotes', selectedNote.noteId);
      await setDoc(noteRef, {
        ...editData,
        doctorId: user?.uid,
        updatedAt: new Date().toISOString(),
      }, { merge: true });

      toast({ title: '✅ Saved', description: 'Clinical notes updated successfully' });
      setIsEditing(false);
      
      // Refresh selected note
      setSelectedNote({ ...selectedNote, ...editData });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const filteredNotes = notes.filter(note =>
    !searchTerm ||
    (note.diagnosis || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (note.symptoms || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (note.appointmentId || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Clinical Notes</h1>
        <p className="text-gray-500 mt-1">{notes.length} clinical note{notes.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Notes List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">All Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search notes..."
                className="pl-10"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : filteredNotes.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <ClipboardList className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>{searchTerm ? 'No matching notes' : 'No clinical notes yet'}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredNotes.map((note) => (
                  <button
                    key={note.noteId}
                    onClick={() => viewNote(note)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedNote?.noteId === note.noteId
                        ? 'bg-blue-50 border border-blue-200'
                        : 'hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm truncate">
                        {note.diagnosis || 'No diagnosis'}
                      </p>
                      <Badge variant="secondary" className="text-xs">
                        {note.appointmentId?.slice(-6) || 'N/A'}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      <Calendar className="h-3 w-3 inline mr-1" />
                      {note.updatedAt ? new Date(note.updatedAt).toLocaleDateString() : 'N/A'}
                    </p>
                    {note.symptoms && (
                      <p className="text-xs text-gray-400 truncate mt-1">{note.symptoms}</p>
                    )}
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Note Detail */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">
              {selectedNote ? (isEditing ? 'Edit Note' : 'Note Details') : 'Select a note'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!selectedNote ? (
              <div className="text-center py-16 text-gray-500">
                <ClipboardList className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Select a clinical note to view details</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600">
                      Appointment: {selectedNote.appointmentId?.slice(-8) || 'N/A'}
                    </p>
                    <p className="text-xs text-gray-400">
                      Last updated: {selectedNote.updatedAt ? new Date(selectedNote.updatedAt).toLocaleString() : 'N/A'}
                    </p>
                  </div>
                  <Button
                    variant={isEditing ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? 'Cancel' : 'Edit'}
                  </Button>
                </div>

                {[
                  { label: 'Symptoms', field: 'symptoms', rows: 3 },
                  { label: 'Observations', field: 'observations', rows: 3 },
                  { label: 'Diagnosis', field: 'diagnosis', rows: 2 },
                  { label: 'Medications', field: 'medications', rows: 3 },
                  { label: 'Recommendations', field: 'recommendations', rows: 2 },
                  { label: 'Follow-up Plan', field: 'followUp', rows: 2 },
                ].map(({ label, field, rows }) => (
                  <div key={field}>
                    <Label>{label}</Label>
                    {isEditing ? (
                      <Textarea
                        value={(editData as any)[field]}
                        onChange={e => setEditData({ ...editData, [field]: e.target.value })}
                        rows={rows}
                        className="mt-1"
                      />
                    ) : (
                      <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg mt-1 min-h-[40px] whitespace-pre-wrap">
                        {(selectedNote as any)[field] || 'Not recorded'}
                      </p>
                    )}
                  </div>
                ))}

                {isEditing && (
                  <Button onClick={saveNote} className="w-full">
                    <Save className="h-4 w-4 mr-2" /> Save Changes
                  </Button>
                )}

                {/* Link to appointment */}
                <Link href={`/consultation/${selectedNote.appointmentId}`} className="block">
                  <Button variant="outline" className="w-full">
                    <Eye className="h-4 w-4 mr-2" /> View Consultation
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
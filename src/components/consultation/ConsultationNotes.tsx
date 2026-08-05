// // src/components/consultation/ConsultationNotes.tsx
// 'use client';

// import React, { useState, useEffect, useCallback } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import { Label } from '@/components/ui/label';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import { useToast } from '@/components/ui/use-toast';
// import {
//   Save,
//   Sparkles,
//   FileText,
//   Plus,
//   Trash2,
//   X,
//   Loader2,
//   Brain,
//   Stethoscope,
//   ClipboardList,
// } from 'lucide-react';

// interface Medication {
//   name: string;
//   dosage: string;
//   frequency: string;
//   duration: string;
//   prescribed: boolean;
// }

// interface ConsultationNotesProps {
//   appointmentId: string;
//   doctorId: string;
//   onClose: () => void;
// }

// export const ConsultationNotes: React.FC<ConsultationNotesProps> = ({
//   appointmentId,
//   doctorId,
//   onClose,
// }) => {
//   const { toast } = useToast();
//   const [isSaving, setIsSaving] = useState(false);
//   const [isGenerating, setIsGenerating] = useState(false);
//   const [lastSaved, setLastSaved] = useState<Date | null>(null);
//   const [aiProvider, setAiProvider] = useState<'openai' | 'gemini' | 'claude'>('openai');

//   // Form state
//   const [symptoms, setSymptoms] = useState('');
//   const [diagnosis, setDiagnosis] = useState('');
//   const [observations, setObservations] = useState('');
//   const [recommendations, setRecommendations] = useState('');
//   const [followUp, setFollowUp] = useState('');
//   const [medications, setMedications] = useState<Medication[]>([]);
//   const [newMedication, setNewMedication] = useState<Medication>({
//     name: '',
//     dosage: '',
//     frequency: '',
//     duration: '',
//     prescribed: false,
//   });

//   // Auto-save every 5 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       saveNotes(true);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [symptoms, diagnosis, observations, recommendations, followUp, medications]);

//   // Load existing notes
//   useEffect(() => {
//     loadNotes();
//   }, [appointmentId]);

//   const loadNotes = async () => {
//     try {
//       const response = await fetch(`/api/consultation-notes?appointmentId=${appointmentId}`);
//       if (response.ok) {
//         const data = await response.json();
//         if (data.data) {
//           setSymptoms(data.data.symptoms || '');
//           setDiagnosis(data.data.diagnosis || '');
//           setObservations(data.data.observations || '');
//           setRecommendations(data.data.recommendations || '');
//           setFollowUp(data.data.followUp || '');
//           setMedications(data.data.medications || []);
//         }
//       }
//     } catch (error) {
//       console.error('Error loading notes:', error);
//     }
//   };

//   const saveNotes = async (isAutoSave: boolean = false) => {
//     try {
//       setIsSaving(true);

//       const notesData = {
//         appointmentId,
//         doctorId,
//         symptoms,
//         diagnosis,
//         observations,
//         recommendations,
//         followUp,
//         medications,
//         aiGenerated: false,
//       };

//       const response = await fetch('/api/consultation-notes', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(notesData),
//       });

//       if (response.ok) {
//         setLastSaved(new Date());
//         if (!isAutoSave) {
//           toast({
//             title: 'Saved',
//             description: 'Clinical notes saved successfully',
//           });
//         }
//       }
//     } catch (error) {
//       console.error('Error saving notes:', error);
//       if (!isAutoSave) {
//         toast({
//           title: 'Error',
//           description: 'Failed to save notes',
//           variant: 'destructive',
//         });
//       }
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const generateAINotes = async (type: 'diagnosis' | 'recommendations' | 'full') => {
//     try {
//       setIsGenerating(true);

//       const response = await fetch('/api/ai/generate-notes', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           symptoms,
//           observations,
//           type,
//           provider: aiProvider,
//         }),
//       });

//       if (response.ok) {
//         const data = await response.json();
        
//         if (type === 'diagnosis' || type === 'full') {
//           setDiagnosis(data.notes.diagnosis);
//         }
//         if (type === 'recommendations' || type === 'full') {
//           setRecommendations(data.notes.recommendations);
//         }
//         if (type === 'full') {
//           setFollowUp(data.notes.followUp);
//           if (data.notes.medications) {
//             setMedications(data.notes.medications);
//           }
//         }

//         toast({
//           title: 'AI Generated',
//           description: 'Clinical notes generated successfully',
//         });
//       }
//     } catch (error) {
//       console.error('Error generating AI notes:', error);
//       toast({
//         title: 'Error',
//         description: 'Failed to generate AI notes',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsGenerating(false);
//     }
//   };

//   const improveNotes = async () => {
//     try {
//       setIsGenerating(true);

//       const response = await fetch('/api/ai/improve-notes', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           symptoms,
//           diagnosis,
//           observations,
//           recommendations,
//           provider: aiProvider,
//         }),
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setDiagnosis(data.notes.diagnosis);
//         setRecommendations(data.notes.recommendations);
//         setObservations(data.notes.observations);

//         toast({
//           title: 'Improved',
//           description: 'Clinical notes improved by AI',
//         });
//       }
//     } catch (error) {
//       console.error('Error improving notes:', error);
//       toast({
//         title: 'Error',
//         description: 'Failed to improve notes',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsGenerating(false);
//     }
//   };

//   const addMedication = () => {
//     if (newMedication.name && newMedication.dosage) {
//       setMedications([...medications, { ...newMedication }]);
//       setNewMedication({
//         name: '',
//         dosage: '',
//         frequency: '',
//         duration: '',
//         prescribed: false,
//       });
//     }
//   };

//   const removeMedication = (index: number) => {
//     setMedications(medications.filter((_, i) => i !== index));
//   };

//   return (
//     <div className="h-full flex flex-col bg-white">
//       {/* Header */}
//       <div className="flex items-center justify-between p-4 border-b">
//         <div className="flex items-center space-x-2">
//           <ClipboardList className="h-5 w-5 text-blue-600" />
//           <h2 className="text-lg font-semibold">Clinical Notes</h2>
//         </div>
//         <div className="flex items-center space-x-2">
//           {lastSaved && (
//             <span className="text-xs text-gray-500">
//               Last saved: {lastSaved.toLocaleTimeString()}
//             </span>
//           )}
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={onClose}
//           >
//             <X className="h-4 w-4" />
//           </Button>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">
//         {/* AI Actions */}
//         <div className="flex items-center space-x-2 mb-4">
//           <Select value={aiProvider} onValueChange={(value: any) => setAiProvider(value)}>
//             <SelectTrigger className="w-[130px]">
//               <SelectValue placeholder="AI Provider" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="openai">GPT-4</SelectItem>
//               <SelectItem value="gemini">Gemini</SelectItem>
//               <SelectItem value="claude">Claude</SelectItem>
//             </SelectContent>
//           </Select>

//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => generateAINotes('full')}
//             disabled={isGenerating}
//           >
//             {isGenerating ? (
//               <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//             ) : (
//               <Sparkles className="h-4 w-4 mr-2" />
//             )}
//             Generate All
//           </Button>

//           <Button
//             variant="outline"
//             size="sm"
//             onClick={improveNotes}
//             disabled={isGenerating}
//           >
//             <Brain className="h-4 w-4 mr-2" />
//             Improve
//           </Button>
//         </div>

//         {/* Symptoms */}
//         <div>
//           <Label className="flex items-center justify-between">
//             <span>Symptoms</span>
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => generateAINotes('diagnosis')}
//               disabled={isGenerating || !symptoms}
//             >
//               <Stethoscope className="h-3 w-3 mr-1" />
//               Suggest
//             </Button>
//           </Label>
//           <Textarea
//             placeholder="Patient reported symptoms..."
//             value={symptoms}
//             onChange={(e) => setSymptoms(e.target.value)}
//             rows={3}
//             className="mt-1"
//           />
//         </div>

//         {/* Observations */}
//         <div>
//           <Label>Clinical Observations</Label>
//           <Textarea
//             placeholder="Clinical observations and findings..."
//             value={observations}
//             onChange={(e) => setObservations(e.target.value)}
//             rows={3}
//             className="mt-1"
//           />
//         </div>

//         {/* Diagnosis */}
//         <div>
//           <Label>Diagnosis</Label>
//           <Textarea
//             placeholder="Primary diagnosis..."
//             value={diagnosis}
//             onChange={(e) => setDiagnosis(e.target.value)}
//             rows={2}
//             className="mt-1"
//           />
//         </div>

//         {/* Medications */}
//         <div>
//           <Label>Medications</Label>
//           <div className="space-y-2 mt-1">
//             {medications.map((med, index) => (
//               <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
//                 <div className="flex-1">
//                   <p className="font-medium text-sm">{med.name}</p>
//                   <p className="text-xs text-gray-600">
//                     {med.dosage} - {med.frequency} - {med.duration}
//                   </p>
//                 </div>
//                 <Badge variant={med.prescribed ? 'default' : 'secondary'}>
//                   {med.prescribed ? 'Prescribed' : 'Suggested'}
//                 </Badge>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => removeMedication(index)}
//                 >
//                   <Trash2 className="h-3 w-3 text-red-500" />
//                 </Button>
//               </div>
//             ))}

//             {/* Add Medication */}
//             <div className="border rounded-lg p-3 space-y-2">
//               <div className="grid grid-cols-2 gap-2">
//                 <Input
//                   placeholder="Medicine name"
//                   value={newMedication.name}
//                   onChange={(e) => setNewMedication({ ...newMedication, name: e.target.value })}
//                   className="text-sm"
//                 />
//                 <Input
//                   placeholder="Dosage (e.g., 500mg)"
//                   value={newMedication.dosage}
//                   onChange={(e) => setNewMedication({ ...newMedication, dosage: e.target.value })}
//                   className="text-sm"
//                 />
//                 <Input
//                   placeholder="Frequency (e.g., 2x daily)"
//                   value={newMedication.frequency}
//                   onChange={(e) => setNewMedication({ ...newMedication, frequency: e.target.value })}
//                   className="text-sm"
//                 />
//                 <Input
//                   placeholder="Duration (e.g., 7 days)"
//                   value={newMedication.duration}
//                   onChange={(e) => setNewMedication({ ...newMedication, duration: e.target.value })}
//                   className="text-sm"
//                 />
//               </div>
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={addMedication}
//                 className="w-full"
//               >
//                 <Plus className="h-4 w-4 mr-2" />
//                 Add Medication
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Recommendations */}
//         <div>
//           <Label>Recommendations</Label>
//           <Textarea
//             placeholder="Treatment recommendations..."
//             value={recommendations}
//             onChange={(e) => setRecommendations(e.target.value)}
//             rows={2}
//             className="mt-1"
//           />
//         </div>

//         {/* Follow-up */}
//         <div>
//           <Label>Follow-up Plan</Label>
//           <Textarea
//             placeholder="Follow-up instructions..."
//             value={followUp}
//             onChange={(e) => setFollowUp(e.target.value)}
//             rows={2}
//             className="mt-1"
//           />
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="p-4 border-t bg-gray-50">
//         <Button
//           onClick={() => saveNotes(false)}
//           disabled={isSaving}
//           className="w-full"
//         >
//           {isSaving ? (
//             <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//           ) : (
//             <Save className="h-4 w-4 mr-2" />
//           )}
//           Save Clinical Notes
//         </Button>
//       </div>
//     </div>
//   );
// };


// src/components/consultation/ConsultationNotes.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Save, Loader2, X, ClipboardList, Sparkles } from 'lucide-react';

interface ConsultationNotesProps {
  appointmentId: string;
  doctorId: string;
  onClose: () => void;
}

export const ConsultationNotes: React.FC<ConsultationNotesProps> = ({
  appointmentId,
  doctorId,
  onClose,
}) => {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [symptoms, setSymptoms] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [observations, setObservations] = useState('');
  const [medications, setMedications] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [followUp, setFollowUp] = useState('');

  // ✅ Load existing notes from Firestore
  useEffect(() => {
    loadNotes();
  }, [appointmentId]);

  // ✅ Auto-save every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      saveNotes(true);
    }, 10000);
    return () => clearInterval(interval);
  }, [symptoms, diagnosis, observations, medications, recommendations, followUp]);

  const loadNotes = async () => {
    try {
      const docRef = doc(db, 'consultationNotes', appointmentId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSymptoms(data['symptoms'] || '');
        setDiagnosis(data['diagnosis'] || '');
        setObservations(data['observations'] || '');
        setMedications(data['medications'] || '');
        setRecommendations(data['recommendations'] || '');
        setFollowUp(data['followUp'] || '');
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveNotes = async (isAutoSave: boolean = false) => {
    try {
      setIsSaving(true);
      
      const docRef = doc(db, 'consultationNotes', appointmentId);
      await setDoc(docRef, {
        appointmentId,
        doctorId,
        symptoms,
        diagnosis,
        observations,
        medications,
        recommendations,
        followUp,
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      }, { merge: true });

      if (!isAutoSave) {
        toast({
          title: '✅ Notes Saved',
          description: 'Clinical notes have been saved successfully.',
        });
      }
    } catch (error: any) {
      console.error('Error saving notes:', error);
      if (!isAutoSave) {
        toast({
          title: 'Error',
          description: 'Failed to save notes',
          variant: 'destructive',
        });
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center space-x-2">
          <ClipboardList className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg font-semibold">Clinical Notes</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-xs">
            {isSaving ? 'Saving...' : 'Auto-save'}
          </Badge>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div>
          <Label>Symptoms</Label>
          <Textarea
            placeholder="Patient reported symptoms..."
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            rows={3}
            className="mt-1"
          />
        </div>

        <div>
          <Label>Observations</Label>
          <Textarea
            placeholder="Clinical observations..."
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            rows={3}
            className="mt-1"
          />
        </div>

        <div>
          <Label>Diagnosis</Label>
          <Textarea
            placeholder="Primary diagnosis..."
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            rows={2}
            className="mt-1"
          />
        </div>

        <div>
          <Label>Medications</Label>
          <Textarea
            placeholder="Prescribed medications..."
            value={medications}
            onChange={(e) => setMedications(e.target.value)}
            rows={3}
            className="mt-1"
          />
        </div>

        <div>
          <Label>Recommendations</Label>
          <Textarea
            placeholder="Treatment recommendations..."
            value={recommendations}
            onChange={(e) => setRecommendations(e.target.value)}
            rows={2}
            className="mt-1"
          />
        </div>

        <div>
          <Label>Follow-up Plan</Label>
          <Textarea
            placeholder="Follow-up instructions..."
            value={followUp}
            onChange={(e) => setFollowUp(e.target.value)}
            rows={2}
            className="mt-1"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t bg-gray-50">
        <Button onClick={() => saveNotes(false)} disabled={isSaving} className="w-full">
          {isSaving ? (
            <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving...</>
          ) : (
            <><Save className="h-4 w-4 mr-2" /> Save Clinical Notes</>
          )}
        </Button>
      </div>
    </div>
  );
};
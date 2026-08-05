// // src/components/consultation/PrescriptionBuilder.tsx
// 'use client';

// import React, { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import { Label } from '@/components/ui/label';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { useToast } from '@/components/ui/use-toast';
// import {
//   Pill,
//   Plus,
//   Trash2,
//   X,
//   FileText,
//   Printer,
//   Download,
//   Send,
//   Loader2,
//   Check,
// } from 'lucide-react';

// interface PrescriptionMedication {
//   name: string;
//   dosage: string;
//   frequency: string;
//   duration: string;
//   instructions: string;
// }

// interface PrescriptionBuilderProps {
//   appointmentId: string;
//   onClose: () => void;
// }

// export const PrescriptionBuilder: React.FC<PrescriptionBuilderProps> = ({
//   appointmentId,
//   onClose,
// }) => {
//   const { toast } = useToast();
//   const [isGenerating, setIsGenerating] = useState(false);
//   const [isSending, setIsSending] = useState(false);
//   const [prescriptionId, setPrescriptionId] = useState<string | null>(null);
//   const [pdfUrl, setPdfUrl] = useState<string | null>(null);

//   // Form state
//   const [diagnosis, setDiagnosis] = useState('');
//   const [notes, setNotes] = useState('');
//   const [medications, setMedications] = useState<PrescriptionMedication[]>([]);
//   const [newMedication, setNewMedication] = useState<PrescriptionMedication>({
//     name: '',
//     dosage: '',
//     frequency: '',
//     duration: '',
//     instructions: '',
//   });

//   const addMedication = () => {
//     if (newMedication.name && newMedication.dosage) {
//       setMedications([...medications, { ...newMedication }]);
//       setNewMedication({
//         name: '',
//         dosage: '',
//         frequency: '',
//         duration: '',
//         instructions: '',
//       });
//     }
//   };

//   const removeMedication = (index: number) => {
//     setMedications(medications.filter((_, i) => i !== index));
//   };

//   const generatePrescription = async () => {
//     if (medications.length === 0) {
//       toast({
//         title: 'Error',
//         description: 'Please add at least one medication',
//         variant: 'destructive',
//       });
//       return;
//     }

//     try {
//       setIsGenerating(true);

//       const response = await fetch('/api/prescriptions/generate', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           appointmentId,
//           diagnosis,
//           notes,
//           medications,
//         }),
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setPrescriptionId(data.prescriptionId);
//         setPdfUrl(data.pdfUrl);

//         toast({
//           title: 'Success',
//           description: 'Prescription generated successfully',
//         });
//       }
//     } catch (error) {
//       console.error('Error generating prescription:', error);
//       toast({
//         title: 'Error',
//         description: 'Failed to generate prescription',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsGenerating(false);
//     }
//   };

//   const sendPrescription = async () => {
//     if (!prescriptionId) {
//       toast({
//         title: 'Error',
//         description: 'Please generate the prescription first',
//         variant: 'destructive',
//       });
//       return;
//     }

//     try {
//       setIsSending(true);

//       const response = await fetch('/api/prescriptions/send', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           prescriptionId,
//           appointmentId,
//         }),
//       });

//       if (response.ok) {
//         toast({
//           title: 'Sent',
//           description: 'Prescription sent to patient',
//         });
//       }
//     } catch (error) {
//       console.error('Error sending prescription:', error);
//       toast({
//         title: 'Error',
//         description: 'Failed to send prescription',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSending(false);
//     }
//   };

//   const downloadPrescription = () => {
//     if (pdfUrl) {
//       window.open(pdfUrl, '_blank');
//     }
//   };

//   const printPrescription = () => {
//     if (pdfUrl) {
//       const printWindow = window.open(pdfUrl, '_blank');
//       printWindow?.print();
//     }
//   };

//   return (
//     <div className="h-full flex flex-col bg-white">
//       {/* Header */}
//       <div className="flex items-center justify-between p-4 border-b">
//         <div className="flex items-center space-x-2">
//           <Pill className="h-5 w-5 text-green-600" />
//           <h2 className="text-lg font-semibold">Prescription Builder</h2>
//         </div>
//         <Button variant="ghost" size="icon" onClick={onClose}>
//           <X className="h-4 w-4" />
//         </Button>
//       </div>

//       {/* Content */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">
//         {/* Success State */}
//         {prescriptionId && (
//           <Card className="bg-green-50 border-green-200">
//             <CardContent className="p-4">
//               <div className="flex items-center space-x-2">
//                 <Check className="h-5 w-5 text-green-600" />
//                 <div>
//                   <p className="font-medium text-green-900">
//                     Prescription Generated
//                   </p>
//                   <p className="text-sm text-green-700">
//                     Prescription ID: {prescriptionId}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* Diagnosis */}
//         <div>
//           <Label>Diagnosis</Label>
//           <Textarea
//             placeholder="Enter diagnosis for prescription..."
//             value={diagnosis}
//             onChange={(e) => setDiagnosis(e.target.value)}
//             rows={2}
//             className="mt-1"
//           />
//         </div>

//         {/* Medications */}
//         <div>
//           <Label className="flex items-center justify-between">
//             <span>Medications</span>
//             <Badge variant="outline">{medications.length} added</Badge>
//           </Label>
          
//           <div className="space-y-2 mt-1">
//             {medications.map((med, index) => (
//               <Card key={index}>
//                 <CardContent className="p-3">
//                   <div className="flex items-start justify-between">
//                     <div className="flex-1">
//                       <h4 className="font-medium text-sm">{med.name}</h4>
//                       <div className="text-xs text-gray-600 space-y-1 mt-1">
//                         <p><strong>Dosage:</strong> {med.dosage}</p>
//                         <p><strong>Frequency:</strong> {med.frequency}</p>
//                         <p><strong>Duration:</strong> {med.duration}</p>
//                         {med.instructions && (
//                           <p><strong>Instructions:</strong> {med.instructions}</p>
//                         )}
//                       </div>
//                     </div>
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       onClick={() => removeMedication(index)}
//                     >
//                       <Trash2 className="h-3 w-3 text-red-500" />
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}

//             {/* Add Medication Form */}
//             {!prescriptionId && (
//               <Card className="border-dashed">
//                 <CardContent className="p-3">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div className="col-span-2">
//                       <Label className="text-xs">Medicine Name *</Label>
//                       <Input
//                         placeholder="e.g., Paracetamol"
//                         value={newMedication.name}
//                         onChange={(e) =>
//                           setNewMedication({ ...newMedication, name: e.target.value })
//                         }
//                         className="text-sm mt-1"
//                       />
//                     </div>
//                     <div>
//                       <Label className="text-xs">Dosage *</Label>
//                       <Input
//                         placeholder="e.g., 500mg"
//                         value={newMedication.dosage}
//                         onChange={(e) =>
//                           setNewMedication({ ...newMedication, dosage: e.target.value })
//                         }
//                         className="text-sm mt-1"
//                       />
//                     </div>
//                     <div>
//                       <Label className="text-xs">Frequency</Label>
//                       <Input
//                         placeholder="e.g., 2 times daily"
//                         value={newMedication.frequency}
//                         onChange={(e) =>
//                           setNewMedication({ ...newMedication, frequency: e.target.value })
//                         }
//                         className="text-sm mt-1"
//                       />
//                     </div>
//                     <div>
//                       <Label className="text-xs">Duration</Label>
//                       <Input
//                         placeholder="e.g., 7 days"
//                         value={newMedication.duration}
//                         onChange={(e) =>
//                           setNewMedication({ ...newMedication, duration: e.target.value })
//                         }
//                         className="text-sm mt-1"
//                       />
//                     </div>
//                     <div>
//                       <Label className="text-xs">Instructions</Label>
//                       <Input
//                         placeholder="e.g., After meals"
//                         value={newMedication.instructions}
//                         onChange={(e) =>
//                           setNewMedication({
//                             ...newMedication,
//                             instructions: e.target.value,
//                           })
//                         }
//                         className="text-sm mt-1"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     variant="outline"
//                     size="sm"
//                     onClick={addMedication}
//                     disabled={!newMedication.name || !newMedication.dosage}
//                     className="w-full mt-2"
//                   >
//                     <Plus className="h-4 w-4 mr-2" />
//                     Add Medication
//                   </Button>
//                 </CardContent>
//               </Card>
//             )}
//           </div>
//         </div>

//         {/* Additional Notes */}
//         <div>
//           <Label>Additional Notes</Label>
//           <Textarea
//             placeholder="Any additional instructions or notes..."
//             value={notes}
//             onChange={(e) => setNotes(e.target.value)}
//             rows={3}
//             className="mt-1"
//           />
//         </div>

//         {/* Preview */}
//         {pdfUrl && (
//           <div>
//             <Label>Preview</Label>
//             <Card className="mt-1">
//               <CardContent className="p-0">
//                 <iframe
//                   src={pdfUrl}
//                   className="w-full h-64 rounded-lg"
//                   title="Prescription Preview"
//                 />
//               </CardContent>
//             </Card>
//           </div>
//         )}
//       </div>

//       {/* Footer Actions */}
//       <div className="p-4 border-t bg-gray-50 space-y-2">
//         {!prescriptionId ? (
//           <Button
//             onClick={generatePrescription}
//             disabled={isGenerating || medications.length === 0}
//             className="w-full"
//           >
//             {isGenerating ? (
//               <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//             ) : (
//               <FileText className="h-4 w-4 mr-2" />
//             )}
//             Generate Prescription PDF
//           </Button>
//         ) : (
//           <div className="space-y-2">
//             <div className="grid grid-cols-2 gap-2">
//               <Button
//                 variant="outline"
//                 onClick={downloadPrescription}
//                 className="w-full"
//               >
//                 <Download className="h-4 w-4 mr-2" />
//                 Download
//               </Button>
//               <Button
//                 variant="outline"
//                 onClick={printPrescription}
//                 className="w-full"
//               >
//                 <Printer className="h-4 w-4 mr-2" />
//                 Print
//               </Button>
//             </div>
//             <Button
//               onClick={sendPrescription}
//               disabled={isSending}
//               className="w-full"
//             >
//               {isSending ? (
//                 <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//               ) : (
//                 <Send className="h-4 w-4 mr-2" />
//               )}
//               Send to Patient
//             </Button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// src/components/consultation/PrescriptionBuilder.tsx
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { collection, addDoc, doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Pill, Plus, Trash2, X, FileText, Send, Loader2, Check } from 'lucide-react';

interface PrescriptionBuilderProps {
  appointmentId: string;
  onClose: () => void;
}

export const PrescriptionBuilder: React.FC<PrescriptionBuilderProps> = ({
  appointmentId,
  onClose,
}) => {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [prescriptionId, setPrescriptionId] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [medications, setMedications] = useState<Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }>>([]);
  const [newMed, setNewMed] = useState({ name: '', dosage: '', frequency: '', duration: '' });

  const addMedication = () => {
    if (newMed.name && newMed.dosage) {
      setMedications([...medications, { ...newMed }]);
      setNewMed({ name: '', dosage: '', frequency: '', duration: '' });
    }
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  // ✅ Save prescription to Firestore
  const generatePrescription = async () => {
    if (medications.length === 0) {
      toast({ title: 'Error', description: 'Add at least one medication', variant: 'destructive' });
      return;
    }

    try {
      setIsGenerating(true);

      // Get appointment to find patientId and doctorId
      const apptDoc = await getDoc(doc(db, 'appointments', appointmentId));
      const apptData = apptDoc.data();

      const prescriptionData = {
        appointmentId,
        doctorId: apptData?.['doctorId'] || '',
        patientId: apptData?.['patientId'] || '',
        doctorName: apptData?.['doctorName'] || '',
        patientName: apptData?.['patientName'] || '',
        diagnosis,
        notes,
        medications,
        status: 'active',
        createdAt: new Date().toISOString(),
      };

      const docRef = await addDoc(collection(db, 'prescriptions'), prescriptionData);
      setPrescriptionId(docRef.id);

      // ✅ Create notification for patient
      await addDoc(collection(db, 'notifications'), {
        userId: apptData?.['patientId'] || '',
        title: 'New Prescription',
        message: `A new prescription has been created for you.`,
        type: 'prescription',
        data: { prescriptionId: docRef.id },
        read: false,
        createdAt: new Date().toISOString(),
      });

      toast({ title: '✅ Prescription Created', description: 'Prescription saved and sent to patient.' });
    } catch (error: any) {
      console.error('Error:', error);
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center space-x-2">
          <Pill className="h-5 w-5 text-green-600" />
          <h2 className="text-lg font-semibold">Prescription</h2>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {prescriptionId ? (
          <div className="bg-green-50 rounded-xl p-6 text-center">
            <Check className="h-12 w-12 text-green-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-green-900">Prescription Created!</h3>
            <p className="text-green-700 text-sm mt-1">Sent to patient successfully.</p>
          </div>
        ) : (
          <>
            <div>
              <Label>Diagnosis</Label>
              <Textarea placeholder="Enter diagnosis..." value={diagnosis} onChange={e => setDiagnosis(e.target.value)} rows={2} className="mt-1" />
            </div>

            <div>
              <Label>Medications</Label>
              <div className="space-y-2 mt-1">
                {medications.map((med, i) => (
                  <div key={i} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{med.name}</p>
                      <p className="text-xs text-gray-600">{med.dosage} - {med.frequency} - {med.duration}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeMedication(i)}>
                      <Trash2 className="h-3 w-3 text-red-500" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Input placeholder="Medicine name" value={newMed.name} onChange={e => setNewMed({...newMed, name: e.target.value})} />
                <Input placeholder="Dosage (e.g., 500mg)" value={newMed.dosage} onChange={e => setNewMed({...newMed, dosage: e.target.value})} />
                <Input placeholder="Frequency (e.g., 2x daily)" value={newMed.frequency} onChange={e => setNewMed({...newMed, frequency: e.target.value})} />
                <Input placeholder="Duration (e.g., 7 days)" value={newMed.duration} onChange={e => setNewMed({...newMed, duration: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" onClick={addMedication} className="w-full mt-2">
                <Plus className="h-4 w-4 mr-1" /> Add Medication
              </Button>
            </div>

            <div>
              <Label>Additional Notes</Label>
              <Textarea placeholder="Additional instructions..." value={notes} onChange={e => setNotes(e.target.value)} rows={2} className="mt-1" />
            </div>
          </>
        )}
      </div>

      {!prescriptionId && (
        <div className="p-4 border-t">
          <Button onClick={generatePrescription} disabled={isGenerating} className="w-full bg-green-600 hover:bg-green-700">
            {isGenerating ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Creating...</> : <><FileText className="h-4 w-4 mr-2" /> Create Prescription</>}
          </Button>
        </div>
      )}
    </div>
  );
};
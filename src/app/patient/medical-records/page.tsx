// // src/app/(patient)/medical-records/page.tsx
// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog';
// import {
//   FileText,
//   Upload,
//   Download,
//   Eye,
//   Trash2,
//   Search,
//   Filter,
//   Loader2,
//   Image,
//   File,
//   X,
//   Plus,
//   FolderOpen,
//   AlertTriangle,
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useToast } from '@/components/ui/use-toast';
// import { format, parseISO } from 'date-fns';
// import { cloudinaryService } from '@/lib/cloudinary/cloudinary_service';

// interface MedicalRecord {
//   reportId: string;
//   fileName: string;
//   fileType: string;
//   fileSize: number;
//   cloudinaryUrl: string;
//   category: 'lab_report' | 'scan' | 'prescription' | 'other';
//   description: string;
//   uploadedAt: string;
// }

// export default function PatientMedicalRecordsPage() {
//   const { toast } = useToast();
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isUploading, setIsUploading] = useState(false);
//   const [records, setRecords] = useState<MedicalRecord[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState('all');
//   const [showUploadDialog, setShowUploadDialog] = useState(false);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [description, setDescription] = useState('');
//   const [category, setCategory] = useState('other');
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);

//   useEffect(() => {
//     fetchRecords();
//   }, []);

//   const fetchRecords = async () => {
//     try {
//       setIsLoading(true);
      
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       setRecords([
//         {
//           reportId: '1',
//           fileName: 'Blood_Test_Report.pdf',
//           fileType: 'application/pdf',
//           fileSize: 2.5 * 1024 * 1024,
//           cloudinaryUrl: '#',
//           category: 'lab_report',
//           description: 'Complete Blood Count (CBC) Report',
//           uploadedAt: '2024-01-15T10:30:00Z',
//         },
//         {
//           reportId: '2',
//           fileName: 'Chest_XRay.jpg',
//           fileType: 'image/jpeg',
//           fileSize: 3.2 * 1024 * 1024,
//           cloudinaryUrl: '#',
//           category: 'scan',
//           description: 'Chest X-Ray - Front View',
//           uploadedAt: '2024-01-14T14:15:00Z',
//         },
//         {
//           reportId: '3',
//           fileName: 'Prescription_Jan2024.pdf',
//           fileType: 'application/pdf',
//           fileSize: 1.1 * 1024 * 1024,
//           cloudinaryUrl: '#',
//           category: 'prescription',
//           description: 'Prescription from Dr. Johnson',
//           uploadedAt: '2024-01-10T09:00:00Z',
//         },
//       ]);
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to load medical records',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       // Validate file size (max 50MB)
//       if (file.size > 50 * 1024 * 1024) {
//         toast({
//           title: 'File too large',
//           description: 'Maximum file size is 50MB',
//           variant: 'destructive',
//         });
//         return;
//       }

//       // Validate file type
//       const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
//       if (!allowedTypes.includes(file.type)) {
//         toast({
//           title: 'Invalid file type',
//           description: 'Allowed types: JPG, PNG, WEBP, PDF',
//           variant: 'destructive',
//         });
//         return;
//       }

//       setSelectedFile(file);
      
//       // Create preview for images
//       if (file.type.startsWith('image/')) {
//         const reader = new FileReader();
//         reader.onload = (e) => {
//           setPreviewUrl(e.target?.result as string);
//         };
//         reader.readAsDataURL(file);
//       } else {
//         setPreviewUrl(null);
//       }
//     }
//   };

//   const handleUpload = async () => {
//     if (!selectedFile) return;

//     try {
//       setIsUploading(true);

//       const formData = new FormData();
//       formData.append('file', selectedFile);
//       formData.append('category', category);
//       formData.append('description', description);

//       const response = await fetch('/api/upload/medical-record', {
//         method: 'POST',
//         body: formData,
//       });

//       if (!response.ok) throw new Error('Upload failed');

//       toast({
//         title: 'Success',
//         description: 'Medical record uploaded successfully',
//       });

//       setShowUploadDialog(false);
//       setSelectedFile(null);
//       setDescription('');
//       setCategory('other');
//       setPreviewUrl(null);
      
//       fetchRecords();
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to upload medical record',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const handleDelete = async (reportId: string) => {
//     if (!window.confirm('Are you sure you want to delete this record?')) return;

//     try {
//       await new Promise(resolve => setTimeout(resolve, 500));
      
//       toast({
//         title: 'Deleted',
//         description: 'Medical record deleted successfully',
//       });
      
//       setRecords(prev => prev.filter(r => r.reportId !== reportId));
//     } catch (error) {
//       toast({
//         title: 'Error',
//         description: 'Failed to delete record',
//         variant: 'destructive',
//       });
//     }
//   };

//   const handleDownload = (record: MedicalRecord) => {
//     window.open(record.cloudinaryUrl, '_blank');
//   };

//   const filteredRecords = records.filter(record => {
//     const matchesSearch = searchTerm
//       ? record.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         record.description.toLowerCase().includes(searchTerm.toLowerCase())
//       : true;
    
//     const matchesCategory = categoryFilter === 'all' || record.category === categoryFilter;
    
//     return matchesSearch && matchesCategory;
//   });

//   const getCategoryBadge = (category: string) => {
//     const colors: Record<string, string> = {
//       lab_report: 'bg-blue-100 text-blue-800',
//       scan: 'bg-purple-100 text-purple-800',
//       prescription: 'bg-green-100 text-green-800',
//       other: 'bg-gray-100 text-gray-800',
//     };

//     return (
//       <Badge className={colors[category] || 'bg-gray-100'}>
//         {category.replace('_', ' ')}
//       </Badge>
//     );
//   };

//   const getFileIcon = (fileType: string) => {
//     if (fileType.startsWith('image/')) return <Image className="h-8 w-8 text-blue-500" />;
//     if (fileType === 'application/pdf') return <FileText className="h-8 w-8 text-red-500" />;
//     return <File className="h-8 w-8 text-gray-500" />;
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes < 1024) return bytes + ' B';
//     if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
//     return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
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
//           <h1 className="text-3xl font-bold tracking-tight">Medical Records</h1>
//           <p className="text-gray-500 mt-1">
//             Manage your medical documents and reports
//           </p>
//         </div>
//         <Button onClick={() => setShowUploadDialog(true)}>
//           <Upload className="h-4 w-4 mr-2" />
//           Upload Record
//         </Button>
//       </motion.div>

//       {/* Filters */}
//       <div className="flex gap-4">
//         <div className="flex-1 relative">
//           <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//           <Input
//             placeholder="Search records..."
//             className="pl-10"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
//         <Select value={categoryFilter} onValueChange={setCategoryFilter}>
//           <SelectTrigger className="w-[200px]">
//             <Filter className="h-4 w-4 mr-2" />
//             <SelectValue placeholder="Category" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="all">All Categories</SelectItem>
//             <SelectItem value="lab_report">Lab Reports</SelectItem>
//             <SelectItem value="scan">Scans</SelectItem>
//             <SelectItem value="prescription">Prescriptions</SelectItem>
//             <SelectItem value="other">Other</SelectItem>
//           </SelectContent>
//         </Select>
//       </div>

//       {/* Records Grid */}
//       {isLoading ? (
//         <div className="flex justify-center py-12">
//           <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//         </div>
//       ) : filteredRecords.length === 0 ? (
//         <Card>
//           <CardContent className="p-12 text-center">
//             <FolderOpen className="h-16 w-16 mx-auto text-gray-400 mb-4" />
//             <h3 className="text-lg font-medium text-gray-900">
//               No medical records found
//             </h3>
//             <p className="text-gray-500 mt-1">
//               Upload your medical documents to keep them organized
//             </p>
//             <Button
//               className="mt-4"
//               onClick={() => setShowUploadDialog(true)}
//             >
//               <Upload className="h-4 w-4 mr-2" />
//               Upload Your First Record
//             </Button>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//           {filteredRecords.map((record, index) => (
//             <motion.div
//               key={record.reportId}
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: index * 0.05 }}
//             >
//               <Card className="hover:shadow-lg transition-shadow">
//                 <CardContent className="p-6">
//                   <div className="flex items-start justify-between mb-4">
//                     {getFileIcon(record.fileType)}
//                     {getCategoryBadge(record.category)}
//                   </div>

//                   <h3 className="font-medium text-sm mb-1 line-clamp-2">
//                     {record.fileName}
//                   </h3>
                  
//                   {record.description && (
//                     <p className="text-xs text-gray-600 mb-3 line-clamp-2">
//                       {record.description}
//                     </p>
//                   )}

//                   <div className="text-xs text-gray-500 space-y-1 mb-4">
//                     <p>Size: {formatFileSize(record.fileSize)}</p>
//                     <p>Uploaded: {format(parseISO(record.uploadedAt), 'MMM dd, yyyy')}</p>
//                   </div>

//                   <div className="flex items-center space-x-2">
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       className="flex-1"
//                       onClick={() => window.open(record.cloudinaryUrl, '_blank')}
//                     >
//                       <Eye className="h-4 w-4 mr-1" />
//                       View
//                     </Button>
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       className="flex-1"
//                       onClick={() => handleDownload(record)}
//                     >
//                       <Download className="h-4 w-4 mr-1" />
//                       Download
//                     </Button>
//                     <Button
//                       variant="ghost"
//                       size="sm"
//                       className="text-red-600 hover:text-red-700"
//                       onClick={() => handleDelete(record.reportId)}
//                     >
//                       <Trash2 className="h-4 w-4" />
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       )}

//       {/* Upload Dialog */}
//       <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
//         <DialogContent className="sm:max-w-[500px]">
//           <DialogHeader>
//             <DialogTitle>Upload Medical Record</DialogTitle>
//             <DialogDescription>
//               Upload your medical documents, reports, or scans
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-4 py-4">
//             {/* File Upload Area */}
//             <div
//               className="border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer"
//               onClick={() => fileInputRef.current?.click()}
//             >
//               {selectedFile ? (
//                 <div className="space-y-2">
//                   {previewUrl ? (
//                     <img
//                       src={previewUrl}
//                       alt="Preview"
//                       className="max-h-40 mx-auto rounded"
//                     />
//                   ) : (
//                     <FileText className="h-12 w-12 mx-auto text-blue-600" />
//                   )}
//                   <p className="font-medium text-sm">{selectedFile.name}</p>
//                   <p className="text-xs text-gray-500">
//                     {formatFileSize(selectedFile.size)}
//                   </p>
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setSelectedFile(null);
//                       setPreviewUrl(null);
//                       if (fileInputRef.current) fileInputRef.current.value = '';
//                     }}
//                   >
//                     <X className="h-4 w-4 mr-1" />
//                     Remove
//                   </Button>
//                 </div>
//               ) : (
//                 <div className="space-y-2">
//                   <Upload className="h-12 w-12 mx-auto text-gray-400" />
//                   <p className="text-sm text-gray-600">
//                     Click to upload or drag and drop
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     JPG, PNG, WEBP, or PDF (max 50MB)
//                   </p>
//                 </div>
//               )}
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 className="hidden"
//                 accept=".jpg,.jpeg,.png,.webp,.pdf"
//                 onChange={handleFileSelect}
//               />
//             </div>

//             {/* Category */}
//             <div>
//               <Label>Category</Label>
//               <Select value={category} onValueChange={setCategory}>
//                 <SelectTrigger className="mt-1">
//                   <SelectValue placeholder="Select category" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="lab_report">Lab Report</SelectItem>
//                   <SelectItem value="scan">Scan / X-Ray</SelectItem>
//                   <SelectItem value="prescription">Prescription</SelectItem>
//                   <SelectItem value="other">Other</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* Description */}
//             <div>
//               <Label>Description (optional)</Label>
//               <Input
//                 placeholder="e.g., Blood test report"
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 className="mt-1"
//               />
//             </div>

//             {/* Warning */}
//             <div className="flex items-start space-x-2 p-3 bg-yellow-50 rounded-lg">
//               <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
//               <p className="text-sm text-yellow-800">
//                 Please ensure you have the right to upload and share these medical documents.
//                 All uploads are encrypted and stored securely.
//               </p>
//             </div>
//           </div>

//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setShowUploadDialog(false);
//                 setSelectedFile(null);
//                 setPreviewUrl(null);
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={handleUpload}
//               disabled={!selectedFile || isUploading}
//             >
//               {isUploading ? (
//                 <>
//                   <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//                   Uploading...
//                 </>
//               ) : (
//                 <>
//                   <Upload className="h-4 w-4 mr-2" />
//                   Upload
//                 </>
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

// src/app/patient/medical-records/page.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { collection, query, where, orderBy, onSnapshot, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import {
  Upload, FileText, Download, Trash2, Eye, Loader2, FolderOpen,
  Image, File, Plus, X,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function MedicalRecordsPage() {
  const { toast } = useToast();
  const { user, profile } = useProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');

  // ✅ Fetch real medical records
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, 'medicalReports'),
      where('patientId', '==', user.uid),
      orderBy('uploadedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const recordsData = snapshot.docs.map(doc => ({
        reportId: doc.id,
        ...doc.data()
      }));
      setRecords(recordsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  // ✅ Upload file (base64 to Firestore - for small files)
  const handleUpload = async () => {
    if (!selectedFile || !user) {
      toast({ title: 'Error', description: 'Please select a file', variant: 'destructive' });
      return;
    }

    try {
      setUploading(true);

      // Convert file to base64 for storage in Firestore
      const reader = new FileReader();
      
      reader.onload = async (e) => {
        const base64 = e.target?.result as string;
        
        // Save to Firestore
        await addDoc(collection(db, 'medicalReports'), {
          patientId: user.uid,
          patientName: profile?.fullName || 'Patient',
          fileName: selectedFile.name,
          fileType: selectedFile.type,
          fileSize: selectedFile.size,
          fileData: base64, // base64 encoded file
          category: 'other',
          description: description,
          uploadedBy: user.uid,
          uploadedAt: new Date().toISOString(),
        });

        toast({ title: '✅ Uploaded', description: 'Medical record uploaded successfully' });
        setSelectedFile(null);
        setDescription('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      };

      reader.readAsDataURL(selectedFile);
      
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (reportId: string) => {
    if (!confirm('Delete this record?')) return;
    
    try {
      await deleteDoc(doc(db, 'medicalReports', reportId));
      toast({ title: 'Deleted', description: 'Record deleted successfully' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleDownload = (record: any) => {
    // Create download link from base64
    const link = document.createElement('a');
    link.href = record.fileData;
    link.download = record.fileName;
    link.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast({ title: 'File too large', description: 'Maximum 10MB', variant: 'destructive' });
        return;
      }
      setSelectedFile(file);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Medical Records</h1>
          <p className="text-gray-500 mt-1">{records.length} record{records.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Upload Section */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                <Plus className="h-4 w-4 mr-2" /> Select File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx"
                onChange={handleFileSelect}
              />
              {selectedFile && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <File className="h-4 w-4" />
                  <span>{selectedFile.name}</span>
                  <span>({formatFileSize(selectedFile.size)})</span>
                  <button onClick={() => { setSelectedFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}>
                    <X className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              )}
            </div>
            
            <Input
              placeholder="Description (optional)"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />

            <Button 
              onClick={handleUpload} 
              disabled={!selectedFile || uploading}
              className="w-full"
            >
              {uploading ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Uploading...</>
              ) : (
                <><Upload className="h-4 w-4 mr-2" /> Upload Record</>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Records List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : records.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FolderOpen className="h-16 w-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No records</h3>
            <p className="text-gray-500 mt-1">Upload your medical documents</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {records.map((record) => (
            <motion.div key={record.reportId} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    {record.fileType?.startsWith('image/') ? (
                      <Image className="h-8 w-8 text-blue-500" />
                    ) : (
                      <FileText className="h-8 w-8 text-red-500" />
                    )}
                    <Badge variant="secondary" className="text-xs">
                      {formatFileSize(record.fileSize || 0)}
                    </Badge>
                  </div>
                  <h3 className="font-medium text-sm truncate mb-1">{record.fileName}</h3>
                  {record.description && (
                    <p className="text-xs text-gray-500 mb-3 truncate">{record.description}</p>
                  )}
                  <p className="text-xs text-gray-400 mb-3">
                    {new Date(record.uploadedAt).toLocaleDateString()}
                  </p>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleDownload(record)}>
                      <Download className="h-3 w-3 mr-1" /> Download
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDelete(record.reportId)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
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
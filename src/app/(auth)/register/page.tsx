// // src/app/(auth)/register/page.tsx
// 'use client';

// import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { Controller, useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import * as z from 'zod';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Textarea } from '@/components/ui/textarea';
// import { useToast } from '@/components/ui/use-toast';
// import { Separator } from '@/components/ui/separator';
// import { AuthService } from '@/lib/firebase/auth_service';
// import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Eye, EyeOff, Mail, Lock, User, Phone, Calendar, Loader2, AlertCircle, Stethoscope, UserCircle, Sparkles, ArrowRight } from 'lucide-react';
// import { motion } from 'framer-motion';

// const patientSchema = z.object({
//   fullName: z.string().min(2, 'Name must be at least 2 characters'),
//   email: z.string().email('Please enter a valid email'),
//   phoneNumber: z.string().min(10, 'Please enter a valid phone number'),
//   dateOfBirth: z.string().min(1, 'Please select your date of birth'),
//   gender: z.enum(['male', 'female', 'other']),
//   password: z.string().min(8, 'Password must be at least 8 characters').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain uppercase, lowercase, and number'),
//   confirmPassword: z.string(),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ['confirmPassword'],
// });

// const doctorSchema = patientSchema.extend({
//   specialization: z.string().min(1, 'Please select your specialization'),
//   qualification: z.string().min(2, 'Please enter your qualification'),
//   licenseNumber: z.string().min(5, 'Please enter a valid license number'),
//   experience: z.string().min(1, 'Please enter years of experience'),
//   about: z.string().min(50, 'Please write at least 50 characters about yourself'),
//   consultationFee: z.string().min(1, 'Please enter your consultation fee'),
// });

// type PatientFormData = z.infer<typeof patientSchema>;
// type DoctorFormData = z.infer<typeof doctorSchema>;

// export default function RegisterPage() {
//   const router = useRouter();
//   const { toast } = useToast();

//   const [userType, setUserType] = useState<'patient' | 'doctor'>('patient');
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const patientForm = useForm<PatientFormData>({
//     resolver: zodResolver(patientSchema),
//     defaultValues: {
//       fullName: '',
//       email: '',
//       phoneNumber: '',
//       dateOfBirth: '',
//       gender: 'male',
//       password: '',
//       confirmPassword: '',
//     },
//   });

//   const doctorForm = useForm<DoctorFormData>({
//     resolver: zodResolver(doctorSchema),
//     defaultValues: {
//       fullName: '',
//       email: '',
//       phoneNumber: '',
//       dateOfBirth: '',
//       gender: 'male',
//       password: '',
//       confirmPassword: '',
//       specialization: '',
//       qualification: '',
//       licenseNumber: '',
//       experience: '',
//       about: '',
//       consultationFee: '',
//     },
//   });

//   const onSubmitPatient = async (data: PatientFormData) => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       const userData = {
//         fullName: data.fullName,
//         phoneNumber: data.phoneNumber,
//         dateOfBirth: data.dateOfBirth,
//         gender: data.gender,
//       };

//       await AuthService.registerWithEmail(data.email, data.password, 'patient', userData);

//       toast({
//         title: 'Account created!',
//         description: 'Please check your email to verify your account.',
//       });

//       router.push('/login?verified=pending');
//     } catch (error: any) {
//       console.error('Registration error:', error);
//       if (error.code === 'auth/email-already-in-use') {
//         setError('This email is already registered.');
//       } else {
//         setError(error.message || 'Failed to create account.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const onSubmitDoctor = async (data: DoctorFormData) => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       const userData = {
//         fullName: data.fullName,
//         phoneNumber: data.phoneNumber,
//         dateOfBirth: data.dateOfBirth,
//         gender: data.gender,
//         specialization: data.specialization,
//         qualifications: [data.qualification],
//         licenseNumber: data.licenseNumber,
//         experience: parseInt(data.experience),
//         about: data.about,
//         consultationFee: parseInt(data.consultationFee),
//       };

//       await AuthService.registerWithEmail(data.email, data.password, 'doctor', userData);

//       toast({
//         title: 'Application submitted!',
//         description: 'Your application is under review. We will notify you once approved.',
//       });

//       router.push('/login?status=pending_approval');
//     } catch (error: any) {
//       console.error('Registration error:', error);
//       if (error.code === 'auth/email-already-in-use') {
//         setError('This email is already registered.');
//       } else {
//         setError(error.message || 'Failed to create account.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="space-y-5">
//       <div className="flex items-center justify-between">
//         <Badge className="border border-blue-100 bg-blue-50 text-blue-700">Join the network</Badge>
//         <div className="flex items-center gap-2 text-sm text-slate-500">
//           <Sparkles className="h-4 w-4 text-amber-500" />
//           <span>Care starts here</span>
//         </div>
//       </div>

//       <Card className="border border-slate-200/80 bg-white/95 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.35)]">
//         <CardHeader className="px-0 pb-4">
//           <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-700">
//             <User className="h-6 w-6" />
//           </div>
//           <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">Create an account</CardTitle>
//           <CardDescription className="text-sm text-slate-600">Open a secure TeleHealth Pro account in minutes.</CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-4 px-0">
//           {error && (
//             <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
//               <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//               <p>{error}</p>
//             </motion.div>
//           )}

//           <div className="space-y-2">
//             <Label className="text-sm font-medium text-slate-700">I want to register as</Label>
//             <Tabs value={userType} onValueChange={(value) => setUserType(value as 'patient' | 'doctor')} className="w-full">
//               <TabsList className="grid w-full grid-cols-2 rounded-2xl bg-slate-100 p-1">
//                 <TabsTrigger value="patient" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-blue-700">
//                   <div className="flex items-center gap-2">
//                     <UserCircle className="h-4 w-4" />
//                     <span>Patient</span>
//                   </div>
//                 </TabsTrigger>
//                 <TabsTrigger value="doctor" className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-blue-700">
//                   <div className="flex items-center gap-2">
//                     <Stethoscope className="h-4 w-4" />
//                     <span>Doctor</span>
//                   </div>
//                 </TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </div>

//           <Button variant="outline" type="button" className="w-full rounded-2xl border-slate-200 bg-white py-6 text-sm font-medium shadow-sm hover:bg-slate-50" disabled={isLoading} onClick={async () => { try { setIsLoading(true); setError(null); const user = await AuthService.loginWithGoogle(); const userProfile = await AuthService.getUserProfile(user.uid); const roleRoutes = { patient: '/patient/dashboard', doctor: '/doctor/dashboard', admin: '/admin/dashboard' }; router.push(roleRoutes[userProfile?.role as keyof typeof roleRoutes] || '/'); } catch (error: any) { console.error('Google registration error:', error); setError(error.message || 'Failed to sign up with Google.'); } finally { setIsLoading(false); } }}>
//             {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>}
//             Continue with Google
//           </Button>

//           <div className="relative">
//             <div className="absolute inset-0 flex items-center">
//               <Separator className="w-full" />
//             </div>
//             <div className="relative flex justify-center text-[11px] uppercase tracking-[0.25em] text-slate-400">
//               <span className="bg-white px-2">Or continue with email</span>
//             </div>
//           </div>

//           {userType === 'patient' && (
//             <form onSubmit={patientForm.handleSubmit(onSubmitPatient)} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="fullName" className="text-sm font-medium text-slate-700">Full Name</Label>
//                 <div className="relative">
//                   <User className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                   <Input id="fullName" placeholder="John Doe" className="h-11 rounded-2xl border-slate-200 pl-10" {...patientForm.register('fullName')} />
//                 </div>
//                 {patientForm.formState.errors.fullName && <p className="text-sm text-red-500">{patientForm.formState.errors.fullName.message}</p>}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email" className="text-sm font-medium text-slate-700">Email</Label>
//                 <div className="relative">
//                   <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                   <Input id="email" type="email" placeholder="name@example.com" className="h-11 rounded-2xl border-slate-200 pl-10" {...patientForm.register('email')} />
//                 </div>
//                 {patientForm.formState.errors.email && <p className="text-sm text-red-500">{patientForm.formState.errors.email.message}</p>}
//               </div>
//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div className="space-y-2">
//                   <Label htmlFor="phoneNumber" className="text-sm font-medium text-slate-700">Phone Number</Label>
//                   <div className="relative">
//                     <Phone className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                     <Input id="phoneNumber" placeholder="+1 234 567 890" className="h-11 rounded-2xl border-slate-200 pl-10" {...patientForm.register('phoneNumber')} />
//                   </div>
//                   {patientForm.formState.errors.phoneNumber && <p className="text-sm text-red-500">{patientForm.formState.errors.phoneNumber.message}</p>}
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="dateOfBirth" className="text-sm font-medium text-slate-700">Date of Birth</Label>
//                   <div className="relative">
//                     <Calendar className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                     <Input id="dateOfBirth" type="date" className="h-11 rounded-2xl border-slate-200 pl-10" {...patientForm.register('dateOfBirth')} />
//                   </div>
//                   {patientForm.formState.errors.dateOfBirth && <p className="text-sm text-red-500">{patientForm.formState.errors.dateOfBirth.message}</p>}
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label className="text-sm font-medium text-slate-700">Gender</Label>
//                 <Controller
//                   control={patientForm.control}
//                   name="gender"
//                   render={({ field }) => (
//                     <div className="grid gap-3 sm:grid-cols-3">
//                       {[
//                         { value: 'male', label: 'Male' },
//                         { value: 'female', label: 'Female' },
//                         { value: 'other', label: 'Other' },
//                       ].map((option) => {
//                         const selected = field.value === option.value;
//                         return (
//                           <button
//                             key={option.value}
//                             type="button"
//                             onClick={() => field.onChange(option.value)}
//                             className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition ${selected ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' : 'border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-slate-50'}`}
//                           >
//                             <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${selected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'}`}>
//                               {selected && <span className="h-2.5 w-2.5 rounded-full bg-white" />}
//                             </span>
//                             {option.label}
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}
//                 />
//                 {patientForm.formState.errors.gender && <p className="text-sm text-red-500">{patientForm.formState.errors.gender.message}</p>}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="password" className="text-sm font-medium text-slate-700">Password</Label>
//                 <div className="relative">
//                   <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                   <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Create a strong password" className="h-11 rounded-2xl border-slate-200 pl-10 pr-10" {...patientForm.register('password')} />
//                   <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-slate-400 transition hover:text-slate-700">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
//                 </div>
//                 {patientForm.formState.errors.password && <p className="text-sm text-red-500">{patientForm.formState.errors.password.message}</p>}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">Confirm Password</Label>
//                 <div className="relative">
//                   <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                   <Input id="confirmPassword" type="password" placeholder="Confirm your password" className="h-11 rounded-2xl border-slate-200 pl-10" {...patientForm.register('confirmPassword')} />
//                 </div>
//                 {patientForm.formState.errors.confirmPassword && <p className="text-sm text-red-500">{patientForm.formState.errors.confirmPassword.message}</p>}
//               </div>
//               <Button type="submit" className="h-11 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:brightness-110" disabled={isLoading}>
//                 {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Creating account...</> : <span className="inline-flex items-center gap-2">Create account<ArrowRight className="h-4 w-4" /></span>}
//               </Button>
//             </form>
//           )}

//           {userType === 'doctor' && (
//             <form onSubmit={doctorForm.handleSubmit(onSubmitDoctor)} className="space-y-4">
//               <div className="space-y-2"><Label htmlFor="drFullName" className="text-sm font-medium text-slate-700">Full Name</Label><Input id="drFullName" placeholder="Dr. John Doe" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('fullName')} /></div>
//               <div className="space-y-2"><Label htmlFor="drEmail" className="text-sm font-medium text-slate-700">Email</Label><Input id="drEmail" type="email" placeholder="doctor@example.com" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('email')} /></div>
//               <div className="grid gap-4 sm:grid-cols-2">
//                 <div className="space-y-2"><Label htmlFor="drSpecialization" className="text-sm font-medium text-slate-700">Specialization</Label><Select onValueChange={(value) => doctorForm.setValue('specialization', value)}><SelectTrigger className="h-11 rounded-2xl border-slate-200"><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="cardiology">Cardiology</SelectItem><SelectItem value="dermatology">Dermatology</SelectItem><SelectItem value="neurology">Neurology</SelectItem><SelectItem value="pediatrics">Pediatrics</SelectItem><SelectItem value="psychiatry">Psychiatry</SelectItem><SelectItem value="orthopedics">Orthopedics</SelectItem><SelectItem value="general">General Medicine</SelectItem></SelectContent></Select></div>
//                 <div className="space-y-2"><Label htmlFor="drExperience" className="text-sm font-medium text-slate-700">Experience (years)</Label><Input id="drExperience" type="number" placeholder="5" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('experience')} /></div>
//               </div>
//               <div className="space-y-2">
//                 <Label className="text-sm font-medium text-slate-700">Gender</Label>
//                 <Controller
//                   control={doctorForm.control}
//                   name="gender"
//                   render={({ field }) => (
//                     <div className="grid gap-3 sm:grid-cols-3">
//                       {[
//                         { value: 'male', label: 'Male' },
//                         { value: 'female', label: 'Female' },
//                         { value: 'other', label: 'Other' },
//                       ].map((option) => {
//                         const selected = field.value === option.value;
//                         return (
//                           <button
//                             key={option.value}
//                             type="button"
//                             onClick={() => field.onChange(option.value)}
//                             className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition ${selected ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm' : 'border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-slate-50'}`}
//                           >
//                             <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${selected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'}`}>
//                               {selected && <span className="h-2.5 w-2.5 rounded-full bg-white" />}
//                             </span>
//                             {option.label}
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}
//                 />
//                 {doctorForm.formState.errors.gender && <p className="text-sm text-red-500">{doctorForm.formState.errors.gender.message}</p>}
//               </div>
//               <div className="space-y-2"><Label htmlFor="drQualification" className="text-sm font-medium text-slate-700">Qualification</Label><Input id="drQualification" placeholder="e.g., MD - General Medicine" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('qualification')} /></div>
//               <div className="space-y-2"><Label htmlFor="drLicense" className="text-sm font-medium text-slate-700">License Number</Label><Input id="drLicense" placeholder="Medical license number" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('licenseNumber')} /></div>
//               <div className="space-y-2"><Label htmlFor="drAbout" className="text-sm font-medium text-slate-700">About</Label><Textarea id="drAbout" placeholder="Tell us about your experience and expertise (minimum 50 characters)" rows={3} className="rounded-2xl border-slate-200" {...doctorForm.register('about')} /></div>
//               <div className="space-y-2"><Label htmlFor="drFee" className="text-sm font-medium text-slate-700">Consultation Fee ($)</Label><Input id="drFee" type="number" placeholder="100" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('consultationFee')} /></div>
//               <div className="space-y-2"><Label htmlFor="drPassword" className="text-sm font-medium text-slate-700">Password</Label><Input id="drPassword" type={showPassword ? 'text' : 'password'} placeholder="Create a strong password" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('password')} /></div>
//               <div className="space-y-2"><Label htmlFor="drConfirmPassword" className="text-sm font-medium text-slate-700">Confirm Password</Label><Input id="drConfirmPassword" type="password" placeholder="Confirm your password" className="h-11 rounded-2xl border-slate-200" {...doctorForm.register('confirmPassword')} /></div>
//               <Button type="submit" className="h-11 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:brightness-110" disabled={isLoading}>{isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting application...</> : <span className="inline-flex items-center gap-2">Submit application<ArrowRight className="h-4 w-4" /></span>}</Button>
//             </form>
//           )}
//         </CardContent>

//         <CardFooter className="px-0 pt-2">
//           <div className="w-full text-center text-sm text-slate-600">
//             Already have an account?{' '}
//             <Link href="/login" className="font-semibold text-blue-600 transition hover:text-blue-700">Sign in</Link>
//           </div>
//         </CardFooter>
//       </Card>
//     </motion.div>
//   );
// }

// src/app/(auth)/register/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Separator } from '@/components/ui/separator';
import { AuthService } from '@/lib/firebase/auth_service';
import { Eye, EyeOff, Mail, Lock, User, Phone, Calendar, Loader2, AlertCircle, Stethoscope, UserCircle, ArrowRight, Heart, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const baseSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phoneNumber: z.string().min(10, 'Please enter a valid phone number'),
  dateOfBirth: z.string().min(1, 'Please select your date of birth'),
  gender: z.enum(['male', 'female', 'other']),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Must contain uppercase, lowercase, and number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const doctorSchema = baseSchema.extend({
  specialization: z.string().min(1, 'Please select your specialization'),
  qualification: z.string().min(2, 'Please enter your qualification'),
  licenseNumber: z.string().min(5, 'Please enter a valid license number'),
  experience: z.string().min(1, 'Please enter years of experience'),
  about: z.string().min(50, 'Please write at least 50 characters'),
  consultationFee: z.string().min(1, 'Please enter your consultation fee'),
});

type PatientFormData = z.infer<typeof baseSchema>;
type DoctorFormData = z.infer<typeof doctorSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [userType, setUserType] = useState<'patient' | 'doctor'>('patient');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  const patientForm = useForm<PatientFormData>({
    resolver: zodResolver(baseSchema),
    defaultValues: { fullName: '', email: '', phoneNumber: '', dateOfBirth: '', gender: 'male', password: '', confirmPassword: '' },
  });

  const doctorForm = useForm<DoctorFormData>({
    resolver: zodResolver(doctorSchema),
    defaultValues: { fullName: '', email: '', phoneNumber: '', dateOfBirth: '', gender: 'male', password: '', confirmPassword: '', specialization: '', qualification: '', licenseNumber: '', experience: '', about: '', consultationFee: '' },
  });

  const onSubmit = async (data: PatientFormData | DoctorFormData) => {
    try {
      setIsLoading(true);
      setError(null);

      const userData = {
        fullName: data.fullName,
        phoneNumber: data.phoneNumber,
        dateOfBirth: data.dateOfBirth,
        gender: data.gender,
        ...(userType === 'doctor' ? {
          specialization: (data as DoctorFormData).specialization,
          qualifications: [(data as DoctorFormData).qualification],
          licenseNumber: (data as DoctorFormData).licenseNumber,
          experience: parseInt((data as DoctorFormData).experience),
          about: (data as DoctorFormData).about,
          consultationFee: parseInt((data as DoctorFormData).consultationFee),
        } : {}),
      };

      await AuthService.registerWithEmail(data.email, data.password, userType, userData);

      toast({
        title: userType === 'doctor' ? 'Application Submitted!' : 'Account Created!',
        description: userType === 'doctor' 
          ? 'Your application is under review. We will notify you once approved.'
          : 'Please check your email to verify your account.',
      });

      router.push('/login?registered=true');
    } catch (error: any) {
      console.error('Registration error:', error);
      if (error.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please use a different email or login.');
      } else if (error.code === 'auth/weak-password') {
        setError('Password is too weak. Please use a stronger password.');
      } else {
        setError(error.message || 'Failed to create account. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 shadow-lg shadow-blue-600/20 mb-2">
            <Heart className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-gray-500">Join TeleHealth Pro today</p>
        </div>

        {/* Error Alert */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3"
            >
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* User Type Toggle */}
        <div className="bg-gray-100 rounded-xl p-1 flex">
          <button
            onClick={() => setUserType('patient')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
              userType === 'patient' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <UserCircle className="h-4 w-4" />
            Patient
          </button>
          <button
            onClick={() => setUserType('doctor')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
              userType === 'doctor' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Stethoscope className="h-4 w-4" />
            Doctor
          </button>
        </div>

        {/* Registration Form */}
        <form onSubmit={userType === 'patient' ? patientForm.handleSubmit(onSubmit) : doctorForm.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input placeholder="John Doe" className="h-12 rounded-xl" {...(userType === 'patient' ? patientForm.register('fullName') : doctorForm.register('fullName'))} />
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" placeholder="name@example.com" className="h-12 rounded-xl" {...(userType === 'patient' ? patientForm.register('email') : doctorForm.register('email'))} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input placeholder="+1 234 567 890" className="h-12 rounded-xl" {...(userType === 'patient' ? patientForm.register('phoneNumber') : doctorForm.register('phoneNumber'))} />
            </div>
            <div className="space-y-2">
              <Label>Date of Birth</Label>
              <Input type="date" className="h-12 rounded-xl" {...(userType === 'patient' ? patientForm.register('dateOfBirth') : doctorForm.register('dateOfBirth'))} />
            </div>
          </div>

          {/* Doctor-specific fields */}
          {userType === 'doctor' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Specialization</Label>
                  <Select onValueChange={(value) => doctorForm.setValue('specialization', value)}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="dermatology">Dermatology</SelectItem>
                      <SelectItem value="neurology">Neurology</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="general">General Medicine</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Experience (years)</Label>
                  <Input type="number" placeholder="5" className="h-12 rounded-xl" {...doctorForm.register('experience')} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Qualification</Label>
                <Input placeholder="e.g., MD - General Medicine" className="h-12 rounded-xl" {...doctorForm.register('qualification')} />
              </div>
              <div className="space-y-2">
                <Label>License Number</Label>
                <Input placeholder="Medical license number" className="h-12 rounded-xl" {...doctorForm.register('licenseNumber')} />
              </div>
              <div className="space-y-2">
                <Label>About (min 50 characters)</Label>
                <Textarea placeholder="Tell us about your experience..." rows={3} className="rounded-xl" {...doctorForm.register('about')} />
              </div>
              <div className="space-y-2">
                <Label>Consultation Fee ($)</Label>
                <Input type="number" placeholder="100" className="h-12 rounded-xl" {...doctorForm.register('consultationFee')} />
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label>Password</Label>
            <div className="relative">
              <Input type={showPassword ? 'text' : 'password'} placeholder="Create a strong password" className="h-12 rounded-xl pr-10" {...(userType === 'patient' ? patientForm.register('password') : doctorForm.register('password'))} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Confirm Password</Label>
            <Input type="password" placeholder="Confirm your password" className="h-12 rounded-xl" {...(userType === 'patient' ? patientForm.register('confirmPassword') : doctorForm.register('confirmPassword'))} />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-blue-600/25 transition-all duration-200">
            {isLoading ? (
              <span className="flex items-center gap-2"><Loader2 className="h-5 w-5 animate-spin" />Creating account...</span>
            ) : (
              <span className="flex items-center gap-2">{userType === 'doctor' ? 'Submit Application' : 'Create Account'}<ArrowRight className="h-5 w-5" /></span>
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-600 hover:text-blue-700 font-semibold">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
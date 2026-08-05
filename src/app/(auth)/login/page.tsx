// // src/app/(auth)/login/page.tsx
// 'use client';

// import React, { useState } from 'react';
// import { useRouter, useSearchParams } from 'next/navigation';
// import Link from 'next/link';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import * as z from 'zod';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Checkbox } from '@/components/ui/checkbox';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// import { useToast } from '@/components/ui/use-toast';
// import { Separator } from '@/components/ui/separator';
// import { AuthService } from '@/lib/firebase/auth_service';
// import { Eye, EyeOff, Mail, Lock, Loader2, AlertCircle, Shield, ArrowRight, Sparkles } from 'lucide-react';
// import { motion } from 'framer-motion';

// const loginSchema = z.object({
//   email: z.string().email('Please enter a valid email address'),
//   password: z.string().min(8, 'Password must be at least 8 characters'),
//   rememberMe: z.boolean().optional(),
// });

// type LoginFormData = z.infer<typeof loginSchema>;

// export default function LoginPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const { toast } = useToast();
//   const redirectTo = searchParams.get('redirect') || '/patient/dashboard';

//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginFormData>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       email: '',
//       password: '',
//       rememberMe: false,
//     },
//   });

//   const onSubmit = async (data: LoginFormData) => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       const user = await AuthService.loginWithEmail(data.email, data.password);
//       const userProfile = await AuthService.getUserProfile(user.uid);

//       if (!userProfile) {
//         throw new Error('User profile not found');
//       }

//       const isActive = userProfile.isActive ?? true;
//       const isEmailVerified = user.emailVerified ?? false;

//       if (!isEmailVerified) {
//         toast({
//           title: 'Email Not Verified',
//           description: 'Please verify your email before logging in.',
//           variant: 'destructive',
//         });
//         return;
//       }

//       if (!isActive) {
//         toast({
//           title: 'Account Deactivated',
//           description: 'Your account has been deactivated. Please contact support.',
//           variant: 'destructive',
//         });
//         return;
//       }

//       toast({
//         title: 'Welcome back!',
//         description: `Logged in successfully as ${userProfile.role}`,
//       });

//       const roleRoutes = {
//         patient: '/patient/dashboard',
//         doctor: '/doctor/dashboard',
//         admin: '/admin/dashboard',
//       };

//       const targetRoute = redirectTo || roleRoutes[userProfile.role as keyof typeof roleRoutes] || '/';
//       router.push(targetRoute);
//     } catch (error: any) {
//       console.error('Login error:', error);

//       let errorMessage = 'Failed to login. Please try again.';

//       if (error.code === 'auth/user-not-found') {
//         errorMessage = 'No account found with this email.';
//       } else if (error.code === 'auth/wrong-password') {
//         errorMessage = 'Incorrect password. Please try again.';
//       } else if (error.code === 'auth/too-many-requests') {
//         errorMessage = 'Too many login attempts. Please try again later.';
//       } else if (error.code === 'auth/invalid-credential') {
//         errorMessage = 'Invalid email or password.';
//       }

//       setError(errorMessage);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleGoogleLogin = async () => {
//     try {
//       setIsLoading(true);
//       setError(null);
//       const user = await AuthService.loginWithGoogle();
//       const userProfile = await AuthService.getUserProfile(user.uid);

//       if (userProfile) {
//         const roleRoutes = {
//           patient: '/patient/dashboard',
//           doctor: '/doctor/dashboard',
//           admin: '/admin/dashboard',
//         };
//         router.push(roleRoutes[userProfile.role as keyof typeof roleRoutes] || '/');
//       } else {
//         setError('Unable to load your account profile. Please try again.');
//       }
//     } catch (error: any) {
//       console.error('Google login error:', error);
//       setError('Failed to login with Google. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 18 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.45 }}
//       className="space-y-5"
//     >
//       <div className="flex items-center justify-between">
//         <Badge className="border border-blue-100 bg-blue-50 text-blue-700">Secure access</Badge>
//         <div className="flex items-center gap-2 text-sm text-slate-500">
//           <Sparkles className="h-4 w-4 text-amber-500" />
//           <span>Fast setup</span>
//         </div>
//       </div>

//       <Card className="border-0 bg-transparent shadow-none">
//         <CardHeader className="px-0 pb-4">
//           <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-700">
//             <Shield className="h-6 w-6" />
//           </div>
//           <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">Welcome back</CardTitle>
//           <CardDescription className="text-sm text-slate-600">
//             Sign in to continue your healthcare journey.
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-4 px-0">
//           {error && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
//             >
//               <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//               <p>{error}</p>
//             </motion.div>
//           )}

//           <Button
//             variant="outline"
//             type="button"
//             disabled={isLoading}
//             onClick={handleGoogleLogin}
//             className="w-full rounded-2xl border-slate-200 bg-white py-6 text-sm font-medium shadow-sm hover:bg-slate-50"
//           >
//             {isLoading ? (
//               <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//             ) : (
//               <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
//               </svg>
//             )}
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

//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="email" className="text-sm font-medium text-slate-700">Email</Label>
//               <div className="relative">
//                 <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                 <Input id="email" type="email" placeholder="name@example.com" className="h-11 rounded-2xl border-slate-200 pl-10" disabled={isLoading} {...register('email')} />
//               </div>
//               {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
//             </div>

//             <div className="space-y-2">
//               <div className="flex items-center justify-between">
//                 <Label htmlFor="password" className="text-sm font-medium text-slate-700">Password</Label>
//                 <Link href="/forgot-password" className="text-sm font-medium text-blue-600 transition hover:text-blue-700">Forgot password?</Link>
//               </div>
//               <div className="relative">
//                 <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
//                 <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" className="h-11 rounded-2xl border-slate-200 pl-10 pr-10" disabled={isLoading} {...register('password')} />
//                 <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-slate-400 transition hover:text-slate-700">
//                   {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                 </button>
//               </div>
//               {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
//             </div>

//             <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-3 py-2">
//               <div className="flex items-center gap-2">
//                 <Checkbox id="remember" {...register('rememberMe')} />
//                 <Label htmlFor="remember" className="text-sm font-normal text-slate-600">Remember me</Label>
//               </div>
//             </div>

//             <Button type="submit" className="h-11 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:brightness-110" disabled={isLoading}>
//               {isLoading ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Signing in...
//                 </>
//               ) : (
//                 <span className="inline-flex items-center gap-2">
//                   Sign in
//                   <ArrowRight className="h-4 w-4" />
//                 </span>
//               )}
//             </Button>
//           </form>
//         </CardContent>

//         <CardFooter className="flex flex-col items-center gap-3 px-0 pt-2">
//           <div className="text-sm text-slate-600">
//             Don&apos;t have an account?{' '}
//             <Link href="/register" className="font-semibold text-blue-600 transition hover:text-blue-700">Create one</Link>
//           </div>
//           <div className="text-center text-xs leading-5 text-slate-500">
//             By signing in, you agree to our{' '}
//             <Link href="/terms" className="underline transition hover:text-slate-700">Terms of Service</Link>{' '}
//             and{' '}
//             <Link href="/privacy" className="underline transition hover:text-slate-700">Privacy Policy</Link>
//           </div>
//         </CardFooter>
//       </Card>
//     </motion.div>
//   );
// }

// src/app/(auth)/login/page.tsx
// 'use client';

// import React, { useState } from 'react';
// import { useRouter, useSearchParams } from 'next/navigation';
// import Link from 'next/link';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import * as z from 'zod';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Checkbox } from '@/components/ui/checkbox';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// import { useToast } from '@/components/ui/use-toast';
// import { Separator } from '@/components/ui/separator';
// import { AuthService } from '@/lib/firebase/auth_service';
// import { Eye, EyeOff, Mail, Lock, Loader2, AlertCircle, Shield, ArrowRight, Sparkles, Heart } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// const loginSchema = z.object({
//   email: z.string().email('Please enter a valid email address'),
//   password: z.string().min(6, 'Password must be at least 6 characters'),
//   rememberMe: z.boolean().optional(),
// });

// type LoginFormData = z.infer<typeof loginSchema>;

// export default function LoginPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const { toast } = useToast();
//   const redirectTo = searchParams.get('redirect') || '/patient/dashboard';

//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isGoogleLoading, setIsGoogleLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginFormData>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: { email: '', password: '', rememberMe: false },
//   });

//   const onSubmit = async (data: LoginFormData) => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       const user = await AuthService.loginWithEmail(data.email, data.password);
//       const userProfile = await AuthService.getUserProfile(user.uid);

//       if (!userProfile) {
//         throw new Error('User profile not found. Please contact support.');
//       }

//       if (!user.emailVerified) {
//         toast({
//           title: 'Email Not Verified',
//           description: 'Please check your inbox and verify your email before logging in.',
//           variant: 'destructive',
//         });
//         return;
//       }

//       if (userProfile.isActive === false) {
//         toast({
//           title: 'Account Deactivated',
//           description: 'Your account has been deactivated. Please contact support.',
//           variant: 'destructive',
//         });
//         return;
//       }

//       toast({
//         title: 'Welcome back! 👋',
//         description: `Logged in successfully as ${userProfile.role}`,
//       });

//       const roleRoutes: Record<string, string> = {
//         patient: '/patient/dashboard',
//         doctor: '/doctor/dashboard',
//         admin: '/admin/dashboard',
//       };

//       router.push(redirectTo || roleRoutes[userProfile.role] || '/patient/dashboard');
//     } catch (error: any) {
//       console.error('Login error:', error);
      
//       const errorMessages: Record<string, string> = {
//         'auth/user-not-found': 'No account found with this email address.',
//         'auth/wrong-password': 'Incorrect password. Please try again.',
//         'auth/invalid-credential': 'Invalid email or password.',
//         'auth/too-many-requests': 'Too many attempts. Please try again later.',
//         'auth/invalid-email': 'Please enter a valid email address.',
//         'auth/user-disabled': 'This account has been disabled.',
//         'auth/network-request-failed': 'Network error. Please check your connection.',
//       };

//       setError(errorMessages[error.code] || 'Failed to login. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleGoogleLogin = async () => {
//     try {
//       setIsGoogleLoading(true);
//       setError(null);

//       const user = await AuthService.loginWithGoogle();
//       const userProfile = await AuthService.getUserProfile(user.uid);

//       const roleRoutes: Record<string, string> = {
//         patient: '/patient/dashboard',
//         doctor: '/doctor/dashboard',
//         admin: '/admin/dashboard',
//       };

//       router.push(roleRoutes[userProfile?.role] || '/patient/dashboard');
//     } catch (error: any) {
//       console.error('Google login error:', error);
//       if (error.code !== 'auth/popup-closed-by-user') {
//         setError('Failed to login with Google. Please try again.');
//       }
//     } finally {
//       setIsGoogleLoading(false);
//     }
//   };

//   return (
//     <div className="w-full max-w-md mx-auto">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="space-y-6"
//       >
//         {/* Header with branding */}
//         <div className="text-center space-y-2">
//           <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 shadow-lg shadow-blue-600/20 mb-2">
//             <Heart className="h-7 w-7 text-white" />
//           </div>
//           <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
//           <p className="text-gray-500">Sign in to your TeleHealth account</p>
//         </div>

//         {/* Error Alert */}
//         <AnimatePresence>
//           {error && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               exit={{ opacity: 0, height: 0 }}
//               className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3"
//             >
//               <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
//               <p className="text-sm text-red-700">{error}</p>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Google Button */}
//         <Button
//           variant="outline"
//           type="button"
//           disabled={isGoogleLoading || isLoading}
//           onClick={handleGoogleLogin}
//           className="w-full h-12 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 transition-all duration-200"
//         >
//           {isGoogleLoading ? (
//             <Loader2 className="mr-2 h-5 w-5 animate-spin" />
//           ) : (
//             <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
//               <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
//               <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
//               <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
//               <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
//             </svg>
//           )}
//           Continue with Google
//         </Button>

//         {/* Divider */}
//         <div className="relative">
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full border-t border-gray-200" />
//           </div>
//           <div className="relative flex justify-center text-sm">
//             <span className="bg-white px-4 text-gray-500">or continue with email</span>
//           </div>
//         </div>

//         {/* Login Form */}
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           {/* Email */}
//           <div className="space-y-2">
//             <Label htmlFor="email">Email address</Label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="name@example.com"
//                 className="pl-10 h-12 rounded-xl"
//                 disabled={isLoading}
//                 {...register('email')}
//               />
//             </div>
//             {errors.email && (
//               <p className="text-sm text-red-500">{errors.email.message}</p>
//             )}
//           </div>

//           {/* Password */}
//           <div className="space-y-2">
//             <div className="flex items-center justify-between">
//               <Label htmlFor="password">Password</Label>
//               <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
//                 Forgot password?
//               </Link>
//             </div>
//             <div className="relative">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
//               <Input
//                 id="password"
//                 type={showPassword ? 'text' : 'password'}
//                 placeholder="Enter your password"
//                 className="pl-10 pr-10 h-12 rounded-xl"
//                 disabled={isLoading}
//                 {...register('password')}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
//               >
//                 {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//               </button>
//             </div>
//             {errors.password && (
//               <p className="text-sm text-red-500">{errors.password.message}</p>
//             )}
//           </div>

//           {/* Remember Me */}
//           <div className="flex items-center space-x-2">
//             <Checkbox id="remember" {...register('rememberMe')} />
//             <Label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">
//               Remember me
//             </Label>
//           </div>

//           {/* Submit Button */}
//           <Button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-blue-600/25 transition-all duration-200"
//           >
//             {isLoading ? (
//               <span className="flex items-center gap-2">
//                 <Loader2 className="h-5 w-5 animate-spin" />
//                 Signing in...
//               </span>
//             ) : (
//               <span className="flex items-center gap-2">
//                 Sign in
//                 <ArrowRight className="h-5 w-5" />
//               </span>
//             )}
//           </Button>
//         </form>

//         {/* Footer */}
//         <div className="text-center space-y-2">
//           <p className="text-sm text-gray-600">
//             Don't have an account?{' '}
//             <Link href="/register" className="text-blue-600 hover:text-blue-700 font-semibold">
//               Create one
//             </Link>
//           </p>
//           <p className="text-xs text-gray-400">
//             By signing in, you agree to our{' '}
//             <Link href="/terms" className="underline hover:text-gray-600">Terms</Link>
//             {' '}and{' '}
//             <Link href="/privacy" className="underline hover:text-gray-600">Privacy Policy</Link>
//           </p>
//         </div>
//       </motion.div>
//     </div>
//   );
// }


// src/app/(auth)/login/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { Separator } from '@/components/ui/separator';
import { AuthService } from '@/lib/firebase/auth_service';
import { Eye, EyeOff, Mail, Lock, Loader2, AlertCircle, ArrowRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const redirectTo = searchParams.get('redirect') || '';

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);
      setError(null);

      console.log('🔵 Attempting login for:', data.email);
      
      const user = await AuthService.loginWithEmail(data.email, data.password);
      console.log('✅ Auth successful, fetching profile...');
      
      const userProfile = await AuthService.getUserProfile(user.uid);
      console.log('✅ Profile fetched:', userProfile);

      if (!userProfile) {
        throw new Error('User profile not found');
      }

      const role = userProfile.role;
      console.log('🔵 User role:', role);

      const roleRoutes: Record<string, string> = {
        patient: '/patient/dashboard',
        doctor: '/doctor/dashboard',
        admin: '/admin/dashboard',
      };

      // Determine target route
      let targetRoute = roleRoutes[role] || '/patient/dashboard';
      
      // If there's a valid redirect, use it
      if (redirectTo && redirectTo.startsWith(`/${role}`)) {
        targetRoute = redirectTo;
      }

      console.log('🔵 Navigating to:', targetRoute);

      toast({
        title: 'Welcome back! 👋',
        description: `Logged in successfully as ${role}`,
      });

      // ✅ Use router.push for client-side navigation
      router.push(targetRoute);
      
    } catch (error: any) {
      console.error('❌ Login error:', error.code, error.message);
      
      const errorMessages: Record<string, string> = {
        'auth/user-not-found': 'No account found with this email address.',
        'auth/wrong-password': 'Incorrect password. Please try again.',
        'auth/invalid-credential': 'Invalid email or password.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/user-disabled': 'This account has been disabled.',
        'auth/network-request-failed': 'Network error. Please check your connection.',
      };

      setError(errorMessages[error.code] || 'Failed to login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsGoogleLoading(true);
      setError(null);

      const user = await AuthService.loginWithGoogle();
      const userProfile = await AuthService.getUserProfile(user.uid);
      
      const role = userProfile?.role || 'patient';
      const roleRoutes: Record<string, string> = {
        patient: '/patient/dashboard',
        doctor: '/doctor/dashboard',
        admin: '/admin/dashboard',
      };

      router.push(roleRoutes[role] || '/patient/dashboard');
      
    } catch (error: any) {
      console.error('Google login error:', error);
      if (error.code !== 'auth/popup-closed-by-user') {
        setError('Failed to login with Google. Please try again.');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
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
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="text-gray-500">Sign in to your TeleHealth account</p>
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

        {/* Google Button */}
        <Button
          variant="outline"
          type="button"
          disabled={isGoogleLoading || isLoading}
          onClick={handleGoogleLogin}
          className="w-full h-12 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50"
        >
          {isGoogleLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          )}
          Continue with Google
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-4 text-gray-500">or continue with email</span>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="email" type="email" placeholder="name@example.com" className="pl-10 h-12 rounded-xl" disabled={isLoading} {...register('email')} />
            </div>
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">Forgot password?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" className="pl-10 pr-10 h-12 rounded-xl" disabled={isLoading} {...register('password')} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="remember" {...register('rememberMe')} />
            <Label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">Remember me</Label>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-blue-600/25">
            {isLoading ? (
              <span className="flex items-center gap-2"><Loader2 className="h-5 w-5 animate-spin" />Signing in...</span>
            ) : (
              <span className="flex items-center gap-2">Sign in<ArrowRight className="h-5 w-5" /></span>
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link href="/register" className="text-blue-600 hover:text-blue-700 font-semibold">Create one</Link>
        </p>
      </motion.div>
    </div>
  );
}
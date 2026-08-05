// src/app/doctor/profile/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { updateProfile as updateFirebaseProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import {
  User, Mail, Phone, Calendar, MapPin, Save, Loader2,
  Camera, Shield, Star, Award, Stethoscope, Languages,
  DollarSign, Clock, FileText, LogOut, CheckCircle2,
  TrendingUp, Users, Video, Activity,
  Bell,
  AlertCircle,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const SPECIALIZATIONS = [
  'Cardiology', 'Dermatology', 'Neurology', 'Pediatrics',
  'Psychiatry', 'Orthopedics', 'General Medicine', 'ENT',
  'Ophthalmology', 'Gynecology', 'Urology', 'Endocrinology',
];

const LANGUAGES = [
  'English', 'Spanish', 'French', 'German', 'Hindi',
  'Mandarin', 'Arabic', 'Portuguese', 'Japanese', 'Korean',
];

export default function DoctorProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile, doctorProfile, loading } = useProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    specialization: '',
    qualification: '',
    licenseNumber: '',
    experience: '',
    consultationFee: '',
    about: '',
    languages: [] as string[],
    address: '',
    education: '',
    certifications: '',
    awards: '',
  });

  useEffect(() => {
    if (profile && doctorProfile) {
      setFormData({
        fullName: profile.fullName || '',
        phoneNumber: profile.phoneNumber || '',
        specialization: doctorProfile.specialization || '',
        qualification: doctorProfile.qualifications?.[0] || '',
        licenseNumber: doctorProfile.licenseNumber || '',
        experience: doctorProfile.experience?.toString() || '',
        consultationFee: doctorProfile.consultationFee?.toString() || '',
        about: doctorProfile.about || '',
        languages: doctorProfile.languages || ['English'],
        address: doctorProfile.address || '',
        education: doctorProfile.education || '',
        certifications: doctorProfile.certifications || '',
        awards: doctorProfile.awards || '',
      });
    }
  }, [profile, doctorProfile]);

  const handleSave = async () => {
    if (!user) return;

    try {
      setIsSaving(true);

      // Update user profile in Firestore
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        updatedAt: new Date().toISOString(),
      });

      // Update doctor profile in Firestore
      const doctorRef = doc(db, 'doctors', user.uid);
      await updateDoc(doctorRef, {
        fullName: formData.fullName,
        specialization: formData.specialization,
        qualifications: [formData.qualification],
        licenseNumber: formData.licenseNumber,
        experience: parseInt(formData.experience) || 0,
        consultationFee: parseInt(formData.consultationFee) || 0,
        about: formData.about,
        languages: formData.languages,
        address: formData.address,
        education: formData.education,
        certifications: formData.certifications,
        awards: formData.awards,
        updatedAt: new Date().toISOString(),
      });

      // Update Firebase Auth display name
      if (formData.fullName !== profile?.fullName) {
        await updateFirebaseProfile(user, {
          displayName: formData.fullName,
        });
      }

      toast({
        title: '✅ Profile Updated',
        description: 'Your profile has been saved successfully.',
      });

      setIsEditing(false);
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to update profile',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      const { AuthService } = await import('@/lib/firebase/auth_service');
      await AuthService.logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Doctor Profile</h1>
            <p className="text-gray-500 mt-1">Manage your professional profile and settings</p>
          </div>
          <Button onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>
      </motion.div>

      {/* Status Card */}
      {doctorProfile?.status === 'pending_approval' && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 flex items-center space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <div>
              <p className="font-medium text-yellow-800">Profile Under Review</p>
              <p className="text-sm text-yellow-700">Your profile is being reviewed by our team. You'll be notified once approved.</p>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="professional" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="professional">Professional</TabsTrigger>
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="credentials">Credentials</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Professional Info Tab */}
        <TabsContent value="professional">
          <Card>
            <CardHeader>
              <CardTitle>Professional Information</CardTitle>
              <CardDescription>Your practice and consultation details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar & Quick Stats */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={profile?.profileImageUrl} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-3xl font-bold">
                      {(profile?.fullName || 'D').charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-700">
                      <Camera className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{profile?.fullName || 'Doctor'}</h3>
                  <p className="text-gray-500">{profile?.email}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-semibold">{doctorProfile?.rating?.toFixed(1) || '0.0'}</span>
                    <span className="text-sm text-gray-500">({doctorProfile?.totalReviews || 0} reviews)</span>
                  </div>
                  <Badge 
                    className="mt-2" 
                    variant={doctorProfile?.status === 'approved' ? 'default' : 'secondary'}
                  >
                    {doctorProfile?.status || 'pending'}
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Specialization</Label>
                  {isEditing ? (
                    <Select 
                      value={formData.specialization} 
                      onValueChange={value => setFormData({ ...formData, specialization: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select specialization" />
                      </SelectTrigger>
                      <SelectContent>
                        {SPECIALIZATIONS.map(spec => (
                          <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input value={formData.specialization} disabled />
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Experience (years)</Label>
                  <Input
                    type="number"
                    value={formData.experience}
                    onChange={e => setFormData({ ...formData, experience: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Consultation Fee ($)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      className="pl-10"
                      type="number"
                      value={formData.consultationFee}
                      onChange={e => setFormData({ ...formData, consultationFee: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Languages</Label>
                  {isEditing ? (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {LANGUAGES.map(lang => (
                        <Badge
                          key={lang}
                          className={`cursor-pointer ${
                            formData.languages.includes(lang)
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                          onClick={() => {
                            const newLangs = formData.languages.includes(lang)
                              ? formData.languages.filter(l => l !== lang)
                              : [...formData.languages, lang];
                            setFormData({ ...formData, languages: newLangs });
                          }}
                        >
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {formData.languages.map(lang => (
                        <Badge key={lang} variant="secondary">{lang}</Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>About Me</Label>
                <Textarea
                  value={formData.about}
                  onChange={e => setFormData({ ...formData, about: e.target.value })}
                  disabled={!isEditing}
                  rows={5}
                  placeholder="Tell patients about your experience and approach..."
                />
              </div>

              {isEditing && (
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSave} disabled={isSaving} className="bg-blue-600 hover:bg-blue-700">
                    {isSaving ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
                    ) : (
                      <><Save className="mr-2 h-4 w-4" /> Save Changes</>
                    )}
                  </Button>
                </div>
              )}

              {/* Stats Grid */}
              {!isEditing && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                  {[
                    { icon: Users, label: 'Total Patients', value: doctorProfile?.totalPatients || 0 },
                    { icon: Video, label: 'Consultations', value: doctorProfile?.totalConsultations || 0 },
                    { icon: Star, label: 'Rating', value: doctorProfile?.rating?.toFixed(1) || '0.0' },
                    { icon: Clock, label: 'Avg. Time', value: `${doctorProfile?.averageConsultationTime || 30}m` },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-xl">
                      <stat.icon className="h-5 w-5 mx-auto mb-2 text-blue-600" />
                      <p className="text-xl font-bold">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Personal Info Tab */}
        <TabsContent value="personal">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      className="pl-10"
                      value={formData.phoneNumber}
                      onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input className="pl-10" value={profile?.email || ''} disabled />
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      className="pl-10"
                      value={formData.address}
                      onChange={e => setFormData({ ...formData, address: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end">
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Save Changes
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Credentials Tab */}
        <TabsContent value="credentials">
          <Card>
            <CardHeader>
              <CardTitle>Credentials & Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Qualification</Label>
                  <Input
                    value={formData.qualification}
                    onChange={e => setFormData({ ...formData, qualification: e.target.value })}
                    disabled={!isEditing}
                    placeholder="e.g., MD - Cardiology"
                  />
                </div>

                <div className="space-y-2">
                  <Label>License Number</Label>
                  <Input
                    value={formData.licenseNumber}
                    onChange={e => setFormData({ ...formData, licenseNumber: e.target.value })}
                    disabled={!isEditing}
                    placeholder="Medical license number"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Education</Label>
                  <Textarea
                    value={formData.education}
                    onChange={e => setFormData({ ...formData, education: e.target.value })}
                    disabled={!isEditing}
                    placeholder="Medical school, residency, fellowships..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Certifications</Label>
                  <Textarea
                    value={formData.certifications}
                    onChange={e => setFormData({ ...formData, certifications: e.target.value })}
                    disabled={!isEditing}
                    placeholder="Board certifications..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Awards & Recognition</Label>
                  <Textarea
                    value={formData.awards}
                    onChange={e => setFormData({ ...formData, awards: e.target.value })}
                    disabled={!isEditing}
                    placeholder="Awards, honors, publications..."
                    rows={3}
                  />
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end">
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Save Credentials
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium">Change Password</p>
                    <p className="text-sm text-gray-500">Update your account password</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Change</Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <Bell className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium">Notifications</p>
                    <p className="text-sm text-gray-500">Manage notification preferences</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Manage</Button>
              </div>

              <Separator />

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <LogOut className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium text-red-700">Logout</p>
                    <p className="text-sm text-red-500">Sign out from all devices</p>
                  </div>
                </div>
                <Button variant="destructive" size="sm" onClick={handleLogout}>Logout</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}